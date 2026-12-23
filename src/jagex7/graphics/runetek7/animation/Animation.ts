// 858 f.dfk, bootstrap.zm (module 178)
import type { Model } from '../../runetek5/model/Model';
import type { AnimFrame } from '../../runetek5/AnimFrame';
import type { Skeleton } from './Skeleton';
import type { SequenceRequest } from '../../../game/runetek5/animation/SequenceRequest';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { AnimationManager } from './AnimationManager';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7, type StoredFrame } from './AnimationFrameRT7';

const VERSION = 1;
export interface SerializedAnimation {
    member1997: StoredFrame[];
    member1996: number;
    modifiesAlpha: boolean;
}

export class Animation {
    readonly member1994: typeof AnimationManager;

    member1995: AnimationFrameRT7[];
    member1996: number = -1;
    modifiesAlpha: boolean = false;

    constructor(
        manager: typeof AnimationManager,
        frames?: AnimFrame[],
        durations?: ArrayLike<number>,
        model?: Model,
        packet?: Packet,
        skeleton?: Skeleton,
        empty?: boolean,
        data?: SerializedAnimation
    ) {
        this.member1994 = manager;
        if (frames !== undefined && durations !== undefined && model !== undefined) {
            this.buildFrames(frames, durations, model);
        } else if (packet !== undefined && skeleton !== undefined) {
            this.decode(packet, skeleton);
        } else if (empty === true) {
            this.member1995 = [];
        } else if (data !== undefined) {
            this.member1995 = new Array(data.member1997.length);
            for (let index = 0; index < this.member1995.length; index++) {
                this.member1995[index] = new AnimationFrameRT7(
                    undefined,
                    undefined,
                    undefined,
                    undefined,
                    undefined,
                    data.member1997[index]
                );
            }
            this.member1996 = data.member1996;
            this.modifiesAlpha = data.modifiesAlpha;
        } else {
            throw new Error('895 ');
        }
    }

    isModifiesAlpha() {
        return this.modifiesAlpha;
    }

    member1998(playback: SequencePlayback, blender: AnimationBlender, request?: SequenceRequest) {
        if (this.member1995 === undefined || this.member1995.length === 0) {
            blender.member843(this.member1994, -1, -1, -1, null, null, false, request);
            return;
        }
        if (playback.member1999()) {
            let frameStart: number;
            if (this.member1995.length === 1) {
                frameStart = 0;
            } else {
                frameStart = this.member1995[this.member1995.length - 2].member1965();
            }
            blender.member843(
                this.member1994,
                frameStart,
                frameStart,
                this.member1996,
                this.member1995[this.member1995.length - 1],
                this.member1995[this.member1995.length - 1],
                this.modifiesAlpha,
                request
            );
            return;
        }
        if (playback.member2000()) {
            blender.member843(this.member1994, 0, 0, this.member1996, this.member1995[0], this.member1995[0], this.modifiesAlpha, request);
            return;
        }
        let frameStart: number;
        if (playback.member2001() === 0) {
            frameStart = 0;
        } else {
            frameStart = this.member1995[playback.member2001() - 1].member1965();
        }
        blender.member843(
            this.member1994,
            frameStart + playback.member2002(),
            frameStart,
            this.member1996,
            this.member1995[playback.member2001()],
            this.member1995[playback.member2003()],
            this.modifiesAlpha,
            request
        );
    }

    member2004() {
        const durations = new Array<number>(this.member1995.length);
        let previous = 0;
        for (let index = 0; index < this.member1995.length; index++) {
            const end = this.member1995[index].member1965();
            durations[index] = end - previous;
            previous = end;
        }
        return durations;
    }

    serialize(transfer: ArrayBuffer[]) {
        const frames = new Array<StoredFrame>(this.member1995.length);
        for (let index = 0; index < this.member1995.length; index++) {
            frames[index] = this.member1995[index].serialize(transfer);
        }
        return {
            member1997: frames,
            member1996: this.member1996,
            modifiesAlpha: this.modifiesAlpha
        };
    }

    private buildFrames(frames: AnimFrame[], durations: ArrayLike<number>, model: Model) {
        this.member1995 = new Array(frames.length);
        let end = 0;
        for (let index = 0; index < frames.length; index++) {
            end += durations[index];
            this.member1995[index] = new AnimationFrameRT7(frames[index], end, model);
            if (this.member1995[index] !== undefined && this.member1995[index].isModifiesAlpha()) {
                this.modifiesAlpha = true;
            }
        }
        this.member1996 = end;
    }

    private decode(packet: Packet, skeleton: Skeleton) {
        const version = packet.g1();
        if (version !== VERSION) {
            throw new Error('896 ' + version);
        }
        const count = packet.gSmart1or2();
        this.member1995 = new Array(count);
        for (let index = 0; index < count; index++) {
            this.member1995[index] = new AnimationFrameRT7(undefined, undefined, undefined, packet, skeleton);
            if (this.member1995[index].isModifiesAlpha()) {
                this.modifiesAlpha = true;
            }
        }
        this.member1996 = this.member1995[count - 1].member1965();
    }
}
