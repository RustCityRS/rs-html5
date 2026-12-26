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

// 780 obf: g.eog
export type ModelRT7 = ModelRT7Impl;

// 780 obf: g.eog.c
let method_6941: (this: ModelRT7) => void;
// 780 obf: g.eog.e
let method_6942: (
    this: ModelRT7,
    arg0: {
        // 780 obf: g._gmv
        method_6530: () => number;

        // 780 obf: g._pkb
        method_6615: (arg0: number) => number;

        // 780 obf: g._pkd
        method_6616: (arg0: number) => number;

        // 780 obf: g._pki
        method_6617: (arg0: number) => number | undefined;

        // 780 obf: g._pkk
        method_6618: (arg0: number) => number | undefined;

        // 780 obf: g._pkl
        method_6619: (arg0: number) => number | undefined;

        // 780 obf: g._pkf
        method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 780 obf: g._gmo
        method_6548: (arg0: number) => number;

        // 780 obf: g._pkg
        method_6621: (arg0: number) => number | undefined;

        // 780 obf: g._dmh
        method_6622: () => number;

        // 780 obf: g._pjo
        method_6623: (arg0: number) => number;

        // 780 obf: g._pjr
        method_6624: (arg0: number) => number;

        // 780 obf: g._pjt
        method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 780 obf: g._pju
        method_6626: (arg0: number, arg1: number) => number | undefined;

        // 780 obf: g._glw
        getFaceCount: () => number;

        // 780 obf: g._glj
        getVertexCount: () => number;

        // 780 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 780 obf: g._glu
        method_6627: (arg0: number, arg1: unknown[]) => unknown;

        // 780 obf: g._bib
        method_6538: (arg0: number) => number | undefined;

        // 780 obf: g._gls
        method_6628: (arg0: number) => boolean;

        // 780 obf: g._gmk
        method_6629: (arg0: {
            method_6534: () => boolean;
            method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 780 obf: g.eog.m
let method_6943: (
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
// 780 obf: g.eog.o
let method_6944: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 780 obf: g.eog.i
let method_6945: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// 780 obf: g.eog.l
const field_9301 = 1;
// 780 obf: g.eog.n
const field_9302 = 2;
// 780 obf: g.eog.g
const field_9303 = 3;
// 780 obf: g.eog.k
const field_9304 = new Float32Array(3);
// 780 obf: g.eog.r
const field_9305 = new Float32Array(3);
// 780 obf: g.eog.p
const field_9306 = new Float32Array(3);
// 780 obf: g.eog.j
const field_9307 = new Float32Array(4);
// 780 obf: g.eog.q
const field_9308 = new Float32Array(4);
// 780 obf: g.eog.b
const field_9309 = mat4_.create();
// 780 obf: g.eog.h
const field_9310 = mat4_.create();
// 780 obf: g.eog.a
const field_9311 = new Array<unknown>(3);
// 780 obf: g.eog
class ModelRT7Impl {
    // 780 obf: g.eog._bi
    field_8362: {
        isDepthTextureSupported: () => unknown;
        method_6658: () => unknown;
        setBlendState: (arg0: boolean) => void;
        disableDepthMask: () => void;
        enableDepthMask: () => void;
        method_6659: () => void;
        method_6309: () => void;
    };
    // 780 obf: g.eog._lku
    field_8701: boolean;
    // 780 obf: g.eog._lkv
    field_8702: boolean;
    // 780 obf: g.eog._lkx
    field_8703: {
        // 780 obf: g._gmv
        method_6530: () => number;

        // 780 obf: g._pkb
        method_6615: (arg0: number) => number;

        // 780 obf: g._pkd
        method_6616: (arg0: number) => number;

        // 780 obf: g._pki
        method_6617: (arg0: number) => number | undefined;

        // 780 obf: g._pkk
        method_6618: (arg0: number) => number | undefined;

        // 780 obf: g._pkl
        method_6619: (arg0: number) => number | undefined;

        // 780 obf: g._pkf
        method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 780 obf: g._gmo
        method_6548: (arg0: number) => number;

        // 780 obf: g._pkg
        method_6621: (arg0: number) => number | undefined;

        // 780 obf: g._dmh
        method_6622: () => number;

        // 780 obf: g._pjo
        method_6623: (arg0: number) => number;

        // 780 obf: g._pjr
        method_6624: (arg0: number) => number;

        // 780 obf: g._pjt
        method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 780 obf: g._pju
        method_6626: (arg0: number, arg1: number) => number | undefined;

        // 780 obf: g._glw
        getFaceCount: () => number;

        // 780 obf: g._glj
        getVertexCount: () => number;

        // 780 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 780 obf: g._glu
        method_6627: (arg0: number, arg1: unknown[]) => unknown;

        // 780 obf: g._bib
        method_6538: (arg0: number) => number | undefined;

        // 780 obf: g._gls
        method_6628: (arg0: number) => boolean;

        // 780 obf: g._gmk
        method_6629: (arg0: {
            method_6534: () => boolean;
            method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
        }) => unknown;
    } | null;
    // 780 obf: g.eog._das
    field_8704: unknown;
    // 780 obf: g.eog._cac
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 780 obf: g.eog._lkz
    field_8705: unknown;
    // 780 obf: g.eog._lla
    field_8706: EffectList;
    // 780 obf: g.eog._llc
    field_8707: unknown;
    // 780 obf: g.eog._lld
    field_8708: EffectList;
    // 780 obf: g.eog._lle
    field_8709: boolean;
    // 780 obf: g.eog._llg
    aabbUpdated: boolean;
    // 780 obf: g.eog._daw
    aabb: {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_6159: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: AssetTransferBuffer) => void;
    } | null;
    // 780 obf: g.eog._hwe
    method_6568: boolean;
    // 780 obf: g.eog._hoh
    field_8666: { isModifiesAlpha: () => boolean } | undefined;
    // 780 obf: g.eog._llh
    billboard: null;
    // 780 obf: g.eog._bzy
    field_8710: null;
    // 780 obf: g.eog._bzz
    field_8711: boolean;
    // 780 obf: g.eog._llj
    destroyed: boolean;
    // 780 obf: g.eog._llk
    particleEmitter: ModelParticleSource[] | undefined;
    // 780 obf: g.eog._llm
    field_8712: number;
    // 780 obf: g.eog._lln
    field_8713: number | undefined;
    // 780 obf: g.eog._internal_llo
    _internal_llo: GeometryBatch[] | undefined;
    // 780 obf: g.eog._llp
    field_8714: number | undefined;
    // 780 obf: g.eog._internal_llq
    _internal_llq: number | undefined;
    // 780 obf: g.eog._internal_llr
    _internal_llr: number;
    // 780 obf: g.eog._internal_llt
    _internal_llt: BillboardBatch[] | undefined;
    // 780 obf: g.fnv._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 780 obf: g.fnv._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 780 obf: g.fnv._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 780 obf: g.fnv._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 780 obf: g.fnv._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 780 obf: g.fnv._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 780 obf: g.fnv._qco
    trackerResourceID: number | undefined;
    // 780 obf: g.fnv._qcp
    referenceCount!: number;
    // 780 obf: g.fnv._hqj
    entityType!: number;

    // 780 obf: g.eog.<init>
    constructor(
        arg0?: {
            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pki
            method_6617: (arg0: number) => number | undefined;

            // 780 obf: g._pkk
            method_6618: (arg0: number) => number | undefined;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number | undefined;

            // 780 obf: g._pkf
            method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._gmo
            method_6548: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number | undefined;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjr
            method_6624: (arg0: number) => number;

            // 780 obf: g._pjt
            method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._pju
            method_6626: (arg0: number, arg1: number) => number | undefined;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 780 obf: g._glu
            method_6627: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => number | undefined;

            // 780 obf: g._gls
            method_6628: (arg0: number) => boolean;

            // 780 obf: g._gmk
            method_6629: (arg0: {
                method_6534: () => boolean;
                method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pki
            method_6617: (arg0: number) => number | undefined;

            // 780 obf: g._pkk
            method_6618: (arg0: number) => number | undefined;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number | undefined;

            // 780 obf: g._pkf
            method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._gmo
            method_6548: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number | undefined;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjr
            method_6624: (arg0: number) => number;

            // 780 obf: g._pjt
            method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._pju
            method_6626: (arg0: number, arg1: number) => number | undefined;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 780 obf: g._glu
            method_6627: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => number | undefined;

            // 780 obf: g._gls
            method_6628: (arg0: number) => boolean;

            // 780 obf: g._gmk
            method_6629: (arg0: {
                method_6534: () => boolean;
                method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
            }) => unknown;
        },
        arg2?: typeof ModelRT7Impl.prototype.field_8362,
        arg3?: unknown,
        arg4?: {
            // 780 obf: g._lly
            method_6630: () => boolean;

            // 780 obf: g._llx
            method_6631: () => { serialize: () => unknown };

            // 780 obf: g._euq
            getAABB: () => Float32Array;

            // 780 obf: g._lme
            method_6632: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: g._lmg
            method_6633: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: g._lmb
            method_6634: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6631: () => TextureAtlasesInfo | undefined;
            method_6634: () => ModelParticleSource[] | undefined;
            method_6632: () => unknown[];
            method_6636: () => number | undefined;
            method_6633: () => unknown[];
        }[],
        arg6?: {
            // 780 obf: g._cac
            textureAtlasesInfo: unknown;
            // 780 obf: g._lnc
            field_8700: unknown;
            // 780 obf: g._internal_llo
            _internal_llo: unknown[];
            // 780 obf: g._internal_llt
            _internal_llt: unknown[];
            // 780 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: AssetTransferBuffer,
        arg9?: unknown
    ) {
        this.field_8362 = arg2 as {
            isDepthTextureSupported: () => unknown;
            method_6658: () => unknown;
            setBlendState: (arg0: boolean) => void;
            disableDepthMask: () => void;
            enableDepthMask: () => void;
            method_6659: () => void;
            method_6309: () => void;
        };
        this.field_8701 = true;
        this.field_8702 = false;
        this.field_8703 = null;
        this.field_8704 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_8705 = undefined;
        this.field_8706 = new EffectList();
        this.field_8707 = undefined;
        this.field_8708 = new EffectList();
        this.field_8709 = false;
        this.aabbUpdated = false;
        this.aabb = null;
        this.method_6568 = false;
        this.field_8666 = undefined;
        this.billboard = null;
        this.field_8710 = null;
        this.field_8711 = false;
        this.destroyed = false;
        this.particleEmitter = undefined;
        this.field_8712 = 0;
        this.field_8713 = undefined;
        this._internal_llo = undefined;
        this.field_8714 = 0;
        this._internal_llq = 0;
        this._internal_llr = 0;
        this._internal_llt = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 780 obf: g.eog._bg
    init(
        arg0?: {
            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pki
            method_6617: (arg0: number) => number | undefined;

            // 780 obf: g._pkk
            method_6618: (arg0: number) => number | undefined;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number | undefined;

            // 780 obf: g._pkf
            method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._gmo
            method_6548: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number | undefined;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjr
            method_6624: (arg0: number) => number;

            // 780 obf: g._pjt
            method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._pju
            method_6626: (arg0: number, arg1: number) => number | undefined;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 780 obf: g._glu
            method_6627: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => number | undefined;

            // 780 obf: g._gls
            method_6628: (arg0: number) => boolean;

            // 780 obf: g._gmk
            method_6629: (arg0: {
                method_6534: () => boolean;
                method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pki
            method_6617: (arg0: number) => number | undefined;

            // 780 obf: g._pkk
            method_6618: (arg0: number) => number | undefined;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number | undefined;

            // 780 obf: g._pkf
            method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._gmo
            method_6548: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number | undefined;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjr
            method_6624: (arg0: number) => number;

            // 780 obf: g._pjt
            method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._pju
            method_6626: (arg0: number, arg1: number) => number | undefined;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 780 obf: g._glu
            method_6627: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => number | undefined;

            // 780 obf: g._gls
            method_6628: (arg0: number) => boolean;

            // 780 obf: g._gmk
            method_6629: (arg0: {
                method_6534: () => boolean;
                method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 780 obf: g._lly
            method_6630: () => boolean;

            // 780 obf: g._llx
            method_6631: () => { serialize: () => unknown };

            // 780 obf: g._euq
            getAABB: () => Float32Array;

            // 780 obf: g._lme
            method_6632: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: g._lmg
            method_6633: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: g._lmb
            method_6634: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6631: () => TextureAtlasesInfo | undefined;
            method_6634: () => ModelParticleSource[] | undefined;
            method_6632: () => unknown[];
            method_6636: () => number | undefined;
            method_6633: () => unknown[];
        }[],
        arg6?: {
            // 780 obf: g._cac
            textureAtlasesInfo: unknown;
            // 780 obf: g._lnc
            field_8700: unknown;
            // 780 obf: g._internal_llo
            _internal_llo: unknown[];
            // 780 obf: g._internal_llt
            _internal_llt: unknown[];
            // 780 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: AssetTransferBuffer,
        arg8?: unknown
    ): void;
    init(
        this: ModelRT7,
        arg0?: {
            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pki
            method_6617: (arg0: number) => number | undefined;

            // 780 obf: g._pkk
            method_6618: (arg0: number) => number | undefined;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number | undefined;

            // 780 obf: g._pkf
            method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._gmo
            method_6548: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number | undefined;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjr
            method_6624: (arg0: number) => number;

            // 780 obf: g._pjt
            method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._pju
            method_6626: (arg0: number, arg1: number) => number | undefined;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 780 obf: g._glu
            method_6627: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => number | undefined;

            // 780 obf: g._gls
            method_6628: (arg0: number) => boolean;

            // 780 obf: g._gmk
            method_6629: (arg0: {
                method_6534: () => boolean;
                method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pki
            method_6617: (arg0: number) => number | undefined;

            // 780 obf: g._pkk
            method_6618: (arg0: number) => number | undefined;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number | undefined;

            // 780 obf: g._pkf
            method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._gmo
            method_6548: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number | undefined;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjr
            method_6624: (arg0: number) => number;

            // 780 obf: g._pjt
            method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._pju
            method_6626: (arg0: number, arg1: number) => number | undefined;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 780 obf: g._glu
            method_6627: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => number | undefined;

            // 780 obf: g._gls
            method_6628: (arg0: number) => boolean;

            // 780 obf: g._gmk
            method_6629: (arg0: {
                method_6534: () => boolean;
                method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 780 obf: g._lly
            method_6630: () => unknown;

            // 780 obf: g._llx
            method_6631: () => { serialize: () => unknown };

            // 780 obf: g._euq
            getAABB: () => Float32Array;

            // 780 obf: g._lme
            method_6632: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: g._lmg
            method_6633: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: g._lmb
            method_6634: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6631: () => TextureAtlasesInfo | undefined;
            method_6634: () => ModelParticleSource[] | undefined;
            method_6632: () => unknown[];
            method_6636: () => number | undefined;
            method_6633: () => unknown[];
        }[],
        arg6?: {
            // 780 obf: g._cac
            textureAtlasesInfo: unknown;
            // 780 obf: g._lnc
            field_8700: unknown;
            // 780 obf: g._internal_llo
            _internal_llo: unknown[];
            // 780 obf: g._internal_llt
            _internal_llt: unknown[];
            // 780 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: AssetTransferBuffer,
        arg8?: unknown
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_6942.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_6942.call(this, arg1);
            }

            method_6941.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_6942.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_6942.call(this, arg1, arg3);
            }

            method_6941.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.aabb = (AABB as ((arg0: { field_8180: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                field_8180: arg6.field_8700
            }) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6159: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_8712 = arg6._internal_llo.length;
            this._internal_llo = new Array<GeometryBatch>(this.field_8712);
            for (let var1 = 0; var1 < this.field_8712; var1++) {
                this._internal_llo[var1] = new (
                    GeometryBatch as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: unknown
                    ) => GeometryBatch) &
                        typeof GeometryBatch
                )(undefined, undefined, undefined, undefined, arg6._internal_llo[var1]);
            }
            this._internal_llr = arg6._internal_llt.length;
            this._internal_llt = new Array<BillboardBatch>(this._internal_llr);
            for (let var2 = 0; var2 < this._internal_llr; var2++) {
                this._internal_llt[var2] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, arg6._internal_llt[var2], undefined);
            }
            this.particleEmitter = arg6.particleEmitter as ModelParticleSource[] | undefined;
            if (this.particleEmitter !== undefined) {
                for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                    this.particleEmitter[var3] = new ModelParticleSource(
                        this.particleEmitter[var3] as {
                            // 780 obf: g._drz
                            field_8543?: number;
                            // 780 obf: g._cbl
                            vertexA?: unknown;
                            // 780 obf: g._cbm
                            vertexB?: unknown;
                            // 780 obf: g._cbn
                            vertexC?: unknown;
                            // 780 obf: g._dsb
                            field_8544?: number;
                            // 780 obf: g._dax
                            serialisedPacket?: AssetTransferBuffer;
                        }
                    );
                }
            }
            method_6941.call(this);
        } else if (arg7 !== undefined) {
            this.field_8712 = arg7.g1();
            this._internal_llo = new Array<GeometryBatch>(this.field_8712);
            for (let var4 = 0; var4 < this.field_8712; var4++) {
                this._internal_llo[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this._internal_llr = arg7.g1();
            this._internal_llt = new Array<BillboardBatch>(this._internal_llr);
            for (let var5 = 0; var5 < this._internal_llr; var5++) {
                this._internal_llt[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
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
                    _internal_llu: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_8712; var9++) {
                        (this._internal_llo[var9].method_6578 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this._internal_llr; var10++) {
                        (this._internal_llt[var10].method_6578 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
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
                method_6159: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            method_6941.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_6630()) {
                throw new Error('2624 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_6631().serialize()
            );
            this.aabb = AABB(arg4.getAABB()) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6159: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_6632();
            this.field_8712 = var11.length;
            this._internal_llo = new Array<GeometryBatch>(this.field_8712);
            for (let var12 = 0; var12 < this.field_8712; var12++) {
                this._internal_llo[var12] = new (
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
            const var13 = arg4.method_6633();
            this._internal_llr = var13.length;
            this._internal_llt = new Array<BillboardBatch>(this._internal_llr);
            for (let var14 = 0; var14 < this._internal_llr; var14++) {
                this._internal_llt[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_6634();
            if (var15 !== undefined) {
                this.particleEmitter = method_6945(var15);
            }
            method_6941.call(this);
        } else if (arg5 !== undefined) {
            this._internal_llo = new Array<GeometryBatch>(0);
            this._internal_llt = new Array<BillboardBatch>(0);
            this.aabb = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6159: () => unknown;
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
                    // 780 obf: g._euq
                    getAABB: () => unknown;

                    // 780 obf: g._llx
                    method_6631: () => TextureAtlasesInfo | undefined;

                    // 780 obf: g._lmb
                    method_6634: () => ModelParticleSource[] | undefined;

                    // 780 obf: g._lme
                    method_6632: () => unknown[];

                    // 780 obf: g._llw
                    method_6636: () => number | undefined;

                    // 780 obf: g._lmg
                    method_6633: () => unknown[];
                } = arg5[var17];
                this.aabb!.addBox(var18.getAABB());
                (this.textureAtlasesInfo.method_6499 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_6499)(
                    var18.method_6631()
                );
                const var19 = var18.method_6634();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_6632();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this._internal_llo.length; var24++) {
                        const var25 = this._internal_llo[var24];
                        if (!(var25.method_6570 as ((arg0: typeof var22) => boolean) & typeof var25.method_6570)(var22)) {
                            continue;
                        }
                        (var25.method_6567 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_6567)(
                            var22,
                            var18.method_6636()
                        );
                        var23 = true;
                        break;
                    }
                    if (!var23) {
                        this._internal_llo.push(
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_6636())
                        );
                        this.field_8712++;
                    }
                }
                const var26 = var18.method_6633();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this._internal_llt.length; var30++) {
                        const var31 = this._internal_llt[var30];
                        if (!(var31.method_6570 as ((arg0: typeof var28) => boolean) & typeof var31.method_6570)(var28)) {
                            continue;
                        }
                        (var31.method_6567 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_6567)(
                            var28,
                            var18.method_6636()
                        );
                        var29 = true;
                        break;
                    }
                    if (!var29) {
                        this._internal_llt.push(
                            new (
                                BillboardBatch as (new (
                                    arg0: undefined,
                                    arg1: typeof var28,
                                    arg2: undefined,
                                    arg3: unknown
                                ) => BillboardBatch) &
                                    typeof BillboardBatch
                            )(undefined, var28, undefined, var18.method_6636())
                        );
                        this._internal_llr++;
                    }
                }
            }
            for (let var32 = 0; var32 < this._internal_llo.length; var32++) {
                this._internal_llo[var32].method_6571();
            }
            for (let var33 = 0; var33 < this._internal_llt.length; var33++) {
                this._internal_llt[var33].method_6571();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 780 obf: g._euq
                        getAABB: () => unknown;

                        // 780 obf: g._llx
                        method_6631: () => TextureAtlasesInfo | undefined;

                        // 780 obf: g._lmb
                        method_6634: () => ModelParticleSource[] | undefined;

                        // 780 obf: g._lme
                        method_6632: () => unknown[];

                        // 780 obf: g._llw
                        method_6636: () => number | undefined;

                        // 780 obf: g._lmg
                        method_6633: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_6634();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.field_8544 = var36.method_6636();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.useTextures();
            method_6941.call(this);
        } else {
            throw new Error('2625 ');
        }
    }

    // 780 obf: g.eog._llv
    method_6637(arg0: typeof ModelRT7Impl.prototype.field_8362): void {
        this.field_8362 = arg0;
    }

    // 780 obf: g.eog._llw
    method_6636(): unknown {
        return this.field_8704;
    }

    // 780 obf: g.eog._llx
    method_6631(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 780 obf: g.eog._euq
    getAABB(): unknown {
        return this.aabb;
    }

    // 780 obf: g.eog._lly
    method_6630(): boolean {
        return this.field_8711;
    }

    // 780 obf: g.eog._lma
    method_6638(): boolean {
        return this.destroyed;
    }

    // 780 obf: g.eog._lmb
    method_6634(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 780 obf: g.eog._lmd
    method_6639(): number {
        return this.field_8712 + this._internal_llr;
    }

    // 780 obf: g.eog._lme
    method_6632(): GeometryBatch[] | undefined {
        return this._internal_llo;
    }

    // 780 obf: g.eog._lmg
    method_6633(): BillboardBatch[] | undefined {
        return this._internal_llt;
    }

    // 780 obf: g.eog._lmh
    method_6640(): boolean {
        return this.field_8712 + this._internal_llr === 0 && this.particleEmitter === undefined;
    }

    // 780 obf: g.eog._lmi
    method_6641(): void;
    method_6641(this: ModelRT7): void {
        this.field_8701 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_8703);
    }

    // 780 obf: g.eog._lmk
    method_6642(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number | undefined;

            // 780 obf: g._pki
            method_6617: (arg0: number) => number | undefined;

            // 780 obf: g._pkk
            method_6618: (arg0: number) => number | undefined;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number | undefined;

            // 780 obf: g._pkf
            method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._gmo
            method_6548: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number | undefined;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjr
            method_6624: (arg0: number) => number;

            // 780 obf: g._pjt
            method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 780 obf: g._pju
            method_6626: (arg0: number, arg1: number) => number | undefined;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 780 obf: g._glu
            method_6627: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => number | undefined;

            // 780 obf: g._gls
            method_6628: (arg0: number) => boolean;

            // 780 obf: g._gmk
            method_6629: (arg0: {
                method_6534: () => boolean;
                method_6535: (arg0: number) => { getMaterialID: unknown; method_6231: unknown };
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
                    (var4.method_6573 as ((arg0: typeof arg3) => void) & typeof var4.method_6573)(arg3);
                }
            }
        }
        return var1;
    }

    // 780 obf: g.eog.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_8711) {
            throw new Error('2627 ');
        }
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            this._internal_llo![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this._internal_llr; var2++) {
            this._internal_llt![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.aabb!.transform(arg0);
    }

    // 780 obf: g.eog.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_8711) {
            throw new Error('2628 ');
        }
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            this._internal_llo![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this._internal_llr; var2++) {
            this._internal_llt![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.aabb!.translate(arg0);
    }

    // 780 obf: g.eog.rotate
    rotate(arg0: unknown, arg1: unknown): void;
    rotate(this: ModelRT7, arg0: number[] | Float32Array, arg1: boolean): void {
        if (this.field_8711) {
            throw new Error('2629 ');
        }
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            this._internal_llo![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this._internal_llr; var2++) {
            this._internal_llt![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.toMat4(arg0, field_9309);
        this.aabb!.transform(field_9309);
    }

    // 780 obf: g.eog._dsg
    zoneAngle(arg0: number, arg1: unknown): void;
    zoneAngle(this: ModelRT7, arg0: number, arg1: boolean): void {
        if (this.field_8711) {
            throw new Error('2630 ');
        }
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            this._internal_llo![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this._internal_llr; var2++) {
            this._internal_llt![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4_.identity(field_9309);
        mat4_.rotateY(field_9309, (Math.PI * 2 * arg0) / 4);
        this.aabb!.transform(field_9309);
    }

    // 780 obf: g.eog._hwp
    method_6577(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_8711) {
            throw new Error('2631 ');
        }
        const var1 = this.aabb!.getMaxPoint()[1];
        const var2 = this.aabb!.getHeight();
        for (let var3 = 0; var3 < this.field_8712; var3++) {
            (
                this._internal_llo![var3].method_6577 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_6943
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_6943);
        }
        for (let var4 = 0; var4 < this._internal_llr; var4++) {
            (
                this._internal_llt![var4].method_6577 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_6943
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_6943);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_6438().field_8546;
                var6[1] = method_6943(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_6439().field_8546;
                var7[1] = method_6943(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_6440().field_8546;
                var8[1] = method_6943(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 780 obf: g.eog._lmm
    method_6643(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
            field_9304[0] = field_9304[2] = 0;
            field_9304[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4_.identity();
            }
            mat4_.translate(var1, field_9304);
        }
        return var1;
    }

    // 780 obf: g.eog._lmq
    method_6644(): boolean {
        if (this._internal_llr > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            if (this._internal_llo![var1].getAlphaMode() === AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: g.eog._lmr
    method_6645(): boolean {
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            if (this._internal_llo![var1].getAlphaMode() !== AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: g.eog._ccj
    uploadState(arg0: boolean): undefined {
        if (this.field_8711 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            (
                this._internal_llo![var1].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6658: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6659: () => void;
                    method_6309: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.uploadState
            )(this.field_8362);
        }
        for (let var2 = 0; var2 < this._internal_llr; var2++) {
            (
                this._internal_llt![var2].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6658: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6659: () => void;
                    method_6309: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.uploadState
            )(this.field_8362);
        }
        this.field_8711 = true;
    }

    // 780 obf: g.eog._lms
    method_6646(): boolean | undefined {
        if (!this.field_8701) {
            this.method_6641();
        }
        if (!this.field_8701) {
            return false;
        }
    }

    // 780 obf: g.eog._lmu
    method_6647(arg0: unknown): void {
        this.field_8666 = arg0 as { isModifiesAlpha: () => boolean } | undefined;
        if (this.field_8666 === null || !this.method_6568) {
            this.field_8666 = undefined;
        }
    }

    // 780 obf: g.eog._lmv
    method_6648(
        arg0: {
            // 780 obf: g._npc
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_8709 = false;
        const var1 = EffectManager.getEffectState();
        if (var1!.isEffectEnabled(EffectId.field_8379)) {
            const var2 = var1!.getEffect(EffectId.field_8379);
            if ((var2 as { method_6336: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_6336(arg1, this.aabb!.method_6159(), arg0.viewMatrix)) {
                this.field_8709 = true;
            }
        }
    }

    // 780 obf: g.eog._lmx
    method_6649(arg0?: number, arg1?: number[]): boolean {
        this.field_8714 = 0;
        this._internal_llq = this.field_8712;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_8666 !== undefined && this.field_8666.isModifiesAlpha())) {
                if (arg0 !== AlphaMode.BLENDED) {
                    return false;
                }
            } else if (arg0 === AlphaMode.BLENDED) {
                this.field_8714 = this.field_8713;
            } else {
                this._internal_llq = this.field_8713;
            }
        }
        return true;
    }

    // 780 obf: g.eog._cdh
    method_6650(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_8705 = ShaderType.MODEL_GEOMETRY;
        this.field_8706.enable(EffectType.field_8321);
        if (this.field_8362.isDepthTextureSupported()) {
            this.field_8706.enable(EffectType.field_8322);
        }
        if (this.field_8666 !== undefined) {
            this.field_8706.enable(EffectType.field_8315);
        }
        const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (var2.method_6359() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_8706.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_8706.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_8707 = ShaderType.MODEL_BILLBOARD;
            this.field_8708 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_8708.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_8709) {
                this.field_8708.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_8666 !== undefined) {
                this.field_8708.enable(EffectType.field_8316);
            }
        }
    }

    // 780 obf: g.eog._cdi
    method_6651(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_6654(arg0, arg1, arg2);
        this.field_8706.enable(EffectType.field_8312);
        this.field_8708.enable(EffectType.field_8312);
    }

    // 780 obf: g.eog._cdj
    method_6652(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_8705 = ShaderType.MODEL_GEOMETRY;
        this.field_8706.enable(EffectType.field_8320);
        this.field_8706.enable(EffectType.field_8321);
        if (this.field_8362.isDepthTextureSupported()) {
            this.field_8706.enable(EffectType.field_8322);
        }
        if (this.field_8666 !== undefined) {
            this.field_8706.enable(EffectType.field_8315);
        }
        const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_8706.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_8706.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_8707 = ShaderType.MODEL_BILLBOARD;
            this.field_8708 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_8708.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_8709) {
                this.field_8708.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_8666 !== undefined) {
                this.field_8708.enable(EffectType.field_8316);
            }
        }
    }

    // 780 obf: g.eog._cdl
    method_6653(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_8705 = ShaderType.MODEL_GEOMETRY;
        this.field_8706.enable(EffectType.field_8320);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_8706.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_8706.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (!arg1) {
            if (this.field_8666 !== undefined) {
                this.field_8706.enable(EffectType.field_8315);
            }
            if (arg2 && var1!.isEffectEnabled(EffectId.field_8314)) {
                this.field_8706.enable(EffectType.field_8314);
            }
        }
        if (arg0) {
            this.field_8707 = ShaderType.MODEL_BILLBOARD;
            this.field_8708 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_8708.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_8666 !== undefined) {
                this.field_8708.enable(EffectType.field_8316);
            }
        }
        this.field_8706.enable(EffectType.field_8326);
        this.field_8708.enable(EffectType.field_8326);
    }

    // 780 obf: g.eog._cdn
    method_6654(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_8705 = ShaderType.MODEL_GEOMETRY;
        this.field_8706.enable(EffectType.field_8320);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_8706.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_8706.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg1) {
            this.field_8706.enable(EffectType.field_8309);
        } else {
            this.field_8706.enable(EffectType.field_8310);
        }
        if (this.field_8709) {
            this.field_8706.enable(EffectType.DISTANCE_FOG);
        }
        if (!arg1) {
            const var2 = var1!.getEffect(EffectId.POINTLIGHT);
            if (var2.isEnabled() && (var2 as { method_6386: () => number }).method_6386() > 0) {
                this.field_8706.enable(EffectType.POINT_LIGHTING);
            }
            if (var1!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.field_8706.enable(EffectType.SHADOW_MAP);
                if (this.field_8362.isDepthTextureSupported()) {
                    this.field_8706.enable(EffectType.field_8322);
                }
                const var3 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_6211(this.field_8706, var3.method_6359());
            }
            if (this.field_8666 !== undefined) {
                this.field_8706.enable(EffectType.field_8315);
            }
            if (arg2 && var1!.isEffectEnabled(EffectId.field_8314)) {
                this.field_8706.enable(EffectType.field_8314);
            }
        }
        if (ReflectionManager.method_6473()) {
            this.field_8706.enable(EffectType.field_8317);
        }
        if (var1!.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            this.field_8706.enable(EffectType.LIGHT_SCATTERING);
        }
        if (arg0) {
            this.field_8707 = ShaderType.MODEL_BILLBOARD;
            this.field_8708 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_8708.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_8709) {
                this.field_8708.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_8666 !== undefined) {
                this.field_8708.enable(EffectType.field_8316);
            }
        }
    }

    // 780 obf: g.eog._cdt
    method_6579(
        arg0: unknown,
        arg1: {
            // 780 obf: g._npc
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
        this.method_6646();
        if (ReflectionManager.method_6474()) {
            return;
        }
        this.method_6647(arg4);
        this.method_6648(arg1, arg2);
        if (!this.method_6649(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_6301(EffectId.field_8383);
        const var3 = var1!.method_6301(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var1!.method_6301(EffectId.field_8312);
        const var5 = var1!.method_6301(EffectId.field_8385);
        const var6 = var1!.method_6301(EffectId.field_8326);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this._internal_llr > 0 && (arg6 === undefined || arg6 === AlphaMode.BLENDED);
        this.field_8706.reset();
        this.field_8708.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_6650(var7);
        } else if (var4) {
            this.method_6651(var7, arg5, arg8);
        } else if (var5) {
            this.method_6652(var7);
        } else if (var6) {
            this.method_6653(var7, arg5, arg8);
        } else {
            this.method_6654(var7, arg5, arg8);
            if (this.field_8362.method_6658()) {
                this.field_8706.enable(EffectType.field_8312);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_8714; var9! < this._internal_llq!; var9!++) {
            var8 =
                +var8 &
                +(
                    this._internal_llo![var9!].method_6579 as ((
                        arg0_2: {
                            isDepthTextureSupported: () => unknown;
                            method_6658: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6659: () => void;
                            method_6309: () => void;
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
                        typeof GeometryBatch.prototype.method_6579
                )(
                    this.field_8362,
                    var1,
                    this.field_8705,
                    this.field_8706,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_8666,
                    arg9
                );
        }
        if (var7) {
            this.field_8362.setBlendState(true);
            this.field_8362.disableDepthMask();
            for (let var10: number | undefined = 0; var10 < this._internal_llr; var10++) {
                var8 =
                    +var8 &
                    +(
                        this._internal_llt![var10].method_6579 as ((
                            arg0: {
                                isDepthTextureSupported: () => unknown;
                                method_6658: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                disableDepthMask: () => void;
                                enableDepthMask: () => void;
                                method_6659: () => void;
                                method_6309: () => void;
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
                            typeof BillboardBatch.prototype.method_6579
                    )(
                        this.field_8362,
                        var1,
                        this.field_8707,
                        this.field_8708,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_8666,
                        arg9
                    );
            }
            this.field_8362.enableDepthMask();
        }
        this.field_8362.method_6659();
        this.field_8362.method_6309();
        return var8;
    }

    // 780 obf: g.eog._cdp
    gatherDrawCommands(
        arg0: {
            // 780 obf: g._bzd
            isDrawGathering: (arg0: number) => unknown;
            // 780 obf: g._gyr
            drawRenderPassType: number;

            // 780 obf: g._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: {
            // 780 obf: g._npc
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
        this.method_6646();
        if (ReflectionManager.method_6474()) {
            return;
        }
        this.method_6647(arg5);
        this.method_6648(arg2, arg3);
        if (!this.method_6649(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_6301(EffectId.field_8383);
        const var3 = var1!.method_6301(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var1!.method_6301(EffectId.field_8312);
        const var5 = var1!.method_6301(EffectId.field_8385);
        const var6 = var1!.method_6301(EffectId.field_8326);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this._internal_llr > 0 && (arg7 === undefined || arg7 === AlphaMode.BLENDED);
        this.field_8706.reset();
        this.field_8708.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_6650(var7);
        } else if (var4) {
            this.method_6651(var7, arg6, arg9);
        } else if (var5) {
            this.method_6652(var7);
        } else if (var6) {
            this.method_6653(var7, arg6, arg9);
        } else {
            this.method_6654(var7, arg6, arg9);
            if (this.field_8362.method_6658()) {
                this.field_8706.enable(EffectType.field_8312);
            }
        }

        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_6655(arg0, var7, arg0.drawRenderPassType, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8326 && arg0.isDrawGathering(RenderPassType.field_8326)) {
            this.field_8706.reset();
            this.field_8708.reset();
            this.method_6653(var7, arg6, arg9);
            this.method_6655(arg0, var7, RenderPassType.field_8326, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8385 && arg0.isDrawGathering(RenderPassType.field_8385)) {
            this.field_8706.reset();
            this.field_8708.reset();
            this.method_6652(var7);
            this.method_6655(arg0, var7, RenderPassType.field_8385, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8312 && arg0.isDrawGathering(RenderPassType.field_8312)) {
            var7 = false;
            this.field_8706.reset();
            this.field_8708.reset();
            this.method_6651(var7, arg6, arg9);
            this.method_6655(arg0, var7, RenderPassType.field_8312, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_8362.method_6659();
    }

    // 780 obf: g.eog._cdq
    method_6655(
        arg0: {
            // 780 obf: g._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: number,
        arg3: {
            // 780 obf: g._npc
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
        this.field_8706.copyState(var2);
        for (let var3: number | undefined = this.field_8714; var3! < this._internal_llq!; var3!++) {
            const var4: unknown = (
                this._internal_llo![var3!].gatherDrawCommands as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        isDepthTextureSupported: () => unknown;
                        method_6658: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        disableDepthMask: () => void;
                        enableDepthMask: () => void;
                        method_6659: () => void;
                        method_6309: () => void;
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
                this.field_8362,
                var1,
                this.field_8705,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_8666,
                arg8
            );
            arg0.append2(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.reset();
            this.field_8708.copyState(var5);
            for (let var6: number | undefined = 0; var6 < this._internal_llr; var6++) {
                const var7: unknown = (
                    this._internal_llt![var6].gatherDrawCommands as ((
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            isDepthTextureSupported: () => unknown;
                            method_6658: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6659: () => void;
                            method_6309: () => void;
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
                    this.field_8362,
                    var1,
                    this.field_8707,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_8666,
                    arg8
                );
                arg0.append2(arg2, var7);
            }
        }
    }

    // 780 obf: g.eog._lmz
    method_6656(
        arg0: {
            // 780 obf: g._lab
            method_6635: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 780 obf: g._rh
                  method_6559: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_6568) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_6441()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_6438();
            const var8 = var5.method_6439();
            const var9 = var5.method_6440();
            vec3.set(var7.field_8546, field_9304);
            vec3.set(var8.field_8546, field_9305);
            vec3.set(var9.field_8546, field_9306);
            if (arg2 !== undefined) {
                if (var7.field_8545 !== undefined) {
                    var1 = arg2.method_6559(null, var7.field_8545, field_9310);
                    mat4_.method_6154(var1 as number[] | Float32Array<ArrayBufferLike>, field_9304);
                }
                if (var8.field_8545 !== undefined) {
                    if (var8.field_8545 === var7.field_8545) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_6559(null, var8.field_8545, field_9310);
                    }
                    mat4_.method_6154(var2 as number[] | Float32Array<ArrayBufferLike>, field_9305);
                }
                if (var9.field_8545 !== undefined) {
                    if (var9.field_8545 === var7.field_8545) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_6559(null, var9.field_8545, field_9310);
                    }
                    mat4_.method_6154(var3 as number[] | Float32Array<ArrayBufferLike>, field_9306);
                }
            }
            mat4_.multiplyVec3(arg1, field_9304);
            mat4_.multiplyVec3(arg1, field_9305);
            mat4_.multiplyVec3(arg1, field_9306);
            arg0.method_6635(this.particleEmitter[var4], field_9304, field_9305, field_9306, arg4);
        }
    }

    // 780 obf: g.eog._lna
    method_6657(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.texturesReady();
    }

    // 780 obf: g.eog._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        _internal_llo: unknown[];
        _internal_llt: unknown[];
        particleEmitter: unknown[] | undefined;
        textureAtlasesInfo: unknown;
        field_8700: unknown;
    } {
        if (this.field_8711) {
            throw new Error('2632 ');
        }
        if (this.destroyed) {
            throw new Error('2633 ');
        }
        const var1 = {
            _internal_llo: new Array<unknown>(this._internal_llo!.length),
            _internal_llt: new Array<unknown>(this._internal_llt!.length),
            particleEmitter: method_6944(this.particleEmitter),
            textureAtlasesInfo:
                this.textureAtlasesInfo === undefined
                    ? undefined
                    : (this.textureAtlasesInfo.serialize as ((arg0: boolean) => unknown) & typeof this.textureAtlasesInfo.serialize)(false),
            field_8700: this.aabb!.serialize()
        };
        for (let var2 = 0; var2 < this.field_8712; var2++) {
            var1._internal_llo[var2] = this._internal_llo![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this._internal_llr; var3++) {
            var1._internal_llt[var3] = this._internal_llt![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 780 obf: g.eog._dsf
    serializeToPacket(arg0: AssetTransferBuffer): void {
        if (this.field_8711) {
            throw new Error('2634 ');
        }
        if (this.destroyed) {
            throw new Error('2635 ');
        }
        arg0.p1(this._internal_llo!.length);
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            (this._internal_llo![var1].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.p1(this._internal_llt!.length);
        for (let var2 = 0; var2 < this._internal_llr; var2++) {
            (this._internal_llt![var2].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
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

    // 780 obf: g.eog._kb
    destroy(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (let var1 = 0; var1 < this.field_8712; var1++) {
            (
                this._internal_llo![var1].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6658: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6659: () => void;
                    method_6309: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.destroy
            )(this.field_8362);
        }
        for (let var2 = 0; var2 < this._internal_llr; var2++) {
            (
                this._internal_llt![var2].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6658: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6659: () => void;
                    method_6309: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.destroy
            )(this.field_8362);
        }
        this.particleEmitter = undefined;
        this.destroyed = true;
    }

    // 780 obf: g.eog._cak
    getVboMemoryUsage(): number {
        if (this.field_8711) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_8712; var2++) {
                var1 += this._internal_llo![var2].method_6569();
            }
            for (let var3 = 0; var3 < this._internal_llr; var3++) {
                var1 += this._internal_llt![var3].method_6569();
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
        Object.defineProperty(this.prototype, 'field_8141', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: g.eog.c
method_6941 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_8712);
    this.field_8713 = this.method_6642(this._internal_llo, var1, this.field_8712);
    this._internal_llo = var1;
    for (let var2 = 0; var2 < this.field_8712; var2++) {
        if (this._internal_llo[var2].method_6568()) {
            this.method_6568 = true;
            break;
        }
    }
    if (!this.method_6568) {
        for (let var3 = 0; var3 < this._internal_llr; var3++) {
            if (this._internal_llt![var3].method_6568()) {
                this.method_6568 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_6151 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_8339
    );
};

// 780 obf: g.eog.e
method_6942 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 780 obf: g._gmv
        method_6530: () => number;

        // 780 obf: g._pkb
        method_6615: (arg0: number) => number;

        // 780 obf: g._pkd
        method_6616: (arg0: number) => number;

        // 780 obf: g._pki
        method_6617: (arg0: number) => number | undefined;

        // 780 obf: g._pkk
        method_6618: (arg0: number) => number | undefined;

        // 780 obf: g._pkl
        method_6619: (arg0: number) => number | undefined;

        // 780 obf: g._pkf
        method_6620: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 780 obf: g._gmo
        method_6548: (arg0: number) => number;

        // 780 obf: g._pkg
        method_6621: (arg0: number) => number | undefined;

        // 780 obf: g._dmh
        method_6622: () => number;

        // 780 obf: g._pjo
        method_6623: (arg0: number) => number;

        // 780 obf: g._pjr
        method_6624: (arg0: number) => number;

        // 780 obf: g._pjt
        method_6625: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 780 obf: g._pju
        method_6626: (arg0: number, arg1: number) => number | undefined;

        // 780 obf: g._glw
        getFaceCount: () => number;

        // 780 obf: g._glj
        getVertexCount: () => number;

        // 780 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 780 obf: g._glu
        method_6627: (arg0: number, arg1: unknown[]) => unknown;

        // 780 obf: g._bib
        method_6538: (arg0: number) => number | undefined;

        // 780 obf: g._gls
        method_6628: (arg0: number) => boolean;

        // 780 obf: g._gmk
        method_6629: (arg0: {
            method_6534: () => boolean;
            method_6535: (arg0: number) => { getMaterialID: () => number; method_6231: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_8703 = arg0;

    if (!MaterialManager.hasMaterials() || !BillboardManager.method_6534()) {
        this.field_8701 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this._internal_llr = 0;
    this._internal_llt = new Array<BillboardBatch>(0);
    const var3 = arg0.method_6530();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_6535(arg0.method_6615(var4));
        const var6 = MaterialManager.getMaterial(var5!.getMaterialID());
        if (var5!.method_6231()) {
            var2[arg0.method_6616(var4)] = true;
        }
        const var7 = arg0.method_6617(var4);
        var1 = arg0.method_6618(var4);
        const var8 = arg0.method_6619(var4);
        const var9 = (Billboard as ((arg0: unknown) => Billboard) & typeof Billboard)({
            field_8619: var5,
            vertexA: arg0.method_6620(var4, 0),
            vertexB: arg0.method_6620(var4, 1),
            vertexC: arg0.method_6620(var4, 2),
            field_8620: arg0.method_6548(arg0.method_6616(var4)),
            field_8545: var7,
            field_8622: var1,
            field_8623: var8,
            field_8621: arg0.method_6621(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this._internal_llr; var11++) {
            var10 = (
                this._internal_llt[var11].method_6604 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_6604
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this._internal_llt[this._internal_llr] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this._internal_llt[this._internal_llr].method_6604 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_6604
            )(var9, var6, var7, var1, var8);
            this._internal_llr++;
        }
    }
    const var12 = arg0.method_6622();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_6623(var13);
            const var15 = ParticleManager.method_6591(var14);
            if (var15.method_6231()) {
                var2[arg0.method_6624(var13)] = true;
            }
            const var16 = {
                field_8546: arg0.method_6625(var13, 0),
                field_8545: arg0.method_6626(var13, 0)
            };
            const var17 = {
                field_8546: arg0.method_6625(var13, 1),
                field_8545: arg0.method_6626(var13, 1)
            };
            const var18 = {
                field_8546: arg0.method_6625(var13, 2),
                field_8545: arg0.method_6626(var13, 2)
            };
            this.particleEmitter[var13] = new ModelParticleSource({
                field_8543: var14,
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
            if (var24 !== undefined && var24.method_6458()) {
                continue;
            }
        }
        const var26 = arg0.method_6627(var23, field_9311);
        var1 = arg0.method_6538(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_6628(var23)) {
            var27 = AlphaMode.BLENDED;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_6572 as (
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
            if (!(var20[var19].method_6572 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('2626 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_6629 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_6629>) & typeof arg0.method_6629
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(var30 as number[]) as
            TextureAtlasesInfo | undefined;
    }
    this.field_8712 = var19;
    this._internal_llo = new Array<GeometryBatch>(this.field_8712);
    this.field_8713 = (
        this.method_6642 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_6642
    )(var20, this._internal_llo, this.field_8712, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_8668: number[]; count: number }>(var22);
    for (let var33 = 0; var33 < this.field_8712; var33++) {
        (
            this._internal_llo[var33].method_6574 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_6574
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_8668[0] /= var35.count;
            var35.field_8668[1] /= var35.count;
            var35.field_8668[2] /= var35.count;
            vec3.normalize(var35.field_8668);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_8712; var38++) {
        (
            this._internal_llo[var38].method_6575 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_6575
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this._internal_llr; var39++) {
        (
            this._internal_llt[var39].method_6575 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_6575
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.aabb = AABB(var36, var37) as {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_6159: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: AssetTransferBuffer) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.aabb!.addPoint(var41.method_6438().field_8546);
            this.aabb!.addPoint(var41.method_6439().field_8546);
            this.aabb!.addPoint(var41.method_6440().field_8546);
        }
    }
    this.aabbUpdated = true;
    if (this.field_8362 !== undefined) {
        this.uploadState(true);
    }
    var31 = undefined;
    (var32 as { field_8668: number[]; count: number }[] | undefined) = undefined;
    this.field_8702 = true;
};

// 780 obf: g.eog.m
method_6943 = (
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

// 780 obf: g.eog.o
method_6944 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 780 obf: g.eog.i
method_6945 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 780 obf: g.eog
export const ModelRT7 = ModelRT7Impl as new (
    arg0?: {
        // 780 obf: g._gmv
        method_6530: () => number;

        // 780 obf: g._pkb
        method_6615: (arg0: number) => number;

        // 780 obf: g._pkd
        method_6616: (arg0: number) => number;

        // 780 obf: g._pki
        method_6617: (arg0: number) => unknown;

        // 780 obf: g._pkk
        method_6618: (arg0: number) => unknown;

        // 780 obf: g._pkl
        method_6619: (arg0: number) => unknown;

        // 780 obf: g._pkf
        method_6620: (arg0: number, arg1: number) => unknown;

        // 780 obf: g._gmo
        method_6548: (arg0: unknown) => unknown;

        // 780 obf: g._pkg
        method_6621: (arg0: number) => unknown;

        // 780 obf: g._dmh
        method_6622: () => number;

        // 780 obf: g._pjo
        method_6623: (arg0: number) => number;

        // 780 obf: g._pjr
        method_6624: (arg0: number) => number;

        // 780 obf: g._pjt
        method_6625: (arg0: number, arg1: number) => unknown;

        // 780 obf: g._pju
        method_6626: (arg0: number, arg1: number) => unknown;

        // 780 obf: g._glw
        getFaceCount: () => number;

        // 780 obf: g._glj
        getVertexCount: () => number;

        // 780 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 780 obf: g._glu
        method_6627: (arg0: number, arg1: unknown[]) => unknown;

        // 780 obf: g._bib
        method_6538: (arg0: number) => unknown;

        // 780 obf: g._gls
        method_6628: (arg0: number) => unknown;

        // 780 obf: g._gmk
        method_6629: (arg0: {
            method_6534: () => boolean;
            method_6535: (arg0: number) => { getMaterialID: () => unknown; method_6231: () => unknown };
        }) => unknown;
    },
    arg1?:
        | {
              // 780 obf: g._gmv
              method_6530: () => number;

              // 780 obf: g._pkb
              method_6615: (arg0: number) => number;

              // 780 obf: g._pkd
              method_6616: (arg0: number) => number;

              // 780 obf: g._pki
              method_6617: (arg0: number) => unknown;

              // 780 obf: g._pkk
              method_6618: (arg0: number) => unknown;

              // 780 obf: g._pkl
              method_6619: (arg0: number) => unknown;

              // 780 obf: g._pkf
              method_6620: (arg0: number, arg1: number) => unknown;

              // 780 obf: g._gmo
              method_6548: (arg0: unknown) => unknown;

              // 780 obf: g._pkg
              method_6621: (arg0: number) => unknown;

              // 780 obf: g._dmh
              method_6622: () => number;

              // 780 obf: g._pjo
              method_6623: (arg0: number) => number;

              // 780 obf: g._pjr
              method_6624: (arg0: number) => number;

              // 780 obf: g._pjt
              method_6625: (arg0: number, arg1: number) => unknown;

              // 780 obf: g._pju
              method_6626: (arg0: number, arg1: number) => unknown;

              // 780 obf: g._glw
              getFaceCount: () => number;

              // 780 obf: g._glj
              getVertexCount: () => number;

              // 780 obf: g._gmg
              getFaceMaterial: (arg0: number) => number;

              // 780 obf: g._glu
              method_6627: (arg0: number, arg1: unknown[]) => unknown;

              // 780 obf: g._bib
              method_6538: (arg0: number) => unknown;

              // 780 obf: g._gls
              method_6628: (arg0: number) => unknown;

              // 780 obf: g._gmk
              method_6629: (arg0: {
                  method_6534: () => boolean;
                  method_6535: (arg0: number) => { getMaterialID: () => unknown; method_6231: () => unknown };
              }) => unknown;
          }
        | ModelRaw,
    arg2?: unknown,
    arg3?: unknown,
    arg4?: {
        // 780 obf: g._lly
        method_6630: () => unknown;

        // 780 obf: g._llx
        method_6631: () => { serialize: () => unknown };

        // 780 obf: g._euq
        getAABB: () => Float32Array;

        // 780 obf: g._lme
        method_6632: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

        // 780 obf: g._lmg
        method_6633: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

        // 780 obf: g._lmb
        method_6634: () => ModelParticleSource[] | undefined;
    },
    arg5?: ModelRT7[],
    arg6?: {
        // 780 obf: g._cac
        textureAtlasesInfo: unknown;
        // 780 obf: g._lnc
        field_8700: unknown;
        // 780 obf: g._internal_llo
        _internal_llo: unknown[];
        // 780 obf: g._internal_llt
        _internal_llt: unknown[];
        // 780 obf: g._llk
        particleEmitter: unknown;
    },
    arg7?: unknown,
    arg8?: AssetTransferBuffer,
    arg9?: unknown
) => ModelRT7;
