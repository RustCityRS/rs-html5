// 858 bootstrap.on (module 373)
import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { AnimationDependencies } from '../scene/entities/AnimationDependencies';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { AnimationWrapper, type AnimationSound, type AnimationSoundSource } from './AnimationWrapper';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';

const g = 0;
const b = 1;

export class AnimatedModel {
    readonly configProvider: typeof ConfigProvider;
    readonly assetBuilder: typeof AssetBuilder;
    readonly member4299: LRUCache<AnimationWrapper>;
    readonly animationBlender: AnimationBlender;
    readonly wrapNext: boolean;
    readonly mode: number;
    readonly member4274?: AnimationSound;
    readonly member4276?: AnimationSoundSource;

    member4300: AnimationWrapper | null;
    member4301: number;
    member4302: boolean;
    member4303: AnimationWrapper | null;
    member4304: AnimationWrapper | null;
    member4305: number;
    member4306: number;
    member4307?: AnimationDependencies;
    member4308: AnimationWrapper | null;
    particleSystem: ParticleSystem | null;

    readonly randomStart: boolean;

    member4309: boolean;
    member4310: ModelRT7 | null;
    member4311: ModelRT7 | null;
    member4312: ModelRT7 | null;
    member4313: Model | null;
    delay: number;

    constructor(
        configProvider: typeof ConfigProvider,
        assetBuilder: typeof AssetBuilder,
        wrapNext?: boolean,
        mode?: number,
        handler?: AnimationSound,
        source?: AnimationSoundSource,
        randomStart?: boolean
    ) {
        this.configProvider = configProvider;
        this.assetBuilder = assetBuilder;
        this.member4299 = new LRUCache<AnimationWrapper>({
            cacheSize: 16
        });
        this.animationBlender = new AnimationBlender();
        this.wrapNext = wrapNext === undefined ? false : wrapNext;
        this.mode = AnimationConstants.member368;
        if (mode !== undefined) {
            this.mode = mode;
        }
        this.member4274 = handler;
        this.member4276 = source;
        this.member4300 = null;
        this.member4301 = -1;
        this.member4302 = false;
        this.member4303 = null;
        this.member4304 = null;
        this.member4305 = -1;
        this.member4306 = 0;
        this.member4307 = undefined;
        this.member4308 = null;
        this.particleSystem = null;
        this.randomStart = randomStart === undefined ? false : randomStart;
        this.member4309 = false;
        this.member4310 = null;
        this.member4311 = null;
        this.member4312 = null;
        this.member4313 = null;
        this.delay = 0;
    }

    member4314() {
        if (this.member4309) {
            return null;
        }
        return this.member4300;
    }

    member4315() {
        return this.member4303;
    }

    member4316() {
        return this.member4301 !== -1;
    }

    member4317() {
        return this.member4301;
    }

    member4318() {
        return this.member4304;
    }

    member4319() {
        return this.member4308;
    }

    member4320() {
        return this.member4305 !== -1;
    }

    member4321() {
        return this.member4305;
    }

    getParticleSystem() {
        return this.particleSystem;
    }

    member4323() {
        if (this.member4308 !== null) {
            this.member4308.member4267();
            this.member4308 = null;
        }
    }

    member4324() {
        this.member4323();
        this.member4305 = -1;
        this.member4306 = 0;
        this.member4307 = undefined;
    }

    member4325() {
        if (this.member4304 !== null) {
            return this.member4304;
        }
        return this.member4300;
    }

    member4326() {
        if (this.member4304 !== null) {
            return this.member4311;
        }
        return this.member4310;
    }

    setAnimation(id: number | null, _delay?: number, dependencies?: AnimationDependencies) {
        if (id === null) {
            this.member4324();
            setActionAnimation(this, null, null);
            this.animationBlender.member583();
            return false;
        }
        if (id === -1) {
            return false;
        }
        if (this.member4305 === id) {
            return true;
        }
        this.member4324();
        if (this.member4304 !== null && this.member4304.getSeq() === id) {
            return false;
        }
        this.member4305 = id;
        this.member4306 = 0;
        this.member4307 = dependencies;
        return true;
    }

    member4328(id: number | null, interruptible?: boolean) {
        if (id === null) {
            this.member4303 = null;
            this.member4301 = -1;
            return;
        }
        if (id === -1) {
            return;
        }
        if (this.member4301 === id) {
            this.member4302 = interruptible === true;
            return;
        }
        if (this.member4300 !== null && this.member4300.getSeq() === id) {
            return;
        }
        this.member4303 = null;
        this.member4301 = id;
        this.member4302 = interruptible === true;
        return;
    }

    member2662() {
        return (
            this.member4300 !== null ||
            this.member4303 !== null ||
            this.member4301 !== -1 ||
            this.member4304 !== null ||
            this.member4308 !== null ||
            this.member4305 !== -1
        );
    }

    member4329() {
        this.member4309 = true;
        this.member4303 = null;
        this.member4301 = -1;
        if (this.member4304 !== null) {
            this.animationBlender.member583();
        }
        setActionAnimation(this, null, null);
        this.member4324();
    }

    member4330(seq: number, modelId: number) {
        return modelId + Math.pow(2, 33) * seq;
    }

    member4331(seq: number, modelId: number) {
        return this.member4299.find(this.member4330(seq, modelId));
    }

    member4332(animation: AnimationWrapper, modelId: number) {
        this.member4299.put(animation, 1, this.member4330(animation.getSeq(), modelId));
    }

    member4333(cycle: number, modelId: number, graphics: ModelRT7, model: Model) {
        if (this.member4301 !== -1 && this.member4303 === null) {
            const cached = this.member4331(this.member4301, modelId);
            if (cached !== null) {
                this.member4303 = cached;
            } else {
                this.member4303 = new AnimationWrapper({
                    id: this.member4301,
                    configProvider: this.configProvider,
                    wrapNext: this.wrapNext,
                    member4274: this.member4274,
                    member4276: this.member4276,
                    mode: this.mode,
                    member4224: g,
                    randomStart: this.randomStart
                });
            }
            this.member4303.member4263(this.member4302);
        }
        if (this.member4303 !== null) {
            if (this.member4303.build(this.configProvider, this.assetBuilder, AssetPriority.member104, modelId, model, cycle)) {
                if (this.member4309 && (this.member4300 === null || this.member4300.getSeq() !== this.member4303.getSeq())) {
                    this.member4309 = false;
                }
                setBaseAnimation(this, this.member4303, graphics);
                this.member4332(this.member4300, modelId);
                this.member4303 = null;
                this.member4301 = -1;
            }
        }
        if (this.member4305 !== -1 && this.member4308 === null) {
            const cached = this.member4331(this.member4305, modelId);
            if (cached !== null) {
                this.member4308 = cached;
                this.member4308.member4277(cycle, this.member4306, this.member4307);
            } else {
                this.member4308 = new AnimationWrapper({
                    id: this.member4305,
                    configProvider: this.configProvider,
                    wrapNext: this.wrapNext,
                    member4274: this.member4274,
                    member4276: this.member4276,
                    mode: this.mode,
                    member4272: this.member4306,
                    member4224: b,
                    member4259: this.member4307
                });
            }
            this.member4308.member4263(false);
        }
        if (this.member4308 !== null) {
            if (this.member4308.build(this.configProvider, this.assetBuilder, AssetPriority.member104, modelId, model, cycle)) {
                this.member4308.update(cycle, 0);
                if (!this.member4308.playback.isDelayed()) {
                    setActionAnimation(this, this.member4308, graphics);
                    this.member4332(this.member4304, modelId);
                    this.member4324();
                    this.animationBlender.member583();
                }
            }
        }
    }

    build(cycle: number, rt7Core: typeof RT7Core, graphics: ModelRT7 | null, model: Model | null, _flags?: number) {
        if (graphics !== this.member4312 || model !== this.member4313) {
            this.member4312 = graphics;
            this.member4313 = model;
            this.member4303 = null;
            this.member4323();
            if (!this.member4320() && this.member4304 !== null) {
                this.member4305 = this.member4304.getSeq();
            }
            if (!this.member4316() && this.member4300 !== null) {
                this.member4301 = this.member4300.getSeq();
                this.member4302 = this.member4300.member4264();
            } else if (!this.member4316()) {
                setBaseAnimation(this, this.member4300, graphics);
            }
        }
        if (graphics !== null && graphics.getParticleEmitter() !== undefined) {
            if (this.particleSystem === null) {
                this.particleSystem = new ParticleSystem({
                    rt7Core: rt7Core
                });
            }
        } else if (this.particleSystem !== null) {
            this.particleSystem.destroy();
            this.particleSystem = null;
        }
        if (model !== null && graphics !== null && (this.member4320() || this.member4316())) {
            this.member4333(cycle, model.member2198(), graphics, model);
            return (this.member4304 !== null && this.member4304.isLoaded()) || (this.member4300 !== null && this.member4300.isLoaded());
        }
        return true;
    }

    member4334(cycle: number, steps: number) {
        if (this.member4304 !== null && this.member4304.isLoaded()) {
            if (this.delay > 0) {
                this.member4304.setDelay(this.delay);
            }
            this.delay = 0;
            this.member4304.update(cycle, steps);
            if (this.member4304.member1999()) {
                this.animationBlender.member583();
                setActionAnimation(this, null, null);
            }
        }
        if (this.member4300 !== null && this.member4300.isLoaded()) {
            this.member4300.update(cycle, steps);
            if (this.member4300.member1999()) {
                this.member4300.reset(cycle);
            }
        }
        return this.member4335();
    }

    member4335() {
        let i = false;
        if (this.member4300 !== null && this.member4300.isLoaded() && (this.member4304 === null || !this.member4300.member4264())) {
            this.member4300.member1998(this.animationBlender, false);
            i = true;
        }
        if (this.member4304 !== null && this.member4304.isLoaded()) {
            const h = this.member4300 !== null && !this.member4300.member4264();
            this.member4304.member1998(this.animationBlender, h);
            i = true;
        }
        if (i) {
            return this.animationBlender;
        } else {
            return null;
        }
    }

    member4336(view: ViewTransforms, matrix: Float32Array) {
        this.member4337(matrix);
        this.member4338(view);
    }

    member4337(matrix: Float32Array) {
        if (this.particleSystem !== null && this.member4326() !== null && this.member4303 === null && this.member4308 === null) {
            this.member4326().member2128(this.particleSystem, matrix, this.member4335());
        }
    }

    member4339(queue: DrawableQueueManager, view: ViewTransforms, flags?: number) {
        if (this.particleSystem !== null && this.member4326() !== null && this.member4303 === null && this.member4308 === null) {
            this.particleSystem.gatherDrawCommands(queue, view, flags);
        }
    }

    member4338(view: ViewTransforms) {
        if (this.particleSystem !== null && this.member4326() !== null && this.member4303 === null && this.member4308 === null) {
            this.particleSystem.mainDraw(view);
        }
    }

    member4340() {
        let h = false;
        if (this.member4308 !== null && this.member4308.member4281()) {
            this.member4324();
            h = true;
        }
        if (this.member4304 !== null && this.member4304.member4281()) {
            setActionAnimation(this, null, null);
            this.animationBlender.member583();
            if (this.member4308 === null) {
                h = true;
            }
        }
        return h;
    }

    isModifiesAlpha() {
        if (this.member4304 !== null) {
            return this.member4304.isModifiesAlpha();
        }
        if (this.member4300 !== null) {
            return this.member4300.isModifiesAlpha();
        }
        return false;
    }

    setDelay(delay: number) {
        this.delay = delay;
    }

    destroy() {
        if (this.particleSystem !== null) {
            this.particleSystem.destroy();
            this.particleSystem = null;
        }
        setActionAnimation(this, null, null);
        setBaseAnimation(this, null, null);
    }
}
function setBaseAnimation(target: AnimatedModel, animation: AnimationWrapper | null, model: ModelRT7 | null) {
    if (target.particleSystem !== null) {
        target.particleSystem.member3424();
    }
    const previous = target.member4310;
    target.member4300 = animation;
    target.member4310 = model;
    if (model !== null) {
        model.incRefCount();
    }
    if (previous !== null) {
        previous.decRefCount();
    }
}
function setActionAnimation(target: AnimatedModel, animation: AnimationWrapper | null, model: ModelRT7 | null) {
    if (target.particleSystem !== null) {
        target.particleSystem.member3424();
    }
    const previous = target.member4311;
    target.member4304 = animation;
    target.member4311 = model;
    if (model !== null) {
        model.incRefCount();
    }
    if (previous !== null) {
        previous.decRefCount();
    }
}
