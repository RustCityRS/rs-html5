// 858 bootstrap.bst (module 681)
import { FastPool } from '../../../datastructure/FastPool';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { mat3 } from '../../../glMatrix/mat3';
import { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { mat4 } from '../../../glMatrix/mat4';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AngleUtils } from '../../../math/AngleUtils';
// Reused scratch buffers start with the same zeroes as a fresh allocation.
function clearScratchBuffer(this: Float32Array): void {
    this.fill(0);
}
const d = new FastPool(() => vec3.create(), clearScratchBuffer, undefined, 50);
const a = new FastPool(() => quat4.create(), clearScratchBuffer, undefined, 50);
const c = new FastPool(() => mat3.create(), clearScratchBuffer, undefined, 25);
interface ProjAnimEntity extends Entity {
    member1999: (Y?: any) => boolean;
    build: (aa?: any) => boolean;
    gatherDrawCommands: (ad?: any, ac?: any, ab?: any, aa?: any, Z?: any) => void;
    mainDraw: (ac?: any, ab?: any, aa?: any, Z?: any) => void;
    member3408: (Y?: any, aa?: any, ab?: any, ac?: any, Z?: any) => void;
    member4073: () => void;
    member9792: (Z?: any) => void;
    destroy: () => void;
}
export function ProjectileAnimation(h) {
    let ProjAnimEntity: ProjAnimEntity;
    let X;
    let U;
    let C;
    let y;
    let B;
    let z;
    let T;
    let S;
    let s;
    let r;
    let R;
    let o;
    let x;
    let v;
    let u;
    let t;
    let configType = null;
    let V = null;
    let particleSystem = null;
    let animationWrapper = null;
    let animationBlender = new AnimationBlender();
    let O = undefined;
    let i = false;
    let P = 0;
    let E = 0;
    let n = 0;
    let j = 0;
    let I = 0;
    const A = d.get();
    const G = d.get();
    const J = a.get();
    const D = a.get();
    const m = c.get();
    const q = [1, 0, 0];
    const g = [0, 1, 0];
    if (
        h.node !== undefined &&
        h.parent !== undefined &&
        h.world !== undefined &&
        h.level !== undefined &&
        h.client !== undefined &&
        h.member6315 !== undefined &&
        h.member873 !== undefined &&
        h.member875 !== undefined &&
        h.member6316 !== undefined &&
        h.member6317 !== undefined &&
        h.member6318 !== undefined &&
        h.member6319 !== undefined &&
        h.member6320 !== undefined &&
        h.member6321 !== undefined &&
        h.member6322 !== undefined &&
        h.member6323 !== undefined &&
        h.member6324 !== undefined &&
        h.member6325 !== undefined &&
        h.member6326 !== undefined &&
        h.member1788 !== undefined
    ) {
        ProjAnimEntity = new Entity(h.node, h.parent, h.world, EntityType.PROJANIM, h.level) as ProjAnimEntity;
        X = h.client;
        U = h.member6315;
        C = h.member873;
        y = h.member875;
        B = h.member6316;
        z = h.member6317;
        x = h.member6318;
        v = h.member6319;
        u = h.member6320;
        t = h.member6321;
        T = h.member6322;
        S = h.member6323;
        s = h.member6324;
        r = h.member6325;
        o = h.member6326;
        if (h.member1788 === 255) {
            R = -1;
        } else {
            R = h.member1788 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('1393 ');
    }
    ProjAnimEntity.member1999 = function (Y) {
        return Y > y;
    };
    ProjAnimEntity.build = function (aa) {
        if (configType === null) {
            configType = X.configProvider.getConfigType(Js5ConfigGroup.SPOTTYPE.groupId, U);
            if (configType === null) {
                return false;
            }
        }
        if (V === null) {
            V = configType.member6958(X.rt7Core);
            if (V === null) {
                return false;
            }
            V.incRefCount();
        }
        if (particleSystem === null && V.member2101() !== undefined) {
            particleSystem = new ParticleSystem({
                rt7Core: X.rt7Core
            });
        }
        i = true;
        if (animationWrapper === null) {
            const seq = configType.getSeq();
            if (seq === -1) {
                return true;
            }
            animationWrapper = new AnimationWrapper({
                id: seq,
                configProvider: X.configProvider,
                member4233: AnimationConstants.member369
            });
        }
        if (!animationWrapper.isLoaded()) {
            const Z = configType.member2008();
            if (Z === null) {
                return true;
            }
            animationWrapper.build(X.configProvider, X.assetBuilder, AssetPriority.member104, U, Z, aa);
        }
        animationWrapper.update(aa, 0);
        return true;
    };
    const M = ProjAnimEntity.build;
    ProjAnimEntity.gatherDrawCommands = function (ad, ac, ab, aa, Z) {
        mat4.member334(ab, m);
        V.gatherDrawCommands(ad, aa, ac, ab, m, O, false, Z, undefined);
        if (particleSystem !== null) {
            const effectState = EffectManager.getEffectState();
            ad.setDrawGathering(RenderPassType.member96, false);
            if (!effectState.member522(EffectId.SUNLIGHT_SHADOWS)) {
                particleSystem.gatherDrawCommands(ad, ac);
            }
            ad.decreaseDrawCount(RenderPassType.member96);
        }
    };
    ProjAnimEntity.mainDraw = function (ac, ab, aa, Z) {
        mat4.member334(ab, m);
        V.member1630(aa, ac, ab, m, O, false, Z, undefined);
        if (particleSystem !== null) {
            const effectState = EffectManager.getEffectState();
            if (!effectState.member522(EffectId.SUNLIGHT_SHADOWS) && !effectState.member522(EffectId.member96)) {
                particleSystem.mainDraw(ac);
            }
        }
    };
    ProjAnimEntity.member3408 = function (Y, aa, ab, ac, Z) {
        if (ProjAnimEntity.member4074(Y)) {
            if (!i || Z < C) {
                ProjAnimEntity.member4076(false);
                return;
            }
            if (animationWrapper !== null && animationWrapper.isLoaded()) {
                animationWrapper.member1998(animationBlender, false);
                O = animationBlender;
            } else {
                O = undefined;
            }
            ProjAnimEntity.member4073();
            if (particleSystem !== null) {
                V.member2128(particleSystem, aa, O);
            }
            ProjAnimEntity.member4076(true);
        } else if (!ProjAnimEntity.member4075()) {
            return;
        }
        ProjAnimEntity.member4078(true);
    };
    ProjAnimEntity.member4073 = function () {
        if (animationWrapper !== null && animationWrapper.isModifiesAlpha()) {
            ProjAnimEntity.member4072(DrawableSortFlags.member4143);
            return;
        }
        let Y = 0;
        if (particleSystem !== null) {
            Y |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (V !== null) {
            if (V.member2121()) {
                Y |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (V.member2122()) {
                Y |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        ProjAnimEntity.member4072(Y);
    };
    ProjAnimEntity.member9792 = function (Z) {
        if (Z >= C) {
            updateVelocity(false);
            ProjAnimEntity.getNode().getTranslation(A);
            A[0] += P;
            A[2] += E;
            if (x) {
                A[1] = ProjAnimEntity.getWorld().getHeightMap().member4086(ProjAnimEntity.member4081(), G[0], G[2], true) + v;
            } else if (R !== -1) {
                A[1] += j + 0.5 * I;
                j += I;
            } else {
                A[1] += j;
            }
            ProjAnimEntity.getNode().setPosition(A);
            const Y = Math.atan2(j, n);
            quat4.fromAngleAxis(q, Y, J);
            const aa = AngleUtils.member4432(P, E);
            quat4.fromAngleAxis(g, aa, D);
            quat4.multiply(D, J);
            ProjAnimEntity.getNode().setRotationQuat(D);
        }
    };
    function updateVelocity(initial: boolean) {
        const target = Q(z);
        let level: number;
        if (target !== undefined) {
            target.getPosition(G);
            level = target.member4081();
        } else if (s !== undefined && r !== undefined) {
            G[0] = s;
            G[2] = r;
            level = ProjAnimEntity.member4081();
        } else {
            return;
        }
        ProjAnimEntity.getNode().getTranslation(A);
        const remaining = y + 1 - X.gameStateManager.getGameCycle();
        P = (G[0] - A[0]) / remaining;
        E = (G[2] - A[2]) / remaining;
        n = Math.sqrt(P * P + E * E);
        if (initial && R !== -1) {
            j = n * Math.tan(R);
            return;
        }
        const targetHeight = ProjAnimEntity.getWorld().getHeightMap().member4086(level, G[0], G[2], true) + u;
        if (R === -1) {
            j = (targetHeight - A[1]) / remaining;
        } else {
            I = (2 * (targetHeight - A[1] - j * remaining)) / (remaining * remaining);
        }
    }
    const F = function () {
        let ac = 0;
        const aa = Q(B);
        if (aa !== undefined) {
            aa.getPosition(A);
            ac = aa.member4081();
        } else {
            A[0] = T;
            A[2] = S;
            ac = ProjAnimEntity.member4081();
        }
        A[1] = ProjAnimEntity.getWorld().getHeightMap().member4086(ac, A[0], A[2], true) + v;
        const Y = s - T;
        const Z = r - S;
        if (Y !== 0 || Z !== 0) {
            const ab = Math.sqrt(Y * Y + Z * Z);
            A[0] += (Y * o) / ab;
            A[2] += (Z * o) / ab;
        }
        if (x) {
            A[1] += v;
        }
        ProjAnimEntity.getNode().setPosition(A);
    };
    var Q = function (Z) {
        if (Z !== 0) {
            var Y;
            if (Z < 0) {
                return X.playerList.getPlayer(-Z - 1);
            } else {
                return X.npcList.getNPC(Z - 1);
            }
        }
        return undefined;
    };
    ProjAnimEntity.destroy = function () {
        if (V !== null) {
            V.decRefCount();
            V = null;
        }
        animationWrapper = null;
        animationBlender = undefined;
        O = undefined;
        configType = null;
        if (particleSystem !== null) {
            particleSystem.destroy();
        }
        ProjAnimEntity.getNode().removeFromParent();
        d.destruct(A);
        d.destruct(G);
        a.destruct(J);
        a.destruct(D);
        c.destruct(m);
    };
    F();
    updateVelocity(true);
    h = undefined;
    return ProjAnimEntity;
}
