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

// 822 obf: g.eog
export type ModelRT7 = ModelRT7Impl;

// 822 obf: g.eog.c
let method_7207: (this: ModelRT7) => void;
// 822 obf: g.eog.e
let method_7208: (
    this: ModelRT7,
    arg0: {
        // 822 obf: g._gmv
        method_6796: () => number;

        // 822 obf: g._pkb
        method_6881: (arg0: number) => number;

        // 822 obf: g._pkd
        method_6882: (arg0: number) => number;

        // 822 obf: g._pki
        method_6883: (arg0: number) => number | undefined;

        // 822 obf: g._pkk
        method_6884: (arg0: number) => number | undefined;

        // 822 obf: g._pkl
        method_6885: (arg0: number) => number | undefined;

        // 822 obf: g._pkf
        method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 822 obf: g._gmo
        method_6814: (arg0: number) => number;

        // 822 obf: g._pkg
        method_6887: (arg0: number) => number | undefined;

        // 822 obf: g._dmh
        method_6888: () => number;

        // 822 obf: g._pjo
        method_6889: (arg0: number) => number;

        // 822 obf: g._pjr
        method_6890: (arg0: number) => number;

        // 822 obf: g._pjt
        method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 822 obf: g._pju
        method_6892: (arg0: number, arg1: number) => number | undefined;

        // 822 obf: g._glw
        getFaceCount: () => number;

        // 822 obf: g._glj
        getVertexCount: () => number;

        // 822 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 822 obf: g._glu
        method_6893: (arg0: number, arg1: unknown[]) => unknown;

        // 822 obf: g._bib
        method_6804: (arg0: number) => number | undefined;

        // 822 obf: g._gls
        method_6894: (arg0: number) => boolean;

        // 822 obf: g._gmk
        method_6895: (arg0: {
            method_6800: () => boolean;
            method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 822 obf: g.eog.m
let method_7209: (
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
// 822 obf: g.eog.o
let method_7210: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 822 obf: g.eog.i
let method_7211: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// 822 obf: g.eog.l
const field_9670 = 1;
// 822 obf: g.eog.n
const field_9671 = 2;
// 822 obf: g.eog.g
const field_9672 = 3;
// 822 obf: g.eog.k
const field_9673 = new Float32Array(3);
// 822 obf: g.eog.r
const field_9674 = new Float32Array(3);
// 822 obf: g.eog.p
const field_9675 = new Float32Array(3);
// 822 obf: g.eog.j
const field_9676 = new Float32Array(4);
// 822 obf: g.eog.q
const field_9677 = new Float32Array(4);
// 822 obf: g.eog.b
const field_9678 = mat4_.create();
// 822 obf: g.eog.h
const field_9679 = mat4_.create();
// 822 obf: g.eog.a
const field_9680 = new Array<unknown>(3);
// 822 obf: g.eog
class ModelRT7Impl {
    // 822 obf: g.eog._bi
    field_8725: {
        isDepthTextureSupported: () => unknown;
        method_6924: () => unknown;
        setBlendState: (arg0: boolean) => void;
        disableDepthMask: () => void;
        enableDepthMask: () => void;
        method_6925: () => void;
        method_6575: () => void;
    };
    // 822 obf: g.eog._lku
    field_9067: boolean;
    // 822 obf: g.eog._lkv
    field_9068: boolean;
    // 822 obf: g.eog._lkx
    field_9069: {
        // 822 obf: g._gmv
        method_6796: () => number;

        // 822 obf: g._pkb
        method_6881: (arg0: number) => number;

        // 822 obf: g._pkd
        method_6882: (arg0: number) => number;

        // 822 obf: g._pki
        method_6883: (arg0: number) => number | undefined;

        // 822 obf: g._pkk
        method_6884: (arg0: number) => number | undefined;

        // 822 obf: g._pkl
        method_6885: (arg0: number) => number | undefined;

        // 822 obf: g._pkf
        method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 822 obf: g._gmo
        method_6814: (arg0: number) => number;

        // 822 obf: g._pkg
        method_6887: (arg0: number) => number | undefined;

        // 822 obf: g._dmh
        method_6888: () => number;

        // 822 obf: g._pjo
        method_6889: (arg0: number) => number;

        // 822 obf: g._pjr
        method_6890: (arg0: number) => number;

        // 822 obf: g._pjt
        method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 822 obf: g._pju
        method_6892: (arg0: number, arg1: number) => number | undefined;

        // 822 obf: g._glw
        getFaceCount: () => number;

        // 822 obf: g._glj
        getVertexCount: () => number;

        // 822 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 822 obf: g._glu
        method_6893: (arg0: number, arg1: unknown[]) => unknown;

        // 822 obf: g._bib
        method_6804: (arg0: number) => number | undefined;

        // 822 obf: g._gls
        method_6894: (arg0: number) => boolean;

        // 822 obf: g._gmk
        method_6895: (arg0: {
            method_6800: () => boolean;
            method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
        }) => unknown;
    } | null;
    // 822 obf: g.eog._das
    field_9070: unknown;
    // 822 obf: g.eog._cac
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 822 obf: g.eog._lkz
    field_9071: unknown;
    // 822 obf: g.eog._lla
    field_9072: EffectList;
    // 822 obf: g.eog._llc
    field_9073: unknown;
    // 822 obf: g.eog._lld
    field_9074: EffectList;
    // 822 obf: g.eog._lle
    field_9075: boolean;
    // 822 obf: g.eog._llg
    aabbUpdated: boolean;
    // 822 obf: g.eog._daw
    aabb: {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_6425: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: AssetTransferBuffer) => void;
    } | null;
    // 822 obf: g.eog._hwe
    method_6834: boolean;
    // 822 obf: g.eog._hoh
    field_9030: { isModifiesAlpha: () => boolean } | undefined;
    // 822 obf: g.eog._llh
    billboard: null;
    // 822 obf: g.eog._bzy
    field_9076: null;
    // 822 obf: g.eog._bzz
    field_9077: boolean;
    // 822 obf: g.eog._llj
    destroyed: boolean;
    // 822 obf: g.eog._llk
    particleEmitter: ModelParticleSource[] | undefined;
    // 822 obf: g.eog._llm
    field_9078: number;
    // 822 obf: g.eog._lln
    field_9079: number | undefined;
    // 822 obf: g.eog._llo
    field_9065: GeometryBatch[] | undefined;
    // 822 obf: g.eog._llp
    field_9080: number | undefined;
    // 822 obf: g.eog._llq
    field_9081: number | undefined;
    // 822 obf: g.eog._llr
    field_9082: number;
    // 822 obf: g.eog._llt
    field_9066: BillboardBatch[] | undefined;
    // 822 obf: g.fnv._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 822 obf: g.fnv._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 822 obf: g.fnv._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 822 obf: g.fnv._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 822 obf: g.fnv._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 822 obf: g.fnv._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 822 obf: g.fnv._qco
    trackerResourceID: number | undefined;
    // 822 obf: g.fnv._qcp
    referenceCount!: number;
    // 822 obf: g.fnv._hqj
    entityType!: number;

    // 822 obf: g.eog.<init>
    constructor(
        arg0?: {
            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pki
            method_6883: (arg0: number) => number | undefined;

            // 822 obf: g._pkk
            method_6884: (arg0: number) => number | undefined;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number | undefined;

            // 822 obf: g._pkf
            method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._gmo
            method_6814: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number | undefined;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjr
            method_6890: (arg0: number) => number;

            // 822 obf: g._pjt
            method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._pju
            method_6892: (arg0: number, arg1: number) => number | undefined;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: g._glu
            method_6893: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => number | undefined;

            // 822 obf: g._gls
            method_6894: (arg0: number) => boolean;

            // 822 obf: g._gmk
            method_6895: (arg0: {
                method_6800: () => boolean;
                method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pki
            method_6883: (arg0: number) => number | undefined;

            // 822 obf: g._pkk
            method_6884: (arg0: number) => number | undefined;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number | undefined;

            // 822 obf: g._pkf
            method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._gmo
            method_6814: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number | undefined;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjr
            method_6890: (arg0: number) => number;

            // 822 obf: g._pjt
            method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._pju
            method_6892: (arg0: number, arg1: number) => number | undefined;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: g._glu
            method_6893: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => number | undefined;

            // 822 obf: g._gls
            method_6894: (arg0: number) => boolean;

            // 822 obf: g._gmk
            method_6895: (arg0: {
                method_6800: () => boolean;
                method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
            }) => unknown;
        },
        arg2?: typeof ModelRT7Impl.prototype.field_8725,
        arg3?: unknown,
        arg4?: {
            // 822 obf: g._lly
            method_6896: () => boolean;

            // 822 obf: g._llx
            method_6897: () => { serialize: () => unknown };

            // 822 obf: g._euq
            getAABB: () => Float32Array;

            // 822 obf: g._lme
            method_6898: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: g._lmg
            method_6899: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: g._lmb
            method_6900: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6897: () => TextureAtlasesInfo | undefined;
            method_6900: () => ModelParticleSource[] | undefined;
            method_6898: () => unknown[];
            method_6902: () => number | undefined;
            method_6899: () => unknown[];
        }[],
        arg6?: {
            // 822 obf: g._cac
            textureAtlasesInfo: unknown;
            // 822 obf: g._lnc
            field_9064: unknown;
            // 822 obf: g._llo
            field_9065: unknown[];
            // 822 obf: g._llt
            field_9066: unknown[];
            // 822 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: AssetTransferBuffer,
        arg9?: unknown
    ) {
        this.field_8725 = arg2 as {
            isDepthTextureSupported: () => unknown;
            method_6924: () => unknown;
            setBlendState: (arg0: boolean) => void;
            disableDepthMask: () => void;
            enableDepthMask: () => void;
            method_6925: () => void;
            method_6575: () => void;
        };
        this.field_9067 = true;
        this.field_9068 = false;
        this.field_9069 = null;
        this.field_9070 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_9071 = undefined;
        this.field_9072 = new EffectList();
        this.field_9073 = undefined;
        this.field_9074 = new EffectList();
        this.field_9075 = false;
        this.aabbUpdated = false;
        this.aabb = null;
        this.method_6834 = false;
        this.field_9030 = undefined;
        this.billboard = null;
        this.field_9076 = null;
        this.field_9077 = false;
        this.destroyed = false;
        this.particleEmitter = undefined;
        this.field_9078 = 0;
        this.field_9079 = undefined;
        this.field_9065 = undefined;
        this.field_9080 = 0;
        this.field_9081 = 0;
        this.field_9082 = 0;
        this.field_9066 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 822 obf: g.eog._bg
    init(
        arg0?: {
            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pki
            method_6883: (arg0: number) => number | undefined;

            // 822 obf: g._pkk
            method_6884: (arg0: number) => number | undefined;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number | undefined;

            // 822 obf: g._pkf
            method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._gmo
            method_6814: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number | undefined;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjr
            method_6890: (arg0: number) => number;

            // 822 obf: g._pjt
            method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._pju
            method_6892: (arg0: number, arg1: number) => number | undefined;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: g._glu
            method_6893: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => number | undefined;

            // 822 obf: g._gls
            method_6894: (arg0: number) => boolean;

            // 822 obf: g._gmk
            method_6895: (arg0: {
                method_6800: () => boolean;
                method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pki
            method_6883: (arg0: number) => number | undefined;

            // 822 obf: g._pkk
            method_6884: (arg0: number) => number | undefined;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number | undefined;

            // 822 obf: g._pkf
            method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._gmo
            method_6814: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number | undefined;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjr
            method_6890: (arg0: number) => number;

            // 822 obf: g._pjt
            method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._pju
            method_6892: (arg0: number, arg1: number) => number | undefined;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: g._glu
            method_6893: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => number | undefined;

            // 822 obf: g._gls
            method_6894: (arg0: number) => boolean;

            // 822 obf: g._gmk
            method_6895: (arg0: {
                method_6800: () => boolean;
                method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 822 obf: g._lly
            method_6896: () => boolean;

            // 822 obf: g._llx
            method_6897: () => { serialize: () => unknown };

            // 822 obf: g._euq
            getAABB: () => Float32Array;

            // 822 obf: g._lme
            method_6898: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: g._lmg
            method_6899: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: g._lmb
            method_6900: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6897: () => TextureAtlasesInfo | undefined;
            method_6900: () => ModelParticleSource[] | undefined;
            method_6898: () => unknown[];
            method_6902: () => number | undefined;
            method_6899: () => unknown[];
        }[],
        arg6?: {
            // 822 obf: g._cac
            textureAtlasesInfo: unknown;
            // 822 obf: g._lnc
            field_9064: unknown;
            // 822 obf: g._llo
            field_9065: unknown[];
            // 822 obf: g._llt
            field_9066: unknown[];
            // 822 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: AssetTransferBuffer,
        arg8?: unknown
    ): void;
    init(
        this: ModelRT7,
        arg0?: {
            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pki
            method_6883: (arg0: number) => number | undefined;

            // 822 obf: g._pkk
            method_6884: (arg0: number) => number | undefined;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number | undefined;

            // 822 obf: g._pkf
            method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._gmo
            method_6814: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number | undefined;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjr
            method_6890: (arg0: number) => number;

            // 822 obf: g._pjt
            method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._pju
            method_6892: (arg0: number, arg1: number) => number | undefined;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: g._glu
            method_6893: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => number | undefined;

            // 822 obf: g._gls
            method_6894: (arg0: number) => boolean;

            // 822 obf: g._gmk
            method_6895: (arg0: {
                method_6800: () => boolean;
                method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pki
            method_6883: (arg0: number) => number | undefined;

            // 822 obf: g._pkk
            method_6884: (arg0: number) => number | undefined;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number | undefined;

            // 822 obf: g._pkf
            method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._gmo
            method_6814: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number | undefined;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjr
            method_6890: (arg0: number) => number;

            // 822 obf: g._pjt
            method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._pju
            method_6892: (arg0: number, arg1: number) => number | undefined;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: g._glu
            method_6893: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => number | undefined;

            // 822 obf: g._gls
            method_6894: (arg0: number) => boolean;

            // 822 obf: g._gmk
            method_6895: (arg0: {
                method_6800: () => boolean;
                method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 822 obf: g._lly
            method_6896: () => unknown;

            // 822 obf: g._llx
            method_6897: () => { serialize: () => unknown };

            // 822 obf: g._euq
            getAABB: () => Float32Array;

            // 822 obf: g._lme
            method_6898: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: g._lmg
            method_6899: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: g._lmb
            method_6900: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_6897: () => TextureAtlasesInfo | undefined;
            method_6900: () => ModelParticleSource[] | undefined;
            method_6898: () => unknown[];
            method_6902: () => number | undefined;
            method_6899: () => unknown[];
        }[],
        arg6?: {
            // 822 obf: g._cac
            textureAtlasesInfo: unknown;
            // 822 obf: g._lnc
            field_9064: unknown;
            // 822 obf: g._llo
            field_9065: unknown[];
            // 822 obf: g._llt
            field_9066: unknown[];
            // 822 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: AssetTransferBuffer,
        arg8?: unknown
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_7208.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_7208.call(this, arg1);
            }

            method_7207.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_7208.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_7208.call(this, arg1, arg3);
            }

            method_7207.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.aabb = (AABB as ((arg0: { field_8544: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                field_8544: arg6.field_9064
            }) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6425: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_9078 = arg6.field_9065.length;
            this.field_9065 = new Array<GeometryBatch>(this.field_9078);
            for (let var1 = 0; var1 < this.field_9078; var1++) {
                this.field_9065[var1] = new (
                    GeometryBatch as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: unknown
                    ) => GeometryBatch) &
                        typeof GeometryBatch
                )(undefined, undefined, undefined, undefined, arg6.field_9065[var1]);
            }
            this.field_9082 = arg6.field_9066.length;
            this.field_9066 = new Array<BillboardBatch>(this.field_9082);
            for (let var2 = 0; var2 < this.field_9082; var2++) {
                this.field_9066[var2] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, arg6.field_9066[var2], undefined);
            }
            this.particleEmitter = arg6.particleEmitter as ModelParticleSource[] | undefined;
            if (this.particleEmitter !== undefined) {
                for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                    this.particleEmitter[var3] = new ModelParticleSource(
                        this.particleEmitter[var3] as {
                            // 822 obf: g._drz
                            field_8906?: number;
                            // 822 obf: g._cbl
                            vertexA?: unknown;
                            // 822 obf: g._cbm
                            vertexB?: unknown;
                            // 822 obf: g._cbn
                            vertexC?: unknown;
                            // 822 obf: g._dsb
                            field_8907?: number;
                            // 822 obf: g._dax
                            serialisedPacket?: AssetTransferBuffer;
                        }
                    );
                }
            }
            method_7207.call(this);
        } else if (arg7 !== undefined) {
            this.field_9078 = arg7.g1();
            this.field_9065 = new Array<GeometryBatch>(this.field_9078);
            for (let var4 = 0; var4 < this.field_9078; var4++) {
                this.field_9065[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_9082 = arg7.g1();
            this.field_9066 = new Array<BillboardBatch>(this.field_9082);
            for (let var5 = 0; var5 < this.field_9082; var5++) {
                this.field_9066[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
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
                    field_8950: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_9078; var9++) {
                        (this.field_9065[var9].method_6844 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_9082; var10++) {
                        (this.field_9066[var10].method_6844 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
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
                method_6425: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            method_7207.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_6896()) {
                throw new Error('2624 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_6897().serialize()
            );
            this.aabb = AABB(arg4.getAABB()) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6425: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_6898();
            this.field_9078 = var11.length;
            this.field_9065 = new Array<GeometryBatch>(this.field_9078);
            for (let var12 = 0; var12 < this.field_9078; var12++) {
                this.field_9065[var12] = new (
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
            const var13 = arg4.method_6899();
            this.field_9082 = var13.length;
            this.field_9066 = new Array<BillboardBatch>(this.field_9082);
            for (let var14 = 0; var14 < this.field_9082; var14++) {
                this.field_9066[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_6900();
            if (var15 !== undefined) {
                this.particleEmitter = method_7211(var15);
            }
            method_7207.call(this);
        } else if (arg5 !== undefined) {
            this.field_9065 = new Array<GeometryBatch>(0);
            this.field_9066 = new Array<BillboardBatch>(0);
            this.aabb = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_6425: () => unknown;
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
                    // 822 obf: g._euq
                    getAABB: () => unknown;

                    // 822 obf: g._llx
                    method_6897: () => TextureAtlasesInfo | undefined;

                    // 822 obf: g._lmb
                    method_6900: () => ModelParticleSource[] | undefined;

                    // 822 obf: g._lme
                    method_6898: () => unknown[];

                    // 822 obf: g._llw
                    method_6902: () => number | undefined;

                    // 822 obf: g._lmg
                    method_6899: () => unknown[];
                } = arg5[var17];
                this.aabb!.addBox(var18.getAABB());
                (this.textureAtlasesInfo.method_6765 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_6765)(
                    var18.method_6897()
                );
                const var19 = var18.method_6900();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_6898();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.field_9065.length; var24++) {
                        const var25 = this.field_9065[var24];
                        if (!(var25.method_6836 as ((arg0: typeof var22) => boolean) & typeof var25.method_6836)(var22)) {
                            continue;
                        }
                        (var25.method_6833 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_6833)(
                            var22,
                            var18.method_6902()
                        );
                        var23 = true;
                        break;
                    }
                    if (!var23) {
                        this.field_9065.push(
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_6902())
                        );
                        this.field_9078++;
                    }
                }
                const var26 = var18.method_6899();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.field_9066.length; var30++) {
                        const var31 = this.field_9066[var30];
                        if (!(var31.method_6836 as ((arg0: typeof var28) => boolean) & typeof var31.method_6836)(var28)) {
                            continue;
                        }
                        (var31.method_6833 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_6833)(
                            var28,
                            var18.method_6902()
                        );
                        var29 = true;
                        break;
                    }
                    if (!var29) {
                        this.field_9066.push(
                            new (
                                BillboardBatch as (new (
                                    arg0: undefined,
                                    arg1: typeof var28,
                                    arg2: undefined,
                                    arg3: unknown
                                ) => BillboardBatch) &
                                    typeof BillboardBatch
                            )(undefined, var28, undefined, var18.method_6902())
                        );
                        this.field_9082++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.field_9065.length; var32++) {
                this.field_9065[var32].method_6837();
            }
            for (let var33 = 0; var33 < this.field_9066.length; var33++) {
                this.field_9066[var33].method_6837();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 822 obf: g._euq
                        getAABB: () => unknown;

                        // 822 obf: g._llx
                        method_6897: () => TextureAtlasesInfo | undefined;

                        // 822 obf: g._lmb
                        method_6900: () => ModelParticleSource[] | undefined;

                        // 822 obf: g._lme
                        method_6898: () => unknown[];

                        // 822 obf: g._llw
                        method_6902: () => number | undefined;

                        // 822 obf: g._lmg
                        method_6899: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_6900();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.field_8907 = var36.method_6902();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.useTextures();
            method_7207.call(this);
        } else {
            throw new Error('2625 ');
        }
    }

    // 822 obf: g.eog._llv
    method_6903(arg0: typeof ModelRT7Impl.prototype.field_8725): void {
        this.field_8725 = arg0;
    }

    // 822 obf: g.eog._llw
    method_6902(): unknown {
        return this.field_9070;
    }

    // 822 obf: g.eog._llx
    method_6897(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 822 obf: g.eog._euq
    getAABB(): unknown {
        return this.aabb;
    }

    // 822 obf: g.eog._lly
    method_6896(): boolean {
        return this.field_9077;
    }

    // 822 obf: g.eog._lma
    method_6904(): boolean {
        return this.destroyed;
    }

    // 822 obf: g.eog._lmb
    method_6900(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 822 obf: g.eog._lmd
    method_6905(): number {
        return this.field_9078 + this.field_9082;
    }

    // 822 obf: g.eog._lme
    method_6898(): GeometryBatch[] | undefined {
        return this.field_9065;
    }

    // 822 obf: g.eog._lmg
    method_6899(): BillboardBatch[] | undefined {
        return this.field_9066;
    }

    // 822 obf: g.eog._lmh
    method_6906(): boolean {
        return this.field_9078 + this.field_9082 === 0 && this.particleEmitter === undefined;
    }

    // 822 obf: g.eog._lmi
    method_6907(): void;
    method_6907(this: ModelRT7): void {
        this.field_9067 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_9069);
    }

    // 822 obf: g.eog._lmk
    method_6908(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number | undefined;

            // 822 obf: g._pki
            method_6883: (arg0: number) => number | undefined;

            // 822 obf: g._pkk
            method_6884: (arg0: number) => number | undefined;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number | undefined;

            // 822 obf: g._pkf
            method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._gmo
            method_6814: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number | undefined;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjr
            method_6890: (arg0: number) => number;

            // 822 obf: g._pjt
            method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 822 obf: g._pju
            method_6892: (arg0: number, arg1: number) => number | undefined;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: g._glu
            method_6893: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => number | undefined;

            // 822 obf: g._gls
            method_6894: (arg0: number) => boolean;

            // 822 obf: g._gmk
            method_6895: (arg0: {
                method_6800: () => boolean;
                method_6801: (arg0: number) => { getMaterialID: unknown; method_6497: unknown };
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
                    (var4.method_6839 as ((arg0: typeof arg3) => void) & typeof var4.method_6839)(arg3);
                }
            }
        }
        return var1;
    }

    // 822 obf: g.eog.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_9077) {
            throw new Error('2627 ');
        }
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            this.field_9065![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_9082; var2++) {
            this.field_9066![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.aabb!.transform(arg0);
    }

    // 822 obf: g.eog.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_9077) {
            throw new Error('2628 ');
        }
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            this.field_9065![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_9082; var2++) {
            this.field_9066![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.aabb!.translate(arg0);
    }

    // 822 obf: g.eog.rotate
    rotate(arg0: unknown, arg1: unknown): void;
    rotate(this: ModelRT7, arg0: number[] | Float32Array, arg1: boolean): void {
        if (this.field_9077) {
            throw new Error('2629 ');
        }
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            this.field_9065![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_9082; var2++) {
            this.field_9066![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.toMat4(arg0, field_9678);
        this.aabb!.transform(field_9678);
    }

    // 822 obf: g.eog._dsg
    zoneAngle(arg0: number, arg1: unknown): void;
    zoneAngle(this: ModelRT7, arg0: number, arg1: boolean): void {
        if (this.field_9077) {
            throw new Error('2630 ');
        }
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            this.field_9065![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_9082; var2++) {
            this.field_9066![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4_.identity(field_9678);
        mat4_.rotateY(field_9678, (Math.PI * 2 * arg0) / 4);
        this.aabb!.transform(field_9678);
    }

    // 822 obf: g.eog._hwp
    method_6843(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_9077) {
            throw new Error('2631 ');
        }
        const var1 = this.aabb!.getMaxPoint()[1];
        const var2 = this.aabb!.getHeight();
        for (let var3 = 0; var3 < this.field_9078; var3++) {
            (
                this.field_9065![var3].method_6843 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_7209
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_7209);
        }
        for (let var4 = 0; var4 < this.field_9082; var4++) {
            (
                this.field_9066![var4].method_6843 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_7209
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_7209);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_6704().field_8909;
                var6[1] = method_7209(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_6705().field_8909;
                var7[1] = method_7209(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_6706().field_8909;
                var8[1] = method_7209(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 822 obf: g.eog._lmm
    method_6909(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
            field_9673[0] = field_9673[2] = 0;
            field_9673[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4_.identity();
            }
            mat4_.translate(var1, field_9673);
        }
        return var1;
    }

    // 822 obf: g.eog._lmq
    method_6910(): boolean {
        if (this.field_9082 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            if (this.field_9065![var1].getAlphaMode() === AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: g.eog._lmr
    method_6911(): boolean {
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            if (this.field_9065![var1].getAlphaMode() !== AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: g.eog._ccj
    uploadState(arg0: boolean): undefined {
        if (this.field_9077 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            (
                this.field_9065![var1].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6924: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6925: () => void;
                    method_6575: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.uploadState
            )(this.field_8725);
        }
        for (let var2 = 0; var2 < this.field_9082; var2++) {
            (
                this.field_9066![var2].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6924: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6925: () => void;
                    method_6575: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.uploadState
            )(this.field_8725);
        }
        this.field_9077 = true;
    }

    // 822 obf: g.eog._lms
    method_6912(): boolean | undefined {
        if (!this.field_9067) {
            this.method_6907();
        }
        if (!this.field_9067) {
            return false;
        }
    }

    // 822 obf: g.eog._lmu
    method_6913(arg0: unknown): void {
        this.field_9030 = arg0 as { isModifiesAlpha: () => boolean } | undefined;
        if (this.field_9030 === null || !this.method_6834) {
            this.field_9030 = undefined;
        }
    }

    // 822 obf: g.eog._lmv
    method_6914(
        arg0: {
            // 822 obf: g._npc
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_9075 = false;
        const var1 = EffectManager.getEffectState();
        if (var1!.isEffectEnabled(EffectId.field_8742)) {
            const var2 = var1!.getEffect(EffectId.field_8742);
            if ((var2 as { method_6602: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_6602(arg1, this.aabb!.method_6425(), arg0.viewMatrix)) {
                this.field_9075 = true;
            }
        }
    }

    // 822 obf: g.eog._lmx
    method_6915(arg0?: number, arg1?: number[]): boolean {
        this.field_9080 = 0;
        this.field_9081 = this.field_9078;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_9030 !== undefined && this.field_9030.isModifiesAlpha())) {
                if (arg0 !== AlphaMode.BLENDED) {
                    return false;
                }
            } else if (arg0 === AlphaMode.BLENDED) {
                this.field_9080 = this.field_9079;
            } else {
                this.field_9081 = this.field_9079;
            }
        }
        return true;
    }

    // 822 obf: g.eog._cdh
    method_6916(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_9071 = ShaderType.MODEL_GEOMETRY;
        this.field_9072.enable(EffectType.field_8684);
        if (this.field_8725.isDepthTextureSupported()) {
            this.field_9072.enable(EffectType.field_8685);
        }
        if (this.field_9030 !== undefined) {
            this.field_9072.enable(EffectType.field_8678);
        }
        const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (var2.method_6625() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_9072.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9072.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_9073 = ShaderType.MODEL_BILLBOARD;
            this.field_9074 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9074.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_9075) {
                this.field_9074.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_9030 !== undefined) {
                this.field_9074.enable(EffectType.field_8679);
            }
        }
    }

    // 822 obf: g.eog._cdi
    method_6917(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_6920(arg0, arg1, arg2);
        this.field_9072.enable(EffectType.field_8675);
        this.field_9074.enable(EffectType.field_8675);
    }

    // 822 obf: g.eog._cdj
    method_6918(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_9071 = ShaderType.MODEL_GEOMETRY;
        this.field_9072.enable(EffectType.field_8683);
        this.field_9072.enable(EffectType.field_8684);
        if (this.field_8725.isDepthTextureSupported()) {
            this.field_9072.enable(EffectType.field_8685);
        }
        if (this.field_9030 !== undefined) {
            this.field_9072.enable(EffectType.field_8678);
        }
        const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_9072.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9072.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_9073 = ShaderType.MODEL_BILLBOARD;
            this.field_9074 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9074.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_9075) {
                this.field_9074.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_9030 !== undefined) {
                this.field_9074.enable(EffectType.field_8679);
            }
        }
    }

    // 822 obf: g.eog._cdl
    method_6919(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_9071 = ShaderType.MODEL_GEOMETRY;
        this.field_9072.enable(EffectType.field_8683);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_9072.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9072.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (!arg1) {
            if (this.field_9030 !== undefined) {
                this.field_9072.enable(EffectType.field_8678);
            }
            if (arg2 && var1!.isEffectEnabled(EffectId.field_8677)) {
                this.field_9072.enable(EffectType.field_8677);
            }
        }
        if (arg0) {
            this.field_9073 = ShaderType.MODEL_BILLBOARD;
            this.field_9074 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9074.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_9030 !== undefined) {
                this.field_9074.enable(EffectType.field_8679);
            }
        }
        this.field_9072.enable(EffectType.field_8689);
        this.field_9074.enable(EffectType.field_8689);
    }

    // 822 obf: g.eog._cdn
    method_6920(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_9071 = ShaderType.MODEL_GEOMETRY;
        this.field_9072.enable(EffectType.field_8683);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_9072.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9072.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg1) {
            this.field_9072.enable(EffectType.field_8672);
        } else {
            this.field_9072.enable(EffectType.field_8673);
        }
        if (this.field_9075) {
            this.field_9072.enable(EffectType.DISTANCE_FOG);
        }
        if (!arg1) {
            const var2 = var1!.getEffect(EffectId.POINTLIGHT);
            if (var2.isEnabled() && (var2 as { method_6652: () => number }).method_6652() > 0) {
                this.field_9072.enable(EffectType.POINT_LIGHTING);
            }
            if (var1!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.field_9072.enable(EffectType.SHADOW_MAP);
                if (this.field_8725.isDepthTextureSupported()) {
                    this.field_9072.enable(EffectType.field_8685);
                }
                const var3 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_6477(this.field_9072, var3.method_6625());
            }
            if (this.field_9030 !== undefined) {
                this.field_9072.enable(EffectType.field_8678);
            }
            if (arg2 && var1!.isEffectEnabled(EffectId.field_8677)) {
                this.field_9072.enable(EffectType.field_8677);
            }
        }
        if (ReflectionManager.method_6739()) {
            this.field_9072.enable(EffectType.field_8680);
        }
        if (var1!.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            this.field_9072.enable(EffectType.LIGHT_SCATTERING);
        }
        if (arg0) {
            this.field_9073 = ShaderType.MODEL_BILLBOARD;
            this.field_9074 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_9074.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_9075) {
                this.field_9074.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_9030 !== undefined) {
                this.field_9074.enable(EffectType.field_8679);
            }
        }
    }

    // 822 obf: g.eog._cdt
    method_6845(
        arg0: unknown,
        arg1: {
            // 822 obf: g._npc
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
        this.method_6912();
        if (ReflectionManager.method_6740()) {
            return;
        }
        this.method_6913(arg4);
        this.method_6914(arg1, arg2);
        if (!this.method_6915(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_6567(EffectId.field_8746);
        const var3 = var1!.method_6567(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var1!.method_6567(EffectId.field_8675);
        const var5 = var1!.method_6567(EffectId.field_8748);
        const var6 = var1!.method_6567(EffectId.field_8689);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_9082 > 0 && (arg6 === undefined || arg6 === AlphaMode.BLENDED);
        this.field_9072.reset();
        this.field_9074.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_6916(var7);
        } else if (var4) {
            this.method_6917(var7, arg5, arg8);
        } else if (var5) {
            this.method_6918(var7);
        } else if (var6) {
            this.method_6919(var7, arg5, arg8);
        } else {
            this.method_6920(var7, arg5, arg8);
            if (this.field_8725.method_6924()) {
                this.field_9072.enable(EffectType.field_8675);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_9080; var9! < this.field_9081!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.field_9065![var9!].method_6845 as ((
                        arg0_2: {
                            isDepthTextureSupported: () => unknown;
                            method_6924: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6925: () => void;
                            method_6575: () => void;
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
                        typeof GeometryBatch.prototype.method_6845
                )(
                    this.field_8725,
                    var1,
                    this.field_9071,
                    this.field_9072,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_9030,
                    arg9
                );
        }
        if (var7) {
            this.field_8725.setBlendState(true);
            this.field_8725.disableDepthMask();
            for (let var10: number | undefined = 0; var10 < this.field_9082; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.field_9066![var10].method_6845 as ((
                            arg0: {
                                isDepthTextureSupported: () => unknown;
                                method_6924: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                disableDepthMask: () => void;
                                enableDepthMask: () => void;
                                method_6925: () => void;
                                method_6575: () => void;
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
                            typeof BillboardBatch.prototype.method_6845
                    )(
                        this.field_8725,
                        var1,
                        this.field_9073,
                        this.field_9074,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_9030,
                        arg9
                    );
            }
            this.field_8725.enableDepthMask();
        }
        this.field_8725.method_6925();
        this.field_8725.method_6575();
        return var8;
    }

    // 822 obf: g.eog._cdp
    gatherDrawCommands(
        arg0: {
            // 822 obf: g._bzd
            isDrawGathering: (arg0: number) => unknown;
            // 822 obf: g._gyr
            drawRenderPassType: number;

            // 822 obf: g._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: {
            // 822 obf: g._npc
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
        this.method_6912();
        if (ReflectionManager.method_6740()) {
            return;
        }
        this.method_6913(arg5);
        this.method_6914(arg2, arg3);
        if (!this.method_6915(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_6567(EffectId.field_8746);
        const var3 = var1!.method_6567(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var1!.method_6567(EffectId.field_8675);
        const var5 = var1!.method_6567(EffectId.field_8748);
        const var6 = var1!.method_6567(EffectId.field_8689);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_9082 > 0 && (arg7 === undefined || arg7 === AlphaMode.BLENDED);
        this.field_9072.reset();
        this.field_9074.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_6916(var7);
        } else if (var4) {
            this.method_6917(var7, arg6, arg9);
        } else if (var5) {
            this.method_6918(var7);
        } else if (var6) {
            this.method_6919(var7, arg6, arg9);
        } else {
            this.method_6920(var7, arg6, arg9);
            if (this.field_8725.method_6924()) {
                this.field_9072.enable(EffectType.field_8675);
            }
        }

        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_6921(arg0, var7, arg0.drawRenderPassType, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8689 && arg0.isDrawGathering(RenderPassType.field_8689)) {
            this.field_9072.reset();
            this.field_9074.reset();
            this.method_6919(var7, arg6, arg9);
            this.method_6921(arg0, var7, RenderPassType.field_8689, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8748 && arg0.isDrawGathering(RenderPassType.field_8748)) {
            this.field_9072.reset();
            this.field_9074.reset();
            this.method_6918(var7);
            this.method_6921(arg0, var7, RenderPassType.field_8748, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_8675 && arg0.isDrawGathering(RenderPassType.field_8675)) {
            var7 = false;
            this.field_9072.reset();
            this.field_9074.reset();
            this.method_6917(var7, arg6, arg9);
            this.method_6921(arg0, var7, RenderPassType.field_8675, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_8725.method_6925();
    }

    // 822 obf: g.eog._cdq
    method_6921(
        arg0: {
            // 822 obf: g._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: number,
        arg3: {
            // 822 obf: g._npc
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
        this.field_9072.copyState(var2);
        for (let var3: number | undefined = this.field_9080; var3! < this.field_9081!; var3!++) {
            const var4: unknown = (
                this.field_9065![var3!].gatherDrawCommands as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        isDepthTextureSupported: () => unknown;
                        method_6924: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        disableDepthMask: () => void;
                        enableDepthMask: () => void;
                        method_6925: () => void;
                        method_6575: () => void;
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
                this.field_8725,
                var1,
                this.field_9071,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_9030,
                arg8
            );
            arg0.append2(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.reset();
            this.field_9074.copyState(var5);
            for (let var6: number | undefined = 0; var6 < this.field_9082; var6++) {
                const var7: unknown = (
                    this.field_9066![var6].gatherDrawCommands as ((
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            isDepthTextureSupported: () => unknown;
                            method_6924: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6925: () => void;
                            method_6575: () => void;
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
                    this.field_8725,
                    var1,
                    this.field_9073,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_9030,
                    arg8
                );
                arg0.append2(arg2, var7);
            }
        }
    }

    // 822 obf: g.eog._lmz
    method_6922(
        arg0: {
            // 822 obf: g._lab
            method_6901: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 822 obf: g._rh
                  method_6825: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_6834) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_6707()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_6704();
            const var8 = var5.method_6705();
            const var9 = var5.method_6706();
            vec3.set(var7.field_8909, field_9673);
            vec3.set(var8.field_8909, field_9674);
            vec3.set(var9.field_8909, field_9675);
            if (arg2 !== undefined) {
                if (var7.field_8908 !== undefined) {
                    var1 = arg2.method_6825(null, var7.field_8908, field_9679);
                    mat4_.method_6420(var1 as number[] | Float32Array<ArrayBufferLike>, field_9673);
                }
                if (var8.field_8908 !== undefined) {
                    if (var8.field_8908 === var7.field_8908) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_6825(null, var8.field_8908, field_9679);
                    }
                    mat4_.method_6420(var2 as number[] | Float32Array<ArrayBufferLike>, field_9674);
                }
                if (var9.field_8908 !== undefined) {
                    if (var9.field_8908 === var7.field_8908) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_6825(null, var9.field_8908, field_9679);
                    }
                    mat4_.method_6420(var3 as number[] | Float32Array<ArrayBufferLike>, field_9675);
                }
            }
            mat4_.multiplyVec3(arg1, field_9673);
            mat4_.multiplyVec3(arg1, field_9674);
            mat4_.multiplyVec3(arg1, field_9675);
            arg0.method_6901(this.particleEmitter[var4], field_9673, field_9674, field_9675, arg4);
        }
    }

    // 822 obf: g.eog._lna
    method_6923(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.texturesReady();
    }

    // 822 obf: g.eog._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_9065: unknown[];
        field_9066: unknown[];
        particleEmitter: unknown[] | undefined;
        textureAtlasesInfo: unknown;
        field_9064: unknown;
    } {
        if (this.field_9077) {
            throw new Error('2632 ');
        }
        if (this.destroyed) {
            throw new Error('2633 ');
        }
        const var1 = {
            field_9065: new Array<unknown>(this.field_9065!.length),
            field_9066: new Array<unknown>(this.field_9066!.length),
            particleEmitter: method_7210(this.particleEmitter),
            textureAtlasesInfo:
                this.textureAtlasesInfo === undefined
                    ? undefined
                    : (this.textureAtlasesInfo.serialize as ((arg0: boolean) => unknown) & typeof this.textureAtlasesInfo.serialize)(false),
            field_9064: this.aabb!.serialize()
        };
        for (let var2 = 0; var2 < this.field_9078; var2++) {
            var1.field_9065[var2] = this.field_9065![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_9082; var3++) {
            var1.field_9066[var3] = this.field_9066![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 822 obf: g.eog._dsf
    serializeToPacket(arg0: AssetTransferBuffer): void {
        if (this.field_9077) {
            throw new Error('2634 ');
        }
        if (this.destroyed) {
            throw new Error('2635 ');
        }
        arg0.p1(this.field_9065!.length);
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            (this.field_9065![var1].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.p1(this.field_9066!.length);
        for (let var2 = 0; var2 < this.field_9082; var2++) {
            (this.field_9066![var2].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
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

    // 822 obf: g.eog._kb
    destroy(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (let var1 = 0; var1 < this.field_9078; var1++) {
            (
                this.field_9065![var1].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6924: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6925: () => void;
                    method_6575: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.destroy
            )(this.field_8725);
        }
        for (let var2 = 0; var2 < this.field_9082; var2++) {
            (
                this.field_9066![var2].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_6924: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6925: () => void;
                    method_6575: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.destroy
            )(this.field_8725);
        }
        this.particleEmitter = undefined;
        this.destroyed = true;
    }

    // 822 obf: g.eog._cak
    getVboMemoryUsage(): number {
        if (this.field_9077) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_9078; var2++) {
                var1 += this.field_9065![var2].method_6835();
            }
            for (let var3 = 0; var3 < this.field_9082; var3++) {
                var1 += this.field_9066![var3].method_6835();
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
        Object.defineProperty(this.prototype, 'field_8505', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 822 obf: g.eog.c
method_7207 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_9078);
    this.field_9079 = this.method_6908(this.field_9065, var1, this.field_9078);
    this.field_9065 = var1;
    for (let var2 = 0; var2 < this.field_9078; var2++) {
        if (this.field_9065[var2].method_6834()) {
            this.method_6834 = true;
            break;
        }
    }
    if (!this.method_6834) {
        for (let var3 = 0; var3 < this.field_9082; var3++) {
            if (this.field_9066![var3].method_6834()) {
                this.method_6834 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_6417 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_8702
    );
};

// 822 obf: g.eog.e
method_7208 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 822 obf: g._gmv
        method_6796: () => number;

        // 822 obf: g._pkb
        method_6881: (arg0: number) => number;

        // 822 obf: g._pkd
        method_6882: (arg0: number) => number;

        // 822 obf: g._pki
        method_6883: (arg0: number) => number | undefined;

        // 822 obf: g._pkk
        method_6884: (arg0: number) => number | undefined;

        // 822 obf: g._pkl
        method_6885: (arg0: number) => number | undefined;

        // 822 obf: g._pkf
        method_6886: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 822 obf: g._gmo
        method_6814: (arg0: number) => number;

        // 822 obf: g._pkg
        method_6887: (arg0: number) => number | undefined;

        // 822 obf: g._dmh
        method_6888: () => number;

        // 822 obf: g._pjo
        method_6889: (arg0: number) => number;

        // 822 obf: g._pjr
        method_6890: (arg0: number) => number;

        // 822 obf: g._pjt
        method_6891: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 822 obf: g._pju
        method_6892: (arg0: number, arg1: number) => number | undefined;

        // 822 obf: g._glw
        getFaceCount: () => number;

        // 822 obf: g._glj
        getVertexCount: () => number;

        // 822 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 822 obf: g._glu
        method_6893: (arg0: number, arg1: unknown[]) => unknown;

        // 822 obf: g._bib
        method_6804: (arg0: number) => number | undefined;

        // 822 obf: g._gls
        method_6894: (arg0: number) => boolean;

        // 822 obf: g._gmk
        method_6895: (arg0: {
            method_6800: () => boolean;
            method_6801: (arg0: number) => { getMaterialID: () => number; method_6497: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_9069 = arg0;

    if (!MaterialManager.hasMaterials() || !BillboardManager.method_6800()) {
        this.field_9067 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_9082 = 0;
    this.field_9066 = new Array<BillboardBatch>(0);
    const var3 = arg0.method_6796();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_6801(arg0.method_6881(var4));
        const var6 = MaterialManager.getMaterial(var5!.getMaterialID());
        if (var5!.method_6497()) {
            var2[arg0.method_6882(var4)] = true;
        }
        const var7 = arg0.method_6883(var4);
        var1 = arg0.method_6884(var4);
        const var8 = arg0.method_6885(var4);
        const var9 = (Billboard as ((arg0: unknown) => Billboard) & typeof Billboard)({
            field_8983: var5,
            vertexA: arg0.method_6886(var4, 0),
            vertexB: arg0.method_6886(var4, 1),
            vertexC: arg0.method_6886(var4, 2),
            field_8984: arg0.method_6814(arg0.method_6882(var4)),
            field_8908: var7,
            field_8986: var1,
            field_8987: var8,
            field_8985: arg0.method_6887(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_9082; var11++) {
            var10 = (
                this.field_9066[var11].method_6870 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_6870
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.field_9066[this.field_9082] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.field_9066[this.field_9082].method_6870 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_6870
            )(var9, var6, var7, var1, var8);
            this.field_9082++;
        }
    }
    const var12 = arg0.method_6888();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_6889(var13);
            const var15 = ParticleManager.method_6857(var14);
            if (var15.method_6497()) {
                var2[arg0.method_6890(var13)] = true;
            }
            const var16 = {
                field_8909: arg0.method_6891(var13, 0),
                field_8908: arg0.method_6892(var13, 0)
            };
            const var17 = {
                field_8909: arg0.method_6891(var13, 1),
                field_8908: arg0.method_6892(var13, 1)
            };
            const var18 = {
                field_8909: arg0.method_6891(var13, 2),
                field_8908: arg0.method_6892(var13, 2)
            };
            this.particleEmitter[var13] = new ModelParticleSource({
                field_8906: var14,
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
            if (var24 !== undefined && var24.method_6724()) {
                continue;
            }
        }
        const var26 = arg0.method_6893(var23, field_9680);
        var1 = arg0.method_6804(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_6894(var23)) {
            var27 = AlphaMode.BLENDED;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_6838 as (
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
            if (!(var20[var19].method_6838 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('2626 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_6895 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_6895>) & typeof arg0.method_6895
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(var30 as number[]) as
            TextureAtlasesInfo | undefined;
    }
    this.field_9078 = var19;
    this.field_9065 = new Array<GeometryBatch>(this.field_9078);
    this.field_9079 = (
        this.method_6908 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_6908
    )(var20, this.field_9065, this.field_9078, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_9032: number[]; count: number }>(var22);
    for (let var33 = 0; var33 < this.field_9078; var33++) {
        (
            this.field_9065[var33].method_6840 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_6840
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_9032[0] /= var35.count;
            var35.field_9032[1] /= var35.count;
            var35.field_9032[2] /= var35.count;
            vec3.normalize(var35.field_9032);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_9078; var38++) {
        (
            this.field_9065[var38].method_6841 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_6841
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_9082; var39++) {
        (
            this.field_9066[var39].method_6841 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_6841
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.aabb = AABB(var36, var37) as {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_6425: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: AssetTransferBuffer) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.aabb!.addPoint(var41.method_6704().field_8909);
            this.aabb!.addPoint(var41.method_6705().field_8909);
            this.aabb!.addPoint(var41.method_6706().field_8909);
        }
    }
    this.aabbUpdated = true;
    if (this.field_8725 !== undefined) {
        this.uploadState(true);
    }
    var31 = undefined;
    (var32 as { field_9032: number[]; count: number }[] | undefined) = undefined;
    this.field_9068 = true;
};

// 822 obf: g.eog.m
method_7209 = (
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

// 822 obf: g.eog.o
method_7210 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 822 obf: g.eog.i
method_7211 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 822 obf: g.eog
export const ModelRT7 = ModelRT7Impl as new (
    arg0?: {
        // 822 obf: g._gmv
        method_6796: () => number;

        // 822 obf: g._pkb
        method_6881: (arg0: number) => number;

        // 822 obf: g._pkd
        method_6882: (arg0: number) => number;

        // 822 obf: g._pki
        method_6883: (arg0: number) => unknown;

        // 822 obf: g._pkk
        method_6884: (arg0: number) => unknown;

        // 822 obf: g._pkl
        method_6885: (arg0: number) => unknown;

        // 822 obf: g._pkf
        method_6886: (arg0: number, arg1: number) => unknown;

        // 822 obf: g._gmo
        method_6814: (arg0: unknown) => unknown;

        // 822 obf: g._pkg
        method_6887: (arg0: number) => unknown;

        // 822 obf: g._dmh
        method_6888: () => number;

        // 822 obf: g._pjo
        method_6889: (arg0: number) => number;

        // 822 obf: g._pjr
        method_6890: (arg0: number) => number;

        // 822 obf: g._pjt
        method_6891: (arg0: number, arg1: number) => unknown;

        // 822 obf: g._pju
        method_6892: (arg0: number, arg1: number) => unknown;

        // 822 obf: g._glw
        getFaceCount: () => number;

        // 822 obf: g._glj
        getVertexCount: () => number;

        // 822 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 822 obf: g._glu
        method_6893: (arg0: number, arg1: unknown[]) => unknown;

        // 822 obf: g._bib
        method_6804: (arg0: number) => unknown;

        // 822 obf: g._gls
        method_6894: (arg0: number) => unknown;

        // 822 obf: g._gmk
        method_6895: (arg0: {
            method_6800: () => boolean;
            method_6801: (arg0: number) => { getMaterialID: () => unknown; method_6497: () => unknown };
        }) => unknown;
    },
    arg1?:
        | {
              // 822 obf: g._gmv
              method_6796: () => number;

              // 822 obf: g._pkb
              method_6881: (arg0: number) => number;

              // 822 obf: g._pkd
              method_6882: (arg0: number) => number;

              // 822 obf: g._pki
              method_6883: (arg0: number) => unknown;

              // 822 obf: g._pkk
              method_6884: (arg0: number) => unknown;

              // 822 obf: g._pkl
              method_6885: (arg0: number) => unknown;

              // 822 obf: g._pkf
              method_6886: (arg0: number, arg1: number) => unknown;

              // 822 obf: g._gmo
              method_6814: (arg0: unknown) => unknown;

              // 822 obf: g._pkg
              method_6887: (arg0: number) => unknown;

              // 822 obf: g._dmh
              method_6888: () => number;

              // 822 obf: g._pjo
              method_6889: (arg0: number) => number;

              // 822 obf: g._pjr
              method_6890: (arg0: number) => number;

              // 822 obf: g._pjt
              method_6891: (arg0: number, arg1: number) => unknown;

              // 822 obf: g._pju
              method_6892: (arg0: number, arg1: number) => unknown;

              // 822 obf: g._glw
              getFaceCount: () => number;

              // 822 obf: g._glj
              getVertexCount: () => number;

              // 822 obf: g._gmg
              getFaceMaterial: (arg0: number) => number;

              // 822 obf: g._glu
              method_6893: (arg0: number, arg1: unknown[]) => unknown;

              // 822 obf: g._bib
              method_6804: (arg0: number) => unknown;

              // 822 obf: g._gls
              method_6894: (arg0: number) => unknown;

              // 822 obf: g._gmk
              method_6895: (arg0: {
                  method_6800: () => boolean;
                  method_6801: (arg0: number) => { getMaterialID: () => unknown; method_6497: () => unknown };
              }) => unknown;
          }
        | ModelRaw,
    arg2?: unknown,
    arg3?: unknown,
    arg4?: {
        // 822 obf: g._lly
        method_6896: () => unknown;

        // 822 obf: g._llx
        method_6897: () => { serialize: () => unknown };

        // 822 obf: g._euq
        getAABB: () => Float32Array;

        // 822 obf: g._lme
        method_6898: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

        // 822 obf: g._lmg
        method_6899: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

        // 822 obf: g._lmb
        method_6900: () => ModelParticleSource[] | undefined;
    },
    arg5?: ModelRT7[],
    arg6?: {
        // 822 obf: g._cac
        textureAtlasesInfo: unknown;
        // 822 obf: g._lnc
        field_9064: unknown;
        // 822 obf: g._llo
        field_9065: unknown[];
        // 822 obf: g._llt
        field_9066: unknown[];
        // 822 obf: g._llk
        particleEmitter: unknown;
    },
    arg7?: unknown,
    arg8?: AssetTransferBuffer,
    arg9?: unknown
) => ModelRT7;
