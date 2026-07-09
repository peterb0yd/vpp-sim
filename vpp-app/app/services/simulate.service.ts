import { PriceService } from "./price.service.ts";

type SimulateRequest = {
    location: string;
    start?: string;
    end?: string;
    battery: BatteryData;
    strategy: StrategyData;
};

type BatteryData = {
    capacityKwh: number;
    powerLimitKw: number;
    roundTripEfficiency: number;
    initialSoc: number;
};

type StrategyData = {
    chargeBelow: number;
    dischargeAbove: number;
};

const INTERVAL_MINUTES = 60;

export class SimulateService {
    static INTERVAL_MINUTES = INTERVAL_MINUTES;

    static async getBatterySimulation({
        location,
        start,
        end,
        battery,
        strategy,
    }: SimulateRequest) {
        // Get price time series
        const timeSeries = await PriceService.getPriceTimeSeries(
            location,
            start,
            end,
        );

        if (!timeSeries.length) {
            return {
                timeseries: [],
                cost: 0,
                revenue: 0,
                cycleEnergyKwh: 0,
            };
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
        let currentSoc = battery.initialSoc;

        for (const timeSeriesItem of timeSeries) {
            let desiredAction = "hold";
            let maxPowerBySoc = 0;
            let powerKw = 0;

            // 1. Decide desired action from price alone
            if (
                timeSeriesItem.lmp <= strategy.chargeBelow &&
                currentSoc < 1.0
            ) {
                desiredAction = "charge";
            } else if (
                timeSeriesItem.lmp >= strategy.dischargeAbove &&
                currentSoc > 0.0
            ) {
                desiredAction = "discharge";
            }

            // 2. Clip desired power to what's physically feasible
            if (desiredAction === "charge") {
                maxPowerBySoc =
                    ((1.0 - currentSoc) * battery.capacityKwh) / dtHours;
                powerKw = Math.min(battery.powerLimitKw, maxPowerBySoc);
            } else if (desiredAction === "discharge") {
                maxPowerBySoc = (currentSoc * battery.capacityKwh) / dtHours;
                powerKw = Math.min(battery.powerLimitKw, maxPowerBySoc);
            } else {
                powerKw = 0;
            }

            // 3. Convert power to energy for this interval
            const energyKwh = powerKw * dtHours;

            // 4. Update SoC, applying round-trip efficiency on the way in
            if (desiredAction === "charge") {
                currentSoc +=
                    (energyKwh * Math.sqrt(battery.roundTripEfficiency)) /
                    battery.capacityKwh;
            } else if (desiredAction === "discharge") {
                currentSoc -=
                    energyKwh /
                    Math.sqrt(battery.roundTripEfficiency) /
                    battery.capacityKwh;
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
                powerKw: powerKw,
                energyKwh: energyKwh,
                soc: currentSoc,
            });
        }

        return {
            timeseries: batteryTimeSeries,
            cost,
            revenue,
            cycleEnergyKwh,
        };
    }
}
