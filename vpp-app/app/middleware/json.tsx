import type { Middleware } from "remix/router";
import { createContextKey } from "remix/router";
import { StatusCodes } from "http-status-codes";

import { jsonResponse } from "../utils/json-response.ts";

export const Json = createContextKey<unknown>(null);

/**
 * Parses a JSON request body (when present) and stores it in context with all
 * keys deeply converted from snake_case to camelCase. Read it downstream with
 * `context.get(Json)` or `context.json`.
 */
export function json(): Middleware {
    return async (context, next) => {
        const contentType = context.headers.get("Content-Type");

        if (
            context.method === "GET" ||
            context.method === "HEAD" ||
            contentType == null ||
            !contentType.includes("application/json")
        ) {
            context.set(Json, null, { property: "json" });
            return next();
        }

        let body: unknown;
        try {
            body = await context.request.json();
        } catch {
            return jsonResponse(
                { error: "Invalid JSON body" },
                StatusCodes.BAD_REQUEST,
            );
        }

        try {
            context.set(Json, camelCaseKeysDeep(body), { property: "json" });
        } catch {
            return jsonResponse(
                { error: "Invalid JSON body" },
                StatusCodes.BAD_REQUEST,
            );
        }

        return next();
    };
}

function snakeToCamel(key: string): string {
    return key.replace(/_+([a-zA-Z0-9])/g, (_, char: string) =>
        char.toUpperCase(),
    );
}

function camelCaseKeysDeep(value: unknown): unknown {
    if (Array.isArray(value)) {
        return value.map(camelCaseKeysDeep);
    }

    if (value !== null && typeof value === "object") {
        return Object.fromEntries(
            Object.entries(value).map(([key, entry]) => [
                snakeToCamel(key),
                camelCaseKeysDeep(entry),
            ]),
        );
    }

    return value;
}
