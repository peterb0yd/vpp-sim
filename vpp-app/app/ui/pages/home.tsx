// Delete this file and put your own home page in app/actions/controller.tsx
import type { Handle } from "remix/ui";

import { Document } from "../document.tsx";
import type { SimulationResult } from "../../types/simulation.types.ts";
import { HomePageMain } from "../../assets/home-page/main.tsx";

type HomePageProps = {
    simulation: SimulationResult;
};

export function HomePage(handle: Handle<HomePageProps>) {
    let { simulation } = handle.props;

    return () => (
        <Document head={<HomeHead />}>
            <HomePageMain simulation={simulation} />
        </Document>
    );
}

function HomeHead() {
    return () => (
        <>
            <meta name="color-scheme" content="light dark" />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
                rel="preconnect"
                href="https://fonts.gstatic.com"
                crossOrigin="anonymous"
            />
            <link
                rel="preconnect"
                href="https://fonts.googleapis.com"
                crossOrigin="anonymous"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
                rel="stylesheet"
            />
        </>
    );
}
