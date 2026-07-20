import { addEventListeners, css, type Handle } from "remix/ui";
import type { SimulationResult } from "../types/simulation.types.ts";
import { HomePageProvider } from "./home-page/provider.tsx";

type HeaderProps = {
    simulation: SimulationResult;
};

export function Header(handle: Handle<HeaderProps>) {
    const { simulation } = handle.props;
    const playbackState = handle.context.get(HomePageProvider);

    addEventListeners(playbackState, handle.signal, {
        indexchange() {
            handle.update();
        },
    });

    return () => {
        const currentTimeSeriesItem =
            simulation.timeseries[playbackState.currentIndex];

        const currentTime = new Date(currentTimeSeriesItem.ts);
        const formattedTime = currentTime.toLocaleTimeString();

        return (
            <header mix={headerStyles}>
                <h1>Virtual Power Plant Simulation</h1>
                <p>Time: {formattedTime}</p>
                <p>Price: ${currentTimeSeriesItem.price.toFixed(2)}</p>
            </header>
        );
    };
}

const headerStyles = css({
    fontWeight: "bold",
    marginBottom: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
});
