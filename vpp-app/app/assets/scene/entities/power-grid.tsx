import { type Handle } from "remix/ui";

const POWER_GRID_WIDTH = 300;
const POWER_GRID_HEIGHT = 150;

type PowerGridProps = {
    width?: number;
    height?: number;
    x?: number;
    y?: number;
};

PowerGrid.WIDTH = POWER_GRID_WIDTH;
PowerGrid.HEIGHT = POWER_GRID_HEIGHT;

export function PowerGrid(handle: Handle<PowerGridProps>) {
    let {
        width = POWER_GRID_WIDTH,
        height = POWER_GRID_HEIGHT,
        x = 0,
        y = 0,
    }: PowerGridProps = handle.props;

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
            aria-label="Power grid substation with transmission lines"
        >
            {/* Concrete substation pad */}
            <rect
                x={16}
                y={38.5}
                width={48}
                height={1.5}
                fill="#e4e4e7"
                stroke="#a1a1aa"
                strokeWidth={0.4}
            />

            {/* ---- Left transmission tower (lattice pylon) ---- */}
            <g stroke="#71717a" strokeWidth={0.7} strokeLinecap="round">
                <line x1={5} y1={39.5} x2={8.5} y2={8} />
                <line x1={13} y1={39.5} x2={9.5} y2={8} />
                {/* Cross arm */}
                <line x1={4} y1={10} x2={14} y2={10} />
                {/* Peak */}
                <polyline points="8.5,8 9,4.5 9.5,8" />
            </g>
            <g stroke="#a1a1aa" strokeWidth={0.35}>
                {/* Horizontal members */}
                <line x1={5.61} y1={34} x2={12.39} y2={34} />
                <line x1={6.28} y1={28} x2={11.72} y2={28} />
                <line x1={6.94} y1={22} x2={11.06} y2={22} />
                <line x1={7.61} y1={16} x2={10.39} y2={16} />
                <line x1={8.5} y1={8} x2={9.5} y2={8} />
                {/* Cross bracing */}
                <line x1={5.61} y1={34} x2={11.72} y2={28} />
                <line x1={12.39} y1={34} x2={6.28} y2={28} />
                <line x1={6.28} y1={28} x2={11.06} y2={22} />
                <line x1={11.72} y1={28} x2={6.94} y2={22} />
                <line x1={6.94} y1={22} x2={10.39} y2={16} />
                <line x1={11.06} y1={22} x2={7.61} y2={16} />
                <line x1={7.61} y1={16} x2={9.72} y2={10} />
                <line x1={10.39} y1={16} x2={8.28} y2={10} />
            </g>
            {/* Insulator strings under the arm */}
            <line
                x1={5}
                y1={10}
                x2={5}
                y2={11.8}
                stroke="#52525b"
                strokeWidth={0.6}
            />
            <line
                x1={13.3}
                y1={10}
                x2={13.3}
                y2={11.5}
                stroke="#52525b"
                strokeWidth={0.6}
            />

            {/* ---- Right transmission tower (mirror) ---- */}
            <g stroke="#71717a" strokeWidth={0.7} strokeLinecap="round">
                <line x1={75} y1={39.5} x2={71.5} y2={8} />
                <line x1={67} y1={39.5} x2={70.5} y2={8} />
                <line x1={66} y1={10} x2={76} y2={10} />
                <polyline points="71.5,8 71,4.5 70.5,8" />
            </g>
            <g stroke="#a1a1aa" strokeWidth={0.35}>
                <line x1={74.39} y1={34} x2={67.61} y2={34} />
                <line x1={73.72} y1={28} x2={68.28} y2={28} />
                <line x1={73.06} y1={22} x2={68.94} y2={22} />
                <line x1={72.39} y1={16} x2={69.61} y2={16} />
                <line x1={71.5} y1={8} x2={70.5} y2={8} />
                <line x1={74.39} y1={34} x2={68.28} y2={28} />
                <line x1={67.61} y1={34} x2={73.72} y2={28} />
                <line x1={73.72} y1={28} x2={68.94} y2={22} />
                <line x1={68.28} y1={28} x2={73.06} y2={22} />
                <line x1={73.06} y1={22} x2={69.61} y2={16} />
                <line x1={68.94} y1={22} x2={72.39} y2={16} />
                <line x1={72.39} y1={16} x2={70.28} y2={10} />
                <line x1={69.61} y1={16} x2={71.72} y2={10} />
            </g>
            <line
                x1={75}
                y1={10}
                x2={75}
                y2={11.8}
                stroke="#52525b"
                strokeWidth={0.6}
            />
            <line
                x1={66.7}
                y1={10}
                x2={66.7}
                y2={11.5}
                stroke="#52525b"
                strokeWidth={0.6}
            />

            {/* ---- Conductor wires ---- */}
            {/* Shield wire between tower peaks */}
            <path
                d="M 9 4.5 Q 40 9 71 4.5"
                stroke="#a1a1aa"
                strokeWidth={0.4}
            />
            {/* Lines continuing off-scene past each tower */}
            <path
                d="M 5 11.8 Q 2.5 12.8 0 11"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            <path
                d="M 75 11.8 Q 77.5 12.8 80 11"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            {/* Incoming spans to the transformer bushings */}
            <path
                d="M 13.3 11.5 Q 23 13.5 34 7"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            <path
                d="M 66.7 11.5 Q 55 13.5 43 7"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            {/* Taps dropping to the secondary transformer */}
            <line
                x1={54.5}
                y1={11.4}
                x2={54.5}
                y2={14.2}
                stroke="#71717a"
                strokeWidth={0.4}
            />
            <line
                x1={59}
                y1={11.9}
                x2={59}
                y2={14.2}
                stroke="#71717a"
                strokeWidth={0.4}
            />

            {/* ---- Main transformer (solid center of the entity) ---- */}
            {/* Top face */}
            <polygon
                points="29,16 33,12.5 50,12.5 46,16"
                fill="#e4e4e7"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            {/* Right side face */}
            <polygon
                points="46,16 50,12.5 50,35 46,38.5"
                fill="#a1a1aa"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            {/* Front face */}
            <rect
                x={29}
                y={16}
                width={17}
                height={22.5}
                fill="#d4d4d8"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            {/* Radiator fin panel */}
            <rect
                x={30}
                y={18.5}
                width={5.5}
                height={12}
                fill="#c4c4ca"
                stroke="#a1a1aa"
                strokeWidth={0.4}
            />
            <g stroke="#a1a1aa" strokeWidth={0.4}>
                <line x1={31.1} y1={18.5} x2={31.1} y2={30.5} />
                <line x1={32.2} y1={18.5} x2={32.2} y2={30.5} />
                <line x1={33.3} y1={18.5} x2={33.3} y2={30.5} />
                <line x1={34.4} y1={18.5} x2={34.4} y2={30.5} />
            </g>
            {/* Oil level gauge */}
            <circle
                cx={43}
                cy={20}
                r={1.3}
                fill="#fafafa"
                stroke="#71717a"
                strokeWidth={0.4}
            />
            <line
                x1={43}
                y1={20}
                x2={43.8}
                y2={19.3}
                stroke="#52525b"
                strokeWidth={0.35}
            />
            {/* High-voltage hazard sign */}
            <polygon
                points="40.5,24.5 43.1,29 37.9,29"
                fill="#facc15"
                stroke="#ca8a04"
                strokeWidth={0.4}
                strokeLinejoin="round"
            />
            <polygon
                points="40.8,25.9 39.7,27.4 40.5,27.4 40.2,28.5 41.4,26.9 40.6,26.9"
                fill="#52525b"
            />
            {/* Bolted seam lines */}
            <line
                x1={29.5}
                y1={33}
                x2={45.5}
                y2={33}
                stroke="#a1a1aa"
                strokeWidth={0.4}
            />
            {/* Bushings on top */}
            <g>
                <line
                    x1={34}
                    y1={14.2}
                    x2={34}
                    y2={7.5}
                    stroke="#71717a"
                    strokeWidth={0.7}
                />
                <ellipse
                    cx={34}
                    cy={12.4}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <ellipse
                    cx={34}
                    cy={10.9}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <ellipse
                    cx={34}
                    cy={9.4}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <circle cx={34} cy={7.2} r={0.55} fill="#52525b" />
            </g>
            <g>
                <line
                    x1={38.5}
                    y1={14.2}
                    x2={38.5}
                    y2={7.5}
                    stroke="#71717a"
                    strokeWidth={0.7}
                />
                <ellipse
                    cx={38.5}
                    cy={12.4}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <ellipse
                    cx={38.5}
                    cy={10.9}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <ellipse
                    cx={38.5}
                    cy={9.4}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <circle cx={38.5} cy={7.2} r={0.55} fill="#52525b" />
            </g>
            <g>
                <line
                    x1={43}
                    y1={14.2}
                    x2={43}
                    y2={7.5}
                    stroke="#71717a"
                    strokeWidth={0.7}
                />
                <ellipse
                    cx={43}
                    cy={12.4}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <ellipse
                    cx={43}
                    cy={10.9}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <ellipse
                    cx={43}
                    cy={9.4}
                    rx={1.1}
                    ry={0.5}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <circle cx={43} cy={7.2} r={0.55} fill="#52525b" />
            </g>

            {/* ---- Secondary transformer ---- */}
            {/* Top face */}
            <polygon
                points="51,21.5 54,19 65,19 62,21.5"
                fill="#e4e4e7"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            {/* Right side face */}
            <polygon
                points="62,21.5 65,19 65,36 62,38.5"
                fill="#a1a1aa"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            {/* Front face */}
            <rect
                x={51}
                y={21.5}
                width={11}
                height={17}
                fill="#d4d4d8"
                stroke="#71717a"
                strokeWidth={0.5}
            />
            {/* Cooling vents */}
            <g stroke="#a1a1aa" strokeWidth={0.4}>
                <line x1={52.5} y1={25} x2={60.5} y2={25} />
                <line x1={52.5} y1={27.5} x2={60.5} y2={27.5} />
                <line x1={52.5} y1={30} x2={60.5} y2={30} />
            </g>
            {/* Bushings */}
            <g>
                <line
                    x1={54.5}
                    y1={20.2}
                    x2={54.5}
                    y2={15}
                    stroke="#71717a"
                    strokeWidth={0.6}
                />
                <ellipse
                    cx={54.5}
                    cy={18.4}
                    rx={0.9}
                    ry={0.45}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <ellipse
                    cx={54.5}
                    cy={17}
                    rx={0.9}
                    ry={0.45}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <circle cx={54.5} cy={14.7} r={0.5} fill="#52525b" />
            </g>
            <g>
                <line
                    x1={59}
                    y1={20.2}
                    x2={59}
                    y2={15}
                    stroke="#71717a"
                    strokeWidth={0.6}
                />
                <ellipse
                    cx={59}
                    cy={18.4}
                    rx={0.9}
                    ry={0.45}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <ellipse
                    cx={59}
                    cy={17}
                    rx={0.9}
                    ry={0.45}
                    fill="#e4e4e7"
                    stroke="#71717a"
                    strokeWidth={0.3}
                />
                <circle cx={59} cy={14.7} r={0.5} fill="#52525b" />
            </g>

            {/* ---- Control box ---- */}
            {/* Conduit to the main transformer */}
            <line
                x1={27.5}
                y1={34}
                x2={29}
                y2={34}
                stroke="#71717a"
                strokeWidth={0.8}
            />
            {/* Top face */}
            <polygon
                points="18.5,27 20.5,25 27.5,25 25.5,27"
                fill="#e4e4e7"
                stroke="#a1a1aa"
                strokeWidth={0.5}
            />
            {/* Right side face */}
            <polygon
                points="25.5,27 27.5,25 27.5,37 25.5,38.5"
                fill="#d4d4d8"
                stroke="#a1a1aa"
                strokeWidth={0.5}
            />
            {/* Front face */}
            <rect
                x={18.5}
                y={27}
                width={7}
                height={11.5}
                fill="#fafafa"
                stroke="#a1a1aa"
                strokeWidth={0.5}
            />
            {/* Vent slats */}
            <g stroke="#a1a1aa" strokeWidth={0.4}>
                <line x1={19.5} y1={29} x2={23.5} y2={29} />
                <line x1={19.5} y1={30.2} x2={23.5} y2={30.2} />
                <line x1={19.5} y1={31.4} x2={23.5} y2={31.4} />
            </g>
            {/* Status light */}
            <circle cx={24.6} cy={29} r={0.5} fill="#22c55e" />
            {/* Access door */}
            <rect
                x={19.5}
                y={33}
                width={5}
                height={4.8}
                fill="none"
                stroke="#d4d4d8"
                strokeWidth={0.5}
            />
            <rect
                x={23.6}
                y={34.8}
                width={0.5}
                height={1.2}
                rx={0.25}
                fill="#52525b"
            />
            {/* Telemetry antenna */}
            <line
                x1={20}
                y1={25}
                x2={20}
                y2={21}
                stroke="#52525b"
                strokeWidth={0.4}
            />
            <circle cx={20} cy={20.7} r={0.5} fill="#52525b" />
        </svg>
    );
}
