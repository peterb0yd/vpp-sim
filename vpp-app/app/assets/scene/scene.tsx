import { addEventListeners, type Handle } from "remix/ui";
import { Battery } from "./entities/battery.tsx";
import { PowerGrid } from "./entities/power-grid.tsx";
import { ResidentialSolar } from "./entities/residential-solar.tsx";
import { EnergyFlowLine } from "./components/energy-flow-line.tsx";
import type { SimulationResult } from "../../types/simulation.types.ts";
import { HomePageProvider } from "../home-page/provider.tsx";
import { EntityKind } from "./enums/entity.enums.ts";
import { EnergyFlowDirection } from "./enums/energy.enums.ts";

type SceneProps = {
    simulation: SimulationResult;
};

const SCENE_WIDTH = 1890;
const SCENE_HEIGHT = 800;

const POWER_GRID_X = SCENE_WIDTH / 2 - PowerGrid.WIDTH / 2;
const POWER_GRID_Y = SCENE_HEIGHT / 2 - PowerGrid.HEIGHT / 2;

const getEntityMapLocation = (
    x: number,
    y: number,
    width: number,
    height: number,
) => {
    return {
        x: x * SCENE_WIDTH + width / 2,
        y: y * SCENE_HEIGHT + height / 2,
    };
};

const getEnergyFlowDirection = (action: string) => {
    action = action.toLowerCase();
    if (
        action === EnergyFlowDirection.CHARGE ||
        action === EnergyFlowDirection.GENERATE
    ) {
        return EnergyFlowDirection.CHARGE;
    } else if (action === EnergyFlowDirection.DISCHARGE) {
        return EnergyFlowDirection.DISCHARGE;
    } else if (
        action === EnergyFlowDirection.IDLE ||
        action === EnergyFlowDirection.CURTAIL
    ) {
        return EnergyFlowDirection.IDLE;
    } else {
        return EnergyFlowDirection.IDLE;
    }
};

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
            const Component =
                entity.kind === EntityKind.BATTERY ? Battery : ResidentialSolar;
            let mapLocation = getEntityMapLocation(
                entity.mapLocation.x,
                entity.mapLocation.y,
                Component.WIDTH,
                Component.HEIGHT,
            );
            return {
                ...entity,
                Component,
                x: mapLocation.x,
                y: mapLocation.y,
                soc: tsItem.soc,
                action: tsItem.action,
                cost: tsItem.cost,
                revenue: tsItem.revenue,
            };
        });

        const energyFlows = entities.map((entity: any) => {
            let tsItem = entity.timeseries[playbackState.currentIndex];
            let direction = getEnergyFlowDirection(tsItem.action);
            let mapLocation = getEntityMapLocation(
                entity.mapLocation.x,
                entity.mapLocation.y,
                entity.Component.WIDTH,
                entity.Component.HEIGHT,
            );
            return {
                fromX: mapLocation.x,
                fromY: mapLocation.y,
                fromWidth: entity.Component.WIDTH,
                fromHeight: entity.Component.HEIGHT,
                toX: POWER_GRID_X,
                toY: POWER_GRID_Y,
                toWidth: PowerGrid.WIDTH,
                toHeight: PowerGrid.HEIGHT,
                direction,
            };
        });

        return (
            <svg
                viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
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

                {entities.map((entity) => (
                    <entity.Component
                        key={entity.name}
                        x={entity.x}
                        y={entity.y}
                        soc={entity.soc}
                        action={entity.action}
                        cost={entity.cost}
                        revenue={entity.revenue}
                    />
                ))}
            </svg>
        );
    };
}
