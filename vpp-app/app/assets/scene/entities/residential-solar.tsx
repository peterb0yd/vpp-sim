import { type Handle } from "remix/ui";

const RESIDENTIAL_SOLAR_WIDTH = 180;
const RESIDENTIAL_SOLAR_HEIGHT = 160;

type ResidentialSolarProps = {
    width?: number;
    height?: number;
    x?: number;
    y?: number;
};

ResidentialSolar.WIDTH = RESIDENTIAL_SOLAR_WIDTH;
ResidentialSolar.HEIGHT = RESIDENTIAL_SOLAR_HEIGHT;

export function ResidentialSolar(handle: Handle<ResidentialSolarProps>) {
    let {
        width = RESIDENTIAL_SOLAR_WIDTH,
        height = RESIDENTIAL_SOLAR_HEIGHT,
        x = 0,
        y = 0,
    }: ResidentialSolarProps = handle.props;

    return () => (
        <svg
            width={width}
            height={height}
            viewBox="0 0 64 48"
            x={x}
            y={y}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Home with rooftop solar"
        >
            {/* Far roof slope (behind the ridge) */}
            <polygon
                points="8,12.9 53,12.9 58.6,18.9 12,19.9"
                fill="#475569"
                stroke="#334155"
                strokeWidth={0.4}
            />

            {/* Right gable end wall */}
            <polygon
                points="46,26 52,13.5 58,19.9 58,39 46,46"
                fill="#b6c2d0"
                stroke="#64748b"
                strokeWidth={0.5}
            />

            {/* Front wall (long side) */}
            <rect
                x={2}
                y={26}
                width={44}
                height={20}
                fill="#dbe3ec"
                stroke="#64748b"
                strokeWidth={0.5}
            />

            {/* Near roof slope (facing viewer), with eave and rake overhang */}
            <polygon
                points="0.5,27.5 46.5,27.5 53,13 7,13"
                fill="#64748b"
                stroke="#475569"
                strokeWidth={0.5}
            />

            {/* Solar array covering the near slope */}
            <polygon
                points="5.2,24.8 44.2,24.8 48.8,15.2 9.8,15.2"
                fill="#1e3a8a"
                stroke="#172554"
                strokeWidth={0.5}
            />

            {/* Panel column seams */}
            <g stroke="#e5e7eb" strokeWidth={0.45}>
                <line x1={13} y1={24.8} x2={17.6} y2={15.2} />
                <line x1={20.8} y1={24.8} x2={25.4} y2={15.2} />
                <line x1={28.6} y1={24.8} x2={33.2} y2={15.2} />
                <line x1={36.4} y1={24.8} x2={41} y2={15.2} />
            </g>
            {/* Panel row seams */}
            <g stroke="#e5e7eb" strokeWidth={0.4}>
                <line x1={6.7} y1={21.6} x2={45.7} y2={21.6} />
                <line x1={8.3} y1={18.4} x2={47.3} y2={18.4} />
            </g>

            {/* Front door */}
            <rect
                x={21}
                y={35}
                width={6.5}
                height={11}
                rx={0.8}
                fill="#475569"
                stroke="#334155"
                strokeWidth={0.5}
            />
            <circle cx={26.2} cy={41} r={0.6} fill="#e2e8f0" />

            {/* Front windows */}
            <g fill="#f8fafc" stroke="#64748b" strokeWidth={0.5}>
                <rect x={6} y={31} width={6} height={6} />
                <rect x={34} y={31} width={6} height={6} />
            </g>
            <g stroke="#94a3b8" strokeWidth={0.4}>
                <line x1={9} y1={31} x2={9} y2={37} />
                <line x1={6} y1={34} x2={12} y2={34} />
                <line x1={37} y1={31} x2={37} y2={37} />
                <line x1={34} y1={34} x2={40} y2={34} />
            </g>

            {/* Gable end window (skewed to match the wall plane) */}
            <polygon
                points="49,28 53,25.7 53,30 49,32.3"
                fill="#f8fafc"
                stroke="#64748b"
                strokeWidth={0.5}
            />
            <line
                x1={51}
                y1={26.85}
                x2={51}
                y2={31.15}
                stroke="#94a3b8"
                strokeWidth={0.4}
            />
        </svg>
    );
}
