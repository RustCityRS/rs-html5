// 858 f.eir, bootstrap.bjq (module 191)
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import type { AnimFrame } from '../../runetek5/AnimFrame';
import type { Model } from '../../runetek5/model/Model';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Skeleton } from './Skeleton';

type Archive = Js5ArchiveSettings;

export class AnimationManager {
    static member2134() {
        return emptyAnimation;
    }

    static member2135() {
        return defaultTransforms;
    }

    static member2136() {
        return defaultColours;
    }

    static member2137() {
        return defaultBillboards;
    }

    static member2138() {
        return interpolate;
    }

    static member2139(enabled: boolean) {
        interpolate = enabled;
    }

    static init(client: { js5ResourceProvider: typeof Js5ResourceProvider; member2140?: Archive; member2141?: Archive }) {
        js5ResourceProvider = client.js5ResourceProvider;
        skeletonArchive = client.member2140;
        animationArchive = client.member2141;
        const identity = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let bone = 0; bone < AnimationConstants.MAX_BONECOUNT; bone++) {
            for (let component = 0; component < 12; component++) {
                defaultTransforms[bone * 12 + component] = identity[component];
            }
        }
    }

    static member2142(id: number, skeleton: Skeleton) {
        const file = js5ResourceProvider.getFile(animationArchive, id, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (file === null) {
            return null;
        }
        const animation = new Animation(AnimationManager, undefined, undefined, undefined, file, skeleton);
        return animation;
    }

    static member2143(id: number) {
        const file = js5ResourceProvider.getFile(skeletonArchive, id, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (file === null) {
            return null;
        }
        const skeleton = new Skeleton({
            data: file
        });
        return skeleton;
    }

    static member2144(frames: AnimFrame[], durations: ArrayLike<number>, model: Model) {
        return new Animation(AnimationManager, frames, durations, model);
    }
}
let js5ResourceProvider: typeof Js5ResourceProvider;
let skeletonArchive: Archive | undefined;
let animationArchive: Archive | undefined;
const emptyAnimation = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);
const defaultTransforms = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);
const defaultColours = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
const defaultBillboards = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);
let interpolate = true;
