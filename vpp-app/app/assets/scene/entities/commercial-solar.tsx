import { type Handle } from "remix/ui";

const COMMERCIAL_SOLAR_WIDTH = 240;
const COMMERCIAL_SOLAR_HEIGHT = 120;

type CommercialSolarProps = {
    width?: number;
    height?: number;
    x?: number;
    y?: number;
};

CommercialSolar.WIDTH = COMMERCIAL_SOLAR_WIDTH;
CommercialSolar.HEIGHT = COMMERCIAL_SOLAR_HEIGHT;

export function CommercialSolar(handle: Handle<CommercialSolarProps>) {
    let {
        width = COMMERCIAL_SOLAR_WIDTH,
        height = COMMERCIAL_SOLAR_HEIGHT,
        x = 0,
        y = 0,
    }: CommercialSolarProps = handle.props;

    return () => (
        <svg
            width={width}
            height={height}
            viewBox="0 0 80 40"
            x={x}
            y={y}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Commercial building with rooftop solar"
        >
            {/* Roof (top face) */}
            <polygon
                points="4,16 20,4 76,4 60,16"
                fill="#e5e7eb"
                stroke="#9ca3af"
                strokeWidth={0.5}
            />
            {/* Right side face */}
            <polygon
                points="60,16 76,4 76,28 60,40"
                fill="#9ca3af"
                stroke="#6b7280"
                strokeWidth={0.5}
            />
            {/* Front face */}
            <rect
                x={4}
                y={16}
                width={56}
                height={24}
                fill="#d1d5db"
                stroke="#9ca3af"
                strokeWidth={0.5}
            />

            {/* Solar array, front row */}
            <polygon
                points="8.92,14.56 58.92,14.56 64.36,10.48 14.36,10.48"
                fill="#1e3a8a"
                stroke="#172554"
                strokeWidth={0.4}
            />
            {/* Solar array, back row */}
            <polygon
                points="15.64,9.52 65.64,9.52 71.08,5.44 21.08,5.44"
                fill="#1e40af"
                stroke="#172554"
                strokeWidth={0.4}
            />

            {/* Panel grid lines, front row */}
            <line
                x1={18.92}
                y1={14.56}
                x2={24.36}
                y2={10.48}
                stroke="#e5e7eb"
                strokeWidth={0.5}
            />
            <line
                x1={28.92}
                y1={14.56}
                x2={34.36}
                y2={10.48}
                stroke="#e5e7eb"
                strokeWidth={0.5}
            />
            <line
                x1={38.92}
                y1={14.56}
                x2={44.36}
                y2={10.48}
                stroke="#e5e7eb"
                strokeWidth={0.5}
            />
            <line
                x1={48.92}
                y1={14.56}
                x2={54.36}
                y2={10.48}
                stroke="#e5e7eb"
                strokeWidth={0.5}
            />
            <line
                x1={11.64}
                y1={12.52}
                x2={61.64}
                y2={12.52}
                stroke="#e5e7eb"
                strokeWidth={0.4}
            />

            {/* Panel grid lines, back row */}
            <line
                x1={25.64}
                y1={9.52}
                x2={31.08}
                y2={5.44}
                stroke="#e5e7eb"
                strokeWidth={0.5}
            />
            <line
                x1={35.64}
                y1={9.52}
                x2={41.08}
                y2={5.44}
                stroke="#e5e7eb"
                strokeWidth={0.5}
            />
            <line
                x1={45.64}
                y1={9.52}
                x2={51.08}
                y2={5.44}
                stroke="#e5e7eb"
                strokeWidth={0.5}
            />
            <line
                x1={55.64}
                y1={9.52}
                x2={61.08}
                y2={5.44}
                stroke="#e5e7eb"
                strokeWidth={0.5}
            />
            <line
                x1={18.36}
                y1={7.48}
                x2={68.36}
                y2={7.48}
                stroke="#e5e7eb"
                strokeWidth={0.4}
            />

            {/* Two-tone wall band */}
            <rect x={4.25} y={34} width={55.5} height={6} fill="#c0c5cc" />

            {/* Loading dock doors */}
            <g stroke="#9ca3af" strokeWidth={0.4}>
                <rect x={9} y={27} width={10} height={13} fill="#f4f4f5" />
                <rect x={24} y={27} width={10} height={13} fill="#f4f4f5" />
                <rect x={39} y={27} width={10} height={13} fill="#f4f4f5" />
            </g>
            {/* Door slats */}
            <g stroke="#d4d4d8" strokeWidth={0.5}>
                <line x1={9.5} y1={30} x2={18.5} y2={30} />
                <line x1={9.5} y1={33} x2={18.5} y2={33} />
                <line x1={9.5} y1={36} x2={18.5} y2={36} />
                <line x1={24.5} y1={30} x2={33.5} y2={30} />
                <line x1={24.5} y1={33} x2={33.5} y2={33} />
                <line x1={24.5} y1={36} x2={33.5} y2={36} />
                <line x1={39.5} y1={30} x2={48.5} y2={30} />
                <line x1={39.5} y1={33} x2={48.5} y2={33} />
                <line x1={39.5} y1={36} x2={48.5} y2={36} />
            </g>

            {/* Person door */}
            <rect
                x={53}
                y={31}
                width={4}
                height={9}
                fill="#6b7280"
                stroke="#4b5563"
                strokeWidth={0.4}
            />
        </svg>
    );
}
