import type { BatteryAction } from "../enums/battery.enums.ts";
import type { EntityKind } from "../enums/entity.enums.ts";
import type {
    BatterySpecification,
    BatterySimulationTimeSeries,
} from "./battery.types.ts";
import type {
    SolarSimulationTimeSeries,
    SolarSpecification,
} from "./solar.types.ts";

export type SimulationRequest = {
    location: string;
    start?: string;
    end?: string;
    batterySpecification: BatterySpecification;
    solarSpecification: SolarSpecification;
};

export type SimulationEntityResult = {
    name: string;
    kind: EntityKind;
    timeseries: BatterySimulationTimeSeries | SolarSimulationTimeSeries;
    cost?: number;
    revenue?: number;
    cycleEnergyKwh: number;
    mapLocation: {
        x: number;
        y: number;
    };
};

export type TimeSeriesItem = {
    ts: string;
    price: number;
    capacityFactor: number;
};

export type SimulationResult = {
    entities: SimulationEntityResult[];
    timeseries: TimeSeriesItem[];
};
