import { DeviceKind } from "../enums/entity.enums.ts";
import { SolarAction } from "../enums/solar.enums.ts";
import type {
    SimulationEntityResult,
    TimeSeriesItem,
} from "../types/simulation.types.ts";
import type {
    SolarSimulationTimeSeries,
    SolarSpecification,
} from "../types/solar.types.ts";

type SolarSimulationRequest = {
    name: string;
    dtHours: number;
    solarSpecification: SolarSpecification;
    timeSeriesItems: TimeSeriesItem[];
    x: number;
    y: number;
};

export class SolarService {
    static async getSolarSimulation(
        request: SolarSimulationRequest,
    ): Promise<SimulationEntityResult> {
        const { name, dtHours, solarSpecification, timeSeriesItems, x, y } =
            request;

        const solarTimeSeries: SolarSimulationTimeSeries = [];
        let revenue = 0;
        let cycleEnergyKwh = 0;

        for (const timeSeriesItem of timeSeriesItems) {
            let desiredAction = SolarAction.IDLE;

            // 1. Get available power
            let availablePowerKw =
                solarSpecification.dcCapacityKw *
                solarSpecification.derateFactor *
                timeSeriesItem.capacityFactor;

            availablePowerKw = Math.min(
                availablePowerKw,
                solarSpecification.acCapacityKw,
            );

            // 2. Get desired action
            if (
                availablePowerKw > 0 &&
                solarSpecification.curtailable &&
                timeSeriesItem.price <= solarSpecification.curtailBelow
            ) {
                desiredAction = SolarAction.CURTAIL;
            } else if (availablePowerKw > 0) {
                desiredAction = SolarAction.GENERATE;
            }

            // 3. Get power
            let powerKw = 0;
            if (desiredAction === SolarAction.GENERATE) {
                powerKw = availablePowerKw;
            } else {
                powerKw = 0;
            }

            // 4. Get energy
            const energyKwh = powerKw * dtHours;
            cycleEnergyKwh += energyKwh;
            const curtailedKwh = solarSpecification.curtailable
                ? (availablePowerKw - powerKw) * dtHours
                : 0;

            // 5. Get revenue
            revenue += energyKwh * timeSeriesItem.price;

            // 6. Add to time series
            solarTimeSeries.push({
                ts: timeSeriesItem.ts,
                price: timeSeriesItem.price,
                action: desiredAction,
                availablePowerKw,
                powerKw,
                energyKwh,
                curtailedKwh,
                revenue,
            });
        }

        return {
            name,
            kind: DeviceKind.SOLAR,
            timeseries: solarTimeSeries,
            revenue,
            cycleEnergyKwh,
            mapLocation: {
                x,
                y,
            },
        };
    }
}
