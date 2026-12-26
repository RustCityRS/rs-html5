import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';

import type { Packet } from '../../../bytepacking/Packet';
import type { ModelRaw_ } from './ModelRaw';
import type { Material } from '../materials/Material';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { Model } from '../../runetek5/model/Model';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';
import { class_59 } from '../../../unidentified/class_59';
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
import { BillboardManager } from './billboards/BillboardManager';
import { ModelParticleSource } from './particles/ModelParticleSource';

// 855 obf: bootstrap.bcd
export type ModelRT7 = ModelRT7Impl;

// 855 obf: bootstrap.bcd.k
let method_4406: (this: ModelRT7) => void;
// 855 obf: bootstrap.bcd.d
let method_4407: (
    this: ModelRT7,
    arg0: {
        // 855 obf: bootstrap._fzd
        method_494: () => number;

        // 855 obf: bootstrap._jrg
        method_963: (arg0: number) => number;

        // 855 obf: bootstrap._jri
        method_964: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrm
        method_965: (arg0: number) => unknown;

        // 855 obf: bootstrap._jro
        method_966: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrp
        method_967: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrj
        method_968: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jpq
        method_744: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._jrk
        method_969: (arg0: number) => unknown;

        // 855 obf: bootstrap._jqs
        method_750: () => number;

        // 855 obf: bootstrap._jqt
        method_970: (arg0: number) => number;

        // 855 obf: bootstrap._jqw
        method_971: (arg0: number) => number;

        // 855 obf: bootstrap._jra
        method_972: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jrb
        method_973: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jot
        method_725: () => number;

        // 855 obf: bootstrap._joi
        method_724: () => number;

        // 855 obf: bootstrap._jpv
        method_741: (arg0: number) => number;

        // 855 obf: bootstrap._joq
        method_736: (arg0: number, arg1: unknown[]) => unknown;

        // 855 obf: bootstrap._bcd
        method_749: (arg0: number) => unknown;

        // 855 obf: bootstrap._jps
        method_734: (arg0: number) => unknown;

        // 855 obf: bootstrap._jsh
        method_742: (arg0: {
            method_756: () => boolean;
            method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 855 obf: bootstrap.bcd.n
let method_4408: (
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
// 855 obf: bootstrap.bcd.q
let method_4409: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 855 obf: bootstrap.bcd.h
let method_4410: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// Candidate method: _boa = getVboMemoryUsage
// Candidate method: _bqg = uploadState
// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy

// 855 obf: bootstrap.bcd.m
const field_4873 = 1;
// 855 obf: bootstrap.bcd.o
const field_4874 = 2;
// 855 obf: bootstrap.bcd.e
const field_4875 = 3;
// 855 obf: bootstrap.bcd.j
const field_4876 = new Float32Array(3);
// 855 obf: bootstrap.bcd.t
const field_4877 = new Float32Array(3);
// 855 obf: bootstrap.bcd.r
const field_4878 = new Float32Array(3);
// 855 obf: bootstrap.bcd.i
const field_4879 = new Float32Array(4);
// 855 obf: bootstrap.bcd.s
const field_4880 = new Float32Array(4);
// 855 obf: bootstrap.bcd.b
const field_4881 = mat4.create();
// 855 obf: bootstrap.bcd.g
const field_4882 = mat4.create();
// 855 obf: bootstrap.bcd.a
const field_4883 = new Array<unknown>(3);
// 855 obf: bootstrap.bcd
class ModelRT7Impl {
    // 855 obf: bootstrap.bcd._bi
    field_129: {
        method_513: () => unknown;
        method_983: () => unknown;
        setBlendState: (arg0: boolean) => void;
        method_555: () => void;
        method_556: () => void;
        method_984: () => void;
        method_431: () => void;
    };
    // 855 obf: bootstrap.bcd._udp
    field_1033: boolean;
    // 855 obf: bootstrap.bcd._udq
    field_1034: boolean;
    // 855 obf: bootstrap.bcd._udr
    field_1035: {
        // 855 obf: bootstrap._fzd
        method_494: () => number;

        // 855 obf: bootstrap._jrg
        method_963: (arg0: number) => number;

        // 855 obf: bootstrap._jri
        method_964: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrm
        method_965: (arg0: number) => unknown;

        // 855 obf: bootstrap._jro
        method_966: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrp
        method_967: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrj
        method_968: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jpq
        method_744: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._jrk
        method_969: (arg0: number) => unknown;

        // 855 obf: bootstrap._jqs
        method_750: () => number;

        // 855 obf: bootstrap._jqt
        method_970: (arg0: number) => number;

        // 855 obf: bootstrap._jqw
        method_971: (arg0: number) => number;

        // 855 obf: bootstrap._jra
        method_972: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jrb
        method_973: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jot
        method_725: () => number;

        // 855 obf: bootstrap._joi
        method_724: () => number;

        // 855 obf: bootstrap._jpv
        method_741: (arg0: number) => number;

        // 855 obf: bootstrap._joq
        method_736: (arg0: number, arg1: unknown[]) => unknown;

        // 855 obf: bootstrap._bcd
        method_749: (arg0: number) => unknown;

        // 855 obf: bootstrap._jps
        method_734: (arg0: number) => unknown;

        // 855 obf: bootstrap._jsh
        method_742: (arg0: {
            method_756: () => boolean;
            method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
        }) => unknown;
    } | null;
    // 855 obf: bootstrap.bcd._nsc
    field_1036: unknown;
    // 855 obf: bootstrap.bcd._bns
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 855 obf: bootstrap.bcd._uds
    field_1037: unknown;
    // 855 obf: bootstrap.bcd._udt
    field_1038: EffectList;
    // 855 obf: bootstrap.bcd._udv
    field_1039: unknown;
    // 855 obf: bootstrap.bcd._udx
    field_1040: EffectList;
    // 855 obf: bootstrap.bcd._udz
    field_1041: boolean;
    // 855 obf: bootstrap.bcd._gxt
    aabbUpdated: boolean;
    // 855 obf: bootstrap.bcd._gxv
    field_1000: {
        method_928: (arg0: unknown) => void;
        method_927: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_924: () => Float32Array;
        getHeight: () => number;
        method_929: () => unknown;
        serialize: () => unknown;
        method_201: (arg0: {
            // 855 obf: bootstrap._ghr
            method_179: (arg0: number) => void;

            // 855 obf: bootstrap._ghs
            method_178: (arg0: number) => void;

            // 855 obf: bootstrap._jdn
            method_188: (arg0: number) => void;

            // 855 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 855 obf: bootstrap._jdw
            method_641: (arg0: number) => void;
        }) => void;
    } | null;
    // 855 obf: bootstrap.bcd._fzo
    method_802: boolean;
    // 855 obf: bootstrap.bcd._fry
    field_893: { method_948: () => boolean } | undefined;
    // 855 obf: bootstrap.bcd._jns
    billboard: null;
    // 855 obf: bootstrap.bcd._bnk
    field_1042: null;
    // 855 obf: bootstrap.bcd._bno
    field_1043: boolean;
    // 855 obf: bootstrap.bcd._kfn
    field_128: boolean;
    // 855 obf: bootstrap.bcd._jnp
    particleEmitter: ModelParticleSource[] | undefined;
    // 855 obf: bootstrap.bcd._uea
    field_1044: number;
    // 855 obf: bootstrap.bcd._uec
    field_1045: number | undefined;
    // 855 obf: bootstrap.bcd._ued
    geometryBatches: GeometryBatch[] | undefined;
    // 855 obf: bootstrap.bcd._uee
    field_1046: number | undefined;
    // 855 obf: bootstrap.bcd._ueg
    field_1047: number | undefined;
    // 855 obf: bootstrap.bcd._ueh
    field_1048: number;
    // 855 obf: bootstrap.bcd._uei
    billboardBatches: BillboardBatch[] | undefined;
    // 855 obf: bootstrap.bhq._etz
    method_86!: typeof RenderResource.prototype.method_86;
    // 855 obf: bootstrap.bhq._fuk
    method_89!: typeof RenderResource.prototype.method_89;
    // 855 obf: bootstrap.bhq._kfo
    method_90!: typeof RenderResource.prototype.method_90;
    // 855 obf: bootstrap.bhq._kfp
    method_91!: typeof RenderResource.prototype.method_91;
    // 855 obf: bootstrap.bhq._kfr
    method_92!: typeof RenderResource.prototype.method_92;
    // 855 obf: bootstrap.bhq._eib
    method_88!: typeof RenderResource.prototype.method_88;
    // 855 obf: bootstrap.bhq._kfk
    field_125: number | undefined;
    // 855 obf: bootstrap.bhq._kfl
    field_126!: number;
    // 855 obf: bootstrap.bhq._ftj
    field_127!: number;

    // 855 obf: bootstrap.bcd.<init>
    constructor(
        arg0?: {
            // 855 obf: bootstrap._fzd
            method_494: () => number;

            // 855 obf: bootstrap._jrg
            method_963: (arg0: number) => number;

            // 855 obf: bootstrap._jri
            method_964: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrm
            method_965: (arg0: number) => unknown;

            // 855 obf: bootstrap._jro
            method_966: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrp
            method_967: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrj
            method_968: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jpq
            method_744: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._jrk
            method_969: (arg0: number) => unknown;

            // 855 obf: bootstrap._jqs
            method_750: () => number;

            // 855 obf: bootstrap._jqt
            method_970: (arg0: number) => number;

            // 855 obf: bootstrap._jqw
            method_971: (arg0: number) => number;

            // 855 obf: bootstrap._jra
            method_972: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jrb
            method_973: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jot
            method_725: () => number;

            // 855 obf: bootstrap._joi
            method_724: () => number;

            // 855 obf: bootstrap._jpv
            method_741: (arg0: number) => number;

            // 855 obf: bootstrap._joq
            method_736: (arg0: number, arg1: unknown[]) => unknown;

            // 855 obf: bootstrap._bcd
            method_749: (arg0: number) => unknown;

            // 855 obf: bootstrap._jps
            method_734: (arg0: number) => unknown;

            // 855 obf: bootstrap._jsh
            method_742: (arg0: {
                method_756: () => boolean;
                method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 855 obf: bootstrap._fzd
            method_494: () => number;

            // 855 obf: bootstrap._jrg
            method_963: (arg0: number) => number;

            // 855 obf: bootstrap._jri
            method_964: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrm
            method_965: (arg0: number) => unknown;

            // 855 obf: bootstrap._jro
            method_966: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrp
            method_967: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrj
            method_968: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jpq
            method_744: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._jrk
            method_969: (arg0: number) => unknown;

            // 855 obf: bootstrap._jqs
            method_750: () => number;

            // 855 obf: bootstrap._jqt
            method_970: (arg0: number) => number;

            // 855 obf: bootstrap._jqw
            method_971: (arg0: number) => number;

            // 855 obf: bootstrap._jra
            method_972: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jrb
            method_973: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jot
            method_725: () => number;

            // 855 obf: bootstrap._joi
            method_724: () => number;

            // 855 obf: bootstrap._jpv
            method_741: (arg0: number) => number;

            // 855 obf: bootstrap._joq
            method_736: (arg0: number, arg1: unknown[]) => unknown;

            // 855 obf: bootstrap._bcd
            method_749: (arg0: number) => unknown;

            // 855 obf: bootstrap._jps
            method_734: (arg0: number) => unknown;

            // 855 obf: bootstrap._jsh
            method_742: (arg0: {
                method_756: () => boolean;
                method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
            }) => unknown;
        },
        arg2?: typeof RT7Core,
        arg3?: unknown,
        arg4?: {
            // 855 obf: bootstrap._uer
            method_974: () => unknown;

            // 855 obf: bootstrap._uep
            method_975: () => { serialize: () => unknown };

            // 855 obf: bootstrap._fve
            method_976: () => unknown;

            // 855 obf: bootstrap._uey
            method_977: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 855 obf: bootstrap._uez
            method_978: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 855 obf: bootstrap._ueu
            method_979: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_976: () => unknown;
            method_975: () => unknown;
            method_979: () => ModelParticleSource[] | undefined;
            method_977: () => unknown[];
            method_981: () => number | undefined;
            method_978: () => unknown[];
        }[],
        arg6?: {
            // 855 obf: bootstrap._bns
            textureAtlasesInfo: unknown;
            // 855 obf: bootstrap._ufr
            modelBounds: unknown;
            // 855 obf: bootstrap._ued
            geometryBatches: unknown[];
            // 855 obf: bootstrap._uei
            billboardBatches: unknown[];
            // 855 obf: bootstrap._jnp
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ) {
        this.field_129 = arg2 as {
            method_513: () => unknown;
            method_983: () => unknown;
            setBlendState: (arg0: boolean) => void;
            method_555: () => void;
            method_556: () => void;
            method_984: () => void;
            method_431: () => void;
        };
        this.field_1033 = true;
        this.field_1034 = false;
        this.field_1035 = null;
        this.field_1036 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_1037 = undefined;
        this.field_1038 = new EffectList();
        this.field_1039 = undefined;
        this.field_1040 = new EffectList();
        this.field_1041 = false;
        this.aabbUpdated = false;
        this.field_1000 = null;
        this.method_802 = false;
        this.field_893 = undefined;
        this.billboard = null;
        this.field_1042 = null;
        this.field_1043 = false;
        this.field_128 = false;
        this.particleEmitter = undefined;
        this.field_1044 = 0;
        this.field_1045 = undefined;
        this.geometryBatches = undefined;
        this.field_1046 = 0;
        this.field_1047 = 0;
        this.field_1048 = 0;
        this.billboardBatches = undefined;
        this.method_1(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 855 obf: bootstrap.bcd._bg
    method_1(
        arg0?: {
            // 855 obf: bootstrap._fzd
            method_494: () => number;

            // 855 obf: bootstrap._jrg
            method_963: (arg0: number) => number;

            // 855 obf: bootstrap._jri
            method_964: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrm
            method_965: (arg0: number) => unknown;

            // 855 obf: bootstrap._jro
            method_966: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrp
            method_967: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrj
            method_968: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jpq
            method_744: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._jrk
            method_969: (arg0: number) => unknown;

            // 855 obf: bootstrap._jqs
            method_750: () => number;

            // 855 obf: bootstrap._jqt
            method_970: (arg0: number) => number;

            // 855 obf: bootstrap._jqw
            method_971: (arg0: number) => number;

            // 855 obf: bootstrap._jra
            method_972: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jrb
            method_973: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jot
            method_725: () => number;

            // 855 obf: bootstrap._joi
            method_724: () => number;

            // 855 obf: bootstrap._jpv
            method_741: (arg0: number) => number;

            // 855 obf: bootstrap._joq
            method_736: (arg0: number, arg1: unknown[]) => unknown;

            // 855 obf: bootstrap._bcd
            method_749: (arg0: number) => unknown;

            // 855 obf: bootstrap._jps
            method_734: (arg0: number) => unknown;

            // 855 obf: bootstrap._jsh
            method_742: (arg0: {
                method_756: () => boolean;
                method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 855 obf: bootstrap._fzd
            method_494: () => number;

            // 855 obf: bootstrap._jrg
            method_963: (arg0: number) => number;

            // 855 obf: bootstrap._jri
            method_964: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrm
            method_965: (arg0: number) => unknown;

            // 855 obf: bootstrap._jro
            method_966: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrp
            method_967: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrj
            method_968: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jpq
            method_744: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._jrk
            method_969: (arg0: number) => unknown;

            // 855 obf: bootstrap._jqs
            method_750: () => number;

            // 855 obf: bootstrap._jqt
            method_970: (arg0: number) => number;

            // 855 obf: bootstrap._jqw
            method_971: (arg0: number) => number;

            // 855 obf: bootstrap._jra
            method_972: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jrb
            method_973: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jot
            method_725: () => number;

            // 855 obf: bootstrap._joi
            method_724: () => number;

            // 855 obf: bootstrap._jpv
            method_741: (arg0: number) => number;

            // 855 obf: bootstrap._joq
            method_736: (arg0: number, arg1: unknown[]) => unknown;

            // 855 obf: bootstrap._bcd
            method_749: (arg0: number) => unknown;

            // 855 obf: bootstrap._jps
            method_734: (arg0: number) => unknown;

            // 855 obf: bootstrap._jsh
            method_742: (arg0: {
                method_756: () => boolean;
                method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 855 obf: bootstrap._uer
            method_974: () => unknown;

            // 855 obf: bootstrap._uep
            method_975: () => { serialize: () => unknown };

            // 855 obf: bootstrap._fve
            method_976: () => unknown;

            // 855 obf: bootstrap._uey
            method_977: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 855 obf: bootstrap._uez
            method_978: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 855 obf: bootstrap._ueu
            method_979: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_976: () => unknown;
            method_975: () => unknown;
            method_979: () => ModelParticleSource[] | undefined;
            method_977: () => unknown[];
            method_981: () => number | undefined;
            method_978: () => unknown[];
        }[],
        arg6?: {
            // 855 obf: bootstrap._bns
            textureAtlasesInfo: unknown;
            // 855 obf: bootstrap._ufr
            modelBounds: unknown;
            // 855 obf: bootstrap._ued
            geometryBatches: unknown[];
            // 855 obf: bootstrap._uei
            billboardBatches: unknown[];
            // 855 obf: bootstrap._jnp
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void;
    method_1(
        this: ModelRT7,
        arg0?: {
            // 855 obf: bootstrap._fzd
            method_494: () => number;

            // 855 obf: bootstrap._jrg
            method_963: (arg0: number) => number;

            // 855 obf: bootstrap._jri
            method_964: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrm
            method_965: (arg0: number) => unknown;

            // 855 obf: bootstrap._jro
            method_966: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrp
            method_967: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrj
            method_968: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jpq
            method_744: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._jrk
            method_969: (arg0: number) => unknown;

            // 855 obf: bootstrap._jqs
            method_750: () => number;

            // 855 obf: bootstrap._jqt
            method_970: (arg0: number) => number;

            // 855 obf: bootstrap._jqw
            method_971: (arg0: number) => number;

            // 855 obf: bootstrap._jra
            method_972: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jrb
            method_973: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jot
            method_725: () => number;

            // 855 obf: bootstrap._joi
            method_724: () => number;

            // 855 obf: bootstrap._jpv
            method_741: (arg0: number) => number;

            // 855 obf: bootstrap._joq
            method_736: (arg0: number, arg1: unknown[]) => unknown;

            // 855 obf: bootstrap._bcd
            method_749: (arg0: number) => unknown;

            // 855 obf: bootstrap._jps
            method_734: (arg0: number) => unknown;

            // 855 obf: bootstrap._jsh
            method_742: (arg0: {
                method_756: () => boolean;
                method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 855 obf: bootstrap._fzd
            method_494: () => number;

            // 855 obf: bootstrap._jrg
            method_963: (arg0: number) => number;

            // 855 obf: bootstrap._jri
            method_964: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrm
            method_965: (arg0: number) => unknown;

            // 855 obf: bootstrap._jro
            method_966: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrp
            method_967: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrj
            method_968: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jpq
            method_744: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._jrk
            method_969: (arg0: number) => unknown;

            // 855 obf: bootstrap._jqs
            method_750: () => number;

            // 855 obf: bootstrap._jqt
            method_970: (arg0: number) => number;

            // 855 obf: bootstrap._jqw
            method_971: (arg0: number) => number;

            // 855 obf: bootstrap._jra
            method_972: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jrb
            method_973: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jot
            method_725: () => number;

            // 855 obf: bootstrap._joi
            method_724: () => number;

            // 855 obf: bootstrap._jpv
            method_741: (arg0: number) => number;

            // 855 obf: bootstrap._joq
            method_736: (arg0: number, arg1: unknown[]) => unknown;

            // 855 obf: bootstrap._bcd
            method_749: (arg0: number) => unknown;

            // 855 obf: bootstrap._jps
            method_734: (arg0: number) => unknown;

            // 855 obf: bootstrap._jsh
            method_742: (arg0: {
                method_756: () => boolean;
                method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 855 obf: bootstrap._uer
            method_974: () => unknown;

            // 855 obf: bootstrap._uep
            method_975: () => { serialize: () => unknown };

            // 855 obf: bootstrap._fve
            method_976: () => unknown;

            // 855 obf: bootstrap._uey
            method_977: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 855 obf: bootstrap._uez
            method_978: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 855 obf: bootstrap._ueu
            method_979: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_976: () => unknown;
            method_975: () => unknown;
            method_979: () => ModelParticleSource[] | undefined;
            method_977: () => unknown[];
            method_981: () => number | undefined;
            method_978: () => unknown[];
        }[],
        arg6?: {
            // 855 obf: bootstrap._bns
            textureAtlasesInfo: unknown;
            // 855 obf: bootstrap._ufr
            modelBounds: unknown;
            // 855 obf: bootstrap._ued
            geometryBatches: unknown[];
            // 855 obf: bootstrap._uei
            billboardBatches: unknown[];
            // 855 obf: bootstrap._jnp
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_4407.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_4407.call(this, arg1);
            }

            method_4406.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_4407.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_4407.call(this, arg1, arg3);
            }

            method_4406.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.field_1000 = (AABB as ((arg0: { serializedModel: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                serializedModel: arg6.modelBounds
            }) as {
                method_928: (arg0: unknown) => void;
                method_927: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_924: () => Float32Array;
                getHeight: () => number;
                method_929: () => unknown;
                serialize: () => unknown;
                method_201: (arg0: {
                    // 855 obf: bootstrap._ghr
                    method_179: (arg0: number) => void;

                    // 855 obf: bootstrap._ghs
                    method_178: (arg0: number) => void;

                    // 855 obf: bootstrap._jdn
                    method_188: (arg0: number) => void;

                    // 855 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jdw
                    method_641: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_1044 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1044);
            for (let var1 = 0; var1 < this.field_1044; var1++) {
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
            this.field_1048 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1048);
            for (let var2 = 0; var2 < this.field_1048; var2++) {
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
                            // 855 obf: bootstrap._nyn
                            emitterId?: number;
                            // 855 obf: bootstrap._bpd
                            vertexA?: unknown;
                            // 855 obf: bootstrap._bpg
                            vertexB?: unknown;
                            // 855 obf: bootstrap._bph
                            vertexC?: unknown;
                            // 855 obf: bootstrap._fzb
                            batchGroupId?: number;
                            // 855 obf: bootstrap._nsg
                            field_870?: Packet;
                        }
                    );
                }
            }
            method_4406.call(this);
        } else if (arg7 !== undefined) {
            this.field_1044 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_1044);
            for (let var4 = 0; var4 < this.field_1044; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_1048 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_1048);
            for (let var5 = 0; var5 < this.field_1048; var5++) {
                this.billboardBatches[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
            }
            const var6 = arg7.method_142();
            if (var6 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    this.particleEmitter[var7] = new ModelParticleSource({ field_870: arg7 });
                }
            }
            const var8 = arg7.g1() === 1;
            if (var8) {
                this.textureAtlasesInfo = TextureAtlasesInfo({
                    field_870: arg7,
                    field_871: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_1044; var9++) {
                        (this.geometryBatches[var9].method_809 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_1048; var10++) {
                        (this.billboardBatches[var10].method_809 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.method_777();
                }
            }
            this.field_1000 = AABB({
                field_870: arg7
            }) as {
                method_928: (arg0: unknown) => void;
                method_927: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_924: () => Float32Array;
                getHeight: () => number;
                method_929: () => unknown;
                serialize: () => unknown;
                method_201: (arg0: {
                    // 855 obf: bootstrap._ghr
                    method_179: (arg0: number) => void;

                    // 855 obf: bootstrap._ghs
                    method_178: (arg0: number) => void;

                    // 855 obf: bootstrap._jdn
                    method_188: (arg0: number) => void;

                    // 855 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jdw
                    method_641: (arg0: number) => void;
                }) => void;
            } | null;
            method_4406.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_974()) {
                throw new Error('1563 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_975().serialize()
            );
            this.field_1000 = AABB(arg4.method_976() as Float32Array<ArrayBufferLike>) as {
                method_928: (arg0: unknown) => void;
                method_927: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_924: () => Float32Array;
                getHeight: () => number;
                method_929: () => unknown;
                serialize: () => unknown;
                method_201: (arg0: {
                    // 855 obf: bootstrap._ghr
                    method_179: (arg0: number) => void;

                    // 855 obf: bootstrap._ghs
                    method_178: (arg0: number) => void;

                    // 855 obf: bootstrap._jdn
                    method_188: (arg0: number) => void;

                    // 855 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jdw
                    method_641: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_977();
            this.field_1044 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1044);
            for (let var12 = 0; var12 < this.field_1044; var12++) {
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
            const var13 = arg4.method_978();
            this.field_1048 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1048);
            for (let var14 = 0; var14 < this.field_1048; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_979();
            if (var15 !== undefined) {
                this.particleEmitter = method_4410(var15);
            }
            method_4406.call(this);
        } else if (arg5 !== undefined) {
            this.geometryBatches = new Array<GeometryBatch>(0);
            this.billboardBatches = new Array<BillboardBatch>(0);
            this.field_1000 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                method_928: (arg0: unknown) => void;
                method_927: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_924: () => Float32Array;
                getHeight: () => number;
                method_929: () => unknown;
                serialize: () => unknown;
                method_201: (arg0: {
                    // 855 obf: bootstrap._ghr
                    method_179: (arg0: number) => void;

                    // 855 obf: bootstrap._ghs
                    method_178: (arg0: number) => void;

                    // 855 obf: bootstrap._jdn
                    method_188: (arg0: number) => void;

                    // 855 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jdw
                    method_641: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 855 obf: bootstrap._fve
                    method_976: () => unknown;

                    // 855 obf: bootstrap._uep
                    method_975: () => unknown;

                    // 855 obf: bootstrap._ueu
                    method_979: () => ModelParticleSource[] | undefined;

                    // 855 obf: bootstrap._uey
                    method_977: () => unknown[];

                    // 855 obf: bootstrap._uen
                    method_981: () => number | undefined;

                    // 855 obf: bootstrap._uez
                    method_978: () => unknown[];
                } = arg5[var17];
                this.field_1000!.method_928(var18.method_976());
                (this.textureAtlasesInfo.method_775 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_775)(
                    var18.method_975()
                );
                const var19 = var18.method_979();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_977();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_804 as ((arg0: typeof var22) => boolean) & typeof var25.method_804)(var22)) {
                            continue;
                        }
                        (var25.method_801 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_801)(
                            var22,
                            var18.method_981()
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_981())
                        );
                        this.field_1044++;
                    }
                }
                const var26 = var18.method_978();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_804 as ((arg0: typeof var28) => boolean) & typeof var31.method_804)(var28)) {
                            continue;
                        }
                        (var31.method_801 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_801)(
                            var28,
                            var18.method_981()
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
                            )(undefined, var28, undefined, var18.method_981())
                        );
                        this.field_1048++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32].method_805();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33].method_805();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 855 obf: bootstrap._fve
                        method_976: () => unknown;

                        // 855 obf: bootstrap._uep
                        method_975: () => unknown;

                        // 855 obf: bootstrap._ueu
                        method_979: () => ModelParticleSource[] | undefined;

                        // 855 obf: bootstrap._uey
                        method_977: () => unknown[];

                        // 855 obf: bootstrap._uen
                        method_981: () => number | undefined;

                        // 855 obf: bootstrap._uez
                        method_978: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_979();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_981();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.method_194();
            method_4406.call(this);
        } else {
            throw new Error('1564 ');
        }
    }

    // 855 obf: bootstrap.bcd._uel
    method_982(arg0: typeof RT7Core): void;
    method_982(this: ModelRT7, arg0: typeof RT7Core): void {
        this.field_129 = arg0;
    }

    // 855 obf: bootstrap.bcd._uen
    method_981(): unknown {
        return this.field_1036;
    }

    // 855 obf: bootstrap.bcd._uep
    method_975(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 855 obf: bootstrap.bcd._fve
    method_976(): unknown {
        return this.field_1000;
    }

    // 855 obf: bootstrap.bcd._uer
    method_974(): boolean {
        return this.field_1043;
    }

    // 855 obf: bootstrap.bcd._ues
    method_985(): boolean {
        return this.field_128;
    }

    // 855 obf: bootstrap.bcd._ueu
    method_979(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 855 obf: bootstrap.bcd._uew
    method_986(): number {
        return this.field_1044 + this.field_1048;
    }

    // 855 obf: bootstrap.bcd._uey
    method_977(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 855 obf: bootstrap.bcd._uez
    method_978(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 855 obf: bootstrap.bcd._ufa
    method_987(): boolean {
        return this.field_1044 + this.field_1048 === 0 && this.particleEmitter === undefined;
    }

    // 855 obf: bootstrap.bcd._ufc
    method_988(): void;
    method_988(this: ModelRT7): void {
        this.field_1033 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_1035);
    }

    // 855 obf: bootstrap.bcd._ufe
    method_989(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 855 obf: bootstrap._fzd
            method_494: () => number;

            // 855 obf: bootstrap._jrg
            method_963: (arg0: number) => number;

            // 855 obf: bootstrap._jri
            method_964: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrm
            method_965: (arg0: number) => unknown;

            // 855 obf: bootstrap._jro
            method_966: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrp
            method_967: (arg0: number) => unknown;

            // 855 obf: bootstrap._jrj
            method_968: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jpq
            method_744: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._jrk
            method_969: (arg0: number) => unknown;

            // 855 obf: bootstrap._jqs
            method_750: () => number;

            // 855 obf: bootstrap._jqt
            method_970: (arg0: number) => number;

            // 855 obf: bootstrap._jqw
            method_971: (arg0: number) => number;

            // 855 obf: bootstrap._jra
            method_972: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jrb
            method_973: (arg0: number, arg1: number) => unknown;

            // 855 obf: bootstrap._jot
            method_725: () => number;

            // 855 obf: bootstrap._joi
            method_724: () => number;

            // 855 obf: bootstrap._jpv
            method_741: (arg0: number) => number;

            // 855 obf: bootstrap._joq
            method_736: (arg0: number, arg1: unknown[]) => unknown;

            // 855 obf: bootstrap._bcd
            method_749: (arg0: number) => unknown;

            // 855 obf: bootstrap._jps
            method_734: (arg0: number) => unknown;

            // 855 obf: bootstrap._jsh
            method_742: (arg0: {
                method_756: () => boolean;
                method_757: (arg0: number) => { method_359: unknown; method_363: unknown };
            }) => unknown;
        }
    ): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg2; var3++) {
            const var4 = arg0![var3];
            const var5 = var4.method_52();
            if (var5 !== AlphaMode.field_47) {
                arg1![var1++] = var4;
            } else {
                arg1![arg2 - 1 - var2++] = var4;
                if (arg3 !== undefined) {
                    (var4.method_955 as ((arg0: typeof arg3) => void) & typeof var4.method_955)(arg3);
                }
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.bcd.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1043) {
            throw new Error('1566 ');
        }
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_1048; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.field_1000!.transform(arg0);
    }

    // 855 obf: bootstrap.bcd.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1043) {
            throw new Error('1567 ');
        }
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            this.geometryBatches![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_1048; var2++) {
            this.billboardBatches![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.field_1000!.translate(arg0);
    }

    // 855 obf: bootstrap.bcd.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_1043) {
            throw new Error('1568 ');
        }
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1048; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.method_319(arg0, field_4881);
        this.field_1000!.transform(field_4881);
    }

    // 855 obf: bootstrap.bcd._gaa
    zoneAngle(arg0: number, arg1: unknown): void {
        if (this.field_1043) {
            throw new Error('1569 ');
        }
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            this.geometryBatches![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1048; var2++) {
            this.billboardBatches![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4.method_316(field_4881);
        mat4.method_345(field_4881, (Math.PI * 2 * arg0) / 4);
        this.field_1000!.transform(field_4881);
    }

    // 855 obf: bootstrap.bcd._gac
    method_808(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_1043) {
            throw new Error('1570 ');
        }
        const var1 = this.field_1000!.method_924()[1];
        const var2 = this.field_1000!.getHeight();
        for (let var3 = 0; var3 < this.field_1044; var3++) {
            (
                this.geometryBatches![var3].method_808 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4408
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4408);
        }
        for (let var4 = 0; var4 < this.field_1048; var4++) {
            (
                this.billboardBatches![var4].method_808 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4408
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4408);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_919().field_999;
                var6[1] = method_4408(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_920().field_999;
                var7[1] = method_4408(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_921().field_999;
                var8[1] = method_4408(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 855 obf: bootstrap.bcd._uff
    method_990(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
                var1 = mat4.method_316();
                mat4.method_344(var1, var11);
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
                    var1 = mat4.method_316();
                }
                mat4.method_346(var1, var13);
            }
        }
        let var15 = var3 + var6;
        if (var4 + var5 > var15) {
            var15 = var4 + var5;
        }
        if (var15 !== 0) {
            field_4876[0] = field_4876[2] = 0;
            field_4876[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4.method_316();
            }
            mat4.translate(var1, field_4876);
        }
        return var1;
    }

    // 855 obf: bootstrap.bcd._ufi
    method_991(): boolean {
        if (this.field_1048 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            if (this.geometryBatches![var1].method_52() === AlphaMode.field_47) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.bcd._ufk
    method_992(): boolean {
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            if (this.geometryBatches![var1].method_52() !== AlphaMode.field_47) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.bcd._bqg
    method_105(arg0?: boolean): undefined {
        if (this.field_1043 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            (
                this.geometryBatches![var1].method_105 as ((arg0: {
                    method_513: () => unknown;
                    method_983: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_555: () => void;
                    method_556: () => void;
                    method_984: () => void;
                    method_431: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_105
            )(this.field_129);
        }
        for (let var2 = 0; var2 < this.field_1048; var2++) {
            (
                this.billboardBatches![var2].method_105 as ((arg0: {
                    method_513: () => unknown;
                    method_983: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_555: () => void;
                    method_556: () => void;
                    method_984: () => void;
                    method_431: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_105
            )(this.field_129);
        }
        this.field_1043 = true;
    }

    // 855 obf: bootstrap.bcd._ufl
    method_993(): boolean | undefined {
        if (!this.field_1033) {
            this.method_988();
        }
        if (!this.field_1033) {
            return false;
        }
    }

    // 855 obf: bootstrap.bcd._ufm
    method_994(arg0: unknown): void {
        this.field_893 = arg0 as { method_948: () => boolean } | undefined;
        if (this.field_893 === null || !this.method_802) {
            this.field_893 = undefined;
        }
    }

    // 855 obf: bootstrap.bcd._ufn
    method_995(
        arg0: {
            // 855 obf: bootstrap._jkd
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_1041 = false;
        const var1 = EffectManager.method_753();
        if (var1!.method_618(EffectId.field_743)) {
            const var2 = var1!.method_557(EffectId.field_743);
            if ((var2 as { method_573: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_573(arg1, this.field_1000!.method_929(), arg0.viewMatrix)) {
                this.field_1041 = true;
            }
        }
    }

    // 855 obf: bootstrap.bcd._ufo
    method_996(arg0?: number, arg1?: number[]): boolean {
        this.field_1046 = 0;
        this.field_1047 = this.field_1044;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_893 !== undefined && this.field_893.method_948())) {
                if (arg0 !== AlphaMode.field_47) {
                    return false;
                }
            } else if (arg0 === AlphaMode.field_47) {
                this.field_1046 = this.field_1045;
            } else {
                this.field_1047 = this.field_1045;
            }
        }
        return true;
    }

    // 855 obf: bootstrap.bcd._bre
    method_997(arg0: boolean): void {
        const var1 = EffectManager.method_753();
        this.field_1037 = ShaderType.field_695;
        this.field_1038.enable(EffectType.field_642);
        if (this.field_129.method_513()) {
            this.field_1038.enable(EffectType.field_643);
        }
        if (this.field_893 !== undefined) {
            this.field_1038.enable(EffectType.field_636);
        }
        const var2 = var1!.method_557(EffectId.field_742);
        if (var2.method_525() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_1038.enable(EffectType.field_626);
            if (this.textureAtlasesInfo.method_774()) {
                this.field_1038.enable(EffectType.field_627);
            }
        }
        if (arg0) {
            this.field_1039 = ShaderType.field_699;
            this.field_1040 = new EffectList([EffectType.field_626]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_774()) {
                this.field_1040.enable(EffectType.field_627);
            }
            if (this.field_1041) {
                this.field_1040.enable(EffectType.field_632);
            }
            if (this.field_893 !== undefined) {
                this.field_1040.enable(EffectType.field_637);
            }
        }
    }

    // 855 obf: bootstrap.bcd._brf
    method_998(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_1001(arg0, arg1, arg2);
        this.field_1038.enable(EffectType.field_628);
        this.field_1040.enable(EffectType.field_628);
    }

    // 855 obf: bootstrap.bcd._brg
    method_999(arg0: boolean): void {
        const var1 = EffectManager.method_753();
        this.field_1037 = ShaderType.field_695;
        this.field_1038.enable(EffectType.field_641);
        this.field_1038.enable(EffectType.field_642);
        if (this.field_129.method_513()) {
            this.field_1038.enable(EffectType.field_643);
        }
        if (this.field_893 !== undefined) {
            this.field_1038.enable(EffectType.field_636);
        }
        const var2 = var1!.method_557(EffectId.field_742);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1038.enable(EffectType.field_626);
            if (this.textureAtlasesInfo.method_774()) {
                this.field_1038.enable(EffectType.field_627);
            }
        }
        if (arg0) {
            this.field_1039 = ShaderType.field_699;
            this.field_1040 = new EffectList([EffectType.field_626]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_774()) {
                this.field_1040.enable(EffectType.field_627);
            }
            if (this.field_1041) {
                this.field_1040.enable(EffectType.field_632);
            }
            if (this.field_893 !== undefined) {
                this.field_1040.enable(EffectType.field_637);
            }
        }
    }

    // 855 obf: bootstrap.bcd._brh
    method_1000(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_753();
        this.field_1037 = ShaderType.field_695;
        this.field_1038.enable(EffectType.field_641);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1038.enable(EffectType.field_626);
            if (this.textureAtlasesInfo.method_774()) {
                this.field_1038.enable(EffectType.field_627);
            }
        }
        if (!arg1) {
            if (this.field_893 !== undefined) {
                this.field_1038.enable(EffectType.field_636);
            }
            if (arg2 && var1!.method_618(EffectId.field_634)) {
                this.field_1038.enable(EffectType.field_634);
            }
        }
        if (arg0) {
            this.field_1039 = ShaderType.field_699;
            this.field_1040 = new EffectList([EffectType.field_626]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_774()) {
                this.field_1040.enable(EffectType.field_627);
            }
            if (this.field_893 !== undefined) {
                this.field_1040.enable(EffectType.field_637);
            }
        }
        this.field_1038.enable(EffectType.field_649);
        this.field_1040.enable(EffectType.field_649);
    }

    // 855 obf: bootstrap.bcd._brj
    method_1001(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_753();
        this.field_1037 = ShaderType.field_695;
        this.field_1038.enable(EffectType.field_641);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1038.enable(EffectType.field_626);
            if (this.textureAtlasesInfo.method_774()) {
                this.field_1038.enable(EffectType.field_627);
            }
        }
        if (arg1) {
            this.field_1038.enable(EffectType.field_621);
        } else {
            this.field_1038.enable(EffectType.field_622);
        }
        if (this.field_1041) {
            this.field_1038.enable(EffectType.field_632);
        }
        if (!arg1) {
            const var2 = var1!.method_557(EffectId.field_741);
            if (var2.isEnabled() && (var2 as { method_599: () => number }).method_599() > 0) {
                this.field_1038.enable(EffectType.field_624);
            }
            if (var1!.method_618(EffectId.field_742)) {
                this.field_1038.enable(EffectType.field_103);
                if (this.field_129.method_513()) {
                    this.field_1038.enable(EffectType.field_643);
                }
                const var3 = var1!.method_557(EffectId.field_742);
                ShadowQuality.method_511(this.field_1038, var3.method_525());
            }
            if (this.field_893 !== undefined) {
                this.field_1038.enable(EffectType.field_636);
            }
            if (arg2 && var1!.method_618(EffectId.field_634)) {
                this.field_1038.enable(EffectType.field_634);
            }
        }
        if (ReflectionManager.method_910()) {
            this.field_1038.enable(EffectType.field_638);
        }
        if (var1!.method_618(EffectId.field_650)) {
            this.field_1038.enable(EffectType.field_650);
        }
        if (arg0) {
            this.field_1039 = ShaderType.field_699;
            this.field_1040 = new EffectList([EffectType.field_626]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_774()) {
                this.field_1040.enable(EffectType.field_627);
            }
            if (this.field_1041) {
                this.field_1040.enable(EffectType.field_632);
            }
            if (this.field_893 !== undefined) {
                this.field_1040.enable(EffectType.field_637);
            }
        }
    }

    // 855 obf: bootstrap.bcd._bro
    method_485(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._jkd
            viewMatrix: unknown;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6?: number,
        arg7?: number[],
        arg8?: unknown,
        arg9?: unknown
    ): number | boolean | undefined {
        this.method_993();
        if (ReflectionManager.method_911()) {
            return;
        }
        this.method_994(arg4);
        this.method_995(arg1, arg2);
        if (!this.method_996(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_747);
        const var3 = var1!.method_379(EffectId.field_742);
        const var4 = var1!.method_379(EffectId.field_628);
        const var5 = var1!.method_379(EffectId.field_724);
        const var6 = var1!.method_379(EffectId.field_649);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_1048 > 0 && (arg6 === undefined || arg6 === AlphaMode.field_47);
        this.field_1038.method_380();
        this.field_1040.method_380();
        if (var2) {
            return;
        } else if (var3) {
            this.method_997(var7);
        } else if (var4) {
            this.method_998(var7, arg5, arg8);
        } else if (var5) {
            this.method_999(var7);
        } else if (var6) {
            this.method_1000(var7, arg5, arg8);
        } else {
            this.method_1001(var7, arg5, arg8);
            if (this.field_129.method_983()) {
                this.field_1038.enable(EffectType.field_628);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_1046; var9! < this.field_1047!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_485 as ((
                        arg0_2: {
                            method_513: () => unknown;
                            method_983: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_555: () => void;
                            method_556: () => void;
                            method_984: () => void;
                            method_431: () => void;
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
                        arg10: { method_948: () => boolean } | undefined,
                        arg11: typeof arg9
                    ) => number) &
                        typeof GeometryBatch.prototype.method_485
                )(
                    this.field_129,
                    var1,
                    this.field_1037,
                    this.field_1038,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_893,
                    arg9
                );
        }
        if (var7) {
            this.field_129.setBlendState(true);
            this.field_129.method_555();
            for (let var10: number | undefined = 0; var10 < this.field_1048; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_485 as ((
                            arg0: {
                                method_513: () => unknown;
                                method_983: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                method_555: () => void;
                                method_556: () => void;
                                method_984: () => void;
                                method_431: () => void;
                            },
                            arg1_2: typeof var1,
                            arg2_2: unknown,
                            arg3: EffectList,
                            arg4: typeof arg1,
                            arg5: typeof arg2,
                            arg6: TextureAtlasesInfo | undefined,
                            arg7_2: typeof arg7,
                            arg8: { method_948: () => boolean } | undefined,
                            arg9_2: typeof arg9
                        ) => boolean) &
                            typeof BillboardBatch.prototype.method_485
                    )(
                        this.field_129,
                        var1,
                        this.field_1039,
                        this.field_1040,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_893,
                        arg9
                    );
            }
            this.field_129.method_556();
        }
        this.field_129.method_984();
        this.field_129.method_431();
        return var8;
    }

    // 855 obf: bootstrap.bcd._it
    method_561(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._jkd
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
        this.method_993();
        if (ReflectionManager.method_911()) {
            return;
        }
        this.method_994(arg5);
        this.method_995(arg2, arg3);
        if (!this.method_996(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_747);
        const var3 = var1!.method_379(EffectId.field_742);
        const var4 = var1!.method_379(EffectId.field_628);
        const var5 = var1!.method_379(EffectId.field_724);
        const var6 = var1!.method_379(EffectId.field_649);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_1048 > 0 && (arg7 === undefined || arg7 === AlphaMode.field_47);
        this.field_1038.method_380();
        this.field_1040.method_380();
        if (var2) {
            return;
        } else if (var3) {
            this.method_997(var7);
        } else if (var4) {
            this.method_998(var7, arg6, arg9);
        } else if (var5) {
            this.method_999(var7);
        } else if (var6) {
            this.method_1000(var7, arg6, arg9);
        } else {
            this.method_1001(var7, arg6, arg9);
            if (this.field_129.method_983()) {
                this.field_1038.enable(EffectType.field_628);
            }
        }

        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_1002(arg0, var7, arg0.drawRenderPassType, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_649 && arg0.isDrawGathering(RenderPassType.field_649)) {
            this.field_1038.method_380();
            this.field_1040.method_380();
            this.method_1000(var7, arg6, arg9);
            this.method_1002(arg0, var7, RenderPassType.field_649, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_724 && arg0.isDrawGathering(RenderPassType.field_724)) {
            this.field_1038.method_380();
            this.field_1040.method_380();
            this.method_999(var7);
            this.method_1002(arg0, var7, RenderPassType.field_724, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_628 && arg0.isDrawGathering(RenderPassType.field_628)) {
            var7 = false;
            this.field_1038.method_380();
            this.field_1040.method_380();
            this.method_998(var7, arg6, arg9);
            this.method_1002(arg0, var7, RenderPassType.field_628, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_129.method_984();
    }

    // 855 obf: bootstrap.bcd._brk
    method_1002(
        arg0: DrawableQueueManager,
        arg1: boolean,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._jkd
            viewMatrix: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: number[],
        arg7: unknown,
        arg8: unknown
    ): void {
        const var1 = EffectManager.method_753();
        const var2 = EffectListPool.allocate();
        var2.method_380();
        this.field_1038.method_383(var2);
        for (let var3: number | undefined = this.field_1046; var3! < this.field_1047!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].method_561 as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        method_513: () => unknown;
                        method_983: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        method_555: () => void;
                        method_556: () => void;
                        method_984: () => void;
                        method_431: () => void;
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
                    arg11: { method_948: () => boolean } | undefined,
                    arg12: typeof arg8
                ) => unknown) &
                    typeof GeometryBatch.prototype.method_561
            )(
                arg0,
                this.field_129,
                var1,
                this.field_1037,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_893,
                arg8
            );
            arg0.append2(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.method_380();
            this.field_1040.method_383(var5);
            for (let var6: number | undefined = 0; var6 < this.field_1048; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].method_561 as (
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            method_513: () => unknown;
                            method_983: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_555: () => void;
                            method_556: () => void;
                            method_984: () => void;
                            method_431: () => void;
                        },
                        arg4_2: typeof var1,
                        arg5: unknown,
                        arg6_2: typeof var5,
                        arg7: typeof arg3,
                        arg8_2: typeof arg4,
                        arg9: TextureAtlasesInfo | undefined,
                        arg10: typeof arg6,
                        arg11: { method_948: () => boolean } | undefined,
                        arg12: typeof arg8
                    ) => unknown
                )(
                    arg0,
                    true,
                    false,
                    this.field_129,
                    var1,
                    this.field_1039,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_893,
                    arg8
                );
                arg0.append2(arg2, var7);
            }
        }
    }

    // 855 obf: bootstrap.bcd._ufp
    method_1003(
        arg0: {
            // 855 obf: bootstrap._twl
            method_980: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 855 obf: bootstrap._ggy
                  method_791: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_802) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_922()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_919();
            const var8 = var5.method_920();
            const var9 = var5.method_921();
            vec3.set(var7.field_999, field_4876);
            vec3.set(var8.field_999, field_4877);
            vec3.set(var9.field_999, field_4878);
            if (arg2 !== undefined) {
                if (var7.field_864 !== undefined) {
                    var1 = arg2.method_791(null, var7.field_864, field_4882);
                    mat4.method_341(var1 as number[] | Float32Array<ArrayBufferLike>, field_4876);
                }
                if (var8.field_864 !== undefined) {
                    if (var8.field_864 === var7.field_864) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_791(null, var8.field_864, field_4882);
                    }
                    mat4.method_341(var2 as number[] | Float32Array<ArrayBufferLike>, field_4877);
                }
                if (var9.field_864 !== undefined) {
                    if (var9.field_864 === var7.field_864) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_791(null, var9.field_864, field_4882);
                    }
                    mat4.method_341(var3 as number[] | Float32Array<ArrayBufferLike>, field_4878);
                }
            }
            mat4.method_322(arg1, field_4876);
            mat4.method_322(arg1, field_4877);
            mat4.method_322(arg1, field_4878);
            arg0.method_980(this.particleEmitter[var4], field_4876, field_4877, field_4878, arg4);
        }
    }

    // 855 obf: bootstrap.bcd._ufq
    method_1004(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.method_197();
    }

    // 855 obf: bootstrap.bcd._bcq
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        geometryBatches: unknown[];
        billboardBatches: unknown[];
        particleEmitter: unknown[] | undefined;
        textureAtlasesInfo: unknown;
        modelBounds: unknown;
    } {
        if (this.field_1043) {
            throw new Error('1571 ');
        }
        if (this.field_128) {
            throw new Error('1572 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_4409(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.field_1000!.serialize()
        };
        for (let var2 = 0; var2 < this.field_1044; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_1048; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 855 obf: bootstrap.bcd._fzm
    method_201(arg0: {
        // 855 obf: bootstrap._ghr
        method_179: (arg0: number) => void;

        // 855 obf: bootstrap._ghs
        method_178: (arg0: number) => void;

        // 855 obf: bootstrap._jdn
        method_188: (arg0: number) => void;

        // 855 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 855 obf: bootstrap._jdw
        method_641: (arg0: number) => void;
    }): void {
        if (this.field_1043) {
            throw new Error('1573 ');
        }
        if (this.field_128) {
            throw new Error('1574 ');
        }
        arg0.method_179(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            this.geometryBatches![var1].method_201(arg0);
        }
        arg0.method_179(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_1048; var2++) {
            this.billboardBatches![var2].method_201(arg0);
        }
        if (this.particleEmitter !== undefined) {
            arg0.method_178(this.particleEmitter.length);
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].method_201(arg0);
            }
        } else {
            arg0.method_178(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            arg0.method_179(1);
            this.textureAtlasesInfo.method_201(arg0, false, false);
        } else {
            arg0.method_179(0);
        }
        this.field_1000!.method_201(arg0);
    }

    // 855 obf: bootstrap.bcd._jd
    method_93(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_93();
        }
        for (let var1 = 0; var1 < this.field_1044; var1++) {
            (
                this.geometryBatches![var1].method_93 as ((arg0: {
                    method_513: () => unknown;
                    method_983: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_555: () => void;
                    method_556: () => void;
                    method_984: () => void;
                    method_431: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_93
            )(this.field_129);
        }
        for (let var2 = 0; var2 < this.field_1048; var2++) {
            (
                this.billboardBatches![var2].method_93 as ((arg0: {
                    method_513: () => unknown;
                    method_983: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_555: () => void;
                    method_556: () => void;
                    method_984: () => void;
                    method_431: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_93
            )(this.field_129);
        }
        this.particleEmitter = undefined;
        this.field_128 = true;
    }

    // 855 obf: bootstrap.bcd._boa
    method_87(): number {
        if (this.field_1043) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_1044; var2++) {
                var1 += this.geometryBatches![var2].method_803();
            }
            for (let var3 = 0; var3 < this.field_1048; var3++) {
                var1 += this.billboardBatches![var3].method_803();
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
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 855 obf: bootstrap.bcd.k
method_4406 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_1044);
    this.field_1045 = this.method_989(this.geometryBatches, var1, this.field_1044);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_1044; var2++) {
        if (this.geometryBatches[var2].method_802()) {
            this.method_802 = true;
            break;
        }
    }
    if (!this.method_802) {
        for (let var3 = 0; var3 < this.field_1048; var3++) {
            if (this.billboardBatches![var3].method_802()) {
                this.method_802 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_16 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_111
    );
};

// 855 obf: bootstrap.bcd.d
method_4407 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 855 obf: bootstrap._fzd
        method_494: () => number;

        // 855 obf: bootstrap._jrg
        method_963: (arg0: number) => number;

        // 855 obf: bootstrap._jri
        method_964: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrm
        method_965: (arg0: number) => unknown;

        // 855 obf: bootstrap._jro
        method_966: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrp
        method_967: (arg0: number) => unknown;

        // 855 obf: bootstrap._jrj
        method_968: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jpq
        method_744: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._jrk
        method_969: (arg0: number) => unknown;

        // 855 obf: bootstrap._jqs
        method_750: () => number;

        // 855 obf: bootstrap._jqt
        method_970: (arg0: number) => number;

        // 855 obf: bootstrap._jqw
        method_971: (arg0: number) => number;

        // 855 obf: bootstrap._jra
        method_972: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jrb
        method_973: (arg0: number, arg1: number) => unknown;

        // 855 obf: bootstrap._jot
        method_725: () => number;

        // 855 obf: bootstrap._joi
        method_724: () => number;

        // 855 obf: bootstrap._jpv
        method_741: (arg0: number) => number;

        // 855 obf: bootstrap._joq
        method_736: (arg0: number, arg1: unknown[]) => unknown;

        // 855 obf: bootstrap._bcd
        method_749: (arg0: number) => unknown;

        // 855 obf: bootstrap._jps
        method_734: (arg0: number) => unknown;

        // 855 obf: bootstrap._jsh
        method_742: (arg0: {
            method_756: () => boolean;
            method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_1035 = arg0;

    if (!MaterialManager.method_176() || !BillboardManager.method_756()) {
        this.field_1033 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_1048 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_494();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_757(arg0.method_963(var4));
        const var6 = MaterialManager.method_177(var5!.method_359());
        if (var5!.method_363()) {
            var2[arg0.method_964(var4) as number] = true;
        }
        const var7 = arg0.method_965(var4);
        var1 = arg0.method_966(var4);
        const var8 = arg0.method_967(var4);
        const var9 = (class_59 as ((arg0: unknown) => class_59) & typeof class_59)({
            field_861: var5,
            vertexA: arg0.method_968(var4, 0),
            vertexB: arg0.method_968(var4, 1),
            vertexC: arg0.method_968(var4, 2),
            field_862: arg0.method_744(arg0.method_964(var4)),
            field_864: var7,
            field_865: var1,
            field_866: var8,
            field_863: arg0.method_969(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_1048; var11++) {
            var10 = (
                this.billboardBatches[var11].method_806 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_806
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_1048] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_1048].method_806 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_806
            )(var9, var6, var7, var1, var8);
            this.field_1048++;
        }
    }
    const var12 = arg0.method_750();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_970(var13);
            const var15 = ParticleManager.method_852(var14);
            if (var15.method_363()) {
                var2[arg0.method_971(var13)] = true;
            }
            const var16 = {
                field_999: arg0.method_972(var13, 0),
                field_864: arg0.method_973(var13, 0)
            };
            const var17 = {
                field_999: arg0.method_972(var13, 1),
                field_864: arg0.method_973(var13, 1)
            };
            const var18 = {
                field_999: arg0.method_972(var13, 2),
                field_864: arg0.method_973(var13, 2)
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
    const var21 = arg0.method_725();
    const var22 = arg0.method_724();
    for (let var23 = 0; var23 < var21; var23++) {
        if (var2[var23] === true) {
            continue;
        }
        let var24: Material | undefined = undefined;
        const var25 = arg0.method_741(var23);
        if (var25 !== undefined) {
            var24 = MaterialManager.method_177(var25);
            if (var24 !== undefined && var24.method_76()) {
                continue;
            }
        }
        const var26 = arg0.method_736(var23, field_4883);
        var1 = arg0.method_749(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_734(var23)) {
            var27 = AlphaMode.field_47;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_954 as (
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
            if (!(var20[var19].method_954 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('1565 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_742 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_742>) & typeof arg0.method_742
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.method_765(var30 as number[]) as TextureAtlasesInfo | undefined;
    }
    this.field_1044 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_1044);
    this.field_1045 = (
        this.method_989 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_989
    )(var20, this.geometryBatches, this.field_1044, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_1028: number[]; field_1029: number }>(var22);
    for (let var33 = 0; var33 < this.field_1044; var33++) {
        (
            this.geometryBatches[var33].method_956 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_956
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_1028[0] /= var35.field_1029;
            var35.field_1028[1] /= var35.field_1029;
            var35.field_1028[2] /= var35.field_1029;
            vec3.normalize(var35.field_1028);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_1044; var38++) {
        (
            this.geometryBatches[var38].method_807 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_807
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_1048; var39++) {
        (
            this.billboardBatches[var39].method_807 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_807
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.field_1000 = AABB(var36, var37) as {
        method_928: (arg0: unknown) => void;
        method_927: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_924: () => Float32Array;
        getHeight: () => number;
        method_929: () => unknown;
        serialize: () => unknown;
        method_201: (arg0: {
            // 855 obf: bootstrap._ghr
            method_179: (arg0: number) => void;

            // 855 obf: bootstrap._ghs
            method_178: (arg0: number) => void;

            // 855 obf: bootstrap._jdn
            method_188: (arg0: number) => void;

            // 855 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 855 obf: bootstrap._jdw
            method_641: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.field_1000!.method_927(var41.method_919().field_999);
            this.field_1000!.method_927(var41.method_920().field_999);
            this.field_1000!.method_927(var41.method_921().field_999);
        }
    }
    this.aabbUpdated = true;
    if (this.field_129 !== undefined) {
        this.method_105(true);
    }
    var31 = undefined;
    (var32 as { field_1028: number[]; field_1029: number }[] | undefined) = undefined;
    this.field_1034 = true;
};

// 855 obf: bootstrap.bcd.n
method_4408 = (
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
    if (arg0 === HillChange.field_844) {
        return arg7 + arg2(arg6, arg8);
    } else if (arg0 === HillChange.field_845) {
        const var1 = (arg7 * 65535) / arg4;
        if (var1 < arg1) {
            return arg7 + (arg2(arg6, arg8) * (arg1 - var1)) / arg1;
        } else {
            return arg7;
        }
    } else if (arg0 === HillChange.field_847) {
        const var2 = arg3(arg6, arg8);
        if (var2 === undefined) {
            return arg7;
        } else {
            return arg7 + var2 - arg5;
        }
    } else if (arg0 === HillChange.field_848) {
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

// 855 obf: bootstrap.bcd.q
method_4409 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 855 obf: bootstrap.bcd.h
method_4410 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 855 obf: bootstrap.bcd
export const ModelRT7 = ModelRT7Impl as {
    new (
        arg0?: Model,
        arg1?:
            | {
                  // 855 obf: bootstrap._fzd
                  method_494: () => number;

                  // 855 obf: bootstrap._jrg
                  method_963: (arg0: number) => number;

                  // 855 obf: bootstrap._jri
                  method_964: (arg0: number) => unknown;

                  // 855 obf: bootstrap._jrm
                  method_965: (arg0: number) => unknown;

                  // 855 obf: bootstrap._jro
                  method_966: (arg0: number) => unknown;

                  // 855 obf: bootstrap._jrp
                  method_967: (arg0: number) => unknown;

                  // 855 obf: bootstrap._jrj
                  method_968: (arg0: number, arg1: number) => unknown;

                  // 855 obf: bootstrap._jpq
                  method_744: (arg0: unknown) => unknown;

                  // 855 obf: bootstrap._jrk
                  method_969: (arg0: number) => unknown;

                  // 855 obf: bootstrap._jqs
                  method_750: () => number;

                  // 855 obf: bootstrap._jqt
                  method_970: (arg0: number) => number;

                  // 855 obf: bootstrap._jqw
                  method_971: (arg0: number) => number;

                  // 855 obf: bootstrap._jra
                  method_972: (arg0: number, arg1: number) => unknown;

                  // 855 obf: bootstrap._jrb
                  method_973: (arg0: number, arg1: number) => unknown;

                  // 855 obf: bootstrap._jot
                  method_725: () => number;

                  // 855 obf: bootstrap._joi
                  method_724: () => number;

                  // 855 obf: bootstrap._jpv
                  method_741: (arg0: number) => number;

                  // 855 obf: bootstrap._joq
                  method_736: (arg0: number, arg1: unknown[]) => unknown;

                  // 855 obf: bootstrap._bcd
                  method_749: (arg0: number) => unknown;

                  // 855 obf: bootstrap._jps
                  method_734: (arg0: number) => unknown;

                  // 855 obf: bootstrap._jsh
                  method_742: (arg0: {
                      method_756: () => boolean;
                      method_757: (arg0: number) => { method_359: () => unknown; method_363: () => unknown };
                  }) => unknown;
              }
            | ModelRaw_,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 855 obf: bootstrap._uer
            method_974: () => unknown;

            // 855 obf: bootstrap._uep
            method_975: () => { serialize: () => unknown };

            // 855 obf: bootstrap._fve
            method_976: () => unknown;

            // 855 obf: bootstrap._uey
            method_977: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 855 obf: bootstrap._uez
            method_978: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 855 obf: bootstrap._ueu
            method_979: () => ModelParticleSource[] | undefined;
        },
        arg5?: ModelRT7[],
        arg6?: {
            // 855 obf: bootstrap._bns
            textureAtlasesInfo: unknown;
            // 855 obf: bootstrap._ufr
            modelBounds: unknown;
            // 855 obf: bootstrap._ued
            geometryBatches: unknown[];
            // 855 obf: bootstrap._uei
            billboardBatches: unknown[];
            // 855 obf: bootstrap._jnp
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ): ModelRT7;
    readonly prototype: ModelRT7;
};
