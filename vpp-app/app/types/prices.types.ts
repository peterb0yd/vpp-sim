export type PriceTimeSeriesItem = {
    ts: string;
    lmp: number;
    energyLossPrice: number;
    energyCongestionPrice: number;
};

export type PriceTimeSeries = PriceTimeSeriesItem[];
