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

// 858 obf: g.eog
export type ModelRT7 = ModelRT7Impl;

// 858 obf: g.eog.c
let method_6008: (this: ModelRT7) => void;
// 858 obf: g.eog.e
let method_6009: (
    this: ModelRT7,
    arg0: {
        // 858 obf: g._gmv
        method_5597: () => number;

        // 858 obf: g._pkb
        method_5682: (arg0: number) => number;

        // 858 obf: g._pkd
        method_5683: (arg0: number) => number;

        // 858 obf: g._pki
        method_5684: (arg0: number) => number | undefined;

        // 858 obf: g._pkk
        method_5685: (arg0: number) => number | undefined;

        // 858 obf: g._pkl
        method_5686: (arg0: number) => number | undefined;

        // 858 obf: g._pkf
        method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 858 obf: g._gmo
        method_5615: (arg0: number) => number;

        // 858 obf: g._pkg
        method_5688: (arg0: number) => number | undefined;

        // 858 obf: g._dmh
        method_5689: () => number;

        // 858 obf: g._pjo
        method_5690: (arg0: number) => number;

        // 858 obf: g._pjr
        method_5691: (arg0: number) => number;

        // 858 obf: g._pjt
        method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 858 obf: g._pju
        method_5693: (arg0: number, arg1: number) => number | undefined;

        // 858 obf: g._glw
        getFaceCount: () => number;

        // 858 obf: g._glj
        getVertexCount: () => number;

        // 858 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 858 obf: g._glu
        method_5694: (arg0: number, arg1: unknown[]) => unknown;

        // 858 obf: g._bib
        method_5605: (arg0: number) => number | undefined;

        // 858 obf: g._gls
        method_5695: (arg0: number) => boolean;

        // 858 obf: g._gmk
        method_5696: (arg0: {
            method_5601: () => boolean;
            method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 858 obf: g.eog.m
let method_6010: (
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
// 858 obf: g.eog.o
let method_6011: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 858 obf: g.eog.i
let method_6012: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// 858 obf: g.eog.l
const field_7927 = 1;
// 858 obf: g.eog.n
const field_7928 = 2;
// 858 obf: g.eog.g
const field_7929 = 3;
// 858 obf: g.eog.k
const field_7930 = new Float32Array(3);
// 858 obf: g.eog.r
const field_7931 = new Float32Array(3);
// 858 obf: g.eog.p
const field_7932 = new Float32Array(3);
// 858 obf: g.eog.j
const field_7933 = new Float32Array(4);
// 858 obf: g.eog.q
const field_7934 = new Float32Array(4);
// 858 obf: g.eog.b
const field_7935 = mat4_.create();
// 858 obf: g.eog.h
const field_7936 = mat4_.create();
// 858 obf: g.eog.a
const field_7937 = new Array<unknown>(3);
// 858 obf: g.eog
class ModelRT7Impl {
    // 858 obf: g.eog._bi
    field_6982: {
        isDepthTextureSupported: () => unknown;
        method_5725: () => unknown;
        setBlendState: (arg0: boolean) => void;
        disableDepthMask: () => void;
        enableDepthMask: () => void;
        method_5726: () => void;
        method_5376: () => void;
    };
    // 858 obf: g.eog._lku
    field_7324: boolean;
    // 858 obf: g.eog._lkv
    field_7325: boolean;
    // 858 obf: g.eog._lkx
    field_7326: {
        // 858 obf: g._gmv
        method_5597: () => number;

        // 858 obf: g._pkb
        method_5682: (arg0: number) => number;

        // 858 obf: g._pkd
        method_5683: (arg0: number) => number;

        // 858 obf: g._pki
        method_5684: (arg0: number) => number | undefined;

        // 858 obf: g._pkk
        method_5685: (arg0: number) => number | undefined;

        // 858 obf: g._pkl
        method_5686: (arg0: number) => number | undefined;

        // 858 obf: g._pkf
        method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 858 obf: g._gmo
        method_5615: (arg0: number) => number;

        // 858 obf: g._pkg
        method_5688: (arg0: number) => number | undefined;

        // 858 obf: g._dmh
        method_5689: () => number;

        // 858 obf: g._pjo
        method_5690: (arg0: number) => number;

        // 858 obf: g._pjr
        method_5691: (arg0: number) => number;

        // 858 obf: g._pjt
        method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 858 obf: g._pju
        method_5693: (arg0: number, arg1: number) => number | undefined;

        // 858 obf: g._glw
        getFaceCount: () => number;

        // 858 obf: g._glj
        getVertexCount: () => number;

        // 858 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 858 obf: g._glu
        method_5694: (arg0: number, arg1: unknown[]) => unknown;

        // 858 obf: g._bib
        method_5605: (arg0: number) => number | undefined;

        // 858 obf: g._gls
        method_5695: (arg0: number) => boolean;

        // 858 obf: g._gmk
        method_5696: (arg0: {
            method_5601: () => boolean;
            method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
        }) => unknown;
    } | null;
    // 858 obf: g.eog._das
    field_7327: unknown;
    // 858 obf: g.eog._cac
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 858 obf: g.eog._lkz
    field_7328: unknown;
    // 858 obf: g.eog._lla
    field_7329: EffectList;
    // 858 obf: g.eog._llc
    field_7330: unknown;
    // 858 obf: g.eog._lld
    field_7331: EffectList;
    // 858 obf: g.eog._lle
    field_7332: boolean;
    // 858 obf: g.eog._llg
    aabbUpdated: boolean;
    // 858 obf: g.eog._daw
    aabb: {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_5226: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: AssetTransferBuffer) => void;
    } | null;
    // 858 obf: g.eog._hwe
    method_5635: boolean;
    // 858 obf: g.eog._hoh
    field_7287: { isModifiesAlpha: () => boolean } | undefined;
    // 858 obf: g.eog._llh
    billboard: null;
    // 858 obf: g.eog._bzy
    field_7333: null;
    // 858 obf: g.eog._bzz
    field_7334: boolean;
    // 858 obf: g.eog._llj
    destroyed: boolean;
    // 858 obf: g.eog._llk
    particleEmitter: ModelParticleSource[] | undefined;
    // 858 obf: g.eog._llm
    field_7335: number;
    // 858 obf: g.eog._lln
    field_7336: number | undefined;
    // 858 obf: g.eog._llo
    field_7322: GeometryBatch[] | undefined;
    // 858 obf: g.eog._llp
    field_7337: number | undefined;
    // 858 obf: g.eog._llq
    field_7338: number | undefined;
    // 858 obf: g.eog._llr
    field_7339: number;
    // 858 obf: g.eog._llt
    field_7323: BillboardBatch[] | undefined;
    // 858 obf: g.fnv._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 858 obf: g.fnv._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 858 obf: g.fnv._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 858 obf: g.fnv._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 858 obf: g.fnv._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 858 obf: g.fnv._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 858 obf: g.fnv._qco
    trackerResourceID: number | undefined;
    // 858 obf: g.fnv._qcp
    referenceCount!: number;
    // 858 obf: g.fnv._hqj
    entityType!: number;

    // 858 obf: g.eog.<init>
    constructor(
        arg0?: {
            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pki
            method_5684: (arg0: number) => number | undefined;

            // 858 obf: g._pkk
            method_5685: (arg0: number) => number | undefined;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number | undefined;

            // 858 obf: g._pkf
            method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._gmo
            method_5615: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number | undefined;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjr
            method_5691: (arg0: number) => number;

            // 858 obf: g._pjt
            method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._pju
            method_5693: (arg0: number, arg1: number) => number | undefined;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: g._glu
            method_5694: (arg0: number, arg1: unknown[]) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => number | undefined;

            // 858 obf: g._gls
            method_5695: (arg0: number) => boolean;

            // 858 obf: g._gmk
            method_5696: (arg0: {
                method_5601: () => boolean;
                method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pki
            method_5684: (arg0: number) => number | undefined;

            // 858 obf: g._pkk
            method_5685: (arg0: number) => number | undefined;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number | undefined;

            // 858 obf: g._pkf
            method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._gmo
            method_5615: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number | undefined;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjr
            method_5691: (arg0: number) => number;

            // 858 obf: g._pjt
            method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._pju
            method_5693: (arg0: number, arg1: number) => number | undefined;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: g._glu
            method_5694: (arg0: number, arg1: unknown[]) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => number | undefined;

            // 858 obf: g._gls
            method_5695: (arg0: number) => boolean;

            // 858 obf: g._gmk
            method_5696: (arg0: {
                method_5601: () => boolean;
                method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
            }) => unknown;
        },
        arg2?: typeof ModelRT7Impl.prototype.field_6982,
        arg3?: unknown,
        arg4?: {
            // 858 obf: g._lly
            method_5697: () => boolean;

            // 858 obf: g._llx
            method_5698: () => { serialize: () => unknown };

            // 858 obf: g._euq
            getAABB: () => Float32Array;

            // 858 obf: g._lme
            method_5699: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 858 obf: g._lmg
            method_5700: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 858 obf: g._lmb
            method_5701: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5698: () => TextureAtlasesInfo | undefined;
            method_5701: () => ModelParticleSource[] | undefined;
            method_5699: () => unknown[];
            method_5703: () => number | undefined;
            method_5700: () => unknown[];
        }[],
        arg6?: {
            // 858 obf: g._cac
            textureAtlasesInfo: unknown;
            // 858 obf: g._lnc
            field_7321: unknown;
            // 858 obf: g._llo
            field_7322: unknown[];
            // 858 obf: g._llt
            field_7323: unknown[];
            // 858 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: AssetTransferBuffer,
        arg9?: unknown
    ) {
        this.field_6982 = arg2 as {
            isDepthTextureSupported: () => unknown;
            method_5725: () => unknown;
            setBlendState: (arg0: boolean) => void;
            disableDepthMask: () => void;
            enableDepthMask: () => void;
            method_5726: () => void;
            method_5376: () => void;
        };
        this.field_7324 = true;
        this.field_7325 = false;
        this.field_7326 = null;
        this.field_7327 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_7328 = undefined;
        this.field_7329 = new EffectList();
        this.field_7330 = undefined;
        this.field_7331 = new EffectList();
        this.field_7332 = false;
        this.aabbUpdated = false;
        this.aabb = null;
        this.method_5635 = false;
        this.field_7287 = undefined;
        this.billboard = null;
        this.field_7333 = null;
        this.field_7334 = false;
        this.destroyed = false;
        this.particleEmitter = undefined;
        this.field_7335 = 0;
        this.field_7336 = undefined;
        this.field_7322 = undefined;
        this.field_7337 = 0;
        this.field_7338 = 0;
        this.field_7339 = 0;
        this.field_7323 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 858 obf: g.eog._bg
    init(
        arg0?: {
            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pki
            method_5684: (arg0: number) => number | undefined;

            // 858 obf: g._pkk
            method_5685: (arg0: number) => number | undefined;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number | undefined;

            // 858 obf: g._pkf
            method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._gmo
            method_5615: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number | undefined;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjr
            method_5691: (arg0: number) => number;

            // 858 obf: g._pjt
            method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._pju
            method_5693: (arg0: number, arg1: number) => number | undefined;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: g._glu
            method_5694: (arg0: number, arg1: unknown[]) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => number | undefined;

            // 858 obf: g._gls
            method_5695: (arg0: number) => boolean;

            // 858 obf: g._gmk
            method_5696: (arg0: {
                method_5601: () => boolean;
                method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pki
            method_5684: (arg0: number) => number | undefined;

            // 858 obf: g._pkk
            method_5685: (arg0: number) => number | undefined;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number | undefined;

            // 858 obf: g._pkf
            method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._gmo
            method_5615: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number | undefined;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjr
            method_5691: (arg0: number) => number;

            // 858 obf: g._pjt
            method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._pju
            method_5693: (arg0: number, arg1: number) => number | undefined;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: g._glu
            method_5694: (arg0: number, arg1: unknown[]) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => number | undefined;

            // 858 obf: g._gls
            method_5695: (arg0: number) => boolean;

            // 858 obf: g._gmk
            method_5696: (arg0: {
                method_5601: () => boolean;
                method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 858 obf: g._lly
            method_5697: () => boolean;

            // 858 obf: g._llx
            method_5698: () => { serialize: () => unknown };

            // 858 obf: g._euq
            getAABB: () => Float32Array;

            // 858 obf: g._lme
            method_5699: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 858 obf: g._lmg
            method_5700: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 858 obf: g._lmb
            method_5701: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5698: () => TextureAtlasesInfo | undefined;
            method_5701: () => ModelParticleSource[] | undefined;
            method_5699: () => unknown[];
            method_5703: () => number | undefined;
            method_5700: () => unknown[];
        }[],
        arg6?: {
            // 858 obf: g._cac
            textureAtlasesInfo: unknown;
            // 858 obf: g._lnc
            field_7321: unknown;
            // 858 obf: g._llo
            field_7322: unknown[];
            // 858 obf: g._llt
            field_7323: unknown[];
            // 858 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: AssetTransferBuffer,
        arg8?: unknown
    ): void;
    init(
        this: ModelRT7,
        arg0?: {
            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pki
            method_5684: (arg0: number) => number | undefined;

            // 858 obf: g._pkk
            method_5685: (arg0: number) => number | undefined;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number | undefined;

            // 858 obf: g._pkf
            method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._gmo
            method_5615: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number | undefined;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjr
            method_5691: (arg0: number) => number;

            // 858 obf: g._pjt
            method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._pju
            method_5693: (arg0: number, arg1: number) => number | undefined;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: g._glu
            method_5694: (arg0: number, arg1: unknown[]) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => number | undefined;

            // 858 obf: g._gls
            method_5695: (arg0: number) => boolean;

            // 858 obf: g._gmk
            method_5696: (arg0: {
                method_5601: () => boolean;
                method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pki
            method_5684: (arg0: number) => number | undefined;

            // 858 obf: g._pkk
            method_5685: (arg0: number) => number | undefined;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number | undefined;

            // 858 obf: g._pkf
            method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._gmo
            method_5615: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number | undefined;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjr
            method_5691: (arg0: number) => number;

            // 858 obf: g._pjt
            method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._pju
            method_5693: (arg0: number, arg1: number) => number | undefined;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: g._glu
            method_5694: (arg0: number, arg1: unknown[]) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => number | undefined;

            // 858 obf: g._gls
            method_5695: (arg0: number) => boolean;

            // 858 obf: g._gmk
            method_5696: (arg0: {
                method_5601: () => boolean;
                method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 858 obf: g._lly
            method_5697: () => unknown;

            // 858 obf: g._llx
            method_5698: () => { serialize: () => unknown };

            // 858 obf: g._euq
            getAABB: () => Float32Array;

            // 858 obf: g._lme
            method_5699: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 858 obf: g._lmg
            method_5700: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 858 obf: g._lmb
            method_5701: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5698: () => TextureAtlasesInfo | undefined;
            method_5701: () => ModelParticleSource[] | undefined;
            method_5699: () => unknown[];
            method_5703: () => number | undefined;
            method_5700: () => unknown[];
        }[],
        arg6?: {
            // 858 obf: g._cac
            textureAtlasesInfo: unknown;
            // 858 obf: g._lnc
            field_7321: unknown;
            // 858 obf: g._llo
            field_7322: unknown[];
            // 858 obf: g._llt
            field_7323: unknown[];
            // 858 obf: g._llk
            particleEmitter: unknown;
        },
        arg7?: AssetTransferBuffer,
        arg8?: unknown
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_6009.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_6009.call(this, arg1);
            }

            method_6008.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_6009.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_6009.call(this, arg1, arg3);
            }

            method_6008.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.aabb = (AABB as ((arg0: { field_6800: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                field_6800: arg6.field_7321
            }) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_5226: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_7335 = arg6.field_7322.length;
            this.field_7322 = new Array<GeometryBatch>(this.field_7335);
            for (let var1 = 0; var1 < this.field_7335; var1++) {
                this.field_7322[var1] = new (
                    GeometryBatch as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: unknown
                    ) => GeometryBatch) &
                        typeof GeometryBatch
                )(undefined, undefined, undefined, undefined, arg6.field_7322[var1]);
            }
            this.field_7339 = arg6.field_7323.length;
            this.field_7323 = new Array<BillboardBatch>(this.field_7339);
            for (let var2 = 0; var2 < this.field_7339; var2++) {
                this.field_7323[var2] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, arg6.field_7323[var2], undefined);
            }
            this.particleEmitter = arg6.particleEmitter as ModelParticleSource[] | undefined;
            if (this.particleEmitter !== undefined) {
                for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                    this.particleEmitter[var3] = new ModelParticleSource(
                        this.particleEmitter[var3] as {
                            // 858 obf: g._drz
                            field_7163?: number;
                            // 858 obf: g._cbl
                            vertexA?: unknown;
                            // 858 obf: g._cbm
                            vertexB?: unknown;
                            // 858 obf: g._cbn
                            vertexC?: unknown;
                            // 858 obf: g._dsb
                            field_7164?: number;
                            // 858 obf: g._dax
                            serialisedPacket?: AssetTransferBuffer;
                        }
                    );
                }
            }
            method_6008.call(this);
        } else if (arg7 !== undefined) {
            this.field_7335 = arg7.g1();
            this.field_7322 = new Array<GeometryBatch>(this.field_7335);
            for (let var4 = 0; var4 < this.field_7335; var4++) {
                this.field_7322[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_7339 = arg7.g1();
            this.field_7323 = new Array<BillboardBatch>(this.field_7339);
            for (let var5 = 0; var5 < this.field_7339; var5++) {
                this.field_7323[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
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
                    field_7207: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_7335; var9++) {
                        (this.field_7322[var9].method_5645 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_7339; var10++) {
                        (this.field_7323[var10].method_5645 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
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
                method_5226: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            method_6008.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_5697()) {
                throw new Error('2624 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_5698().serialize()
            );
            this.aabb = AABB(arg4.getAABB()) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_5226: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: AssetTransferBuffer) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_5699();
            this.field_7335 = var11.length;
            this.field_7322 = new Array<GeometryBatch>(this.field_7335);
            for (let var12 = 0; var12 < this.field_7335; var12++) {
                this.field_7322[var12] = new (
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
            const var13 = arg4.method_5700();
            this.field_7339 = var13.length;
            this.field_7323 = new Array<BillboardBatch>(this.field_7339);
            for (let var14 = 0; var14 < this.field_7339; var14++) {
                this.field_7323[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_5701();
            if (var15 !== undefined) {
                this.particleEmitter = method_6012(var15);
            }
            method_6008.call(this);
        } else if (arg5 !== undefined) {
            this.field_7322 = new Array<GeometryBatch>(0);
            this.field_7323 = new Array<BillboardBatch>(0);
            this.aabb = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_5226: () => unknown;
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
                    // 858 obf: g._euq
                    getAABB: () => unknown;

                    // 858 obf: g._llx
                    method_5698: () => TextureAtlasesInfo | undefined;

                    // 858 obf: g._lmb
                    method_5701: () => ModelParticleSource[] | undefined;

                    // 858 obf: g._lme
                    method_5699: () => unknown[];

                    // 858 obf: g._llw
                    method_5703: () => number | undefined;

                    // 858 obf: g._lmg
                    method_5700: () => unknown[];
                } = arg5[var17];
                this.aabb!.addBox(var18.getAABB());
                (this.textureAtlasesInfo.method_5566 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_5566)(
                    var18.method_5698()
                );
                const var19 = var18.method_5701();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_5699();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.field_7322.length; var24++) {
                        const var25 = this.field_7322[var24];
                        if (!(var25.method_5637 as ((arg0: typeof var22) => boolean) & typeof var25.method_5637)(var22)) {
                            continue;
                        }
                        (var25.method_5634 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_5634)(
                            var22,
                            var18.method_5703()
                        );
                        var23 = true;
                        break;
                    }
                    if (!var23) {
                        this.field_7322.push(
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_5703())
                        );
                        this.field_7335++;
                    }
                }
                const var26 = var18.method_5700();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.field_7323.length; var30++) {
                        const var31 = this.field_7323[var30];
                        if (!(var31.method_5637 as ((arg0: typeof var28) => boolean) & typeof var31.method_5637)(var28)) {
                            continue;
                        }
                        (var31.method_5634 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_5634)(
                            var28,
                            var18.method_5703()
                        );
                        var29 = true;
                        break;
                    }
                    if (!var29) {
                        this.field_7323.push(
                            new (
                                BillboardBatch as (new (
                                    arg0: undefined,
                                    arg1: typeof var28,
                                    arg2: undefined,
                                    arg3: unknown
                                ) => BillboardBatch) &
                                    typeof BillboardBatch
                            )(undefined, var28, undefined, var18.method_5703())
                        );
                        this.field_7339++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.field_7322.length; var32++) {
                this.field_7322[var32].method_5638();
            }
            for (let var33 = 0; var33 < this.field_7323.length; var33++) {
                this.field_7323[var33].method_5638();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 858 obf: g._euq
                        getAABB: () => unknown;

                        // 858 obf: g._llx
                        method_5698: () => TextureAtlasesInfo | undefined;

                        // 858 obf: g._lmb
                        method_5701: () => ModelParticleSource[] | undefined;

                        // 858 obf: g._lme
                        method_5699: () => unknown[];

                        // 858 obf: g._llw
                        method_5703: () => number | undefined;

                        // 858 obf: g._lmg
                        method_5700: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_5701();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.field_7164 = var36.method_5703();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.useTextures();
            method_6008.call(this);
        } else {
            throw new Error('2625 ');
        }
    }

    // 858 obf: g.eog._llv
    method_5704(arg0: typeof ModelRT7Impl.prototype.field_6982): void {
        this.field_6982 = arg0;
    }

    // 858 obf: g.eog._llw
    method_5703(): unknown {
        return this.field_7327;
    }

    // 858 obf: g.eog._llx
    method_5698(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 858 obf: g.eog._euq
    getAABB(): unknown {
        return this.aabb;
    }

    // 858 obf: g.eog._lly
    method_5697(): boolean {
        return this.field_7334;
    }

    // 858 obf: g.eog._lma
    method_5705(): boolean {
        return this.destroyed;
    }

    // 858 obf: g.eog._lmb
    method_5701(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 858 obf: g.eog._lmd
    method_5706(): number {
        return this.field_7335 + this.field_7339;
    }

    // 858 obf: g.eog._lme
    method_5699(): GeometryBatch[] | undefined {
        return this.field_7322;
    }

    // 858 obf: g.eog._lmg
    method_5700(): BillboardBatch[] | undefined {
        return this.field_7323;
    }

    // 858 obf: g.eog._lmh
    method_5707(): boolean {
        return this.field_7335 + this.field_7339 === 0 && this.particleEmitter === undefined;
    }

    // 858 obf: g.eog._lmi
    method_5708(): void;
    method_5708(this: ModelRT7): void {
        this.field_7324 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_7326);
    }

    // 858 obf: g.eog._lmk
    method_5709(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number | undefined;

            // 858 obf: g._pki
            method_5684: (arg0: number) => number | undefined;

            // 858 obf: g._pkk
            method_5685: (arg0: number) => number | undefined;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number | undefined;

            // 858 obf: g._pkf
            method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._gmo
            method_5615: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number | undefined;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjr
            method_5691: (arg0: number) => number;

            // 858 obf: g._pjt
            method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 858 obf: g._pju
            method_5693: (arg0: number, arg1: number) => number | undefined;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: g._glu
            method_5694: (arg0: number, arg1: unknown[]) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => number | undefined;

            // 858 obf: g._gls
            method_5695: (arg0: number) => boolean;

            // 858 obf: g._gmk
            method_5696: (arg0: {
                method_5601: () => boolean;
                method_5602: (arg0: number) => { getMaterialID: unknown; method_5298: unknown };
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
                    (var4.method_5640 as ((arg0: typeof arg3) => void) & typeof var4.method_5640)(arg3);
                }
            }
        }
        return var1;
    }

    // 858 obf: g.eog.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_7334) {
            throw new Error('2627 ');
        }
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            this.field_7322![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_7339; var2++) {
            this.field_7323![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.aabb!.transform(arg0);
    }

    // 858 obf: g.eog.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_7334) {
            throw new Error('2628 ');
        }
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            this.field_7322![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_7339; var2++) {
            this.field_7323![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.aabb!.translate(arg0);
    }

    // 858 obf: g.eog.rotate
    rotate(arg0: unknown, arg1: unknown): void;
    rotate(this: ModelRT7, arg0: number[] | Float32Array, arg1: boolean): void {
        if (this.field_7334) {
            throw new Error('2629 ');
        }
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            this.field_7322![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_7339; var2++) {
            this.field_7323![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.toMat4(arg0, field_7935);
        this.aabb!.transform(field_7935);
    }

    // 858 obf: g.eog._dsg
    zoneAngle(arg0: number, arg1: unknown): void;
    zoneAngle(this: ModelRT7, arg0: number, arg1: boolean): void {
        if (this.field_7334) {
            throw new Error('2630 ');
        }
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            this.field_7322![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_7339; var2++) {
            this.field_7323![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4_.identity(field_7935);
        mat4_.rotateY(field_7935, (Math.PI * 2 * arg0) / 4);
        this.aabb!.transform(field_7935);
    }

    // 858 obf: g.eog._hwp
    method_5644(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_7334) {
            throw new Error('2631 ');
        }
        const var1 = this.aabb!.getMaxPoint()[1];
        const var2 = this.aabb!.getHeight();
        for (let var3 = 0; var3 < this.field_7335; var3++) {
            (
                this.field_7322![var3].method_5644 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_6010
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_6010);
        }
        for (let var4 = 0; var4 < this.field_7339; var4++) {
            (
                this.field_7323![var4].method_5644 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_6010
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_6010);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_5505().field_7166;
                var6[1] = method_6010(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_5506().field_7166;
                var7[1] = method_6010(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_5507().field_7166;
                var8[1] = method_6010(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 858 obf: g.eog._lmm
    method_5710(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
            field_7930[0] = field_7930[2] = 0;
            field_7930[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4_.identity();
            }
            mat4_.translate(var1, field_7930);
        }
        return var1;
    }

    // 858 obf: g.eog._lmq
    method_5711(): boolean {
        if (this.field_7339 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            if (this.field_7322![var1].getAlphaMode() === AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: g.eog._lmr
    method_5712(): boolean {
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            if (this.field_7322![var1].getAlphaMode() !== AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: g.eog._ccj
    uploadState(arg0: boolean): undefined {
        if (this.field_7334 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            (
                this.field_7322![var1].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5725: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_5726: () => void;
                    method_5376: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.uploadState
            )(this.field_6982);
        }
        for (let var2 = 0; var2 < this.field_7339; var2++) {
            (
                this.field_7323![var2].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5725: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_5726: () => void;
                    method_5376: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.uploadState
            )(this.field_6982);
        }
        this.field_7334 = true;
    }

    // 858 obf: g.eog._lms
    method_5713(): boolean | undefined {
        if (!this.field_7324) {
            this.method_5708();
        }
        if (!this.field_7324) {
            return false;
        }
    }

    // 858 obf: g.eog._lmu
    method_5714(arg0: unknown): void {
        this.field_7287 = arg0 as { isModifiesAlpha: () => boolean } | undefined;
        if (this.field_7287 === null || !this.method_5635) {
            this.field_7287 = undefined;
        }
    }

    // 858 obf: g.eog._lmv
    method_5715(
        arg0: {
            // 858 obf: g._npc
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_7332 = false;
        const var1 = EffectManager.getEffectState();
        if (var1!.isEffectEnabled(EffectId.field_6999)) {
            const var2 = var1!.getEffect(EffectId.field_6999);
            if ((var2 as { method_5403: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_5403(arg1, this.aabb!.method_5226(), arg0.viewMatrix)) {
                this.field_7332 = true;
            }
        }
    }

    // 858 obf: g.eog._lmx
    method_5716(arg0?: number, arg1?: number[]): boolean {
        this.field_7337 = 0;
        this.field_7338 = this.field_7335;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_7287 !== undefined && this.field_7287.isModifiesAlpha())) {
                if (arg0 !== AlphaMode.BLENDED) {
                    return false;
                }
            } else if (arg0 === AlphaMode.BLENDED) {
                this.field_7337 = this.field_7336;
            } else {
                this.field_7338 = this.field_7336;
            }
        }
        return true;
    }

    // 858 obf: g.eog._cdh
    method_5717(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_7328 = ShaderType.MODEL_GEOMETRY;
        this.field_7329.enable(EffectType.field_6941);
        if (this.field_6982.isDepthTextureSupported()) {
            this.field_7329.enable(EffectType.field_6942);
        }
        if (this.field_7287 !== undefined) {
            this.field_7329.enable(EffectType.field_6935);
        }
        const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (var2.method_5426() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_7329.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7329.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_7330 = ShaderType.MODEL_BILLBOARD;
            this.field_7331 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7331.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7332) {
                this.field_7331.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7287 !== undefined) {
                this.field_7331.enable(EffectType.field_6936);
            }
        }
    }

    // 858 obf: g.eog._cdi
    method_5718(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_5721(arg0, arg1, arg2);
        this.field_7329.enable(EffectType.field_6932);
        this.field_7331.enable(EffectType.field_6932);
    }

    // 858 obf: g.eog._cdj
    method_5719(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_7328 = ShaderType.MODEL_GEOMETRY;
        this.field_7329.enable(EffectType.field_6940);
        this.field_7329.enable(EffectType.field_6941);
        if (this.field_6982.isDepthTextureSupported()) {
            this.field_7329.enable(EffectType.field_6942);
        }
        if (this.field_7287 !== undefined) {
            this.field_7329.enable(EffectType.field_6935);
        }
        const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7329.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7329.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_7330 = ShaderType.MODEL_BILLBOARD;
            this.field_7331 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7331.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7332) {
                this.field_7331.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7287 !== undefined) {
                this.field_7331.enable(EffectType.field_6936);
            }
        }
    }

    // 858 obf: g.eog._cdl
    method_5720(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_7328 = ShaderType.MODEL_GEOMETRY;
        this.field_7329.enable(EffectType.field_6940);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7329.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7329.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (!arg1) {
            if (this.field_7287 !== undefined) {
                this.field_7329.enable(EffectType.field_6935);
            }
            if (arg2 && var1!.isEffectEnabled(EffectId.field_6934)) {
                this.field_7329.enable(EffectType.field_6934);
            }
        }
        if (arg0) {
            this.field_7330 = ShaderType.MODEL_BILLBOARD;
            this.field_7331 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7331.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7287 !== undefined) {
                this.field_7331.enable(EffectType.field_6936);
            }
        }
        this.field_7329.enable(EffectType.field_6946);
        this.field_7331.enable(EffectType.field_6946);
    }

    // 858 obf: g.eog._cdn
    method_5721(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_7328 = ShaderType.MODEL_GEOMETRY;
        this.field_7329.enable(EffectType.field_6940);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7329.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7329.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg1) {
            this.field_7329.enable(EffectType.field_6929);
        } else {
            this.field_7329.enable(EffectType.field_6930);
        }
        if (this.field_7332) {
            this.field_7329.enable(EffectType.DISTANCE_FOG);
        }
        if (!arg1) {
            const var2 = var1!.getEffect(EffectId.POINTLIGHT);
            if (var2.isEnabled() && (var2 as { method_5453: () => number }).method_5453() > 0) {
                this.field_7329.enable(EffectType.POINT_LIGHTING);
            }
            if (var1!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.field_7329.enable(EffectType.SHADOW_MAP);
                if (this.field_6982.isDepthTextureSupported()) {
                    this.field_7329.enable(EffectType.field_6942);
                }
                const var3 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_5278(this.field_7329, var3.method_5426());
            }
            if (this.field_7287 !== undefined) {
                this.field_7329.enable(EffectType.field_6935);
            }
            if (arg2 && var1!.isEffectEnabled(EffectId.field_6934)) {
                this.field_7329.enable(EffectType.field_6934);
            }
        }
        if (ReflectionManager.method_5540()) {
            this.field_7329.enable(EffectType.field_6937);
        }
        if (var1!.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            this.field_7329.enable(EffectType.LIGHT_SCATTERING);
        }
        if (arg0) {
            this.field_7330 = ShaderType.MODEL_BILLBOARD;
            this.field_7331 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7331.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7332) {
                this.field_7331.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7287 !== undefined) {
                this.field_7331.enable(EffectType.field_6936);
            }
        }
    }

    // 858 obf: g.eog._cdt
    method_5646(
        arg0: unknown,
        arg1: {
            // 858 obf: g._npc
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
        this.method_5713();
        if (ReflectionManager.method_5541()) {
            return;
        }
        this.method_5714(arg4);
        this.method_5715(arg1, arg2);
        if (!this.method_5716(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_5368(EffectId.field_7003);
        const var3 = var1!.method_5368(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var1!.method_5368(EffectId.field_6932);
        const var5 = var1!.method_5368(EffectId.field_7005);
        const var6 = var1!.method_5368(EffectId.field_6946);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_7339 > 0 && (arg6 === undefined || arg6 === AlphaMode.BLENDED);
        this.field_7329.reset();
        this.field_7331.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_5717(var7);
        } else if (var4) {
            this.method_5718(var7, arg5, arg8);
        } else if (var5) {
            this.method_5719(var7);
        } else if (var6) {
            this.method_5720(var7, arg5, arg8);
        } else {
            this.method_5721(var7, arg5, arg8);
            if (this.field_6982.method_5725()) {
                this.field_7329.enable(EffectType.field_6932);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_7337; var9! < this.field_7338!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.field_7322![var9!].method_5646 as ((
                        arg0_2: {
                            isDepthTextureSupported: () => unknown;
                            method_5725: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_5726: () => void;
                            method_5376: () => void;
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
                        typeof GeometryBatch.prototype.method_5646
                )(
                    this.field_6982,
                    var1,
                    this.field_7328,
                    this.field_7329,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_7287,
                    arg9
                );
        }
        if (var7) {
            this.field_6982.setBlendState(true);
            this.field_6982.disableDepthMask();
            for (let var10: number | undefined = 0; var10 < this.field_7339; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.field_7323![var10].method_5646 as ((
                            arg0: {
                                isDepthTextureSupported: () => unknown;
                                method_5725: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                disableDepthMask: () => void;
                                enableDepthMask: () => void;
                                method_5726: () => void;
                                method_5376: () => void;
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
                            typeof BillboardBatch.prototype.method_5646
                    )(
                        this.field_6982,
                        var1,
                        this.field_7330,
                        this.field_7331,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_7287,
                        arg9
                    );
            }
            this.field_6982.enableDepthMask();
        }
        this.field_6982.method_5726();
        this.field_6982.method_5376();
        return var8;
    }

    // 858 obf: g.eog._cdp
    gatherDrawCommands(
        arg0: {
            // 858 obf: g._bzd
            isDrawGathering: (arg0: number) => unknown;
            // 858 obf: g._gyr
            drawRenderPassType: number;

            // 858 obf: g._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: {
            // 858 obf: g._npc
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
        this.method_5713();
        if (ReflectionManager.method_5541()) {
            return;
        }
        this.method_5714(arg5);
        this.method_5715(arg2, arg3);
        if (!this.method_5716(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_5368(EffectId.field_7003);
        const var3 = var1!.method_5368(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var1!.method_5368(EffectId.field_6932);
        const var5 = var1!.method_5368(EffectId.field_7005);
        const var6 = var1!.method_5368(EffectId.field_6946);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_7339 > 0 && (arg7 === undefined || arg7 === AlphaMode.BLENDED);
        this.field_7329.reset();
        this.field_7331.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_5717(var7);
        } else if (var4) {
            this.method_5718(var7, arg6, arg9);
        } else if (var5) {
            this.method_5719(var7);
        } else if (var6) {
            this.method_5720(var7, arg6, arg9);
        } else {
            this.method_5721(var7, arg6, arg9);
            if (this.field_6982.method_5725()) {
                this.field_7329.enable(EffectType.field_6932);
            }
        }

        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_5722(arg0, var7, arg0.drawRenderPassType, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_6946 && arg0.isDrawGathering(RenderPassType.field_6946)) {
            this.field_7329.reset();
            this.field_7331.reset();
            this.method_5720(var7, arg6, arg9);
            this.method_5722(arg0, var7, RenderPassType.field_6946, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7005 && arg0.isDrawGathering(RenderPassType.field_7005)) {
            this.field_7329.reset();
            this.field_7331.reset();
            this.method_5719(var7);
            this.method_5722(arg0, var7, RenderPassType.field_7005, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_6932 && arg0.isDrawGathering(RenderPassType.field_6932)) {
            var7 = false;
            this.field_7329.reset();
            this.field_7331.reset();
            this.method_5718(var7, arg6, arg9);
            this.method_5722(arg0, var7, RenderPassType.field_6932, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_6982.method_5726();
    }

    // 858 obf: g.eog._cdq
    method_5722(
        arg0: {
            // 858 obf: g._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: number,
        arg3: {
            // 858 obf: g._npc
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
        this.field_7329.copyState(var2);
        for (let var3: number | undefined = this.field_7337; var3! < this.field_7338!; var3!++) {
            const var4: unknown = (
                this.field_7322![var3!].gatherDrawCommands as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        isDepthTextureSupported: () => unknown;
                        method_5725: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        disableDepthMask: () => void;
                        enableDepthMask: () => void;
                        method_5726: () => void;
                        method_5376: () => void;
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
                this.field_6982,
                var1,
                this.field_7328,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_7287,
                arg8
            );
            arg0.append2(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.reset();
            this.field_7331.copyState(var5);
            for (let var6: number | undefined = 0; var6 < this.field_7339; var6++) {
                const var7: unknown = (
                    this.field_7323![var6].gatherDrawCommands as ((
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            isDepthTextureSupported: () => unknown;
                            method_5725: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_5726: () => void;
                            method_5376: () => void;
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
                    this.field_6982,
                    var1,
                    this.field_7330,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_7287,
                    arg8
                );
                arg0.append2(arg2, var7);
            }
        }
    }

    // 858 obf: g.eog._lmz
    method_5723(
        arg0: {
            // 858 obf: g._lab
            method_5702: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 858 obf: g._rh
                  method_5626: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_5635) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_5508()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_5505();
            const var8 = var5.method_5506();
            const var9 = var5.method_5507();
            vec3.set(var7.field_7166, field_7930);
            vec3.set(var8.field_7166, field_7931);
            vec3.set(var9.field_7166, field_7932);
            if (arg2 !== undefined) {
                if (var7.field_7165 !== undefined) {
                    var1 = arg2.method_5626(null, var7.field_7165, field_7936);
                    mat4_.method_5221(var1 as number[] | Float32Array<ArrayBufferLike>, field_7930);
                }
                if (var8.field_7165 !== undefined) {
                    if (var8.field_7165 === var7.field_7165) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_5626(null, var8.field_7165, field_7936);
                    }
                    mat4_.method_5221(var2 as number[] | Float32Array<ArrayBufferLike>, field_7931);
                }
                if (var9.field_7165 !== undefined) {
                    if (var9.field_7165 === var7.field_7165) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_5626(null, var9.field_7165, field_7936);
                    }
                    mat4_.method_5221(var3 as number[] | Float32Array<ArrayBufferLike>, field_7932);
                }
            }
            mat4_.multiplyVec3(arg1, field_7930);
            mat4_.multiplyVec3(arg1, field_7931);
            mat4_.multiplyVec3(arg1, field_7932);
            arg0.method_5702(this.particleEmitter[var4], field_7930, field_7931, field_7932, arg4);
        }
    }

    // 858 obf: g.eog._lna
    method_5724(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.texturesReady();
    }

    // 858 obf: g.eog._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_7322: unknown[];
        field_7323: unknown[];
        particleEmitter: unknown[] | undefined;
        textureAtlasesInfo: unknown;
        field_7321: unknown;
    } {
        if (this.field_7334) {
            throw new Error('2632 ');
        }
        if (this.destroyed) {
            throw new Error('2633 ');
        }
        const var1 = {
            field_7322: new Array<unknown>(this.field_7322!.length),
            field_7323: new Array<unknown>(this.field_7323!.length),
            particleEmitter: method_6011(this.particleEmitter),
            textureAtlasesInfo:
                this.textureAtlasesInfo === undefined
                    ? undefined
                    : (this.textureAtlasesInfo.serialize as ((arg0: boolean) => unknown) & typeof this.textureAtlasesInfo.serialize)(false),
            field_7321: this.aabb!.serialize()
        };
        for (let var2 = 0; var2 < this.field_7335; var2++) {
            var1.field_7322[var2] = this.field_7322![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_7339; var3++) {
            var1.field_7323[var3] = this.field_7323![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 858 obf: g.eog._dsf
    serializeToPacket(arg0: AssetTransferBuffer): void {
        if (this.field_7334) {
            throw new Error('2634 ');
        }
        if (this.destroyed) {
            throw new Error('2635 ');
        }
        arg0.p1(this.field_7322!.length);
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            (this.field_7322![var1].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.p1(this.field_7323!.length);
        for (let var2 = 0; var2 < this.field_7339; var2++) {
            (this.field_7323![var2].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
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

    // 858 obf: g.eog._kb
    destroy(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (let var1 = 0; var1 < this.field_7335; var1++) {
            (
                this.field_7322![var1].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5725: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_5726: () => void;
                    method_5376: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.destroy
            )(this.field_6982);
        }
        for (let var2 = 0; var2 < this.field_7339; var2++) {
            (
                this.field_7323![var2].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5725: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_5726: () => void;
                    method_5376: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.destroy
            )(this.field_6982);
        }
        this.particleEmitter = undefined;
        this.destroyed = true;
    }

    // 858 obf: g.eog._cak
    getVboMemoryUsage(): number {
        if (this.field_7334) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_7335; var2++) {
                var1 += this.field_7322![var2].method_5636();
            }
            for (let var3 = 0; var3 < this.field_7339; var3++) {
                var1 += this.field_7323![var3].method_5636();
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
        Object.defineProperty(this.prototype, 'field_6761', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: g.eog.c
method_6008 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_7335);
    this.field_7336 = this.method_5709(this.field_7322, var1, this.field_7335);
    this.field_7322 = var1;
    for (let var2 = 0; var2 < this.field_7335; var2++) {
        if (this.field_7322[var2].method_5635()) {
            this.method_5635 = true;
            break;
        }
    }
    if (!this.method_5635) {
        for (let var3 = 0; var3 < this.field_7339; var3++) {
            if (this.field_7323![var3].method_5635()) {
                this.method_5635 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_5218 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_6959
    );
};

// 858 obf: g.eog.e
method_6009 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 858 obf: g._gmv
        method_5597: () => number;

        // 858 obf: g._pkb
        method_5682: (arg0: number) => number;

        // 858 obf: g._pkd
        method_5683: (arg0: number) => number;

        // 858 obf: g._pki
        method_5684: (arg0: number) => number | undefined;

        // 858 obf: g._pkk
        method_5685: (arg0: number) => number | undefined;

        // 858 obf: g._pkl
        method_5686: (arg0: number) => number | undefined;

        // 858 obf: g._pkf
        method_5687: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 858 obf: g._gmo
        method_5615: (arg0: number) => number;

        // 858 obf: g._pkg
        method_5688: (arg0: number) => number | undefined;

        // 858 obf: g._dmh
        method_5689: () => number;

        // 858 obf: g._pjo
        method_5690: (arg0: number) => number;

        // 858 obf: g._pjr
        method_5691: (arg0: number) => number;

        // 858 obf: g._pjt
        method_5692: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 858 obf: g._pju
        method_5693: (arg0: number, arg1: number) => number | undefined;

        // 858 obf: g._glw
        getFaceCount: () => number;

        // 858 obf: g._glj
        getVertexCount: () => number;

        // 858 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 858 obf: g._glu
        method_5694: (arg0: number, arg1: unknown[]) => unknown;

        // 858 obf: g._bib
        method_5605: (arg0: number) => number | undefined;

        // 858 obf: g._gls
        method_5695: (arg0: number) => boolean;

        // 858 obf: g._gmk
        method_5696: (arg0: {
            method_5601: () => boolean;
            method_5602: (arg0: number) => { getMaterialID: () => number; method_5298: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_7326 = arg0;

    if (!MaterialManager.hasMaterials() || !BillboardManager.method_5601()) {
        this.field_7324 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_7339 = 0;
    this.field_7323 = new Array<BillboardBatch>(0);
    const var3 = arg0.method_5597();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_5602(arg0.method_5682(var4));
        const var6 = MaterialManager.getMaterial(var5!.getMaterialID());
        if (var5!.method_5298()) {
            var2[arg0.method_5683(var4)] = true;
        }
        const var7 = arg0.method_5684(var4);
        var1 = arg0.method_5685(var4);
        const var8 = arg0.method_5686(var4);
        const var9 = (Billboard as ((arg0: unknown) => Billboard) & typeof Billboard)({
            field_7240: var5,
            vertexA: arg0.method_5687(var4, 0),
            vertexB: arg0.method_5687(var4, 1),
            vertexC: arg0.method_5687(var4, 2),
            field_7241: arg0.method_5615(arg0.method_5683(var4)),
            field_7165: var7,
            field_7243: var1,
            field_7244: var8,
            field_7242: arg0.method_5688(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_7339; var11++) {
            var10 = (
                this.field_7323[var11].method_5671 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_5671
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.field_7323[this.field_7339] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.field_7323[this.field_7339].method_5671 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_5671
            )(var9, var6, var7, var1, var8);
            this.field_7339++;
        }
    }
    const var12 = arg0.method_5689();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_5690(var13);
            const var15 = ParticleManager.method_5658(var14);
            if (var15.method_5298()) {
                var2[arg0.method_5691(var13)] = true;
            }
            const var16 = {
                field_7166: arg0.method_5692(var13, 0),
                field_7165: arg0.method_5693(var13, 0)
            };
            const var17 = {
                field_7166: arg0.method_5692(var13, 1),
                field_7165: arg0.method_5693(var13, 1)
            };
            const var18 = {
                field_7166: arg0.method_5692(var13, 2),
                field_7165: arg0.method_5693(var13, 2)
            };
            this.particleEmitter[var13] = new ModelParticleSource({
                field_7163: var14,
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
            if (var24 !== undefined && var24.method_5525()) {
                continue;
            }
        }
        const var26 = arg0.method_5694(var23, field_7937);
        var1 = arg0.method_5605(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_5695(var23)) {
            var27 = AlphaMode.BLENDED;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_5639 as (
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
            if (!(var20[var19].method_5639 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('2626 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_5696 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_5696>) & typeof arg0.method_5696
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(var30 as number[]) as
            TextureAtlasesInfo | undefined;
    }
    this.field_7335 = var19;
    this.field_7322 = new Array<GeometryBatch>(this.field_7335);
    this.field_7336 = (
        this.method_5709 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_5709
    )(var20, this.field_7322, this.field_7335, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_7289: number[]; count: number }>(var22);
    for (let var33 = 0; var33 < this.field_7335; var33++) {
        (
            this.field_7322[var33].method_5641 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_5641
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_7289[0] /= var35.count;
            var35.field_7289[1] /= var35.count;
            var35.field_7289[2] /= var35.count;
            vec3.normalize(var35.field_7289);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_7335; var38++) {
        (
            this.field_7322[var38].method_5642 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_5642
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_7339; var39++) {
        (
            this.field_7323[var39].method_5642 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_5642
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.aabb = AABB(var36, var37) as {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_5226: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: AssetTransferBuffer) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.aabb!.addPoint(var41.method_5505().field_7166);
            this.aabb!.addPoint(var41.method_5506().field_7166);
            this.aabb!.addPoint(var41.method_5507().field_7166);
        }
    }
    this.aabbUpdated = true;
    if (this.field_6982 !== undefined) {
        this.uploadState(true);
    }
    var31 = undefined;
    (var32 as { field_7289: number[]; count: number }[] | undefined) = undefined;
    this.field_7325 = true;
};

// 858 obf: g.eog.m
method_6010 = (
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

// 858 obf: g.eog.o
method_6011 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 858 obf: g.eog.i
method_6012 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 858 obf: g.eog
export const ModelRT7 = ModelRT7Impl as new (
    arg0?: {
        // 858 obf: g._gmv
        method_5597: () => number;

        // 858 obf: g._pkb
        method_5682: (arg0: number) => number;

        // 858 obf: g._pkd
        method_5683: (arg0: number) => number;

        // 858 obf: g._pki
        method_5684: (arg0: number) => unknown;

        // 858 obf: g._pkk
        method_5685: (arg0: number) => unknown;

        // 858 obf: g._pkl
        method_5686: (arg0: number) => unknown;

        // 858 obf: g._pkf
        method_5687: (arg0: number, arg1: number) => unknown;

        // 858 obf: g._gmo
        method_5615: (arg0: unknown) => unknown;

        // 858 obf: g._pkg
        method_5688: (arg0: number) => unknown;

        // 858 obf: g._dmh
        method_5689: () => number;

        // 858 obf: g._pjo
        method_5690: (arg0: number) => number;

        // 858 obf: g._pjr
        method_5691: (arg0: number) => number;

        // 858 obf: g._pjt
        method_5692: (arg0: number, arg1: number) => unknown;

        // 858 obf: g._pju
        method_5693: (arg0: number, arg1: number) => unknown;

        // 858 obf: g._glw
        getFaceCount: () => number;

        // 858 obf: g._glj
        getVertexCount: () => number;

        // 858 obf: g._gmg
        getFaceMaterial: (arg0: number) => number;

        // 858 obf: g._glu
        method_5694: (arg0: number, arg1: unknown[]) => unknown;

        // 858 obf: g._bib
        method_5605: (arg0: number) => unknown;

        // 858 obf: g._gls
        method_5695: (arg0: number) => unknown;

        // 858 obf: g._gmk
        method_5696: (arg0: {
            method_5601: () => boolean;
            method_5602: (arg0: number) => { getMaterialID: () => unknown; method_5298: () => unknown };
        }) => unknown;
    },
    arg1?:
        | {
              // 858 obf: g._gmv
              method_5597: () => number;

              // 858 obf: g._pkb
              method_5682: (arg0: number) => number;

              // 858 obf: g._pkd
              method_5683: (arg0: number) => number;

              // 858 obf: g._pki
              method_5684: (arg0: number) => unknown;

              // 858 obf: g._pkk
              method_5685: (arg0: number) => unknown;

              // 858 obf: g._pkl
              method_5686: (arg0: number) => unknown;

              // 858 obf: g._pkf
              method_5687: (arg0: number, arg1: number) => unknown;

              // 858 obf: g._gmo
              method_5615: (arg0: unknown) => unknown;

              // 858 obf: g._pkg
              method_5688: (arg0: number) => unknown;

              // 858 obf: g._dmh
              method_5689: () => number;

              // 858 obf: g._pjo
              method_5690: (arg0: number) => number;

              // 858 obf: g._pjr
              method_5691: (arg0: number) => number;

              // 858 obf: g._pjt
              method_5692: (arg0: number, arg1: number) => unknown;

              // 858 obf: g._pju
              method_5693: (arg0: number, arg1: number) => unknown;

              // 858 obf: g._glw
              getFaceCount: () => number;

              // 858 obf: g._glj
              getVertexCount: () => number;

              // 858 obf: g._gmg
              getFaceMaterial: (arg0: number) => number;

              // 858 obf: g._glu
              method_5694: (arg0: number, arg1: unknown[]) => unknown;

              // 858 obf: g._bib
              method_5605: (arg0: number) => unknown;

              // 858 obf: g._gls
              method_5695: (arg0: number) => unknown;

              // 858 obf: g._gmk
              method_5696: (arg0: {
                  method_5601: () => boolean;
                  method_5602: (arg0: number) => { getMaterialID: () => unknown; method_5298: () => unknown };
              }) => unknown;
          }
        | ModelRaw,
    arg2?: unknown,
    arg3?: unknown,
    arg4?: {
        // 858 obf: g._lly
        method_5697: () => unknown;

        // 858 obf: g._llx
        method_5698: () => { serialize: () => unknown };

        // 858 obf: g._euq
        getAABB: () => Float32Array;

        // 858 obf: g._lme
        method_5699: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

        // 858 obf: g._lmg
        method_5700: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

        // 858 obf: g._lmb
        method_5701: () => ModelParticleSource[] | undefined;
    },
    arg5?: ModelRT7[],
    arg6?: {
        // 858 obf: g._cac
        textureAtlasesInfo: unknown;
        // 858 obf: g._lnc
        field_7321: unknown;
        // 858 obf: g._llo
        field_7322: unknown[];
        // 858 obf: g._llt
        field_7323: unknown[];
        // 858 obf: g._llk
        particleEmitter: unknown;
    },
    arg7?: unknown,
    arg8?: AssetTransferBuffer,
    arg9?: unknown
) => ModelRT7;
