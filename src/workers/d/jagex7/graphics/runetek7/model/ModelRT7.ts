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

// 831 obf: d.ebd.c
let method_6351: (this: ModelRT7) => void;
// 831 obf: d.ebd.e
let method_6352: (
    this: ModelRT7,
    arg0: {
        // 831 obf: d._gmv
        method_5810: () => number;

        // 831 obf: d._pkb
        method_5974: (arg0: number) => number;

        // 831 obf: d._pkd
        method_5975: (arg0: number) => number;

        // 831 obf: d._pki
        method_5976: (arg0: number) => number | undefined;

        // 831 obf: d._pkk
        method_5977: (arg0: number) => number | undefined;

        // 831 obf: d._pkl
        method_5978: (arg0: number) => number | undefined;

        // 831 obf: d._pkf
        method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 831 obf: d._gmo
        method_5886: (arg0: number) => number;

        // 831 obf: d._pkg
        method_5980: (arg0: number) => number | undefined;

        // 831 obf: d._dmh
        method_5891: () => number;

        // 831 obf: d._pjo
        method_5981: (arg0: number) => number;

        // 831 obf: d._pjr
        method_5982: (arg0: number) => number;

        // 831 obf: d._pjt
        method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 831 obf: d._pju
        method_5984: (arg0: number, arg1: number) => number | undefined;

        // 831 obf: d._glw
        getFaceCount: () => number;

        // 831 obf: d._glj
        getVertexCount: () => number;

        // 831 obf: d._gmg
        getFaceMaterial: (arg0: number) => number;

        // 831 obf: d._glu
        method_5880: (arg0: number, arg1: unknown[]) => unknown;

        // 831 obf: d._bib
        method_5815: (arg0: number) => number | undefined;

        // 831 obf: d._gls
        method_5879: (arg0: number) => boolean;

        // 831 obf: d._gmk
        method_5884: (arg0: {
            method_5896: () => boolean;
            method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 831 obf: d.ebd.m
let method_6353: (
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
// 831 obf: d.ebd.o
let method_6354: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 831 obf: d.ebd.i
let method_6355: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// 831 obf: d.ebd.l
const field_8452 = 1;
// 831 obf: d.ebd.n
const field_8453 = 2;
// 831 obf: d.ebd.g
const field_8454 = 3;
// 831 obf: d.ebd.k
const field_8455 = new Float32Array(3);
// 831 obf: d.ebd.r
const field_8456 = new Float32Array(3);
// 831 obf: d.ebd.p
const field_8457 = new Float32Array(3);
// 831 obf: d.ebd.j
const field_8458 = new Float32Array(4);
// 831 obf: d.ebd.q
const field_8459 = new Float32Array(4);
// 831 obf: d.ebd.b
const field_8460 = mat4_.create();
// 831 obf: d.ebd.h
const field_8461 = mat4_.create();
// 831 obf: d.ebd.a
const field_8462 = new Array<unknown>(3);
// 831 obf: d.ebd
export class ModelRT7 {
    // 831 obf: d.ebd._bi
    field_7452: {
        isDepthTextureSupported: () => unknown;
        method_5803: () => unknown;
        setBlendState: (arg0: boolean) => void;
        disableDepthMask: () => void;
        enableDepthMask: () => void;
        method_6007: () => void;
        method_5506: () => void;
    };
    // 831 obf: d.ebd._lku
    field_7814: boolean;
    // 831 obf: d.ebd._lkv
    field_7815: boolean;
    // 831 obf: d.ebd._lkx
    field_7816: {
        // 831 obf: d._gmv
        method_5810: () => number;

        // 831 obf: d._pkb
        method_5974: (arg0: number) => number;

        // 831 obf: d._pkd
        method_5975: (arg0: number) => number;

        // 831 obf: d._pki
        method_5976: (arg0: number) => number | undefined;

        // 831 obf: d._pkk
        method_5977: (arg0: number) => number | undefined;

        // 831 obf: d._pkl
        method_5978: (arg0: number) => number | undefined;

        // 831 obf: d._pkf
        method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 831 obf: d._gmo
        method_5886: (arg0: number) => number;

        // 831 obf: d._pkg
        method_5980: (arg0: number) => number | undefined;

        // 831 obf: d._dmh
        method_5891: () => number;

        // 831 obf: d._pjo
        method_5981: (arg0: number) => number;

        // 831 obf: d._pjr
        method_5982: (arg0: number) => number;

        // 831 obf: d._pjt
        method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 831 obf: d._pju
        method_5984: (arg0: number, arg1: number) => number | undefined;

        // 831 obf: d._glw
        getFaceCount: () => number;

        // 831 obf: d._glj
        getVertexCount: () => number;

        // 831 obf: d._gmg
        getFaceMaterial: (arg0: number) => number;

        // 831 obf: d._glu
        method_5880: (arg0: number, arg1: unknown[]) => unknown;

        // 831 obf: d._bib
        method_5815: (arg0: number) => number | undefined;

        // 831 obf: d._gls
        method_5879: (arg0: number) => boolean;

        // 831 obf: d._gmk
        method_5884: (arg0: {
            method_5896: () => boolean;
            method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
        }) => unknown;
    } | null;
    // 831 obf: d.ebd._das
    field_7817: unknown;
    // 831 obf: d.ebd._bot
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 831 obf: d.ebd._lkz
    field_7818: unknown;
    // 831 obf: d.ebd._lla
    field_7819: EffectList;
    // 831 obf: d.ebd._llc
    field_7820: unknown;
    // 831 obf: d.ebd._lld
    field_7821: EffectList;
    // 831 obf: d.ebd._lle
    field_7822: boolean;
    // 831 obf: d.ebd._llg
    aabbUpdated: boolean;
    // 831 obf: d.ebd._daw
    aabb: {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_5864: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: {
            // 831 obf: d._lhh
            p1: (arg0: number) => void;

            // 831 obf: d._lhi
            p2: (arg0: number) => void;

            // 831 obf: d._loz
            p4: (arg0: number) => void;

            // 831 obf: d._lpe
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 831 obf: d._lpb
            pFloat: (arg0: number) => void;
        }) => void;
    } | null;
    // 831 obf: d.ebd._hwe
    method_5825: boolean;
    // 831 obf: d.ebd._hoh
    field_7695: { isModifiesAlpha: () => boolean } | undefined;
    // 831 obf: d.ebd._jqa
    billboard: null;
    // 831 obf: d.ebd._bzy
    field_7670: null;
    // 831 obf: d.ebd._bzz
    field_7671: boolean;
    // 831 obf: d.ebd._llj
    destroyed: boolean;
    // 831 obf: d.ebd._jpy
    particleEmitter: ModelParticleSource[] | undefined;
    // 831 obf: d.ebd._llm
    field_7823: number;
    // 831 obf: d.ebd._lln
    field_7824: number | undefined;
    // 831 obf: d.ebd._ucf
    geometryBatches: GeometryBatch[] | undefined;
    // 831 obf: d.ebd._llp
    field_7825: number | undefined;
    // 831 obf: d.ebd._llq
    field_7826: number | undefined;
    // 831 obf: d.ebd._llr
    field_7827: number;
    // 831 obf: d.ebd._ucm
    billboardBatches: BillboardBatch[] | undefined;
    // 831 obf: d.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 831 obf: d.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 831 obf: d.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 831 obf: d.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 831 obf: d.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 831 obf: d.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 831 obf: d.eam._qco
    trackerResourceID: number | undefined;
    // 831 obf: d.eam._qcp
    referenceCount!: number;
    // 831 obf: d.eam._hqj
    entityType!: number;

    // 831 obf: d.ebd.<init>
    constructor(
        arg0?: {
            // 831 obf: d._gmv
            method_5810: () => number;

            // 831 obf: d._pkb
            method_5974: (arg0: number) => number;

            // 831 obf: d._pkd
            method_5975: (arg0: number) => number;

            // 831 obf: d._pki
            method_5976: (arg0: number) => number | undefined;

            // 831 obf: d._pkk
            method_5977: (arg0: number) => number | undefined;

            // 831 obf: d._pkl
            method_5978: (arg0: number) => number | undefined;

            // 831 obf: d._pkf
            method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._gmo
            method_5886: (arg0: number) => number;

            // 831 obf: d._pkg
            method_5980: (arg0: number) => number | undefined;

            // 831 obf: d._dmh
            method_5891: () => number;

            // 831 obf: d._pjo
            method_5981: (arg0: number) => number;

            // 831 obf: d._pjr
            method_5982: (arg0: number) => number;

            // 831 obf: d._pjt
            method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._pju
            method_5984: (arg0: number, arg1: number) => number | undefined;

            // 831 obf: d._glw
            getFaceCount: () => number;

            // 831 obf: d._glj
            getVertexCount: () => number;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._glu
            method_5880: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number | undefined;

            // 831 obf: d._gls
            method_5879: (arg0: number) => boolean;

            // 831 obf: d._gmk
            method_5884: (arg0: {
                method_5896: () => boolean;
                method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
            }) => unknown;
        },
        arg1?:
            | {
                  // 831 obf: d._gmv
                  method_5810: () => number;

                  // 831 obf: d._pkb
                  method_5974: (arg0: number) => number;

                  // 831 obf: d._pkd
                  method_5975: (arg0: number) => number;

                  // 831 obf: d._pki
                  method_5976: (arg0: number) => number | undefined;

                  // 831 obf: d._pkk
                  method_5977: (arg0: number) => number | undefined;

                  // 831 obf: d._pkl
                  method_5978: (arg0: number) => number | undefined;

                  // 831 obf: d._pkf
                  method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

                  // 831 obf: d._gmo
                  method_5886: (arg0: number) => number;

                  // 831 obf: d._pkg
                  method_5980: (arg0: number) => number | undefined;

                  // 831 obf: d._dmh
                  method_5891: () => number;

                  // 831 obf: d._pjo
                  method_5981: (arg0: number) => number;

                  // 831 obf: d._pjr
                  method_5982: (arg0: number) => number;

                  // 831 obf: d._pjt
                  method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

                  // 831 obf: d._pju
                  method_5984: (arg0: number, arg1: number) => number | undefined;

                  // 831 obf: d._glw
                  getFaceCount: () => number;

                  // 831 obf: d._glj
                  getVertexCount: () => number;

                  // 831 obf: d._gmg
                  getFaceMaterial: (arg0: number) => number;

                  // 831 obf: d._glu
                  method_5880: (arg0: number, arg1: unknown[]) => unknown;

                  // 831 obf: d._bib
                  method_5815: (arg0: number) => number | undefined;

                  // 831 obf: d._gls
                  method_5879: (arg0: number) => boolean;

                  // 831 obf: d._gmk
                  method_5884: (arg0: {
                      method_5896: () => boolean;
                      method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
                  }) => unknown;
              }
            | ModelRaw,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 831 obf: d._lly
            method_5985: () => boolean;

            // 831 obf: d._llx
            method_5986: () => { serialize: () => unknown };

            // 831 obf: d._euq
            getAABB: () => Float32Array;

            // 831 obf: d._lme
            method_5987: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: d._lmg
            method_5988: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: d._lmb
            method_5989: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5986: () => TextureAtlasesInfo | undefined;
            method_5989: () => ModelParticleSource[] | undefined;
            method_5987: () => unknown[];
            method_5991: () => number | undefined;
            method_5988: () => unknown[];
        }[],
        arg6?: {
            // 831 obf: d._bot
            textureAtlasesInfo: unknown;
            // 831 obf: d._ueb
            modelBounds: unknown;
            // 831 obf: d._ucf
            geometryBatches: unknown[];
            // 831 obf: d._ucm
            billboardBatches: unknown[];
            // 831 obf: d._jpy
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: unknown
    );
    // 831 obf: d.ebd.<init>
    constructor(
        arg0?: {
            // 831 obf: d._gmv
            method_5810: () => number;

            // 831 obf: d._pkb
            method_5974: (arg0: number) => number;

            // 831 obf: d._pkd
            method_5975: (arg0: number) => number;

            // 831 obf: d._pki
            method_5976: (arg0: number) => number | undefined;

            // 831 obf: d._pkk
            method_5977: (arg0: number) => number | undefined;

            // 831 obf: d._pkl
            method_5978: (arg0: number) => number | undefined;

            // 831 obf: d._pkf
            method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._gmo
            method_5886: (arg0: number) => number;

            // 831 obf: d._pkg
            method_5980: (arg0: number) => number | undefined;

            // 831 obf: d._dmh
            method_5891: () => number;

            // 831 obf: d._pjo
            method_5981: (arg0: number) => number;

            // 831 obf: d._pjr
            method_5982: (arg0: number) => number;

            // 831 obf: d._pjt
            method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._pju
            method_5984: (arg0: number, arg1: number) => number | undefined;

            // 831 obf: d._glw
            getFaceCount: () => number;

            // 831 obf: d._glj
            getVertexCount: () => number;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._glu
            method_5880: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number | undefined;

            // 831 obf: d._gls
            method_5879: (arg0: number) => boolean;

            // 831 obf: d._gmk
            method_5884: (arg0: {
                method_5896: () => boolean;
                method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 831 obf: d._gmv
            method_5810: () => number;

            // 831 obf: d._pkb
            method_5974: (arg0: number) => number;

            // 831 obf: d._pkd
            method_5975: (arg0: number) => number;

            // 831 obf: d._pki
            method_5976: (arg0: number) => number | undefined;

            // 831 obf: d._pkk
            method_5977: (arg0: number) => number | undefined;

            // 831 obf: d._pkl
            method_5978: (arg0: number) => number | undefined;

            // 831 obf: d._pkf
            method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._gmo
            method_5886: (arg0: number) => number;

            // 831 obf: d._pkg
            method_5980: (arg0: number) => number | undefined;

            // 831 obf: d._dmh
            method_5891: () => number;

            // 831 obf: d._pjo
            method_5981: (arg0: number) => number;

            // 831 obf: d._pjr
            method_5982: (arg0: number) => number;

            // 831 obf: d._pjt
            method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._pju
            method_5984: (arg0: number, arg1: number) => number | undefined;

            // 831 obf: d._glw
            getFaceCount: () => number;

            // 831 obf: d._glj
            getVertexCount: () => number;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._glu
            method_5880: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number | undefined;

            // 831 obf: d._gls
            method_5879: (arg0: number) => boolean;

            // 831 obf: d._gmk
            method_5884: (arg0: {
                method_5896: () => boolean;
                method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
            }) => unknown;
        },
        arg2?: typeof ModelRT7.prototype.field_7452,
        arg3?: unknown,
        arg4?: {
            // 831 obf: d._lly
            method_5985: () => boolean;

            // 831 obf: d._llx
            method_5986: () => { serialize: () => unknown };

            // 831 obf: d._euq
            getAABB: () => Float32Array;

            // 831 obf: d._lme
            method_5987: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: d._lmg
            method_5988: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: d._lmb
            method_5989: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5986: () => TextureAtlasesInfo | undefined;
            method_5989: () => ModelParticleSource[] | undefined;
            method_5987: () => unknown[];
            method_5991: () => number | undefined;
            method_5988: () => unknown[];
        }[],
        arg6?: {
            // 831 obf: d._bot
            textureAtlasesInfo: unknown;
            // 831 obf: d._ueb
            modelBounds: unknown;
            // 831 obf: d._ucf
            geometryBatches: unknown[];
            // 831 obf: d._ucm
            billboardBatches: unknown[];
            // 831 obf: d._jpy
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: unknown
    ) {
        this.field_7452 = arg2 as {
            isDepthTextureSupported: () => unknown;
            method_5803: () => unknown;
            setBlendState: (arg0: boolean) => void;
            disableDepthMask: () => void;
            enableDepthMask: () => void;
            method_6007: () => void;
            method_5506: () => void;
        };
        this.field_7814 = true;
        this.field_7815 = false;
        this.field_7816 = null;
        this.field_7817 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_7818 = undefined;
        this.field_7819 = new EffectList();
        this.field_7820 = undefined;
        this.field_7821 = new EffectList();
        this.field_7822 = false;
        this.aabbUpdated = false;
        this.aabb = null;
        this.method_5825 = false;
        this.field_7695 = undefined;
        this.billboard = null;
        this.field_7670 = null;
        this.field_7671 = false;
        this.destroyed = false;
        this.particleEmitter = undefined;
        this.field_7823 = 0;
        this.field_7824 = undefined;
        this.geometryBatches = undefined;
        this.field_7825 = 0;
        this.field_7826 = 0;
        this.field_7827 = 0;
        this.billboardBatches = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 831 obf: d.ebd._bg
    init(
        arg0?: {
            // 831 obf: d._gmv
            method_5810: () => number;

            // 831 obf: d._pkb
            method_5974: (arg0: number) => number;

            // 831 obf: d._pkd
            method_5975: (arg0: number) => number;

            // 831 obf: d._pki
            method_5976: (arg0: number) => number | undefined;

            // 831 obf: d._pkk
            method_5977: (arg0: number) => number | undefined;

            // 831 obf: d._pkl
            method_5978: (arg0: number) => number | undefined;

            // 831 obf: d._pkf
            method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._gmo
            method_5886: (arg0: number) => number;

            // 831 obf: d._pkg
            method_5980: (arg0: number) => number | undefined;

            // 831 obf: d._dmh
            method_5891: () => number;

            // 831 obf: d._pjo
            method_5981: (arg0: number) => number;

            // 831 obf: d._pjr
            method_5982: (arg0: number) => number;

            // 831 obf: d._pjt
            method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._pju
            method_5984: (arg0: number, arg1: number) => number | undefined;

            // 831 obf: d._glw
            getFaceCount: () => number;

            // 831 obf: d._glj
            getVertexCount: () => number;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._glu
            method_5880: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number | undefined;

            // 831 obf: d._gls
            method_5879: (arg0: number) => boolean;

            // 831 obf: d._gmk
            method_5884: (arg0: {
                method_5896: () => boolean;
                method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 831 obf: d._gmv
            method_5810: () => number;

            // 831 obf: d._pkb
            method_5974: (arg0: number) => number;

            // 831 obf: d._pkd
            method_5975: (arg0: number) => number;

            // 831 obf: d._pki
            method_5976: (arg0: number) => number | undefined;

            // 831 obf: d._pkk
            method_5977: (arg0: number) => number | undefined;

            // 831 obf: d._pkl
            method_5978: (arg0: number) => number | undefined;

            // 831 obf: d._pkf
            method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._gmo
            method_5886: (arg0: number) => number;

            // 831 obf: d._pkg
            method_5980: (arg0: number) => number | undefined;

            // 831 obf: d._dmh
            method_5891: () => number;

            // 831 obf: d._pjo
            method_5981: (arg0: number) => number;

            // 831 obf: d._pjr
            method_5982: (arg0: number) => number;

            // 831 obf: d._pjt
            method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._pju
            method_5984: (arg0: number, arg1: number) => number | undefined;

            // 831 obf: d._glw
            getFaceCount: () => number;

            // 831 obf: d._glj
            getVertexCount: () => number;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._glu
            method_5880: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number | undefined;

            // 831 obf: d._gls
            method_5879: (arg0: number) => boolean;

            // 831 obf: d._gmk
            method_5884: (arg0: {
                method_5896: () => boolean;
                method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 831 obf: d._lly
            method_5985: () => boolean;

            // 831 obf: d._llx
            method_5986: () => { serialize: () => unknown };

            // 831 obf: d._euq
            getAABB: () => Float32Array;

            // 831 obf: d._lme
            method_5987: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: d._lmg
            method_5988: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: d._lmb
            method_5989: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5986: () => TextureAtlasesInfo | undefined;
            method_5989: () => ModelParticleSource[] | undefined;
            method_5987: () => unknown[];
            method_5991: () => number | undefined;
            method_5988: () => unknown[];
        }[],
        arg6?: {
            // 831 obf: d._bot
            textureAtlasesInfo: unknown;
            // 831 obf: d._ueb
            modelBounds: unknown;
            // 831 obf: d._ucf
            geometryBatches: unknown[];
            // 831 obf: d._ucm
            billboardBatches: unknown[];
            // 831 obf: d._jpy
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: unknown
    ): void;
    init(
        this: ModelRT7,
        arg0?: {
            // 831 obf: d._gmv
            method_5810: () => number;

            // 831 obf: d._pkb
            method_5974: (arg0: number) => number;

            // 831 obf: d._pkd
            method_5975: (arg0: number) => number;

            // 831 obf: d._pki
            method_5976: (arg0: number) => number | undefined;

            // 831 obf: d._pkk
            method_5977: (arg0: number) => number | undefined;

            // 831 obf: d._pkl
            method_5978: (arg0: number) => number | undefined;

            // 831 obf: d._pkf
            method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._gmo
            method_5886: (arg0: number) => number;

            // 831 obf: d._pkg
            method_5980: (arg0: number) => number | undefined;

            // 831 obf: d._dmh
            method_5891: () => number;

            // 831 obf: d._pjo
            method_5981: (arg0: number) => number;

            // 831 obf: d._pjr
            method_5982: (arg0: number) => number;

            // 831 obf: d._pjt
            method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._pju
            method_5984: (arg0: number, arg1: number) => number | undefined;

            // 831 obf: d._glw
            getFaceCount: () => number;

            // 831 obf: d._glj
            getVertexCount: () => number;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._glu
            method_5880: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number | undefined;

            // 831 obf: d._gls
            method_5879: (arg0: number) => boolean;

            // 831 obf: d._gmk
            method_5884: (arg0: {
                method_5896: () => boolean;
                method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
            }) => unknown;
        },
        arg1?: {
            // 831 obf: d._gmv
            method_5810: () => number;

            // 831 obf: d._pkb
            method_5974: (arg0: number) => number;

            // 831 obf: d._pkd
            method_5975: (arg0: number) => number;

            // 831 obf: d._pki
            method_5976: (arg0: number) => number | undefined;

            // 831 obf: d._pkk
            method_5977: (arg0: number) => number | undefined;

            // 831 obf: d._pkl
            method_5978: (arg0: number) => number | undefined;

            // 831 obf: d._pkf
            method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._gmo
            method_5886: (arg0: number) => number;

            // 831 obf: d._pkg
            method_5980: (arg0: number) => number | undefined;

            // 831 obf: d._dmh
            method_5891: () => number;

            // 831 obf: d._pjo
            method_5981: (arg0: number) => number;

            // 831 obf: d._pjr
            method_5982: (arg0: number) => number;

            // 831 obf: d._pjt
            method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._pju
            method_5984: (arg0: number, arg1: number) => number | undefined;

            // 831 obf: d._glw
            getFaceCount: () => number;

            // 831 obf: d._glj
            getVertexCount: () => number;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._glu
            method_5880: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number | undefined;

            // 831 obf: d._gls
            method_5879: (arg0: number) => boolean;

            // 831 obf: d._gmk
            method_5884: (arg0: {
                method_5896: () => boolean;
                method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 831 obf: d._lly
            method_5985: () => unknown;

            // 831 obf: d._llx
            method_5986: () => { serialize: () => unknown };

            // 831 obf: d._euq
            getAABB: () => Float32Array;

            // 831 obf: d._lme
            method_5987: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: d._lmg
            method_5988: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: d._lmb
            method_5989: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            getAABB: () => unknown;
            method_5986: () => TextureAtlasesInfo | undefined;
            method_5989: () => ModelParticleSource[] | undefined;
            method_5987: () => unknown[];
            method_5991: () => number | undefined;
            method_5988: () => unknown[];
        }[],
        arg6?: {
            // 831 obf: d._bot
            textureAtlasesInfo: unknown;
            // 831 obf: d._ueb
            modelBounds: unknown;
            // 831 obf: d._ucf
            geometryBatches: unknown[];
            // 831 obf: d._ucm
            billboardBatches: unknown[];
            // 831 obf: d._jpy
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: unknown
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_6352.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_6352.call(this, arg1);
            }

            method_6351.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_6352.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_6352.call(this, arg1, arg3);
            }

            method_6351.call(this);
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
                method_5864: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: {
                    // 831 obf: d._lhh
                    p1: (arg0: number) => void;

                    // 831 obf: d._lhi
                    p2: (arg0: number) => void;

                    // 831 obf: d._loz
                    p4: (arg0: number) => void;

                    // 831 obf: d._lpe
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: d._lpb
                    pFloat: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_7823 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_7823);
            for (let var1 = 0; var1 < this.field_7823; var1++) {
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
            this.field_7827 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_7827);
            for (let var2 = 0; var2 < this.field_7827; var2++) {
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
                            // 831 obf: d._nzf
                            emitterId?: number;
                            // 831 obf: d._bqf
                            vertexA?: unknown;
                            // 831 obf: d._bqg
                            vertexB?: unknown;
                            // 831 obf: d._bqi
                            vertexC?: unknown;
                            // 831 obf: d._gbl
                            batchGroupId?: number;
                            // 831 obf: d._dax
                            serialisedPacket?: Packet;
                        }
                    );
                }
            }
            method_6351.call(this);
        } else if (arg7 !== undefined) {
            this.field_7823 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_7823);
            for (let var4 = 0; var4 < this.field_7823; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_7827 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_7827);
            for (let var5 = 0; var5 < this.field_7827; var5++) {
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
                    field_7651: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_7823; var9++) {
                        (this.geometryBatches[var9].method_5832 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_7827; var10++) {
                        (this.billboardBatches[var10].method_5832 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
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
                method_5864: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: {
                    // 831 obf: d._lhh
                    p1: (arg0: number) => void;

                    // 831 obf: d._lhi
                    p2: (arg0: number) => void;

                    // 831 obf: d._loz
                    p4: (arg0: number) => void;

                    // 831 obf: d._lpe
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: d._lpb
                    pFloat: (arg0: number) => void;
                }) => void;
            } | null;
            method_6351.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_5985()) {
                throw new Error('1900 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_5986().serialize()
            );
            this.aabb = AABB(arg4.getAABB()) as {
                addBox: (arg0: unknown) => void;
                addPoint: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                getMaxPoint: () => Float32Array;
                getHeight: () => number;
                method_5864: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: {
                    // 831 obf: d._lhh
                    p1: (arg0: number) => void;

                    // 831 obf: d._lhi
                    p2: (arg0: number) => void;

                    // 831 obf: d._loz
                    p4: (arg0: number) => void;

                    // 831 obf: d._lpe
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: d._lpb
                    pFloat: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_5987();
            this.field_7823 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_7823);
            for (let var12 = 0; var12 < this.field_7823; var12++) {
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
            const var13 = arg4.method_5988();
            this.field_7827 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_7827);
            for (let var14 = 0; var14 < this.field_7827; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_5989();
            if (var15 !== undefined) {
                this.particleEmitter = method_6355(var15);
            }
            method_6351.call(this);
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
                method_5864: () => unknown;
                serialize: () => unknown;
                serializeToPacket: (arg0: {
                    // 831 obf: d._lhh
                    p1: (arg0: number) => void;

                    // 831 obf: d._lhi
                    p2: (arg0: number) => void;

                    // 831 obf: d._loz
                    p4: (arg0: number) => void;

                    // 831 obf: d._lpe
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: d._lpb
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
                    // 831 obf: d._euq
                    getAABB: () => unknown;

                    // 831 obf: d._llx
                    method_5986: () => TextureAtlasesInfo | undefined;

                    // 831 obf: d._lmb
                    method_5989: () => ModelParticleSource[] | undefined;

                    // 831 obf: d._lme
                    method_5987: () => unknown[];

                    // 831 obf: d._llw
                    method_5991: () => number | undefined;

                    // 831 obf: d._lmg
                    method_5988: () => unknown[];
                } = arg5[var17];
                this.aabb!.addBox(var18.getAABB());
                (this.textureAtlasesInfo.method_5785 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_5785)(
                    var18.method_5986()
                );
                const var19 = var18.method_5989();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_5987();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_5827 as ((arg0: typeof var22) => boolean) & typeof var25.method_5827)(var22)) {
                            continue;
                        }
                        (var25.method_5824 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_5824)(
                            var22,
                            var18.method_5991()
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_5991())
                        );
                        this.field_7823++;
                    }
                }
                const var26 = var18.method_5988();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_5827 as ((arg0: typeof var28) => boolean) & typeof var31.method_5827)(var28)) {
                            continue;
                        }
                        (var31.method_5824 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_5824)(
                            var28,
                            var18.method_5991()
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
                            )(undefined, var28, undefined, var18.method_5991())
                        );
                        this.field_7827++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32].method_5828();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33].method_5828();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 831 obf: d._euq
                        getAABB: () => unknown;

                        // 831 obf: d._llx
                        method_5986: () => TextureAtlasesInfo | undefined;

                        // 831 obf: d._lmb
                        method_5989: () => ModelParticleSource[] | undefined;

                        // 831 obf: d._lme
                        method_5987: () => unknown[];

                        // 831 obf: d._llw
                        method_5991: () => number | undefined;

                        // 831 obf: d._lmg
                        method_5988: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_5989();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_5991();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.useTextures();
            method_6351.call(this);
        } else {
            throw new Error('1901 ');
        }
    }

    // 831 obf: d.ebd._llv
    method_5992(arg0: typeof ModelRT7.prototype.field_7452): void {
        this.field_7452 = arg0;
    }

    // 831 obf: d.ebd._llw
    method_5991(): unknown {
        return this.field_7817;
    }

    // 831 obf: d.ebd._llx
    method_5986(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 831 obf: d.ebd._euq
    getAABB(): unknown {
        return this.aabb;
    }

    // 831 obf: d.ebd._lly
    method_5985(): boolean {
        return this.field_7671;
    }

    // 831 obf: d.ebd._lma
    method_5993(): boolean {
        return this.destroyed;
    }

    // 831 obf: d.ebd._lmb
    method_5989(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 831 obf: d.ebd._lmd
    method_5994(): number {
        return this.field_7823 + this.field_7827;
    }

    // 831 obf: d.ebd._lme
    method_5987(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 831 obf: d.ebd._lmg
    method_5988(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 831 obf: d.ebd._lmh
    method_5995(): boolean {
        return this.field_7823 + this.field_7827 === 0 && this.particleEmitter === undefined;
    }

    // 831 obf: d.ebd._lmi
    method_5996(): void;
    method_5996(this: ModelRT7): void {
        this.field_7814 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_7816);
    }

    // 831 obf: d.ebd._lmk
    method_5997(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 831 obf: d._gmv
            method_5810: () => number;

            // 831 obf: d._pkb
            method_5974: (arg0: number) => number;

            // 831 obf: d._pkd
            method_5975: (arg0: number) => number | undefined;

            // 831 obf: d._pki
            method_5976: (arg0: number) => number | undefined;

            // 831 obf: d._pkk
            method_5977: (arg0: number) => number | undefined;

            // 831 obf: d._pkl
            method_5978: (arg0: number) => number | undefined;

            // 831 obf: d._pkf
            method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._gmo
            method_5886: (arg0: number) => number;

            // 831 obf: d._pkg
            method_5980: (arg0: number) => number | undefined;

            // 831 obf: d._dmh
            method_5891: () => number;

            // 831 obf: d._pjo
            method_5981: (arg0: number) => number;

            // 831 obf: d._pjr
            method_5982: (arg0: number) => number;

            // 831 obf: d._pjt
            method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

            // 831 obf: d._pju
            method_5984: (arg0: number, arg1: number) => number | undefined;

            // 831 obf: d._glw
            getFaceCount: () => number;

            // 831 obf: d._glj
            getVertexCount: () => number;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._glu
            method_5880: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number | undefined;

            // 831 obf: d._gls
            method_5879: (arg0: number) => boolean;

            // 831 obf: d._gmk
            method_5884: (arg0: {
                method_5896: () => boolean;
                method_5811: (arg0: number) => { getMaterialID: unknown; method_5541: unknown };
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
                    (var4.method_5903 as ((arg0: typeof arg3) => void) & typeof var4.method_5903)(arg3);
                }
            }
        }
        return var1;
    }

    // 831 obf: d.ebd.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_7671) {
            throw new Error('1903 ');
        }
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_7827; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.aabb!.transform(arg0);
    }

    // 831 obf: d.ebd.translate
    translate(arg0: number[]): void {
        if (this.field_7671) {
            throw new Error('1904 ');
        }
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            this.geometryBatches![var1].translate(arg0);
        }
        for (let var2 = 0; var2 < this.field_7827; var2++) {
            this.billboardBatches![var2].translate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.aabb!.translate(arg0);
    }

    // 831 obf: d.ebd.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_7671) {
            throw new Error('1905 ');
        }
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_7827; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.toMat4(arg0, field_8460);
        this.aabb!.transform(field_8460);
    }

    // 831 obf: d.ebd._gci
    zoneAngle(arg0: number, arg1: unknown): void {
        if (this.field_7671) {
            throw new Error('1906 ');
        }
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            this.geometryBatches![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_7827; var2++) {
            this.billboardBatches![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4_.identity(field_8460);
        mat4_.rotateY(field_8460, (Math.PI * 2 * arg0) / 4);
        this.aabb!.transform(field_8460);
    }

    // 831 obf: d.ebd._hwp
    method_5831(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_7671) {
            throw new Error('1907 ');
        }
        const var1 = this.aabb!.getMaxPoint()[1];
        const var2 = this.aabb!.getHeight();
        for (let var3 = 0; var3 < this.field_7823; var3++) {
            (
                this.geometryBatches![var3].method_5831 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_6353
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_6353);
        }
        for (let var4 = 0; var4 < this.field_7827; var4++) {
            (
                this.billboardBatches![var4].method_5831 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_6353
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_6353);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_5970().field_7808;
                var6[1] = method_6353(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_5971().field_7808;
                var7[1] = method_6353(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_5972().field_7808;
                var8[1] = method_6353(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 831 obf: d.ebd._lmm
    method_5998(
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
            field_8455[0] = field_8455[2] = 0;
            field_8455[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4_.identity();
            }
            mat4_.translate(var1, field_8455);
        }
        return var1;
    }

    // 831 obf: d.ebd._lmq
    method_5999(): boolean {
        if (this.field_7827 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            if (this.geometryBatches![var1].getAlphaMode() === AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: d.ebd._lmr
    method_6000(): boolean {
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            if (this.geometryBatches![var1].getAlphaMode() !== AlphaMode.BLENDED) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: d.ebd._ccj
    uploadState(arg0: boolean): undefined {
        if (this.field_7671 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            (
                this.geometryBatches![var1].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5803: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6007: () => void;
                    method_5506: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.uploadState
            )(this.field_7452);
        }
        for (let var2 = 0; var2 < this.field_7827; var2++) {
            (
                this.billboardBatches![var2].uploadState as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5803: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6007: () => void;
                    method_5506: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.uploadState
            )(this.field_7452);
        }
        this.field_7671 = true;
    }

    // 831 obf: d.ebd._lms
    method_6001(): boolean | undefined {
        if (!this.field_7814) {
            this.method_5996();
        }
        if (!this.field_7814) {
            return false;
        }
    }

    // 831 obf: d.ebd._lmu
    method_6002(arg0: unknown): void {
        this.field_7695 = arg0 as { isModifiesAlpha: () => boolean } | undefined;
        if (this.field_7695 === null || !this.method_5825) {
            this.field_7695 = undefined;
        }
    }

    // 831 obf: d.ebd._lmv
    method_6003(
        arg0: {
            // 831 obf: d._npc
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_7822 = false;
        const var1 = EffectManager.getEffectState();
        if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7467)) {
            const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.field_7467);
            if ((var2 as { method_5594: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_5594(arg1, this.aabb!.method_5864(), arg0.viewMatrix)) {
                this.field_7822 = true;
            }
        }
    }

    // 831 obf: d.ebd._lmx
    method_6004(arg0?: number, arg1?: number[]): boolean {
        this.field_7825 = 0;
        this.field_7826 = this.field_7823;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_7695 !== undefined && this.field_7695.isModifiesAlpha())) {
                if (arg0 !== AlphaMode.BLENDED) {
                    return false;
                }
            } else if (arg0 === AlphaMode.BLENDED) {
                this.field_7825 = this.field_7824;
            } else {
                this.field_7826 = this.field_7824;
            }
        }
        return true;
    }

    // 831 obf: d.ebd._cdh
    method_5795(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_7818 = ShaderType.MODEL_GEOMETRY;
        this.field_7819.enable(EffectType.field_7265);
        if (this.field_7452.isDepthTextureSupported()) {
            this.field_7819.enable(EffectType.field_7266);
        }
        if (this.field_7695 !== undefined) {
            this.field_7819.enable(EffectType.field_7259);
        }
        const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
        if ((var2 as { method_5627: () => number }).method_5627() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_7819.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7819.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_7820 = ShaderType.MODEL_BILLBOARD;
            this.field_7821 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7821.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7822) {
                this.field_7821.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7695 !== undefined) {
                this.field_7821.enable(EffectType.field_7260);
            }
        }
    }

    // 831 obf: d.ebd._cdi
    method_5796(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_5799(arg0, arg1, arg2);
        this.field_7819.enable(EffectType.field_7256);
        this.field_7821.enable(EffectType.field_7256);
    }

    // 831 obf: d.ebd._cdj
    method_5797(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_7818 = ShaderType.MODEL_GEOMETRY;
        this.field_7819.enable(EffectType.field_7264);
        this.field_7819.enable(EffectType.field_7265);
        if (this.field_7452.isDepthTextureSupported()) {
            this.field_7819.enable(EffectType.field_7266);
        }
        if (this.field_7695 !== undefined) {
            this.field_7819.enable(EffectType.field_7259);
        }
        const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7819.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7819.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg0) {
            this.field_7820 = ShaderType.MODEL_BILLBOARD;
            this.field_7821 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7821.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7822) {
                this.field_7821.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7695 !== undefined) {
                this.field_7821.enable(EffectType.field_7260);
            }
        }
    }

    // 831 obf: d.ebd._cdl
    method_5798(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_7818 = ShaderType.MODEL_GEOMETRY;
        this.field_7819.enable(EffectType.field_7264);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7819.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7819.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (!arg1) {
            if (this.field_7695 !== undefined) {
                this.field_7819.enable(EffectType.field_7259);
            }
            if (arg2 && (var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7258)) {
                this.field_7819.enable(EffectType.field_7258);
            }
        }
        if (arg0) {
            this.field_7820 = ShaderType.MODEL_BILLBOARD;
            this.field_7821 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7821.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7695 !== undefined) {
                this.field_7821.enable(EffectType.field_7260);
            }
        }
        this.field_7819.enable(EffectType.field_7270);
        this.field_7821.enable(EffectType.field_7270);
    }

    // 831 obf: d.ebd._cdn
    method_5799(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_7818 = ShaderType.MODEL_GEOMETRY;
        this.field_7819.enable(EffectType.field_7264);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_7819.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7819.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (arg1) {
            this.field_7819.enable(EffectType.field_7253);
        } else {
            this.field_7819.enable(EffectType.field_7254);
        }
        if (this.field_7822) {
            this.field_7819.enable(EffectType.DISTANCE_FOG);
        }
        if (!arg1) {
            const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
            if ((var2 as { isEnabled: () => unknown }).isEnabled() && (var2 as { method_5641: () => number }).method_5641() > 0) {
                this.field_7819.enable(EffectType.POINT_LIGHTING);
            }
            if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.field_7819.enable(EffectType.SHADOW_MAP);
                if (this.field_7452.isDepthTextureSupported()) {
                    this.field_7819.enable(EffectType.field_7266);
                }
                const var3 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_5595(this.field_7819, (var3 as { method_5627: () => number }).method_5627());
            }
            if (this.field_7695 !== undefined) {
                this.field_7819.enable(EffectType.field_7259);
            }
            if (arg2 && (var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7258)) {
                this.field_7819.enable(EffectType.field_7258);
            }
        }
        if (ReflectionManager.method_5702()) {
            this.field_7819.enable(EffectType.field_7261);
        }
        if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            this.field_7819.enable(EffectType.LIGHT_SCATTERING);
        }
        if (arg0) {
            this.field_7820 = ShaderType.MODEL_BILLBOARD;
            this.field_7821 = new EffectList([EffectType.TEXTURE_ATLAS]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                this.field_7821.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
            if (this.field_7822) {
                this.field_7821.enable(EffectType.DISTANCE_FOG);
            }
            if (this.field_7695 !== undefined) {
                this.field_7821.enable(EffectType.field_7260);
            }
        }
    }

    // 831 obf: d.ebd._cdt
    method_5801(
        arg0: unknown,
        arg1: {
            // 831 obf: d._npc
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
        this.method_6001();
        if (ReflectionManager.method_5703()) {
            return;
        }
        this.method_6002(arg4);
        this.method_6003(arg1, arg2);
        if (!this.method_6004(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7472);
        const var3 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7256);
        const var5 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7445);
        const var6 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7270);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_7827 > 0 && (arg6 === undefined || arg6 === AlphaMode.BLENDED);
        this.field_7819.reset();
        this.field_7821.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_5795(var7);
        } else if (var4) {
            this.method_5796(var7, arg5, arg8);
        } else if (var5) {
            this.method_5797(var7);
        } else if (var6) {
            this.method_5798(var7, arg5, arg8);
        } else {
            this.method_5799(var7, arg5, arg8);
            if (this.field_7452.method_5803()) {
                this.field_7819.enable(EffectType.field_7256);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_7825; var9! < this.field_7826!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_5801 as ((
                        arg0_2: {
                            isDepthTextureSupported: () => unknown;
                            method_5803: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6007: () => void;
                            method_5506: () => void;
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
                        typeof GeometryBatch.prototype.method_5801
                )(
                    this.field_7452,
                    var1,
                    this.field_7818,
                    this.field_7819,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_7695,
                    arg9
                );
        }
        if (var7) {
            this.field_7452.setBlendState(true);
            this.field_7452.disableDepthMask();
            for (let var10: number | undefined = 0; var10 < this.field_7827; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_5801 as ((
                            arg0: {
                                isDepthTextureSupported: () => unknown;
                                method_5803: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                disableDepthMask: () => void;
                                enableDepthMask: () => void;
                                method_6007: () => void;
                                method_5506: () => void;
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
                            typeof BillboardBatch.prototype.method_5801
                    )(
                        this.field_7452,
                        var1,
                        this.field_7820,
                        this.field_7821,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_7695,
                        arg9
                    );
            }
            this.field_7452.enableDepthMask();
        }
        this.field_7452.method_6007();
        this.field_7452.method_5506();
        return var8;
    }

    // 831 obf: d.ebd._cdp
    gatherDrawCommands(
        arg0: {
            // 831 obf: d._bzd
            isDrawGathering: (arg0: number) => unknown;
            // 831 obf: d._gyr
            drawRenderPassType: number;

            // 831 obf: d._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: {
            // 831 obf: d._npc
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
        this.method_6001();
        if (ReflectionManager.method_5703()) {
            return;
        }
        this.method_6002(arg5);
        this.method_6003(arg2, arg3);
        if (!this.method_6004(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7472);
        const var3 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7256);
        const var5 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7445);
        const var6 = (var1 as typeof var1 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7270);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_7827 > 0 && (arg7 === undefined || arg7 === AlphaMode.BLENDED);
        this.field_7819.reset();
        this.field_7821.reset();
        if (var2) {
            return;
        } else if (var3) {
            this.method_5795(var7);
        } else if (var4) {
            this.method_5796(var7, arg6, arg9);
        } else if (var5) {
            this.method_5797(var7);
        } else if (var6) {
            this.method_5798(var7, arg6, arg9);
        } else {
            this.method_5799(var7, arg6, arg9);
            if (this.field_7452.method_5803()) {
                this.field_7819.enable(EffectType.field_7256);
            }
        }

        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_5800(arg0, var7, arg0.drawRenderPassType, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7270 && arg0.isDrawGathering(RenderPassType.field_7270)) {
            this.field_7819.reset();
            this.field_7821.reset();
            this.method_5798(var7, arg6, arg9);
            this.method_5800(arg0, var7, RenderPassType.field_7270, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7445 && arg0.isDrawGathering(RenderPassType.field_7445)) {
            this.field_7819.reset();
            this.field_7821.reset();
            this.method_5797(var7);
            this.method_5800(arg0, var7, RenderPassType.field_7445, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7256 && arg0.isDrawGathering(RenderPassType.field_7256)) {
            var7 = false;
            this.field_7819.reset();
            this.field_7821.reset();
            this.method_5796(var7, arg6, arg9);
            this.method_5800(arg0, var7, RenderPassType.field_7256, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_7452.method_6007();
    }

    // 831 obf: d.ebd._cdq
    method_5800(
        arg0: {
            // 831 obf: d._gyy
            append2: (arg0: number, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: number,
        arg3: {
            // 831 obf: d._npc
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
        this.field_7819.copyState(var2);
        for (let var3: number | undefined = this.field_7825; var3! < this.field_7826!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].gatherDrawCommands as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        isDepthTextureSupported: () => unknown;
                        method_5803: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        disableDepthMask: () => void;
                        enableDepthMask: () => void;
                        method_6007: () => void;
                        method_5506: () => void;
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
                this.field_7452,
                var1,
                this.field_7818,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_7695,
                arg8
            );
            arg0.append2(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.reset();
            this.field_7821.copyState(var5);
            for (let var6: number | undefined = 0; var6 < this.field_7827; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].gatherDrawCommands as ((
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            isDepthTextureSupported: () => unknown;
                            method_5803: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            disableDepthMask: () => void;
                            enableDepthMask: () => void;
                            method_6007: () => void;
                            method_5506: () => void;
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
                    this.field_7452,
                    var1,
                    this.field_7820,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_7695,
                    arg8
                );
                arg0.append2(arg2, var7);
            }
        }
    }

    // 831 obf: d.ebd._lmz
    method_6005(
        arg0: {
            // 831 obf: d._lab
            method_5990: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 831 obf: d._rh
                  method_5817: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_5825) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_5973()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_5970();
            const var8 = var5.method_5971();
            const var9 = var5.method_5972();
            vec3.set(var7.field_7808, field_8455);
            vec3.set(var8.field_7808, field_8456);
            vec3.set(var9.field_7808, field_8457);
            if (arg2 !== undefined) {
                if (var7.field_7792 !== undefined) {
                    var1 = arg2.method_5817(null, var7.field_7792, field_8461);
                    mat4_.method_5454(var1 as number[] | Float32Array<ArrayBufferLike>, field_8455);
                }
                if (var8.field_7792 !== undefined) {
                    if (var8.field_7792 === var7.field_7792) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_5817(null, var8.field_7792, field_8461);
                    }
                    mat4_.method_5454(var2 as number[] | Float32Array<ArrayBufferLike>, field_8456);
                }
                if (var9.field_7792 !== undefined) {
                    if (var9.field_7792 === var7.field_7792) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_5817(null, var9.field_7792, field_8461);
                    }
                    mat4_.method_5454(var3 as number[] | Float32Array<ArrayBufferLike>, field_8457);
                }
            }
            mat4_.multiplyVec3(arg1, field_8455);
            mat4_.multiplyVec3(arg1, field_8456);
            mat4_.multiplyVec3(arg1, field_8457);
            arg0.method_5990(this.particleEmitter[var4], field_8455, field_8456, field_8457, arg4);
        }
    }

    // 831 obf: d.ebd._lna
    method_6006(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.texturesReady();
    }

    // 831 obf: d.ebd._rv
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
        if (this.field_7671) {
            throw new Error('1908 ');
        }
        if (this.destroyed) {
            throw new Error('1909 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_6354(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.aabb!.serialize()
        };
        for (let var2 = 0; var2 < this.field_7823; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1 as (ArrayBuffer | undefined)[] | undefined);
        }
        for (let var3 = 0; var3 < this.field_7827; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1 as (ArrayBuffer | undefined)[] | undefined);
        }
        return var1;
    }

    // 831 obf: d.ebd._dsf
    serializeToPacket(arg0: {
        // 831 obf: d._lhh
        p1: (arg0: number) => void;

        // 831 obf: d._lhi
        p2: (arg0: number) => void;

        // 831 obf: d._loz
        p4: (arg0: number) => void;

        // 831 obf: d._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 831 obf: d._lpb
        pFloat: (arg0: number) => void;
    }): void {
        if (this.field_7671) {
            throw new Error('1910 ');
        }
        if (this.destroyed) {
            throw new Error('1911 ');
        }
        arg0.p1(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            this.geometryBatches![var1].serializeToPacket(arg0);
        }
        arg0.p1(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_7827; var2++) {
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

    // 831 obf: d.ebd._kb
    destroy(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (let var1 = 0; var1 < this.field_7823; var1++) {
            (
                this.geometryBatches![var1].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5803: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6007: () => void;
                    method_5506: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.destroy
            )(this.field_7452);
        }
        for (let var2 = 0; var2 < this.field_7827; var2++) {
            (
                this.billboardBatches![var2].destroy as ((arg0: {
                    isDepthTextureSupported: () => unknown;
                    method_5803: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_6007: () => void;
                    method_5506: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.destroy
            )(this.field_7452);
        }
        this.particleEmitter = undefined;
        this.destroyed = true;
    }

    // 831 obf: d.ebd._cak
    getVboMemoryUsage(): number {
        if (this.field_7671) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_7823; var2++) {
                var1 += this.geometryBatches![var2].method_5826();
            }
            for (let var3 = 0; var3 < this.field_7827; var3++) {
                var1 += this.billboardBatches![var3].method_5826();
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
        Object.defineProperty(this.prototype, 'field_7213', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: d.ebd.c
method_6351 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_7823);
    this.field_7824 = this.method_5997(this.geometryBatches, var1, this.field_7823);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_7823; var2++) {
        if (this.geometryBatches[var2].method_5825()) {
            this.method_5825 = true;
            break;
        }
    }
    if (!this.method_5825) {
        for (let var3 = 0; var3 < this.field_7827; var3++) {
            if (this.billboardBatches![var3].method_5825()) {
                this.method_5825 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_5442 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_7242
    );
};

// 831 obf: d.ebd.e
method_6352 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 831 obf: d._gmv
        method_5810: () => number;

        // 831 obf: d._pkb
        method_5974: (arg0: number) => number;

        // 831 obf: d._pkd
        method_5975: (arg0: number) => number;

        // 831 obf: d._pki
        method_5976: (arg0: number) => number | undefined;

        // 831 obf: d._pkk
        method_5977: (arg0: number) => number | undefined;

        // 831 obf: d._pkl
        method_5978: (arg0: number) => number | undefined;

        // 831 obf: d._pkf
        method_5979: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 831 obf: d._gmo
        method_5886: (arg0: number) => number;

        // 831 obf: d._pkg
        method_5980: (arg0: number) => number | undefined;

        // 831 obf: d._dmh
        method_5891: () => number;

        // 831 obf: d._pjo
        method_5981: (arg0: number) => number;

        // 831 obf: d._pjr
        method_5982: (arg0: number) => number;

        // 831 obf: d._pjt
        method_5983: (arg0: number, arg1: number) => Float32Array<ArrayBufferLike> | undefined;

        // 831 obf: d._pju
        method_5984: (arg0: number, arg1: number) => number | undefined;

        // 831 obf: d._glw
        getFaceCount: () => number;

        // 831 obf: d._glj
        getVertexCount: () => number;

        // 831 obf: d._gmg
        getFaceMaterial: (arg0: number) => number;

        // 831 obf: d._glu
        method_5880: (arg0: number, arg1: unknown[]) => unknown;

        // 831 obf: d._bib
        method_5815: (arg0: number) => number | undefined;

        // 831 obf: d._gls
        method_5879: (arg0: number) => boolean;

        // 831 obf: d._gmk
        method_5884: (arg0: {
            method_5896: () => boolean;
            method_5811: (arg0: number) => { getMaterialID: () => number; method_5541: () => boolean };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_7816 = arg0;

    if (!MaterialManager.hasMaterials() || !BillboardManager.method_5896()) {
        this.field_7814 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_7827 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_5810();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_5811(arg0.method_5974(var4));
        const var6 = MaterialManager.getMaterial(var5!.getMaterialID());
        if (var5!.method_5541()) {
            var2[arg0.method_5975(var4)] = true;
        }
        const var7 = arg0.method_5976(var4);
        var1 = arg0.method_5977(var4);
        const var8 = arg0.method_5978(var4);
        const var9 = (Billboard as ((arg0: unknown) => Billboard) & typeof Billboard)({
            field_7809: var5,
            vertexA: arg0.method_5979(var4, 0),
            vertexB: arg0.method_5979(var4, 1),
            vertexC: arg0.method_5979(var4, 2),
            field_7740: arg0.method_5886(arg0.method_5975(var4)),
            field_7792: var7,
            field_7811: var1,
            field_7812: var8,
            field_7810: arg0.method_5980(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_7827; var11++) {
            var10 = (
                this.billboardBatches[var11].method_5829 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_5829
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_7827] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_7827].method_5829 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_5829
            )(var9, var6, var7, var1, var8);
            this.field_7827++;
        }
    }
    const var12 = arg0.method_5891();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_5981(var13);
            const var15 = ParticleManager.method_5943(var14);
            if (var15.method_5541()) {
                var2[arg0.method_5982(var13)] = true;
            }
            const var16 = {
                field_7808: arg0.method_5983(var13, 0),
                field_7792: arg0.method_5984(var13, 0)
            };
            const var17 = {
                field_7808: arg0.method_5983(var13, 1),
                field_7792: arg0.method_5984(var13, 1)
            };
            const var18 = {
                field_7808: arg0.method_5983(var13, 2),
                field_7792: arg0.method_5984(var13, 2)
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
            if (var24 !== undefined && var24.method_5768()) {
                continue;
            }
        }
        const var26 = arg0.method_5880(var23, field_8462);
        var1 = arg0.method_5815(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_5879(var23)) {
            var27 = AlphaMode.BLENDED;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_5902 as (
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
            if (!(var20[var19].method_5902 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('1902 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_5884 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_5884>) & typeof arg0.method_5884
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(var30 as number[]) as
            TextureAtlasesInfo | undefined;
    }
    this.field_7823 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_7823);
    this.field_7824 = (
        this.method_5997 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_5997
    )(var20, this.geometryBatches, this.field_7823, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_7757: number[]; count: number }>(var22);
    for (let var33 = 0; var33 < this.field_7823; var33++) {
        (
            this.geometryBatches[var33].method_5904 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_5904
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_7757[0] /= var35.count;
            var35.field_7757[1] /= var35.count;
            var35.field_7757[2] /= var35.count;
            vec3.normalize(var35.field_7757);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_7823; var38++) {
        (
            this.geometryBatches[var38].method_5830 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_5830
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_7827; var39++) {
        (
            this.billboardBatches[var39].method_5830 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_5830
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.aabb = AABB(var36, var37) as {
        addBox: (arg0: unknown) => void;
        addPoint: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        getMaxPoint: () => Float32Array;
        getHeight: () => number;
        method_5864: () => unknown;
        serialize: () => unknown;
        serializeToPacket: (arg0: {
            // 831 obf: d._lhh
            p1: (arg0: number) => void;

            // 831 obf: d._lhi
            p2: (arg0: number) => void;

            // 831 obf: d._loz
            p4: (arg0: number) => void;

            // 831 obf: d._lpe
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 831 obf: d._lpb
            pFloat: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.aabb!.addPoint(var41.method_5970().field_7808);
            this.aabb!.addPoint(var41.method_5971().field_7808);
            this.aabb!.addPoint(var41.method_5972().field_7808);
        }
    }
    this.aabbUpdated = true;
    if (this.field_7452 !== undefined) {
        this.uploadState(true);
    }
    var31 = undefined;
    (var32 as { field_7757: number[]; count: number }[] | undefined) = undefined;
    this.field_7815 = true;
};

// 831 obf: d.ebd.m
method_6353 = (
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

// 831 obf: d.ebd.o
method_6354 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 831 obf: d.ebd.i
method_6355 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};
