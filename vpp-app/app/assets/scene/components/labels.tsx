import { type Handle } from "remix/ui";

const HEADLINE_FONT_SIZE = 28;
const DETAIL_FONT_SIZE = 20;
const LINE_HEIGHT = 28;
const DEFAULT_GAP = 16;

const REVENUE_COLOR = "#16a34a";
const COST_COLOR = "#dc2626";
const NET_POSITIVE_COLOR = "#16a34a";
const NET_NEGATIVE_COLOR = "#dc2626";

export type LabelsProps = {
    x?: number;
    y?: number;
    width?: number;
    cost?: number;
    revenue?: number;
    gap?: number;
};

function formatCurrency(value: number): string {
    let isNegative = value < 0;
    let formatted = Math.abs(value).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    return `${isNegative ? "-" : ""}$${formatted}`;
}

// Renders a small financial summary above an entity: a bold net P&L headline
// when both cost and revenue are known, plus a muted breakdown line. Entities
// that only track one of the two get a single, self-labeled line instead.
// Drop this in above any entity by passing its `x`/`y`/`width`; omit `cost`
// or `revenue` for entities that don't track one of them.
export function Labels(handle: Handle<LabelsProps>) {
    return () => {
        let {
            x = 0,
            y = 0,
            width = 0,
            cost,
            revenue,
            gap = DEFAULT_GAP,
        } = handle.props;

        let hasCost = cost !== undefined;
        let hasRevenue = revenue !== undefined;

        if (!hasCost && !hasRevenue) {
            return null;
        }

        let centerX = x + width / 2;
        let bottomLineY = y - gap;

        if (hasCost && hasRevenue) {
            let net = revenue! - cost!;
            let netColor = net >= 0 ? NET_POSITIVE_COLOR : NET_NEGATIVE_COLOR;

            return (
                <g
                    role="img"
                    aria-label={`Profit and loss: ${formatCurrency(net)}`}
                >
                    <text
                        x={centerX}
                        y={bottomLineY}
                        fontSize={DETAIL_FONT_SIZE}
                        textAnchor="middle"
                        fill={COST_COLOR}
                    >
                        Cost {formatCurrency(cost!)}
                    </text>
                    <text
                        x={centerX}
                        y={bottomLineY - LINE_HEIGHT}
                        fontSize={DETAIL_FONT_SIZE}
                        textAnchor="middle"
                        fill={REVENUE_COLOR}
                    >
                        Revenue {formatCurrency(revenue!)}
                    </text>
                    <text
                        x={centerX}
                        y={bottomLineY - LINE_HEIGHT * 2}
                        fontSize={HEADLINE_FONT_SIZE}
                        fontWeight={700}
                        textAnchor="middle"
                        fill={netColor}
                    >
                        P&L {formatCurrency(net)}
                    </text>
                </g>
            );
        }

        let label = hasRevenue ? "Revenue" : "Cost";
        let value = hasRevenue ? revenue! : cost!;
        let color = hasRevenue ? REVENUE_COLOR : COST_COLOR;

        return (
            <text
                x={centerX}
                y={bottomLineY}
                fontSize={HEADLINE_FONT_SIZE}
                fontWeight={700}
                textAnchor="middle"
                fill={color}
            >
                {label} {formatCurrency(value)}
            </text>
        );
    };
}
