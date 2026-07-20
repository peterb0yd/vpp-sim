import type { Battery, Strategy } from "../types/battery.types.ts";
import {
    type SimulationResult,
    type SimulationRequest,
} from "../types/simulation.types.ts";
import { BatteryService } from "./battery.service.ts";
import { PriceService } from "./price.service.ts";

const INTERVAL_MINUTES = 60;

export class SimulateService {
    static INTERVAL_MINUTES = INTERVAL_MINUTES;

    static async getSimulation({
        location,
        start,
        end,
        battery,
        strategy,
    }: SimulationRequest): Promise<SimulationResult> {
        // Get price time series
        const timeSeries = await PriceService.getPriceTimeSeries({
            location,
            start,
            end,
        });

        if (!timeSeries.length) {
            return {
                timeseries: [],
                entities: [],
            };
        }

        const firstTime = new Date(timeSeries[0].ts);
        const cmpTime = new Date(timeSeries[1].ts);
        const dtHours =
            (cmpTime.getTime() - firstTime.getTime()) /
            (1000 * 60 * INTERVAL_MINUTES);

        // Run hard-coded battery simulation
        const battery1Result = await BatteryService.getBatterySimulation({
            name: "battery-1",
            dtHours,
            battery,
            strategy,
            priceTimeSeries: timeSeries,
        });

        const timeseriesItems = timeSeries.map((item) => ({
            ts: item.ts,
            price: item.lmp,
        }));

        return {
            timeseries: timeseriesItems,
            entities: [battery1Result],
        };
    }
}
