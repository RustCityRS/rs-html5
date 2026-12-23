// 858 f.ebd, g.eog, bootstrap.zr (module 188)
import type { RT7Core } from '../RT7Core';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { AssetTransferBuffer } from '../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Packet } from '../../../bytepacking/Packet';
import type { Model } from '../../runetek5/model/Model';
import type { ModelRaw } from './ModelRaw';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { ParticleSystem } from '../particles/ParticleSystem';
import { mat4 } from '../../../glMatrix/mat4';
import { EffectList } from '../effects/EffectList';
import { RenderResource } from '../RenderResource';
import { TextureAtlasesInfo, type SerializedTextureAtlases } from '../materials/textures/TextureAtlasesInfo';
import { AABB } from '../../../math/primitives/AABB';
import { GeometryBatch, type SerializedGeometryBatch } from './GeometryBatch';
import { BillboardBatch, type SerializedBillboardBatch } from './BillboardBatch';
import { ModelParticleSource, type SerializedParticleSource } from './particles/ModelParticleSource';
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

type RawModel = ModelRaw;
type ParticleSource = ModelParticleSource;
export interface SerializedModel {
    member2090: SerializedGeometryBatch[];
    member2094: SerializedBillboardBatch[];
    particleEmitter: SerializedParticleSource[] | undefined;
    textureAtlasesInfo: SerializedTextureAtlases | undefined;
    member2095: { minPoint: Float32Array; maxPoint: Float32Array };
}

export type MeshSource = Model | RawModel;
export type HeightSampler = (x: number, z: number) => number;
export type HillTransform = typeof n;
export interface BatchRange {
    member1704: number;
    member1579: number;
    member1705: number;
}

const k = new Float32Array(3);
const t = new Float32Array(3);
const r = new Float32Array(3);

const b = mat4.create();
const h = mat4.create();
const a = new Array<number>(3);

export class ModelRT7 extends RenderResource {
    rt7Core: typeof RT7Core | undefined;
    member2076: boolean = true;
    member2077: boolean = false;
    member2078: MeshSource | null = null;

    readonly member2079: number | undefined;

    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    member2080: typeof ShaderType.MODEL_GEOMETRY | undefined;

    readonly member2081: EffectList;

    member2082: typeof ShaderType.MODEL_BILLBOARD | undefined;
    member2083: EffectList;
    member2084: boolean = false;
    aabbUpdated: boolean = false;
    aabb: AABB | null = null;
    member1713: boolean = false;
    animationBlender: AnimationBlender | undefined;

    readonly billboard: Billboard | null = null;
    readonly member1564: null | undefined = null;

    member1567: boolean = false;

    particleEmitter: ParticleSource[] | undefined;
    member2088: number = 0;
    member2089: number | undefined;
    member2090: GeometryBatch[] | undefined;
    member2091: number = 0;
    member2092: number = 0;
    member2093: number = 0;
    member2094: BillboardBatch[] | undefined;

    constructor(
        model: MeshSource | undefined,
        rawModel: MeshSource | undefined,
        rt7Core: typeof RT7Core | undefined,
        atlases?: TextureAtlasesInfo,
        source?: ModelRT7,
        sources?: ModelRT7[],
        serialized?: SerializedModel,
        groupId?: number,
        packet?: Packet | AssetTransferBuffer,
        resetTextureSlots?: boolean
    ) {
        super();
        this.rt7Core = rt7Core;
        this.member2079 = groupId;
        this.member2081 = new EffectList();
        this.member2083 = new EffectList();
        this.destroyed = false;
        this.init(model, rawModel, rt7Core, atlases, source, sources, serialized, packet, resetTextureSlots);
    }

    init(
        model: MeshSource | undefined,
        rawModel: MeshSource | undefined,
        rt7Core: typeof RT7Core | undefined,
        atlases: TextureAtlasesInfo,
        source: ModelRT7,
        sources: ModelRT7[],
        serialized: SerializedModel,
        packet: Packet | AssetTransferBuffer,
        resetTextureSlots: boolean
    ) {
        if (rt7Core !== undefined && (model !== undefined || rawModel !== undefined)) {
            if (model !== undefined) {
                e.call(this, model);
            } else if (rawModel !== undefined) {
                e.call(this, rawModel);
            }
            d.call(this);
        } else if ((model !== undefined || rawModel !== undefined) && atlases !== undefined) {
            if (model !== undefined) {
                e.call(this, model, atlases);
            } else if (rawModel !== undefined) {
                e.call(this, rawModel, atlases);
            }
            d.call(this);
        } else if (serialized !== undefined) {
            this.textureAtlasesInfo = new TextureAtlasesInfo(serialized.textureAtlasesInfo);
            this.aabb = AABB.acquire({
                member680: serialized.member2095
            });
            this.aabbUpdated = true;
            this.member2088 = serialized.member2090.length;
            this.member2090 = new Array(this.member2088);
            for (let aa = 0; aa < this.member2088; aa++) {
                this.member2090[aa] = new GeometryBatch(undefined, undefined, undefined, undefined, serialized.member2090[aa]);
            }
            this.member2093 = serialized.member2094.length;
            this.member2094 = new Array(this.member2093);
            for (let aa = 0; aa < this.member2093; aa++) {
                this.member2094[aa] = new BillboardBatch(undefined, undefined, serialized.member2094[aa], undefined);
            }
            this.particleEmitter = hydrateParticleSources(serialized.particleEmitter);
            d.call(this);
        } else if (packet !== undefined) {
            this.member2088 = packet.g1();
            this.member2090 = new Array(this.member2088);
            for (let X = 0; X < this.member2088; X++) {
                this.member2090[X] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, packet);
            }
            this.member2093 = packet.g1();
            this.member2094 = new Array(this.member2093);
            for (let F = 0; F < this.member2093; F++) {
                this.member2094[F] = new BillboardBatch(undefined, undefined, undefined, undefined, packet);
            }
            const M = packet.g2();
            if (M > 0) {
                this.particleEmitter = new Array(M);
                for (let aa = 0; aa < M; aa++) {
                    this.particleEmitter[aa] = new ModelParticleSource({
                        serialisedPacket: packet
                    });
                }
            }
            const J = packet.g1() === 1;
            if (J) {
                this.textureAtlasesInfo = new TextureAtlasesInfo({
                    serialisedPacket: packet,
                    member1525: resetTextureSlots
                });
                if (resetTextureSlots) {
                    for (let aa = 0; aa < this.member2088; aa++) {
                        this.member2090[aa].member1726(this.textureAtlasesInfo);
                    }
                    for (let aa = 0; aa < this.member2093; aa++) {
                        this.member2094[aa].member1726(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.resetTextureSlotIDs();
                }
            }
            this.aabb = AABB.acquire({
                serialisedPacket: packet
            });
            d.call(this);
        } else if (source !== undefined) {
            if (source.member2096()) {
                throw new Error('1636 ');
            }
            this.textureAtlasesInfo = new TextureAtlasesInfo(source.getTextureAtlasesInfo().serialize());
            this.aabb = AABB.acquire(source.getAABB());
            this.aabbUpdated = true;
            const U = source.member2099();
            this.member2088 = U.length;
            this.member2090 = new Array(this.member2088);
            for (let aa = 0; aa < this.member2088; aa++) {
                this.member2090[aa] = new GeometryBatch(undefined, undefined, undefined, undefined, U[aa].serialize(true, undefined));
            }
            const P = source.member2100();
            this.member2093 = P.length;
            this.member2094 = new Array(this.member2093);
            for (let aa = 0; aa < this.member2093; aa++) {
                this.member2094[aa] = new BillboardBatch(undefined, undefined, P[aa].serialize(true, undefined), undefined);
            }
            const Z = source.getParticleEmitter();
            if (Z !== undefined) {
                this.particleEmitter = i(Z);
            }
            d.call(this);
        } else {
            this.member2090 = [];
            this.member2094 = [];
            this.aabb = AABB.acquire(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
            this.aabbUpdated = true;
            this.textureAtlasesInfo = new TextureAtlasesInfo({
                empty: true
            });
            let z = 0;
            for (let aa = 0; aa < sources.length; aa++) {
                const R = sources[aa];
                this.aabb.addBox(R.getAABB());
                this.textureAtlasesInfo.member1532(R.getTextureAtlasesInfo());
                const Q = R.getParticleEmitter();
                z += Q === undefined ? 0 : Q.length;
                const W = R.member2099();
                for (let V = 0; V < W.length; V++) {
                    const I = W[V];
                    let H = false;
                    for (let X = 0; X < this.member2090.length; X++) {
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
                    let H = false;
                    for (let F = 0; F < this.member2094.length; F++) {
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
            for (let X = 0; X < this.member2090.length; X++) {
                this.member2090[X].member1716();
            }
            for (let F = 0; F < this.member2094.length; F++) {
                this.member2094[F].member1716();
            }
            if (z > 0) {
                this.particleEmitter = new Array(z);
                let B = 0;
                for (let aa = 0; aa < sources.length; aa++) {
                    const R = sources[aa];
                    const Q = R.getParticleEmitter();
                    if (Q === undefined) {
                        continue;
                    }
                    for (let T = 0; T < Q.length; T++) {
                        const A = Q[T].serialize();
                        A.member1704 = R.member2102();
                        this.particleEmitter[B++] = new ModelParticleSource(A);
                    }
                }
            }
            this.textureAtlasesInfo.useTextures();
            d.call(this);
        }
    }

    member2104(rt7Core: typeof RT7Core) {
        this.rt7Core = rt7Core;
    }

    member2102() {
        return this.member2079;
    }

    getTextureAtlasesInfo() {
        return this.textureAtlasesInfo;
    }

    getAABB() {
        return this.aabb;
    }

    member2096() {
        return this.member1567;
    }

    getDestroyed() {
        return this.destroyed;
    }

    getParticleEmitter() {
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

    member2103(batches: GeometryBatch[], ordered: GeometryBatch[], count: number, model?: MeshSource) {
        let A = 0,
            y = 0;
        for (let u = 0; u < count; u++) {
            const v = batches[u];
            const alphaMode = v.getAlphaMode();
            if (alphaMode !== AlphaMode.BLENDED) {
                ordered[A++] = v;
            } else {
                ordered[count - 1 - y++] = v;
                if (model !== undefined) {
                    v.sortFacesByPriority(model);
                }
            }
        }
        return A;
    }

    transform(matrix: ArrayLike<number>) {
        if (this.member1567) {
            throw new Error('1639 ');
        }
        for (let y = 0; y < this.member2088; y++) {
            this.member2090[y].transform(matrix);
        }
        for (let x = 0; x < this.member2093; x++) {
            this.member2094[x].transform(matrix);
        }
        if (this.particleEmitter !== undefined) {
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].transform(matrix);
            }
        }
        this.aabb.transform(matrix);
    }

    translate(offset: ArrayLike<number>) {
        if (this.member1567) {
            throw new Error('1640 ');
        }
        for (let y = 0; y < this.member2088; y++) {
            this.member2090[y].translate(offset);
        }
        for (let x = 0; x < this.member2093; x++) {
            this.member2094[x].translate(offset);
        }
        if (this.particleEmitter !== undefined) {
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].translate(offset);
            }
        }
        this.aabb.translate(offset);
    }

    rotate(rotation: ArrayLike<number>, rotateNormals?: boolean) {
        if (this.member1567) {
            throw new Error('1641 ');
        }
        for (let z = 0; z < this.member2088; z++) {
            this.member2090[z].rotate(rotation, rotateNormals);
        }
        for (let y = 0; y < this.member2093; y++) {
            this.member2094[y].rotate(rotation);
        }
        if (this.particleEmitter !== undefined) {
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].rotate(rotation);
            }
        }
        quat4.toMat4(rotation, b);
        this.aabb.transform(b);
    }

    zoneAngle(quarterTurns: number, rotateNormals?: boolean) {
        if (this.member1567) {
            throw new Error('1642 ');
        }
        for (let z = 0; z < this.member2088; z++) {
            this.member2090[z].zoneAngle(quarterTurns, rotateNormals);
        }
        for (let x = 0; x < this.member2093; x++) {
            this.member2094[x].zoneAngle(quarterTurns);
        }
        if (this.particleEmitter !== undefined) {
            for (let u = 0; u < this.particleEmitter.length; u++) {
                this.particleEmitter[u].zoneAngle(quarterTurns);
            }
        }
        mat4.identity(b);
        mat4.rotateY(b, (Math.PI * 2 * quarterTurns) / 4);
        this.aabb.transform(b);
    }

    member1725(mode: number, value: number, floorHeight: HeightSampler, ceilingHeight?: HeightSampler) {
        if (this.member1567) {
            throw new Error('1643 ');
        }
        const x = this.aabb.getMaxPoint()[1];
        const height = this.aabb.getHeight();
        for (let z = 0; z < this.member2088; z++) {
            this.member2090[z].member1725(mode, value, floorHeight, ceilingHeight, x, height, n);
        }
        for (let F = 0; F < this.member2093; F++) {
            this.member2094[F].member1725(mode, value, floorHeight, ceilingHeight, x, height, n);
        }
        if (this.particleEmitter !== undefined) {
            for (let C = 0; C < this.particleEmitter.length; C++) {
                const G = this.particleEmitter[C].getVertexA().position;
                G[1] = n(mode, value, floorHeight, ceilingHeight, x, height, G[0], G[1], G[2]);
                const E = this.particleEmitter[C].getVertexB().position;
                E[1] = n(mode, value, floorHeight, ceilingHeight, x, height, E[0], E[1], E[2]);
                const D = this.particleEmitter[C].getVertexC().position;
                D[1] = n(mode, value, floorHeight, ceilingHeight, x, height, D[0], D[1], D[2]);
            }
        }
    }

    member2120(width: number, length: number, maxPitch: number, maxRoll: number, sampleHeight: HeightSampler) {
        let x = undefined;
        const u = Math.PI * 2;
        const B = sampleHeight(width, 0);
        const F = sampleHeight(0, 0);
        const H = sampleHeight(width, length);
        const v = sampleHeight(0, length);
        const G = B > F ? B : F;
        const M = H > v ? H : v;
        const E = F > v ? F : v;
        const O = B > H ? B : H;
        if (length !== 0) {
            let D = Math.atan2(G - M, length) % u;
            if (D !== 0) {
                if (maxPitch !== 0) {
                    if (D > Math.PI) {
                        const N = u - maxPitch;
                        if (D < N) {
                            D = N;
                        }
                    } else if (D > maxPitch) {
                        D = maxPitch;
                    }
                }
                x = mat4.identity();
                mat4.rotateX(x, D);
            }
        }
        if (width !== 0) {
            let z = Math.atan2(O - E, width) % u;
            if (z !== 0) {
                if (maxRoll !== 0) {
                    if (z > Math.PI) {
                        const L = u - maxRoll;
                        if (z < L) {
                            z = L;
                        }
                    } else if (z > maxRoll) {
                        z = maxRoll;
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

    uploadState(force?: boolean) {
        if (this.member1567 && !force) {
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

    member2124(blender: AnimationBlender) {
        this.animationBlender = blender;
        if (this.animationBlender === null || !this.member1713) {
            this.animationBlender = undefined;
        }
    }

    member2125(viewTransforms: ViewTransforms, modelMatrix: Float32Array) {
        this.member2084 = false;
        const effectState = EffectManager.getEffectState();
        if (effectState.isEffectEnabled(EffectId.member500)) {
            const effect = effectState.getEffect(EffectId.member500);
            if (effect.member880(modelMatrix, this.aabb.member1801(), viewTransforms.viewMatrix)) {
                this.member2084 = true;
            }
        }
    }

    member2126(alphaMode: number, tint: Float32Array) {
        this.member2091 = 0;
        this.member2092 = this.member2088;
        if (alphaMode !== undefined) {
            if ((tint !== undefined && tint[3] < 0) || (this.animationBlender !== undefined && this.animationBlender.isModifiesAlpha())) {
                if (alphaMode !== AlphaMode.BLENDED) {
                    return false;
                }
            } else if (alphaMode === AlphaMode.BLENDED) {
                this.member2091 = this.member2089;
            } else {
                this.member2092 = this.member2089;
            }
        }
        return true;
    }

    member1619(includeBillboards: boolean) {
        const effectState = EffectManager.getEffectState();
        this.member2080 = ShaderType.MODEL_GEOMETRY;
        this.member2081.enable(EffectType.member110);
        if (this.rt7Core.isDepthTextureSupported()) {
            this.member2081.enable(EffectType.member111);
        }
        if (this.animationBlender !== undefined) {
            this.member2081.enable(EffectType.member104);
        }
        const effect = effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (effect.member967() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.member2081.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2081.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (includeBillboards) {
            this.member2082 = ShaderType.MODEL_BILLBOARD;
            this.member2083 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2083.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.member2084) {
                this.member2083.enable(EffectType.DISTANCE_FOG);
            }
            if (this.animationBlender !== undefined) {
                this.member2083.enable(EffectType.member105);
            }
        }
    }

    member1620(includeBillboards: boolean, x: boolean, u: boolean) {
        this.member1621(includeBillboards, x, u);
        this.member2081.enable(EffectType.member96);
        this.member2083.enable(EffectType.member96);
    }

    member1622(includeBillboards: boolean) {
        const effectState = EffectManager.getEffectState();
        this.member2080 = ShaderType.MODEL_GEOMETRY;
        this.member2081.enable(EffectType.member109);
        this.member2081.enable(EffectType.member110);
        if (this.rt7Core.isDepthTextureSupported()) {
            this.member2081.enable(EffectType.member111);
        }
        if (this.animationBlender !== undefined) {
            this.member2081.enable(EffectType.member104);
        }
        effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (this.textureAtlasesInfo !== undefined) {
            this.member2081.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2081.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (includeBillboards) {
            this.member2082 = ShaderType.MODEL_BILLBOARD;
            this.member2083 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2083.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.member2084) {
                this.member2083.enable(EffectType.DISTANCE_FOG);
            }
            if (this.animationBlender !== undefined) {
                this.member2083.enable(EffectType.member105);
            }
        }
    }

    member1623(includeBillboards: boolean, y: boolean, u: boolean) {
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
            if (this.animationBlender !== undefined) {
                this.member2081.enable(EffectType.member104);
            }
            if (u && effectState.isEffectEnabled(EffectId.member102)) {
                this.member2081.enable(EffectType.member102);
            }
        }
        if (includeBillboards) {
            this.member2082 = ShaderType.MODEL_BILLBOARD;
            this.member2083 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2083.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.animationBlender !== undefined) {
                this.member2083.enable(EffectType.member105);
            }
        }
        this.member2081.enable(EffectType.member117);
        this.member2083.enable(EffectType.member117);
    }

    member1621(includeBillboards: boolean, z: boolean, u: boolean) {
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
            if (this.animationBlender !== undefined) {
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
        if (includeBillboards) {
            this.member2082 = ShaderType.MODEL_BILLBOARD;
            this.member2083 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.member2083.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.member2084) {
                this.member2083.enable(EffectType.DISTANCE_FOG);
            }
            if (this.animationBlender !== undefined) {
                this.member2083.enable(EffectType.member105);
            }
        }
    }

    member1630(
        time: number,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        blender: AnimationBlender,
        u: boolean,
        alphaMode: number,
        tint?: Float32Array,
        F?: boolean,
        visibility?: Readonly<Record<number, number>>
    ) {
        this.member2123();
        if (ReflectionManager.member1195()) {
            return;
        }
        this.member2124(blender);
        this.member2125(viewTransforms, modelMatrix);
        if (!this.member2126(alphaMode, tint)) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        const N = effectState.isActive(EffectId.member505);
        const A = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        const B = effectState.isActive(EffectId.member96);
        const H = effectState.isActive(EffectId.member416);
        const y = effectState.isActive(EffectId.member117);
        const x = !u && !A && !N && !B && this.member2093 > 0 && (alphaMode === undefined || alphaMode === AlphaMode.BLENDED);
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
        for (let M = this.member2091; M < this.member2092; M++) {
            v =
                Number(v) &
                Number(
                    this.member2090[M].member1630(
                        this.rt7Core,
                        effectState,
                        this.member2080,
                        this.member2081,
                        viewTransforms,
                        modelMatrix,
                        normalMatrix,
                        this.textureAtlasesInfo,
                        tint,
                        time,
                        this.animationBlender,
                        visibility
                    )
                );
        }
        if (x) {
            this.rt7Core.setBlendState(true);
            this.rt7Core.disableDepthMask();
            for (let M = 0; M < this.member2093; M++) {
                v =
                    Number(v) &
                    Number(
                        this.member2094[M].member1630(
                            this.rt7Core,
                            effectState,
                            this.member2082,
                            this.member2083,
                            viewTransforms,
                            modelMatrix,
                            this.textureAtlasesInfo,
                            tint,
                            this.animationBlender,
                            visibility
                        )
                    );
            }
            this.rt7Core.enableDepthMask();
        }
        this.rt7Core.member2127();
        this.rt7Core.member587();
        return v;
    }

    gatherDrawCommands(
        queue: DrawableQueueManager,
        time: number,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        blender: AnimationBlender,
        u: boolean,
        alphaMode: number,
        tint?: Float32Array,
        F?: boolean,
        visibility?: Readonly<Record<number, number>>
    ) {
        this.member2123();
        if (ReflectionManager.member1195()) {
            return;
        }
        this.member2124(blender);
        this.member2125(viewTransforms, modelMatrix);
        if (!this.member2126(alphaMode, tint)) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        const M = effectState.isActive(EffectId.member505);
        const A = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        const B = effectState.isActive(EffectId.member96);
        const H = effectState.isActive(EffectId.member416);
        const x = effectState.isActive(EffectId.member117);
        let v = !u && !A && !M && !B && this.member2093 > 0 && (alphaMode === undefined || alphaMode === AlphaMode.BLENDED);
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
        if (queue.isDrawGathering(queue.drawRenderPassType)) {
            this.member1628(queue, v, queue.drawRenderPassType, viewTransforms, modelMatrix, normalMatrix, tint, time, visibility);
        }
        if (queue.drawRenderPassType !== RenderPassType.member117 && queue.isDrawGathering(RenderPassType.member117)) {
            this.member2081.reset();
            this.member2083.reset();
            this.member1623(v, u, F);
            this.member1628(queue, v, RenderPassType.member117, viewTransforms, modelMatrix, normalMatrix, tint, time, visibility);
        }
        if (queue.drawRenderPassType !== RenderPassType.member416 && queue.isDrawGathering(RenderPassType.member416)) {
            this.member2081.reset();
            this.member2083.reset();
            this.member1622(v);
            this.member1628(queue, v, RenderPassType.member416, viewTransforms, modelMatrix, normalMatrix, tint, time, visibility);
        }
        if (queue.drawRenderPassType !== RenderPassType.member96 && queue.isDrawGathering(RenderPassType.member96)) {
            v = false;
            this.member2081.reset();
            this.member2083.reset();
            this.member1620(v, u, F);
            this.member1628(queue, v, RenderPassType.member96, viewTransforms, modelMatrix, normalMatrix, tint, time, visibility);
        }
        this.rt7Core.member2127();
    }

    member1628(
        queue: DrawableQueueManager,
        includeBillboards: boolean,
        renderPassType: number,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        tint: Float32Array,
        time: number,
        visibility: Readonly<Record<number, number>>
    ) {
        const effectState = EffectManager.getEffectState();
        const G = EffectListPool.allocate();
        G.reset();
        this.member2081.copyState(G);
        for (let E = this.member2091; E < this.member2092; E++) {
            const A = this.member2090[E].gatherDrawCommands(
                queue,
                this.rt7Core,
                effectState,
                this.member2080,
                G,
                viewTransforms,
                modelMatrix,
                normalMatrix,
                this.textureAtlasesInfo,
                tint,
                time,
                this.animationBlender,
                visibility
            );
            queue.append2(renderPassType, A);
        }
        if (includeBillboards) {
            const D = EffectListPool.allocate();
            D.reset();
            this.member2083.copyState(D);
            for (let E = 0; E < this.member2093; E++) {
                const A = this.member2094[E].gatherDrawCommands(
                    queue,
                    true,
                    false,
                    this.rt7Core,
                    effectState,
                    this.member2082,
                    D,
                    viewTransforms,
                    modelMatrix,
                    this.textureAtlasesInfo,
                    tint,
                    this.animationBlender,
                    visibility
                );
                queue.append2(renderPassType, A);
            }
        }
    }

    member2128(
        particleSystem: ParticleSystem,
        modelMatrix: Float32Array,
        blender: AnimationBlender | undefined,
        visibility?: Readonly<Record<number, number>>,
        u?: boolean
    ) {
        if (this.particleEmitter === undefined) {
            return;
        }
        if (blender === null || !this.member1713) {
            blender = undefined;
        }
        for (let C = 0; C < this.particleEmitter.length; C++) {
            const I = this.particleEmitter[C];
            const y = visibility === undefined || visibility[I.getGroupId()] === 0;
            if (!y) {
                continue;
            }
            const F = I.getVertexA(),
                E = I.getVertexB(),
                D = I.getVertexC();
            vec3.set(F.position, k);
            vec3.set(E.position, t);
            vec3.set(D.position, r);
            if (blender !== undefined) {
                let B: Float32Array;
                if (F.member2011 !== undefined) {
                    B = blender.member1733(null, F.member2011, h);
                    mat4.member341(B, k);
                }
                if (E.member2011 !== undefined) {
                    let H: Float32Array;
                    if (E.member2011 === F.member2011) {
                        H = B;
                    } else {
                        H = blender.member1733(null, E.member2011, h);
                    }
                    mat4.member341(H, t);
                }
                if (D.member2011 !== undefined) {
                    let z: Float32Array;
                    if (D.member2011 === F.member2011) {
                        z = B;
                    } else {
                        z = blender.member1733(null, D.member2011, h);
                    }
                    mat4.member341(z, r);
                }
            }
            mat4.multiplyVec3(modelMatrix, k);
            mat4.multiplyVec3(modelMatrix, t);
            mat4.multiplyVec3(modelMatrix, r);
            particleSystem.member2129(this.particleEmitter[C], k, t, r, u);
        }
    }

    member2130() {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.texturesReady();
    }

    serialize(copyBuffers?: boolean, transfers?: ArrayBuffer[]): SerializedModel {
        if (this.member1567) {
            throw new Error('1644 ');
        }
        if (this.destroyed) {
            throw new Error('1645 ');
        }
        const v = {
            member2090: new Array<SerializedGeometryBatch>(this.member2090.length),
            member2094: new Array<SerializedBillboardBatch>(this.member2094.length),
            particleEmitter: q(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            member2095: this.aabb.serialize()
        };
        for (let z = 0; z < this.member2088; z++) {
            v.member2090[z] = this.member2090[z].serialize(copyBuffers, transfers);
        }
        for (let x = 0; x < this.member2093; x++) {
            v.member2094[x] = this.member2094[x].serialize(copyBuffers, transfers);
        }
        return v;
    }

    serializeToPacket(packet: Packet | AssetTransferBuffer) {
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
        for (let u = 0; u < this.member2088; u++) {
            this.member2090[u].destroy(this.rt7Core);
        }
        for (let u = 0; u < this.member2093; u++) {
            this.member2094[u].destroy(this.rt7Core);
        }
        this.particleEmitter = undefined;
        this.destroyed = true;
    }

    getVboMemoryUsage() {
        if (this.member1567) {
            let v = 0;
            for (let u = 0; u < this.member2088; u++) {
                v += this.member2090[u].member1714();
            }
            for (let u = 0; u < this.member2093; u++) {
                v += this.member2094[u].member1714();
            }
            return v;
        } else {
            return 0;
        }
    }
}
function d(this: ModelRT7) {
    const v = new Array<GeometryBatch>(this.member2088);
    this.member2089 = this.member2103(this.member2090, v, this.member2088);
    this.member2090 = v;
    for (let u = 0; u < this.member2088; u++) {
        if (this.member2090[u].member1713()) {
            this.member1713 = true;
            break;
        }
    }
    if (!this.member1713) {
        for (let u = 0; u < this.member2093; u++) {
            if (this.member2094[u].member1713()) {
                this.member1713 = true;
                break;
            }
        }
    }
    this.initRenderResource(RenderResourceTracker.member60);
}
function e(this: ModelRT7, model: MeshSource, textureAtlasesInfo?: TextureAtlasesInfo) {
    this.member2078 = model;
    if (!MaterialManager.hasMaterials() || !BillboardManager.member1900()) {
        this.member2076 = false;
        return;
    }
    const I: Record<number, boolean> = {};
    this.member2093 = 0;
    this.member2094 = [];
    // ModelRaw reports zero billboards and emitters. Only Model supplies their indexed accessors.
    const detailed = model as Model;
    const ae = model.member1709();
    for (let W = 0; W < ae; W++) {
        const C = BillboardManager.member1719(detailed.member2109(W));
        const material = MaterialManager.getMaterial(C.getMaterialID());
        if (C.hidesFace()) {
            I[detailed.member2110(W)] = true;
        }
        const B = detailed.member2111(W);
        const y = detailed.member2112(W);
        const v = detailed.member2113(W);
        const F = new Billboard({
            member2070: C,
            vertexA: detailed.member2114(W, 0),
            vertexB: detailed.member2114(W, 1),
            vertexC: detailed.member2114(W, 2),
            member1924: detailed.getFaceColour(detailed.member2110(W), undefined),
            member2011: B,
            member2072: y,
            member2073: v,
            member2071: detailed.member2115(W)
        });
        let D = false;
        for (let P = 0; P < this.member2093; P++) {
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
    const Q = model.getParticleEmitterCount();
    if (Q > 0) {
        this.particleEmitter = new Array(Q);
        for (let R = 0; R < Q; R++) {
            const S = detailed.member2116(R);
            const N = ParticleManager.member2030(S);
            if (N.hidesFace()) {
                I[detailed.member2117(R)] = true;
            }
            const ad = {
                position: detailed.member2118(R, 0),
                member2011: detailed.member2119(R, 0)
            };
            const ac = {
                position: detailed.member2118(R, 1),
                member2011: detailed.member2119(R, 1)
            };
            const X = {
                position: detailed.member2118(R, 2),
                member2011: detailed.member2119(R, 2)
            };
            this.particleEmitter[R] = new ModelParticleSource({
                member2068: S,
                vertexA: ad,
                vertexB: ac,
                vertexC: X
            });
        }
    }
    let x = 0;
    const aj: GeometryBatch[] = [];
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
        const y = model.member1723(O);
        let V = undefined;
        if (model.member1866(O)) {
            V = AlphaMode.BLENDED;
        }
        let D = false;
        for (let P = 0; P < x; P++) {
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
    let A = new Array<Float32Array>(faceCount);
    let ab = new Array<{ member1916: Float32Array; count: number }>(vertexCount);
    for (let P = 0; P < this.member2088; P++) {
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
    for (let P = 0; P < this.member2088; P++) {
        this.member2090[P].member1718(model, ab, A, aa, Y);
    }
    for (let E = 0; E < this.member2093; E++) {
        this.member2094[E].member1718(this.textureAtlasesInfo, aa, Y);
    }
    this.aabb = AABB.acquire(aa, Y);
    if (this.particleEmitter !== undefined) {
        for (let ah = 0; ah < this.particleEmitter.length; ah++) {
            const U = this.particleEmitter[ah];
            this.aabb.addPoint(U.getVertexA().position);
            this.aabb.addPoint(U.getVertexB().position);
            this.aabb.addPoint(U.getVertexC().position);
        }
    }
    this.aabbUpdated = true;
    if (this.rt7Core !== undefined) {
        this.uploadState(true);
    }
    A = undefined;
    ab = undefined;
    this.member2077 = true;
}
function n(y: number, u: number, z: HeightSampler, v: HeightSampler, x: number, A: number, F: number, D: number, B: number) {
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
        const G = v(F, B);
        if (G === undefined) {
            return D;
        } else {
            return D + G - A;
        }
    } else if (y === HillChange.SKEW_TO_FIT) {
        const C = z(F, B);
        const G = v(F, B);
        if (G === undefined) {
            return D;
        } else {
            const E = G - C - u;
            return (D / A) * E + C;
        }
    }
}
function q(x: ParticleSource[]) {
    if (x === undefined) {
        return undefined;
    }
    const v = new Array<SerializedParticleSource>(x.length);
    for (let u = 0; u < x.length; u++) {
        v[u] = x[u].serialize();
    }
    return v;
}
function i(v: ParticleSource[]) {
    const x = new Array<ParticleSource>(v.length);
    for (let u = 0; u < v.length; u++) {
        x[u] = new ModelParticleSource(v[u].serialize());
    }
    return x;
}

function hydrateParticleSources(sources: SerializedParticleSource[] | undefined): ParticleSource[] | undefined {
    if (sources === undefined) {
        return undefined;
    }
    // Preserve the transferred array while replacing its records with live emitters.
    const hydrated: (SerializedParticleSource | ParticleSource)[] = sources;
    for (let index = 0; index < sources.length; index++) {
        hydrated[index] = new ModelParticleSource(sources[index]);
    }
    return hydrated as ParticleSource[];
}
