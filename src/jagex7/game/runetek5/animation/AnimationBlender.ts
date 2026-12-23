// 858 bootstrap.bke (module 370)
import type { SequenceRequest } from './SequenceRequest';
import type { AnimationManager } from '../../../graphics/runetek7/animation/AnimationManager';
import type { AnimationFrameRT7, BoneMap } from '../../../graphics/runetek7/animation/AnimationFrameRT7';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

export class AnimationBlender {
    member1994?: typeof AnimationManager;
    member4242: AnimationBlenderInstance[] = new Array(0);
    modifiesAlpha: boolean = false;
    member4243: boolean = false;
    member4244?: number;

    constructor() {}

    isModifiesAlpha() {
        return this.modifiesAlpha;
    }

    member583() {
        this.member1994 = undefined;
        this.member4244 = -1;
        this.member4242 = new Array(0);
        this.modifiesAlpha = false;
        this.member4243 = false;
    }

    member843(
        manager: typeof AnimationManager,
        time: number,
        start: number,
        end: number,
        frame: AnimationFrameRT7 | null,
        next: AnimationFrameRT7 | null,
        modifiesAlpha: boolean,
        request?: SequenceRequest
    ) {
        this.member1994 = manager;
        this.modifiesAlpha = modifiesAlpha;
        let layer = 0,
            weights = undefined;
        if (request !== undefined) {
            layer = request.member4226();
            weights = request.member2894();
        }
        if (this.member4242[layer] === undefined) {
            this.member4242[layer] = new AnimationBlenderInstance(time, start, end, frame, next, weights);
        } else {
            this.member4242[layer].member843(time, start, end, frame, next, weights);
        }
        if (weights !== undefined) {
            this.member4243 = true;
        }
    }

    member1733(bones: BoneMap | null, bone: number, dest: Float32Array) {
        const identity = this.member1994.member2135();
        if (this.member4243) {
            for (let component = 0; component < dest.length; component++) {
                dest[component] = identity[component];
            }
        }
        for (let index = 0; index < this.member4242.length; index++) {
            const layer = this.member4242[index];
            if (layer === undefined) {
                continue;
            }
            if (layer.member4244 < 0 || (layer.member4245 === null && layer.member4246 === null)) {
                if (bones !== null) {
                    for (let bone = 0; bone < bones.length; bone++) {
                        if (bones[bone] === undefined) {
                            continue;
                        }
                        let weight = 1;
                        if (layer.member2895 !== undefined) {
                            weight = layer.member2895[bone];
                        }
                        const offset = bones[bone] * 12;
                        for (let slot = 0; slot < 12; slot++) {
                            dest[offset + slot] = dest[offset + slot] * (1 - weight) + identity[bone * 12 + slot] * weight;
                        }
                    }
                } else {
                    let weight = 1;
                    if (layer.member2895 !== undefined) {
                        weight = layer.member2895[bone];
                    }
                    for (let component = 0; component < 12; component++) {
                        dest[component] = dest[component] * (1 - weight) + identity[component] * weight;
                    }
                }
            } else if (layer.member4245 === null) {
                layer.member4246.member1970(bones, bone, dest, layer.member2895);
            } else if (layer.member4246 === null) {
                layer.member4245.member1970(bones, bone, dest, layer.member2895);
            } else if (!this.member1994.member2138() || layer.member4247 === layer.member4244) {
                layer.member4246.member1970(bones, bone, dest, layer.member2895);
            } else {
                const end = layer.member4246.member1965();
                let duration: number;
                if (end > layer.member4247) {
                    duration = end - layer.member4247;
                } else {
                    duration = layer.member1996 - layer.member4247;
                }
                const elapsed = layer.member4244 - layer.member4247;
                const amount = elapsed / duration;
                layer.member4246.member1971(layer.member4245, amount, bones, bone, dest, layer.member2895);
            }
        }
        return dest;
    }

    member1734(labels: ArrayLike<number>, dest: Float32Array) {
        for (let index = 0; index < this.member4242.length; index++) {
            const layer = this.member4242[index];
            if (layer === undefined) {
                continue;
            }
            if (layer.member4244 < 0 || (layer.member4245 === null && layer.member4246 === null)) {
                return this.member1994.member2136();
            }
            if (layer.member4245 === null) {
                copyColours(layer.member4246.member1734(), labels, dest, layer.member2895);
            } else if (layer.member4246 === null) {
                copyColours(layer.member4245.member1734(), labels, dest, layer.member2895);
            } else {
                const current = layer.member4246.member1734();
                if (!this.member1994.member2138() || layer.member4247 === layer.member4244) {
                    copyColours(current, labels, dest, layer.member2895);
                } else {
                    const flags = layer.member4246.member1968();
                    const next = layer.member4245.member1734();
                    const nextFlags = layer.member4245.member1968();
                    const end = layer.member4246.member1965();
                    let duration: number;
                    if (end > layer.member4247) {
                        duration = end - layer.member4247;
                    } else {
                        duration = layer.member1996 - layer.member4247;
                    }
                    const elapsed = layer.member4244 - layer.member4247;
                    const amount = elapsed / duration;
                    for (let component = 0; component < 4; component++) {
                        dest[component] = AnimationConstants.member365[component];
                    }
                    for (let label = 0; label < labels.length; label++) {
                        if (labels[label] !== undefined) {
                            const offset = labels[label] * 4;
                            if (offset === 0) {
                                throw new Error('1065 ');
                            }
                            let from = current;
                            if (label * 4 >= current.length) {
                                from = AnimationConstants.member380;
                            }
                            let to = next;
                            if (label * 4 >= next.length) {
                                to = AnimationConstants.member380;
                            }
                            if (
                                (flags !== null && (flags[label] & AnimationConstants.member376) !== 0) ||
                                (nextFlags !== null && (nextFlags[label] & AnimationConstants.member375) !== 0)
                            ) {
                                for (let component = 0; component < 4; component++) {
                                    dest[offset + component] = from[label * 4 + component];
                                }
                            } else {
                                for (let component = 0; component < 4; component++) {
                                    dest[offset + component] =
                                        from[label * 4 + component] + (to[label * 4 + component] - from[label * 4 + component]) * amount;
                                }
                            }
                        }
                    }
                }
            }
        }
        return dest;
    }

    member1735(labels: ArrayLike<number>, dest: Float32Array) {
        for (let index = 0; index < this.member4242.length; index++) {
            const layer = this.member4242[index];
            if (layer === undefined) {
                continue;
            }
            if (layer.member4244 < 0 || (layer.member4245 === null && layer.member4246 === null)) {
                return this.member1994.member2137();
            }
            if (layer.member4245 === null) {
                copyBillboards(layer.member4246.member1966(), labels, dest, layer.member2895);
            } else if (layer.member4246 === null) {
                copyBillboards(layer.member4245.member1966(), labels, dest, layer.member2895);
            } else {
                const current = layer.member4246.member1966();
                if (!this.member1994.member2138() || layer.member4247 === layer.member4244) {
                    copyBillboards(current, labels, dest, layer.member2895);
                } else {
                    const flags = layer.member4246.member1969();
                    const next = layer.member4245.member1966();
                    const nextFlags = layer.member4245.member1969();
                    const end = layer.member4246.member1965();
                    let duration: number;
                    if (end > layer.member4247) {
                        duration = end - layer.member4247;
                    } else {
                        duration = layer.member1996 - layer.member4247;
                    }
                    const elapsed = layer.member4244 - layer.member4247;
                    const amount = elapsed / duration;
                    const stride = AnimationConstants.member366;
                    for (let component = 0; component < stride; component++) {
                        dest[component] = AnimationConstants.member367[component];
                    }
                    for (let label = 0; label < labels.length; label++) {
                        if (labels[label] !== undefined) {
                            const offset = labels[label] * stride;
                            if (offset === 0) {
                                throw new Error('1067 ');
                            }
                            let from = current;
                            if (label * stride >= current.length) {
                                from = AnimationConstants.member381;
                            }
                            let to = next;
                            if (label * stride >= next.length) {
                                to = AnimationConstants.member381;
                            }
                            if (
                                (flags !== null && (flags[label] & AnimationConstants.member376) !== 0) ||
                                (nextFlags !== null && (nextFlags[label] & AnimationConstants.member375) !== 0)
                            ) {
                                for (let component = 0; component < stride; component++) {
                                    dest[offset + component] = from[label * stride + component];
                                }
                            } else {
                                for (let component = 0; component < stride; component++) {
                                    dest[offset + component] =
                                        from[label * stride + component] +
                                        (to[label * stride + component] - from[label * stride + component]) * amount;
                                }
                            }
                        }
                    }
                }
            }
        }
        return dest;
    }
}
function copyColours(source: Float32Array, labels: ArrayLike<number>, dest: Float32Array, _weights?: Float32Array) {
    for (let component = 0; component < 4; component++) {
        dest[component] = AnimationConstants.member365[component];
    }
    for (let label = 0; label < labels.length; label++) {
        if (labels[label] !== undefined) {
            const offset = labels[label] * 4;
            if (offset === 0) {
                throw new Error('1066 ');
            }
            let values = source;
            if (label * 4 >= source.length) {
                values = AnimationConstants.member380;
            }
            for (let component = 0; component < 4; component++) {
                dest[offset + component] = values[label * 4 + component];
            }
        }
    }
}
function copyBillboards(source: Float32Array, labels: ArrayLike<number>, dest: Float32Array, _weights?: Float32Array) {
    const stride = AnimationConstants.member366;
    for (let component = 0; component < stride; component++) {
        dest[component] = AnimationConstants.member367[component];
    }
    for (let label = 0; label < labels.length; label++) {
        if (labels[label] !== undefined) {
            const offset = labels[label] * stride;
            if (offset === 0) {
                throw new Error('1068 ');
            }
            let values = source;
            if (label * stride >= source.length) {
                values = AnimationConstants.member381;
            }
            for (let component = 0; component < stride; component++) {
                dest[offset + component] = values[label * stride + component];
            }
        }
    }
}

class AnimationBlenderInstance {
    member4244: number;
    member4247: number;
    member1996: number;
    member4246: AnimationFrameRT7 | null;
    member4245: AnimationFrameRT7 | null;
    member2895?: Float32Array;

    constructor(
        time: number,
        start: number,
        _end: number,
        frame: AnimationFrameRT7 | null,
        next: AnimationFrameRT7 | null,
        weights?: Float32Array
    ) {
        this.member4244 = time;
        this.member4247 = start;
        this.member1996 = start;
        this.member4246 = frame;
        this.member4245 = next;
        this.member2895 = weights;
    }

    member843(
        time: number,
        start: number,
        _end: number,
        frame: AnimationFrameRT7 | null,
        next: AnimationFrameRT7 | null,
        weights?: Float32Array
    ) {
        this.member4244 = time;
        this.member4247 = start;
        this.member1996 = start;
        this.member4246 = frame;
        this.member4245 = next;
        this.member2895 = weights;
    }
}
