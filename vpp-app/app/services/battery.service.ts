import { type SimulationEntityResult } from "../types/simulation.types.ts";
import type { BatterySpecification } from "../types/battery.types.ts";
import type { PriceTimeSeries } from "../types/prices.types.ts";
import { BatteryAction } from "../enums/battery.enums.ts";
import { DeviceKind } from "../enums/entity.enums.ts";

type BatterySimulationRequest = {
    name: string;
    dtHours: number;
    batterySpecification: BatterySpecification;
    priceTimeSeries: PriceTimeSeries;
    x: number;
    y: number;
};

export class BatteryService {
    static async getBatterySimulation({
        name,
        dtHours,
        batterySpecification,
        priceTimeSeries,
        x,
        y,
    }: BatterySimulationRequest): Promise<SimulationEntityResult> {
        const batteryTimeSeries = [];
        let cost = 0;
        let revenue = 0;
        let cycleEnergyKwh = 0;
        let currentSoc = batterySpecification.initialSoc;

        for (const timeSeriesItem of priceTimeSeries) {
            let desiredAction = BatteryAction.IDLE;
            let maxPowerBySoc = 0;
            let powerKw = 0;

            // 1. Decide desired action from price alone
            if (
                timeSeriesItem.lmp <= batterySpecification.chargeBelow &&
                currentSoc < 1.0
            ) {
                desiredAction = BatteryAction.CHARGE;
            } else if (
                timeSeriesItem.lmp >= batterySpecification.dischargeAbove &&
                currentSoc > 0.0
            ) {
                desiredAction = BatteryAction.DISCHARGE;
            }

            // 2. Clip desired power to what's physically feasible
            if (desiredAction === BatteryAction.CHARGE) {
                maxPowerBySoc =
                    ((1.0 - currentSoc) * batterySpecification.capacityKwh) /
                    dtHours;
                powerKw = Math.min(
                    batterySpecification.powerLimitKw,
                    maxPowerBySoc,
                );
            } else if (desiredAction === BatteryAction.DISCHARGE) {
                maxPowerBySoc =
                    (currentSoc * batterySpecification.capacityKwh) / dtHours;
                powerKw = Math.min(
                    batterySpecification.powerLimitKw,
                    maxPowerBySoc,
                );
            } else {
                powerKw = 0;
            }

            // 3. Convert power to energy for this interval
            const energyKwh = powerKw * dtHours;

            // 4. Update SoC, applying round-trip efficiency on the way in
            if (desiredAction === BatteryAction.CHARGE) {
                currentSoc +=
                    (energyKwh *
                        Math.sqrt(batterySpecification.roundTripEfficiency)) /
                    batterySpecification.capacityKwh;
            } else if (desiredAction === BatteryAction.DISCHARGE) {
                currentSoc -=
                    energyKwh /
                    Math.sqrt(batterySpecification.roundTripEfficiency) /
                    batterySpecification.capacityKwh;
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
            kind: DeviceKind.BATTERY,
            timeseries: batteryTimeSeries,
            cost: cost,
            revenue: revenue,
            cycleEnergyKwh: cycleEnergyKwh,
            mapLocation: {
                x,
                y,
            },
        };
    }
}
