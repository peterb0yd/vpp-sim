import { type SimulationEntityResult } from "../types/simulation.types.ts";
import type { Battery, Strategy } from "../types/battery.types.ts";
import type { PriceTimeSeries } from "../types/prices.types.ts";
import { BatteryAction } from "../enums/battery.enums.ts";
import { EntityKind } from "../enums/entity.enums.ts";

type BatterySimulationRequest = {
    name: string;
    dtHours: number;
    battery: Battery;
    strategy: Strategy;
    priceTimeSeries: PriceTimeSeries;
};

export class BatteryService {
    static async getBatterySimulation({
        name,
        dtHours,
        battery,
        strategy,
        priceTimeSeries,
    }: BatterySimulationRequest): Promise<SimulationEntityResult> {
        const batteryTimeSeries = [];
        let cost = 0;
        let revenue = 0;
        let cycleEnergyKwh = 0;
        let currentSoc = battery.initialSoc;

        for (const timeSeriesItem of priceTimeSeries) {
            let desiredAction = BatteryAction.HOLD;
            let maxPowerBySoc = 0;
            let powerKw = 0;

            // 1. Decide desired action from price alone
            if (
                timeSeriesItem.lmp <= strategy.chargeBelow &&
                currentSoc < 1.0
            ) {
                desiredAction = BatteryAction.CHARGE;
            } else if (
                timeSeriesItem.lmp >= strategy.dischargeAbove &&
                currentSoc > 0.0
            ) {
                desiredAction = BatteryAction.DISCHARGE;
            }

            // 2. Clip desired power to what's physically feasible
            if (desiredAction === BatteryAction.CHARGE) {
                maxPowerBySoc =
                    ((1.0 - currentSoc) * battery.capacityKwh) / dtHours;
                powerKw = Math.min(battery.powerLimitKw, maxPowerBySoc);
            } else if (desiredAction === BatteryAction.DISCHARGE) {
                maxPowerBySoc = (currentSoc * battery.capacityKwh) / dtHours;
                powerKw = Math.min(battery.powerLimitKw, maxPowerBySoc);
            } else {
                powerKw = 0;
            }

            // 3. Convert power to energy for this interval
            const energyKwh = powerKw * dtHours;

            // 4. Update SoC, applying round-trip efficiency on the way in
            if (desiredAction === BatteryAction.CHARGE) {
                currentSoc +=
                    (energyKwh * Math.sqrt(battery.roundTripEfficiency)) /
                    battery.capacityKwh;
            } else if (desiredAction === BatteryAction.DISCHARGE) {
                currentSoc -=
                    energyKwh /
                    Math.sqrt(battery.roundTripEfficiency) /
                    battery.capacityKwh;
            }
            currentSoc = Math.max(0.0, Math.min(1.0, currentSoc));

            // 5. Accumulate settlement
            if (desiredAction === BatteryAction.CHARGE) {
                cost += timeSeriesItem.lmp * energyKwh;
            } else if (desiredAction === BatteryAction.DISCHARGE) {
                cycleEnergyKwh += energyKwh;
                revenue += timeSeriesItem.lmp * energyKwh;
            }

            batteryTimeSeries.push({
                ts: timeSeriesItem.ts,
                price: timeSeriesItem.lmp,
                action: desiredAction,
                powerKw: powerKw,
                cost,
                revenue,
                energyKwh: energyKwh,
                soc: currentSoc,
            });
        }

        return {
            name,
            kind: EntityKind.BATTERY,
            timeseries: batteryTimeSeries,
            cost: cost,
            revenue: revenue,
            cycleEnergyKwh: cycleEnergyKwh,
        };
    }
}
