import { css, type Handle } from "remix/ui";
import { PlaybackControls } from "../playback-controls/playback-controls.tsx";
import { Scene } from "../scene/scene.tsx";
import { PlaybackState } from "../playback-controls/playback-state.ts";
import type { SimulationResult } from "../../types/simulation.types.ts";
import { HomePageProvider } from "./provider.tsx";
import colors from "../theme/colors.ts";

type HomePageMainProps = {
    simulation: SimulationResult;
};

export const HomePageMain = (
    handle: Handle<HomePageMainProps, PlaybackState>,
) => {
    let { simulation } = handle.props;

    return () => (
        <main>
            <div
                mix={css({
                    height: "100vh",
                    width: "100%",
                    maxWidth: "820px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                })}
            >
                <HomePageProvider simulation={simulation} />
            </div>
        </main>
    );
};
