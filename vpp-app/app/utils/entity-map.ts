/*
battery: {
                    capacityKwh: 1000,
                    powerLimitKw: 200,
                    roundTripEfficiency: 0.9,
                    initialSoc: 0.5,
                },
                strategy: {
                    chargeBelow: 0.2,
                    dischargeAbove: 0.8,
                }
                    */

import { EntityKind } from "../enums/entity.enums.ts";

export const EntityList = [
    {
        name: "battery-1",
        kind: EntityKind.BATTERY,
        capacityKwh: 1000,
        powerLimitKw: 200,
        roundTripEfficiency: 0.9,
        initialSoc: 0.5,
        chargeBelow: 0.2,
        dischargeAbove: 0.8,
    },
    {
        name: "battery-2",
        kind: EntityKind.BATTERY,
        capacityKwh: 1000,
        powerLimitKw: 200,
        roundTripEfficiency: 0.9,
        initialSoc: 0.5,
        chargeBelow: 0.2,
        dischargeAbove: 0.8,
    },
];
