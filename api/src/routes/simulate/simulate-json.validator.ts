import { validator } from "hono/validator";
import * as z from "zod";

const batteryJsonSchema = z.object({
    capacity_kwh: z.number().min(0),
    power_limit_kw: z.number().min(0),
    round_trip_efficiency: z.number().min(0).max(1),
    initial_soc: z.number().min(0).max(1),
});

const strategyJsonSchema = z.object({
    charge_below: z.number().min(0),
    discharge_above: z.number().min(0),
});

const simulateJsonSchema = z.object({
    battery: batteryJsonSchema,
    strategy: strategyJsonSchema,
});

export const simulateJsonValidator = validator("json", (value, c) => {
    const parsed = simulateJsonSchema.safeParse(value);
    if (!parsed.success) {
        return c.json({ error: "Invalid simulate post body" }, 400);
    }
    return parsed.data;
});
