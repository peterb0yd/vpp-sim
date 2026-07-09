import { get, post, route } from "remix/routes";

export const routes = route({
    assets: get("/assets/*path"),
    home: "/",
    api: route("api", {
        signals: route("signals", {
            prices: get("prices"),
            emissions: get("emissions"),
        }),
        simulate: post("simulate"),
    }),
});
