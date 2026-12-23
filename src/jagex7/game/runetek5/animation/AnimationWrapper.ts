// 858 bootstrap.bks (module 371)
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { AnimationDependencies } from '../scene/entities/AnimationDependencies';
import type { Model } from '../../../graphics/runetek5/model/Model';
import type { AnimationBlender } from './AnimationBlender';
import type { SeqType } from '../config/seqtype/SeqType';
import type { Animation } from '../../../graphics/runetek7/animation/Animation';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';
import { SequencePlayback } from './SequencePlayback';
import { SequenceRequest } from './SequenceRequest';
import { SequenceConstants } from './SequenceConstants';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { SoundShape } from '../audio/SoundShape';

export type AnimationSound = (
    soundId: number,
    loops: number,
    volume: number,
    scale: number,
    radius: number,
    wrapper: AnimationWrapper,
    animation: Animation,
    playback: SequencePlayback,
    rate: number
) => void;
export interface AnimationSoundSource {
    member4274?: AnimationSound;
    member4279?(): boolean;
}
interface WrapperOptions {
    id: number;
    configProvider: typeof ConfigProvider;
    member4272?: number;
    member4233?: number;
    member4236?: boolean;
    member4239?: boolean;
    member4259?: AnimationDependencies;
    member4224?: number;
    member4274?: AnimationSound;
    member4276?: AnimationSoundSource;
}

export class AnimationWrapper {
    member4248: SequenceRequest;
    seq: number = -1;
    member4250: SeqType | null = null;
    member4233: number;
    member4234: number = 0;
    member4236: boolean = false;
    member4239: boolean = false;
    member4251: Animation | null = null;
    member4252: SequencePlayback | null = null;
    member4253: boolean = false;
    member4254: boolean = false;
    member4255: number = -1;
    member4256: AnimationSound;
    member4258?: AnimationSoundSource;
    member4259?: AnimationDependencies;

    constructor(options: WrapperOptions) {
        this.member4233 = AnimationConstants.member368;
        this.member4256 = this.member4257;
        this.member4258 = undefined;
        this.member4259 = undefined;
        this.member4260(options);
    }

    member4261() {
        return this.seq;
    }

    member4262() {
        return this.member4250;
    }

    member4263(enabled: boolean) {
        this.member4253 = enabled;
    }

    member4264() {
        return this.member4253;
    }

    isLoaded() {
        if (this.member4259 !== undefined) {
            return this.member4259.member4265(this);
        }
        return this.member4266();
    }

    member4266() {
        return this.member4250 !== null && this.member4251 !== null && this.member4252 !== null;
    }

    member4267() {
        if (this.member4259 !== undefined) {
            this.member4259.member4268(this);
            this.member4259 = undefined;
        }
    }

    build(configs: typeof ConfigProvider, builder: typeof AssetBuilder, priority: number, key: number, model: Model, cycle: number) {
        if (!this.member4266()) {
            if (this.member4250 === null) {
                this.member4270(configs);
                if (this.member4250 === null) {
                    return false;
                }
            }
            const group = this.member4250.member2888();
            if (group !== undefined) {
                const weights = group.member2894();
                if (weights === null) {
                    return false;
                }
                this.member4248.member4227(weights);
            }
            this.member4271(builder, priority, key, model, cycle);
        }
        return this.isLoaded();
    }

    member4270(configs: typeof ConfigProvider) {
        this.member4250 = configs.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, this.seq);
    }

    member4271(builder: typeof AssetBuilder, priority: number, key: number, model: Model, cycle: number) {
        if (this.member4251 !== null && this.member4252 !== null) {
            return;
        }
        this.member4251 = this.member4250.member2910(builder, priority, key, model);
        if (this.member4251 === null) {
            return;
        }
        if (this.member4252 === null) {
            this.member4252 = new SequencePlayback({
                member4232: this.member4251.member2004(),
                member4233: this.member4233,
                member4234: this.member4234,
                member4235: cycle,
                member4236: this.member4236,
                member4237: this.member4250.member2897(),
                member4238: this.member4250.member2900(),
                member4239: this.member4239
            });
        }
    }

    member2902() {
        if (this.member4250 === null) {
            return -1;
        }
        return this.member4250.member2902();
    }

    member1999() {
        if (this.member4254) {
            return true;
        }
        if (this.member4252 === null) {
            return false;
        }
        return this.member4252.member1999();
    }

    reset(cycle: number, delay?: number) {
        if (this.member4252 !== null) {
            this.member4252.reset(cycle, delay);
        }
    }

    member4240() {
        this.member4252.member4240();
    }

    member4230() {
        return this.member4252.member4230();
    }

    member4231(delay: number) {
        this.member4252.member4231(delay);
    }

    isModifiesAlpha() {
        if (this.member4251 === null) {
            return false;
        }
        return this.member4251.isModifiesAlpha();
    }

    member4260(options: WrapperOptions) {
        if (options.member4272 === undefined) {
            options.member4272 = 0;
        }
        if (options.member4233 === undefined) {
            options.member4233 = AnimationConstants.member368;
        }
        if (options.member4236 === undefined) {
            options.member4236 = false;
        }
        if (options.member4239 === undefined) {
            options.member4239 = false;
        }
        if (options.id !== this.seq) {
            this.seq = options.id;
            this.member4270(options.configProvider);
            this.member4234 = options.member4272;
            this.member4233 = options.member4233;
            this.member4239 = options.member4239;
            this.member4236 = options.member4236;
            this.member4267();
            if (options.member4259 !== undefined) {
                this.member4259 = options.member4259;
                this.member4259.member4273(this);
            }
        }
        let layer = 0;
        if (options.member4224 !== undefined) {
            layer = options.member4224;
        }
        this.member4248 = new SequenceRequest(layer, undefined);
        if (options.member4274 !== undefined) {
            this.member4275(options.member4274, options.member4276);
        }
    }

    member4277(cycle: number, delay?: number, dependencies?: AnimationDependencies) {
        if (this.member4251 === null) {
            return;
        }
        this.reset(cycle, delay);
        this.member4267();
        if (dependencies !== undefined) {
            this.member4259 = dependencies;
            this.member4259.member4273(this);
        }
    }

    update(cycle: number, steps?: number) {
        if (this.member4252 === null) {
            return;
        }
        if (this.member4250.member2901() === SequenceConstants.member2819) {
            if (steps > 0) {
                this.member4254 = true;
                return;
            }
        }
        if (this.member4250.member2901() === SequenceConstants.member2817) {
            if (steps > 0) {
                this.member4252.member4241(cycle);
            } else {
                this.member4252.member4231(0);
            }
        }
        this.member4252.update(cycle);
        if (!this.member4252.member2000()) {
            this.member4278();
        }
    }

    member4278() {
        const frame = this.member4252.member2001();
        if (frame !== this.member4255) {
            let index = this.member4255;
            let done = false;
            while (!done) {
                ++index;
                if (index >= frame) {
                    done = true;
                }
                const sounds = this.member4250.member2896();
                if (this.member4250 === null || sounds === null || index >= sounds.length || sounds[index] === undefined) {
                    continue;
                }
                const packed = sounds[index][0];
                let soundId = packed >> 8;
                const loops = (packed >> 5) & 7;
                const radius = packed & 31;
                if (sounds[index].length > 1) {
                    const choice = Math.floor(Math.random() * sounds[index].length);
                    if (choice > 0) {
                        soundId = sounds[index][choice];
                    }
                }
                const volumes = this.member4250.member2904();
                const volume = volumes === null ? 255 : volumes[index];
                const rate = this.member4250.member2905(index);
                if (this.member4258 !== undefined) {
                    if (this.member4258.member4279 === undefined || this.member4258.member4279()) {
                        this.member4256.call(
                            this.member4258,
                            soundId,
                            loops,
                            volume,
                            this.member4250.member2906(),
                            radius,
                            this,
                            this.member4251,
                            this.member4252,
                            rate
                        );
                    }
                } else {
                    this.member4256(
                        soundId,
                        loops,
                        volume,
                        this.member4250.member2906(),
                        radius,
                        this,
                        this.member4251,
                        this.member4252,
                        rate
                    );
                }
            }
        }
        this.member4255 = frame;
    }

    member4257(
        soundId: number,
        loops: number,
        volume: number,
        scale: number,
        _radius: number,
        _wrapper: AnimationWrapper,
        _animation: Animation,
        _playback: SequencePlayback,
        rate: number
    ) {
        const level = scale != -1 ? (volume * scale) / 100 : volume;
        SoundSystem.playSound(
            SoundType.member3755,
            soundId,
            loops,
            level,
            SubBussType.GENERAL_ANIMATION_SUB,
            SoundShape.member3893,
            undefined,
            null,
            0,
            rate
        );
    }

    member4275(handler: AnimationSound, source?: AnimationSoundSource) {
        this.member4256 = handler;
        this.member4258 = source;
    }

    member1998(blender: AnimationBlender, weighted: boolean) {
        if (!this.isLoaded()) {
            throw new Error('890 ');
        }
        this.member4248.member4228(weighted);
        this.member4251.member1998(this.member4252, blender, this.member4248);
    }

    member4280(steps: number) {
        if (this.isLoaded() && !this.member4252.member2000()) {
            return true;
        }
        if (steps > 0) {
            if (this.member4250.member2901() === SequenceConstants.member2816) {
                return false;
            }
        } else if (this.member4250.member2902() === SequenceConstants.member2820) {
            return false;
        }
        return true;
    }

    member4281() {
        if (this.member4250 === null) {
            return false;
        }
        return this.member4250.member2902() === SequenceConstants.member2821;
    }
}
