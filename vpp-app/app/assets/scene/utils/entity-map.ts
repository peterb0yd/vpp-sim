import { ResidentialSolar } from "../entities/residential-solar.tsx";
import { CommercialSolar } from "../entities/commercial-solar.tsx";
import { Battery } from "../entities/battery.tsx";
import { PowerGrid } from "../entities/power-grid.tsx";
import { EV } from "../entities/ev.tsx";
import { ResidentialSolarWithEV } from "../entities/residential-solar-with-ev.tsx";
import type { EntityPlacement, EnergyFlow } from "../types/entity.types.ts";

export const SCENE_WIDTH = 1890;
export const SCENE_HEIGHT = 800;

export const energyFlows: EnergyFlow[] = [];
