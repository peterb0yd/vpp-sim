import type { BatteryAction } from "../enums/battery.enums.ts";
import type { EntityKind } from "../enums/entity.enums.ts";
import type { Battery, Strategy } from "./battery.types.ts";

export type SimulationRequest = {
    location: string;
    start?: string;
    end?: string;
    battery: Battery;
    strategy: Strategy;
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

export type SimulationEntityResult = {
    name: string;
    kind: EntityKind;
    timeseries: BatterySimulationTimeSeries;
    cost: number;
    revenue: number;
    cycleEnergyKwh: number;
};

export type TimeSeriesItem = {
    ts: string;
    price: number;
};

export type SimulationResult = {
    entities: SimulationEntityResult[];
    timeseries: TimeSeriesItem[];
};
