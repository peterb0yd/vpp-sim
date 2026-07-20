import * as s from "remix/data-schema";
import { createController } from "remix/router";
import { StatusCodes } from "http-status-codes";

import { routes } from "../../../routes.ts";
import { PriceService } from "../../../services/price.service.ts";
import { pricesQuerySchema } from "../../../schemas/prices-query.schema.ts";
import { jsonResponse } from "../../../utils/json-response.ts";

export default createController(routes.api.signals, {
    actions: {
        async prices(context) {
            const parsed = s.parseSafe(
                pricesQuerySchema,
                context.url.searchParams,
            );
            if (!parsed.success) {
                return jsonResponse(
                    {
                        error: "Invalid query parameters",
                        issues: parsed.issues,
                    },
                    StatusCodes.BAD_REQUEST,
                );
            }

            const { location, start, end, market, components } = parsed.value;
            const timeSeries = await PriceService.getPriceTimeSeries({
                location,
                start,
                end,
                market,
                components,
            });

            return jsonResponse({
                meta: {
                    start,
                    end,
                    location,
                    market,
                    unit: "CAD/MWh",
                },
                series: timeSeries,
            });
        },
        async emissions(context) {
            return jsonResponse({
                message: "Hello, world!",
            });
        },
    },
});
