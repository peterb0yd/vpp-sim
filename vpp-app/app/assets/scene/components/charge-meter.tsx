import { css, type Handle } from "remix/ui";

const METER_HEIGHT = 14;

const FULL_COLOR = "#22c55e";
const LOW_COLOR = "#eab308";
const CRITICAL_COLOR = "#ef4444";
const TRACK_COLOR = "#a1a1aa";

const LOW_THRESHOLD = 0.4;
const CRITICAL_THRESHOLD = 0.2;

type ChargeMeterProps = {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    level: number;
    gap?: number;
    isCharging?: boolean;
};

export function ChargeMeter(handle: Handle<ChargeMeterProps>) {
    return () => {
        let {
            id,
            x,
            y,
            width,
            height,
            level,
            gap = 0,
            isCharging = false,
        } = handle.props;

        let barY = y + height + METER_HEIGHT + gap;
        let clampedLevel = Math.max(0, Math.min(1, level));
        let fillColor = isCharging
            ? FULL_COLOR
            : clampedLevel <= CRITICAL_THRESHOLD
              ? CRITICAL_COLOR
              : clampedLevel <= LOW_THRESHOLD
                ? LOW_COLOR
                : FULL_COLOR;
        let fillWidth = (isCharging ? 1 : clampedLevel) * width;
        let rx = METER_HEIGHT / 2;
        let clipId = `charge-meter-clip-${id}`;

        return (
            <g
                role="img"
                aria-label={`Charge level ${Math.round(clampedLevel * 100)}%`}
            >
                <defs>
                    <clipPath id={clipId}>
                        <rect
                            x={x}
                            y={barY}
                            width={width}
                            height={METER_HEIGHT}
                            rx={rx}
                        />
                    </clipPath>
                </defs>
                {/* Track: transparent on the "empty" side, revealing whatever sits behind it */}
                <rect
                    x={x}
                    y={barY}
                    width={width}
                    height={METER_HEIGHT}
                    rx={rx}
                    fill="none"
                    stroke={isCharging ? FULL_COLOR : TRACK_COLOR}
                    strokeWidth={1.5}
                    mix={isCharging ? pulsingBorderMix : undefined}
                />
                {fillWidth > 0 && (
                    <rect
                        x={x}
                        y={barY}
                        width={fillWidth}
                        height={METER_HEIGHT}
                        fill={fillColor}
                        clipPath={`url(#${clipId})`}
                    />
                )}
            </g>
        );
    };
}

const pulsingBorderMix = css({
    transformOrigin: "center",
    animation: "charge-meter-pulse 1.6s ease-in-out infinite",
    "@keyframes charge-meter-pulse": {
        "0%, 100%": {
            strokeOpacity: 0.55,
            filter: "drop-shadow(0 0 1px rgba(34, 197, 94, 0.5))",
        },
        "50%": {
            strokeOpacity: 1,
            filter: "drop-shadow(0 0 5px rgba(34, 197, 94, 0.95))",
        },
    },
});
