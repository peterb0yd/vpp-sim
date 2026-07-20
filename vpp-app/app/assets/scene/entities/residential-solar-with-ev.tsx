import { ResidentialSolar } from "./residential-solar.tsx";
import { EV } from "./ev.tsx";
import type { Handle } from "remix/ui";

type ResidentialSolarWithEVProps = {
    x?: number;
    y?: number;
};

const SPACING = 10;

ResidentialSolarWithEV.WIDTH = ResidentialSolar.WIDTH + EV.WIDTH + SPACING;
ResidentialSolarWithEV.HEIGHT = ResidentialSolar.HEIGHT + EV.HEIGHT + SPACING;

export function ResidentialSolarWithEV(
    handle: Handle<ResidentialSolarWithEVProps>,
) {
    let { x = 0, y = 0 }: ResidentialSolarWithEVProps = handle.props;

    const residentialSolarX = x - ResidentialSolar.WIDTH / 2;
    const residentialSolarY = y - ResidentialSolar.HEIGHT / 2;
    const evX = x + ResidentialSolar.WIDTH / 2 + EV.WIDTH / 2 + SPACING;
    const evY = y - ResidentialSolar.HEIGHT / 2;

    return () => (
        <>
            <ResidentialSolar x={residentialSolarX} y={residentialSolarY} />
            <EV x={evX} y={evY} />
        </>
    );
}
