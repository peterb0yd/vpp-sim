import type { BatteryAction } from "../enums/battery.enums.ts";

export type BatterySpecification = {
    capacityKwh: number;
    powerLimitKw: number;
    roundTripEfficiency: number;
    initialSoc: number;
    chargeBelow: number;
    dischargeAbove: number;
};

export type BatterySimulationTimeSeriesItem = {
    ts: string;
    price: number;
    action: BatteryAction;
    powerKw: number;
    energyKwh: number;
    soc: number;
    cost: number;
    revenue: number;
};

export type BatterySimulationTimeSeries = BatterySimulationTimeSeriesItem[];
