import * as s from "remix/data-schema";

export const batteryJsonSchema = s.object({
    capacityKwh: s.number(),
    powerLimitKw: s.number(),
    roundTripEfficiency: s.number(),
    initialSoc: s.number(),
});

export const strategyJsonSchema = s.object({
    chargeBelow: s.number(),
    dischargeAbove: s.number(),
});

export const simulateJsonSchema = s.object({
    battery: batteryJsonSchema,
    strategy: strategyJsonSchema,
});
