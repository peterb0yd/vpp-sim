import { createController } from "remix/router";

import { assetServer } from "../assets.ts";
import { routes } from "../routes.ts";
import { HomePage } from "../ui/pages/home.tsx";
import { SimulateService } from "../services/simulate.service.ts";

export default createController(routes, {
    actions: {
        async assets(context) {
            return (
                (await assetServer.fetch(context.request)) ??
                new Response("Not Found", { status: 404 })
            );
        },
        async home(context) {
            const simulationData = await SimulateService.getSimulation({
                location: "ZURICH",
                // TODO: start: new Date("2026-01-01"),
                // TODO: end: new Date("2026-01-02"),
                batterySpecification: {
                    capacityKwh: 1000,
                    powerLimitKw: 200,
                    roundTripEfficiency: 0.9,
                    initialSoc: 0.8,
                    chargeBelow: 40,
                    dischargeAbove: 50,
                },
                solarSpecification: {
                    dcCapacityKw: 1000,
                    derateFactor: 0.9,
                    acCapacityKw: 1000,
                    curtailable: true,
                    curtailBelow: 100,
                },
            });
            return context.render(<HomePage simulation={simulationData} />);
        },
    },
});
