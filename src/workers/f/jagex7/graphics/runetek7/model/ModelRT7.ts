import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Material } from '../materials/Material';
import type { Packet } from '../../../bytepacking/Packet';
import type { ModelRaw } from './ModelRaw';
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

// 854 obf: f.ebd.c
let method_6358: (this: ModelRT7) => void;
// 854 obf: f.ebd.e
let method_6359: (
    this: ModelRT7,
    arg0: {
        // 854 obf: f._gmv
        method_5825: () => number;

        // 854 obf: f._pkb
        method_5981: (arg0: number) => number;

        // 854 obf: f._pkd
        method_5982: (arg0: number) => number;

        // 854 obf: f._pki
        method_5983: (arg0: number) => number | undefined;

        // 854 obf: f._pkk
        method_5984: (arg0: number) => number | undefined;

        // 854 obf: f._pkl
        method_5985: (arg0: number) => number | undefined;

        // 854 obf: f._pkf
        method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: f._gmo
        method_5897: (arg0: number) => number;

        // 854 obf: f._pkg
        method_5987: (arg0: number) => number | undefined;

        // 854 obf: f._dmh
        method_5902: () => number;

        // 854 obf: f._pjo
        method_5988: (arg0: number) => number;

        // 854 obf: f._pjr
        method_5989: (arg0: number) => number;

        // 854 obf: f._pjt
        method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: f._pju
        method_5991: (arg0: number, arg1: number) => number | undefined;

        // 854 obf: f._glw
        getFaceCount: () => number;

        // 854 obf: f._glj
        getVertexCount: () => number;

        // 854 obf: f._gmg
        getFaceMaterial: (arg0: number) => number;

        // 854 obf: f._glu
        method_5891: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: f._bib
        method_5830: (arg0: number) => number | undefined;

        // 854 obf: f._gls
        method_5890: (arg0: number) => boolean;

        // 854 obf: f._gmk
        method_5895: (arg0: {
            method_5907: () => boolean;
            method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 854 obf: f.ebd.m
let method_6360: (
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
// 854 obf: f.ebd.o
let method_6361: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 854 obf: f.ebd.i
let method_6362: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// 854 obf: f.ebd.l
const field_8388 = 1;
// 854 obf: f.ebd.n
const field_8389 = 2;
// 854 obf: f.ebd.g
const field_8390 = 3;
// 854 obf: f.ebd.k
const field_8391 = new Float32Array(3);
// 854 obf: f.ebd.r
const field_8392 = new Float32Array(3);
// 854 obf: f.ebd.p
const field_8393 = new Float32Array(3);
// 854 obf: f.ebd.j
const field_8394 = new Float32Array(4);
// 854 obf: f.ebd.q
const field_8395 = new Float32Array(4);
// 854 obf: f.ebd.b
const field_8396 = mat4_.create();
// 854 obf: f.ebd.h
const field_8397 = mat4_.create();
// 854 obf: f.ebd.a
const field_8398 = new Array<unknown>(3);
// 854 obf: f.ebd
export class ModelRT7 {
    // 854 obf: f.ebd._bi
    field_7384: {
        isDepthTextureSupported: () => unknown;
        method_5818: () => unknown;
        setBlendState: (arg0: boolean) => void;
        disableDepthMask: () => void;
        enableDepthMask: () => void;
        method_6014: () => void;
        method_5516: () => void;
    };
    // 854 obf: f.ebd._lku
    field_7750: boolean;
    // 854 obf: f.ebd._lkv
    field_7751: boolean;
    // 854 obf: f.ebd._lkx
    field_7752: {
        // 854 obf: f._gmv
        method_5825: () => number;

        // 854 obf: f._pkb
        method_5981: (arg0: number) => number;

        // 854 obf: f._pkd
        method_5982: (arg0: number) => number;

        // 854 obf: f._pki
        method_5983: (arg0: number) => number | undefined;

        // 854 obf: f._pkk
        method_5984: (arg0: number) => number | undefined;

        // 854 obf: f._pkl
        method_5985: (arg0: number) => number | undefined;

        // 854 obf: f._pkf
        method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: f._gmo
        method_5897: (arg0: number) => number;

        // 854 obf: f._pkg
        method_5987: (arg0: number) => number | undefined;

        // 854 obf: f._dmh
        method_5902: () => number;

        // 854 obf: f._pjo
        method_5988: (arg0: number) => number;

        // 854 obf: f._pjr
        method_5989: (arg0: number) => number;

        // 854 obf: f._pjt
        method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: f._pju
        method_5991: (arg0: number, arg1: number) => number | undefined;

        // 854 obf: f._glw
        getFaceCount: () => number;

        // 854 obf: f._glj
        getVertexCount: () => number;

        // 854 obf: f._gmg
        getFaceMaterial: (arg0: number) => number;

        // 854 obf: f._glu
        method_5891: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: f._bib
        method_5830: (arg0: number) => number | undefined;

        // 854 obf: f._gls
        method_5890: (arg0: number) => boolean;

        // 854 obf: f._gmk
        method_5895: (arg0: {
            method_5907: () => boolean;
            method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
        }) => unknown;
    } | null;
    // 854 obf: f.ebd._das
    field_7753: unknown;
    // 854 obf: f.ebd._boa
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 854 obf: f.ebd._lkz
    field_7754: unknown;
    // 854 obf: f.ebd._lla
    field_7755: EffectList;
    // 854 obf: f.ebd._llc
    field_7756: unknown;
    // 854 obf: f.ebd._lld
    field_7757: EffectList;
    // 854 obf: f.ebd._lle
    field_7758: boolean;
    // 854 obf: f.ebd._llg
    aabbUpdated: boolean;
    // 854 obf: f.ebd._daw
    aabb: {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_5875: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: {
            // 854 obf: f._lhh
            p1: (arg0: number) => void;

            // 854 obf: f._lhi
            p2: (arg0: number) => void;

            // 854 obf: f._loz
            p4: (arg0: number) => void;

            // 854 obf: f._lpe
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 854 obf: f._lpb
            pFloat: (arg0: number) => void;
        }) => void;
    } | null;
    // 854 obf: f.ebd._hwe
    method_5838: boolean;
    // 854 obf: f.ebd._hoh
    field_7632: { isModifiesAlpha: () => boolean } | undefined;
    // 854 obf: f.ebd._jnn
    billboard: null;
    // 854 obf: f.ebd._bzy
    field_7607: null;
    // 854 obf: f.ebd._bzz
    field_7608: boolean;
    // 854 obf: f.ebd._llj
    destroyed: boolean;
    // 854 obf: f.ebd._jnj
    particleEmitter: ModelParticleSource[] | undefined;
    // 854 obf: f.ebd._llm
    field_7759: number;
    // 854 obf: f.ebd._lln
    field_7760: number | undefined;
    // 854 obf: f.ebd._uef
    geometryBatches: GeometryBatch[] | undefined;
    // 854 obf: f.ebd._llp
    field_7761: number | undefined;
    // 854 obf: f.ebd._llq
    field_7762: number | undefined;
    // 854 obf: f.ebd._llr
    field_7763: number;
    // 854 obf: f.ebd._uel
    billboardBatches: BillboardBatch[] | undefined;
    // 854 obf: f.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 854 obf: f.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 854 obf: f.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 854 obf: f.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 854 obf: f.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 854 obf: f.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 854 obf: f.eam._qco
    trackerResourceID: number | undefined;
    // 854 obf: f.eam._qcp
    referenceCount!: number;
    // 854 obf: f.eam._hqj
    entityType!: number;

    // 854 obf: f.ebd.<init>
    constructor(
        arg0?: {
            // 854 obf: f._gmv
            method_5825: () => number;

            // 854 obf: f._pkb
            method_5981: (arg0: number) => number;

            // 854 obf: f._pkd
            method_5982: (arg0: number) => number;

            // 854 obf: f._pki
            method_5983: (arg0: number) => number | undefined;

            // 854 obf: f._pkk
            method_5984: (arg0: number) => number | undefined;

            // 854 obf: f._pkl
            method_5985: (arg0: number) => number | undefined;

            // 854 obf: f._pkf
            method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._gmo
            method_5897: (arg0: number) => number;

            // 854 obf: f._pkg
            method_5987: (arg0: number) => number | undefined;

            // 854 obf: f._dmh
            method_5902: () => number;

            // 854 obf: f._pjo
            method_5988: (arg0: number) => number;

            // 854 obf: f._pjr
            method_5989: (arg0: number) => number;

            // 854 obf: f._pjt
            method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._pju
            method_5991: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: f._glw
            getFaceCount: () => number;

            // 854 obf: f._glj
            getVertexCount: () => number;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._glu
            method_5891: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number | undefined;

            // 854 obf: f._gls
            method_5890: (arg0: number) => boolean;

            // 854 obf: f._gmk
            method_5895: (arg0: {
                method_5907: () => boolean;
                method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
            }) => unknown;
        },
        arg1?:
            | {
                  // 854 obf: f._gmv
                  method_5825: () => number;

                  // 854 obf: f._pkb
                  method_5981: (arg0: number) => number;

                  // 854 obf: f._pkd
                  method_5982: (arg0: number) => number;

                  // 854 obf: f._pki
                  method_5983: (arg0: number) => number | undefined;

                  // 854 obf: f._pkk
                  method_5984: (arg0: number) => number | undefined;

                  // 854 obf: f._pkl
                  method_5985: (arg0: number) => number | undefined;

                  // 854 obf: f._pkf
                  method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

                  // 854 obf: f._gmo
                  method_5897: (arg0: number) => number;

                  // 854 obf: f._pkg
                  method_5987: (arg0: number) => number | undefined;

                  // 854 obf: f._dmh
                  method_5902: () => number;

                  // 854 obf: f._pjo
                  method_5988: (arg0: number) => number;

                  // 854 obf: f._pjr
                  method_5989: (arg0: number) => number;

                  // 854 obf: f._pjt
                  method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

                  // 854 obf: f._pju
                  method_5991: (arg0: number, arg1: number) => number | undefined;

                  // 854 obf: f._glw
                  getFaceCount: () => number;

                  // 854 obf: f._glj
                  getVertexCount: () => number;

                  // 854 obf: f._gmg
                  getFaceMaterial: (arg0: number) => number;

                  // 854 obf: f._glu
                  method_5891: (arg0: number, arg1: unknown[]) => unknown;

                  // 854 obf: f._bib
                  method_5830: (arg0: number) => number | undefined;

                  // 854 obf: f._gls
                  method_5890: (arg0: number) => boolean;

                  // 854 obf: f._gmk
                  method_5895: (arg0: {
                      method_5907: () => boolean;
                      method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
                  }) => unknown;
              }
            | ModelRaw,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 854 obf: f._lly
            method_5992: () => boolean;

            // 854 obf: f._llx
            method_5993: () => { serialize: () => unknown };

            // 854 obf: f._euq
            getAABB: () => Float32Array;

            // 854 obf: f._lme
            method_5994: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: f._lmg
            method_5995: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: f._lmb
            method_5996: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5993: () => TextureAtlasesInfo | undefined;
            method_5996: () => ModelParticleSource[] | undefined;
            method_5994: () => unknown[];
            method_5998: () => number | undefined;
            method_5995: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: f._boa
            textureAtlasesInfo: unknown;
            // 854 obf: f._ufz
            modelBounds: unknown;
            // 854 obf: f._uef
            geometryBatches: unknown[];
            // 854 obf: f._uel
            billboardBatches: unknown[];
            // 854 obf: f._jnj
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: unknown
    );
    // 854 obf: f.ebd.<init>
    constructor(
        arg0?: {
            // 854 obf: f._gmv
            method_5825: () => number;

            // 854 obf: f._pkb
            method_5981: (arg0: number) => number;

            // 854 obf: f._pkd
            method_5982: (arg0: number) => number;

            // 854 obf: f._pki
            method_5983: (arg0: number) => number | undefined;

            // 854 obf: f._pkk
            method_5984: (arg0: number) => number | undefined;

            // 854 obf: f._pkl
            method_5985: (arg0: number) => number | undefined;

            // 854 obf: f._pkf
            method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._gmo
            method_5897: (arg0: number) => number;

            // 854 obf: f._pkg
            method_5987: (arg0: number) => number | undefined;

            // 854 obf: f._dmh
            method_5902: () => number;

            // 854 obf: f._pjo
            method_5988: (arg0: number) => number;

            // 854 obf: f._pjr
            method_5989: (arg0: number) => number;

            // 854 obf: f._pjt
            method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._pju
            method_5991: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: f._glw
            getFaceCount: () => number;

            // 854 obf: f._glj
            getVertexCount: () => number;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._glu
            method_5891: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number | undefined;

            // 854 obf: f._gls
            method_5890: (arg0: number) => boolean;

            // 854 obf: f._gmk
            method_5895: (arg0: {
                method_5907: () => boolean;
                method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: f._gmv
            method_5825: () => number;

            // 854 obf: f._pkb
            method_5981: (arg0: number) => number;

            // 854 obf: f._pkd
            method_5982: (arg0: number) => number;

            // 854 obf: f._pki
            method_5983: (arg0: number) => number | undefined;

            // 854 obf: f._pkk
            method_5984: (arg0: number) => number | undefined;

            // 854 obf: f._pkl
            method_5985: (arg0: number) => number | undefined;

            // 854 obf: f._pkf
            method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._gmo
            method_5897: (arg0: number) => number;

            // 854 obf: f._pkg
            method_5987: (arg0: number) => number | undefined;

            // 854 obf: f._dmh
            method_5902: () => number;

            // 854 obf: f._pjo
            method_5988: (arg0: number) => number;

            // 854 obf: f._pjr
            method_5989: (arg0: number) => number;

            // 854 obf: f._pjt
            method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._pju
            method_5991: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: f._glw
            getFaceCount: () => number;

            // 854 obf: f._glj
            getVertexCount: () => number;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._glu
            method_5891: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number | undefined;

            // 854 obf: f._gls
            method_5890: (arg0: number) => boolean;

            // 854 obf: f._gmk
            method_5895: (arg0: {
                method_5907: () => boolean;
                method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
            }) => unknown;
        },
        arg2?: typeof ModelRT7.prototype.field_7384,
        arg3?: unknown,
        arg4?: {
            // 854 obf: f._lly
            method_5992: () => boolean;

            // 854 obf: f._llx
            method_5993: () => { serialize: () => unknown };

            // 854 obf: f._euq
            getAABB: () => Float32Array;

            // 854 obf: f._lme
            method_5994: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: f._lmg
            method_5995: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: f._lmb
            method_5996: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5993: () => TextureAtlasesInfo | undefined;
            method_5996: () => ModelParticleSource[] | undefined;
            method_5994: () => unknown[];
            method_5998: () => number | undefined;
            method_5995: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: f._boa
            textureAtlasesInfo: unknown;
            // 854 obf: f._ufz
            modelBounds: unknown;
            // 854 obf: f._uef
            geometryBatches: unknown[];
            // 854 obf: f._uel
            billboardBatches: unknown[];
            // 854 obf: f._jnj
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: unknown
    ) {
        this.field_7384 = arg2 as {
            isDepthTextureSupported: () => unknown;
            method_5818: () => unknown;
            setBlendState: (arg0: boolean) => void;
            disableDepthMask: () => void;
            enableDepthMask: () => void;
            method_6014: () => void;
            method_5516: () => void;
        };
        this.field_7750 = true;
        this.field_7751 = false;
        this.field_7752 = null;
        this.field_7753 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_7754 = undefined;
        this.field_7755 = new EffectList();
        this.field_7756 = undefined;
        this.field_7757 = new EffectList();
        this.field_7758 = false;
        this.aabbUpdated = false;
        this.aabb = null;
        this.method_5838 = false;
        this.field_7632 = undefined;
        this.billboard = null;
        this.field_7607 = null;
        this.field_7608 = false;
        this.destroyed = false;
        this.particleEmitter = undefined;
        this.field_7759 = 0;
        this.field_7760 = undefined;
        this.geometryBatches = undefined;
        this.field_7761 = 0;
        this.field_7762 = 0;
        this.field_7763 = 0;
        this.billboardBatches = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 854 obf: f.ebd._bg
    init(
        arg0?: {
            // 854 obf: f._gmv
            method_5825: () => number;

            // 854 obf: f._pkb
            method_5981: (arg0: number) => number;

            // 854 obf: f._pkd
            method_5982: (arg0: number) => number;

            // 854 obf: f._pki
            method_5983: (arg0: number) => number | undefined;

            // 854 obf: f._pkk
            method_5984: (arg0: number) => number | undefined;

            // 854 obf: f._pkl
            method_5985: (arg0: number) => number | undefined;

            // 854 obf: f._pkf
            method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._gmo
            method_5897: (arg0: number) => number;

            // 854 obf: f._pkg
            method_5987: (arg0: number) => number | undefined;

            // 854 obf: f._dmh
            method_5902: () => number;

            // 854 obf: f._pjo
            method_5988: (arg0: number) => number;

            // 854 obf: f._pjr
            method_5989: (arg0: number) => number;

            // 854 obf: f._pjt
            method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._pju
            method_5991: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: f._glw
            getFaceCount: () => number;

            // 854 obf: f._glj
            getVertexCount: () => number;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._glu
            method_5891: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number | undefined;

            // 854 obf: f._gls
            method_5890: (arg0: number) => boolean;

            // 854 obf: f._gmk
            method_5895: (arg0: {
                method_5907: () => boolean;
                method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: f._gmv
            method_5825: () => number;

            // 854 obf: f._pkb
            method_5981: (arg0: number) => number;

            // 854 obf: f._pkd
            method_5982: (arg0: number) => number;

            // 854 obf: f._pki
            method_5983: (arg0: number) => number | undefined;

            // 854 obf: f._pkk
            method_5984: (arg0: number) => number | undefined;

            // 854 obf: f._pkl
            method_5985: (arg0: number) => number | undefined;

            // 854 obf: f._pkf
            method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._gmo
            method_5897: (arg0: number) => number;

            // 854 obf: f._pkg
            method_5987: (arg0: number) => number | undefined;

            // 854 obf: f._dmh
            method_5902: () => number;

            // 854 obf: f._pjo
            method_5988: (arg0: number) => number;

            // 854 obf: f._pjr
            method_5989: (arg0: number) => number;

            // 854 obf: f._pjt
            method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._pju
            method_5991: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: f._glw
            getFaceCount: () => number;

            // 854 obf: f._glj
            getVertexCount: () => number;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._glu
            method_5891: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number | undefined;

            // 854 obf: f._gls
            method_5890: (arg0: number) => boolean;

            // 854 obf: f._gmk
            method_5895: (arg0: {
                method_5907: () => boolean;
                method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 854 obf: f._lly
            method_5992: () => boolean;

            // 854 obf: f._llx
            method_5993: () => { serialize: () => unknown };

            // 854 obf: f._euq
            getAABB: () => Float32Array;

            // 854 obf: f._lme
            method_5994: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: f._lmg
            method_5995: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: f._lmb
            method_5996: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5993: () => TextureAtlasesInfo | undefined;
            method_5996: () => ModelParticleSource[] | undefined;
            method_5994: () => unknown[];
            method_5998: () => number | undefined;
            method_5995: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: f._boa
            textureAtlasesInfo: unknown;
            // 854 obf: f._ufz
            modelBounds: unknown;
            // 854 obf: f._uef
            geometryBatches: unknown[];
            // 854 obf: f._uel
            billboardBatches: unknown[];
            // 854 obf: f._jnj
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: unknown
    ): void;
    init(
        this: ModelRT7,
        arg0?: {
            // 854 obf: f._gmv
            method_5825: () => number;

            // 854 obf: f._pkb
            method_5981: (arg0: number) => number;

            // 854 obf: f._pkd
            method_5982: (arg0: number) => number;

            // 854 obf: f._pki
            method_5983: (arg0: number) => number | undefined;

            // 854 obf: f._pkk
            method_5984: (arg0: number) => number | undefined;

            // 854 obf: f._pkl
            method_5985: (arg0: number) => number | undefined;

            // 854 obf: f._pkf
            method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._gmo
            method_5897: (arg0: number) => number;

            // 854 obf: f._pkg
            method_5987: (arg0: number) => number | undefined;

            // 854 obf: f._dmh
            method_5902: () => number;

            // 854 obf: f._pjo
            method_5988: (arg0: number) => number;

            // 854 obf: f._pjr
            method_5989: (arg0: number) => number;

            // 854 obf: f._pjt
            method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._pju
            method_5991: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: f._glw
            getFaceCount: () => number;

            // 854 obf: f._glj
            getVertexCount: () => number;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._glu
            method_5891: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number | undefined;

            // 854 obf: f._gls
            method_5890: (arg0: number) => boolean;

            // 854 obf: f._gmk
            method_5895: (arg0: {
                method_5907: () => boolean;
                method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: f._gmv
            method_5825: () => number;

            // 854 obf: f._pkb
            method_5981: (arg0: number) => number;

            // 854 obf: f._pkd
            method_5982: (arg0: number) => number;

            // 854 obf: f._pki
            method_5983: (arg0: number) => number | undefined;

            // 854 obf: f._pkk
            method_5984: (arg0: number) => number | undefined;

            // 854 obf: f._pkl
            method_5985: (arg0: number) => number | undefined;

            // 854 obf: f._pkf
            method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._gmo
            method_5897: (arg0: number) => number;

            // 854 obf: f._pkg
            method_5987: (arg0: number) => number | undefined;

            // 854 obf: f._dmh
            method_5902: () => number;

            // 854 obf: f._pjo
            method_5988: (arg0: number) => number;

            // 854 obf: f._pjr
            method_5989: (arg0: number) => number;

            // 854 obf: f._pjt
            method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._pju
            method_5991: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: f._glw
            getFaceCount: () => number;

            // 854 obf: f._glj
            getVertexCount: () => number;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._glu
            method_5891: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number | undefined;

            // 854 obf: f._gls
            method_5890: (arg0: number) => boolean;

            // 854 obf: f._gmk
            method_5895: (arg0: {
                method_5907: () => boolean;
                method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 854 obf: f._lly
            method_5992: () => unknown;

            // 854 obf: f._llx
            method_5993: () => { serialize: () => unknown };

            // 854 obf: f._euq
            getAABB: () => Float32Array;

            // 854 obf: f._lme
            method_5994: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: f._lmg
            method_5995: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: f._lmb
            method_5996: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5993: () => TextureAtlasesInfo | undefined;
            method_5996: () => ModelParticleSource[] | undefined;
            method_5994: () => unknown[];
            method_5998: () => number | undefined;
            method_5995: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: f._boa
            textureAtlasesInfo: unknown;
            // 854 obf: f._ufz
            modelBounds: unknown;
            // 854 obf: f._uef
            geometryBatches: unknown[];
            // 854 obf: f._uel
            billboardBatches: unknown[];
            // 854 obf: f._jnj
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: unknown
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_6359.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_6359.call(this, arg1);
            }

            method_6358.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_6359.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_6359.call(this, arg1, arg3);
            }

            method_6358.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.aabb = (AABB as ((arg0: { serializedModel: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                serializedModel: arg6.modelBounds
            }) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_5875: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: {
                    // 854 obf: f._lhh
                    p1: (arg0: number) => void;

                    // 854 obf: f._lhi
                    p2: (arg0: number) => void;

                    // 854 obf: f._loz
                    p4: (arg0: number) => void;

                    // 854 obf: f._lpe
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: f._lpb
                    pFloat: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_7759 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_7759);
            for (let var1 = 0; var1 < this.field_7759; var1++) {
                this.geometryBatches[var1] = new (
                    GeometryBatch as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: unknown
                    ) => GeometryBatch) &
                        typeof GeometryBatch
                )(undefined, undefined, undefined, undefined, arg6.geometryBatches[var1]);
            }
            this.field_7763 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_7763);
            for (let var2 = 0; var2 < this.field_7763; var2++) {
                this.billboardBatches[var2] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, arg6.billboardBatches[var2], undefined);
            }
            this.particleEmitter = arg6.particleEmitter as ModelParticleSource[] | undefined;
            if (this.particleEmitter !== undefined) {
                for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                    this.particleEmitter[var3] = new ModelParticleSource(
                        this.particleEmitter[var3] as {
                            // 854 obf: f._nyg
                            emitterId?: number;
                            // 854 obf: f._bpk
                            vertexA?: unknown;
                            // 854 obf: f._bpl
                            vertexB?: unknown;
                            // 854 obf: f._bpn
                            vertexC?: unknown;
                            // 854 obf: f._fyy
                            batchGroupId?: number;
                            // 854 obf: f._dax
                            serialisedPacket?: Packet;
                        }
                    );
                }
            }
            method_6358.call(this);
        } else if (arg7 !== undefined) {
            this.field_7759 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_7759);
            for (let var4 = 0; var4 < this.field_7759; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_7763 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_7763);
            for (let var5 = 0; var5 < this.field_7763; var5++) {
                this.billboardBatches[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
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
                    field_7588: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_7759; var9++) {
                        (this.geometryBatches[var9].method_5843 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_7763; var10++) {
                        (this.billboardBatches[var10].method_5843 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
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
                method_5875: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: {
                    // 854 obf: f._lhh
                    p1: (arg0: number) => void;

                    // 854 obf: f._lhi
                    p2: (arg0: number) => void;

                    // 854 obf: f._loz
                    p4: (arg0: number) => void;

                    // 854 obf: f._lpe
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: f._lpb
                    pFloat: (arg0: number) => void;
                }) => void;
            } | null;
            method_6358.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_5992()) {
                throw new Error('1900 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_5993().serialize()
            );
            this.aabb = AABB(arg4.getAABB()) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_5875: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: {
                    // 854 obf: f._lhh
                    p1: (arg0: number) => void;

                    // 854 obf: f._lhi
                    p2: (arg0: number) => void;

                    // 854 obf: f._loz
                    p4: (arg0: number) => void;

                    // 854 obf: f._lpe
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: f._lpb
                    pFloat: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_5994();
            this.field_7759 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_7759);
            for (let var12 = 0; var12 < this.field_7759; var12++) {
                this.geometryBatches[var12] = new (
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
            const var13 = arg4.method_5995();
            this.field_7763 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_7763);
            for (let var14 = 0; var14 < this.field_7763; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_5996();
            if (var15 !== undefined) {
                this.particleEmitter = method_6362(var15);
            }
            method_6358.call(this);
        } else if (arg5 !== undefined) {
            this.geometryBatches = new Array<GeometryBatch>(0);
            this.billboardBatches = new Array<BillboardBatch>(0);
            this.aabb = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_5875: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: {
                    // 854 obf: f._lhh
                    p1: (arg0: number) => void;

                    // 854 obf: f._lhi
                    p2: (arg0: number) => void;

                    // 854 obf: f._loz
                    p4: (arg0: number) => void;

                    // 854 obf: f._lpe
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: f._lpb
                    pFloat: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 854 obf: f._euq
                    getAABB: () => unknown;

                    // 854 obf: f._llx
                    method_5993: () => TextureAtlasesInfo | undefined;

                    // 854 obf: f._lmb
                    method_5996: () => ModelParticleSource[] | undefined;

                    // 854 obf: f._lme
                    method_5994: () => unknown[];

                    // 854 obf: f._llw
                    method_5998: () => number | undefined;

                    // 854 obf: f._lmg
                    method_5995: () => unknown[];
                } = arg5[var17];
                this.aabb!.addBox(var18.getAABB());
                (this.textureAtlasesInfo.method_5799 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_5799)(
                    var18.method_5993()
                );
                const var19 = var18.method_5996();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_5994();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_5839 as ((arg0: typeof var22) => boolean) & typeof var25.method_5839)(var22)) {
                            continue;
                        }
                        (var25._internal_hwb as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25._internal_hwb)(
                            var22,
                            var18.method_5998()
                        );
                        var23 = true;
                        break;
                    }
                    if (!var23) {
                        this.geometryBatches.push(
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_5998())
                        );
                        this.field_7759++;
                    }
                }
                const var26 = var18.method_5995();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_5839 as ((arg0: typeof var28) => boolean) & typeof var31.method_5839)(var28)) {
                            continue;
                        }
                        (var31._internal_hwb as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31._internal_hwb)(
                            var28,
                            var18.method_5998()
                        );
                        var29 = true;
                        break;
                    }
                    if (!var29) {
                        this.billboardBatches.push(
                            new (
                                BillboardBatch as (new (
                                    arg0: undefined,
                                    arg1: typeof var28,
                                    arg2: undefined,
                                    arg3: unknown
                                ) => BillboardBatch) &
                                    typeof BillboardBatch
                            )(undefined, var28, undefined, var18.method_5998())
                        );
                        this.field_7763++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32]._internal_hwj();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33]._internal_hwj();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 854 obf: f._euq
                        getAABB: () => unknown;

                        // 854 obf: f._llx
                        method_5993: () => TextureAtlasesInfo | undefined;

                        // 854 obf: f._lmb
                        method_5996: () => ModelParticleSource[] | undefined;

                        // 854 obf: f._lme
                        method_5994: () => unknown[];

                        // 854 obf: f._llw
                        method_5998: () => number | undefined;

                        // 854 obf: f._lmg
                        method_5995: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_5996();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_5998();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.useTextures();
            method_6358.call(this);
        } else {
            throw new Error('1901 ');
        }
    }

    // 854 obf: f.ebd._llv
    method_5999(arg0: typeof ModelRT7.prototype.field_7384): void {
        this.field_7384 = arg0;
    }

    // 854 obf: f.ebd._llw
    method_5998(): unknown {
        return this.field_7753;
    }

    // 854 obf: f.ebd._llx
    method_5993(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 854 obf: f.ebd._euq
    getAABB(): unknown {
        return this.aabb;
    }

    // 854 obf: f.ebd._lly
    method_5992(): boolean {
        return this.field_7608;
    }

    // 854 obf: f.ebd._lma
    method_6000(): boolean {
        return this.destroyed;
    }

    // 854 obf: f.ebd._lmb
    method_5996(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 854 obf: f.ebd._lmd
    method_6001(): number {
        return this.field_7759 + this.field_7763;
    }

    // 854 obf: f.ebd._lme
    method_5994(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 854 obf: f.ebd._lmg
    method_5995(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 854 obf: f.ebd._lmh
    method_6002(): boolean {
        return this.field_7759 + this.field_7763 === 0 && this.particleEmitter === undefined;
    }

    // 854 obf: f.ebd._lmi
    method_6003(): void;
    method_6003(this: ModelRT7): void {
        this.field_7750 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_7752);
    }

    // 854 obf: f.ebd._lmk
    method_6004(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 854 obf: f._gmv
            method_5825: () => number;

            // 854 obf: f._pkb
            method_5981: (arg0: number) => number;

            // 854 obf: f._pkd
            method_5982: (arg0: number) => number | undefined;

            // 854 obf: f._pki
            method_5983: (arg0: number) => number | undefined;

            // 854 obf: f._pkk
            method_5984: (arg0: number) => number | undefined;

            // 854 obf: f._pkl
            method_5985: (arg0: number) => number | undefined;

            // 854 obf: f._pkf
            method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._gmo
            method_5897: (arg0: number) => number;

            // 854 obf: f._pkg
            method_5987: (arg0: number) => number | undefined;

            // 854 obf: f._dmh
            method_5902: () => number;

            // 854 obf: f._pjo
            method_5988: (arg0: number) => number;

            // 854 obf: f._pjr
            method_5989: (arg0: number) => number;

            // 854 obf: f._pjt
            method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 854 obf: f._pju
            method_5991: (arg0: number, arg1: number) => number | undefined;

            // 854 obf: f._glw
            getFaceCount: () => number;

            // 854 obf: f._glj
            getVertexCount: () => number;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._glu
            method_5891: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number | undefined;

            // 854 obf: f._gls
            method_5890: (arg0: number) => boolean;

            // 854 obf: f._gmk
            method_5895: (arg0: {
                method_5907: () => boolean;
                method_5826: (arg0: number) => { getMaterialID: unknown; method_5551: unknown };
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
                    (var4.method_5914 as ((arg0: typeof arg3) => void) & typeof var4.method_5914)(arg3);
                }
            }
        }
        return var1;
    }

    // 854 obf: f.ebd.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_7608) {
            throw new Error('1903 ');
        }
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_7763; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.aabb!.transform(arg0);
    }

    // 854 obf: f.ebd.translate
    translate(arg0: number[]): void {
        if (this.field_7608) {
            throw new Error('1904 ');
        }
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            this.geometryBatches![var1].translate(arg0);
        }
        for (let var2 = 0; var2 < this.field_7763; var2++) {
            this.billboardBatches![var2].translate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.aabb!.translate(arg0);
    }

    // 854 obf: f.ebd.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_7608) {
            throw new Error('1905 ');
        }
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_7763; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.toMat4(arg0, field_8396);
        this.aabb!.transform(field_8396);
    }

    // 854 obf: f.ebd._fzz
    zoneAngle(arg0: number, arg1: unknown): void {
        if (this.field_7608) {
            throw new Error('1906 ');
        }
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            this.geometryBatches![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_7763; var2++) {
            this.billboardBatches![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4_.identity(field_8396);
        mat4_.rotateY(field_8396, (Math.PI * 2 * arg0) / 4);
        this.aabb!.transform(field_8396);
    }

    // 854 obf: f.ebd._hwp
    method_5842(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_7608) {
            throw new Error('1907 ');
        }
        const var1 = this.aabb!.getMaxPoint()[1];
        const var2 = this.aabb!.getHeight();
        for (let var3 = 0; var3 < this.field_7759; var3++) {
            (
                this.geometryBatches![var3].method_5842 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_6360
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_6360);
        }
        for (let var4 = 0; var4 < this.field_7763; var4++) {
            (
                this.billboardBatches![var4].method_5842 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_6360
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_6360);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_5977().field_7744;
                var6[1] = method_6360(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_5978().field_7744;
                var7[1] = method_6360(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_5979().field_7744;
                var8[1] = method_6360(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 854 obf: f.ebd._lmm
    method_6005(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: (arg0: number, arg1: number) => number
    ): number[] | Float32Array | undefined {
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
            field_8391[0] = field_8391[2] = 0;
            field_8391[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4_.identity();
            }
            mat4_.translate(var1, field_8391);
        }
        return var1;
    }

    // 854 obf: f.ebd._lmq
    method_6006(): boolean {
        if (this.field_7763 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            if (this.geometryBatches![var1].getAlphaMode() === AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: f.ebd._lmr
    method_6007(): boolean {
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            if (this.geometryBatches![var1].getAlphaMode() !== AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: f.ebd._ccj
    uploadState(arg0: boolean): undefined {
        if (this.field_7608 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            (
                this.geometryBatches![var1].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5818: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6014: () => void;
                    method_5516: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.uploadState
            )(this.field_7384);
        }
        for (let var2 = 0; var2 < this.field_7763; var2++) {
            (
                this.billboardBatches![var2].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5818: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6014: () => void;
                    method_5516: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.uploadState
            )(this.field_7384);
        }
        this.field_7608 = true;
    }

    // 854 obf: f.ebd._lms
    method_6008(): boolean | undefined {
        if (!this.field_7750) {
            this.method_6003();
        }
        if (!this.field_7750) {
            return false;
        }
    }

    // 854 obf: f.ebd._lmu
    method_6009(arg0: unknown): void {
        this.field_7632 = arg0 as { isModifiesAlpha: () => boolean } | undefined;
        if (this.field_7632 === null || !this.method_5838) {
            this.field_7632 = undefined;
        }
    }

    // 854 obf: f.ebd._lmv
    method_6010(
        arg0: {
            // 854 obf: f._npc
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_7758 = false;
        const var1 = EffectManager.getEffectState();
        if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7400)) {
            const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.field_7400);
            if ((var2 as { method_5604: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_5604(arg1, this.aabb!.method_5875(), arg0.viewMatrix)) {
                this.field_7758 = true;
            }
        }
    }

    // 854 obf: f.ebd._lmx
    method_6011(arg0?: number, arg1?: number[]): boolean {
        this.field_7761 = 0;
        this.field_7762 = this.field_7759;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_7632 !== undefined && this.field_7632.isModifiesAlpha())) {
                if (arg0 !== AlphaMode.BLENDED) {
                    return false;
                }
            } else if (arg0 === AlphaMode.BLENDED) {
                this.field_7761 = this.field_7760;
            } else {
                this.field_7762 = this.field_7760;
            }
        }
        return true;
    }

    // 854 obf: f.ebd._cdh
    method_5810(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_7754 = ShaderType.MODEL_GEOMETRY;
        this.field_7755.enable(EffectType.field_7199);
        if (this.field_7384.isDepthTextureSupported()) {
            this.field_7755.enable(EffectType.field_7200);
        }
        if (this.field_7632 !== undefined) {
            this.field_7755.enable(EffectType.field_7193);
        }
        const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
        if ((var2 as { method_5638: () => number }).method_5638() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_7755.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7755.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_7756 = ShaderType.MODEL_BILLBOARD;
            this.field_7757 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7757.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7758) {
                this.field_7757.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7632 !== undefined) {
                this.field_7757.enable(EffectType.field_7194);
            }
        }
    }

    // 854 obf: f.ebd._cdi
    method_5811(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_5814(arg0, arg1, arg2);
        this.field_7755.enable(EffectType._internal_nv);
        this.field_7757.enable(EffectType._internal_nv);
    }

    // 854 obf: f.ebd._cdj
    method_5812(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_7754 = ShaderType.MODEL_GEOMETRY;
        this.field_7755.enable(EffectType.field_7198);
        this.field_7755.enable(EffectType.field_7199);
        if (this.field_7384.isDepthTextureSupported()) {
            this.field_7755.enable(EffectType.field_7200);
        }
        if (this.field_7632 !== undefined) {
            this.field_7755.enable(EffectType.field_7193);
        }
        const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7755.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7755.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_7756 = ShaderType.MODEL_BILLBOARD;
            this.field_7757 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7757.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7758) {
                this.field_7757.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7632 !== undefined) {
                this.field_7757.enable(EffectType.field_7194);
            }
        }
    }

    // 854 obf: f.ebd._cdl
    method_5813(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_7754 = ShaderType.MODEL_GEOMETRY;
        this.field_7755.enable(EffectType.field_7198);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7755.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7755.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (!arg1) {
            if (this.field_7632 !== undefined) {
                this.field_7755.enable(EffectType.field_7193);
            }
            if (arg2 && (var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7192)) {
                this.field_7755.enable(EffectType.field_7192);
            }
        }
        if (arg0) {
            this.field_7756 = ShaderType.MODEL_BILLBOARD;
            this.field_7757 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7757.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7632 !== undefined) {
                this.field_7757.enable(EffectType.field_7194);
            }
        }
        this.field_7755.enable(EffectType.field_7204);
        this.field_7757.enable(EffectType.field_7204);
    }

    // 854 obf: f.ebd._cdn
    method_5814(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_7754 = ShaderType.MODEL_GEOMETRY;
        this.field_7755.enable(EffectType.field_7198);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7755.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7755.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg1) {
            this.field_7755.enable(EffectType.field_7188);
        } else {
            this.field_7755.enable(EffectType.field_7189);
        }
        if (this.field_7758) {
            this.field_7755.enable(EffectType.DISTANCE_FOG);
        }
        if (!arg1) {
            const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
            if ((var2 as { isEnabled: () => unknown }).isEnabled() && (var2 as { method_5652: () => number }).method_5652() > 0) {
                this.field_7755.enable(EffectType.POINT_LIGHTING);
            }
            if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.field_7755.enable(EffectType.SHADOW_MAP);
                if (this.field_7384.isDepthTextureSupported()) {
                    this.field_7755.enable(EffectType.field_7200);
                }
                const var3 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_5605(this.field_7755, (var3 as { method_5638: () => number }).method_5638());
            }
            if (this.field_7632 !== undefined) {
                this.field_7755.enable(EffectType.field_7193);
            }
            if (arg2 && (var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7192)) {
                this.field_7755.enable(EffectType.field_7192);
            }
        }
        if (ReflectionManager.method_5713()) {
            this.field_7755.enable(EffectType.field_7195);
        }
        if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            this.field_7755.enable(EffectType.LIGHT_SCATTERING);
        }
        if (arg0) {
            this.field_7756 = ShaderType.MODEL_BILLBOARD;
            this.field_7757 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7757.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7758) {
                this.field_7757.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7632 !== undefined) {
                this.field_7757.enable(EffectType.field_7194);
            }
        }
    }

    // 854 obf: f.ebd._cdt
    method_5816(
        arg0: unknown,
        arg1: {
            // 854 obf: f._npc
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
        this.method_6008();
        if (ReflectionManager.method_5714()) {
            return;
        }
        this.method_6009(arg4);
        this.method_6010(arg1, arg2);
        if (!this.method_6011(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId.field_7405);
        const var3 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId._internal_nv);
        const var5 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId.field_7377);
        const var6 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId.field_7204);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_7763 > 0 && (arg6 === undefined || arg6 === AlphaMode.BLENDED);
        this.field_7755.reset();
        this.field_7757.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_5810(var7);
        } else if (var4) {
            this.method_5811(var7, arg5, arg8);
        } else if (var5) {
            this.method_5812(var7);
        } else if (var6) {
            this.method_5813(var7, arg5, arg8);
        } else {
            this.method_5814(var7, arg5, arg8);
            if (this.field_7384.method_5818()) {
                this.field_7755.enable(EffectType._internal_nv);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_7761; var9! < this.field_7762!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_5816 as ((
                        arg0_2: {
                            isDepthTextureSupported: () => unknown;
                            method_5818: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6014: () => void;
                            method_5516: () => void;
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
                        typeof GeometryBatch.prototype.method_5816
                )(
                    this.field_7384,
                    var1,
                    this.field_7754,
                    this.field_7755,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_7632,
                    arg9
                );
        }
        if (var7) {
            this.field_7384.setBlendState(true);
            this.field_7384.disableDepthMask();
            for (let var10: number | undefined = 0; var10 < this.field_7763; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_5816 as ((
                            arg0: {
                                isDepthTextureSupported: () => unknown;
                                method_5818: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                disableDepthMask: () => void;
                                enableDepthMask: () => void;
                                method_6014: () => void;
                                method_5516: () => void;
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
                            typeof BillboardBatch.prototype.method_5816
                    )(
                        this.field_7384,
                        var1,
                        this.field_7756,
                        this.field_7757,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_7632,
                        arg9
                    );
            }
            this.field_7384.enableDepthMask();
        }
        this.field_7384.method_6014();
        this.field_7384.method_5516();
        return var8;
    }

    // 854 obf: f.ebd._cdp
    gatherDrawCommands(
        arg0: {
            // 854 obf: f._bzd
            isDrawGathering: (arg0: number) => unknown;
            // 854 obf: f._gyr
            drawRenderPassType: number;

            // 854 obf: f._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: {
            // 854 obf: f._npc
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
        this.method_6008();
        if (ReflectionManager.method_5714()) {
            return;
        }
        this.method_6009(arg5);
        this.method_6010(arg2, arg3);
        if (!this.method_6011(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId.field_7405);
        const var3 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId._internal_nv);
        const var5 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId.field_7377);
        const var6 = (var1 as typeof var1 & { method_5509: (arg0: number) => unknown }).method_5509(EffectId.field_7204);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_7763 > 0 && (arg7 === undefined || arg7 === AlphaMode.BLENDED);
        this.field_7755.reset();
        this.field_7757.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_5810(var7);
        } else if (var4) {
            this.method_5811(var7, arg6, arg9);
        } else if (var5) {
            this.method_5812(var7);
        } else if (var6) {
            this.method_5813(var7, arg6, arg9);
        } else {
            this.method_5814(var7, arg6, arg9);
            if (this.field_7384.method_5818()) {
                this.field_7755.enable(EffectType._internal_nv);
            }
        }

        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_5815(arg0, var7, arg0.drawRenderPassType, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7204 && arg0.isDrawGathering(RenderPassType.field_7204)) {
            this.field_7755.reset();
            this.field_7757.reset();
            this.method_5813(var7, arg6, arg9);
            this.method_5815(arg0, var7, RenderPassType.field_7204, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7377 && arg0.isDrawGathering(RenderPassType.field_7377)) {
            this.field_7755.reset();
            this.field_7757.reset();
            this.method_5812(var7);
            this.method_5815(arg0, var7, RenderPassType.field_7377, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType._internal_nv && arg0.isDrawGathering(RenderPassType._internal_nv)) {
            var7 = false;
            this.field_7755.reset();
            this.field_7757.reset();
            this.method_5811(var7, arg6, arg9);
            this.method_5815(arg0, var7, RenderPassType._internal_nv, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_7384.method_6014();
    }

    // 854 obf: f.ebd._cdq
    method_5815(
        arg0: {
            // 854 obf: f._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: number,
        arg3: {
            // 854 obf: f._npc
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
        this.field_7755.copyState(var2);
        for (let var3: number | undefined = this.field_7761; var3! < this.field_7762!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].gatherDrawCommands as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        isDepthTextureSupported: () => unknown;
                        method_5818: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        disableDepthMask: () => void;
                        enableDepthMask: () => void;
                        method_6014: () => void;
                        method_5516: () => void;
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
                this.field_7384,
                var1,
                this.field_7754,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_7632,
                arg8
            );
            arg0.append2(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.reset();
            this.field_7757.copyState(var5);
            for (let var6: number | undefined = 0; var6 < this.field_7763; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].gatherDrawCommands as ((
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            isDepthTextureSupported: () => unknown;
                            method_5818: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6014: () => void;
                            method_5516: () => void;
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
                    this.field_7384,
                    var1,
                    this.field_7756,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_7632,
                    arg8
                );
                arg0.append2(arg2, var7);
            }
        }
    }

    // 854 obf: f.ebd._lmz
    method_6012(
        arg0: {
            // 854 obf: f._lab
            method_5997: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 854 obf: f._rh
                  method_5832: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_5838) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_5980()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_5977();
            const var8 = var5.method_5978();
            const var9 = var5.method_5979();
            vec3.set(var7.field_7744, field_8391);
            vec3.set(var8.field_7744, field_8392);
            vec3.set(var9.field_7744, field_8393);
            if (arg2 !== undefined) {
                if (var7.field_7728 !== undefined) {
                    var1 = arg2.method_5832(null, var7.field_7728, field_8397);
                    mat4_.method_5464(var1 as number[] | Float32Array<ArrayBufferLike>, field_8391);
                }
                if (var8.field_7728 !== undefined) {
                    if (var8.field_7728 === var7.field_7728) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_5832(null, var8.field_7728, field_8397);
                    }
                    mat4_.method_5464(var2 as number[] | Float32Array<ArrayBufferLike>, field_8392);
                }
                if (var9.field_7728 !== undefined) {
                    if (var9.field_7728 === var7.field_7728) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_5832(null, var9.field_7728, field_8397);
                    }
                    mat4_.method_5464(var3 as number[] | Float32Array<ArrayBufferLike>, field_8393);
                }
            }
            mat4_.multiplyVec3(arg1, field_8391);
            mat4_.multiplyVec3(arg1, field_8392);
            mat4_.multiplyVec3(arg1, field_8393);
            arg0.method_5997(this.particleEmitter[var4], field_8391, field_8392, field_8393, arg4);
        }
    }

    // 854 obf: f.ebd._lna
    method_6013(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.texturesReady();
    }

    // 854 obf: f.ebd._rv
    serialize(
        arg0: boolean,
        arg1: unknown
    ): {
        geometryBatches: unknown[];
        billboardBatches: unknown[];
        particleEmitter: unknown[] | undefined;
        textureAtlasesInfo: unknown;
        modelBounds: unknown;
    } {
        if (this.field_7608) {
            throw new Error('1908 ');
        }
        if (this.destroyed) {
            throw new Error('1909 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_6361(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.aabb!.serialize()
        };
        for (let var2 = 0; var2 < this.field_7759; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1 as (ArrayBuffer | undefined)[] | undefined);
        }
        for (let var3 = 0; var3 < this.field_7763; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1 as (ArrayBuffer | undefined)[] | undefined);
        }
        return var1;
    }

    // 854 obf: f.ebd._dsf
    serializeToPacket(arg0: {
        // 854 obf: f._lhh
        p1: (arg0: number) => void;

        // 854 obf: f._lhi
        p2: (arg0: number) => void;

        // 854 obf: f._loz
        p4: (arg0: number) => void;

        // 854 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 854 obf: f._lpb
        pFloat: (arg0: number) => void;
    }): void {
        if (this.field_7608) {
            throw new Error('1910 ');
        }
        if (this.destroyed) {
            throw new Error('1911 ');
        }
        arg0.p1(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            this.geometryBatches![var1].serializeToPacket(arg0);
        }
        arg0.p1(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_7763; var2++) {
            this.billboardBatches![var2].serializeToPacket(arg0);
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

    // 854 obf: f.ebd._kb
    destroy(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (let var1 = 0; var1 < this.field_7759; var1++) {
            (
                this.geometryBatches![var1].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5818: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6014: () => void;
                    method_5516: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.destroy
            )(this.field_7384);
        }
        for (let var2 = 0; var2 < this.field_7763; var2++) {
            (
                this.billboardBatches![var2].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5818: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6014: () => void;
                    method_5516: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.destroy
            )(this.field_7384);
        }
        this.particleEmitter = undefined;
        this.destroyed = true;
    }

    // 854 obf: f.ebd._cak
    getVboMemoryUsage(): number {
        if (this.field_7608) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_7759; var2++) {
                var1 += this.geometryBatches![var2]._internal_hwg();
            }
            for (let var3 = 0; var3 < this.field_7763; var3++) {
                var1 += this.billboardBatches![var3]._internal_hwg();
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
        Object.defineProperty(this.prototype, 'field_7150', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 854 obf: f.ebd.c
method_6358 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_7759);
    this.field_7760 = this.method_6004(this.geometryBatches, var1, this.field_7759);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_7759; var2++) {
        if (this.geometryBatches[var2].method_5838()) {
            this.method_5838 = true;
            break;
        }
    }
    if (!this.method_5838) {
        for (let var3 = 0; var3 < this.field_7763; var3++) {
            if (this.billboardBatches![var3].method_5838()) {
                this.method_5838 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_5451 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_7177
    );
};

// 854 obf: f.ebd.e
method_6359 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 854 obf: f._gmv
        method_5825: () => number;

        // 854 obf: f._pkb
        method_5981: (arg0: number) => number;

        // 854 obf: f._pkd
        method_5982: (arg0: number) => number;

        // 854 obf: f._pki
        method_5983: (arg0: number) => number | undefined;

        // 854 obf: f._pkk
        method_5984: (arg0: number) => number | undefined;

        // 854 obf: f._pkl
        method_5985: (arg0: number) => number | undefined;

        // 854 obf: f._pkf
        method_5986: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: f._gmo
        method_5897: (arg0: number) => number;

        // 854 obf: f._pkg
        method_5987: (arg0: number) => number | undefined;

        // 854 obf: f._dmh
        method_5902: () => number;

        // 854 obf: f._pjo
        method_5988: (arg0: number) => number;

        // 854 obf: f._pjr
        method_5989: (arg0: number) => number;

        // 854 obf: f._pjt
        method_5990: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 854 obf: f._pju
        method_5991: (arg0: number, arg1: number) => number | undefined;

        // 854 obf: f._glw
        getFaceCount: () => number;

        // 854 obf: f._glj
        getVertexCount: () => number;

        // 854 obf: f._gmg
        getFaceMaterial: (arg0: number) => number;

        // 854 obf: f._glu
        method_5891: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: f._bib
        method_5830: (arg0: number) => number | undefined;

        // 854 obf: f._gls
        method_5890: (arg0: number) => boolean;

        // 854 obf: f._gmk
        method_5895: (arg0: {
            method_5907: () => boolean;
            method_5826: (arg0: number) => { getMaterialID: () => number; method_5551: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_7752 = arg0;

    if (!MaterialManager.hasMaterials() || !BillboardManager.method_5907()) {
        this.field_7750 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_7763 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_5825();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_5826(arg0.method_5981(var4));
        const var6 = MaterialManager.getMaterial(var5!.getMaterialID());
        if (var5!.method_5551()) {
            var2[arg0.method_5982(var4)] = true;
        }
        const var7 = arg0.method_5983(var4);
        var1 = arg0.method_5984(var4);
        const var8 = arg0.method_5985(var4);
        const var9 = (Billboard as ((arg0: unknown) => Billboard) & typeof Billboard)({
            field_7745: var5,
            vertexA: arg0.method_5986(var4, 0),
            vertexB: arg0.method_5986(var4, 1),
            vertexC: arg0.method_5986(var4, 2),
            field_7676: arg0.method_5897(arg0.method_5982(var4)),
            field_7728: var7,
            field_7747: var1,
            field_7748: var8,
            field_7746: arg0.method_5987(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_7763; var11++) {
            var10 = (
                this.billboardBatches[var11].method_5840 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_5840
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_7763] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_7763].method_5840 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_5840
            )(var9, var6, var7, var1, var8);
            this.field_7763++;
        }
    }
    const var12 = arg0.method_5902();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_5988(var13);
            const var15 = ParticleManager.method_5950(var14);
            if (var15.method_5551()) {
                var2[arg0.method_5989(var13)] = true;
            }
            const var16 = {
                field_7744: arg0.method_5990(var13, 0),
                field_7728: arg0.method_5991(var13, 0)
            };
            const var17 = {
                field_7744: arg0.method_5990(var13, 1),
                field_7728: arg0.method_5991(var13, 1)
            };
            const var18 = {
                field_7744: arg0.method_5990(var13, 2),
                field_7728: arg0.method_5991(var13, 2)
            };
            this.particleEmitter[var13] = new ModelParticleSource({
                emitterId: var14,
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
            if (var24 !== undefined && var24.method_5782()) {
                continue;
            }
        }
        const var26 = arg0.method_5891(var23, field_8398);
        var1 = arg0.method_5830(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_5890(var23)) {
            var27 = AlphaMode.BLENDED;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_5913 as (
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
            if (!(var20[var19].method_5913 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('1902 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_5895 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_5895>) & typeof arg0.method_5895
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(var30 as number[]) as
            TextureAtlasesInfo | undefined;
    }
    this.field_7759 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_7759);
    this.field_7760 = (
        this.method_6004 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_6004
    )(var20, this.geometryBatches, this.field_7759, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_7693: number[]; count: number }>(var22);
    for (let var33 = 0; var33 < this.field_7759; var33++) {
        (
            this.geometryBatches[var33].method_5915 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_5915
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_7693[0] /= var35.count;
            var35.field_7693[1] /= var35.count;
            var35.field_7693[2] /= var35.count;
            vec3.normalize(var35.field_7693);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_7759; var38++) {
        (
            this.geometryBatches[var38].method_5841 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_5841
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_7763; var39++) {
        (
            this.billboardBatches[var39].method_5841 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_5841
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.aabb = AABB(var36, var37) as {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_5875: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: {
            // 854 obf: f._lhh
            p1: (arg0: number) => void;

            // 854 obf: f._lhi
            p2: (arg0: number) => void;

            // 854 obf: f._loz
            p4: (arg0: number) => void;

            // 854 obf: f._lpe
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 854 obf: f._lpb
            pFloat: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.aabb!.addPoint(var41.method_5977().field_7744);
            this.aabb!.addPoint(var41.method_5978().field_7744);
            this.aabb!.addPoint(var41.method_5979().field_7744);
        }
    }
    this.aabbUpdated = true;
    if (this.field_7384 !== undefined) {
        this.uploadState(true);
    }
    var31 = undefined;
    (var32 as { field_7693: number[]; count: number }[] | undefined) = undefined;
    this.field_7751 = true;
};

// 854 obf: f.ebd.m
method_6360 = (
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

// 854 obf: f.ebd.o
method_6361 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 854 obf: f.ebd.i
method_6362 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};
