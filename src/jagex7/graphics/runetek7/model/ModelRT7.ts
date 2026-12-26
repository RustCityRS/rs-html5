import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';

import type { Packet } from '../../../bytepacking/Packet';
import type { ModelRaw_ } from './ModelRaw';
import type { class_55 } from '../../../unidentified/class_55';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { Model } from '../../runetek5/model/Model';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';
import { class_4 } from '../../../unidentified/class_4';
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

// 831 obf: bootstrap.bdl
export type ModelRT7 = ModelRT7Impl;

// 831 obf: bootstrap.bdl.d
let method_4414: (this: ModelRT7) => void;
// 831 obf: bootstrap.bdl.e
let method_4415: (
    this: ModelRT7,
    arg0: {
        // 831 obf: bootstrap._gbo
        method_330: () => number;

        // 831 obf: bootstrap._jtq
        method_1011: (arg0: number) => number;

        // 831 obf: bootstrap._jtr
        method_1012: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtv
        method_1013: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtw
        method_1014: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtx
        method_1015: (arg0: number) => unknown;

        // 831 obf: bootstrap._jts
        method_1016: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jrx
        method_324: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._jtu
        method_1017: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtb
        method_331: () => number;

        // 831 obf: bootstrap._jtc
        method_1018: (arg0: number) => number;

        // 831 obf: bootstrap._jtf
        method_1019: (arg0: number) => number;

        // 831 obf: bootstrap._jti
        method_1020: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jtk
        method_1021: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jrc
        method_305: () => number;

        // 831 obf: bootstrap._jqo
        method_304: () => number;

        // 831 obf: bootstrap._jsc
        method_321: (arg0: number) => number;

        // 831 obf: bootstrap._jqy
        method_316: (arg0: number, arg1: unknown[]) => unknown;

        // 831 obf: bootstrap._bcx
        method_329: (arg0: number) => unknown;

        // 831 obf: bootstrap._jrz
        method_314: (arg0: number) => unknown;

        // 831 obf: bootstrap._jup
        method_322: (arg0: {
            method_674: () => boolean;
            method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 831 obf: bootstrap.bdl.n
let method_4416: (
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
// 831 obf: bootstrap.bdl.q
let method_4417: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 831 obf: bootstrap.bdl.i
let method_4418: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// Candidate method: _bpa = getVboMemoryUsage
// Candidate method: _bre = uploadState
// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.bdl.m
const field_5000 = 1;
// 831 obf: bootstrap.bdl.o
const field_5001 = 2;
// 831 obf: bootstrap.bdl.g
const field_5002 = 3;
// 831 obf: bootstrap.bdl.k
const field_5003 = new Float32Array(3);
// 831 obf: bootstrap.bdl.t
const field_5004 = new Float32Array(3);
// 831 obf: bootstrap.bdl.r
const field_5005 = new Float32Array(3);
// 831 obf: bootstrap.bdl.j
const field_5006 = new Float32Array(4);
// 831 obf: bootstrap.bdl.s
const field_5007 = new Float32Array(4);
// 831 obf: bootstrap.bdl.b
const field_5008 = mat4.create();
// 831 obf: bootstrap.bdl.h
const field_5009 = mat4.create();
// 831 obf: bootstrap.bdl.a
const field_5010 = new Array<unknown>(3);
// 831 obf: bootstrap.bdl
class ModelRT7Impl {
    // 831 obf: bootstrap.bdl._bh
    field_936: {
        method_521: () => unknown;
        method_1031: () => unknown;
        setBlendState: (arg0: boolean) => void;
        method_564: () => void;
        method_565: () => void;
        method_1032: () => void;
        method_484: () => void;
    };
    // 831 obf: bootstrap.bdl._ubq
    field_1501: boolean;
    // 831 obf: bootstrap.bdl._ubr
    field_1502: boolean;
    // 831 obf: bootstrap.bdl._ubt
    field_1503: {
        // 831 obf: bootstrap._gbo
        method_330: () => number;

        // 831 obf: bootstrap._jtq
        method_1011: (arg0: number) => number;

        // 831 obf: bootstrap._jtr
        method_1012: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtv
        method_1013: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtw
        method_1014: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtx
        method_1015: (arg0: number) => unknown;

        // 831 obf: bootstrap._jts
        method_1016: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jrx
        method_324: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._jtu
        method_1017: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtb
        method_331: () => number;

        // 831 obf: bootstrap._jtc
        method_1018: (arg0: number) => number;

        // 831 obf: bootstrap._jtf
        method_1019: (arg0: number) => number;

        // 831 obf: bootstrap._jti
        method_1020: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jtk
        method_1021: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jrc
        method_305: () => number;

        // 831 obf: bootstrap._jqo
        method_304: () => number;

        // 831 obf: bootstrap._jsc
        method_321: (arg0: number) => number;

        // 831 obf: bootstrap._jqy
        method_316: (arg0: number, arg1: unknown[]) => unknown;

        // 831 obf: bootstrap._bcx
        method_329: (arg0: number) => unknown;

        // 831 obf: bootstrap._jrz
        method_314: (arg0: number) => unknown;

        // 831 obf: bootstrap._jup
        method_322: (arg0: {
            method_674: () => boolean;
            method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
        }) => unknown;
    } | null;
    // 831 obf: bootstrap.bdl._nte
    field_1504: unknown;
    // 831 obf: bootstrap.bdl._bot
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 831 obf: bootstrap.bdl._ubu
    field_1505: unknown;
    // 831 obf: bootstrap.bdl._ubv
    field_1506: EffectList;
    // 831 obf: bootstrap.bdl._ubw
    field_1507: unknown;
    // 831 obf: bootstrap.bdl._uby
    field_1508: EffectList;
    // 831 obf: bootstrap.bdl._uca
    field_1509: boolean;
    // 831 obf: bootstrap.bdl._gzj
    aabbUpdated: boolean;
    // 831 obf: bootstrap.bdl._gzk
    field_1497: {
        method_994: (arg0: unknown) => void;
        method_993: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_990: () => Float32Array;
        getHeight: () => number;
        method_995: () => unknown;
        serialize: () => unknown;
        method_780: (arg0: {
            // 831 obf: bootstrap._gjx
            method_210: (arg0: number) => void;

            // 831 obf: bootstrap._gjz
            method_212: (arg0: number) => void;

            // 831 obf: bootstrap._jfw
            method_214: (arg0: number) => void;

            // 831 obf: bootstrap._jgj
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 831 obf: bootstrap._jge
            method_219: (arg0: number) => void;
        }) => void;
    } | null;
    // 831 obf: bootstrap.bdl._gbz
    method_853: boolean;
    // 831 obf: bootstrap.bdl._fus
    field_1354: { method_651: () => boolean } | undefined;
    // 831 obf: bootstrap.bdl._jqa
    billboard: null;
    // 831 obf: bootstrap.bdl._bom
    field_1128: null;
    // 831 obf: bootstrap.bdl._boq
    field_1510: boolean;
    // 831 obf: bootstrap.bdl._kho
    field_1021: boolean;
    // 831 obf: bootstrap.bdl._jpy
    particleEmitter: ModelParticleSource[] | undefined;
    // 831 obf: bootstrap.bdl._ucc
    field_1511: number;
    // 831 obf: bootstrap.bdl._ucd
    field_1512: number | undefined;
    // 831 obf: bootstrap.bdl._ucf
    geometryBatches: GeometryBatch[] | undefined;
    // 831 obf: bootstrap.bdl._uch
    field_1513: number | undefined;
    // 831 obf: bootstrap.bdl._ucj
    field_1514: number | undefined;
    // 831 obf: bootstrap.bdl._uck
    field_1515: number;
    // 831 obf: bootstrap.bdl._ucm
    billboardBatches: BillboardBatch[] | undefined;
    // 831 obf: bootstrap.cad._eyf
    method_178!: typeof RenderResource.prototype.method_178;
    // 831 obf: bootstrap.cad._fxa
    method_181!: typeof RenderResource.prototype.method_181;
    // 831 obf: bootstrap.cad._khq
    method_417!: typeof RenderResource.prototype.method_417;
    // 831 obf: bootstrap.cad._khr
    method_418!: typeof RenderResource.prototype.method_418;
    // 831 obf: bootstrap.cad._khs
    method_419!: typeof RenderResource.prototype.method_419;
    // 831 obf: bootstrap.cad._elq
    method_180!: typeof RenderResource.prototype.method_180;
    // 831 obf: bootstrap.cad._khl
    field_1018: number | undefined;
    // 831 obf: bootstrap.cad._khm
    field_1019!: number;
    // 831 obf: bootstrap.cad._fwc
    field_1020!: number;

    // 831 obf: bootstrap.bdl.<init>
    constructor(
        arg0?: {
            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => number;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtv
            method_1013: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtw
            method_1014: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jts
            method_1016: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrx
            method_324: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => number;

            // 831 obf: bootstrap._jtf
            method_1019: (arg0: number) => number;

            // 831 obf: bootstrap._jti
            method_1020: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jtk
            method_1021: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => number;

            // 831 obf: bootstrap._jqy
            method_316: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;

            // 831 obf: bootstrap._jrz
            method_314: (arg0: number) => unknown;

            // 831 obf: bootstrap._jup
            method_322: (arg0: {
                method_674: () => boolean;
                method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => number;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtv
            method_1013: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtw
            method_1014: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jts
            method_1016: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrx
            method_324: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => number;

            // 831 obf: bootstrap._jtf
            method_1019: (arg0: number) => number;

            // 831 obf: bootstrap._jti
            method_1020: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jtk
            method_1021: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => number;

            // 831 obf: bootstrap._jqy
            method_316: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;

            // 831 obf: bootstrap._jrz
            method_314: (arg0: number) => unknown;

            // 831 obf: bootstrap._jup
            method_322: (arg0: {
                method_674: () => boolean;
                method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
            }) => unknown;
        },
        arg2?: typeof RT7Core,
        arg3?: unknown,
        arg4?: {
            // 831 obf: bootstrap._ucv
            method_1022: () => unknown;

            // 831 obf: bootstrap._uct
            method_1023: () => { serialize: () => unknown };

            // 831 obf: bootstrap._fxu
            method_1024: () => unknown;

            // 831 obf: bootstrap._udc
            method_1025: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: bootstrap._ude
            method_1026: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: bootstrap._ucy
            method_1027: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1024: () => unknown;
            method_1023: () => unknown;
            method_1027: () => ModelParticleSource[] | undefined;
            method_1025: () => unknown[];
            method_1029: () => number | undefined;
            method_1026: () => unknown[];
        }[],
        arg6?: {
            // 831 obf: bootstrap._bot
            textureAtlasesInfo: unknown;
            // 831 obf: bootstrap._ueb
            modelBounds: unknown;
            // 831 obf: bootstrap._ucf
            geometryBatches: unknown[];
            // 831 obf: bootstrap._ucm
            billboardBatches: unknown[];
            // 831 obf: bootstrap._jpy
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ) {
        this.field_936 = arg2 as {
            method_521: () => unknown;
            method_1031: () => unknown;
            setBlendState: (arg0: boolean) => void;
            method_564: () => void;
            method_565: () => void;
            method_1032: () => void;
            method_484: () => void;
        };
        this.field_1501 = true;
        this.field_1502 = false;
        this.field_1503 = null;
        this.field_1504 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_1505 = undefined;
        this.field_1506 = new EffectList();
        this.field_1507 = undefined;
        this.field_1508 = new EffectList();
        this.field_1509 = false;
        this.aabbUpdated = false;
        this.field_1497 = null;
        this.method_853 = false;
        this.field_1354 = undefined;
        this.billboard = null;
        this.field_1128 = null;
        this.field_1510 = false;
        this.field_1021 = false;
        this.particleEmitter = undefined;
        this.field_1511 = 0;
        this.field_1512 = undefined;
        this.geometryBatches = undefined;
        this.field_1513 = 0;
        this.field_1514 = 0;
        this.field_1515 = 0;
        this.billboardBatches = undefined;
        this.method_21(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 831 obf: bootstrap.bdl._bg
    method_21(
        arg0?: {
            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => number;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtv
            method_1013: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtw
            method_1014: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jts
            method_1016: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrx
            method_324: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => number;

            // 831 obf: bootstrap._jtf
            method_1019: (arg0: number) => number;

            // 831 obf: bootstrap._jti
            method_1020: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jtk
            method_1021: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => number;

            // 831 obf: bootstrap._jqy
            method_316: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;

            // 831 obf: bootstrap._jrz
            method_314: (arg0: number) => unknown;

            // 831 obf: bootstrap._jup
            method_322: (arg0: {
                method_674: () => boolean;
                method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => number;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtv
            method_1013: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtw
            method_1014: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jts
            method_1016: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrx
            method_324: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => number;

            // 831 obf: bootstrap._jtf
            method_1019: (arg0: number) => number;

            // 831 obf: bootstrap._jti
            method_1020: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jtk
            method_1021: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => number;

            // 831 obf: bootstrap._jqy
            method_316: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;

            // 831 obf: bootstrap._jrz
            method_314: (arg0: number) => unknown;

            // 831 obf: bootstrap._jup
            method_322: (arg0: {
                method_674: () => boolean;
                method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 831 obf: bootstrap._ucv
            method_1022: () => unknown;

            // 831 obf: bootstrap._uct
            method_1023: () => { serialize: () => unknown };

            // 831 obf: bootstrap._fxu
            method_1024: () => unknown;

            // 831 obf: bootstrap._udc
            method_1025: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: bootstrap._ude
            method_1026: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: bootstrap._ucy
            method_1027: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1024: () => unknown;
            method_1023: () => unknown;
            method_1027: () => ModelParticleSource[] | undefined;
            method_1025: () => unknown[];
            method_1029: () => number | undefined;
            method_1026: () => unknown[];
        }[],
        arg6?: {
            // 831 obf: bootstrap._bot
            textureAtlasesInfo: unknown;
            // 831 obf: bootstrap._ueb
            modelBounds: unknown;
            // 831 obf: bootstrap._ucf
            geometryBatches: unknown[];
            // 831 obf: bootstrap._ucm
            billboardBatches: unknown[];
            // 831 obf: bootstrap._jpy
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void;
    method_21(
        this: ModelRT7,
        arg0?: {
            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => number;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtv
            method_1013: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtw
            method_1014: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jts
            method_1016: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrx
            method_324: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => number;

            // 831 obf: bootstrap._jtf
            method_1019: (arg0: number) => number;

            // 831 obf: bootstrap._jti
            method_1020: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jtk
            method_1021: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => number;

            // 831 obf: bootstrap._jqy
            method_316: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;

            // 831 obf: bootstrap._jrz
            method_314: (arg0: number) => unknown;

            // 831 obf: bootstrap._jup
            method_322: (arg0: {
                method_674: () => boolean;
                method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => number;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtv
            method_1013: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtw
            method_1014: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jts
            method_1016: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrx
            method_324: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => number;

            // 831 obf: bootstrap._jtf
            method_1019: (arg0: number) => number;

            // 831 obf: bootstrap._jti
            method_1020: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jtk
            method_1021: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => number;

            // 831 obf: bootstrap._jqy
            method_316: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;

            // 831 obf: bootstrap._jrz
            method_314: (arg0: number) => unknown;

            // 831 obf: bootstrap._jup
            method_322: (arg0: {
                method_674: () => boolean;
                method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 831 obf: bootstrap._ucv
            method_1022: () => unknown;

            // 831 obf: bootstrap._uct
            method_1023: () => { serialize: () => unknown };

            // 831 obf: bootstrap._fxu
            method_1024: () => unknown;

            // 831 obf: bootstrap._udc
            method_1025: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: bootstrap._ude
            method_1026: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: bootstrap._ucy
            method_1027: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1024: () => unknown;
            method_1023: () => unknown;
            method_1027: () => ModelParticleSource[] | undefined;
            method_1025: () => unknown[];
            method_1029: () => number | undefined;
            method_1026: () => unknown[];
        }[],
        arg6?: {
            // 831 obf: bootstrap._bot
            textureAtlasesInfo: unknown;
            // 831 obf: bootstrap._ueb
            modelBounds: unknown;
            // 831 obf: bootstrap._ucf
            geometryBatches: unknown[];
            // 831 obf: bootstrap._ucm
            billboardBatches: unknown[];
            // 831 obf: bootstrap._jpy
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_4415.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_4415.call(this, arg1);
            }

            method_4414.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_4415.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_4415.call(this, arg1, arg3);
            }

            method_4414.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.field_1497 = (AABB as ((arg0: { serializedModel: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                serializedModel: arg6.modelBounds
            }) as {
                method_994: (arg0: unknown) => void;
                method_993: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_990: () => Float32Array;
                getHeight: () => number;
                method_995: () => unknown;
                serialize: () => unknown;
                method_780: (arg0: {
                    // 831 obf: bootstrap._gjx
                    method_210: (arg0: number) => void;

                    // 831 obf: bootstrap._gjz
                    method_212: (arg0: number) => void;

                    // 831 obf: bootstrap._jfw
                    method_214: (arg0: number) => void;

                    // 831 obf: bootstrap._jgj
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jge
                    method_219: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_1511 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1511);
            for (let var1 = 0; var1 < this.field_1511; var1++) {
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
            this.field_1515 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1515);
            for (let var2 = 0; var2 < this.field_1515; var2++) {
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
                            // 831 obf: bootstrap._nzf
                            emitterId?: number;
                            // 831 obf: bootstrap._bqf
                            vertexA?: unknown;
                            // 831 obf: bootstrap._bqg
                            vertexB?: unknown;
                            // 831 obf: bootstrap._bqi
                            vertexC?: unknown;
                            // 831 obf: bootstrap._gbl
                            batchGroupId?: number;
                            // 831 obf: bootstrap._nti
                            field_1331?: Packet;
                        }
                    );
                }
            }
            method_4414.call(this);
        } else if (arg7 !== undefined) {
            this.field_1511 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_1511);
            for (let var4 = 0; var4 < this.field_1511; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_1515 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_1515);
            for (let var5 = 0; var5 < this.field_1515; var5++) {
                this.billboardBatches[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
            }
            const var6 = arg7.method_226();
            if (var6 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    this.particleEmitter[var7] = new ModelParticleSource({ field_1331: arg7 });
                }
            }
            const var8 = arg7.g1() === 1;
            if (var8) {
                this.textureAtlasesInfo = TextureAtlasesInfo({
                    field_1331: arg7,
                    field_1332: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_1511; var9++) {
                        (this.geometryBatches[var9].method_860 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_1515; var10++) {
                        (this.billboardBatches[var10].method_860 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.method_833();
                }
            }
            this.field_1497 = AABB({
                field_1331: arg7
            }) as {
                method_994: (arg0: unknown) => void;
                method_993: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_990: () => Float32Array;
                getHeight: () => number;
                method_995: () => unknown;
                serialize: () => unknown;
                method_780: (arg0: {
                    // 831 obf: bootstrap._gjx
                    method_210: (arg0: number) => void;

                    // 831 obf: bootstrap._gjz
                    method_212: (arg0: number) => void;

                    // 831 obf: bootstrap._jfw
                    method_214: (arg0: number) => void;

                    // 831 obf: bootstrap._jgj
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jge
                    method_219: (arg0: number) => void;
                }) => void;
            } | null;
            method_4414.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_1022()) {
                throw new Error('765 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_1023().serialize()
            );
            this.field_1497 = AABB(arg4.method_1024() as Float32Array<ArrayBufferLike>) as {
                method_994: (arg0: unknown) => void;
                method_993: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_990: () => Float32Array;
                getHeight: () => number;
                method_995: () => unknown;
                serialize: () => unknown;
                method_780: (arg0: {
                    // 831 obf: bootstrap._gjx
                    method_210: (arg0: number) => void;

                    // 831 obf: bootstrap._gjz
                    method_212: (arg0: number) => void;

                    // 831 obf: bootstrap._jfw
                    method_214: (arg0: number) => void;

                    // 831 obf: bootstrap._jgj
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jge
                    method_219: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_1025();
            this.field_1511 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1511);
            for (let var12 = 0; var12 < this.field_1511; var12++) {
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
            const var13 = arg4.method_1026();
            this.field_1515 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1515);
            for (let var14 = 0; var14 < this.field_1515; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_1027();
            if (var15 !== undefined) {
                this.particleEmitter = method_4418(var15);
            }
            method_4414.call(this);
        } else if (arg5 !== undefined) {
            this.geometryBatches = new Array<GeometryBatch>(0);
            this.billboardBatches = new Array<BillboardBatch>(0);
            this.field_1497 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                method_994: (arg0: unknown) => void;
                method_993: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_990: () => Float32Array;
                getHeight: () => number;
                method_995: () => unknown;
                serialize: () => unknown;
                method_780: (arg0: {
                    // 831 obf: bootstrap._gjx
                    method_210: (arg0: number) => void;

                    // 831 obf: bootstrap._gjz
                    method_212: (arg0: number) => void;

                    // 831 obf: bootstrap._jfw
                    method_214: (arg0: number) => void;

                    // 831 obf: bootstrap._jgj
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jge
                    method_219: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 831 obf: bootstrap._fxu
                    method_1024: () => unknown;

                    // 831 obf: bootstrap._uct
                    method_1023: () => unknown;

                    // 831 obf: bootstrap._ucy
                    method_1027: () => ModelParticleSource[] | undefined;

                    // 831 obf: bootstrap._udc
                    method_1025: () => unknown[];

                    // 831 obf: bootstrap._ucr
                    method_1029: () => number | undefined;

                    // 831 obf: bootstrap._ude
                    method_1026: () => unknown[];
                } = arg5[var17];
                this.field_1497!.method_994(var18.method_1024());
                (this.textureAtlasesInfo.method_831 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_831)(
                    var18.method_1023()
                );
                const var19 = var18.method_1027();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_1025();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_855 as ((arg0: typeof var22) => boolean) & typeof var25.method_855)(var22)) {
                            continue;
                        }
                        (var25.method_852 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_852)(
                            var22,
                            var18.method_1029()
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_1029())
                        );
                        this.field_1511++;
                    }
                }
                const var26 = var18.method_1026();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_855 as ((arg0: typeof var28) => boolean) & typeof var31.method_855)(var28)) {
                            continue;
                        }
                        (var31.method_852 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_852)(
                            var28,
                            var18.method_1029()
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
                            )(undefined, var28, undefined, var18.method_1029())
                        );
                        this.field_1515++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32].method_856();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33].method_856();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 831 obf: bootstrap._fxu
                        method_1024: () => unknown;

                        // 831 obf: bootstrap._uct
                        method_1023: () => unknown;

                        // 831 obf: bootstrap._ucy
                        method_1027: () => ModelParticleSource[] | undefined;

                        // 831 obf: bootstrap._udc
                        method_1025: () => unknown[];

                        // 831 obf: bootstrap._ucr
                        method_1029: () => number | undefined;

                        // 831 obf: bootstrap._ude
                        method_1026: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_1027();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_1029();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.method_773();
            method_4414.call(this);
        } else {
            throw new Error('766 ');
        }
    }

    // 831 obf: bootstrap.bdl._ucp
    method_1030(arg0: typeof RT7Core): void;
    method_1030(this: ModelRT7, arg0: typeof RT7Core): void {
        this.field_936 = arg0;
    }

    // 831 obf: bootstrap.bdl._ucr
    method_1029(): unknown {
        return this.field_1504;
    }

    // 831 obf: bootstrap.bdl._uct
    method_1023(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 831 obf: bootstrap.bdl._fxu
    method_1024(): unknown {
        return this.field_1497;
    }

    // 831 obf: bootstrap.bdl._ucv
    method_1022(): boolean {
        return this.field_1510;
    }

    // 831 obf: bootstrap.bdl._ucw
    method_1033(): boolean {
        return this.field_1021;
    }

    // 831 obf: bootstrap.bdl._ucy
    method_1027(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 831 obf: bootstrap.bdl._uda
    method_1034(): number {
        return this.field_1511 + this.field_1515;
    }

    // 831 obf: bootstrap.bdl._udc
    method_1025(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 831 obf: bootstrap.bdl._ude
    method_1026(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 831 obf: bootstrap.bdl._udg
    method_1035(): boolean {
        return this.field_1511 + this.field_1515 === 0 && this.particleEmitter === undefined;
    }

    // 831 obf: bootstrap.bdl._udh
    method_1036(): void;
    method_1036(this: ModelRT7): void {
        this.field_1501 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_1503);
    }

    // 831 obf: bootstrap.bdl._udk
    method_1037(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => number;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtv
            method_1013: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtw
            method_1014: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jts
            method_1016: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrx
            method_324: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => number;

            // 831 obf: bootstrap._jtf
            method_1019: (arg0: number) => number;

            // 831 obf: bootstrap._jti
            method_1020: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jtk
            method_1021: (arg0: number, arg1: number) => unknown;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => number;

            // 831 obf: bootstrap._jqy
            method_316: (arg0: number, arg1: unknown[]) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;

            // 831 obf: bootstrap._jrz
            method_314: (arg0: number) => unknown;

            // 831 obf: bootstrap._jup
            method_322: (arg0: {
                method_674: () => boolean;
                method_675: (arg0: number) => { method_659: unknown; method_664: unknown };
            }) => unknown;
        }
    ): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg2; var3++) {
            const var4 = arg0![var3];
            const var5 = var4.method_717();
            if (var5 !== AlphaMode.field_1161) {
                arg1![var1++] = var4;
            } else {
                arg1![arg2 - 1 - var2++] = var4;
                if (arg3 !== undefined) {
                    (var4.method_930 as ((arg0: typeof arg3) => void) & typeof var4.method_930)(arg3);
                }
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.bdl.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1510) {
            throw new Error('768 ');
        }
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_1515; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.field_1497!.transform(arg0);
    }

    // 831 obf: bootstrap.bdl.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1510) {
            throw new Error('769 ');
        }
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            this.geometryBatches![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_1515; var2++) {
            this.billboardBatches![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.field_1497!.translate(arg0);
    }

    // 831 obf: bootstrap.bdl.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_1510) {
            throw new Error('770 ');
        }
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1515; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.method_366(arg0, field_5008);
        this.field_1497!.transform(field_5008);
    }

    // 831 obf: bootstrap.bdl._gci
    zoneAngle(arg0: number, arg1: unknown): void {
        if (this.field_1510) {
            throw new Error('771 ');
        }
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            this.geometryBatches![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1515; var2++) {
            this.billboardBatches![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4.method_168(field_5008);
        mat4.method_377(field_5008, (Math.PI * 2 * arg0) / 4);
        this.field_1497!.transform(field_5008);
    }

    // 831 obf: bootstrap.bdl._gcj
    method_859(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_1510) {
            throw new Error('772 ');
        }
        const var1 = this.field_1497!.method_990()[1];
        const var2 = this.field_1497!.getHeight();
        for (let var3 = 0; var3 < this.field_1511; var3++) {
            (
                this.geometryBatches![var3].method_859 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4416
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4416);
        }
        for (let var4 = 0; var4 < this.field_1515; var4++) {
            (
                this.billboardBatches![var4].method_859 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4416
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4416);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_863().field_1361;
                var6[1] = method_4416(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_864().field_1361;
                var7[1] = method_4416(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_865().field_1361;
                var8[1] = method_4416(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 831 obf: bootstrap.bdl._udm
    method_1038(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
                var1 = mat4.method_168();
                mat4.method_376(var1, var11);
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
                    var1 = mat4.method_168();
                }
                mat4.method_378(var1, var13);
            }
        }
        let var15 = var3 + var6;
        if (var4 + var5 > var15) {
            var15 = var4 + var5;
        }
        if (var15 !== 0) {
            field_5003[0] = field_5003[2] = 0;
            field_5003[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4.method_168();
            }
            mat4.translate(var1, field_5003);
        }
        return var1;
    }

    // 831 obf: bootstrap.bdl._udp
    method_1039(): boolean {
        if (this.field_1515 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            if (this.geometryBatches![var1].method_717() === AlphaMode.field_1161) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bdl._udq
    method_1040(): boolean {
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            if (this.geometryBatches![var1].method_717() !== AlphaMode.field_1161) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bdl._bre
    method_446(arg0?: boolean): undefined {
        if (this.field_1510 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            (
                this.geometryBatches![var1].method_446 as ((arg0: {
                    method_521: () => unknown;
                    method_1031: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_564: () => void;
                    method_565: () => void;
                    method_1032: () => void;
                    method_484: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_446
            )(this.field_936);
        }
        for (let var2 = 0; var2 < this.field_1515; var2++) {
            (
                this.billboardBatches![var2].method_446 as ((arg0: {
                    method_521: () => unknown;
                    method_1031: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_564: () => void;
                    method_565: () => void;
                    method_1032: () => void;
                    method_484: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_446
            )(this.field_936);
        }
        this.field_1510 = true;
    }

    // 831 obf: bootstrap.bdl._uds
    method_1041(): boolean | undefined {
        if (!this.field_1501) {
            this.method_1036();
        }
        if (!this.field_1501) {
            return false;
        }
    }

    // 831 obf: bootstrap.bdl._udu
    method_1042(arg0: unknown): void {
        this.field_1354 = arg0 as { method_651: () => boolean } | undefined;
        if (this.field_1354 === null || !this.method_853) {
            this.field_1354 = undefined;
        }
    }

    // 831 obf: bootstrap.bdl._udv
    method_1043(
        arg0: {
            // 831 obf: bootstrap._jmq
            field_1500: unknown;
        },
        arg1: unknown
    ): void {
        this.field_1509 = false;
        const var1 = EffectManager.method_758();
        if (var1!.method_602(EffectId.field_646)) {
            const var2 = var1!.method_144(EffectId.field_646);
            if ((var2 as { method_498: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_498(arg1, this.field_1497!.method_995(), arg0.field_1500)) {
                this.field_1509 = true;
            }
        }
    }

    // 831 obf: bootstrap.bdl._udw
    method_1044(arg0?: number, arg1?: number[]): boolean {
        this.field_1513 = 0;
        this.field_1514 = this.field_1511;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_1354 !== undefined && this.field_1354.method_651())) {
                if (arg0 !== AlphaMode.field_1161) {
                    return false;
                }
            } else if (arg0 === AlphaMode.field_1161) {
                this.field_1513 = this.field_1512;
            } else {
                this.field_1514 = this.field_1512;
            }
        }
        return true;
    }

    // 831 obf: bootstrap.bdl._bsa
    method_1045(arg0: boolean): void {
        const var1 = EffectManager.method_758();
        this.field_1505 = ShaderType.field_972;
        this.field_1506.enable(EffectType.field_681);
        if (this.field_936.method_521()) {
            this.field_1506.enable(EffectType.field_682);
        }
        if (this.field_1354 !== undefined) {
            this.field_1506.enable(EffectType.field_675);
        }
        const var2 = var1!.method_144(EffectId.field_645);
        if (var2.method_533() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_1506.enable(EffectType.field_666);
            if (this.textureAtlasesInfo.method_830()) {
                this.field_1506.enable(EffectType.field_667);
            }
        }
        if (arg0) {
            this.field_1507 = ShaderType.field_976;
            this.field_1508 = new EffectList([EffectType.field_666]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_830()) {
                this.field_1508.enable(EffectType.field_667);
            }
            if (this.field_1509) {
                this.field_1508.enable(EffectType.field_672);
            }
            if (this.field_1354 !== undefined) {
                this.field_1508.enable(EffectType.field_676);
            }
        }
    }

    // 831 obf: bootstrap.bdl._bsb
    method_1046(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_1049(arg0, arg1, arg2);
        this.field_1506.enable(EffectType.field_644);
        this.field_1508.enable(EffectType.field_644);
    }

    // 831 obf: bootstrap.bdl._bsd
    method_1047(arg0: boolean): void {
        const var1 = EffectManager.method_758();
        this.field_1505 = ShaderType.field_972;
        this.field_1506.enable(EffectType.field_680);
        this.field_1506.enable(EffectType.field_681);
        if (this.field_936.method_521()) {
            this.field_1506.enable(EffectType.field_682);
        }
        if (this.field_1354 !== undefined) {
            this.field_1506.enable(EffectType.field_675);
        }
        const var2 = var1!.method_144(EffectId.field_645);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1506.enable(EffectType.field_666);
            if (this.textureAtlasesInfo.method_830()) {
                this.field_1506.enable(EffectType.field_667);
            }
        }
        if (arg0) {
            this.field_1507 = ShaderType.field_976;
            this.field_1508 = new EffectList([EffectType.field_666]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_830()) {
                this.field_1508.enable(EffectType.field_667);
            }
            if (this.field_1509) {
                this.field_1508.enable(EffectType.field_672);
            }
            if (this.field_1354 !== undefined) {
                this.field_1508.enable(EffectType.field_676);
            }
        }
    }

    // 831 obf: bootstrap.bdl._bsf
    method_1048(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_758();
        this.field_1505 = ShaderType.field_972;
        this.field_1506.enable(EffectType.field_680);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1506.enable(EffectType.field_666);
            if (this.textureAtlasesInfo.method_830()) {
                this.field_1506.enable(EffectType.field_667);
            }
        }
        if (!arg1) {
            if (this.field_1354 !== undefined) {
                this.field_1506.enable(EffectType.field_675);
            }
            if (arg2 && var1!.method_602(EffectId.field_654)) {
                this.field_1506.enable(EffectType.field_654);
            }
        }
        if (arg0) {
            this.field_1507 = ShaderType.field_976;
            this.field_1508 = new EffectList([EffectType.field_666]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_830()) {
                this.field_1508.enable(EffectType.field_667);
            }
            if (this.field_1354 !== undefined) {
                this.field_1508.enable(EffectType.field_676);
            }
        }
        this.field_1506.enable(EffectType.field_657);
        this.field_1508.enable(EffectType.field_657);
    }

    // 831 obf: bootstrap.bdl._bsh
    method_1049(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_758();
        this.field_1505 = ShaderType.field_972;
        this.field_1506.enable(EffectType.field_680);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1506.enable(EffectType.field_666);
            if (this.textureAtlasesInfo.method_830()) {
                this.field_1506.enable(EffectType.field_667);
            }
        }
        if (arg1) {
            this.field_1506.enable(EffectType.field_661);
        } else {
            this.field_1506.enable(EffectType.field_662);
        }
        if (this.field_1509) {
            this.field_1506.enable(EffectType.field_672);
        }
        if (!arg1) {
            const var2 = var1!.method_144(EffectId.field_643);
            if (var2.isEnabled() && (var2 as { method_504: () => number }).method_504() > 0) {
                this.field_1506.enable(EffectType.field_664);
            }
            if (var1!.method_602(EffectId.field_645)) {
                this.field_1506.enable(EffectType.field_668);
                if (this.field_936.method_521()) {
                    this.field_1506.enable(EffectType.field_682);
                }
                const var3 = var1!.method_144(EffectId.field_645);
                ShadowQuality.method_516(this.field_1506, var3.method_533());
            }
            if (this.field_1354 !== undefined) {
                this.field_1506.enable(EffectType.field_675);
            }
            if (arg2 && var1!.method_602(EffectId.field_654)) {
                this.field_1506.enable(EffectType.field_654);
            }
        }
        if (ReflectionManager.method_914()) {
            this.field_1506.enable(EffectType.field_677);
        }
        if (var1!.method_602(EffectId.field_658)) {
            this.field_1506.enable(EffectType.field_658);
        }
        if (arg0) {
            this.field_1507 = ShaderType.field_976;
            this.field_1508 = new EffectList([EffectType.field_666]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_830()) {
                this.field_1508.enable(EffectType.field_667);
            }
            if (this.field_1509) {
                this.field_1508.enable(EffectType.field_672);
            }
            if (this.field_1354 !== undefined) {
                this.field_1508.enable(EffectType.field_676);
            }
        }
    }

    // 831 obf: bootstrap.bdl._bsm
    method_844(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._jmq
            field_1500: unknown;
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
        this.method_1041();
        if (ReflectionManager.method_915()) {
            return;
        }
        this.method_1042(arg4);
        this.method_1043(arg1, arg2);
        if (!this.method_1044(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_653);
        const var3 = var1!.method_356(EffectId.field_645);
        const var4 = var1!.method_356(EffectId.field_644);
        const var5 = var1!.method_356(EffectId.field_656);
        const var6 = var1!.method_356(EffectId.field_657);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_1515 > 0 && (arg6 === undefined || arg6 === AlphaMode.field_1161);
        this.field_1506.method_154();
        this.field_1508.method_154();
        if (var2) {
            return;
        } else if (var3) {
            this.method_1045(var7);
        } else if (var4) {
            this.method_1046(var7, arg5, arg8);
        } else if (var5) {
            this.method_1047(var7);
        } else if (var6) {
            this.method_1048(var7, arg5, arg8);
        } else {
            this.method_1049(var7, arg5, arg8);
            if (this.field_936.method_1031()) {
                this.field_1506.enable(EffectType.field_644);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_1513; var9! < this.field_1514!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_844 as ((
                        arg0_2: {
                            method_521: () => unknown;
                            method_1031: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_564: () => void;
                            method_565: () => void;
                            method_1032: () => void;
                            method_484: () => void;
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
                        arg10: { method_651: () => boolean } | undefined,
                        arg11: typeof arg9
                    ) => number) &
                        typeof GeometryBatch.prototype.method_844
                )(
                    this.field_936,
                    var1,
                    this.field_1505,
                    this.field_1506,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_1354,
                    arg9
                );
        }
        if (var7) {
            this.field_936.setBlendState(true);
            this.field_936.method_564();
            for (let var10: number | undefined = 0; var10 < this.field_1515; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_844 as ((
                            arg0: {
                                method_521: () => unknown;
                                method_1031: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                method_564: () => void;
                                method_565: () => void;
                                method_1032: () => void;
                                method_484: () => void;
                            },
                            arg1_2: typeof var1,
                            arg2_2: unknown,
                            arg3: EffectList,
                            arg4: typeof arg1,
                            arg5: typeof arg2,
                            arg6: TextureAtlasesInfo | undefined,
                            arg7_2: typeof arg7,
                            arg8: { method_651: () => boolean } | undefined,
                            arg9_2: typeof arg9
                        ) => boolean) &
                            typeof BillboardBatch.prototype.method_844
                    )(
                        this.field_936,
                        var1,
                        this.field_1507,
                        this.field_1508,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_1354,
                        arg9
                    );
            }
            this.field_936.method_565();
        }
        this.field_936.method_1032();
        this.field_936.method_484();
        return var8;
    }

    // 831 obf: bootstrap.bdl._it
    method_569(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._jmq
            field_1500: unknown;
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
        this.method_1041();
        if (ReflectionManager.method_915()) {
            return;
        }
        this.method_1042(arg5);
        this.method_1043(arg2, arg3);
        if (!this.method_1044(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_653);
        const var3 = var1!.method_356(EffectId.field_645);
        const var4 = var1!.method_356(EffectId.field_644);
        const var5 = var1!.method_356(EffectId.field_656);
        const var6 = var1!.method_356(EffectId.field_657);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_1515 > 0 && (arg7 === undefined || arg7 === AlphaMode.field_1161);
        this.field_1506.method_154();
        this.field_1508.method_154();
        if (var2) {
            return;
        } else if (var3) {
            this.method_1045(var7);
        } else if (var4) {
            this.method_1046(var7, arg6, arg9);
        } else if (var5) {
            this.method_1047(var7);
        } else if (var6) {
            this.method_1048(var7, arg6, arg9);
        } else {
            this.method_1049(var7, arg6, arg9);
            if (this.field_936.method_1031()) {
                this.field_1506.enable(EffectType.field_644);
            }
        }

        if (arg0.isDrawGathering(arg0.field_1516)) {
            this.method_1050(arg0, var7, arg0.field_1516, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1516 !== RenderPassType.field_657 && arg0.isDrawGathering(RenderPassType.field_657)) {
            this.field_1506.method_154();
            this.field_1508.method_154();
            this.method_1048(var7, arg6, arg9);
            this.method_1050(arg0, var7, RenderPassType.field_657, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1516 !== RenderPassType.field_656 && arg0.isDrawGathering(RenderPassType.field_656)) {
            this.field_1506.method_154();
            this.field_1508.method_154();
            this.method_1047(var7);
            this.method_1050(arg0, var7, RenderPassType.field_656, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1516 !== RenderPassType.field_644 && arg0.isDrawGathering(RenderPassType.field_644)) {
            var7 = false;
            this.field_1506.method_154();
            this.field_1508.method_154();
            this.method_1046(var7, arg6, arg9);
            this.method_1050(arg0, var7, RenderPassType.field_644, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_936.method_1032();
    }

    // 831 obf: bootstrap.bdl._bsj
    method_1050(
        arg0: DrawableQueueManager,
        arg1: boolean,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._jmq
            field_1500: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: number[],
        arg7: unknown,
        arg8: unknown
    ): void {
        const var1 = EffectManager.method_758();
        const var2 = EffectListPool.allocate();
        var2.method_154();
        this.field_1506.method_387(var2);
        for (let var3: number | undefined = this.field_1513; var3! < this.field_1514!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].method_569 as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        method_521: () => unknown;
                        method_1031: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        method_564: () => void;
                        method_565: () => void;
                        method_1032: () => void;
                        method_484: () => void;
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
                    arg11: { method_651: () => boolean } | undefined,
                    arg12: typeof arg8
                ) => unknown) &
                    typeof GeometryBatch.prototype.method_569
            )(
                arg0,
                this.field_936,
                var1,
                this.field_1505,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_1354,
                arg8
            );
            arg0.method_1053(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.method_154();
            this.field_1508.method_387(var5);
            for (let var6: number | undefined = 0; var6 < this.field_1515; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].method_569 as (
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            method_521: () => unknown;
                            method_1031: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_564: () => void;
                            method_565: () => void;
                            method_1032: () => void;
                            method_484: () => void;
                        },
                        arg4_2: typeof var1,
                        arg5: unknown,
                        arg6_2: typeof var5,
                        arg7: typeof arg3,
                        arg8_2: typeof arg4,
                        arg9: TextureAtlasesInfo | undefined,
                        arg10: typeof arg6,
                        arg11: { method_651: () => boolean } | undefined,
                        arg12: typeof arg8
                    ) => unknown
                )(
                    arg0,
                    true,
                    false,
                    this.field_936,
                    var1,
                    this.field_1507,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_1354,
                    arg8
                );
                arg0.method_1053(arg2, var7);
            }
        }
    }

    // 831 obf: bootstrap.bdl._udy
    method_1051(
        arg0: {
            // 831 obf: bootstrap._tut
            method_1028: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 831 obf: bootstrap._gjf
                  method_627: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_853) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_866()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_863();
            const var8 = var5.method_864();
            const var9 = var5.method_865();
            vec3.set(var7.field_1361, field_5003);
            vec3.set(var8.field_1361, field_5004);
            vec3.set(var9.field_1361, field_5005);
            if (arg2 !== undefined) {
                if (var7.field_1360 !== undefined) {
                    var1 = arg2.method_627(null, var7.field_1360, field_5009);
                    mat4.method_373(var1 as number[] | Float32Array<ArrayBufferLike>, field_5003);
                }
                if (var8.field_1360 !== undefined) {
                    if (var8.field_1360 === var7.field_1360) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_627(null, var8.field_1360, field_5009);
                    }
                    mat4.method_373(var2 as number[] | Float32Array<ArrayBufferLike>, field_5004);
                }
                if (var9.field_1360 !== undefined) {
                    if (var9.field_1360 === var7.field_1360) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_627(null, var9.field_1360, field_5009);
                    }
                    mat4.method_373(var3 as number[] | Float32Array<ArrayBufferLike>, field_5005);
                }
            }
            mat4.method_368(arg1, field_5003);
            mat4.method_368(arg1, field_5004);
            mat4.method_368(arg1, field_5005);
            arg0.method_1028(this.particleEmitter[var4], field_5003, field_5004, field_5005, arg4);
        }
    }

    // 831 obf: bootstrap.bdl._udz
    method_1052(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.method_776();
    }

    // 831 obf: bootstrap.bdl._bdo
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
        if (this.field_1510) {
            throw new Error('773 ');
        }
        if (this.field_1021) {
            throw new Error('774 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_4417(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.field_1497!.serialize()
        };
        for (let var2 = 0; var2 < this.field_1511; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_1515; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 831 obf: bootstrap.bdl._gbx
    method_780(arg0: {
        // 831 obf: bootstrap._gjx
        method_210: (arg0: number) => void;

        // 831 obf: bootstrap._gjz
        method_212: (arg0: number) => void;

        // 831 obf: bootstrap._jfw
        method_214: (arg0: number) => void;

        // 831 obf: bootstrap._jgj
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 831 obf: bootstrap._jge
        method_219: (arg0: number) => void;
    }): void {
        if (this.field_1510) {
            throw new Error('775 ');
        }
        if (this.field_1021) {
            throw new Error('776 ');
        }
        arg0.method_210(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            this.geometryBatches![var1].method_780(arg0);
        }
        arg0.method_210(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_1515; var2++) {
            this.billboardBatches![var2].method_780(arg0);
        }
        if (this.particleEmitter !== undefined) {
            arg0.method_212(this.particleEmitter.length);
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].method_780(arg0);
            }
        } else {
            arg0.method_212(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            arg0.method_210(1);
            this.textureAtlasesInfo.method_780(arg0, false, false);
        } else {
            arg0.method_210(0);
        }
        this.field_1497!.method_780(arg0);
    }

    // 831 obf: bootstrap.bdl._je
    method_420(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_420();
        }
        for (let var1 = 0; var1 < this.field_1511; var1++) {
            (
                this.geometryBatches![var1].method_420 as ((arg0: {
                    method_521: () => unknown;
                    method_1031: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_564: () => void;
                    method_565: () => void;
                    method_1032: () => void;
                    method_484: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_420
            )(this.field_936);
        }
        for (let var2 = 0; var2 < this.field_1515; var2++) {
            (
                this.billboardBatches![var2].method_420 as ((arg0: {
                    method_521: () => unknown;
                    method_1031: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_564: () => void;
                    method_565: () => void;
                    method_1032: () => void;
                    method_484: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_420
            )(this.field_936);
        }
        this.particleEmitter = undefined;
        this.field_1021 = true;
    }

    // 831 obf: bootstrap.bdl._bpa
    method_179(): number {
        if (this.field_1510) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_1511; var2++) {
                var1 += this.geometryBatches![var2].method_854();
            }
            for (let var3 = 0; var3 < this.field_1515; var3++) {
                var1 += this.billboardBatches![var3].method_854();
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
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: bootstrap.bdl.d
method_4414 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_1511);
    this.field_1512 = this.method_1037(this.geometryBatches, var1, this.field_1511);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_1511; var2++) {
        if (this.geometryBatches[var2].method_853()) {
            this.method_853 = true;
            break;
        }
    }
    if (!this.method_853) {
        for (let var3 = 0; var3 < this.field_1515; var3++) {
            if (this.billboardBatches![var3].method_853()) {
                this.method_853 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_36 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_858
    );
};

// 831 obf: bootstrap.bdl.e
method_4415 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 831 obf: bootstrap._gbo
        method_330: () => number;

        // 831 obf: bootstrap._jtq
        method_1011: (arg0: number) => number;

        // 831 obf: bootstrap._jtr
        method_1012: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtv
        method_1013: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtw
        method_1014: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtx
        method_1015: (arg0: number) => unknown;

        // 831 obf: bootstrap._jts
        method_1016: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jrx
        method_324: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._jtu
        method_1017: (arg0: number) => unknown;

        // 831 obf: bootstrap._jtb
        method_331: () => number;

        // 831 obf: bootstrap._jtc
        method_1018: (arg0: number) => number;

        // 831 obf: bootstrap._jtf
        method_1019: (arg0: number) => number;

        // 831 obf: bootstrap._jti
        method_1020: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jtk
        method_1021: (arg0: number, arg1: number) => unknown;

        // 831 obf: bootstrap._jrc
        method_305: () => number;

        // 831 obf: bootstrap._jqo
        method_304: () => number;

        // 831 obf: bootstrap._jsc
        method_321: (arg0: number) => number;

        // 831 obf: bootstrap._jqy
        method_316: (arg0: number, arg1: unknown[]) => unknown;

        // 831 obf: bootstrap._bcx
        method_329: (arg0: number) => unknown;

        // 831 obf: bootstrap._jrz
        method_314: (arg0: number) => unknown;

        // 831 obf: bootstrap._jup
        method_322: (arg0: {
            method_674: () => boolean;
            method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_1503 = arg0;

    if (!MaterialManager.method_755() || !BillboardManager.method_674()) {
        this.field_1501 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_1515 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_330();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_675(arg0.method_1011(var4));
        const var6 = MaterialManager.method_756(var5!.method_659());
        if (var5!.method_664()) {
            var2[arg0.method_1012(var4) as number] = true;
        }
        const var7 = arg0.method_1013(var4);
        var1 = arg0.method_1014(var4);
        const var8 = arg0.method_1015(var4);
        const var9 = (class_4 as ((arg0: unknown) => class_4) & typeof class_4)({
            field_1492: var5,
            vertexA: arg0.method_1016(var4, 0),
            vertexB: arg0.method_1016(var4, 1),
            vertexC: arg0.method_1016(var4, 2),
            field_1416: arg0.method_324(arg0.method_1012(var4)),
            field_1360: var7,
            field_1494: var1,
            field_1495: var8,
            field_1493: arg0.method_1017(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_1515; var11++) {
            var10 = (
                this.billboardBatches[var11].method_857 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_857
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_1515] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_1515].method_857 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_857
            )(var9, var6, var7, var1, var8);
            this.field_1515++;
        }
    }
    const var12 = arg0.method_331();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_1018(var13);
            const var15 = ParticleManager.method_938(var14);
            if (var15.method_664()) {
                var2[arg0.method_1019(var13)] = true;
            }
            const var16 = {
                field_1361: arg0.method_1020(var13, 0),
                field_1360: arg0.method_1021(var13, 0)
            };
            const var17 = {
                field_1361: arg0.method_1020(var13, 1),
                field_1360: arg0.method_1021(var13, 1)
            };
            const var18 = {
                field_1361: arg0.method_1020(var13, 2),
                field_1360: arg0.method_1021(var13, 2)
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
    const var21 = arg0.method_305();
    const var22 = arg0.method_304();
    for (let var23 = 0; var23 < var21; var23++) {
        if (var2[var23] === true) {
            continue;
        }
        let var24: class_55 | undefined = undefined;
        const var25 = arg0.method_321(var23);
        if (var25 !== undefined) {
            var24 = MaterialManager.method_756(var25);
            if (var24 !== undefined && var24.method_753()) {
                continue;
            }
        }
        const var26 = arg0.method_316(var23, field_5010);
        var1 = arg0.method_329(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_314(var23)) {
            var27 = AlphaMode.field_1161;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_929 as (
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
            if (!(var20[var19].method_929 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('767 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_322 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_322>) & typeof arg0.method_322
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.method_821(var30 as number[]) as TextureAtlasesInfo | undefined;
    }
    this.field_1511 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_1511);
    this.field_1512 = (
        this.method_1037 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_1037
    )(var20, this.geometryBatches, this.field_1511, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_1435: number[]; field_1436: number }>(var22);
    for (let var33 = 0; var33 < this.field_1511; var33++) {
        (
            this.geometryBatches[var33].method_931 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_931
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_1435[0] /= var35.field_1436;
            var35.field_1435[1] /= var35.field_1436;
            var35.field_1435[2] /= var35.field_1436;
            vec3.normalize(var35.field_1435);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_1511; var38++) {
        (
            this.geometryBatches[var38].method_858 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_858
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_1515; var39++) {
        (
            this.billboardBatches[var39].method_858 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_858
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.field_1497 = AABB(var36, var37) as {
        method_994: (arg0: unknown) => void;
        method_993: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_990: () => Float32Array;
        getHeight: () => number;
        method_995: () => unknown;
        serialize: () => unknown;
        method_780: (arg0: {
            // 831 obf: bootstrap._gjx
            method_210: (arg0: number) => void;

            // 831 obf: bootstrap._gjz
            method_212: (arg0: number) => void;

            // 831 obf: bootstrap._jfw
            method_214: (arg0: number) => void;

            // 831 obf: bootstrap._jgj
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 831 obf: bootstrap._jge
            method_219: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.field_1497!.method_993(var41.method_863().field_1361);
            this.field_1497!.method_993(var41.method_864().field_1361);
            this.field_1497!.method_993(var41.method_865().field_1361);
        }
    }
    this.aabbUpdated = true;
    if (this.field_936 !== undefined) {
        this.method_446(true);
    }
    var31 = undefined;
    (var32 as { field_1435: number[]; field_1436: number }[] | undefined) = undefined;
    this.field_1502 = true;
};

// 831 obf: bootstrap.bdl.n
method_4416 = (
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
    if (arg0 === HillChange.field_881) {
        return arg7 + arg2(arg6, arg8);
    } else if (arg0 === HillChange.field_882) {
        const var1 = (arg7 * 65535) / arg4;
        if (var1 < arg1) {
            return arg7 + (arg2(arg6, arg8) * (arg1 - var1)) / arg1;
        } else {
            return arg7;
        }
    } else if (arg0 === HillChange.field_884) {
        const var2 = arg3(arg6, arg8);
        if (var2 === undefined) {
            return arg7;
        } else {
            return arg7 + var2 - arg5;
        }
    } else if (arg0 === HillChange.field_885) {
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

// 831 obf: bootstrap.bdl.q
method_4417 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 831 obf: bootstrap.bdl.i
method_4418 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 831 obf: bootstrap.bdl
export const ModelRT7 = ModelRT7Impl as {
    new (
        arg0?: Model,
        arg1?:
            | {
                  // 831 obf: bootstrap._gbo
                  method_330: () => number;

                  // 831 obf: bootstrap._jtq
                  method_1011: (arg0: number) => number;

                  // 831 obf: bootstrap._jtr
                  method_1012: (arg0: number) => unknown;

                  // 831 obf: bootstrap._jtv
                  method_1013: (arg0: number) => unknown;

                  // 831 obf: bootstrap._jtw
                  method_1014: (arg0: number) => unknown;

                  // 831 obf: bootstrap._jtx
                  method_1015: (arg0: number) => unknown;

                  // 831 obf: bootstrap._jts
                  method_1016: (arg0: number, arg1: number) => unknown;

                  // 831 obf: bootstrap._jrx
                  method_324: (arg0: unknown) => unknown;

                  // 831 obf: bootstrap._jtu
                  method_1017: (arg0: number) => unknown;

                  // 831 obf: bootstrap._jtb
                  method_331: () => number;

                  // 831 obf: bootstrap._jtc
                  method_1018: (arg0: number) => number;

                  // 831 obf: bootstrap._jtf
                  method_1019: (arg0: number) => number;

                  // 831 obf: bootstrap._jti
                  method_1020: (arg0: number, arg1: number) => unknown;

                  // 831 obf: bootstrap._jtk
                  method_1021: (arg0: number, arg1: number) => unknown;

                  // 831 obf: bootstrap._jrc
                  method_305: () => number;

                  // 831 obf: bootstrap._jqo
                  method_304: () => number;

                  // 831 obf: bootstrap._jsc
                  method_321: (arg0: number) => number;

                  // 831 obf: bootstrap._jqy
                  method_316: (arg0: number, arg1: unknown[]) => unknown;

                  // 831 obf: bootstrap._bcx
                  method_329: (arg0: number) => unknown;

                  // 831 obf: bootstrap._jrz
                  method_314: (arg0: number) => unknown;

                  // 831 obf: bootstrap._jup
                  method_322: (arg0: {
                      method_674: () => boolean;
                      method_675: (arg0: number) => { method_659: () => unknown; method_664: () => unknown };
                  }) => unknown;
              }
            | ModelRaw_,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 831 obf: bootstrap._ucv
            method_1022: () => unknown;

            // 831 obf: bootstrap._uct
            method_1023: () => { serialize: () => unknown };

            // 831 obf: bootstrap._fxu
            method_1024: () => unknown;

            // 831 obf: bootstrap._udc
            method_1025: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: bootstrap._ude
            method_1026: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 831 obf: bootstrap._ucy
            method_1027: () => ModelParticleSource[] | undefined;
        },
        arg5?: ModelRT7[],
        arg6?: {
            // 831 obf: bootstrap._bot
            textureAtlasesInfo: unknown;
            // 831 obf: bootstrap._ueb
            modelBounds: unknown;
            // 831 obf: bootstrap._ucf
            geometryBatches: unknown[];
            // 831 obf: bootstrap._ucm
            billboardBatches: unknown[];
            // 831 obf: bootstrap._jpy
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ): ModelRT7;
    readonly prototype: ModelRT7;
};
