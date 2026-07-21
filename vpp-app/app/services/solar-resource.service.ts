import { openLazyFile } from "remix/fs";
import type { SolarResourceTimeSeries } from "../types/solar-resource.types.ts";
import neatCsv from "neat-csv";

// CSV HEADERS: time,electricity,irradiance_direct,irradiance_diffuse,temperature
const SolarResourceHeaders = {
    TIME: "time",
    ELECTRICITY: "electricity",
    IRRADIANCE_DIRECT: "irradiance_direct",
    IRRADIANCE_DIFFUSE: "irradiance_diffuse",
    TEMPERATURE: "temperature",
} as const;

type GetSolarResourceTimeSeriesRequest = {
    location: string;
    start: string | undefined;
    end: string | undefined;
    // latitude: number; // TODO: Implement this
    // longitude: number; // TODO: Implement this
};

export class SolarResourceService {
    static async getSolarResourceTimeSeries(
        request: GetSolarResourceTimeSeriesRequest,
    ): Promise<SolarResourceTimeSeries> {
        const { location, start, end } = request;
        const solarResourceTimeSeries: SolarResourceTimeSeries = [];
        let file = openLazyFile("./data/ninja_pv_data_2019-06-29.csv");
        let text = await file.text();
        const data = await neatCsv(text, {
            headers: [
                SolarResourceHeaders.TIME,
                SolarResourceHeaders.ELECTRICITY,
                SolarResourceHeaders.IRRADIANCE_DIRECT,
                SolarResourceHeaders.IRRADIANCE_DIFFUSE,
                SolarResourceHeaders.TEMPERATURE,
            ],
        });

        // IGNORE FIRST ROW (HEADERS)
        for (const row of data.slice(1)) {
            const date = new Date();
            const [_, timeString] = row[SolarResourceHeaders.TIME].split(" ");
            const [hour] = timeString.split(":");
            date.setHours(Number(hour) - 1);
            date.setMinutes(0);
            date.setSeconds(0);

            const ts = date.toISOString();
            const capacityFactor = Number(
                row[SolarResourceHeaders.ELECTRICITY],
            );

            solarResourceTimeSeries.push({
                ts,
                capacityFactor,
            });
        }
        return solarResourceTimeSeries;
    }
}
