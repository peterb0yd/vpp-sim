import * as s from "remix/data-schema";
import * as coerce from "remix/data-schema/coerce";
import * as f from "remix/data-schema/form-data";

const isoDateString = s
    .string()
    .refine(
        (value) => !Number.isNaN(new Date(value).getTime()),
        "Must be a valid date",
    );

export const pricesQuerySchema = f.object({
    location: f.field(s.string()),
    start: f.field(s.optional(isoDateString)),
    end: f.field(s.optional(isoDateString)),
    market: f.field(s.optional(s.string())),
    components: f.field(s.optional(coerce.boolean())),
});
