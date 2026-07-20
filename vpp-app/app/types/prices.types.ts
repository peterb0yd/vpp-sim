/*
ts: date.toISOString(),
                lmp: Number(row[PriceHeaders.LMP]),
                energyLossPrice: Number(row[PriceHeaders.ENERGY_LOSS_PRICE]),
                energyCongestionPrice: Number(
                    row[PriceHeaders.ENERGY_CONGESTION_PRICE],
                ),
                */

export type PriceTimeSeriesItem = {
    ts: string;
    lmp: number;
    energyLossPrice: number;
    energyCongestionPrice: number;
};

export type PriceTimeSeries = PriceTimeSeriesItem[];
