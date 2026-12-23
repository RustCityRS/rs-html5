// 858 bootstrap.boe (module 369)
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

interface PlaybackOptions {
    member4232: number[];
    member4233: number;
    member4234: number;
    member4235: number;
    member4236: boolean;
    member4237: number;
    member4238: number;
    member4239: boolean;
}

export class SequencePlayback {
    private readonly durations: number[];
    private readonly mode: number;
    private readonly loopLength: number;
    private readonly wrapNext: boolean;

    private loops: number = 0;

    private readonly maxLoops: number;

    private finished: boolean = false;
    private delay: number;
    private frameStart: number;
    private lastCycle: number;
    private frame: number;
    private nextFrame: number;

    constructor(options: PlaybackOptions) {
        this.mode = AnimationConstants.member368;

        this.durations = options.member4232;
        this.mode = options.member4233;
        this.delay = options.member4234;
        this.lastCycle = options.member4235;
        this.frameStart = this.lastCycle;
        this.loopLength = options.member4237;
        this.maxLoops = options.member4238;
        this.wrapNext = options.member4239;
        if (options.member4236) {
            this.frame = Math.floor(Math.random() * this.durations.length);
            this.frameStart -= Math.floor(Math.random() * this.durations[this.frame]);
        } else {
            this.frame = 0;
        }
        this.nextFrame = this.frame + 1;
        if (this.nextFrame >= this.durations.length) {
            this.nextFrame = this.frame;
        }
    }

    member4229(): boolean {
        return this.wrapNext;
    }

    member1999(): boolean {
        return this.finished;
    }

    member4230(): number {
        return this.delay;
    }

    member4231(loopDuration: number): void {
        this.delay = loopDuration;
    }

    member2000(): boolean {
        return this.delay !== 0;
    }

    member2001(): number {
        return this.frame;
    }

    member2003(): number {
        return this.nextFrame;
    }

    reset(cycle: number, startDelay?: number): void {
        this.frame = 0;
        this.nextFrame = this.durations.length > 1 ? 1 : 0;
        this.frameStart = cycle;
        this.loops = 0;
        this.finished = false;
        this.delay = startDelay === undefined ? 0 : startDelay;
    }

    member4240(): void {
        this.loops = 0;
    }

    member4241(cycle: number): void {
        this.delay = cycle - this.frameStart;
    }

    update(cycle: number): void {
        if (cycle === this.lastCycle) {
            return;
        }
        if (this.finished) {
            return;
        }
        this.lastCycle = cycle;
        let elapsed = this.lastCycle - this.frameStart;
        if (this.delay > 0) {
            if (this.delay >= elapsed) {
                this.delay -= elapsed;
                this.frameStart = this.lastCycle;
                return;
            }
            elapsed -= this.delay;
            this.delay = 0;
        }
        if (elapsed > 100 && this.loopLength > 0) {
            const loopStart = this.durations.length - this.loopLength;
            while (this.frame < loopStart && elapsed > this.durations[this.frame]) {
                elapsed -= this.durations[this.frame];
                this.frame++;
            }
            if (this.frame >= loopStart) {
                let loopDuration = 0;
                for (let index = loopStart; index < this.durations.length; index++) {
                    loopDuration += this.durations[index];
                }
                if (this.mode === AnimationConstants.member368) {
                    this.loops += Math.floor(elapsed / loopDuration);
                }
                elapsed %= loopDuration;
            }
            this.updateNextFrame();
        }
        while (elapsed > this.durations[this.frame]) {
            elapsed -= this.durations[this.frame];
            this.frame++;
            if (this.frame >= this.durations.length) {
                if (this.loopLength !== -1 && this.mode !== AnimationConstants.member370) {
                    this.frame -= this.loopLength;
                    if (this.mode === AnimationConstants.member368) {
                        this.loops++;
                    }
                }
                if (this.loops >= this.maxLoops || this.frame < 0 || this.frame >= this.durations.length) {
                    this.finished = true;
                    return;
                }
            }
            this.updateNextFrame();
        }
        this.frameStart = this.lastCycle - elapsed;
    }

    member2002(): number {
        return this.lastCycle - this.frameStart;
    }

    private updateNextFrame() {
        this.nextFrame = this.frame + 1;
        if (this.nextFrame >= this.durations.length) {
            if (this.loopLength === -1 && this.wrapNext) {
                this.nextFrame = 0;
            } else {
                this.nextFrame -= this.loopLength;
            }
            if (this.nextFrame < 0 || this.nextFrame >= this.durations.length) {
                this.nextFrame = this.frame;
            }
        }
    }
}
