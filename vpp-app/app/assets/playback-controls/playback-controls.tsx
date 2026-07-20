import { addEventListeners, css, on, type Handle } from "remix/ui";
import { HomePageProvider } from "../home-page/provider.tsx";

const ICON_SIZE = 20;

export function PlaybackControls(handle: Handle) {
    let playbackState = handle.context.get(HomePageProvider);

    addEventListeners(playbackState, handle.signal, {
        tick() {
            handle.update();
        },
    });

    const handleSeek = (
        event: MouseEvent & { currentTarget: HTMLDivElement },
    ) => {
        let rect = event.currentTarget.getBoundingClientRect();
        let fraction = (event.clientX - rect.left) / rect.width;
        playbackState.seek(fraction * playbackState.duration);
    };

    return () => {
        let progress =
            (playbackState.currentTime / playbackState.duration) * 100;

        return (
            <div mix={schedulerStyles}>
                <div mix={controlsStyles}>
                    <div
                        title="Rewind"
                        data-active={playbackState.rewinding ? "" : undefined}
                        mix={[
                            controlsButtonStyles,
                            on("click", playbackState.handleRewind),
                        ]}
                    >
                        <RewindIcon />
                    </div>
                    <div
                        title={playbackState.playing ? "Pause" : "Play"}
                        mix={[
                            controlsButtonStyles,
                            on("click", playbackState.handleTogglePlay),
                        ]}
                    >
                        {playbackState.playing ? <PauseIcon /> : <PlayIcon />}
                    </div>
                    <div
                        title="Stop"
                        mix={[
                            controlsButtonStyles,
                            on("click", playbackState.handleStop),
                        ]}
                    >
                        <StopIcon />
                    </div>
                    <div
                        title="Fast-forward"
                        data-active={
                            playbackState.fastForwarding ? "" : undefined
                        }
                        mix={[
                            controlsButtonStyles,
                            on("click", playbackState.handleFastForward),
                        ]}
                    >
                        <ForwardIcon />
                    </div>
                </div>
                <div mix={[timelineStyles, on("click", handleSeek)]}>
                    <div class="track" mix={timelineTrackStyles}>
                        <div
                            mix={timelineProgressStyles}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>
        );
    };
}

const schedulerStyles = css({
    position: "fixed",
    bottom: 0,
    left: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    gap: "20px",
    width: "100%",
    height: "80px",
    padding: "0 20px",
    boxSizing: "border-box",
    backgroundColor: "white",
    borderTop: "1px solid #ddd",
    boxShadow: "0 -2px 8px rgba(0, 0, 0, 0.04)",
    userSelect: "none",
});

const controlsStyles = css({
    display: "flex",
    gap: "4px",
    alignItems: "center",
    flexShrink: 0,
});

const controlsButtonStyles = css({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    borderRadius: "100%",
    color: "#333",
    cursor: "pointer",
    transition: "background-color 120ms ease",
    "&:hover": { backgroundColor: "#eee" },
    "&:active": { backgroundColor: "#e0e0e0" },
    "&[data-active]": { backgroundColor: "#e0e0e0", color: "black" },
});

const timelineStyles = css({
    display: "flex",
    alignItems: "center",
    flex: 1,
    alignSelf: "stretch",
    cursor: "pointer",
    // Enlarge the track slightly on hover for a clearer seek affordance
    "&:hover .track": { height: "8px" },
});

const timelineTrackStyles = css({
    position: "relative",
    width: "100%",
    height: "6px",
    borderRadius: "3px",
    backgroundColor: "#e5e5e5",
    overflow: "visible",
    transition: "height 120ms ease",
});

const timelineProgressStyles = css({
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    borderRadius: "3px",
    backgroundColor: "#555",
    // Playhead knob pinned to the end of the progress fill
    "&::after": {
        content: '""',
        position: "absolute",
        top: "50%",
        right: "-6px",
        width: "12px",
        height: "12px",
        borderRadius: "100%",
        backgroundColor: "#333",
        border: "2px solid white",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.3)",
        transform: "translateY(-50%)",
        boxSizing: "border-box",
    },
});
const PlayIcon = () => () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={ICON_SIZE}
        height={ICON_SIZE}
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
    >
        <polygon points="6 4 20 12 6 20 6 4"></polygon>
    </svg>
);

const PauseIcon = () => () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={ICON_SIZE}
        height={ICON_SIZE}
        viewBox="0 0 24 24"
        fill="currentColor"
    >
        <rect x="5" y="4" width="5" height="16" rx="1"></rect>
        <rect x="14" y="4" width="5" height="16" rx="1"></rect>
    </svg>
);

const StopIcon = () => () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={ICON_SIZE}
        height={ICON_SIZE}
        viewBox="0 0 24 24"
        fill="currentColor"
    >
        <rect x="5" y="5" width="14" height="14" rx="2"></rect>
    </svg>
);

const RewindIcon = () => () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={ICON_SIZE}
        height={ICON_SIZE}
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
    >
        <polygon points="11 19 2 12 11 5 11 19"></polygon>
        <polygon points="22 19 13 12 22 5 22 19"></polygon>
    </svg>
);

const ForwardIcon = () => () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={ICON_SIZE}
        height={ICON_SIZE}
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
    >
        <polygon points="13 19 22 12 13 5 13 19"></polygon>
        <polygon points="2 19 11 12 2 5 2 19"></polygon>
    </svg>
);
