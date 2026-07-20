import { type Handle } from "remix/ui";
import type { EntityProps } from "../types/entity.types.ts";
import { EnergyFlowDirection } from "../types/energy.types.ts";
import { ChargeMeter } from "../components/charge-meter.tsx";
import { Labels } from "../components/labels.tsx";

const BATTERY_WIDTH = 220;
const BATTERY_HEIGHT = 110;

type BatteryProps = EntityProps & {
    soc: number;
    action: EnergyFlowDirection;
    cost?: number;
    revenue?: number;
};

Battery.WIDTH = BATTERY_WIDTH;
Battery.HEIGHT = BATTERY_HEIGHT;

export function Battery(handle: Handle<BatteryProps>) {
    return () => {
        let { soc, action, cost, revenue, x = 0, y = 0 } = handle.props;
        let isCharging = action === EnergyFlowDirection.CHARGE;

        return (
            <>
                <Labels
                    x={x}
                    y={y}
                    width={BATTERY_WIDTH}
                    cost={cost}
                    revenue={revenue}
                />
                <ChargeMeter
                    id={`battery-${x}-${y}`}
                    x={x}
                    y={y}
                    width={BATTERY_WIDTH}
                    height={BATTERY_HEIGHT}
                    level={soc}
                    isCharging={isCharging}
                    gap={10}
                />
                <svg
                    width={BATTERY_WIDTH}
                    height={BATTERY_HEIGHT}
                    viewBox="0 0 80 40"
                    x={x}
                    y={y}
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Battery storage unit"
                >
                    {/* Top face */}
                    <polygon
                        points="4,10 16,4 76,4 64,10"
                        fill="#e4e4e7"
                        stroke="#a1a1aa"
                        strokeWidth={0.5}
                    />
                    {/* Right side face */}
                    <polygon
                        points="64,10 76,4 76,34 64,40"
                        fill="#d4d4d8"
                        stroke="#a1a1aa"
                        strokeWidth={0.5}
                    />
                    {/* Front face */}
                    <rect
                        x={4}
                        y={10}
                        width={60}
                        height={30}
                        fill="#fafafa"
                        stroke="#a1a1aa"
                        strokeWidth={0.5}
                    />

                    {/* Red accent stripe (front + wrapping around the side) */}
                    <rect x={4.5} y={13} width={59} height={2} fill="#dc2626" />
                    <polygon
                        points="64,13 75.5,7.25 75.5,9.25 64,15"
                        fill="#b91c1c"
                    />

                    {/* Door seams */}
                    <line
                        x1={14}
                        y1={10.5}
                        x2={14}
                        y2={39.5}
                        stroke="#d4d4d8"
                        strokeWidth={0.75}
                    />
                    <line
                        x1={24}
                        y1={10.5}
                        x2={24}
                        y2={39.5}
                        stroke="#d4d4d8"
                        strokeWidth={0.75}
                    />
                    <line
                        x1={34}
                        y1={10.5}
                        x2={34}
                        y2={39.5}
                        stroke="#d4d4d8"
                        strokeWidth={0.75}
                    />
                    <line
                        x1={44}
                        y1={10.5}
                        x2={44}
                        y2={39.5}
                        stroke="#d4d4d8"
                        strokeWidth={0.75}
                    />
                    <line
                        x1={54}
                        y1={10.5}
                        x2={54}
                        y2={39.5}
                        stroke="#d4d4d8"
                        strokeWidth={0.75}
                    />

                    {/* Door handles */}
                    <rect
                        x={15}
                        y={18.5}
                        width={1.2}
                        height={4}
                        rx={0.5}
                        fill="#52525b"
                    />
                    <rect
                        x={25}
                        y={18.5}
                        width={1.2}
                        height={4}
                        rx={0.5}
                        fill="#52525b"
                    />
                    <rect
                        x={45}
                        y={18.5}
                        width={1.2}
                        height={4}
                        rx={0.5}
                        fill="#52525b"
                    />
                    <rect
                        x={55}
                        y={18.5}
                        width={1.2}
                        height={4}
                        rx={0.5}
                        fill="#52525b"
                    />

                    {/* Lightning bolt */}
                    <polygon
                        points="34.5,20 29.5,26 33,26 32.5,31 38.5,24 35,24 35.5,20"
                        fill="#f59e0b"
                        stroke="#d97706"
                        strokeWidth={0.5}
                        strokeLinejoin="round"
                    />
                </svg>
            </>
        );
    };
}
