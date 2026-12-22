// 858 bootstrap.vv (module 510)
import { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import { mat3 } from '../../../glMatrix/mat3';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { mat4 } from '../../../glMatrix/mat4';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { quat4 } from '../../../glMatrix/quat4';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
interface SpotAnimEntity extends Entity {
    member8345: () => any;
    member8346: () => boolean;
    member1999: () => boolean;
    build: (H?: any, F?: any) => boolean;
    gatherDrawCommands: (I?: any, H?: any, G?: any, F?: any, E?: any) => void;
    mainDraw: (H?: any, G?: any, F?: any, E?: any) => void;
    member3408: (D?: any, H?: any, I?: any, J?: any, G?: any) => void;
    member4073: () => void;
    destroy: () => void;
    member8350: () => any;
    member2903: () => any;
    member4281: () => any;
    member4280: (D?: any) => any;
    member4093: () => void;
    member8348: (N?: any, E?: any, H?: any, G?: any, O?: any, F?: any, D?: any, K?: any, J?: any) => void;
}
export function SpotAnimation(e) {
    let SpotAnimEntity: SpotAnimEntity;
    let u;
    let t;
    let s;
    let o;
    let m;
    let level;
    let k;
    let c;
    let i;
    let configType = null;
    let r = null;
    let particleSystem = null;
    let animationWrapper = null;
    let animationBlender = new AnimationBlender();
    let d = false;
    let h = undefined;
    let n = true;
    let A = false;
    let j = false;
    const x = mat3.create();
    if (
        e.node !== undefined &&
        e.parent !== undefined &&
        e.world !== undefined &&
        e.level !== undefined &&
        e.client !== undefined &&
        e.member6315 !== undefined &&
        e.member6322 !== undefined &&
        e.member6331 !== undefined &&
        e.member6323 !== undefined &&
        e.member6332 !== undefined &&
        e.member1788 !== undefined &&
        e.member4234 !== undefined
    ) {
        SpotAnimEntity = new Entity(e.node, e.parent, e.world, EntityType.SPOTANIM, e.level) as SpotAnimEntity;
        u = e.client;
        t = e.member6315;
        s = e.member6322;
        o = e.member6331;
        m = e.member6323;
        level = e.level;
        k = e.member1788;
        i = e.member4234;
        if (e.member6332) {
            c = AnimationConstants.member369;
        }
        if (e.entity !== null) {
            if (e.entity === u.getUserDetails().getPlayer()) {
                A = true;
            }
            n = false;
        }
        if (e.member4259 !== undefined) {
            h = e.member4259;
        }
    } else {
        throw new Error('865 ');
    }
    SpotAnimEntity.member8345 = function () {
        return t;
    };
    SpotAnimEntity.member8346 = function () {
        return n;
    };
    SpotAnimEntity.member1999 = function () {
        if (d && (animationWrapper === null || animationWrapper.member1999())) {
            j = true;
        }
        const D =
            d &&
            animationWrapper !== null &&
            animationWrapper.member1999() &&
            (particleSystem === null || particleSystem.member2062() === 0);
        return j && D;
    };
    SpotAnimEntity.build = function (H, F) {
        if (configType === null) {
            configType = u.configProvider.getConfigType(Js5ConfigGroup.SPOTTYPE.groupId, t);
            if (configType === null) {
                return false;
            }
            if (c === undefined) {
                if (configType.member8347()) {
                    c = AnimationConstants.member368;
                } else {
                    c = AnimationConstants.member370;
                }
            }
        }
        if (r === null) {
            r = configType.member6958(u.rt7Core, SpotAnimEntity.member4087, SpotAnimEntity.member4090);
            if (r === null) {
                return false;
            }
            r.incRefCount();
        }
        if (particleSystem === null && r.member2101() !== undefined) {
            particleSystem = new ParticleSystem({
                rt7Core: u.rt7Core
            });
        }
        if (animationWrapper === null) {
            const seq = configType.getSeq();
            if (seq === -1) {
                d = true;
                return true;
            }
            animationWrapper = new AnimationWrapper({
                id: seq,
                configProvider: u.configProvider,
                member4233: c,
                member4272: i,
                member4274: SpotAnimEntity.member8348,
                member4259: h
            });
        }
        if (!animationWrapper.isLoaded()) {
            const G = configType.member2008();
            if (G === null) {
                return false;
            }
            animationWrapper.build(u.configProvider, u.assetBuilder, AssetPriority.member104, t, G, H);
        }
        if (animationWrapper.isLoaded()) {
            animationWrapper.member4267();
            d = true;
        }
        let E = F;
        if (!configType.member8347()) {
            E = 0;
        }
        animationWrapper.update(H, E);
        return d;
    };
    const g = SpotAnimEntity.build;
    SpotAnimEntity.gatherDrawCommands = function (I, H, G, F, E) {
        if (!j) {
            mat4.member334(G, x);
            r.gatherDrawCommands(I, F, H, G, x, animationBlender, false, E, undefined);
        }
        if (particleSystem !== null) {
            const effectState = EffectManager.getEffectState();
            I.setDrawGathering(RenderPassType.member96, false);
            if (!effectState.member522(EffectId.SUNLIGHT_SHADOWS)) {
                particleSystem.gatherDrawCommands(I, H);
            }
            I.decreaseDrawCount(RenderPassType.member96);
        }
    };
    SpotAnimEntity.mainDraw = function (H, G, F, E) {
        mat4.member334(G, x);
        r.member1630(F, H, G, x, animationBlender, false, E, undefined);
        if (particleSystem !== null) {
            const effectState = EffectManager.getEffectState();
            if (!effectState.member522(EffectId.SUNLIGHT_SHADOWS) && !effectState.member522(EffectId.member96)) {
                particleSystem.mainDraw(H);
            }
        }
    };
    SpotAnimEntity.member3408 = function (D, H, I, J, G) {
        if (SpotAnimEntity.member4074(D)) {
            if (!d || (animationWrapper !== null && animationWrapper.member4230() > 0)) {
                SpotAnimEntity.member4076(false);
                return;
            }
            if (animationWrapper !== null && animationWrapper.isLoaded()) {
                animationWrapper.member1998(animationBlender, false);
            } else {
                animationBlender = null;
            }
            if (configType !== null && configType.member8349()) {
                this.getWorld().getHeightMap().member8211(level, r.getAABB(), H, true);
            }
            SpotAnimEntity.member4073();
            if (particleSystem !== null) {
                r.member2128(particleSystem, H, animationBlender, undefined, j);
            }
            SpotAnimEntity.member4076(true);
            const effectState = EffectManager.getEffectState();
            const F = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
            if (F && configType !== null && !configType.member4383()) {
                SpotAnimEntity.member4078(false);
                return;
            }
        } else if (!SpotAnimEntity.member4075()) {
            return;
        }
        SpotAnimEntity.member4078(true);
    };
    SpotAnimEntity.member4073 = function () {
        if (animationWrapper !== null && animationWrapper.isModifiesAlpha()) {
            SpotAnimEntity.member4072(DrawableSortFlags.member4143);
            return;
        }
        let D = 0;
        if (particleSystem !== null) {
            D |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (r !== null) {
            if (r.member2121()) {
                D |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (r.member2122()) {
                D |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        SpotAnimEntity.member4072(D);
    };
    SpotAnimEntity.destroy = function () {
        if (r !== null) {
            r.decRefCount();
            r = null;
        }
        animationWrapper = null;
        animationBlender = null;
        configType = null;
        if (particleSystem !== null) {
            particleSystem.destroy();
        }
        SpotAnimEntity.getNode().removeFromParent();
        SpotAnimEntity.member4094();
    };
    const y = function () {
        SpotAnimEntity.getNode().setPosition([s, o, m]);
        const D = quat4.create();
        quat4.fromAngleAxis([0, 1, 0], k, D);
        SpotAnimEntity.getNode().setRotationQuat(D);
    };
    SpotAnimEntity.member8350 = function () {
        if (animationWrapper === null) {
            return null;
        }
        return animationWrapper.member4262();
    };
    SpotAnimEntity.member2903 = function () {
        if (animationWrapper === null || animationWrapper.member4262() === null) {
            return AnimationConstants.member371;
        }
        return animationWrapper.member4262().member2903();
    };
    SpotAnimEntity.member4281 = function () {
        if (configType === null || animationWrapper === null) {
            return false;
        }
        if (configType.member8347()) {
            return animationWrapper.member4281();
        }
        return false;
    };
    SpotAnimEntity.member4280 = function (D) {
        if (configType === null || animationWrapper === null) {
            return true;
        }
        if (configType.member8347()) {
            return animationWrapper.member4280(D);
        }
        return true;
    };
    SpotAnimEntity.member4093 = function () {
        SpotAnimEntity.member4096();
    };
    SpotAnimEntity.member8348 = function (N, E, H, G, O, F, D, K, J) {
        const M = G != -1 ? (H * G) / 100 : H;
        let L;
        if (O === 0 && !A) {
            return;
        }
        if (A) {
            L = SoundShape.member3893;
        } else {
            L = SoundShape.member3889;
        }
        const I = SoundSystem.createSound(
            SoundType.member3758,
            N,
            E,
            M,
            SubBussType.GENERAL_ANIMATION_SUB,
            SpotAnimEntity,
            L,
            {
                member3985: 0,
                maxDistance: O
            },
            SpotAnimEntity.getWorldPosition(),
            SpotAnimEntity.getLevel(),
            J
        );
        if (I !== undefined) {
            I.start();
            SpotAnimEntity.member4099(I);
        }
    };
    y();
    e = undefined;
    return SpotAnimEntity;
}
