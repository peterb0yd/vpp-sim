import { createRouter, type MiddlewareContext } from "remix/router";
import { staticFiles } from "remix/middleware/static";

import controller from "./actions/controller.tsx";
import apiController from "./actions/api/controller.ts";
import signalsController from "./actions/api/signals/controller.ts";
import { render } from "./middleware/render.tsx";
import { routes } from "./routes.ts";
import { json } from "./middleware/json.tsx";

type AppContext = MiddlewareContext<[ReturnType<typeof render>]>;

declare module "remix/router" {
    interface RouterTypes {
        context: AppContext;
    }
}

export const router = createRouter<AppContext>({
    middleware: [staticFiles("./public", { index: false }), render(), json()],
});

router.map(routes, controller);
router.map(routes.api, apiController);
router.map(routes.api.signals, signalsController);
