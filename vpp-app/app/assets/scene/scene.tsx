import { addEventListeners, clientEntry, css, type Handle } from "remix/ui";
import { Battery } from "./entities/battery.tsx";
import { CommercialSolar } from "./entities/commercial-solar.tsx";
import { EV } from "./entities/ev.tsx";
import { PowerGrid } from "./entities/power-grid.tsx";
import { ResidentialSolar } from "./entities/residential-solar.tsx";
import { ResidentialSolarWithEV } from "./entities/residential-solar-with-ev.tsx";
import type { EntityPlacement, EnergyFlow } from "./types/entity.types.ts";
import { EnergyFlowLine } from "./components/energy-flow-line.tsx";
import { EnergyFlowDirection } from "./types/energy.types.ts";
import { HomePageMain } from "../home-page/main.tsx";
import type { PlaybackState } from "../playback-controls/playback-state.ts";
import type { SimulationResult } from "../../types/simulation.types.ts";
import { HomePageProvider } from "../home-page/provider.tsx";

type SceneProps = {
    simulation: SimulationResult;
};

const SCENE_WIDTH = 1890;
const SCENE_HEIGHT = 800;

const POWER_GRID_X = SCENE_WIDTH / 2 - PowerGrid.WIDTH / 2;
const POWER_GRID_Y = SCENE_HEIGHT / 2 - PowerGrid.HEIGHT / 2;

export function Scene(handle: Handle<SceneProps>) {
    let { simulation } = handle.props;
    let playbackState = handle.context.get(HomePageProvider);
    let { entities: simulationEntities } = simulation;

    addEventListeners(playbackState, handle.signal, {
        indexchange() {
            handle.update();
        },
    });

    return () => {
        const entities = simulationEntities.map((entity: any) => {
            let tsItem = entity.timeseries[playbackState.currentIndex];
            return {
                ...entity,
                Component: Battery, // TEMP!
                x: SCENE_WIDTH / 2 - Battery.WIDTH / 2 + Battery.WIDTH * 2,
                y: SCENE_HEIGHT / 2 - Battery.HEIGHT / 2,
                soc: tsItem.soc,
                action: tsItem.action,
                cost: tsItem.cost,
                revenue: tsItem.revenue,
            };
        });

        const energyFlows = entities.map((entity: any) => {
            return {
                fromX: entity.x,
                fromY: entity.y,
                fromWidth: Battery.WIDTH,
                fromHeight: Battery.HEIGHT,
                toX: POWER_GRID_X,
                toY: POWER_GRID_Y,
                toWidth: PowerGrid.WIDTH,
                toHeight: PowerGrid.HEIGHT,
                direction: EnergyFlowDirection.DISCHARGE,
            };
        });

        return (
            <svg
                viewBox={`0 0 1000 1000`}
                width={SCENE_WIDTH}
                height={SCENE_HEIGHT}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Virtual power plant energy flow diagram"
            >
                {energyFlows.map((flow) => (
                    <EnergyFlowLine
                        fromX={flow.fromX}
                        fromY={flow.fromY}
                        fromWidth={flow.fromWidth}
                        fromHeight={flow.fromHeight}
                        toX={flow.toX}
                        toY={flow.toY}
                        toWidth={flow.toWidth}
                        toHeight={flow.toHeight}
                        direction={flow.direction}
                    />
                ))}

                <PowerGrid
                    x={SCENE_WIDTH / 2 - PowerGrid.WIDTH / 2}
                    y={SCENE_HEIGHT / 2 - PowerGrid.HEIGHT / 2}
                />

                {entities.map((entity) => {
                    return (
                        <entity.Component
                            key={entity.name}
                            x={entity.x}
                            y={entity.y}
                            soc={entity.soc}
                            action={entity.action}
                            cost={entity.cost}
                            revenue={entity.revenue}
                        />
                    );
                })}
            </svg>
        );
    };
}
