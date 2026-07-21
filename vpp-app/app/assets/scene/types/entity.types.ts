import type { ResidentialSolar } from "../entities/residential-solar.tsx";
import type { CommercialSolar } from "../entities/commercial-solar.tsx";
import type { Battery } from "../entities/battery.tsx";
import type { PowerGrid } from "../entities/power-grid.tsx";
import type { EV } from "../entities/ev.tsx";
import type { ResidentialSolarWithEV } from "../entities/residential-solar-with-ev.tsx";
import type { EnergyFlowDirection } from "../enums/energy.enums.ts";

export type EntityPlacement = {
    name: string;
    soc?: number;
    action?: "charge" | "discharge";
    Component:
        | typeof Battery
        | typeof CommercialSolar
        | typeof ResidentialSolar
        | typeof PowerGrid
        | typeof EV
        | typeof ResidentialSolarWithEV;
    x: number;
    y: number;
    index: number;
};

export type EnergyFlow = {
    from: number; // Index into `entities`
    to: number; // Index into `entities`
};

export type EntityProps = {
    x?: number;
    y?: number;
    flowDirection?: EnergyFlowDirection;
};
