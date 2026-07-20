import type { Handle, RemixNode } from "remix/ui";
import { css } from "remix/ui";

import { routes } from "../routes.ts";
import colors from "../assets/theme/colors.ts";
import fonts from "../assets/theme/fonts.ts";

export interface DocumentProps {
    children?: RemixNode;
    head?: RemixNode;
    title?: string;
}

const DEFAULT_TITLE = readAppDisplayName("Virtual Power Plant");

export function Document(handle: Handle<DocumentProps>) {
    return () => {
        let { children, head, title = DEFAULT_TITLE } = handle.props;

        return (
            <html lang="en">
                <head>
                    <meta charSet="utf-8" />
                    <meta
                        name="viewport"
                        content="width=device-width, initial-scale=1"
                    />
                    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                    <title>{title}</title>
                    {head}
                </head>
                <body mix={bodyStyles}>
                    {children}
                    <script
                        type="module"
                        src={routes.assets.href({
                            path: "app/assets/entry.ts",
                        })}
                    ></script>
                </body>
            </html>
        );
    };
}

function readAppDisplayName(value: string): string {
    return value.startsWith("%%")
        ? "Virtual Power Plant Simulation"
        : decodeURIComponent(value);
}

const bodyStyles = css({
    "& *, & *::before, & *::after": { boxSizing: "border-box" },
    margin: 0,
    minHeight: "100vh",
    background: colors.light.bg.secondary,
    color: colors.light.text.primary,
    lineHeight: 1,
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    ...fonts.inter,
});
