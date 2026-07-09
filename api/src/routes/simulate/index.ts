import { Hono } from "hono";
import { PriceService } from "../../shared/services/price-service/price-service";
import { priceQueryValidator } from "../../shared/validators/price-query.validator";
import { simulateJsonValidator } from "./simulate-json.validator";

const app = new Hono();

const INTERVAL_MINUTES = 60;

app.post("/", priceQueryValidator, simulateJsonValidator, async (c) => {
    const { location, start, end, market, components } = c.req.valid("query");
    const {
        battery: {
            capacity_kwh: capacityKwh,
            power_limit_kw: powerLimitKw,
            round_trip_efficiency: roundTripEfficiency,
            initial_soc: initialSoc,
        },
        strategy: {
            charge_below: chargeBelow,
            discharge_above: dischargeAbove,
        },
    } = c.req.valid("json");

    // Get price time series
    const timeSeries = await PriceService.getPriceTimeSeries(
        location,
        start,
        end,
        market,
        components,
    );

    if (!timeSeries.length) {
        return c.json({ error: "No price time series found" }, 400);
    }

    const firstTime = new Date(timeSeries[0].ts);
    const cmpTime = new Date(timeSeries[1].ts);
    const dtHours =
        (cmpTime.getTime() - firstTime.getTime()) /
        (1000 * 60 * INTERVAL_MINUTES);

    const batteryTimeSeries = [];
    let cost = 0;
    let revenue = 0;
    let cycleEnergyKwh = 0;
    let currentSoc = initialSoc;

    for (const timeSeriesItem of timeSeries) {
        let desiredAction = "hold";
        let maxPowerBySoc = 0;
        let powerKw = 0;

        // 1. Decide desired action from price alone
        if (timeSeriesItem.lmp <= chargeBelow && currentSoc < 1.0) {
            desiredAction = "charge";
        } else if (timeSeriesItem.lmp >= dischargeAbove && currentSoc > 0.0) {
            desiredAction = "discharge";
        }

        // 2. Clip desired power to what's physically feasible
        if (desiredAction === "charge") {
            maxPowerBySoc = ((1.0 - initialSoc) * capacityKwh) / dtHours;
            powerKw = Math.min(powerLimitKw, maxPowerBySoc);
        } else if (desiredAction === "discharge") {
            maxPowerBySoc = (initialSoc * capacityKwh) / dtHours;
            powerKw = Math.min(powerLimitKw, maxPowerBySoc);
        } else {
            powerKw = 0;
        }

        // 3. Convert power to energy for this interval
        const energyKwh = powerKw * dtHours;

        // 4. Update SoC, applying round-trip efficiency on the way in
        if (desiredAction === "charge") {
            currentSoc +=
                (energyKwh * Math.sqrt(roundTripEfficiency)) / capacityKwh;
        } else if (desiredAction === "discharge") {
            currentSoc -=
                energyKwh / Math.sqrt(roundTripEfficiency) / capacityKwh;
        }
        currentSoc = Math.max(0.0, Math.min(1.0, currentSoc));

        // 5. Accumulate settlement
        if (desiredAction === "charge") {
            cost += timeSeriesItem.lmp * energyKwh;
        } else if (desiredAction === "discharge") {
            cycleEnergyKwh += energyKwh;
            revenue += timeSeriesItem.lmp * energyKwh;
        }

        batteryTimeSeries.push({
            ts: timeSeriesItem.ts,
            price: timeSeriesItem.lmp,
            action: desiredAction,
            power_kw: powerKw,
            energy_kwh: energyKwh,
            soc: currentSoc,
        });
    }

    return c.json({
        meta: {
            start,
            end,
            location,
            market,
            interval_minutes: dtHours * INTERVAL_MINUTES,
        },
        battery: {
            capacity_kwh: capacityKwh,
            power_limit_kw: powerLimitKw,
            round_trip_efficiency: roundTripEfficiency,
            initial_soc: initialSoc,
        },
        timeseries: batteryTimeSeries,
        settlement: {
            cost: cost.toFixed(2),
            revenue: revenue.toFixed(2),
            net: (revenue - cost).toFixed(2),
            full_cycle_equivalents: cycleEnergyKwh / capacityKwh,
        },
    });
});

export default app;
