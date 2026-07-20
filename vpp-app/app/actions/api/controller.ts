import { createController } from "remix/router";
import { routes } from "../../routes.ts";
import { SimulateService } from "../../services/simulate.service.ts";
import { jsonResponse } from "../../utils/json-response.ts";
import { StatusCodes } from "http-status-codes";
import * as s from "remix/data-schema";
import { pricesQuerySchema } from "../../schemas/prices-query.schema.ts";
import { simulateJsonSchema } from "../../schemas/simulate-json.schema.ts";
import { Json } from "../../middleware/json.tsx";

export default createController(routes.api, {
    actions: {
        async simulate(context) {
            // TODO: Implement simulation

            return jsonResponse(
                {
                    message: "Hello, world!",
                },
                StatusCodes.OK,
            );

            // const parsedBody = s.parseSafe(
            //     simulateJsonSchema,
            //     context.get(Json),
            // );
            // const parsedQuery = s.parseSafe(
            //     pricesQuerySchema,
            //     context.url.searchParams,
            // );

            // if (!parsedQuery.success) {
            //     return jsonResponse(
            //         {
            //             error: "Invalid query parameters",
            //             issues: parsedQuery.issues,
            //         },
            //         StatusCodes.BAD_REQUEST,
            //     );
            // }

            // if (!parsedBody.success) {
            //     return jsonResponse(
            //         {
            //             error: "Invalid body",
            //             issues: parsedBody.issues,
            //         },
            //         StatusCodes.BAD_REQUEST,
            //     );
            // }

            // const { battery, strategy } = parsedBody.value;
            // const {
            //     timeseries: batteryTimeSeries,
            //     cost,
            //     revenue,
            //     cycleEnergyKwh,
            // } = await SimulateService.getSimulation({
            //     location: parsedQuery.value.location,
            //     start: parsedQuery.value.start,
            //     end: parsedQuery.value.end,
            //     battery,
            //     strategy,
            // });

            // const firstTime = new Date(batteryTimeSeries[0].ts);
            // const cmpTime = new Date(batteryTimeSeries[1].ts);
            // const dtHours =
            //     (cmpTime.getTime() - firstTime.getTime()) /
            //     (1000 * 60 * SimulateService.INTERVAL_MINUTES);

            // return jsonResponse({
            //     meta: {
            //         start: parsedQuery.value.start,
            //         end: parsedQuery.value.end,
            //         location: parsedQuery.value.location,
            //         // market,
            //         interval_minutes:
            //             dtHours * SimulateService.INTERVAL_MINUTES,
            //     },
            //     battery: {
            //         capacity_kwh: battery.capacityKwh,
            //         power_limit_kw: battery.powerLimitKw,
            //         round_trip_efficiency: battery.roundTripEfficiency,
            //         initial_soc: battery.initialSoc,
            //     },
            //     timeseries: batteryTimeSeries,
            //     settlement: {
            //         cost: cost.toFixed(2),
            //         revenue: revenue.toFixed(2),
            //         net: (revenue - cost).toFixed(2),
            //         full_cycle_equivalents:
            //             cycleEnergyKwh / battery.capacityKwh,
            //     },
            // });
        },
    },
});
