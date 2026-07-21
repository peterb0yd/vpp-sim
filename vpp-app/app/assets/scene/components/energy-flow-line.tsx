import { css, type Handle } from "remix/ui";
import { EnergyFlowDirection } from "../enums/energy.enums.ts";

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

export function EnergyFlowLine(handle: Handle<EnergyFlowLineProps>) {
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

    const origFromX = fromXStart + fromWidth / 2;
    const origFromY = fromYStart + fromHeight / 2;
    const origToX = toXStart + toWidth / 2;
    const origToY = toYStart + toHeight / 2;

    let fromX = origFromX;
    let fromY = origFromY;
    let toX = origToX;
    let toY = origToY;
    let infiniteAnimation = true;
    let stroke = "#22c55e";

    if (direction === EnergyFlowDirection.CHARGE) {
        stroke = "#22c55e";
        fromX = origToX;
        fromY = origToY;
        toX = origFromX;
        toY = origFromY;
    } else if (direction === EnergyFlowDirection.DISCHARGE) {
        stroke = "#ef4444";
    } else if (direction === EnergyFlowDirection.IDLE) {
        infiniteAnimation = false;
        stroke = "#888888";
    }

    console.log("direction", direction);

    const style = {
        animation: infiniteAnimation
            ? `energy-flow-dash 0.8s linear infinite`
            : "none",
        stroke,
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
}

const DASH_LENGTH = 10;
const GAP_LENGTH = 8;

const energyFlowMix = css({
    strokeWidth: 3,
    strokeLinecap: "round",
    fill: "none",
    strokeDasharray: `${DASH_LENGTH} ${GAP_LENGTH}`,
    filter: "drop-shadow(0 0 2px rgba(34, 197, 94, 0.85))",
    "@keyframes energy-flow-dash": {
        // Negative offset moves the dash pattern from (x1,y1) toward (x2,y2).
        to: { strokeDashoffset: `${-(DASH_LENGTH + GAP_LENGTH)}` },
    },
});
