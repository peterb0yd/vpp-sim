import { TypedEventTarget } from "remix/ui";

const FAST_FORWARD_MULTIPLIER = 4;

export class PlaybackState extends TypedEventTarget<{
    tick: Event;
    indexchange: Event;
}> {
    currentTime: number = 0;
    playing: boolean = false;
    rewinding: boolean = false;
    fastForwarding: boolean = false;
    speed: number = 1;
    duration: number = 60;
    frameId: number | null = null;
    lastTimestamp: number | null = null;
    frameCount: number;
    #lastIndex: number = 0;

    constructor(frameCount: number) {
        super();
        this.frameCount = frameCount;
    }

    get progress(): number {
        return this.duration > 0 ? this.currentTime / this.duration : 0;
    }

    get currentIndex(): number {
        if (this.frameCount === 0) return 0;
        return Math.min(
            Math.floor(this.progress * this.frameCount),
            this.frameCount - 1,
        );
    }

    // Call this anywhere currentTime changes, in place of dispatching
    // "tick" directly.
    #emitChange = () => {
        this.dispatchEvent(new Event("tick"));
        let index = this.currentIndex;
        if (index !== this.#lastIndex) {
            this.#lastIndex = index;
            this.dispatchEvent(new Event("indexchange"));
        }
    };

    tick = (timestamp: number) => {
        this.frameId = requestAnimationFrame(this.tick);
        if (this.lastTimestamp === null) {
            this.lastTimestamp = timestamp;
            return;
        }
        let deltaSeconds = (timestamp - this.lastTimestamp) / 1000;
        this.lastTimestamp = timestamp;

        let velocity =
            this.speed *
            (this.fastForwarding ? FAST_FORWARD_MULTIPLIER : 1) *
            (this.rewinding ? -1 : 1);
        this.currentTime += deltaSeconds * velocity;

        if (this.currentTime >= this.duration) {
            this.currentTime = this.duration;
            this.playing = false;
        }
        if (this.currentTime <= 0) {
            this.currentTime = 0;
            if (this.rewinding) {
                this.rewinding = false;
                this.playing = false;
            }
        }

        if (!this.playing) {
            this.stopLoop();
        }
        this.#emitChange();
    };

    // --- handlers ---
    handleTogglePlay = () => {
        if (!this.playing) {
            // Replay from the start if we're at the end
            if (this.currentTime >= this.duration) {
                this.currentTime = 0;
            }
            this.playing = true;
        } else {
            this.playing = false;
            this.rewinding = false;
            this.fastForwarding = false;
        }
        this.syncPlayback();
    };

    seek = (time: number) => {
        this.currentTime = Math.min(Math.max(time, 0), this.duration);
        this.#emitChange();
    };

    startLoop = () => {
        if (this.frameId !== null) return;
        this.lastTimestamp = null;
        this.frameId = requestAnimationFrame(this.tick);
    };

    stopLoop = () => {
        if (this.frameId !== null) {
            cancelAnimationFrame(this.frameId);
            this.frameId = null;
        }
        this.lastTimestamp = null;
    };

    // Keep the loop in sync with playerState.playing after any state change
    syncPlayback = () => {
        if (this.playing) {
            this.startLoop();
        } else {
            this.stopLoop();
        }
        this.#emitChange();
    };

    handleStop = () => {
        this.playing = false;
        this.rewinding = false;
        this.fastForwarding = false;
        this.currentTime = 0;
        this.syncPlayback();
    };

    handleRewind = () => {
        this.rewinding = !this.rewinding;
        this.fastForwarding = false;
        if (this.rewinding) {
            this.playing = true;
        }
        this.syncPlayback();
    };

    handleFastForward = () => {
        this.fastForwarding = !this.fastForwarding;
        this.rewinding = false;
        if (this.fastForwarding) {
            this.playing = true;
        }
        this.syncPlayback();
    };
}
