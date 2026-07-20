import { clientEntry, css, type Handle } from "remix/ui";
import { EnergyFlowDirection } from "../types/energy.types.ts";

type EnergyFlowLineProps = {
    fromX: number;
    fromY: number;
    fromWidth: number;
    fromHeight: number;
    toX: number;
    toWidth: number;
    toHeight: number;
    toY: number;
    direction: EnergyFlowDirection;
};

export let EnergyFlowLine = clientEntry(
    import.meta.url,
    function EnergyFlowLine(handle: Handle<EnergyFlowLineProps>) {
        const {
            fromX: fromXStart,
            fromY: fromYStart,
            fromWidth,
            fromHeight,
            toX: toXStart,
            toY: toYStart,
            toWidth,
            toHeight,
            direction,
        } = handle.props;

        const fromX = fromXStart + fromWidth / 2;
        const fromY = fromYStart + fromHeight / 2;
        const toX = toXStart + toWidth / 2;
        const toY = toYStart + toHeight / 2;
        const animationDirection =
            direction === EnergyFlowDirection.CHARGE ? "forward" : "reverse";

        const style = {
            animation: `energy-flow-dash 0.8s linear infinite ${animationDirection}`,
        };

        return () => (
            <line
                x1={fromX}
                y1={fromY}
                x2={toX}
                y2={toY}
                mix={energyFlowMix}
                style={style}
            />
        );
    },
);

const DASH_LENGTH = 10;
const GAP_LENGTH = 8;

const energyFlowMix = css({
    stroke: "#22c55e",
    strokeWidth: 3,
    strokeLinecap: "round",
    fill: "none",
    strokeDasharray: `${DASH_LENGTH} ${GAP_LENGTH}`,
    filter: "drop-shadow(0 0 2px rgba(34, 197, 94, 0.85))",
    animation: "energy-flow-dash 0.8s linear infinite",
    "@keyframes energy-flow-dash": {
        // Negative offset moves the dash pattern from (x1,y1) toward (x2,y2).
        to: { strokeDashoffset: `${-(DASH_LENGTH + GAP_LENGTH)}` },
    },
});
