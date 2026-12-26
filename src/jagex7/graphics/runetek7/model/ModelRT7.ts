import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';

import type { Packet } from '../../../bytepacking/Packet';
import type { ModelRaw_ } from './ModelRaw';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { Model } from '../../runetek5/model/Model';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';
import { class_135 } from '../../../unidentified/class_135';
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

// 789 obf: bootstrap.bwb
export type ModelRT7 = ModelRT7Impl;

// 789 obf: bootstrap.bwb.o
let method_4334: (this: ModelRT7) => void;
// 789 obf: bootstrap.bwb.d
let method_4335: (
    this: ModelRT7,
    arg0: {
        // 789 obf: bootstrap._fxt
        method_409: () => number;

        // 789 obf: bootstrap._jix
        method_992: (arg0: number) => number;

        // 789 obf: bootstrap._jiz
        method_993: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjd
        method_994: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjf
        method_995: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjh
        method_996: (arg0: number) => unknown;

        // 789 obf: bootstrap._jja
        method_997: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jha
        method_403: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._jjc
        method_998: (arg0: number) => unknown;

        // 789 obf: bootstrap._jih
        method_410: () => number;

        // 789 obf: bootstrap._jij
        method_999: (arg0: number) => number;

        // 789 obf: bootstrap._jim
        method_1000: (arg0: number) => number;

        // 789 obf: bootstrap._jip
        method_1001: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jiq
        method_1002: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jga
        method_384: () => number;

        // 789 obf: bootstrap._jfo
        method_383: () => number;

        // 789 obf: bootstrap._jhg
        method_400: (arg0: number) => number;

        // 789 obf: bootstrap._jfw
        method_395: (arg0: number, arg1: unknown[]) => unknown;

        // 789 obf: bootstrap._bbu
        method_408: (arg0: number) => unknown;

        // 789 obf: bootstrap._jhc
        method_393: (arg0: number) => unknown;

        // 789 obf: bootstrap._jkc
        method_401: (arg0: {
            method_935: () => boolean;
            method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 789 obf: bootstrap.bwb.k
let method_4336: (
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
// 789 obf: bootstrap.bwb.n
let method_4337: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 789 obf: bootstrap.bwb.g
let method_4338: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// Candidate method: _bnu = getVboMemoryUsage
// Candidate method: _bqg = uploadState
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.bwb.j
const field_4862 = 1;
// 789 obf: bootstrap.bwb.m
const field_4863 = 2;
// 789 obf: bootstrap.bwb.e
const field_4864 = 3;
// 789 obf: bootstrap.bwb.i
const field_4865 = new Float32Array(3);
// 789 obf: bootstrap.bwb.s
const field_4866 = new Float32Array(3);
// 789 obf: bootstrap.bwb.q
const field_4867 = new Float32Array(3);
// 789 obf: bootstrap.bwb.h
const field_4868 = new Float32Array(4);
// 789 obf: bootstrap.bwb.r
const field_4869 = new Float32Array(4);
// 789 obf: bootstrap.bwb.b
const field_4870 = mat4.create();
// 789 obf: bootstrap.bwb.f
const field_4871 = mat4.create();
// 789 obf: bootstrap.bwb.a
const field_4872 = new Array<unknown>(3);
// 789 obf: bootstrap.bwb
class ModelRT7Impl {
    // 789 obf: bootstrap.bwb._bj
    field_259: {
        method_592: () => unknown;
        method_1012: () => unknown;
        setBlendState: (arg0: boolean) => void;
        method_641: () => void;
        method_642: () => void;
        method_1013: () => void;
        method_511: () => void;
    };
    // 789 obf: bootstrap.bwb._tdi
    field_1077: boolean;
    // 789 obf: bootstrap.bwb._tdj
    field_1078: boolean;
    // 789 obf: bootstrap.bwb._tdl
    field_1079: {
        // 789 obf: bootstrap._fxt
        method_409: () => number;

        // 789 obf: bootstrap._jix
        method_992: (arg0: number) => number;

        // 789 obf: bootstrap._jiz
        method_993: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjd
        method_994: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjf
        method_995: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjh
        method_996: (arg0: number) => unknown;

        // 789 obf: bootstrap._jja
        method_997: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jha
        method_403: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._jjc
        method_998: (arg0: number) => unknown;

        // 789 obf: bootstrap._jih
        method_410: () => number;

        // 789 obf: bootstrap._jij
        method_999: (arg0: number) => number;

        // 789 obf: bootstrap._jim
        method_1000: (arg0: number) => number;

        // 789 obf: bootstrap._jip
        method_1001: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jiq
        method_1002: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jga
        method_384: () => number;

        // 789 obf: bootstrap._jfo
        method_383: () => number;

        // 789 obf: bootstrap._jhg
        method_400: (arg0: number) => number;

        // 789 obf: bootstrap._jfw
        method_395: (arg0: number, arg1: unknown[]) => unknown;

        // 789 obf: bootstrap._bbu
        method_408: (arg0: number) => unknown;

        // 789 obf: bootstrap._jhc
        method_393: (arg0: number) => unknown;

        // 789 obf: bootstrap._jkc
        method_401: (arg0: {
            method_935: () => boolean;
            method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
        }) => unknown;
    } | null;
    // 789 obf: bootstrap.bwb._nfr
    field_1080: unknown;
    // 789 obf: bootstrap.bwb._bnm
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 789 obf: bootstrap.bwb._tdn
    field_1081: unknown;
    // 789 obf: bootstrap.bwb._tdo
    field_1082: EffectList;
    // 789 obf: bootstrap.bwb._tdp
    field_1083: unknown;
    // 789 obf: bootstrap.bwb._tdr
    field_1084: EffectList;
    // 789 obf: bootstrap.bwb._tdt
    field_1085: boolean;
    // 789 obf: bootstrap.bwb._gtf
    aabbUpdated: boolean;
    // 789 obf: bootstrap.bwb._gtg
    field_714: {
        method_526: (arg0: unknown) => void;
        method_525: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_522: () => Float32Array;
        getHeight: () => number;
        method_528: () => unknown;
        serialize: () => unknown;
        method_209: (arg0: {
            // 789 obf: bootstrap._gfd
            method_187: (arg0: number) => void;

            // 789 obf: bootstrap._gfe
            method_186: (arg0: number) => void;

            // 789 obf: bootstrap._iuv
            method_196: (arg0: number) => void;

            // 789 obf: bootstrap._ivi
            method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 789 obf: bootstrap._ivb
            method_285: (arg0: number) => void;
        }) => void;
    } | null;
    // 789 obf: bootstrap.bwb._fyg
    method_879: boolean;
    // 789 obf: bootstrap.bwb._fqn
    field_890: { method_977: () => boolean } | undefined;
    // 789 obf: bootstrap.bwb._jex
    billboard: null;
    // 789 obf: bootstrap.bwb._bne
    field_1086: null;
    // 789 obf: bootstrap.bwb._bnj
    field_1087: boolean;
    // 789 obf: bootstrap.bwb._jxc
    field_236: boolean;
    // 789 obf: bootstrap.bwb._jeu
    particleEmitter: ModelParticleSource[] | undefined;
    // 789 obf: bootstrap.bwb._tdv
    field_1088: number;
    // 789 obf: bootstrap.bwb._tdw
    field_1089: number | undefined;
    // 789 obf: bootstrap.bwb._tdy
    geometryBatches: GeometryBatch[] | undefined;
    // 789 obf: bootstrap.bwb._tdz
    field_1090: number | undefined;
    // 789 obf: bootstrap.bwb._teb
    field_1091: number | undefined;
    // 789 obf: bootstrap.bwb._tec
    field_1092: number;
    // 789 obf: bootstrap.bwb._ted
    billboardBatches: BillboardBatch[] | undefined;
    // 789 obf: bootstrap.bim._eun
    method_162!: typeof RenderResource.prototype.method_162;
    // 789 obf: bootstrap.bim._fsu
    method_165!: typeof RenderResource.prototype.method_165;
    // 789 obf: bootstrap.bim._jxe
    method_166!: typeof RenderResource.prototype.method_166;
    // 789 obf: bootstrap.bim._jxf
    method_167!: typeof RenderResource.prototype.method_167;
    // 789 obf: bootstrap.bim._jxh
    method_168!: typeof RenderResource.prototype.method_168;
    // 789 obf: bootstrap.bim._eiq
    method_164!: typeof RenderResource.prototype.method_164;
    // 789 obf: bootstrap.bim._jwz
    field_233: number | undefined;
    // 789 obf: bootstrap.bim._jxb
    field_234!: number;
    // 789 obf: bootstrap.bim._frx
    field_235!: number;

    // 789 obf: bootstrap.bwb.<init>
    constructor(
        arg0?: {
            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => number;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjd
            method_994: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjf
            method_995: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => unknown;

            // 789 obf: bootstrap._jja
            method_997: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jha
            method_403: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => number;

            // 789 obf: bootstrap._jim
            method_1000: (arg0: number) => number;

            // 789 obf: bootstrap._jip
            method_1001: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jiq
            method_1002: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number;

            // 789 obf: bootstrap._jfw
            method_395: (arg0: number, arg1: unknown[]) => unknown;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => unknown;

            // 789 obf: bootstrap._jhc
            method_393: (arg0: number) => unknown;

            // 789 obf: bootstrap._jkc
            method_401: (arg0: {
                method_935: () => boolean;
                method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => number;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjd
            method_994: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjf
            method_995: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => unknown;

            // 789 obf: bootstrap._jja
            method_997: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jha
            method_403: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => number;

            // 789 obf: bootstrap._jim
            method_1000: (arg0: number) => number;

            // 789 obf: bootstrap._jip
            method_1001: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jiq
            method_1002: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number;

            // 789 obf: bootstrap._jfw
            method_395: (arg0: number, arg1: unknown[]) => unknown;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => unknown;

            // 789 obf: bootstrap._jhc
            method_393: (arg0: number) => unknown;

            // 789 obf: bootstrap._jkc
            method_401: (arg0: {
                method_935: () => boolean;
                method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
            }) => unknown;
        },
        arg2?: typeof RT7Core,
        arg3?: unknown,
        arg4?: {
            // 789 obf: bootstrap._tel
            method_1003: () => unknown;

            // 789 obf: bootstrap._tej
            method_1004: () => { serialize: () => unknown };

            // 789 obf: bootstrap._ftq
            method_1005: () => unknown;

            // 789 obf: bootstrap._ter
            method_1006: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 789 obf: bootstrap._tes
            method_1007: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 789 obf: bootstrap._teo
            method_1008: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1005: () => unknown;
            method_1004: () => unknown;
            method_1008: () => ModelParticleSource[] | undefined;
            method_1006: () => unknown[];
            method_1010: () => number | undefined;
            method_1007: () => unknown[];
        }[],
        arg6?: {
            // 789 obf: bootstrap._bnm
            textureAtlasesInfo: unknown;
            // 789 obf: bootstrap._tfl
            modelBounds: unknown;
            // 789 obf: bootstrap._tdy
            geometryBatches: unknown[];
            // 789 obf: bootstrap._ted
            billboardBatches: unknown[];
            // 789 obf: bootstrap._jeu
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ) {
        this.field_259 = arg2 as {
            method_592: () => unknown;
            method_1012: () => unknown;
            setBlendState: (arg0: boolean) => void;
            method_641: () => void;
            method_642: () => void;
            method_1013: () => void;
            method_511: () => void;
        };
        this.field_1077 = true;
        this.field_1078 = false;
        this.field_1079 = null;
        this.field_1080 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_1081 = undefined;
        this.field_1082 = new EffectList();
        this.field_1083 = undefined;
        this.field_1084 = new EffectList();
        this.field_1085 = false;
        this.aabbUpdated = false;
        this.field_714 = null;
        this.method_879 = false;
        this.field_890 = undefined;
        this.billboard = null;
        this.field_1086 = null;
        this.field_1087 = false;
        this.field_236 = false;
        this.particleEmitter = undefined;
        this.field_1088 = 0;
        this.field_1089 = undefined;
        this.geometryBatches = undefined;
        this.field_1090 = 0;
        this.field_1091 = 0;
        this.field_1092 = 0;
        this.billboardBatches = undefined;
        this.method_27(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 789 obf: bootstrap.bwb._bi
    method_27(
        arg0?: {
            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => number;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjd
            method_994: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjf
            method_995: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => unknown;

            // 789 obf: bootstrap._jja
            method_997: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jha
            method_403: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => number;

            // 789 obf: bootstrap._jim
            method_1000: (arg0: number) => number;

            // 789 obf: bootstrap._jip
            method_1001: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jiq
            method_1002: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number;

            // 789 obf: bootstrap._jfw
            method_395: (arg0: number, arg1: unknown[]) => unknown;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => unknown;

            // 789 obf: bootstrap._jhc
            method_393: (arg0: number) => unknown;

            // 789 obf: bootstrap._jkc
            method_401: (arg0: {
                method_935: () => boolean;
                method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => number;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjd
            method_994: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjf
            method_995: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => unknown;

            // 789 obf: bootstrap._jja
            method_997: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jha
            method_403: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => number;

            // 789 obf: bootstrap._jim
            method_1000: (arg0: number) => number;

            // 789 obf: bootstrap._jip
            method_1001: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jiq
            method_1002: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number;

            // 789 obf: bootstrap._jfw
            method_395: (arg0: number, arg1: unknown[]) => unknown;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => unknown;

            // 789 obf: bootstrap._jhc
            method_393: (arg0: number) => unknown;

            // 789 obf: bootstrap._jkc
            method_401: (arg0: {
                method_935: () => boolean;
                method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 789 obf: bootstrap._tel
            method_1003: () => unknown;

            // 789 obf: bootstrap._tej
            method_1004: () => { serialize: () => unknown };

            // 789 obf: bootstrap._ftq
            method_1005: () => unknown;

            // 789 obf: bootstrap._ter
            method_1006: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 789 obf: bootstrap._tes
            method_1007: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 789 obf: bootstrap._teo
            method_1008: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1005: () => unknown;
            method_1004: () => unknown;
            method_1008: () => ModelParticleSource[] | undefined;
            method_1006: () => unknown[];
            method_1010: () => number | undefined;
            method_1007: () => unknown[];
        }[],
        arg6?: {
            // 789 obf: bootstrap._bnm
            textureAtlasesInfo: unknown;
            // 789 obf: bootstrap._tfl
            modelBounds: unknown;
            // 789 obf: bootstrap._tdy
            geometryBatches: unknown[];
            // 789 obf: bootstrap._ted
            billboardBatches: unknown[];
            // 789 obf: bootstrap._jeu
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void;
    method_27(
        this: ModelRT7,
        arg0?: {
            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => number;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjd
            method_994: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjf
            method_995: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => unknown;

            // 789 obf: bootstrap._jja
            method_997: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jha
            method_403: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => number;

            // 789 obf: bootstrap._jim
            method_1000: (arg0: number) => number;

            // 789 obf: bootstrap._jip
            method_1001: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jiq
            method_1002: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number;

            // 789 obf: bootstrap._jfw
            method_395: (arg0: number, arg1: unknown[]) => unknown;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => unknown;

            // 789 obf: bootstrap._jhc
            method_393: (arg0: number) => unknown;

            // 789 obf: bootstrap._jkc
            method_401: (arg0: {
                method_935: () => boolean;
                method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => number;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjd
            method_994: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjf
            method_995: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => unknown;

            // 789 obf: bootstrap._jja
            method_997: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jha
            method_403: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => number;

            // 789 obf: bootstrap._jim
            method_1000: (arg0: number) => number;

            // 789 obf: bootstrap._jip
            method_1001: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jiq
            method_1002: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number;

            // 789 obf: bootstrap._jfw
            method_395: (arg0: number, arg1: unknown[]) => unknown;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => unknown;

            // 789 obf: bootstrap._jhc
            method_393: (arg0: number) => unknown;

            // 789 obf: bootstrap._jkc
            method_401: (arg0: {
                method_935: () => boolean;
                method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 789 obf: bootstrap._tel
            method_1003: () => unknown;

            // 789 obf: bootstrap._tej
            method_1004: () => { serialize: () => unknown };

            // 789 obf: bootstrap._ftq
            method_1005: () => unknown;

            // 789 obf: bootstrap._ter
            method_1006: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 789 obf: bootstrap._tes
            method_1007: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 789 obf: bootstrap._teo
            method_1008: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1005: () => unknown;
            method_1004: () => unknown;
            method_1008: () => ModelParticleSource[] | undefined;
            method_1006: () => unknown[];
            method_1010: () => number | undefined;
            method_1007: () => unknown[];
        }[],
        arg6?: {
            // 789 obf: bootstrap._bnm
            textureAtlasesInfo: unknown;
            // 789 obf: bootstrap._tfl
            modelBounds: unknown;
            // 789 obf: bootstrap._tdy
            geometryBatches: unknown[];
            // 789 obf: bootstrap._ted
            billboardBatches: unknown[];
            // 789 obf: bootstrap._jeu
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_4335.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_4335.call(this, arg1);
            }

            method_4334.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_4335.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_4335.call(this, arg1, arg3);
            }

            method_4334.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.field_714 = (AABB as ((arg0: { serializedModel: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                serializedModel: arg6.modelBounds
            }) as {
                method_526: (arg0: unknown) => void;
                method_525: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_522: () => Float32Array;
                getHeight: () => number;
                method_528: () => unknown;
                serialize: () => unknown;
                method_209: (arg0: {
                    // 789 obf: bootstrap._gfd
                    method_187: (arg0: number) => void;

                    // 789 obf: bootstrap._gfe
                    method_186: (arg0: number) => void;

                    // 789 obf: bootstrap._iuv
                    method_196: (arg0: number) => void;

                    // 789 obf: bootstrap._ivi
                    method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._ivb
                    method_285: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_1088 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1088);
            for (let var1 = 0; var1 < this.field_1088; var1++) {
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
            this.field_1092 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1092);
            for (let var2 = 0; var2 < this.field_1092; var2++) {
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
                            // 789 obf: bootstrap._nlz
                            emitterId?: number;
                            // 789 obf: bootstrap._bpb
                            vertexA?: unknown;
                            // 789 obf: bootstrap._bpd
                            vertexB?: unknown;
                            // 789 obf: bootstrap._bpf
                            vertexC?: unknown;
                            // 789 obf: bootstrap._fxr
                            batchGroupId?: number;
                            // 789 obf: bootstrap._nfv
                            field_715?: Packet;
                        }
                    );
                }
            }
            method_4334.call(this);
        } else if (arg7 !== undefined) {
            this.field_1088 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_1088);
            for (let var4 = 0; var4 < this.field_1088; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_1092 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_1092);
            for (let var5 = 0; var5 < this.field_1092; var5++) {
                this.billboardBatches[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
            }
            const var6 = arg7.method_46();
            if (var6 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    this.particleEmitter[var7] = new ModelParticleSource({ field_715: arg7 });
                }
            }
            const var8 = arg7.g1() === 1;
            if (var8) {
                this.textureAtlasesInfo = TextureAtlasesInfo({
                    field_715: arg7,
                    field_721: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_1088; var9++) {
                        (this.geometryBatches[var9].method_886 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_1092; var10++) {
                        (this.billboardBatches[var10].method_886 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.method_562();
                }
            }
            this.field_714 = AABB({
                field_715: arg7
            }) as {
                method_526: (arg0: unknown) => void;
                method_525: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_522: () => Float32Array;
                getHeight: () => number;
                method_528: () => unknown;
                serialize: () => unknown;
                method_209: (arg0: {
                    // 789 obf: bootstrap._gfd
                    method_187: (arg0: number) => void;

                    // 789 obf: bootstrap._gfe
                    method_186: (arg0: number) => void;

                    // 789 obf: bootstrap._iuv
                    method_196: (arg0: number) => void;

                    // 789 obf: bootstrap._ivi
                    method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._ivb
                    method_285: (arg0: number) => void;
                }) => void;
            } | null;
            method_4334.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_1003()) {
                throw new Error('1186 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_1004().serialize()
            );
            this.field_714 = AABB(arg4.method_1005() as Float32Array<ArrayBufferLike>) as {
                method_526: (arg0: unknown) => void;
                method_525: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_522: () => Float32Array;
                getHeight: () => number;
                method_528: () => unknown;
                serialize: () => unknown;
                method_209: (arg0: {
                    // 789 obf: bootstrap._gfd
                    method_187: (arg0: number) => void;

                    // 789 obf: bootstrap._gfe
                    method_186: (arg0: number) => void;

                    // 789 obf: bootstrap._iuv
                    method_196: (arg0: number) => void;

                    // 789 obf: bootstrap._ivi
                    method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._ivb
                    method_285: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_1006();
            this.field_1088 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1088);
            for (let var12 = 0; var12 < this.field_1088; var12++) {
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
            const var13 = arg4.method_1007();
            this.field_1092 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1092);
            for (let var14 = 0; var14 < this.field_1092; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_1008();
            if (var15 !== undefined) {
                this.particleEmitter = method_4338(var15);
            }
            method_4334.call(this);
        } else if (arg5 !== undefined) {
            this.geometryBatches = new Array<GeometryBatch>(0);
            this.billboardBatches = new Array<BillboardBatch>(0);
            this.field_714 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                method_526: (arg0: unknown) => void;
                method_525: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_522: () => Float32Array;
                getHeight: () => number;
                method_528: () => unknown;
                serialize: () => unknown;
                method_209: (arg0: {
                    // 789 obf: bootstrap._gfd
                    method_187: (arg0: number) => void;

                    // 789 obf: bootstrap._gfe
                    method_186: (arg0: number) => void;

                    // 789 obf: bootstrap._iuv
                    method_196: (arg0: number) => void;

                    // 789 obf: bootstrap._ivi
                    method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._ivb
                    method_285: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 789 obf: bootstrap._ftq
                    method_1005: () => unknown;

                    // 789 obf: bootstrap._tej
                    method_1004: () => unknown;

                    // 789 obf: bootstrap._teo
                    method_1008: () => ModelParticleSource[] | undefined;

                    // 789 obf: bootstrap._ter
                    method_1006: () => unknown[];

                    // 789 obf: bootstrap._teh
                    method_1010: () => number | undefined;

                    // 789 obf: bootstrap._tes
                    method_1007: () => unknown[];
                } = arg5[var17];
                this.field_714!.method_526(var18.method_1005());
                (this.textureAtlasesInfo.method_560 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_560)(
                    var18.method_1004()
                );
                const var19 = var18.method_1008();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_1006();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_881 as ((arg0: typeof var22) => boolean) & typeof var25.method_881)(var22)) {
                            continue;
                        }
                        (var25.method_878 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_878)(
                            var22,
                            var18.method_1010()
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_1010())
                        );
                        this.field_1088++;
                    }
                }
                const var26 = var18.method_1007();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_881 as ((arg0: typeof var28) => boolean) & typeof var31.method_881)(var28)) {
                            continue;
                        }
                        (var31.method_878 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_878)(
                            var28,
                            var18.method_1010()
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
                            )(undefined, var28, undefined, var18.method_1010())
                        );
                        this.field_1092++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32].method_882();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33].method_882();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 789 obf: bootstrap._ftq
                        method_1005: () => unknown;

                        // 789 obf: bootstrap._tej
                        method_1004: () => unknown;

                        // 789 obf: bootstrap._teo
                        method_1008: () => ModelParticleSource[] | undefined;

                        // 789 obf: bootstrap._ter
                        method_1006: () => unknown[];

                        // 789 obf: bootstrap._teh
                        method_1010: () => number | undefined;

                        // 789 obf: bootstrap._tes
                        method_1007: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_1008();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_1010();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.method_202();
            method_4334.call(this);
        } else {
            throw new Error('1187 ');
        }
    }

    // 789 obf: bootstrap.bwb._tef
    method_1011(arg0: typeof RT7Core): void;
    method_1011(this: ModelRT7, arg0: typeof RT7Core): void {
        this.field_259 = arg0;
    }

    // 789 obf: bootstrap.bwb._teh
    method_1010(): unknown {
        return this.field_1080;
    }

    // 789 obf: bootstrap.bwb._tej
    method_1004(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 789 obf: bootstrap.bwb._ftq
    method_1005(): unknown {
        return this.field_714;
    }

    // 789 obf: bootstrap.bwb._tel
    method_1003(): boolean {
        return this.field_1087;
    }

    // 789 obf: bootstrap.bwb._ten
    method_1014(): boolean {
        return this.field_236;
    }

    // 789 obf: bootstrap.bwb._teo
    method_1008(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 789 obf: bootstrap.bwb._tep
    method_1015(): number {
        return this.field_1088 + this.field_1092;
    }

    // 789 obf: bootstrap.bwb._ter
    method_1006(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 789 obf: bootstrap.bwb._tes
    method_1007(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 789 obf: bootstrap.bwb._tet
    method_1016(): boolean {
        return this.field_1088 + this.field_1092 === 0 && this.particleEmitter === undefined;
    }

    // 789 obf: bootstrap.bwb._teu
    method_1017(): void;
    method_1017(this: ModelRT7): void {
        this.field_1077 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_1079);
    }

    // 789 obf: bootstrap.bwb._tew
    method_1018(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => number;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjd
            method_994: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjf
            method_995: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => unknown;

            // 789 obf: bootstrap._jja
            method_997: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jha
            method_403: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => number;

            // 789 obf: bootstrap._jim
            method_1000: (arg0: number) => number;

            // 789 obf: bootstrap._jip
            method_1001: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jiq
            method_1002: (arg0: number, arg1: number) => unknown;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number;

            // 789 obf: bootstrap._jfw
            method_395: (arg0: number, arg1: unknown[]) => unknown;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => unknown;

            // 789 obf: bootstrap._jhc
            method_393: (arg0: number) => unknown;

            // 789 obf: bootstrap._jkc
            method_401: (arg0: {
                method_935: () => boolean;
                method_861: (arg0: number) => { method_735: unknown; method_760: unknown };
            }) => unknown;
        }
    ): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg2; var3++) {
            const var4 = arg0![var3];
            const var5 = var4.method_92();
            if (var5 !== AlphaMode.field_196) {
                arg1![var1++] = var4;
            } else {
                arg1![arg2 - 1 - var2++] = var4;
                if (arg3 !== undefined) {
                    (var4.method_984 as ((arg0: typeof arg3) => void) & typeof var4.method_984)(arg3);
                }
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.bwb.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1087) {
            throw new Error('1189 ');
        }
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_1092; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.field_714!.transform(arg0);
    }

    // 789 obf: bootstrap.bwb.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1087) {
            throw new Error('1190 ');
        }
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            this.geometryBatches![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_1092; var2++) {
            this.billboardBatches![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.field_714!.translate(arg0);
    }

    // 789 obf: bootstrap.bwb.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_1087) {
            throw new Error('1191 ');
        }
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1092; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.method_413(arg0, field_4870);
        this.field_714!.transform(field_4870);
    }

    // 789 obf: bootstrap.bwb._fyt
    zoneAngle(arg0: number, arg1: unknown): void {
        if (this.field_1087) {
            throw new Error('1192 ');
        }
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            this.geometryBatches![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1092; var2++) {
            this.billboardBatches![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4.method_369(field_4870);
        mat4.method_424(field_4870, (Math.PI * 2) / arg0);
        this.field_714!.transform(field_4870);
    }

    // 789 obf: bootstrap.bwb._fyv
    method_885(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_1087) {
            throw new Error('1193 ');
        }
        const var1 = this.field_714!.method_522()[1];
        const var2 = this.field_714!.getHeight();
        for (let var3 = 0; var3 < this.field_1088; var3++) {
            (
                this.geometryBatches![var3].method_885 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4336
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4336);
        }
        for (let var4 = 0; var4 < this.field_1092; var4++) {
            (
                this.billboardBatches![var4].method_885 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4336
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4336);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_920().field_927;
                var6[1] = method_4336(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_921().field_927;
                var7[1] = method_4336(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_922().field_927;
                var8[1] = method_4336(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 789 obf: bootstrap.bwb._tey
    method_1019(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
                var1 = mat4.method_369();
                mat4.method_423(var1, var11);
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
                    var1 = mat4.method_369();
                }
                mat4.method_425(var1, var13);
            }
        }
        let var15 = var3 + var6;
        if (var4 + var5 > var15) {
            var15 = var4 + var5;
        }
        if (var15 !== 0) {
            field_4865[0] = field_4865[2] = 0;
            field_4865[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4.method_369();
            }
            mat4.translate(var1, field_4865);
        }
        return var1;
    }

    // 789 obf: bootstrap.bwb._tfa
    method_1020(): boolean {
        if (this.field_1092 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            if (this.geometryBatches![var1].method_92() === AlphaMode.field_196) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.bwb._tfb
    method_1021(): boolean {
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            if (this.geometryBatches![var1].method_92() !== AlphaMode.field_196) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.bwb._bqg
    method_182(arg0?: boolean): undefined {
        if (this.field_1087 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            (
                this.geometryBatches![var1].method_182 as ((arg0: {
                    method_592: () => unknown;
                    method_1012: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_641: () => void;
                    method_642: () => void;
                    method_1013: () => void;
                    method_511: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_182
            )(this.field_259);
        }
        for (let var2 = 0; var2 < this.field_1092; var2++) {
            (
                this.billboardBatches![var2].method_182 as ((arg0: {
                    method_592: () => unknown;
                    method_1012: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_641: () => void;
                    method_642: () => void;
                    method_1013: () => void;
                    method_511: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_182
            )(this.field_259);
        }
        this.field_1087 = true;
    }

    // 789 obf: bootstrap.bwb._tfc
    method_1022(): boolean | undefined {
        if (!this.field_1077) {
            (globalThis as typeof globalThis & { method_1017: () => void }).method_1017();
        }
        if (!this.field_1077) {
            return false;
        }
    }

    // 789 obf: bootstrap.bwb._tfd
    method_1023(arg0: unknown): void {
        this.field_890 = arg0 as { method_977: () => boolean } | undefined;
        if (this.field_890 === null || !this.method_879) {
            this.field_890 = undefined;
        }
    }

    // 789 obf: bootstrap.bwb._tff
    method_1024(
        arg0: {
            // 789 obf: bootstrap._jbq
            field_943: unknown;
        },
        arg1: unknown
    ): void {
        this.field_1085 = false;
        const var1 = EffectManager.method_715();
        if (var1!.method_711(EffectId.field_543)) {
            const var2 = var1!.method_643(EffectId.field_543);
            if ((var2 as { method_625: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_625(arg1, this.field_714!.method_528(), arg0.field_943)) {
                this.field_1085 = true;
            }
        }
    }

    // 789 obf: bootstrap.bwb._tfg
    method_1025(arg0?: number, arg1?: number[]): boolean {
        this.field_1090 = 0;
        this.field_1091 = this.field_1088;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_890 !== undefined && this.field_890.method_977())) {
                if (arg0 !== AlphaMode.field_196) {
                    return false;
                }
            } else if (arg0 === AlphaMode.field_196) {
                this.field_1090 = this.field_1089;
            } else {
                this.field_1091 = this.field_1089;
            }
        }
        return true;
    }

    // 789 obf: bootstrap.bwb._brb
    method_1026(arg0: boolean): void {
        const var1 = EffectManager.method_715();
        this.field_1081 = ShaderType.field_660;
        this.field_1082.enable(EffectType.field_611);
        if (this.field_259.method_592()) {
            this.field_1082.enable(EffectType.field_612);
        }
        if (this.field_890 !== undefined) {
            this.field_1082.enable(EffectType.field_605);
        }
        const var2 = var1!.method_643(EffectId.field_542);
        if (var2.method_604() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_1082.enable(EffectType.field_597);
            if (this.textureAtlasesInfo.method_559()) {
                this.field_1082.enable(EffectType.field_598);
            }
        }
        if (arg0) {
            this.field_1083 = ShaderType.field_664;
            this.field_1084 = new EffectList([EffectType.field_597]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_559()) {
                this.field_1084.enable(EffectType.field_598);
            }
            if (this.field_1085) {
                this.field_1084.enable(EffectType.field_602);
            }
            if (this.field_890 !== undefined) {
                this.field_1084.enable(EffectType.field_606);
            }
        }
    }

    // 789 obf: bootstrap.bwb._brc
    method_1027(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_1030(arg0, arg1, arg2);
        this.field_1082.enable(EffectType.field_541);
        this.field_1084.enable(EffectType.field_541);
    }

    // 789 obf: bootstrap.bwb._bre
    method_1028(arg0: boolean): void {
        const var1 = EffectManager.method_715();
        this.field_1081 = ShaderType.field_660;
        this.field_1082.enable(EffectType.field_610);
        this.field_1082.enable(EffectType.field_611);
        if (this.field_259.method_592()) {
            this.field_1082.enable(EffectType.field_612);
        }
        if (this.field_890 !== undefined) {
            this.field_1082.enable(EffectType.field_605);
        }
        const var2 = var1!.method_643(EffectId.field_542);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1082.enable(EffectType.field_597);
            if (this.textureAtlasesInfo.method_559()) {
                this.field_1082.enable(EffectType.field_598);
            }
        }
        if (arg0) {
            this.field_1083 = ShaderType.field_664;
            this.field_1084 = new EffectList([EffectType.field_597]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_559()) {
                this.field_1084.enable(EffectType.field_598);
            }
            if (this.field_1085) {
                this.field_1084.enable(EffectType.field_602);
            }
            if (this.field_890 !== undefined) {
                this.field_1084.enable(EffectType.field_606);
            }
        }
    }

    // 789 obf: bootstrap.bwb._brf
    method_1029(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_715();
        this.field_1081 = ShaderType.field_660;
        this.field_1082.enable(EffectType.field_610);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1082.enable(EffectType.field_597);
            if (this.textureAtlasesInfo.method_559()) {
                this.field_1082.enable(EffectType.field_598);
            }
        }
        if (!arg1) {
            if (this.field_890 !== undefined) {
                this.field_1082.enable(EffectType.field_605);
            }
            if (arg2 && var1!.method_711(EffectId.field_549)) {
                this.field_1082.enable(EffectType.field_549);
            }
        }
        if (arg0) {
            this.field_1083 = ShaderType.field_664;
            this.field_1084 = new EffectList([EffectType.field_597]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_559()) {
                this.field_1084.enable(EffectType.field_598);
            }
            if (this.field_890 !== undefined) {
                this.field_1084.enable(EffectType.field_606);
            }
        }
        this.field_1082.enable(EffectType.field_552);
        this.field_1084.enable(EffectType.field_552);
    }

    // 789 obf: bootstrap.bwb._brg
    method_1030(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_715();
        this.field_1081 = ShaderType.field_660;
        this.field_1082.enable(EffectType.field_610);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1082.enable(EffectType.field_597);
            if (this.textureAtlasesInfo.method_559()) {
                this.field_1082.enable(EffectType.field_598);
            }
        }
        if (arg1) {
            this.field_1082.enable(EffectType.field_592);
        } else {
            this.field_1082.enable(EffectType.field_593);
        }
        if (this.field_1085) {
            this.field_1082.enable(EffectType.field_602);
        }
        if (!arg1) {
            const var2 = var1!.method_643(EffectId.field_540);
            if (var2.isEnabled() && (var2 as { method_630: () => number }).method_630() > 0) {
                this.field_1082.enable(EffectType.field_595);
            }
            if (var1!.method_711(EffectId.field_542)) {
                this.field_1082.enable(EffectType.field_251);
                if (this.field_259.method_592()) {
                    this.field_1082.enable(EffectType.field_612);
                }
                const var3 = var1!.method_643(EffectId.field_542);
                ShadowQuality.method_590(this.field_1082, var3.method_604());
            }
            if (this.field_890 !== undefined) {
                this.field_1082.enable(EffectType.field_605);
            }
            if (arg2 && var1!.method_711(EffectId.field_549)) {
                this.field_1082.enable(EffectType.field_549);
            }
        }
        if (ReflectionManager.method_802()) {
            this.field_1082.enable(EffectType.field_607);
        }
        if (var1!.method_711(EffectId.field_553)) {
            this.field_1082.enable(EffectType.field_553);
        }
        if (arg0) {
            this.field_1083 = ShaderType.field_664;
            this.field_1084 = new EffectList([EffectType.field_597]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_559()) {
                this.field_1084.enable(EffectType.field_598);
            }
            if (this.field_1085) {
                this.field_1084.enable(EffectType.field_602);
            }
            if (this.field_890 !== undefined) {
                this.field_1084.enable(EffectType.field_606);
            }
        }
    }

    // 789 obf: bootstrap.bwb._brn
    method_870(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._jbq
            field_943: unknown;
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
        this.method_1022();
        if (ReflectionManager.method_803()) {
            return;
        }
        this.method_1023(arg4);
        this.method_1024(arg1, arg2);
        if (!this.method_1025(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_548);
        const var3 = var1!.method_459(EffectId.field_542);
        const var4 = var1!.method_459(EffectId.field_541);
        const var5 = var1!.method_459(EffectId.field_551);
        const var6 = var1!.method_459(EffectId.field_552);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_1092 > 0 && (arg6 === undefined || arg6 === AlphaMode.field_196);
        this.field_1082.method_444();
        this.field_1084.method_444();
        if (var2) {
            return;
        } else if (var3) {
            this.method_1026(var7);
        } else if (var4) {
            this.method_1027(var7, arg5, arg8);
        } else if (var5) {
            this.method_1028(var7);
        } else if (var6) {
            this.method_1029(var7, arg5, arg8);
        } else {
            this.method_1030(var7, arg5, arg8);
            if (this.field_259.method_1012()) {
                this.field_1082.enable(EffectType.field_541);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_1090; var9! < this.field_1091!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_870 as ((
                        arg0_2: {
                            method_592: () => unknown;
                            method_1012: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_641: () => void;
                            method_642: () => void;
                            method_1013: () => void;
                            method_511: () => void;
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
                        arg10: { method_977: () => boolean } | undefined,
                        arg11: typeof arg9
                    ) => number) &
                        typeof GeometryBatch.prototype.method_870
                )(
                    this.field_259,
                    var1,
                    this.field_1081,
                    this.field_1082,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_890,
                    arg9
                );
        }
        if (var7) {
            this.field_259.setBlendState(true);
            this.field_259.method_641();
            for (let var10: number | undefined = 0; var10 < this.field_1092; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_870 as ((
                            arg0: {
                                method_592: () => unknown;
                                method_1012: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                method_641: () => void;
                                method_642: () => void;
                                method_1013: () => void;
                                method_511: () => void;
                            },
                            arg1_2: typeof var1,
                            arg2_2: unknown,
                            arg3: EffectList,
                            arg4: typeof arg1,
                            arg5: typeof arg2,
                            arg6: TextureAtlasesInfo | undefined,
                            arg7_2: typeof arg7,
                            arg8: { method_977: () => boolean } | undefined,
                            arg9_2: typeof arg9
                        ) => boolean) &
                            typeof BillboardBatch.prototype.method_870
                    )(
                        this.field_259,
                        var1,
                        this.field_1083,
                        this.field_1084,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_890,
                        arg9
                    );
            }
            this.field_259.method_642();
        }
        this.field_259.method_1013();
        this.field_259.method_511();
        return var8;
    }

    // 789 obf: bootstrap.bwb._ir
    method_647(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._jbq
            field_943: unknown;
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
        this.method_1022();
        if (ReflectionManager.method_803()) {
            return;
        }
        this.method_1023(arg5);
        this.method_1024(arg2, arg3);
        if (!this.method_1025(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_548);
        const var3 = var1!.method_459(EffectId.field_542);
        const var4 = var1!.method_459(EffectId.field_541);
        const var5 = var1!.method_459(EffectId.field_551);
        const var6 = var1!.method_459(EffectId.field_552);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_1092 > 0 && (arg7 === undefined || arg7 === AlphaMode.field_196);
        this.field_1082.method_444();
        this.field_1084.method_444();
        if (var2) {
            return;
        } else if (var3) {
            this.method_1026(var7);
        } else if (var4) {
            this.method_1027(var7, arg6, arg9);
        } else if (var5) {
            this.method_1028(var7);
        } else if (var6) {
            this.method_1029(var7, arg6, arg9);
        } else {
            this.method_1030(var7, arg6, arg9);
            if (this.field_259.method_1012()) {
                this.field_1082.enable(EffectType.field_541);
            }
        }

        if (arg0.isDrawGathering(arg0.field_1093)) {
            this.method_1031(arg0, var7, arg0.field_1093, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1093 !== RenderPassType.field_552 && arg0.isDrawGathering(RenderPassType.field_552)) {
            this.field_1082.method_444();
            this.field_1084.method_444();
            this.method_1029(var7, arg6, arg9);
            this.method_1031(arg0, var7, RenderPassType.field_552, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1093 !== RenderPassType.field_551 && arg0.isDrawGathering(RenderPassType.field_551)) {
            this.field_1082.method_444();
            this.field_1084.method_444();
            this.method_1028(var7);
            this.method_1031(arg0, var7, RenderPassType.field_551, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1093 !== RenderPassType.field_541 && arg0.isDrawGathering(RenderPassType.field_541)) {
            var7 = false;
            this.field_1082.method_444();
            this.field_1084.method_444();
            this.method_1027(var7, arg6, arg9);
            this.method_1031(arg0, var7, RenderPassType.field_541, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_259.method_1013();
    }

    // 789 obf: bootstrap.bwb._brh
    method_1031(
        arg0: DrawableQueueManager,
        arg1: boolean,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._jbq
            field_943: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: number[],
        arg7: unknown,
        arg8: unknown
    ): void {
        const var1 = EffectManager.method_715();
        const var2 = EffectListPool.allocate();
        var2.method_444();
        this.field_1082.method_445(var2);
        for (let var3: number | undefined = this.field_1090; var3! < this.field_1091!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].method_647 as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        method_592: () => unknown;
                        method_1012: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        method_641: () => void;
                        method_642: () => void;
                        method_1013: () => void;
                        method_511: () => void;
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
                    arg11: { method_977: () => boolean } | undefined,
                    arg12: typeof arg8
                ) => unknown) &
                    typeof GeometryBatch.prototype.method_647
            )(
                arg0,
                this.field_259,
                var1,
                this.field_1081,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_890,
                arg8
            );
            arg0.method_1034(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.method_444();
            this.field_1084.method_445(var5);
            for (let var6: number | undefined = 0; var6 < this.field_1092; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].method_647 as (
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            method_592: () => unknown;
                            method_1012: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_641: () => void;
                            method_642: () => void;
                            method_1013: () => void;
                            method_511: () => void;
                        },
                        arg4_2: typeof var1,
                        arg5: unknown,
                        arg6_2: typeof var5,
                        arg7: typeof arg3,
                        arg8_2: typeof arg4,
                        arg9: TextureAtlasesInfo | undefined,
                        arg10: typeof arg6,
                        arg11: { method_977: () => boolean } | undefined,
                        arg12: typeof arg8
                    ) => unknown
                )(
                    arg0,
                    true,
                    false,
                    this.field_259,
                    var1,
                    this.field_1083,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_890,
                    arg8
                );
                arg0.method_1034(arg2, var7);
            }
        }
    }

    // 789 obf: bootstrap.bwb._tfi
    method_1032(
        arg0: {
            // 789 obf: bootstrap._sxq
            method_1009: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 789 obf: bootstrap._gen
                  method_867: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_879) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_923()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_920();
            const var8 = var5.method_921();
            const var9 = var5.method_922();
            vec3.set(var7.field_927, field_4865);
            vec3.set(var8.field_927, field_4866);
            vec3.set(var9.field_927, field_4867);
            if (arg2 !== undefined) {
                if (var7.field_587 !== undefined) {
                    var1 = arg2.method_867(null, var7.field_587, field_4871);
                    mat4.method_420(var1 as number[] | Float32Array<ArrayBufferLike>, field_4865);
                }
                if (var8.field_587 !== undefined) {
                    if (var8.field_587 === var7.field_587) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_867(null, var8.field_587, field_4871);
                    }
                    mat4.method_420(var2 as number[] | Float32Array<ArrayBufferLike>, field_4866);
                }
                if (var9.field_587 !== undefined) {
                    if (var9.field_587 === var7.field_587) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_867(null, var9.field_587, field_4871);
                    }
                    mat4.method_420(var3 as number[] | Float32Array<ArrayBufferLike>, field_4867);
                }
            }
            mat4.method_414(arg1, field_4865);
            mat4.method_414(arg1, field_4866);
            mat4.method_414(arg1, field_4867);
            arg0.method_1009(this.particleEmitter[var4], field_4865, field_4866, field_4867, arg4);
        }
    }

    // 789 obf: bootstrap.bwb._tfj
    method_1033(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.method_205();
    }

    // 789 obf: bootstrap.bwb._bch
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
        if (this.field_1087) {
            throw new Error('1194 ');
        }
        if (this.field_236) {
            throw new Error('1195 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_4337(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.field_714!.serialize()
        };
        for (let var2 = 0; var2 < this.field_1088; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_1092; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 789 obf: bootstrap.bwb._fyf
    method_209(arg0: {
        // 789 obf: bootstrap._gfd
        method_187: (arg0: number) => void;

        // 789 obf: bootstrap._gfe
        method_186: (arg0: number) => void;

        // 789 obf: bootstrap._iuv
        method_196: (arg0: number) => void;

        // 789 obf: bootstrap._ivi
        method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 789 obf: bootstrap._ivb
        method_285: (arg0: number) => void;
    }): void {
        if (this.field_1087) {
            throw new Error('1196 ');
        }
        if (this.field_236) {
            throw new Error('1197 ');
        }
        arg0.method_187(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            this.geometryBatches![var1].method_209(arg0);
        }
        arg0.method_187(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_1092; var2++) {
            this.billboardBatches![var2].method_209(arg0);
        }
        if (this.particleEmitter !== undefined) {
            arg0.method_186(this.particleEmitter.length);
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].method_209(arg0);
            }
        } else {
            arg0.method_186(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            arg0.method_187(1);
            this.textureAtlasesInfo.method_209(arg0, false, false);
        } else {
            arg0.method_187(0);
        }
        this.field_714!.method_209(arg0);
    }

    // 789 obf: bootstrap.bwb._jc
    method_135(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_135();
        }
        for (let var1 = 0; var1 < this.field_1088; var1++) {
            (
                this.geometryBatches![var1].method_135 as ((arg0: {
                    method_592: () => unknown;
                    method_1012: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_641: () => void;
                    method_642: () => void;
                    method_1013: () => void;
                    method_511: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_135
            )(this.field_259);
        }
        for (let var2 = 0; var2 < this.field_1092; var2++) {
            (
                this.billboardBatches![var2].method_135 as ((arg0: {
                    method_592: () => unknown;
                    method_1012: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_641: () => void;
                    method_642: () => void;
                    method_1013: () => void;
                    method_511: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_135
            )(this.field_259);
        }
        this.particleEmitter = undefined;
        this.field_236 = true;
    }

    // 789 obf: bootstrap.bwb._bnu
    method_163(): number {
        if (this.field_1087) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_1088; var2++) {
                var1 += this.geometryBatches![var2].method_880();
            }
            for (let var3 = 0; var3 < this.field_1092; var3++) {
                var1 += this.billboardBatches![var3].method_880();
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
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: bootstrap.bwb.o
method_4334 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_1088);
    this.field_1089 = this.method_1018(this.geometryBatches, var1, this.field_1088);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_1088; var2++) {
        if (this.geometryBatches[var2].method_879()) {
            this.method_879 = true;
            break;
        }
    }
    if (!this.method_879) {
        for (let var3 = 0; var3 < this.field_1092; var3++) {
            if (this.billboardBatches![var3].method_879()) {
                this.method_879 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_36 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_219
    );
};

// 789 obf: bootstrap.bwb.d
method_4335 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 789 obf: bootstrap._fxt
        method_409: () => number;

        // 789 obf: bootstrap._jix
        method_992: (arg0: number) => number;

        // 789 obf: bootstrap._jiz
        method_993: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjd
        method_994: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjf
        method_995: (arg0: number) => unknown;

        // 789 obf: bootstrap._jjh
        method_996: (arg0: number) => unknown;

        // 789 obf: bootstrap._jja
        method_997: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jha
        method_403: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._jjc
        method_998: (arg0: number) => unknown;

        // 789 obf: bootstrap._jih
        method_410: () => number;

        // 789 obf: bootstrap._jij
        method_999: (arg0: number) => number;

        // 789 obf: bootstrap._jim
        method_1000: (arg0: number) => number;

        // 789 obf: bootstrap._jip
        method_1001: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jiq
        method_1002: (arg0: number, arg1: number) => unknown;

        // 789 obf: bootstrap._jga
        method_384: () => number;

        // 789 obf: bootstrap._jfo
        method_383: () => number;

        // 789 obf: bootstrap._jhg
        method_400: (arg0: number) => number;

        // 789 obf: bootstrap._jfw
        method_395: (arg0: number, arg1: unknown[]) => unknown;

        // 789 obf: bootstrap._bbu
        method_408: (arg0: number) => unknown;

        // 789 obf: bootstrap._jhc
        method_393: (arg0: number) => unknown;

        // 789 obf: bootstrap._jkc
        method_401: (arg0: {
            method_935: () => boolean;
            method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_1079 = arg0;

    if (!MaterialManager.method_140() || !BillboardManager.method_935()) {
        this.field_1077 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_1092 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_409();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_861(arg0.method_992(var4));
        const var6 = MaterialManager.method_141(var5!.method_735());
        if (var5!.method_760()) {
            var2[arg0.method_993(var4) as number] = true;
        }
        const var7 = arg0.method_994(var4);
        var1 = arg0.method_995(var4);
        const var8 = arg0.method_996(var4);
        const var9 = (class_135 as ((arg0: unknown) => class_135) & typeof class_135)({
            field_1031: var5,
            vertexA: arg0.method_997(var4, 0),
            vertexB: arg0.method_997(var4, 1),
            vertexC: arg0.method_997(var4, 2),
            field_1032: arg0.method_403(arg0.method_993(var4)),
            field_587: var7,
            field_1034: var1,
            field_1035: var8,
            field_1033: arg0.method_998(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_1092; var11++) {
            var10 = (
                this.billboardBatches[var11].method_883 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_883
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_1092] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_1092].method_883 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_883
            )(var9, var6, var7, var1, var8);
            this.field_1092++;
        }
    }
    const var12 = arg0.method_410();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_999(var13);
            const var15 = ParticleManager.method_774(var14);
            if (var15.method_760()) {
                var2[arg0.method_1000(var13)] = true;
            }
            const var16 = {
                field_927: arg0.method_1001(var13, 0),
                field_587: arg0.method_1002(var13, 0)
            };
            const var17 = {
                field_927: arg0.method_1001(var13, 1),
                field_587: arg0.method_1002(var13, 1)
            };
            const var18 = {
                field_927: arg0.method_1001(var13, 2),
                field_587: arg0.method_1002(var13, 2)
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
    const var21 = arg0.method_384();
    const var22 = arg0.method_383();
    for (let var23 = 0; var23 < var21; var23++) {
        if (var2[var23] === true) {
            continue;
        }
        let var24: unknown = undefined;
        const var25 = arg0.method_400(var23);
        if (var25 !== undefined) {
            var24 = MaterialManager.method_141(var25);
        }
        const var26 = arg0.method_395(var23, field_4872);
        var1 = arg0.method_408(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_393(var23)) {
            var27 = AlphaMode.field_196;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_983 as (
                    arg0: number,
                    arg1: typeof var24,
                    arg2: number[] | undefined,
                    arg3: typeof var1,
                    arg4: typeof var27
                ) => boolean
            )(var23, var24, var26 as number[] | undefined, var1, var27);
            if (var28) {
                break;
            }
        }
        if (!var28) {
            if (var24 !== undefined) {
                var20[var19] = new (
                    GeometryBatch as (new (arg0: typeof var24, arg1: undefined, arg2: typeof var27) => GeometryBatch) & typeof GeometryBatch
                )(var24, undefined, var27);
            } else {
                var20[var19] = new GeometryBatch(undefined, true, var27);
            }
            if (!(var20[var19].method_983 as (arg0: number, arg1: typeof var24, arg2: number[] | undefined, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26 as number[] | undefined, var1, var27)) {
                throw new Error('1188 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_401 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_401>) & typeof arg0.method_401
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.method_550(var30 as number[]) as TextureAtlasesInfo | undefined;
    }
    this.field_1088 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_1088);
    this.field_1089 = (
        this.method_1018 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_1018
    )(var20, this.geometryBatches, this.field_1088, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_1072: number[]; field_1073: number }>(var22);
    for (let var33 = 0; var33 < this.field_1088; var33++) {
        (
            this.geometryBatches[var33].method_985 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_985
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_1072[0] /= var35.field_1073;
            var35.field_1072[1] /= var35.field_1073;
            var35.field_1072[2] /= var35.field_1073;
            vec3.normalize(var35.field_1072);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_1088; var38++) {
        (
            this.geometryBatches[var38].method_884 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_884
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_1092; var39++) {
        (
            this.billboardBatches[var39].method_884 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_884
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.field_714 = AABB(var36, var37) as {
        method_526: (arg0: unknown) => void;
        method_525: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_522: () => Float32Array;
        getHeight: () => number;
        method_528: () => unknown;
        serialize: () => unknown;
        method_209: (arg0: {
            // 789 obf: bootstrap._gfd
            method_187: (arg0: number) => void;

            // 789 obf: bootstrap._gfe
            method_186: (arg0: number) => void;

            // 789 obf: bootstrap._iuv
            method_196: (arg0: number) => void;

            // 789 obf: bootstrap._ivi
            method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 789 obf: bootstrap._ivb
            method_285: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.field_714!.method_525(var41.method_920().field_927);
            this.field_714!.method_525(var41.method_921().field_927);
            this.field_714!.method_525(var41.method_922().field_927);
        }
    }
    this.aabbUpdated = true;
    if (this.field_259 !== undefined) {
        this.method_182(true);
    }
    var31 = undefined;
    (var32 as { field_1072: number[]; field_1073: number }[] | undefined) = undefined;
    this.field_1078 = true;
};

// 789 obf: bootstrap.bwb.k
method_4336 = (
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
    if (arg0 === HillChange.field_559) {
        return arg7 + arg2(arg6, arg8);
    } else if (arg0 === HillChange.field_560) {
        const var1 = (arg7 * 65535) / arg4;
        if (var1 < arg1) {
            return arg7 + (arg2(arg6, arg8) * (arg1 - var1)) / arg1;
        } else {
            return arg7;
        }
    } else if (arg0 === HillChange.field_562) {
        const var2 = arg3(arg6, arg8);
        if (var2 === undefined) {
            return arg7;
        } else {
            return arg7 + var2 - arg5;
        }
    } else if (arg0 === HillChange.field_563) {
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

// 789 obf: bootstrap.bwb.n
method_4337 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 789 obf: bootstrap.bwb.g
method_4338 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 789 obf: bootstrap.bwb
export const ModelRT7 = ModelRT7Impl as {
    new (
        arg0?: Model,
        arg1?:
            | {
                  // 789 obf: bootstrap._fxt
                  method_409: () => number;

                  // 789 obf: bootstrap._jix
                  method_992: (arg0: number) => number;

                  // 789 obf: bootstrap._jiz
                  method_993: (arg0: number) => unknown;

                  // 789 obf: bootstrap._jjd
                  method_994: (arg0: number) => unknown;

                  // 789 obf: bootstrap._jjf
                  method_995: (arg0: number) => unknown;

                  // 789 obf: bootstrap._jjh
                  method_996: (arg0: number) => unknown;

                  // 789 obf: bootstrap._jja
                  method_997: (arg0: number, arg1: number) => unknown;

                  // 789 obf: bootstrap._jha
                  method_403: (arg0: unknown) => unknown;

                  // 789 obf: bootstrap._jjc
                  method_998: (arg0: number) => unknown;

                  // 789 obf: bootstrap._jih
                  method_410: () => number;

                  // 789 obf: bootstrap._jij
                  method_999: (arg0: number) => number;

                  // 789 obf: bootstrap._jim
                  method_1000: (arg0: number) => number;

                  // 789 obf: bootstrap._jip
                  method_1001: (arg0: number, arg1: number) => unknown;

                  // 789 obf: bootstrap._jiq
                  method_1002: (arg0: number, arg1: number) => unknown;

                  // 789 obf: bootstrap._jga
                  method_384: () => number;

                  // 789 obf: bootstrap._jfo
                  method_383: () => number;

                  // 789 obf: bootstrap._jhg
                  method_400: (arg0: number) => number;

                  // 789 obf: bootstrap._jfw
                  method_395: (arg0: number, arg1: unknown[]) => unknown;

                  // 789 obf: bootstrap._bbu
                  method_408: (arg0: number) => unknown;

                  // 789 obf: bootstrap._jhc
                  method_393: (arg0: number) => unknown;

                  // 789 obf: bootstrap._jkc
                  method_401: (arg0: {
                      method_935: () => boolean;
                      method_861: (arg0: number) => { method_735: () => unknown; method_760: () => unknown };
                  }) => unknown;
              }
            | ModelRaw_,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 789 obf: bootstrap._tel
            method_1003: () => unknown;

            // 789 obf: bootstrap._tej
            method_1004: () => { serialize: () => unknown };

            // 789 obf: bootstrap._ftq
            method_1005: () => unknown;

            // 789 obf: bootstrap._ter
            method_1006: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 789 obf: bootstrap._tes
            method_1007: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 789 obf: bootstrap._teo
            method_1008: () => ModelParticleSource[] | undefined;
        },
        arg5?: ModelRT7[],
        arg6?: {
            // 789 obf: bootstrap._bnm
            textureAtlasesInfo: unknown;
            // 789 obf: bootstrap._tfl
            modelBounds: unknown;
            // 789 obf: bootstrap._tdy
            geometryBatches: unknown[];
            // 789 obf: bootstrap._ted
            billboardBatches: unknown[];
            // 789 obf: bootstrap._jeu
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ): ModelRT7;
    readonly prototype: ModelRT7;
};
