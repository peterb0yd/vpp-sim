import { clientEntry, type Handle, type RemixNode } from "remix/ui";
import type { SimulationResult } from "../../types/simulation.types.ts";
import { PlaybackState } from "../playback-controls/playback-state.ts";
import { Scene } from "../scene/scene.tsx";
import { PlaybackControls } from "../playback-controls/playback-controls.tsx";
import { Header } from "../header.tsx";

type HomePageProviderProps = {
    simulation: SimulationResult;
};

export const HomePageProvider = clientEntry(
    import.meta.url,
    function HomePageProvider(
        handle: Handle<HomePageProviderProps, PlaybackState>,
    ) {
        let { simulation } = handle.props;
        let playbackState = new PlaybackState(simulation.timeseries.length);
        handle.context.set(playbackState);
        return () => (
            <>
                <Header simulation={simulation} />
                <Scene simulation={simulation} />
                <PlaybackControls />
            </>
        );
    },
);
