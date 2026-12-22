// 858 f.ebd, g.eog, bootstrap.zr (module 188)
import { mat4 } from '../../../glMatrix/mat4';
import { EffectList } from '../effects/EffectList';
import { RenderResource } from '../RenderResource';
import { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { AABB } from '../../../math/primitives/AABB';
import { GeometryBatch } from './GeometryBatch';
import { BillboardBatch } from './BillboardBatch';
import { ModelParticleSource } from './particles/ModelParticleSource';
import { RenderResourceTracker } from '../RenderResourceTracker';
import { MaterialManager } from '../materials/MaterialManager';
import { BillboardManager } from './billboards/BillboardManager';
import { Billboard } from './billboards/Billboard';
import { ParticleManager } from '../particles/ParticleManager';
import { AlphaMode } from '../constants/AlphaMode';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { HillChange } from './HillChange';
import { EffectManager } from '../effects/EffectManager';
import { EffectId } from '../effects/EffectId';
import { ShaderType } from '../materials/shaders/ShaderType';
import { EffectType } from '../effects/EffectType';
import { ShadowQuality } from '../effects/shadows/ShadowQuality';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { RenderPassType } from '../constants/RenderPassType';
import { EffectListPool } from '../effects/EffectListPool';
const m = 1;
const o = 2;
const g = 3;
const k = new Float32Array(3);
const t = new Float32Array(3);
const r = new Float32Array(3);
const j = new Float32Array(4);
const s = new Float32Array(4);
const b = mat4.create();
const h = mat4.create();
const a = new Array(3);
export class ModelRT7 extends RenderResource {
    declare rt7Core: any;
    declare member2076: boolean;
    declare member2077: boolean;
    declare member2078: any;
    declare member2079: any;
    declare textureAtlasesInfo: TextureAtlasesInfo;
    declare member2080: any;
    declare member2081: EffectList;
    declare member2082: any;
    declare member2083: EffectList;
    declare member2084: boolean;
    declare aabbUpdated: boolean;
    declare aabb: any;
    declare member1713: boolean;
    declare member1728: any;
    declare billboard: any;
    declare member1564: any;
    declare member1567: boolean;
    declare destroyed: boolean;
    declare particleEmitter: any[];
    declare member2088: number;
    declare member2089: any;
    declare member2090: any[];
    declare member2091: number;
    declare member2092: number;
    declare member2093: number;
    declare member2094: any[];
    constructor(z, A, rt7Core, D?: any, v?: any, E?: any, u?: any, y?: any, x?: any, B?: any) {
        super();
        this.rt7Core = rt7Core;
        this.member2076 = true;
        this.member2077 = false;
        this.member2078 = null;
        this.member2079 = y;
        this.textureAtlasesInfo = undefined;
        this.member2080 = undefined;
        this.member2081 = new EffectList();
        this.member2082 = undefined;
        this.member2083 = new EffectList();
        this.member2084 = false;
        this.aabbUpdated = false;
        this.aabb = null;
        this.member1713 = false;
        this.member1728 = undefined;
        this.billboard = null;
        this.member1564 = null;
        this.member1567 = false;
        this.destroyed = false;
        this.particleEmitter = undefined;
        this.member2088 = 0;
        this.member2089 = undefined;
        this.member2090 = undefined;
        this.member2091 = 0;
        this.member2092 = 0;
        this.member2093 = 0;
        this.member2094 = undefined;
        this.init(z, A, rt7Core, D, v, E, u, x, B);
    }
    init(Y, E, S, O, v, K, N, packet, G) {
        if (S !== undefined && (Y !== undefined || E !== undefined)) {
            if (Y !== undefined) {
                e.call(this, Y);
            } else if (E !== undefined) {
                e.call(this, E);
            }
            d.call(this);
        } else if ((Y !== undefined || E !== undefined) && O !== undefined) {
            if (Y !== undefined) {
                e.call(this, Y, O);
            } else if (E !== undefined) {
                e.call(this, E, O);
            }
            d.call(this);
        } else if (N !== undefined) {
            this.textureAtlasesInfo = new TextureAtlasesInfo(N.textureAtlasesInfo);
            this.aabb = AABB({
                member680: N.member2095
            });
            this.aabbUpdated = true;
            this.member2088 = N.member2090.length;
            this.member2090 = new Array(this.member2088);
            for (var aa = 0; aa < this.member2088; aa++) {
                this.member2090[aa] = new GeometryBatch(undefined, undefined, undefined, undefined, N.member2090[aa]);
            }
            this.member2093 = N.member2094.length;
            this.member2094 = new Array(this.member2093);
            for (var aa = 0; aa < this.member2093; aa++) {
                this.member2094[aa] = new BillboardBatch(undefined, undefined, N.member2094[aa], undefined);
            }
            this.particleEmitter = N.particleEmitter;
            if (this.particleEmitter !== undefined) {
                for (var aa = 0; aa < this.particleEmitter.length; aa++) {
                    this.particleEmitter[aa] = ModelParticleSource(this.particleEmitter[aa]);
                }
            }
            d.call(this);
        } else if (packet !== undefined) {
            this.member2088 = packet.g1();
            this.member2090 = new Array(this.member2088);
            for (var X = 0; X < this.member2088; X++) {
                this.member2090[X] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, packet);
            }
            this.member2093 = packet.g1();
            this.member2094 = new Array(this.member2093);
            for (var F = 0; F < this.member2093; F++) {
                this.member2094[F] = new BillboardBatch(undefined, undefined, undefined, undefined, packet);
            }
            const M = packet.g2();
            if (M > 0) {
                this.particleEmitter = new Array(M);
                for (var aa = 0; aa < M; aa++) {
                    this.particleEmitter[aa] = ModelParticleSource({
                        serialisedPacket: packet
                    });
                }
            }
            const J = packet.g1() === 1;
            if (J) {
                this.textureAtlasesInfo = new TextureAtlasesInfo({
                    serialisedPacket: packet,
                    member1525: G
                });
                if (G) {
                    for (var aa = 0; aa < this.member2088; aa++) {
                        this.member2090[aa].member1726(this.textureAtlasesInfo);
                    }
                    for (var aa = 0; aa < this.member2093; aa++) {
                        this.member2094[aa].member1726(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.resetTextureSlotIDs();
                }
            }
            this.aabb = AABB({
                serialisedPacket: packet
            });
            d.call(this);
        } else if (v !== undefined) {
            if (v.member2096()) {
                throw new Error('1636 ');
            }
            this.textureAtlasesInfo = new TextureAtlasesInfo(v.member2097().serialize());
            this.aabb = AABB(v.getAABB());
            this.aabbUpdated = true;
            const U = v.member2099();
            this.member2088 = U.length;
            this.member2090 = new Array(this.member2088);
            for (var aa = 0; aa < this.member2088; aa++) {
                this.member2090[aa] = new GeometryBatch(undefined, undefined, undefined, undefined, U[aa].serialize(true, undefined));
            }
            const P = v.member2100();
            this.member2093 = P.length;
            this.member2094 = new Array(this.member2093);
            for (var aa = 0; aa < this.member2093; aa++) {
                this.member2094[aa] = new BillboardBatch(undefined, undefined, P[aa].serialize(true, undefined), undefined);
            }
            const Z = v.member2101();
            if (Z !== undefined) {
                this.particleEmitter = i(Z);
            }
            d.call(this);
        } else if (K !== undefined) {
            this.member2090 = new Array(0);
            this.member2094 = new Array(0);
            this.aabb = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
            this.aabbUpdated = true;
            this.textureAtlasesInfo = new TextureAtlasesInfo({
                empty: true
            });
            let z = 0;
            for (var aa = 0; aa < K.length; aa++) {
                var R = K[aa];
                this.aabb.addBox(R.getAABB());
                this.textureAtlasesInfo.member1532(R.member2097());
                var Q = R.member2101();
                z += Q === undefined ? 0 : Q.length;
                const W = R.member2099();
                for (let V = 0; V < W.length; V++) {
                    const I = W[V];
                    var H = false;
                    for (var X = 0; X < this.member2090.length; X++) {
                        const L = this.member2090[X];
                        if (!L.member1715(I)) {
                            continue;
                        }
                        L.member1708(I, R.member2102());
                        H = true;
                        break;
                    }
                    if (!H) {
                        this.member2090.push(new GeometryBatch(undefined, undefined, undefined, I, undefined, R.member2102()));
                        this.member2088++;
                    }
                }
                const D = R.member2100();
                for (let u = 0; u < D.length; u++) {
                    const x = D[u];
                    var H = false;
                    for (var F = 0; F < this.member2094.length; F++) {
                        const C = this.member2094[F];
                        if (!C.member1715(x)) {
                            continue;
                        }
                        C.member1708(x, R.member2102());
                        H = true;
                        break;
                    }
                    if (!H) {
                        this.member2094.push(new BillboardBatch(undefined, x, undefined, R.member2102()));
                        this.member2093++;
                    }
                }
            }
            for (var X = 0; X < this.member2090.length; X++) {
                this.member2090[X].member1716();
            }
            for (var F = 0; F < this.member2094.length; F++) {
                this.member2094[F].member1716();
            }
            if (z > 0) {
                this.particleEmitter = new Array(z);
                let B = 0;
                for (var aa = 0; aa < K.length; aa++) {
                    var R = K[aa];
                    var Q = R.member2101();
                    if (Q === undefined) {
                        continue;
                    }
                    for (let T = 0; T < Q.length; T++) {
                        const A = Q[T].serialize();
                        A.member1704 = R.member2102();
                        this.particleEmitter[B++] = ModelParticleSource(A);
                    }
                }
            }
            this.textureAtlasesInfo.useTextures();
            d.call(this);
        } else {
            throw new Error('1637 ');
        }
    }
    member2104(rt7Core) {
        this.rt7Core = rt7Core;
    }
    member2102() {
        return this.member2079;
    }
    member2097() {
        return this.textureAtlasesInfo;
    }
    getAABB() {
        return this.aabb;
    }
    member2096() {
        return this.member1567;
    }
    member2105() {
        return this.destroyed;
    }
    member2101() {
        return this.particleEmitter;
    }
    member2106() {
        return this.member2088 + this.member2093;
    }
    member2099() {
        return this.member2090;
    }
    member2100() {
        return this.member2094;
    }
    member2107() {
        return this.member2088 + this.member2093 === 0 && this.particleEmitter === undefined;
    }
    member2108() {
        this.member2076 = true;
        e.call(this, this.member2078);
    }
    member2103(B, D, x, z) {
        let A = 0,
            y = 0;
        for (let u = 0; u < x; u++) {
            const v = B[u];
            const alphaMode = v.getAlphaMode();
            if (alphaMode !== AlphaMode.BLENDED) {
                D[A++] = v;
            } else {
                D[x - 1 - y++] = v;
                if (z !== undefined) {
                    v.member1913(z);
                }
            }
        }
        return A;
    }
    transform(v) {
        if (this.member1567) {
            throw new Error('1639 ');
        }
        for (let y = 0; y < this.member2088; y++) {
            this.member2090[y].transform(v);
        }
        for (let x = 0; x < this.member2093; x++) {
            this.member2094[x].transform(v);
        }
        if (this.particleEmitter !== undefined) {
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].transform(v);
            }
        }
        this.aabb.transform(v);
    }
    translate(v) {
        if (this.member1567) {
            throw new Error('1640 ');
        }
        for (let y = 0; y < this.member2088; y++) {
            this.member2090[y].translate(v);
        }
        for (let x = 0; x < this.member2093; x++) {
            this.member2094[x].translate(v);
        }
        if (this.particleEmitter !== undefined) {
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].translate(v);
            }
        }
        this.aabb.translate(v);
    }
    rotate(x, v) {
        if (this.member1567) {
            throw new Error('1641 ');
        }
        for (let z = 0; z < this.member2088; z++) {
            this.member2090[z].rotate(x, v);
        }
        for (let y = 0; y < this.member2093; y++) {
            this.member2094[y].rotate(x);
        }
        if (this.particleEmitter !== undefined) {
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].rotate(x);
            }
        }
        quat4.toMat4(x, b);
        this.aabb.transform(b);
    }
    zoneAngle(y, v) {
        if (this.member1567) {
            throw new Error('1642 ');
        }
        for (let z = 0; z < this.member2088; z++) {
            this.member2090[z].zoneAngle(y, v);
        }
        for (let x = 0; x < this.member2093; x++) {
            this.member2094[x].zoneAngle(y);
        }
        if (this.particleEmitter !== undefined) {
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].zoneAngle(y);
            }
        }
        mat4.identity(b);
        mat4.rotateY(b, (Math.PI * 2 * y) / 4);
        this.aabb.transform(b);
    }
    member1725(y, u, A, v) {
        if (this.member1567) {
            throw new Error('1643 ');
        }
        const x = this.aabb.getMaxPoint()[1];
        const height = this.aabb.getHeight();
        for (let z = 0; z < this.member2088; z++) {
            this.member2090[z].member1725(y, u, A, v, x, height, n);
        }
        for (let F = 0; F < this.member2093; F++) {
            this.member2094[F].member1725(y, u, A, v, x, height, n);
        }
        if (this.particleEmitter !== undefined) {
            for (let C = 0; C < this.particleEmitter.length; C++) {
                const G = this.particleEmitter[C].member2064().member2069;
                G[1] = n(y, u, A, v, x, height, G[0], G[1], G[2]);
                const E = this.particleEmitter[C].member2065().member2069;
                E[1] = n(y, u, A, v, x, height, E[0], E[1], E[2]);
                const D = this.particleEmitter[C].member2066().member2069;
                D[1] = n(y, u, A, v, x, height, D[0], D[1], D[2]);
            }
        }
    }
    member2120(C, I, K, J, A) {
        let x = undefined;
        const u = Math.PI * 2;
        const B = A(C, 0);
        const F = A(0, 0);
        const H = A(C, I);
        const v = A(0, I);
        const G = B > F ? B : F;
        const M = H > v ? H : v;
        const E = F > v ? F : v;
        const O = B > H ? B : H;
        if (I !== 0) {
            let D = Math.atan2(G - M, I) % u;
            if (D !== 0) {
                if (K !== 0) {
                    if (D > Math.PI) {
                        const N = u - K;
                        if (D < N) {
                            D = N;
                        }
                    } else if (D > K) {
                        D = K;
                    }
                }
                x = mat4.identity();
                mat4.rotateX(x, D);
            }
        }
        if (C !== 0) {
            let z = Math.atan2(O - E, C) % u;
            if (z !== 0) {
                if (J !== 0) {
                    if (z > Math.PI) {
                        const L = u - J;
                        if (z < L) {
                            z = L;
                        }
                    } else if (z > J) {
                        z = J;
                    }
                }
                if (x === undefined) {
                    x = mat4.identity();
                }
                mat4.rotateZ(x, z);
            }
        }
        let y = B + v;
        if (F + H > y) {
            y = F + H;
        }
        if (y !== 0) {
            k[0] = k[2] = 0;
            k[1] = y / 2;
            if (x === undefined) {
                x = mat4.identity();
            }
            mat4.translate(x, k);
        }
        return x;
    }
    member2121() {
        if (this.member2093 > 0) {
            return true;
        }
        for (let u = 0; u < this.member2088; u++) {
            if (this.member2090[u].getAlphaMode() === AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }
    member2122() {
        for (let u = 0; u < this.member2088; u++) {
            if (this.member2090[u].getAlphaMode() !== AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }
    uploadState(u?: any) {
        if (this.member1567 && !u) {
            return;
        }
        for (let x = 0; x < this.member2088; x++) {
            this.member2090[x].uploadState(this.rt7Core);
        }
        for (let v = 0; v < this.member2093; v++) {
            this.member2094[v].uploadState(this.rt7Core);
        }
        this.member1567 = true;
    }
    member2123() {
        if (!this.member2076) {
            this.member2108();
        }
        if (!this.member2076) {
            return false;
        }
    }
    member2124(u) {
        this.member1728 = u;
        if (this.member1728 === null || !this.member1713) {
            this.member1728 = undefined;
        }
    }
    member2125(y, x) {
        this.member2084 = false;
        const effectState = EffectManager.getEffectState();
        if (effectState.isEffectEnabled(EffectId.member500)) {
            const effect = effectState.getEffect(EffectId.member500);
            if (effect.member880(x, this.aabb.member1801(), y.viewMatrix)) {
                this.member2084 = true;
            }
        }
    }
    member2126(v, u) {
        this.member2091 = 0;
        this.member2092 = this.member2088;
        if (v !== undefined) {
            if ((u !== undefined && u[3] < 0) || (this.member1728 !== undefined && this.member1728.isModifiesAlpha())) {
                if (v !== AlphaMode.BLENDED) {
                    return false;
                }
            } else if (v === AlphaMode.BLENDED) {
                this.member2091 = this.member2089;
            } else {
                this.member2092 = this.member2089;
            }
        }
        return true;
    }
    member1619(x) {
        const effectState = EffectManager.getEffectState();
        this.member2080 = ShaderType.MODEL_GEOMETRY;
        this.member2081.enable(EffectType.member110);
        if (this.rt7Core.isDepthTextureSupported()) {
            this.member2081.enable(EffectType.member111);
        }
        if (this.member1728 !== undefined) {
            this.member2081.enable(EffectType.member104);
        }
        const effect = effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (effect.member967() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.member2081.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2081.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (x) {
            this.member2082 = ShaderType.MODEL_BILLBOARD;
            this.member2083 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2083.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.member2084) {
                this.member2083.enable(EffectType.DISTANCE_FOG);
            }
            if (this.member1728 !== undefined) {
                this.member2083.enable(EffectType.member105);
            }
        }
    }
    member1620(v, x, u) {
        this.member1621(v, x, u);
        this.member2081.enable(EffectType.member96);
        this.member2083.enable(EffectType.member96);
    }
    member1622(x) {
        const effectState = EffectManager.getEffectState();
        this.member2080 = ShaderType.MODEL_GEOMETRY;
        this.member2081.enable(EffectType.member109);
        this.member2081.enable(EffectType.member110);
        if (this.rt7Core.isDepthTextureSupported()) {
            this.member2081.enable(EffectType.member111);
        }
        if (this.member1728 !== undefined) {
            this.member2081.enable(EffectType.member104);
        }
        const u = effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (this.textureAtlasesInfo !== undefined) {
            this.member2081.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2081.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (x) {
            this.member2082 = ShaderType.MODEL_BILLBOARD;
            this.member2083 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2083.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.member2084) {
                this.member2083.enable(EffectType.DISTANCE_FOG);
            }
            if (this.member1728 !== undefined) {
                this.member2083.enable(EffectType.member105);
            }
        }
    }
    member1623(x, y, u) {
        const effectState = EffectManager.getEffectState();
        this.member2080 = ShaderType.MODEL_GEOMETRY;
        this.member2081.enable(EffectType.member109);
        if (this.textureAtlasesInfo !== undefined) {
            this.member2081.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2081.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (!y) {
            if (this.member1728 !== undefined) {
                this.member2081.enable(EffectType.member104);
            }
            if (u && effectState.isEffectEnabled(EffectId.member102)) {
                this.member2081.enable(EffectType.member102);
            }
        }
        if (x) {
            this.member2082 = ShaderType.MODEL_BILLBOARD;
            this.member2083 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2083.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.member1728 !== undefined) {
                this.member2083.enable(EffectType.member105);
            }
        }
        this.member2081.enable(EffectType.member117);
        this.member2083.enable(EffectType.member117);
    }
    member1621(y, z, u) {
        const effects = EffectManager.getEffectState();
        this.member2080 = ShaderType.MODEL_GEOMETRY;
        this.member2081.enable(EffectType.member109);
        if (this.textureAtlasesInfo !== undefined) {
            this.member2081.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2081.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (z) {
            this.member2081.enable(EffectType.member88);
        } else {
            this.member2081.enable(EffectType.member89);
        }
        if (this.member2084) {
            this.member2081.enable(EffectType.DISTANCE_FOG);
        }
        if (!z) {
            const effect = effects.getEffect(EffectId.POINTLIGHT);
            if (effect.isEnabled() && effect.member988() > 0) {
                this.member2081.enable(EffectType.POINT_LIGHTING);
            }
            if (effects.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.member2081.enable(EffectType.SHADOW_MAP);
                if (this.rt7Core.isDepthTextureSupported()) {
                    this.member2081.enable(EffectType.member111);
                }
                const v = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.member894(this.member2081, v.member967());
            }
            if (this.member1728 !== undefined) {
                this.member2081.enable(EffectType.member104);
            }
            if (u && effects.isEffectEnabled(EffectId.member102)) {
                this.member2081.enable(EffectType.member102);
            }
        }
        if (ReflectionManager.member1194()) {
            this.member2081.enable(EffectType.member106);
        }
        if (effects.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            this.member2081.enable(EffectType.LIGHT_SCATTERING);
        }
        if (y) {
            this.member2082 = ShaderType.MODEL_BILLBOARD;
            this.member2083 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2083.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.member2084) {
                this.member2083.enable(EffectType.DISTANCE_FOG);
            }
            if (this.member1728 !== undefined) {
                this.member2083.enable(EffectType.member105);
            }
        }
    }
    member1630(z, L, K, I, J, u, C, G, F?: any, D?: any) {
        this.member2123();
        if (ReflectionManager.member1195()) {
            return;
        }
        this.member2124(J);
        this.member2125(L, K);
        if (!this.member2126(C, G)) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        const N = effectState.member522(EffectId.member505);
        const A = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const B = effectState.member522(EffectId.member96);
        const H = effectState.member522(EffectId.member416);
        const y = effectState.member522(EffectId.member117);
        const x = !u && !A && !N && !B && this.member2093 > 0 && (C === undefined || C === AlphaMode.BLENDED);
        this.member2081.reset();
        this.member2083.reset();
        if (N) {
            return;
        } else if (A) {
            this.member1619(x);
        } else if (B) {
            this.member1620(x, u, F);
        } else if (H) {
            this.member1622(x);
        } else if (y) {
            this.member1623(x, u, F);
        } else {
            this.member1621(x, u, F);
            if (this.rt7Core.member1625()) {
                this.member2081.enable(EffectType.member96);
            }
        }
        let v: boolean | number = true;
        for (var M = this.member2091; M < this.member2092; M++) {
            v =
                Number(v) &
                Number(
                    this.member2090[M].member1630(
                        this.rt7Core,
                        effectState,
                        this.member2080,
                        this.member2081,
                        L,
                        K,
                        I,
                        this.textureAtlasesInfo,
                        G,
                        z,
                        this.member1728,
                        D
                    )
                );
        }
        if (x) {
            this.rt7Core.setBlendState(true);
            this.rt7Core.disableDepthMask();
            for (var M = 0; M < this.member2093; M++) {
                v =
                    Number(v) &
                    Number(
                        this.member2094[M].member1630(
                            this.rt7Core,
                            effectState,
                            this.member2082,
                            this.member2083,
                            L,
                            K,
                            this.textureAtlasesInfo,
                            G,
                            this.member1728,
                            D
                        )
                    );
            }
            this.rt7Core.enableDepthMask();
        }
        this.rt7Core.member2127();
        this.rt7Core.member587();
        return v;
    }
    gatherDrawCommands(y, z, L, K, I, J, u, C, G, F?: any, D?: any) {
        this.member2123();
        if (ReflectionManager.member1195()) {
            return;
        }
        this.member2124(J);
        this.member2125(L, K);
        if (!this.member2126(C, G)) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        const M = effectState.member522(EffectId.member505);
        const A = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const B = effectState.member522(EffectId.member96);
        const H = effectState.member522(EffectId.member416);
        const x = effectState.member522(EffectId.member117);
        let v = !u && !A && !M && !B && this.member2093 > 0 && (C === undefined || C === AlphaMode.BLENDED);
        this.member2081.reset();
        this.member2083.reset();
        if (M) {
            return;
        } else if (A) {
            this.member1619(v);
        } else if (B) {
            this.member1620(v, u, F);
        } else if (H) {
            this.member1622(v);
        } else if (x) {
            this.member1623(v, u, F);
        } else {
            this.member1621(v, u, F);
            if (this.rt7Core.member1625()) {
                this.member2081.enable(EffectType.member96);
            }
        }
        if (y.isDrawGathering(y.drawRenderPassType)) {
            this.member1628(y, v, y.drawRenderPassType, L, K, I, G, z, D);
        }
        if (y.drawRenderPassType !== RenderPassType.member117 && y.isDrawGathering(RenderPassType.member117)) {
            this.member2081.reset();
            this.member2083.reset();
            this.member1623(v, u, F);
            this.member1628(y, v, RenderPassType.member117, L, K, I, G, z, D);
        }
        if (y.drawRenderPassType !== RenderPassType.member416 && y.isDrawGathering(RenderPassType.member416)) {
            this.member2081.reset();
            this.member2083.reset();
            this.member1622(v);
            this.member1628(y, v, RenderPassType.member416, L, K, I, G, z, D);
        }
        if (y.drawRenderPassType !== RenderPassType.member96 && y.isDrawGathering(RenderPassType.member96)) {
            v = false;
            this.member2081.reset();
            this.member2083.reset();
            this.member1620(v, u, F);
            this.member1628(y, v, RenderPassType.member96, L, K, I, G, z, D);
        }
        this.rt7Core.member2127();
    }
    member1628(u, F, H, C, B, y, x, I, v) {
        const effectState = EffectManager.getEffectState();
        const G = EffectListPool.allocate();
        G.reset();
        this.member2081.copyState(G);
        for (var E = this.member2091; E < this.member2092; E++) {
            var A = this.member2090[E].gatherDrawCommands(
                u,
                this.rt7Core,
                effectState,
                this.member2080,
                G,
                C,
                B,
                y,
                this.textureAtlasesInfo,
                x,
                I,
                this.member1728,
                v
            );
            u.append2(H, A);
        }
        if (F) {
            const D = EffectListPool.allocate();
            D.reset();
            this.member2083.copyState(D);
            for (var E = 0; E < this.member2093; E++) {
                var A = this.member2094[E].gatherDrawCommands(
                    u,
                    true,
                    false,
                    this.rt7Core,
                    effectState,
                    this.member2082,
                    D,
                    C,
                    B,
                    this.textureAtlasesInfo,
                    x,
                    this.member1728,
                    v
                );
                u.append2(H, A);
            }
        }
    }
    member2128(v, A, G, x, u) {
        if (this.particleEmitter === undefined) {
            return;
        }
        if (G === null || !this.member1713) {
            G = undefined;
        }
        for (let C = 0; C < this.particleEmitter.length; C++) {
            const I = this.particleEmitter[C];
            const y = x === undefined || x[I.member2067()] === 0;
            if (!y) {
                continue;
            }
            const F = I.member2064(),
                E = I.member2065(),
                D = I.member2066();
            vec3.set(F.member2069, k);
            vec3.set(E.member2069, t);
            vec3.set(D.member2069, r);
            if (G !== undefined) {
                var B;
                if (F.member2011 !== undefined) {
                    B = G.member1733(null, F.member2011, h);
                    mat4.member341(B, k);
                }
                if (E.member2011 !== undefined) {
                    var H;
                    if (E.member2011 === F.member2011) {
                        H = B;
                    } else {
                        H = G.member1733(null, E.member2011, h);
                    }
                    mat4.member341(H, t);
                }
                if (D.member2011 !== undefined) {
                    var z;
                    if (D.member2011 === F.member2011) {
                        z = B;
                    } else {
                        z = G.member1733(null, D.member2011, h);
                    }
                    mat4.member341(z, r);
                }
            }
            mat4.multiplyVec3(A, k);
            mat4.multiplyVec3(A, t);
            mat4.multiplyVec3(A, r);
            v.member2129(this.particleEmitter[C], k, t, r, u);
        }
    }
    member2130() {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.texturesReady();
    }
    serialize(u, y) {
        if (this.member1567) {
            throw new Error('1644 ');
        }
        if (this.destroyed) {
            throw new Error('1645 ');
        }
        const v = {
            member2090: new Array(this.member2090.length),
            member2094: new Array(this.member2094.length),
            particleEmitter: q(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            member2095: this.aabb.serialize()
        };
        for (let z = 0; z < this.member2088; z++) {
            v.member2090[z] = this.member2090[z].serialize(u, y);
        }
        for (let x = 0; x < this.member2093; x++) {
            v.member2094[x] = this.member2094[x].serialize(u, y);
        }
        return v;
    }
    serializeToPacket(packet) {
        if (this.member1567) {
            throw new Error('1646 ');
        }
        if (this.destroyed) {
            throw new Error('1647 ');
        }
        packet.p1(this.member2090.length);
        for (let y = 0; y < this.member2088; y++) {
            this.member2090[y].serializeToPacket(packet);
        }
        packet.p1(this.member2094.length);
        for (let x = 0; x < this.member2093; x++) {
            this.member2094[x].serializeToPacket(packet);
        }
        if (this.particleEmitter !== undefined) {
            packet.p2(this.particleEmitter.length);
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].serializeToPacket(packet);
            }
        } else {
            packet.p2(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            packet.p1(1);
            this.textureAtlasesInfo.serializeToPacket(packet, false, false);
        } else {
            packet.p1(0);
        }
        this.aabb.serializeToPacket(packet);
    }
    destroy() {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (var u = 0; u < this.member2088; u++) {
            this.member2090[u].destroy(this.rt7Core);
        }
        for (var u = 0; u < this.member2093; u++) {
            this.member2094[u].destroy(this.rt7Core);
        }
        this.particleEmitter = undefined;
        this.destroyed = true;
    }
    getVboMemoryUsage() {
        if (this.member1567) {
            let v = 0;
            for (var u = 0; u < this.member2088; u++) {
                v += this.member2090[u].member1714();
            }
            for (var u = 0; u < this.member2093; u++) {
                v += this.member2094[u].member1714();
            }
            return v;
        } else {
            return 0;
        }
    }
}
var d = function () {
    const v = new Array(this.member2088);
    this.member2089 = this.member2103(this.member2090, v, this.member2088);
    this.member2090 = v;
    for (var u = 0; u < this.member2088; u++) {
        if (this.member2090[u].member1713()) {
            this.member1713 = true;
            break;
        }
    }
    if (!this.member1713) {
        for (var u = 0; u < this.member2093; u++) {
            if (this.member2094[u].member1713()) {
                this.member1713 = true;
                break;
            }
        }
    }
    this.initRenderResource(RenderResourceTracker.member60);
};
var e = function (model, textureAtlasesInfo) {
    this.member2078 = model;
    var ah: any, af, z;
    if (!MaterialManager.hasMaterials() || !BillboardManager.member1900()) {
        this.member2076 = false;
        return;
    }
    const I = {} as Record<string, any>;
    this.member2093 = 0;
    this.member2094 = new Array(0);
    const ae = model.member1709();
    for (let W = 0; W < ae; W++) {
        const C = BillboardManager.member1719(model.member2109(W));
        const material = MaterialManager.getMaterial(C.getMaterialID());
        if (C.member702()) {
            I[model.member2110(W)] = true;
        }
        const B = model.member2111(W);
        var y = model.member2112(W);
        const v = model.member2113(W);
        const F = Billboard({
            member2070: C,
            vertexA: model.member2114(W, 0),
            vertexB: model.member2114(W, 1),
            vertexC: model.member2114(W, 2),
            member1924: model.member1887(model.member2110(W)),
            member2011: B,
            member2072: y,
            member2073: v,
            member2071: model.member2115(W)
        });
        var D = false;
        for (var P = 0; P < this.member2093; P++) {
            D = this.member2094[P].member1717(F, material, B, y, v);
            if (D) {
                break;
            }
        }
        if (!D) {
            this.member2094[this.member2093] = new BillboardBatch(material, undefined, undefined, undefined);
            this.member2094[this.member2093].member1717(F, material, B, y, v);
            this.member2093++;
        }
    }
    const Q = model.member1892();
    if (Q > 0) {
        this.particleEmitter = new Array(Q);
        for (let R = 0; R < Q; R++) {
            const S = model.member2116(R);
            const N = ParticleManager.member2030(S);
            if (N.member702()) {
                I[model.member2117(R)] = true;
            }
            const ad = {
                member2069: model.member2118(R, 0),
                member2011: model.member2119(R, 0)
            };
            const ac = {
                member2069: model.member2118(R, 1),
                member2011: model.member2119(R, 1)
            };
            const X = {
                member2069: model.member2118(R, 2),
                member2011: model.member2119(R, 2)
            };
            this.particleEmitter[R] = ModelParticleSource({
                member2068: S,
                vertexA: ad,
                vertexB: ac,
                vertexC: X
            });
        }
    }
    let x = 0;
    const aj = new Array(0);
    const faceCount = model.getFaceCount();
    const vertexCount = model.getVertexCount();
    for (let O = 0; O < faceCount; O++) {
        if (I[O] === true) {
            continue;
        }
        let H = undefined;
        const faceMaterial = model.getFaceMaterial(O);
        if (faceMaterial !== undefined) {
            H = MaterialManager.getMaterial(faceMaterial);
            if (H !== undefined && H.member1477()) {
                continue;
            }
        }
        const u = model.member1867(O, a);
        var y = model.member1723(O);
        let V = undefined;
        if (model.member1866(O)) {
            V = AlphaMode.BLENDED;
        }
        var D = false;
        for (var P = 0; P < x; P++) {
            D = aj[P].member1912(O, H, u, y, V);
            if (D) {
                break;
            }
        }
        if (!D) {
            if (H !== undefined) {
                aj[x] = new GeometryBatch(H, undefined, V);
            } else {
                aj[x] = new GeometryBatch(undefined, true, V);
            }
            if (!aj[x].member1912(O, H, u, y, V)) {
                throw new Error('1638 ');
            }
            x++;
        }
    }
    if (textureAtlasesInfo !== undefined) {
        this.textureAtlasesInfo = textureAtlasesInfo;
    } else {
        const Z = model.member1885(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(Z);
    }
    this.member2088 = x;
    this.member2090 = new Array(this.member2088);
    this.member2089 = this.member2103(aj, this.member2090, this.member2088, model);
    let A = new Array(faceCount);
    let ab = new Array(vertexCount);
    for (P = 0; P < this.member2088; P++) {
        this.member2090[P].member1915(model, A, ab, this.textureAtlasesInfo);
    }
    for (let ai = 0; ai < vertexCount; ai++) {
        const G = ab[ai];
        if (G !== undefined) {
            G.member1916[0] /= G.count;
            G.member1916[1] /= G.count;
            G.member1916[2] /= G.count;
            vec3.normalize(G.member1916);
        }
    }
    const aa = new Float32Array([9999999999, 9999999999, 9999999999]);
    const Y = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (P = 0; P < this.member2088; P++) {
        this.member2090[P].member1718(model, ab, A, aa, Y);
    }
    for (let E = 0; E < this.member2093; E++) {
        this.member2094[E].member1718(this.textureAtlasesInfo, aa, Y);
    }
    this.aabb = AABB(aa, Y);
    if (this.particleEmitter !== undefined) {
        for (var ah: any = 0; ah < this.particleEmitter.length; ah++) {
            const U = this.particleEmitter[ah];
            this.aabb.addPoint(U.member2064().member2069);
            this.aabb.addPoint(U.member2065().member2069);
            this.aabb.addPoint(U.member2066().member2069);
        }
    }
    this.aabbUpdated = true;
    if (this.rt7Core !== undefined) {
        this.uploadState(true);
    }
    A = undefined;
    ab = undefined;
    this.member2077 = true;
};
var n = function (y, u, z, v, x, A, F, D, B) {
    if (y === HillChange.FLOOR_SKEW) {
        return D + z(F, B);
    } else if (y === HillChange.TREE_SKEW) {
        const H = (D * 65535) / x;
        if (H < u) {
            return D + (z(F, B) * (u - H)) / u;
        } else {
            return D;
        }
    } else if (y === HillChange.CEILING_SKEW) {
        var G = v(F, B);
        if (G === undefined) {
            return D;
        } else {
            return D + G - A;
        }
    } else if (y === HillChange.SKEW_TO_FIT) {
        const C = z(F, B);
        var G = v(F, B);
        if (G === undefined) {
            return D;
        } else {
            const E = G - C - u;
            return (D / A) * E + C;
        }
    }
};
var q = function (x) {
    if (x === undefined) {
        return undefined;
    }
    const v = new Array(x.length);
    for (let u = 0; u < x.length; u++) {
        v[u] = x[u].serialize();
    }
    return v;
};
var i = function (v) {
    const x = new Array(v.length);
    for (let u = 0; u < v.length; u++) {
        x[u] = ModelParticleSource(v[u].serialize());
    }
    return x;
};
