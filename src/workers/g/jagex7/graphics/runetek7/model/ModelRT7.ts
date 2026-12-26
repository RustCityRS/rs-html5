import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { ModelRaw } from './ModelRaw';
import type { AssetTransferBuffer } from '../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Material } from '../materials/Material';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';
import { RenderResource } from '../RenderResource';
import { RenderResourceTracker } from '../RenderResourceTracker';
import { AlphaMode } from '../constants/AlphaMode';
import { RenderPassType } from '../constants/RenderPassType';
import { EffectId } from '../effects/EffectId';
import { EffectList } from '../effects/EffectList';
import { EffectListPool } from '../effects/EffectListPool';
import { EffectManager } from '../effects/EffectManager';
import { EffectType } from '../effects/EffectType';
import { ShadowQuality } from '../effects/shadows/ShadowQuality';
import { MaterialManager } from '../materials/MaterialManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { ParticleManager } from '../particles/ParticleManager';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { BillboardBatch } from './BillboardBatch';
import { GeometryBatch } from './GeometryBatch';
import { HillChange } from './HillChange';
import { Billboard } from './billboards/Billboard';
import { BillboardManager } from './billboards/BillboardManager';
import { ModelParticleSource } from './particles/ModelParticleSource';

// 854 obf: g.eog
export type ModelRT7 = ModelRT7Impl;

// 854 obf: g.eog.c
let method_7191: (this: ModelRT7) => void;
// 854 obf: g.eog.e
let method_7192: (
    this: ModelRT7,
    arg0: {
        // 854 obf: g._gmv
        method_6780: () => number;

        // 854 obf: g._pkb
        method_6865: (arg0: number) => number;

        // 854 obf: g._pkd
        method_6866: (arg0: number) => number;

        // 854 obf: g._pki
        method_6867: (arg0: number) => number | undefined;

        // 854 obf: g._pkk
        method_6868: (arg0: number) => number | undefined;

        // 854 obf: g._pkl
        method_6869: (arg0: number) => number | undefined;

        // 854 obf: g._pkf
        method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: g._gmo
        method_6798: (arg0: number) => number;

        // 854 obf: g._pkg
        method_6871: (arg0: number) => number | undefined;

        // 854 obf: g._dmh
        method_6872: () => number;

        // 854 obf: g._pjo
        method_6873: (arg0: number) => number;

        // 854 obf: g._pjr
        method_6874: (arg0: number) => number;

        // 854 obf: g._pjt
        method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: g._pju
        method_6876: (arg0: number, arg1: number) => number | undefined;

        // 854 obf: g._glw
        getFaceCount: () => number;

        // 854 obf: g._glj
        getVertexCount: () => number;

        // 854 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 854 obf: g._glu
        method_6877: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: g._bib
        method_6788: (arg0: number) => number | undefined;

        // 854 obf: g._gls
        method_6878: (arg0: number) => boolean;

        // 854 obf: g._gmk
        method_6879: (arg0: {
            method_6784: () => boolean;
            method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 854 obf: g.eog.m
let method_7193: (
    arg0: number,
    arg1: number,
    arg2: (arg0: number, arg1: number) => number,
    arg3: (arg0: number, arg1: number) => number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number
) => number | undefined;
// 854 obf: g.eog.o
let method_7194: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 854 obf: g.eog.i
let method_7195: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// 854 obf: g.eog.l
const field_9649 = 1;
// 854 obf: g.eog.n
const field_9650 = 2;
// 854 obf: g.eog.g
const field_9651 = 3;
// 854 obf: g.eog.k
const field_9652 = new Float32Array(3);
// 854 obf: g.eog.r
const field_9653 = new Float32Array(3);
// 854 obf: g.eog.p
const field_9654 = new Float32Array(3);
// 854 obf: g.eog.j
const field_9655 = new Float32Array(4);
// 854 obf: g.eog.q
const field_9656 = new Float32Array(4);
// 854 obf: g.eog.b
const field_9657 = mat4_.create();
// 854 obf: g.eog.h
const field_9658 = mat4_.create();
// 854 obf: g.eog.a
const field_9659 = new Array<unknown>(3);
// 854 obf: g.eog
class ModelRT7Impl {
    // 854 obf: g.eog._bi
    field_8704: {
        isDepthTextureSupported: () => unknown;
        method_6908: () => unknown;
        setBlendState: (arg0: boolean) => void;
        disableDepthMask: () => void;
        enableDepthMask: () => void;
        method_6909: () => void;
        method_6559: () => void;
    };
    // 854 obf: g.eog._lku
    field_9046: boolean;
    // 854 obf: g.eog._lkv
    field_9047: boolean;
    // 854 obf: g.eog._lkx
    field_9048: {
        // 854 obf: g._gmv
        method_6780: () => number;

        // 854 obf: g._pkb
        method_6865: (arg0: number) => number;

        // 854 obf: g._pkd
        method_6866: (arg0: number) => number;

        // 854 obf: g._pki
        method_6867: (arg0: number) => number | undefined;

        // 854 obf: g._pkk
        method_6868: (arg0: number) => number | undefined;

        // 854 obf: g._pkl
        method_6869: (arg0: number) => number | undefined;

        // 854 obf: g._pkf
        method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: g._gmo
        method_6798: (arg0: number) => number;

        // 854 obf: g._pkg
        method_6871: (arg0: number) => number | undefined;

        // 854 obf: g._dmh
        method_6872: () => number;

        // 854 obf: g._pjo
        method_6873: (arg0: number) => number;

        // 854 obf: g._pjr
        method_6874: (arg0: number) => number;

        // 854 obf: g._pjt
        method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: g._pju
        method_6876: (arg0: number, arg1: number) => number | undefined;

        // 854 obf: g._glw
        getFaceCount: () => number;

        // 854 obf: g._glj
        getVertexCount: () => number;

        // 854 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 854 obf: g._glu
        method_6877: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: g._bib
        method_6788: (arg0: number) => number | undefined;

        // 854 obf: g._gls
        method_6878: (arg0: number) => boolean;

        // 854 obf: g._gmk
        method_6879: (arg0: {
            method_6784: () => boolean;
            method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
        }) => unknown;
    } | null;
    // 854 obf: g.eog._das
    field_9049: unknown;
    // 854 obf: g.eog._cac
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 854 obf: g.eog._lkz
    field_9050: unknown;
    // 854 obf: g.eog._lla
    field_9051: EffectList;
    // 854 obf: g.eog._llc
    field_9052: unknown;
    // 854 obf: g.eog._lld
    field_9053: EffectList;
    // 854 obf: g.eog._lle
    field_9054: boolean;
    // 854 obf: g.eog._llg
    aabbUpdated: boolean;
    // 854 obf: g.eog._daw
    aabb: {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_6409: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: AssetTransferBuffer) => void;
    } | null;
    // 854 obf: g.eog._hwe
    method_6818: boolean;
    // 854 obf: g.eog._hoh
    field_9009: { isModifiesAlpha: () => boolean } | undefined;
    // 854 obf: g.eog._llh
    billboard: null;
    // 854 obf: g.eog._bzy
    field_9055: null;
    // 854 obf: g.eog._bzz
    field_9056: boolean;
    // 854 obf: g.eog._llj
    destroyed: boolean;
    // 854 obf: g.eog._llk
    particleEmitter: ModelParticleSource[] | undefined;
    // 854 obf: g.eog._llm
    field_9057: number;
    // 854 obf: g.eog._lln
    field_9058: number | undefined;
    // 854 obf: g.eog._llo
    field_9044: GeometryBatch[] | undefined;
    // 854 obf: g.eog._llp
    field_9059: number | undefined;
    // 854 obf: g.eog._llq
    field_9060: number | undefined;
    // 854 obf: g.eog._llr
    field_9061: number;
    // 854 obf: g.eog._llt
    field_9045: BillboardBatch[] | undefined;
    // 854 obf: g.fnv._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 854 obf: g.fnv._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 854 obf: g.fnv._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 854 obf: g.fnv._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 854 obf: g.fnv._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 854 obf: g.fnv._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 854 obf: g.fnv._qco
    trackerResourceID: number | undefined;
    // 854 obf: g.fnv._qcp
    referenceCount!: number;
    // 854 obf: g.fnv._hqj
    entityType!: number;

    // 854 obf: g.eog.<init>
    constructor(
        arg0?: {
            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pki
            method_6867: (arg0: number) => number | undefined;

            // 854 obf: g._pkk
            method_6868: (arg0: number) => number | undefined;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number | undefined;

            // 854 obf: g._pkf
            method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._gmo
            method_6798: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number | undefined;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjr
            method_6874: (arg0: number) => number;

            // 854 obf: g._pjt
            method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._pju
            method_6876: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: g._glu
            method_6877: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => number | undefined;

            // 854 obf: g._gls
            method_6878: (arg0: number) => boolean;

            // 854 obf: g._gmk
            method_6879: (arg0: {
                method_6784: () => boolean;
                method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pki
            method_6867: (arg0: number) => number | undefined;

            // 854 obf: g._pkk
            method_6868: (arg0: number) => number | undefined;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number | undefined;

            // 854 obf: g._pkf
            method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._gmo
            method_6798: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number | undefined;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjr
            method_6874: (arg0: number) => number;

            // 854 obf: g._pjt
            method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._pju
            method_6876: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: g._glu
            method_6877: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => number | undefined;

            // 854 obf: g._gls
            method_6878: (arg0: number) => boolean;

            // 854 obf: g._gmk
            method_6879: (arg0: {
                method_6784: () => boolean;
                method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
            }) => unknown;
        },
        arg2?: typeof ModelRT7Impl.prototype.field_8704,
        arg3?: unknown,
        arg4?: {
            // 854 obf: g._lly
            method_6880: () => boolean;

            // 854 obf: g._llx
            method_6881: () => { serialize: () => unknown };

            // 854 obf: g._euq
            getAABB: () => Float32Array;

            // 854 obf: g._lme
            method_6882: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: g._lmg
            method_6883: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: g._lmb
            method_6884: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6881: () => TextureAtlasesInfo | undefined;
            method_6884: () => ModelParticleSource[] | undefined;
            method_6882: () => unknown[];
            method_6886: () => number | undefined;
            method_6883: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: g._cac
            textureAtlasesInfo: unknown;
            // 854 obf: g._lnc
            field_9043: unknown;
            // 854 obf: g._llo
            field_9044: unknown[];
            // 854 obf: g._llt
            field_9045: unknown[];
            // 854 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: AssetTransferBuffer,
        arg9?: unknown
    ) {
        this.field_8704 = arg2 as {
            isDepthTextureSupported: () => unknown;
            method_6908: () => unknown;
            setBlendState: (arg0: boolean) => void;
            disableDepthMask: () => void;
            enableDepthMask: () => void;
            method_6909: () => void;
            method_6559: () => void;
        };
        this.field_9046 = true;
        this.field_9047 = false;
        this.field_9048 = null;
        this.field_9049 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_9050 = undefined;
        this.field_9051 = new EffectList();
        this.field_9052 = undefined;
        this.field_9053 = new EffectList();
        this.field_9054 = false;
        this.aabbUpdated = false;
        this.aabb = null;
        this.method_6818 = false;
        this.field_9009 = undefined;
        this.billboard = null;
        this.field_9055 = null;
        this.field_9056 = false;
        this.destroyed = false;
        this.particleEmitter = undefined;
        this.field_9057 = 0;
        this.field_9058 = undefined;
        this.field_9044 = undefined;
        this.field_9059 = 0;
        this.field_9060 = 0;
        this.field_9061 = 0;
        this.field_9045 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 854 obf: g.eog._bg
    init(
        arg0?: {
            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pki
            method_6867: (arg0: number) => number | undefined;

            // 854 obf: g._pkk
            method_6868: (arg0: number) => number | undefined;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number | undefined;

            // 854 obf: g._pkf
            method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._gmo
            method_6798: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number | undefined;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjr
            method_6874: (arg0: number) => number;

            // 854 obf: g._pjt
            method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._pju
            method_6876: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: g._glu
            method_6877: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => number | undefined;

            // 854 obf: g._gls
            method_6878: (arg0: number) => boolean;

            // 854 obf: g._gmk
            method_6879: (arg0: {
                method_6784: () => boolean;
                method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pki
            method_6867: (arg0: number) => number | undefined;

            // 854 obf: g._pkk
            method_6868: (arg0: number) => number | undefined;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number | undefined;

            // 854 obf: g._pkf
            method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._gmo
            method_6798: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number | undefined;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjr
            method_6874: (arg0: number) => number;

            // 854 obf: g._pjt
            method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._pju
            method_6876: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: g._glu
            method_6877: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => number | undefined;

            // 854 obf: g._gls
            method_6878: (arg0: number) => boolean;

            // 854 obf: g._gmk
            method_6879: (arg0: {
                method_6784: () => boolean;
                method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 854 obf: g._lly
            method_6880: () => boolean;

            // 854 obf: g._llx
            method_6881: () => { serialize: () => unknown };

            // 854 obf: g._euq
            getAABB: () => Float32Array;

            // 854 obf: g._lme
            method_6882: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: g._lmg
            method_6883: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: g._lmb
            method_6884: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6881: () => TextureAtlasesInfo | undefined;
            method_6884: () => ModelParticleSource[] | undefined;
            method_6882: () => unknown[];
            method_6886: () => number | undefined;
            method_6883: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: g._cac
            textureAtlasesInfo: unknown;
            // 854 obf: g._lnc
            field_9043: unknown;
            // 854 obf: g._llo
            field_9044: unknown[];
            // 854 obf: g._llt
            field_9045: unknown[];
            // 854 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: AssetTransferBuffer,
        arg8?: unknown
    ): void;
    init(
        this: ModelRT7,
        arg0?: {
            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pki
            method_6867: (arg0: number) => number | undefined;

            // 854 obf: g._pkk
            method_6868: (arg0: number) => number | undefined;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number | undefined;

            // 854 obf: g._pkf
            method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._gmo
            method_6798: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number | undefined;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjr
            method_6874: (arg0: number) => number;

            // 854 obf: g._pjt
            method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._pju
            method_6876: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: g._glu
            method_6877: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => number | undefined;

            // 854 obf: g._gls
            method_6878: (arg0: number) => boolean;

            // 854 obf: g._gmk
            method_6879: (arg0: {
                method_6784: () => boolean;
                method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pki
            method_6867: (arg0: number) => number | undefined;

            // 854 obf: g._pkk
            method_6868: (arg0: number) => number | undefined;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number | undefined;

            // 854 obf: g._pkf
            method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._gmo
            method_6798: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number | undefined;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjr
            method_6874: (arg0: number) => number;

            // 854 obf: g._pjt
            method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._pju
            method_6876: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: g._glu
            method_6877: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => number | undefined;

            // 854 obf: g._gls
            method_6878: (arg0: number) => boolean;

            // 854 obf: g._gmk
            method_6879: (arg0: {
                method_6784: () => boolean;
                method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 854 obf: g._lly
            method_6880: () => unknown;

            // 854 obf: g._llx
            method_6881: () => { serialize: () => unknown };

            // 854 obf: g._euq
            getAABB: () => Float32Array;

            // 854 obf: g._lme
            method_6882: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: g._lmg
            method_6883: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: g._lmb
            method_6884: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6881: () => TextureAtlasesInfo | undefined;
            method_6884: () => ModelParticleSource[] | undefined;
            method_6882: () => unknown[];
            method_6886: () => number | undefined;
            method_6883: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: g._cac
            textureAtlasesInfo: unknown;
            // 854 obf: g._lnc
            field_9043: unknown;
            // 854 obf: g._llo
            field_9044: unknown[];
            // 854 obf: g._llt
            field_9045: unknown[];
            // 854 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: AssetTransferBuffer,
        arg8?: unknown
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_7192.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_7192.call(this, arg1);
            }

            method_7191.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_7192.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_7192.call(this, arg1, arg3);
            }

            method_7191.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.aabb = (AABB as ((arg0: { field_8524: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                field_8524: arg6.field_9043
            }) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6409: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_9057 = arg6.field_9044.length;
            this.field_9044 = new Array<GeometryBatch>(this.field_9057);
            for (let var1 = 0; var1 < this.field_9057; var1++) {
                this.field_9044[var1] = new (
                    GeometryBatch as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: unknown
                    ) => GeometryBatch) &
                        typeof GeometryBatch
                )(undefined, undefined, undefined, undefined, arg6.field_9044[var1]);
            }
            this.field_9061 = arg6.field_9045.length;
            this.field_9045 = new Array<BillboardBatch>(this.field_9061);
            for (let var2 = 0; var2 < this.field_9061; var2++) {
                this.field_9045[var2] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, arg6.field_9045[var2], undefined);
            }
            this.particleEmitter = arg6.particleEmitter as ModelParticleSource[] | undefined;
            if (this.particleEmitter !== undefined) {
                for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                    this.particleEmitter[var3] = new ModelParticleSource(
                        this.particleEmitter[var3] as {
                            // 854 obf: g._drz
                            field_8885?: number;
                            // 854 obf: g._cbl
                            vertexA?: unknown;
                            // 854 obf: g._cbm
                            vertexB?: unknown;
                            // 854 obf: g._cbn
                            vertexC?: unknown;
                            // 854 obf: g._dsb
                            field_8886?: number;
                            // 854 obf: g._dax
                            serialisedPacket?: AssetTransferBuffer;
                        }
                    );
                }
            }
            method_7191.call(this);
        } else if (arg7 !== undefined) {
            this.field_9057 = arg7.g1();
            this.field_9044 = new Array<GeometryBatch>(this.field_9057);
            for (let var4 = 0; var4 < this.field_9057; var4++) {
                this.field_9044[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_9061 = arg7.g1();
            this.field_9045 = new Array<BillboardBatch>(this.field_9061);
            for (let var5 = 0; var5 < this.field_9061; var5++) {
                this.field_9045[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
            }
            const var6 = arg7.g2();
            if (var6 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    this.particleEmitter[var7] = new ModelParticleSource({ serialisedPacket: arg7 });
                }
            }
            const var8 = arg7.g1() === 1;
            if (var8) {
                this.textureAtlasesInfo = TextureAtlasesInfo({
                    serialisedPacket: arg7,
                    field_8929: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_9057; var9++) {
                        (this.field_9044[var9].method_6828 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_9061; var10++) {
                        (this.field_9045[var10].method_6828 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.resetTextureSlotIDs();
                }
            }
            this.aabb = AABB({
                serialisedPacket: arg7
            }) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6409: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            method_7191.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_6880()) {
                throw new Error('2624 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_6881().serialize()
            );
            this.aabb = AABB(arg4.getAABB()) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6409: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_6882();
            this.field_9057 = var11.length;
            this.field_9044 = new Array<GeometryBatch>(this.field_9057);
            for (let var12 = 0; var12 < this.field_9057; var12++) {
                this.field_9044[var12] = new (
                    GeometryBatch as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: unknown
                    ) => GeometryBatch) &
                        typeof GeometryBatch
                )(undefined, undefined, undefined, undefined, var11[var12].serialize(true, undefined));
            }
            const var13 = arg4.method_6883();
            this.field_9061 = var13.length;
            this.field_9045 = new Array<BillboardBatch>(this.field_9061);
            for (let var14 = 0; var14 < this.field_9061; var14++) {
                this.field_9045[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_6884();
            if (var15 !== undefined) {
                this.particleEmitter = method_7195(var15);
            }
            method_7191.call(this);
        } else if (arg5 !== undefined) {
            this.field_9044 = new Array<GeometryBatch>(0);
            this.field_9045 = new Array<BillboardBatch>(0);
            this.aabb = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6409: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 854 obf: g._euq
                    getAABB: () => unknown;

                    // 854 obf: g._llx
                    method_6881: () => TextureAtlasesInfo | undefined;

                    // 854 obf: g._lmb
                    method_6884: () => ModelParticleSource[] | undefined;

                    // 854 obf: g._lme
                    method_6882: () => unknown[];

                    // 854 obf: g._llw
                    method_6886: () => number | undefined;

                    // 854 obf: g._lmg
                    method_6883: () => unknown[];
                } = arg5[var17];
                this.aabb!.addBox(var18.getAABB());
                (this.textureAtlasesInfo.method_6749 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_6749)(
                    var18.method_6881()
                );
                const var19 = var18.method_6884();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_6882();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.field_9044.length; var24++) {
                        const var25 = this.field_9044[var24];
                        if (!(var25.method_6820 as ((arg0: typeof var22) => boolean) & typeof var25.method_6820)(var22)) {
                            continue;
                        }
                        (var25.method_6817 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_6817)(
                            var22,
                            var18.method_6886()
                        );
                        var23 = true;
                        break;
                    }
                    if (!var23) {
                        this.field_9044.push(
                            new (
                                GeometryBatch as (new (
                                    arg0: undefined,
                                    arg1: undefined,
                                    arg2: undefined,
                                    arg3: typeof var22,
                                    arg4: undefined,
                                    arg5: unknown
                                ) => GeometryBatch) &
                                    typeof GeometryBatch
                            )(undefined, undefined, undefined, var22, undefined, var18.method_6886())
                        );
                        this.field_9057++;
                    }
                }
                const var26 = var18.method_6883();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.field_9045.length; var30++) {
                        const var31 = this.field_9045[var30];
                        if (!(var31.method_6820 as ((arg0: typeof var28) => boolean) & typeof var31.method_6820)(var28)) {
                            continue;
                        }
                        (var31.method_6817 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_6817)(
                            var28,
                            var18.method_6886()
                        );
                        var29 = true;
                        break;
                    }
                    if (!var29) {
                        this.field_9045.push(
                            new (
                                BillboardBatch as (new (
                                    arg0: undefined,
                                    arg1: typeof var28,
                                    arg2: undefined,
                                    arg3: unknown
                                ) => BillboardBatch) &
                                    typeof BillboardBatch
                            )(undefined, var28, undefined, var18.method_6886())
                        );
                        this.field_9061++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.field_9044.length; var32++) {
                this.field_9044[var32].method_6821();
            }
            for (let var33 = 0; var33 < this.field_9045.length; var33++) {
                this.field_9045[var33].method_6821();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 854 obf: g._euq
                        getAABB: () => unknown;

                        // 854 obf: g._llx
                        method_6881: () => TextureAtlasesInfo | undefined;

                        // 854 obf: g._lmb
                        method_6884: () => ModelParticleSource[] | undefined;

                        // 854 obf: g._lme
                        method_6882: () => unknown[];

                        // 854 obf: g._llw
                        method_6886: () => number | undefined;

                        // 854 obf: g._lmg
                        method_6883: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_6884();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.field_8886 = var36.method_6886();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.useTextures();
            method_7191.call(this);
        } else {
            throw new Error('2625 ');
        }
    }

    // 854 obf: g.eog._llv
    method_6887(arg0: typeof ModelRT7Impl.prototype.field_8704): void {
        this.field_8704 = arg0;
    }

    // 854 obf: g.eog._llw
    method_6886(): unknown {
        return this.field_9049;
    }

    // 854 obf: g.eog._llx
    method_6881(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 854 obf: g.eog._euq
    getAABB(): unknown {
        return this.aabb;
    }

    // 854 obf: g.eog._lly
    method_6880(): boolean {
        return this.field_9056;
    }

    // 854 obf: g.eog._lma
    method_6888(): boolean {
        return this.destroyed;
    }

    // 854 obf: g.eog._lmb
    method_6884(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 854 obf: g.eog._lmd
    method_6889(): number {
        return this.field_9057 + this.field_9061;
    }

    // 854 obf: g.eog._lme
    method_6882(): GeometryBatch[] | undefined {
        return this.field_9044;
    }

    // 854 obf: g.eog._lmg
    method_6883(): BillboardBatch[] | undefined {
        return this.field_9045;
    }

    // 854 obf: g.eog._lmh
    method_6890(): boolean {
        return this.field_9057 + this.field_9061 === 0 && this.particleEmitter === undefined;
    }

    // 854 obf: g.eog._lmi
    method_6891(): void;
    method_6891(this: ModelRT7): void {
        this.field_9046 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_9048);
    }

    // 854 obf: g.eog._lmk
    method_6892(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number | undefined;

            // 854 obf: g._pki
            method_6867: (arg0: number) => number | undefined;

            // 854 obf: g._pkk
            method_6868: (arg0: number) => number | undefined;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number | undefined;

            // 854 obf: g._pkf
            method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._gmo
            method_6798: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number | undefined;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjr
            method_6874: (arg0: number) => number;

            // 854 obf: g._pjt
            method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: g._pju
            method_6876: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: g._glu
            method_6877: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => number | undefined;

            // 854 obf: g._gls
            method_6878: (arg0: number) => boolean;

            // 854 obf: g._gmk
            method_6879: (arg0: {
                method_6784: () => boolean;
                method_6785: (arg0: number) => { getMaterialID: unknown; method_6481: unknown };
            }) => unknown;
        }
    ): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg2; var3++) {
            const var4 = arg0![var3];
            const var5 = var4.getAlphaMode();
            if (var5 !== AlphaMode.BLENDED) {
                arg1![var1++] = var4;
            } else {
                arg1![arg2 - 1 - var2++] = var4;
                if (arg3 !== undefined) {
                    (var4.method_6823 as ((arg0: typeof arg3) => void) & typeof var4.method_6823)(arg3);
                }
            }
        }
        return var1;
    }

    // 854 obf: g.eog.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_9056) {
            throw new Error('2627 ');
        }
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            this.field_9044![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_9061; var2++) {
            this.field_9045![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.aabb!.transform(arg0);
    }

    // 854 obf: g.eog.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_9056) {
            throw new Error('2628 ');
        }
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            this.field_9044![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_9061; var2++) {
            this.field_9045![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.aabb!.translate(arg0);
    }

    // 854 obf: g.eog.rotate
    rotate(arg0: unknown, arg1: unknown): void;
    rotate(this: ModelRT7, arg0: number[] | Float32Array, arg1: boolean): void {
        if (this.field_9056) {
            throw new Error('2629 ');
        }
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            this.field_9044![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_9061; var2++) {
            this.field_9045![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.toMat4(arg0, field_9657);
        this.aabb!.transform(field_9657);
    }

    // 854 obf: g.eog._dsg
    zoneAngle(arg0: number, arg1: unknown): void;
    zoneAngle(this: ModelRT7, arg0: number, arg1: boolean): void {
        if (this.field_9056) {
            throw new Error('2630 ');
        }
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            this.field_9044![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_9061; var2++) {
            this.field_9045![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4_.identity(field_9657);
        mat4_.rotateY(field_9657, (Math.PI * 2 * arg0) / 4);
        this.aabb!.transform(field_9657);
    }

    // 854 obf: g.eog._hwp
    method_6827(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_9056) {
            throw new Error('2631 ');
        }
        const var1 = this.aabb!.getMaxPoint()[1];
        const var2 = this.aabb!.getHeight();
        for (let var3 = 0; var3 < this.field_9057; var3++) {
            (
                this.field_9044![var3].method_6827 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_7193
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_7193);
        }
        for (let var4 = 0; var4 < this.field_9061; var4++) {
            (
                this.field_9045![var4].method_6827 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_7193
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_7193);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_6688().field_8888;
                var6[1] = method_7193(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_6689().field_8888;
                var7[1] = method_7193(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_6690().field_8888;
                var8[1] = method_7193(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 854 obf: g.eog._lmm
    method_6893(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
        let var1 = undefined;
        const var2 = Math.PI * 2;
        const var3 = arg4(arg0, 0);
        const var4 = arg4(0, 0);
        const var5 = arg4(arg0, arg1);
        const var6 = arg4(0, arg1);
        const var7 = var3 > var4 ? var3 : var4;
        const var8 = var5 > var6 ? var5 : var6;
        const var9 = var4 > var6 ? var4 : var6;
        const var10 = var3 > var5 ? var3 : var5;
        if (arg1 !== 0) {
            let var11 = Math.atan2(var7 - var8, arg1) % var2;
            if (var11 !== 0) {
                if (arg2 !== 0) {
                    if (var11 > Math.PI) {
                        const var12 = var2 - arg2;
                        if (var11 < var12) {
                            var11 = var12;
                        }
                    } else if (var11 > arg2) {
                        var11 = arg2;
                    }
                }
                var1 = mat4_.identity();
                mat4_.rotateX(var1, var11);
            }
        }
        if (arg0 !== 0) {
            let var13 = Math.atan2(var10 - var9, arg0) % var2;
            if (var13 !== 0) {
                if (arg3 !== 0) {
                    if (var13 > Math.PI) {
                        const var14 = var2 - arg3;
                        if (var13 < var14) {
                            var13 = var14;
                        }
                    } else if (var13 > arg3) {
                        var13 = arg3;
                    }
                }
                if (var1 === undefined) {
                    var1 = mat4_.identity();
                }
                mat4_.rotateZ(var1, var13);
            }
        }
        let var15 = var3 + var6;
        if (var4 + var5 > var15) {
            var15 = var4 + var5;
        }
        if (var15 !== 0) {
            field_9652[0] = field_9652[2] = 0;
            field_9652[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4_.identity();
            }
            mat4_.translate(var1, field_9652);
        }
        return var1;
    }

    // 854 obf: g.eog._lmq
    method_6894(): boolean {
        if (this.field_9061 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            if (this.field_9044![var1].getAlphaMode() === AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: g.eog._lmr
    method_6895(): boolean {
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            if (this.field_9044![var1].getAlphaMode() !== AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: g.eog._ccj
    uploadState(arg0: boolean): undefined {
        if (this.field_9056 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            (
                this.field_9044![var1].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6908: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6909: () => void;
                    method_6559: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.uploadState
            )(this.field_8704);
        }
        for (let var2 = 0; var2 < this.field_9061; var2++) {
            (
                this.field_9045![var2].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6908: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6909: () => void;
                    method_6559: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.uploadState
            )(this.field_8704);
        }
        this.field_9056 = true;
    }

    // 854 obf: g.eog._lms
    method_6896(): boolean | undefined {
        if (!this.field_9046) {
            this.method_6891();
        }
        if (!this.field_9046) {
            return false;
        }
    }

    // 854 obf: g.eog._lmu
    method_6897(arg0: unknown): void {
        this.field_9009 = arg0 as { isModifiesAlpha: () => boolean } | undefined;
        if (this.field_9009 === null || !this.method_6818) {
            this.field_9009 = undefined;
        }
    }

    // 854 obf: g.eog._lmv
    method_6898(
        arg0: {
            // 854 obf: g._npc
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_9054 = false;
        const var1 = EffectManager.getEffectState();
        if (var1!.isEffectEnabled(EffectId.field_8721)) {
            const var2 = var1!.getEffect(EffectId.field_8721);
            if ((var2 as { method_6586: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_6586(arg1, this.aabb!.method_6409(), arg0.viewMatrix)) {
                this.field_9054 = true;
            }
        }
    }

    // 854 obf: g.eog._lmx
    method_6899(arg0?: number, arg1?: number[]): boolean {
        this.field_9059 = 0;
        this.field_9060 = this.field_9057;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_9009 !== undefined && this.field_9009.isModifiesAlpha())) {
                if (arg0 !== AlphaMode.BLENDED) {
                    return false;
                }
            } else if (arg0 === AlphaMode.BLENDED) {
                this.field_9059 = this.field_9058;
            } else {
                this.field_9060 = this.field_9058;
            }
        }
        return true;
    }

    // 854 obf: g.eog._cdh
    method_6900(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_9050 = ShaderType.MODEL_GEOMETRY;
        this.field_9051.enable(EffectType.field_8664);
        if (this.field_8704.isDepthTextureSupported()) {
            this.field_9051.enable(EffectType.field_8665);
        }
        if (this.field_9009 !== undefined) {
            this.field_9051.enable(EffectType.field_8658);
        }
        const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (var2.method_6609() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_9051.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9051.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_9052 = ShaderType.MODEL_BILLBOARD;
            this.field_9053 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9053.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_9054) {
                this.field_9053.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_9009 !== undefined) {
                this.field_9053.enable(EffectType.field_8659);
            }
        }
    }

    // 854 obf: g.eog._cdi
    method_6901(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_6904(arg0, arg1, arg2);
        this.field_9051.enable(EffectType.field_8655);
        this.field_9053.enable(EffectType.field_8655);
    }

    // 854 obf: g.eog._cdj
    method_6902(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_9050 = ShaderType.MODEL_GEOMETRY;
        this.field_9051.enable(EffectType.field_8663);
        this.field_9051.enable(EffectType.field_8664);
        if (this.field_8704.isDepthTextureSupported()) {
            this.field_9051.enable(EffectType.field_8665);
        }
        if (this.field_9009 !== undefined) {
            this.field_9051.enable(EffectType.field_8658);
        }
        const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_9051.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9051.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_9052 = ShaderType.MODEL_BILLBOARD;
            this.field_9053 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9053.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_9054) {
                this.field_9053.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_9009 !== undefined) {
                this.field_9053.enable(EffectType.field_8659);
            }
        }
    }

    // 854 obf: g.eog._cdl
    method_6903(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_9050 = ShaderType.MODEL_GEOMETRY;
        this.field_9051.enable(EffectType.field_8663);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_9051.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9051.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (!arg1) {
            if (this.field_9009 !== undefined) {
                this.field_9051.enable(EffectType.field_8658);
            }
            if (arg2 && var1!.isEffectEnabled(EffectId.field_8657)) {
                this.field_9051.enable(EffectType.field_8657);
            }
        }
        if (arg0) {
            this.field_9052 = ShaderType.MODEL_BILLBOARD;
            this.field_9053 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9053.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_9009 !== undefined) {
                this.field_9053.enable(EffectType.field_8659);
            }
        }
        this.field_9051.enable(EffectType.field_8669);
        this.field_9053.enable(EffectType.field_8669);
    }

    // 854 obf: g.eog._cdn
    method_6904(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_9050 = ShaderType.MODEL_GEOMETRY;
        this.field_9051.enable(EffectType.field_8663);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_9051.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9051.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg1) {
            this.field_9051.enable(EffectType.field_8652);
        } else {
            this.field_9051.enable(EffectType.field_8653);
        }
        if (this.field_9054) {
            this.field_9051.enable(EffectType.DISTANCE_FOG);
        }
        if (!arg1) {
            const var2 = var1!.getEffect(EffectId.POINTLIGHT);
            if (var2.isEnabled() && (var2 as { method_6636: () => number }).method_6636() > 0) {
                this.field_9051.enable(EffectType.POINT_LIGHTING);
            }
            if (var1!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.field_9051.enable(EffectType.SHADOW_MAP);
                if (this.field_8704.isDepthTextureSupported()) {
                    this.field_9051.enable(EffectType.field_8665);
                }
                const var3 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_6461(this.field_9051, var3.method_6609());
            }
            if (this.field_9009 !== undefined) {
                this.field_9051.enable(EffectType.field_8658);
            }
            if (arg2 && var1!.isEffectEnabled(EffectId.field_8657)) {
                this.field_9051.enable(EffectType.field_8657);
            }
        }
        if (ReflectionManager.method_6723()) {
            this.field_9051.enable(EffectType.field_8660);
        }
        if (var1!.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            this.field_9051.enable(EffectType.LIGHT_SCATTERING);
        }
        if (arg0) {
            this.field_9052 = ShaderType.MODEL_BILLBOARD;
            this.field_9053 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9053.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_9054) {
                this.field_9053.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_9009 !== undefined) {
                this.field_9053.enable(EffectType.field_8659);
            }
        }
    }

    // 854 obf: g.eog._cdt
    method_6829(
        arg0: unknown,
        arg1: {
            // 854 obf: g._npc
            viewMatrix: unknown;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number,
        arg7: number[],
        arg8: unknown,
        arg9: unknown
    ): number | boolean | undefined {
        this.method_6896();
        if (ReflectionManager.method_6724()) {
            return;
        }
        this.method_6897(arg4);
        this.method_6898(arg1, arg2);
        if (!this.method_6899(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_6551(EffectId.field_8725);
        const var3 = var1!.method_6551(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var1!.method_6551(EffectId.field_8655);
        const var5 = var1!.method_6551(EffectId.field_8727);
        const var6 = var1!.method_6551(EffectId.field_8669);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_9061 > 0 && (arg6 === undefined || arg6 === AlphaMode.BLENDED);
        this.field_9051.reset();
        this.field_9053.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_6900(var7);
        } else if (var4) {
            this.method_6901(var7, arg5, arg8);
        } else if (var5) {
            this.method_6902(var7);
        } else if (var6) {
            this.method_6903(var7, arg5, arg8);
        } else {
            this.method_6904(var7, arg5, arg8);
            if (this.field_8704.method_6908()) {
                this.field_9051.enable(EffectType.field_8655);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_9059; var9! < this.field_9060!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.field_9044![var9!].method_6829 as ((
                        arg0_2: {
                            isDepthTextureSupported: () => unknown;
                            method_6908: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6909: () => void;
                            method_6559: () => void;
                        },
                        arg1_2: typeof var1,
                        arg2_2: unknown,
                        arg3_2: EffectList,
                        arg4: typeof arg1,
                        arg5: typeof arg2,
                        arg6: typeof arg3,
                        arg7_2: TextureAtlasesInfo | undefined,
                        arg8: typeof arg7,
                        arg9_2: typeof arg0,
                        arg10: { isModifiesAlpha: () => boolean } | undefined,
                        arg11: typeof arg9
                    ) => number) &
                        typeof GeometryBatch.prototype.method_6829
                )(
                    this.field_8704,
                    var1,
                    this.field_9050,
                    this.field_9051,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_9009,
                    arg9
                );
        }
        if (var7) {
            this.field_8704.setBlendState(true);
            this.field_8704.disableDepthMask();
            for (let var10: number | undefined = 0; var10 < this.field_9061; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.field_9045![var10].method_6829 as ((
                            arg0: {
                                isDepthTextureSupported: () => unknown;
                                method_6908: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                disableDepthMask: () => void;
                                enableDepthMask: () => void;
                                method_6909: () => void;
                                method_6559: () => void;
                            },
                            arg1_2: typeof var1,
                            arg2_2: unknown,
                            arg3: EffectList,
                            arg4: typeof arg1,
                            arg5: typeof arg2,
                            arg6: TextureAtlasesInfo | undefined,
                            arg7_2: typeof arg7,
                            arg8: { isModifiesAlpha: () => boolean } | undefined,
                            arg9_2: typeof arg9
                        ) => boolean) &
                            typeof BillboardBatch.prototype.method_6829
                    )(
                        this.field_8704,
                        var1,
                        this.field_9052,
                        this.field_9053,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_9009,
                        arg9
                    );
            }
            this.field_8704.enableDepthMask();
        }
        this.field_8704.method_6909();
        this.field_8704.method_6559();
        return var8;
    }

    // 854 obf: g.eog._cdp
    gatherDrawCommands(
        arg0: {
            // 854 obf: g._bzd
            isDrawGathering: (arg0: number) => unknown;
            // 854 obf: g._gyr
            drawRenderPassType: number;

            // 854 obf: g._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: {
            // 854 obf: g._npc
            viewMatrix: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: number,
        arg8: number[],
        arg9: unknown,
        arg10: unknown
    ): undefined {
        this.method_6896();
        if (ReflectionManager.method_6724()) {
            return;
        }
        this.method_6897(arg5);
        this.method_6898(arg2, arg3);
        if (!this.method_6899(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_6551(EffectId.field_8725);
        const var3 = var1!.method_6551(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var1!.method_6551(EffectId.field_8655);
        const var5 = var1!.method_6551(EffectId.field_8727);
        const var6 = var1!.method_6551(EffectId.field_8669);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_9061 > 0 && (arg7 === undefined || arg7 === AlphaMode.BLENDED);
        this.field_9051.reset();
        this.field_9053.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_6900(var7);
        } else if (var4) {
            this.method_6901(var7, arg6, arg9);
        } else if (var5) {
            this.method_6902(var7);
        } else if (var6) {
            this.method_6903(var7, arg6, arg9);
        } else {
            this.method_6904(var7, arg6, arg9);
            if (this.field_8704.method_6908()) {
                this.field_9051.enable(EffectType.field_8655);
            }
        }

        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_6905(arg0, var7, arg0.drawRenderPassType, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8669 && arg0.isDrawGathering(RenderPassType.field_8669)) {
            this.field_9051.reset();
            this.field_9053.reset();
            this.method_6903(var7, arg6, arg9);
            this.method_6905(arg0, var7, RenderPassType.field_8669, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8727 && arg0.isDrawGathering(RenderPassType.field_8727)) {
            this.field_9051.reset();
            this.field_9053.reset();
            this.method_6902(var7);
            this.method_6905(arg0, var7, RenderPassType.field_8727, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8655 && arg0.isDrawGathering(RenderPassType.field_8655)) {
            var7 = false;
            this.field_9051.reset();
            this.field_9053.reset();
            this.method_6901(var7, arg6, arg9);
            this.method_6905(arg0, var7, RenderPassType.field_8655, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_8704.method_6909();
    }

    // 854 obf: g.eog._cdq
    method_6905(
        arg0: {
            // 854 obf: g._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: number,
        arg3: {
            // 854 obf: g._npc
            viewMatrix: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: number[],
        arg7: unknown,
        arg8: unknown
    ): void {
        const var1 = EffectManager.getEffectState();
        const var2 = EffectListPool.allocate();
        var2.reset();
        this.field_9051.copyState(var2);
        for (let var3: number | undefined = this.field_9059; var3! < this.field_9060!; var3!++) {
            const var4: unknown = (
                this.field_9044![var3!].gatherDrawCommands as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        isDepthTextureSupported: () => unknown;
                        method_6908: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        disableDepthMask: () => void;
                        enableDepthMask: () => void;
                        method_6909: () => void;
                        method_6559: () => void;
                    },
                    arg2: typeof var1,
                    arg3_2: unknown,
                    arg4_2: typeof var2,
                    arg5_2: typeof arg3,
                    arg6_2: typeof arg4,
                    arg7_2: typeof arg5,
                    arg8_2: TextureAtlasesInfo | undefined,
                    arg9: typeof arg6,
                    arg10: typeof arg7,
                    arg11: { isModifiesAlpha: () => boolean } | undefined,
                    arg12: typeof arg8
                ) => unknown) &
                    typeof GeometryBatch.prototype.gatherDrawCommands
            )(
                arg0,
                this.field_8704,
                var1,
                this.field_9050,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_9009,
                arg8
            );
            arg0.append2(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.reset();
            this.field_9053.copyState(var5);
            for (let var6: number | undefined = 0; var6 < this.field_9061; var6++) {
                const var7: unknown = (
                    this.field_9045![var6].gatherDrawCommands as ((
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            isDepthTextureSupported: () => unknown;
                            method_6908: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6909: () => void;
                            method_6559: () => void;
                        },
                        arg4_2: typeof var1,
                        arg5: unknown,
                        arg6_2: typeof var5,
                        arg7: typeof arg3,
                        arg8_2: typeof arg4,
                        arg9: TextureAtlasesInfo | undefined,
                        arg10: typeof arg6,
                        arg11: { isModifiesAlpha: () => boolean } | undefined,
                        arg12: typeof arg8
                    ) => unknown) &
                        typeof BillboardBatch.prototype.gatherDrawCommands
                )(
                    arg0,
                    true,
                    false,
                    this.field_8704,
                    var1,
                    this.field_9052,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_9009,
                    arg8
                );
                arg0.append2(arg2, var7);
            }
        }
    }

    // 854 obf: g.eog._lmz
    method_6906(
        arg0: {
            // 854 obf: g._lab
            method_6885: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 854 obf: g._rh
                  method_6809: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
              }
            | undefined,
        arg3: number[],
        arg4: unknown
    ): undefined {
        let var1: unknown;
        let var2: unknown;
        let var3: unknown;

        if (this.particleEmitter === undefined) {
            return;
        }
        if (arg2 === null || !this.method_6818) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_6691()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_6688();
            const var8 = var5.method_6689();
            const var9 = var5.method_6690();
            vec3.set(var7.field_8888, field_9652);
            vec3.set(var8.field_8888, field_9653);
            vec3.set(var9.field_8888, field_9654);
            if (arg2 !== undefined) {
                if (var7.field_8887 !== undefined) {
                    var1 = arg2.method_6809(null, var7.field_8887, field_9658);
                    mat4_.method_6404(var1 as number[] | Float32Array<ArrayBufferLike>, field_9652);
                }
                if (var8.field_8887 !== undefined) {
                    if (var8.field_8887 === var7.field_8887) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_6809(null, var8.field_8887, field_9658);
                    }
                    mat4_.method_6404(var2 as number[] | Float32Array<ArrayBufferLike>, field_9653);
                }
                if (var9.field_8887 !== undefined) {
                    if (var9.field_8887 === var7.field_8887) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_6809(null, var9.field_8887, field_9658);
                    }
                    mat4_.method_6404(var3 as number[] | Float32Array<ArrayBufferLike>, field_9654);
                }
            }
            mat4_.multiplyVec3(arg1, field_9652);
            mat4_.multiplyVec3(arg1, field_9653);
            mat4_.multiplyVec3(arg1, field_9654);
            arg0.method_6885(this.particleEmitter[var4], field_9652, field_9653, field_9654, arg4);
        }
    }

    // 854 obf: g.eog._lna
    method_6907(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.texturesReady();
    }

    // 854 obf: g.eog._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_9044: unknown[];
        field_9045: unknown[];
        particleEmitter: unknown[] | undefined;
        textureAtlasesInfo: unknown;
        field_9043: unknown;
    } {
        if (this.field_9056) {
            throw new Error('2632 ');
        }
        if (this.destroyed) {
            throw new Error('2633 ');
        }
        const var1 = {
            field_9044: new Array<unknown>(this.field_9044!.length),
            field_9045: new Array<unknown>(this.field_9045!.length),
            particleEmitter: method_7194(this.particleEmitter),
            textureAtlasesInfo:
                this.textureAtlasesInfo === undefined
                    ? undefined
                    : (this.textureAtlasesInfo.serialize as ((arg0: boolean) => unknown) & typeof this.textureAtlasesInfo.serialize)(false),
            field_9043: this.aabb!.serialize()
        };
        for (let var2 = 0; var2 < this.field_9057; var2++) {
            var1.field_9044[var2] = this.field_9044![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_9061; var3++) {
            var1.field_9045[var3] = this.field_9045![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 854 obf: g.eog._dsf
    serializeToPacket(arg0: AssetTransferBuffer): void {
        if (this.field_9056) {
            throw new Error('2634 ');
        }
        if (this.destroyed) {
            throw new Error('2635 ');
        }
        arg0.p1(this.field_9044!.length);
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            (this.field_9044![var1].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.p1(this.field_9045!.length);
        for (let var2 = 0; var2 < this.field_9061; var2++) {
            (this.field_9045![var2].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        }
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].serializeToPacket(arg0);
            }
        } else {
            arg0.p2(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            arg0.p1(1);
            this.textureAtlasesInfo.serializeToPacket(arg0, false, false);
        } else {
            arg0.p1(0);
        }
        this.aabb!.serializeToPacket(arg0);
    }

    // 854 obf: g.eog._kb
    destroy(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (let var1 = 0; var1 < this.field_9057; var1++) {
            (
                this.field_9044![var1].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6908: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6909: () => void;
                    method_6559: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.destroy
            )(this.field_8704);
        }
        for (let var2 = 0; var2 < this.field_9061; var2++) {
            (
                this.field_9045![var2].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6908: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6909: () => void;
                    method_6559: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.destroy
            )(this.field_8704);
        }
        this.particleEmitter = undefined;
        this.destroyed = true;
    }

    // 854 obf: g.eog._cak
    getVboMemoryUsage(): number {
        if (this.field_9056) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_9057; var2++) {
                var1 += this.field_9044![var2].method_6819();
            }
            for (let var3 = 0; var3 < this.field_9061; var3++) {
                var1 += this.field_9045![var3].method_6819();
            }
            return var1;
        } else {
            return 0;
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8485', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 854 obf: g.eog.c
method_7191 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_9057);
    this.field_9058 = this.method_6892(this.field_9044, var1, this.field_9057);
    this.field_9044 = var1;
    for (let var2 = 0; var2 < this.field_9057; var2++) {
        if (this.field_9044[var2].method_6818()) {
            this.method_6818 = true;
            break;
        }
    }
    if (!this.method_6818) {
        for (let var3 = 0; var3 < this.field_9061; var3++) {
            if (this.field_9045![var3].method_6818()) {
                this.method_6818 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_6401 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_8682
    );
};

// 854 obf: g.eog.e
method_7192 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 854 obf: g._gmv
        method_6780: () => number;

        // 854 obf: g._pkb
        method_6865: (arg0: number) => number;

        // 854 obf: g._pkd
        method_6866: (arg0: number) => number;

        // 854 obf: g._pki
        method_6867: (arg0: number) => number | undefined;

        // 854 obf: g._pkk
        method_6868: (arg0: number) => number | undefined;

        // 854 obf: g._pkl
        method_6869: (arg0: number) => number | undefined;

        // 854 obf: g._pkf
        method_6870: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: g._gmo
        method_6798: (arg0: number) => number;

        // 854 obf: g._pkg
        method_6871: (arg0: number) => number | undefined;

        // 854 obf: g._dmh
        method_6872: () => number;

        // 854 obf: g._pjo
        method_6873: (arg0: number) => number;

        // 854 obf: g._pjr
        method_6874: (arg0: number) => number;

        // 854 obf: g._pjt
        method_6875: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: g._pju
        method_6876: (arg0: number, arg1: number) => number | undefined;

        // 854 obf: g._glw
        getFaceCount: () => number;

        // 854 obf: g._glj
        getVertexCount: () => number;

        // 854 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 854 obf: g._glu
        method_6877: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: g._bib
        method_6788: (arg0: number) => number | undefined;

        // 854 obf: g._gls
        method_6878: (arg0: number) => boolean;

        // 854 obf: g._gmk
        method_6879: (arg0: {
            method_6784: () => boolean;
            method_6785: (arg0: number) => { getMaterialID: () => number; method_6481: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_9048 = arg0;

    if (!MaterialManager.hasMaterials() || !BillboardManager.method_6784()) {
        this.field_9046 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_9061 = 0;
    this.field_9045 = new Array<BillboardBatch>(0);
    const var3 = arg0.method_6780();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_6785(arg0.method_6865(var4));
        const var6 = MaterialManager.getMaterial(var5!.getMaterialID());
        if (var5!.method_6481()) {
            var2[arg0.method_6866(var4)] = true;
        }
        const var7 = arg0.method_6867(var4);
        var1 = arg0.method_6868(var4);
        const var8 = arg0.method_6869(var4);
        const var9 = (Billboard as ((arg0: unknown) => Billboard) & typeof Billboard)({
            field_8962: var5,
            vertexA: arg0.method_6870(var4, 0),
            vertexB: arg0.method_6870(var4, 1),
            vertexC: arg0.method_6870(var4, 2),
            field_8963: arg0.method_6798(arg0.method_6866(var4)),
            field_8887: var7,
            field_8965: var1,
            field_8966: var8,
            field_8964: arg0.method_6871(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_9061; var11++) {
            var10 = (
                this.field_9045[var11].method_6854 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_6854
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.field_9045[this.field_9061] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.field_9045[this.field_9061].method_6854 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_6854
            )(var9, var6, var7, var1, var8);
            this.field_9061++;
        }
    }
    const var12 = arg0.method_6872();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_6873(var13);
            const var15 = ParticleManager.method_6841(var14);
            if (var15.method_6481()) {
                var2[arg0.method_6874(var13)] = true;
            }
            const var16 = {
                field_8888: arg0.method_6875(var13, 0),
                field_8887: arg0.method_6876(var13, 0)
            };
            const var17 = {
                field_8888: arg0.method_6875(var13, 1),
                field_8887: arg0.method_6876(var13, 1)
            };
            const var18 = {
                field_8888: arg0.method_6875(var13, 2),
                field_8887: arg0.method_6876(var13, 2)
            };
            this.particleEmitter[var13] = new ModelParticleSource({
                field_8885: var14,
                vertexA: var16,
                vertexB: var17,
                vertexC: var18
            });
        }
    }
    let var19 = 0;
    const var20 = new Array<GeometryBatch>(0);
    const var21 = arg0.getFaceCount();
    const var22 = arg0.getVertexCount();
    for (let var23 = 0; var23 < var21; var23++) {
        if (var2[var23] === true) {
            continue;
        }
        let var24: Material | undefined = undefined;
        const var25 = arg0.getFaceMaterial(var23);
        if (var25 !== undefined) {
            var24 = MaterialManager.getMaterial(var25);
            if (var24 !== undefined && var24.method_6708()) {
                continue;
            }
        }
        const var26 = arg0.method_6877(var23, field_9659);
        var1 = arg0.method_6788(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_6878(var23)) {
            var27 = AlphaMode.BLENDED;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_6822 as (
                    arg0: number,
                    arg1: typeof var24,
                    arg2: typeof var26,
                    arg3: typeof var1,
                    arg4: typeof var27
                ) => boolean
            )(var23, var24, var26, var1, var27);
            if (var28) {
                break;
            }
        }
        if (!var28) {
            if (var24 !== undefined) {
                var20[var19] = new GeometryBatch(var24, undefined, var27);
            } else {
                var20[var19] = new GeometryBatch(undefined, true, var27);
            }
            if (!(var20[var19].method_6822 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('2626 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_6879 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_6879>) & typeof arg0.method_6879
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(var30 as number[]) as
            TextureAtlasesInfo | undefined;
    }
    this.field_9057 = var19;
    this.field_9044 = new Array<GeometryBatch>(this.field_9057);
    this.field_9058 = (
        this.method_6892 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_6892
    )(var20, this.field_9044, this.field_9057, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_9011: number[]; count: number }>(var22);
    for (let var33 = 0; var33 < this.field_9057; var33++) {
        (
            this.field_9044[var33].method_6824 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_6824
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_9011[0] /= var35.count;
            var35.field_9011[1] /= var35.count;
            var35.field_9011[2] /= var35.count;
            vec3.normalize(var35.field_9011);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_9057; var38++) {
        (
            this.field_9044[var38].method_6825 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_6825
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_9061; var39++) {
        (
            this.field_9045[var39].method_6825 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_6825
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.aabb = AABB(var36, var37) as {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_6409: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: AssetTransferBuffer) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.aabb!.addPoint(var41.method_6688().field_8888);
            this.aabb!.addPoint(var41.method_6689().field_8888);
            this.aabb!.addPoint(var41.method_6690().field_8888);
        }
    }
    this.aabbUpdated = true;
    if (this.field_8704 !== undefined) {
        this.uploadState(true);
    }
    var31 = undefined;
    (var32 as { field_9011: number[]; count: number }[] | undefined) = undefined;
    this.field_9047 = true;
};

// 854 obf: g.eog.m
method_7193 = (
    arg0: number,
    arg1: number,
    arg2: (arg0: number, arg1: number) => number,
    arg3: (arg0: number, arg1: number) => number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number
) => {
    if (arg0 === HillChange.FLOOR_SKEW) {
        return arg7 + arg2(arg6, arg8);
    } else if (arg0 === HillChange.TREE_SKEW) {
        const var1 = (arg7 * 65535) / arg4;
        if (var1 < arg1) {
            return arg7 + (arg2(arg6, arg8) * (arg1 - var1)) / arg1;
        } else {
            return arg7;
        }
    } else if (arg0 === HillChange.CEILING_SKEW) {
        const var2 = arg3(arg6, arg8);
        if (var2 === undefined) {
            return arg7;
        } else {
            return arg7 + var2 - arg5;
        }
    } else if (arg0 === HillChange.SKEW_TO_FIT) {
        const var3 = arg2(arg6, arg8);
        const var4 = arg3(arg6, arg8);
        if (var4 === undefined) {
            return arg7;
        } else {
            const var5 = var4 - var3 - arg1;
            return (arg7 / arg5) * var5 + var3;
        }
    }
};

// 854 obf: g.eog.o
method_7194 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 854 obf: g.eog.i
method_7195 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 854 obf: g.eog
export const ModelRT7 = ModelRT7Impl as new (
    arg0?: {
        // 854 obf: g._gmv
        method_6780: () => number;

        // 854 obf: g._pkb
        method_6865: (arg0: number) => number;

        // 854 obf: g._pkd
        method_6866: (arg0: number) => number;

        // 854 obf: g._pki
        method_6867: (arg0: number) => unknown;

        // 854 obf: g._pkk
        method_6868: (arg0: number) => unknown;

        // 854 obf: g._pkl
        method_6869: (arg0: number) => unknown;

        // 854 obf: g._pkf
        method_6870: (arg0: number, arg1: number) => unknown;

        // 854 obf: g._gmo
        method_6798: (arg0: unknown) => unknown;

        // 854 obf: g._pkg
        method_6871: (arg0: number) => unknown;

        // 854 obf: g._dmh
        method_6872: () => number;

        // 854 obf: g._pjo
        method_6873: (arg0: number) => number;

        // 854 obf: g._pjr
        method_6874: (arg0: number) => number;

        // 854 obf: g._pjt
        method_6875: (arg0: number, arg1: number) => unknown;

        // 854 obf: g._pju
        method_6876: (arg0: number, arg1: number) => unknown;

        // 854 obf: g._glw
        getFaceCount: () => number;

        // 854 obf: g._glj
        getVertexCount: () => number;

        // 854 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 854 obf: g._glu
        method_6877: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: g._bib
        method_6788: (arg0: number) => unknown;

        // 854 obf: g._gls
        method_6878: (arg0: number) => unknown;

        // 854 obf: g._gmk
        method_6879: (arg0: {
            method_6784: () => boolean;
            method_6785: (arg0: number) => { getMaterialID: () => unknown; method_6481: () => unknown };
        }) => unknown;
    },
    arg1?:
        | {
              // 854 obf: g._gmv
              method_6780: () => number;

              // 854 obf: g._pkb
              method_6865: (arg0: number) => number;

              // 854 obf: g._pkd
              method_6866: (arg0: number) => number;

              // 854 obf: g._pki
              method_6867: (arg0: number) => unknown;

              // 854 obf: g._pkk
              method_6868: (arg0: number) => unknown;

              // 854 obf: g._pkl
              method_6869: (arg0: number) => unknown;

              // 854 obf: g._pkf
              method_6870: (arg0: number, arg1: number) => unknown;

              // 854 obf: g._gmo
              method_6798: (arg0: unknown) => unknown;

              // 854 obf: g._pkg
              method_6871: (arg0: number) => unknown;

              // 854 obf: g._dmh
              method_6872: () => number;

              // 854 obf: g._pjo
              method_6873: (arg0: number) => number;

              // 854 obf: g._pjr
              method_6874: (arg0: number) => number;

              // 854 obf: g._pjt
              method_6875: (arg0: number, arg1: number) => unknown;

              // 854 obf: g._pju
              method_6876: (arg0: number, arg1: number) => unknown;

              // 854 obf: g._glw
              getFaceCount: () => number;

              // 854 obf: g._glj
              getVertexCount: () => number;

              // 854 obf: g._gmg
              getFaceMaterial: (arg0: number) => number;

              // 854 obf: g._glu
              method_6877: (arg0: number, arg1: unknown[]) => unknown;

              // 854 obf: g._bib
              method_6788: (arg0: number) => unknown;

              // 854 obf: g._gls
              method_6878: (arg0: number) => unknown;

              // 854 obf: g._gmk
              method_6879: (arg0: {
                  method_6784: () => boolean;
                  method_6785: (arg0: number) => { getMaterialID: () => unknown; method_6481: () => unknown };
              }) => unknown;
          }
        | ModelRaw,
    arg2?: unknown,
    arg3?: unknown,
    arg4?: {
        // 854 obf: g._lly
        method_6880: () => unknown;

        // 854 obf: g._llx
        method_6881: () => { serialize: () => unknown };

        // 854 obf: g._euq
        getAABB: () => Float32Array;

        // 854 obf: g._lme
        method_6882: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

        // 854 obf: g._lmg
        method_6883: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

        // 854 obf: g._lmb
        method_6884: () => ModelParticleSource[] | undefined;
    },
    arg5?: ModelRT7[],
    arg6?: {
        // 854 obf: g._cac
        textureAtlasesInfo: unknown;
        // 854 obf: g._lnc
        field_9043: unknown;
        // 854 obf: g._llo
        field_9044: unknown[];
        // 854 obf: g._llt
        field_9045: unknown[];
        // 854 obf: g._llk
        particleEmitter: unknown;
    },
    arg7?: unknown,
    arg8?: AssetTransferBuffer,
    arg9?: unknown
) => ModelRT7;
