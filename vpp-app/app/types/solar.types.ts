import type { SolarAction } from "../enums/solar.enums.ts";

export type SolarSpecification = {
    dcCapacityKw: number;
    acCapacityKw: number;
    derateFactor: number;
    exportLimitKw?: number;
} & ({ curtailable: true; curtailBelow: number } | { curtailable: false });

export type SolarSimulationTimeSeriesItem = {
    ts: string;
    price: number;
    action: SolarAction;
    availablePowerKw: number;
    powerKw: number;
    energyKwh: number;
    curtailedKwh: number;
    revenue: number;
};

export type SolarSimulationTimeSeries = SolarSimulationTimeSeriesItem[];
