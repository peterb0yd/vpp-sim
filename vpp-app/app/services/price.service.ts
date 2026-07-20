import neatCsv from "neat-csv";
import { openLazyFile } from "remix/fs";
import type { PriceTimeSeries } from "../types/prices.types.ts";

const STATION_DELIMETER = "-";

const PriceHeaders = {
    DELIVERY_HOUR: "Delivery Hour",
    PRICING_LOCATION: "Pricing Location",
    LMP: "LMP",
    ENERGY_LOSS_PRICE: "Energy Loss Price",
    ENERGY_CONGESTION_PRICE: "Energy Congestion Price",
} as const;

type TimeSeries = {
    ts: string;
    lmp: number;
    energyLossPrice: number;
    energyCongestionPrice: number;
};

async function loadPriceCsvText() {
    let file = openLazyFile("./data/PUB_DAHourlyEnergyLMP.csv");
    let text = await file.text();
    return text;
}

type GetPriceTimeSeriesRequest = {
    location: string;
    start: string | undefined;
    end: string | undefined;
    market?: string;
    components?: boolean;
};

export class PriceService {
    static async getPriceTimeSeries({
        location,
        start,
        end,
        market,
        components,
    }: GetPriceTimeSeriesRequest): Promise<PriceTimeSeries> {
        const text = await loadPriceCsvText();
        const data = await neatCsv(text, {
            headers: [
                PriceHeaders.DELIVERY_HOUR,
                PriceHeaders.PRICING_LOCATION,
                PriceHeaders.LMP,
                PriceHeaders.ENERGY_LOSS_PRICE,
                PriceHeaders.ENERGY_CONGESTION_PRICE,
                PriceHeaders.ENERGY_LOSS_PRICE,
                PriceHeaders.ENERGY_CONGESTION_PRICE,
            ],
        });

        const filteredRows = data.filter((row: Record<string, string>) => {
            if (!row[PriceHeaders.PRICING_LOCATION]) {
                return false;
            }
            const fullLocation = row[PriceHeaders.PRICING_LOCATION];
            const [stationName] = fullLocation.split(STATION_DELIMETER);
            return stationName?.toLowerCase() === location.toLowerCase();
        });

        let timeSeries = filteredRows.map((row: Record<string, string>) => {
            const date = new Date();
            const hour = Number(row[PriceHeaders.DELIVERY_HOUR]) - 1;
            date.setHours(hour);
            date.setMinutes(0);
            date.setSeconds(0);
            date.setMilliseconds(0);
            return {
                ts: date.toISOString(),
                lmp: Number(row[PriceHeaders.LMP]),
                energyLossPrice: Number(row[PriceHeaders.ENERGY_LOSS_PRICE]),
                energyCongestionPrice: Number(
                    row[PriceHeaders.ENERGY_CONGESTION_PRICE],
                ),
            } satisfies TimeSeries;
        });

        if (start) {
            timeSeries = timeSeries.filter((s) => s.ts >= start);
        }

        if (end) {
            timeSeries = timeSeries.filter((s) => s.ts <= end);
        }

        return timeSeries;
    }
}
