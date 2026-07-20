import { type Handle } from "remix/ui";
import type { EntityProps } from "../types/entity.types.ts";
import { EnergyFlowDirection } from "../types/energy.types.ts";
import { ChargeMeter } from "../components/charge-meter.tsx";

const EV_WIDTH = 180;
const EV_HEIGHT = 100;

type EVProps = EntityProps & {
    width?: number;
    height?: number;
    soc?: number;
    action?: EnergyFlowDirection;
};

EV.WIDTH = EV_WIDTH;
EV.HEIGHT = EV_HEIGHT;

// Drawn in the same pseudo-isometric style as the buildings: the near side
// faces the viewer and depth recedes up-right along a (+4, -3) slope. Top
// surfaces (hood, glass, trunk) and the rear face are the near-side edges
// offset by the depth vector (+6, -4.5).
export function EV(handle: Handle<EVProps>) {
    let {
        width = EV_WIDTH,
        height = EV_HEIGHT,
        x = 0,
        y = 0,
        soc = 1,
        action = EnergyFlowDirection.DISCHARGE,
    }: EVProps = handle.props;

    let isCharging = action === EnergyFlowDirection.CHARGE;

    return () => (
        <>
            <ChargeMeter
                id={`ev-${x}-${y}`}
                x={x}
                y={y}
                width={width}
                level={soc}
                isCharging={isCharging}
            />
            <svg
                width={width}
                height={height}
                viewBox="0 0 80 40"
                x={x}
                y={y}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Electric vehicle"
            >
                {/* Near side body */}
                <path
                    d="M 8,31
                   L 6,30.4
                   Q 4.9,29.6 5,27.5
                   Q 5.1,25.6 6.5,25.1
                   L 10,24.3
                   L 20.5,23.1
                   L 26.5,17.3
                   L 47.5,16.5
                   L 59,19.9
                   L 66,20.8
                   Q 67.4,21.6 67.5,23.4
                   Q 67.6,26.8 67,28.6
                   Q 66.5,30.1 64.8,30.5
                   L 60.5,31
                   A 6 6 0 0 0 48.5,31
                   L 27.5,31
                   A 6 6 0 0 0 15.5,31
                   Z"
                    fill="#dbe3ec"
                    stroke="#64748b"
                    strokeWidth={0.5}
                />

                {/* Bumper top */}
                <polygon
                    points="6.5,25.1 10,24.3 16,19.8 12.5,20.6"
                    fill="#eef2f7"
                    stroke="#64748b"
                    strokeWidth={0.4}
                />
                {/* Hood */}
                <polygon
                    points="10,24.3 20.5,23.1 26.5,18.6 16,19.8"
                    fill="#eef2f7"
                    stroke="#64748b"
                    strokeWidth={0.4}
                />
                {/* Windshield */}
                <polygon
                    points="20.5,23.1 26.5,17.3 32.5,12.8 26.5,18.6"
                    fill="#475569"
                    stroke="#334155"
                    strokeWidth={0.4}
                />
                {/* Glass roof */}
                <polygon
                    points="26.5,17.3 47.5,16.5 53.5,12 32.5,12.8"
                    fill="#3f4f63"
                    stroke="#334155"
                    strokeWidth={0.4}
                />
                {/* Rear glass */}
                <polygon
                    points="47.5,16.5 59,19.9 65,15.4 53.5,12"
                    fill="#475569"
                    stroke="#334155"
                    strokeWidth={0.4}
                />
                {/* Trunk top */}
                <polygon
                    points="59,19.9 66,20.8 72,16.3 65,15.4"
                    fill="#eef2f7"
                    stroke="#64748b"
                    strokeWidth={0.4}
                />
                {/* Rear face */}
                <path
                    d="M 66,20.8
                   Q 67.4,21.6 67.5,23.4
                   Q 67.6,26.8 67,28.6
                   Q 66.5,30.1 64.8,30.5
                   L 70.8,26
                   Q 72.5,25.6 73,24.1
                   Q 73.6,22.3 73.5,18.9
                   Q 73.4,17.1 72,16.3
                   Z"
                    fill="#b6c2d0"
                    stroke="#64748b"
                    strokeWidth={0.5}
                />
                {/* Taillight bar on the rear face */}
                <polygon
                    points="67.1,22.6 73.1,18.2 73.15,19.5 67.15,23.9"
                    fill="#dc2626"
                    stroke="#b91c1c"
                    strokeWidth={0.3}
                />

                {/* Side glass */}
                <path
                    d="M 23,22.4
                   L 27.2,18
                   L 47.2,17.2
                   L 56,20.3
                   L 46,21.3
                   Q 36,22.1 23,22.4
                   Z"
                    fill="#475569"
                    stroke="#334155"
                    strokeWidth={0.4}
                />
                {/* B-pillar */}
                <line
                    x1={37.5}
                    y1={17.6}
                    x2={37.2}
                    y2={21.9}
                    stroke="#1e293b"
                    strokeWidth={0.7}
                />

                {/* Side mirror */}
                <rect
                    x={21.4}
                    y={20.8}
                    width={2}
                    height={1.1}
                    rx={0.3}
                    fill="#64748b"
                />

                {/* Door seams */}
                <path
                    d="M 32,22.3 L 31.7,30.7"
                    stroke="#94a3b8"
                    strokeWidth={0.5}
                />
                <path
                    d="M 45.5,21.5 L 45.8,30.7"
                    stroke="#94a3b8"
                    strokeWidth={0.5}
                />
                {/* Door handles */}
                <rect
                    x={33}
                    y={23.6}
                    width={3.2}
                    height={0.8}
                    rx={0.4}
                    fill="#94a3b8"
                />
                <rect
                    x={46.5}
                    y={23.8}
                    width={3.2}
                    height={0.8}
                    rx={0.4}
                    fill="#94a3b8"
                />

                {/* Character line */}
                <path
                    d="M 7.5,26.8 L 64.5,25.4"
                    stroke="#b6c2d0"
                    strokeWidth={0.5}
                />
                {/* Rocker shading */}
                <rect x={27.5} y={30} width={21} height={1} fill="#b6c2d0" />

                {/* Headlight */}
                <polygon
                    points="5.9,25.4 10.3,24.5 10.4,25.7 6.1,26.4"
                    fill="#dbeafe"
                    stroke="#60a5fa"
                    strokeWidth={0.4}
                />
                {/* Front intake */}
                <rect
                    x={5.3}
                    y={28.2}
                    width={2.8}
                    height={1.3}
                    rx={0.4}
                    fill="#94a3b8"
                />

                {/* Charge port with ready indicator */}
                <rect
                    x={60.8}
                    y={21.9}
                    width={2.4}
                    height={1.7}
                    rx={0.4}
                    fill="#f8fafc"
                    stroke="#94a3b8"
                    strokeWidth={0.4}
                />
                <circle cx={62} cy={22.75} r={0.4} fill="#22c55e" />

                {/* Lightning bolt badge */}
                <polygon
                    points="36.8,22.8 33.4,26.6 35.8,26.6 35.4,29.4 39.6,24.8 37.2,24.8 37.6,22.8"
                    fill="#f59e0b"
                    stroke="#d97706"
                    strokeWidth={0.5}
                    strokeLinejoin="round"
                />

                {/* Front wheel */}
                <circle
                    cx={21.5}
                    cy={31}
                    r={4.8}
                    fill="#1f2937"
                    stroke="#111827"
                    strokeWidth={0.5}
                />
                <circle
                    cx={21.5}
                    cy={31}
                    r={2.9}
                    fill="#cbd5e1"
                    stroke="#64748b"
                    strokeWidth={0.4}
                />
                <g stroke="#475569" strokeWidth={0.7} strokeLinecap="round">
                    <line x1={22.36} y1={31.28} x2={24.07} y2={31.83} />
                    <line x1={21.5} y1={31.9} x2={21.5} y2={33.7} />
                    <line x1={20.64} y1={31.28} x2={18.93} y2={31.83} />
                    <line x1={20.97} y1={30.27} x2={19.91} y2={28.82} />
                    <line x1={22.03} y1={30.27} x2={23.09} y2={28.82} />
                </g>
                <circle cx={21.5} cy={31} r={0.8} fill="#64748b" />

                {/* Rear wheel */}
                <circle
                    cx={54.5}
                    cy={31}
                    r={4.8}
                    fill="#1f2937"
                    stroke="#111827"
                    strokeWidth={0.5}
                />
                <circle
                    cx={54.5}
                    cy={31}
                    r={2.9}
                    fill="#cbd5e1"
                    stroke="#64748b"
                    strokeWidth={0.4}
                />
                <g stroke="#475569" strokeWidth={0.7} strokeLinecap="round">
                    <line x1={55.36} y1={31.28} x2={57.07} y2={31.83} />
                    <line x1={54.5} y1={31.9} x2={54.5} y2={33.7} />
                    <line x1={53.64} y1={31.28} x2={51.93} y2={31.83} />
                    <line x1={53.97} y1={30.27} x2={52.91} y2={28.82} />
                    <line x1={55.03} y1={30.27} x2={56.09} y2={28.82} />
                </g>
                <circle cx={54.5} cy={31} r={0.8} fill="#64748b" />
            </svg>
        </>
    );
}
