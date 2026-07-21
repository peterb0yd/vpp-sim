import {
    type SimulationResult,
    type SimulationRequest,
} from "../types/simulation.types.ts";
import { BatteryService } from "./battery.service.ts";
import { PriceService } from "./price.service.ts";
import { SolarResourceService } from "./solar-resource.service.ts";
import { SolarService } from "./solar.service.ts";

const INTERVAL_MINUTES = 60;

export class SimulateService {
    static INTERVAL_MINUTES = INTERVAL_MINUTES;

    static async getSimulation({
        location,
        start,
        end,
        batterySpecification,
        solarSpecification,
    }: SimulationRequest): Promise<SimulationResult> {
        // Get price time series
        const timeSeries = await PriceService.getPriceTimeSeries({
            location,
            start,
            end,
        });

        // const { latitude, longitude } = await getLocationCoordinates(location); // TODO: Implement this

        const solarResourceTimeSeries =
            await SolarResourceService.getSolarResourceTimeSeries({
                location,
                start,
                end,
                // latitude,
                // longitude,
            });

        if (!timeSeries.length || !solarResourceTimeSeries.length) {
            return {
                timeseries: [],
                entities: [],
            };
        }

        if (timeSeries.length !== solarResourceTimeSeries.length) {
            console.error(
                "Time series and solar resource time series lengths do not match",
            );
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
            batterySpecification,
            priceTimeSeries: timeSeries,
            x: 0.2,
            y: 0.3,
        });

        // Merge price and solar resource time series
        // TODO: Use real data for both price and solar resource
        const timeSeriesItems = timeSeries.map((item, index) => ({
            ts: item.ts,
            price: item.lmp,
            capacityFactor: solarResourceTimeSeries[index].capacityFactor,
        }));

        // Run hard-coded solar simulation
        const solar1Result = await SolarService.getSolarSimulation({
            name: "solar-1",
            dtHours,
            solarSpecification,
            timeSeriesItems,
            x: 0.6,
            y: 0.3,
        });

        return {
            timeseries: timeSeriesItems,
            entities: [battery1Result, solar1Result],
        };
    }
}
