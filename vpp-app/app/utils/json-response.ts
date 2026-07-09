import { StatusCodes } from "http-status-codes";

type JSONData = Record<string, unknown>;

export const jsonResponse = (
    data: JSONData,
    status: StatusCodes = StatusCodes.OK,
) => {
    return new Response(JSON.stringify(data), {
        headers: { "Content-Type": "application/json" },
        status,
    });
};
