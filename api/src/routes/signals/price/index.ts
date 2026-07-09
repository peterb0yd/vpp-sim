import { Hono } from "hono";
import { PriceService } from "../../../shared/services/price-service/price-service";
import { priceQueryValidator } from "../../../shared/validators/price-query.validator";

const app = new Hono();

app.get("/", priceQueryValidator, async (c) => {
    const { location, start, end, market, components } = c.req.valid("query");
    const timeSeries = await PriceService.getPriceTimeSeries(
        location,
        start,
        end,
        market,
        components,
    );

    return c.json({
        meta: {
            start: start,
            end: end,
            location,
            market,
            unit: "CAD/MWh",
        },
        series: timeSeries,
    });
});

export default app;
