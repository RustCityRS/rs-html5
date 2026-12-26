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
import { class_2 } from '../../../unidentified/class_2';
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

// 783 obf: bootstrap.bku
export type ModelRT7 = ModelRT7Impl;

// 783 obf: bootstrap.bku.o
let method_4286: (this: ModelRT7) => void;
// 783 obf: bootstrap.bku.d
let method_4287: (
    this: ModelRT7,
    arg0: {
        // 783 obf: bootstrap._fuu
        method_311: () => number;

        // 783 obf: bootstrap._jgq
        method_1274: (arg0: number) => number;

        // 783 obf: bootstrap._jgs
        method_1275: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgx
        method_1276: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgz
        method_1277: (arg0: number) => unknown;

        // 783 obf: bootstrap._jha
        method_1278: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgt
        method_1279: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jex
        method_1080: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._jgv
        method_1280: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgc
        method_1136: () => number;

        // 783 obf: bootstrap._jgd
        method_1281: (arg0: number) => number;

        // 783 obf: bootstrap._jgf
        method_1282: (arg0: number) => number;

        // 783 obf: bootstrap._jgi
        method_1283: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jgj
        method_1284: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jdz
        method_1102: () => number;

        // 783 obf: bootstrap._jdn
        method_1126: () => number;

        // 783 obf: bootstrap._jfc
        method_1078: (arg0: number) => number;

        // 783 obf: bootstrap._jdv
        method_1132: (arg0: number, arg1: unknown[]) => unknown;

        // 783 obf: bootstrap._bbx
        method_1086: (arg0: number) => unknown;

        // 783 obf: bootstrap._jez
        method_1131: (arg0: number) => unknown;

        // 783 obf: bootstrap._jhr
        method_1134: (arg0: {
            method_1156: () => boolean;
            method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 783 obf: bootstrap.bku.k
let method_4288: (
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
// 783 obf: bootstrap.bku.n
let method_4289: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 783 obf: bootstrap.bku.g
let method_4290: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// Candidate method: _bnu = getVboMemoryUsage
// Candidate method: _bpy = uploadState
// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.bku.j
const field_4868 = 1;
// 783 obf: bootstrap.bku.m
const field_4869 = 2;
// 783 obf: bootstrap.bku.e
const field_4870 = 3;
// 783 obf: bootstrap.bku.i
const field_4871 = new Float32Array(3);
// 783 obf: bootstrap.bku.s
const field_4872 = new Float32Array(3);
// 783 obf: bootstrap.bku.q
const field_4873 = new Float32Array(3);
// 783 obf: bootstrap.bku.h
const field_4874 = new Float32Array(4);
// 783 obf: bootstrap.bku.r
const field_4875 = new Float32Array(4);
// 783 obf: bootstrap.bku.b
const field_4876 = mat4.create();
// 783 obf: bootstrap.bku.f
const field_4877 = mat4.create();
// 783 obf: bootstrap.bku.a
const field_4878 = new Array<unknown>(3);
// 783 obf: bootstrap.bku
class ModelRT7Impl {
    // 783 obf: bootstrap.bku._bh
    field_159: {
        method_956: () => unknown;
        method_1294: () => unknown;
        setBlendState: (arg0: boolean) => void;
        method_1004: () => void;
        method_1005: () => void;
        method_1295: () => void;
        method_713: () => void;
    };
    // 783 obf: bootstrap.bku._std
    field_1393: boolean;
    // 783 obf: bootstrap.bku._ste
    field_1394: boolean;
    // 783 obf: bootstrap.bku._stf
    field_1395: {
        // 783 obf: bootstrap._fuu
        method_311: () => number;

        // 783 obf: bootstrap._jgq
        method_1274: (arg0: number) => number;

        // 783 obf: bootstrap._jgs
        method_1275: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgx
        method_1276: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgz
        method_1277: (arg0: number) => unknown;

        // 783 obf: bootstrap._jha
        method_1278: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgt
        method_1279: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jex
        method_1080: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._jgv
        method_1280: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgc
        method_1136: () => number;

        // 783 obf: bootstrap._jgd
        method_1281: (arg0: number) => number;

        // 783 obf: bootstrap._jgf
        method_1282: (arg0: number) => number;

        // 783 obf: bootstrap._jgi
        method_1283: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jgj
        method_1284: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jdz
        method_1102: () => number;

        // 783 obf: bootstrap._jdn
        method_1126: () => number;

        // 783 obf: bootstrap._jfc
        method_1078: (arg0: number) => number;

        // 783 obf: bootstrap._jdv
        method_1132: (arg0: number, arg1: unknown[]) => unknown;

        // 783 obf: bootstrap._bbx
        method_1086: (arg0: number) => unknown;

        // 783 obf: bootstrap._jez
        method_1131: (arg0: number) => unknown;

        // 783 obf: bootstrap._jhr
        method_1134: (arg0: {
            method_1156: () => boolean;
            method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
        }) => unknown;
    } | null;
    // 783 obf: bootstrap.bku._mxu
    field_1396: unknown;
    // 783 obf: bootstrap.bku._bnm
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 783 obf: bootstrap.bku._sth
    field_1397: unknown;
    // 783 obf: bootstrap.bku._stj
    field_1398: EffectList;
    // 783 obf: bootstrap.bku._stl
    field_1399: unknown;
    // 783 obf: bootstrap.bku._stm
    field_1400: EffectList;
    // 783 obf: bootstrap.bku._sto
    field_1401: boolean;
    // 783 obf: bootstrap.bku._gqq
    aabbUpdated: boolean;
    // 783 obf: bootstrap.bku._gqs
    field_1385: {
        method_1247: (arg0: unknown) => void;
        method_1246: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_1243: () => Float32Array;
        getHeight: () => number;
        method_1248: () => unknown;
        serialize: () => unknown;
        method_798: (arg0: {
            // 783 obf: bootstrap._gby
            method_454: (arg0: number) => void;

            // 783 obf: bootstrap._gbz
            method_456: (arg0: number) => void;

            // 783 obf: bootstrap._isk
            method_458: (arg0: number) => void;

            // 783 obf: bootstrap._isw
            method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 783 obf: bootstrap._isq
            method_463: (arg0: number) => void;
        }) => void;
    } | null;
    // 783 obf: bootstrap.bku._fvg
    method_1109: boolean;
    // 783 obf: bootstrap.bku._foa
    field_1252: { method_1094: () => boolean } | undefined;
    // 783 obf: bootstrap.bku._jct
    billboard: null;
    // 783 obf: bootstrap.bku._bne
    field_1402: null;
    // 783 obf: bootstrap.bku._bni
    field_1403: boolean;
    // 783 obf: bootstrap.bku._jup
    field_84: boolean;
    // 783 obf: bootstrap.bku._jcp
    particleEmitter: ModelParticleSource[] | undefined;
    // 783 obf: bootstrap.bku._stq
    field_1404: number;
    // 783 obf: bootstrap.bku._sts
    field_1405: number | undefined;
    // 783 obf: bootstrap.bku._stt
    geometryBatches: GeometryBatch[] | undefined;
    // 783 obf: bootstrap.bku._stu
    field_1406: number | undefined;
    // 783 obf: bootstrap.bku._stw
    field_1407: number | undefined;
    // 783 obf: bootstrap.bku._sty
    field_1408: number;
    // 783 obf: bootstrap.bku._stz
    billboardBatches: BillboardBatch[] | undefined;
    // 783 obf: bootstrap.bgw._esd
    method_50!: typeof RenderResource.prototype.method_50;
    // 783 obf: bootstrap.bgw._fqh
    method_53!: typeof RenderResource.prototype.method_53;
    // 783 obf: bootstrap.bgw._juq
    method_65!: typeof RenderResource.prototype.method_65;
    // 783 obf: bootstrap.bgw._jus
    method_66!: typeof RenderResource.prototype.method_66;
    // 783 obf: bootstrap.bgw._juu
    method_67!: typeof RenderResource.prototype.method_67;
    // 783 obf: bootstrap.bgw._ege
    method_52!: typeof RenderResource.prototype.method_52;
    // 783 obf: bootstrap.bgw._jum
    field_81: number | undefined;
    // 783 obf: bootstrap.bgw._juo
    field_82!: number;
    // 783 obf: bootstrap.bgw._fpn
    field_83!: number;

    // 783 obf: bootstrap.bku.<init>
    constructor(
        arg0?: {
            // 783 obf: bootstrap._fuu
            method_311: () => number;

            // 783 obf: bootstrap._jgq
            method_1274: (arg0: number) => number;

            // 783 obf: bootstrap._jgs
            method_1275: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgx
            method_1276: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgz
            method_1277: (arg0: number) => unknown;

            // 783 obf: bootstrap._jha
            method_1278: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgt
            method_1279: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jex
            method_1080: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._jgv
            method_1280: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgc
            method_1136: () => number;

            // 783 obf: bootstrap._jgd
            method_1281: (arg0: number) => number;

            // 783 obf: bootstrap._jgf
            method_1282: (arg0: number) => number;

            // 783 obf: bootstrap._jgi
            method_1283: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jgj
            method_1284: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jdz
            method_1102: () => number;

            // 783 obf: bootstrap._jdn
            method_1126: () => number;

            // 783 obf: bootstrap._jfc
            method_1078: (arg0: number) => number;

            // 783 obf: bootstrap._jdv
            method_1132: (arg0: number, arg1: unknown[]) => unknown;

            // 783 obf: bootstrap._bbx
            method_1086: (arg0: number) => unknown;

            // 783 obf: bootstrap._jez
            method_1131: (arg0: number) => unknown;

            // 783 obf: bootstrap._jhr
            method_1134: (arg0: {
                method_1156: () => boolean;
                method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 783 obf: bootstrap._fuu
            method_311: () => number;

            // 783 obf: bootstrap._jgq
            method_1274: (arg0: number) => number;

            // 783 obf: bootstrap._jgs
            method_1275: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgx
            method_1276: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgz
            method_1277: (arg0: number) => unknown;

            // 783 obf: bootstrap._jha
            method_1278: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgt
            method_1279: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jex
            method_1080: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._jgv
            method_1280: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgc
            method_1136: () => number;

            // 783 obf: bootstrap._jgd
            method_1281: (arg0: number) => number;

            // 783 obf: bootstrap._jgf
            method_1282: (arg0: number) => number;

            // 783 obf: bootstrap._jgi
            method_1283: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jgj
            method_1284: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jdz
            method_1102: () => number;

            // 783 obf: bootstrap._jdn
            method_1126: () => number;

            // 783 obf: bootstrap._jfc
            method_1078: (arg0: number) => number;

            // 783 obf: bootstrap._jdv
            method_1132: (arg0: number, arg1: unknown[]) => unknown;

            // 783 obf: bootstrap._bbx
            method_1086: (arg0: number) => unknown;

            // 783 obf: bootstrap._jez
            method_1131: (arg0: number) => unknown;

            // 783 obf: bootstrap._jhr
            method_1134: (arg0: {
                method_1156: () => boolean;
                method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
            }) => unknown;
        },
        arg2?: typeof RT7Core,
        arg3?: unknown,
        arg4?: {
            // 783 obf: bootstrap._suj
            method_1285: () => unknown;

            // 783 obf: bootstrap._sui
            method_1286: () => { serialize: () => unknown };

            // 783 obf: bootstrap._frb
            method_1287: () => unknown;

            // 783 obf: bootstrap._sur
            method_1288: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 783 obf: bootstrap._sut
            method_1289: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 783 obf: bootstrap._sun
            method_1290: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1287: () => unknown;
            method_1286: () => unknown;
            method_1290: () => ModelParticleSource[] | undefined;
            method_1288: () => unknown[];
            method_1292: () => number | undefined;
            method_1289: () => unknown[];
        }[],
        arg6?: {
            // 783 obf: bootstrap._bnm
            textureAtlasesInfo: unknown;
            // 783 obf: bootstrap._svs
            modelBounds: unknown;
            // 783 obf: bootstrap._stt
            geometryBatches: unknown[];
            // 783 obf: bootstrap._stz
            billboardBatches: unknown[];
            // 783 obf: bootstrap._jcp
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ) {
        this.field_159 = arg2 as {
            method_956: () => unknown;
            method_1294: () => unknown;
            setBlendState: (arg0: boolean) => void;
            method_1004: () => void;
            method_1005: () => void;
            method_1295: () => void;
            method_713: () => void;
        };
        this.field_1393 = true;
        this.field_1394 = false;
        this.field_1395 = null;
        this.field_1396 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_1397 = undefined;
        this.field_1398 = new EffectList();
        this.field_1399 = undefined;
        this.field_1400 = new EffectList();
        this.field_1401 = false;
        this.aabbUpdated = false;
        this.field_1385 = null;
        this.method_1109 = false;
        this.field_1252 = undefined;
        this.billboard = null;
        this.field_1402 = null;
        this.field_1403 = false;
        this.field_84 = false;
        this.particleEmitter = undefined;
        this.field_1404 = 0;
        this.field_1405 = undefined;
        this.geometryBatches = undefined;
        this.field_1406 = 0;
        this.field_1407 = 0;
        this.field_1408 = 0;
        this.billboardBatches = undefined;
        this.method_1(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 783 obf: bootstrap.bku._bg
    method_1(
        arg0?: {
            // 783 obf: bootstrap._fuu
            method_311: () => number;

            // 783 obf: bootstrap._jgq
            method_1274: (arg0: number) => number;

            // 783 obf: bootstrap._jgs
            method_1275: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgx
            method_1276: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgz
            method_1277: (arg0: number) => unknown;

            // 783 obf: bootstrap._jha
            method_1278: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgt
            method_1279: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jex
            method_1080: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._jgv
            method_1280: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgc
            method_1136: () => number;

            // 783 obf: bootstrap._jgd
            method_1281: (arg0: number) => number;

            // 783 obf: bootstrap._jgf
            method_1282: (arg0: number) => number;

            // 783 obf: bootstrap._jgi
            method_1283: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jgj
            method_1284: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jdz
            method_1102: () => number;

            // 783 obf: bootstrap._jdn
            method_1126: () => number;

            // 783 obf: bootstrap._jfc
            method_1078: (arg0: number) => number;

            // 783 obf: bootstrap._jdv
            method_1132: (arg0: number, arg1: unknown[]) => unknown;

            // 783 obf: bootstrap._bbx
            method_1086: (arg0: number) => unknown;

            // 783 obf: bootstrap._jez
            method_1131: (arg0: number) => unknown;

            // 783 obf: bootstrap._jhr
            method_1134: (arg0: {
                method_1156: () => boolean;
                method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 783 obf: bootstrap._fuu
            method_311: () => number;

            // 783 obf: bootstrap._jgq
            method_1274: (arg0: number) => number;

            // 783 obf: bootstrap._jgs
            method_1275: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgx
            method_1276: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgz
            method_1277: (arg0: number) => unknown;

            // 783 obf: bootstrap._jha
            method_1278: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgt
            method_1279: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jex
            method_1080: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._jgv
            method_1280: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgc
            method_1136: () => number;

            // 783 obf: bootstrap._jgd
            method_1281: (arg0: number) => number;

            // 783 obf: bootstrap._jgf
            method_1282: (arg0: number) => number;

            // 783 obf: bootstrap._jgi
            method_1283: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jgj
            method_1284: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jdz
            method_1102: () => number;

            // 783 obf: bootstrap._jdn
            method_1126: () => number;

            // 783 obf: bootstrap._jfc
            method_1078: (arg0: number) => number;

            // 783 obf: bootstrap._jdv
            method_1132: (arg0: number, arg1: unknown[]) => unknown;

            // 783 obf: bootstrap._bbx
            method_1086: (arg0: number) => unknown;

            // 783 obf: bootstrap._jez
            method_1131: (arg0: number) => unknown;

            // 783 obf: bootstrap._jhr
            method_1134: (arg0: {
                method_1156: () => boolean;
                method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 783 obf: bootstrap._suj
            method_1285: () => unknown;

            // 783 obf: bootstrap._sui
            method_1286: () => { serialize: () => unknown };

            // 783 obf: bootstrap._frb
            method_1287: () => unknown;

            // 783 obf: bootstrap._sur
            method_1288: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 783 obf: bootstrap._sut
            method_1289: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 783 obf: bootstrap._sun
            method_1290: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1287: () => unknown;
            method_1286: () => unknown;
            method_1290: () => ModelParticleSource[] | undefined;
            method_1288: () => unknown[];
            method_1292: () => number | undefined;
            method_1289: () => unknown[];
        }[],
        arg6?: {
            // 783 obf: bootstrap._bnm
            textureAtlasesInfo: unknown;
            // 783 obf: bootstrap._svs
            modelBounds: unknown;
            // 783 obf: bootstrap._stt
            geometryBatches: unknown[];
            // 783 obf: bootstrap._stz
            billboardBatches: unknown[];
            // 783 obf: bootstrap._jcp
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void;
    method_1(
        this: ModelRT7,
        arg0?: {
            // 783 obf: bootstrap._fuu
            method_311: () => number;

            // 783 obf: bootstrap._jgq
            method_1274: (arg0: number) => number;

            // 783 obf: bootstrap._jgs
            method_1275: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgx
            method_1276: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgz
            method_1277: (arg0: number) => unknown;

            // 783 obf: bootstrap._jha
            method_1278: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgt
            method_1279: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jex
            method_1080: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._jgv
            method_1280: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgc
            method_1136: () => number;

            // 783 obf: bootstrap._jgd
            method_1281: (arg0: number) => number;

            // 783 obf: bootstrap._jgf
            method_1282: (arg0: number) => number;

            // 783 obf: bootstrap._jgi
            method_1283: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jgj
            method_1284: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jdz
            method_1102: () => number;

            // 783 obf: bootstrap._jdn
            method_1126: () => number;

            // 783 obf: bootstrap._jfc
            method_1078: (arg0: number) => number;

            // 783 obf: bootstrap._jdv
            method_1132: (arg0: number, arg1: unknown[]) => unknown;

            // 783 obf: bootstrap._bbx
            method_1086: (arg0: number) => unknown;

            // 783 obf: bootstrap._jez
            method_1131: (arg0: number) => unknown;

            // 783 obf: bootstrap._jhr
            method_1134: (arg0: {
                method_1156: () => boolean;
                method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 783 obf: bootstrap._fuu
            method_311: () => number;

            // 783 obf: bootstrap._jgq
            method_1274: (arg0: number) => number;

            // 783 obf: bootstrap._jgs
            method_1275: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgx
            method_1276: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgz
            method_1277: (arg0: number) => unknown;

            // 783 obf: bootstrap._jha
            method_1278: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgt
            method_1279: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jex
            method_1080: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._jgv
            method_1280: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgc
            method_1136: () => number;

            // 783 obf: bootstrap._jgd
            method_1281: (arg0: number) => number;

            // 783 obf: bootstrap._jgf
            method_1282: (arg0: number) => number;

            // 783 obf: bootstrap._jgi
            method_1283: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jgj
            method_1284: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jdz
            method_1102: () => number;

            // 783 obf: bootstrap._jdn
            method_1126: () => number;

            // 783 obf: bootstrap._jfc
            method_1078: (arg0: number) => number;

            // 783 obf: bootstrap._jdv
            method_1132: (arg0: number, arg1: unknown[]) => unknown;

            // 783 obf: bootstrap._bbx
            method_1086: (arg0: number) => unknown;

            // 783 obf: bootstrap._jez
            method_1131: (arg0: number) => unknown;

            // 783 obf: bootstrap._jhr
            method_1134: (arg0: {
                method_1156: () => boolean;
                method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 783 obf: bootstrap._suj
            method_1285: () => unknown;

            // 783 obf: bootstrap._sui
            method_1286: () => { serialize: () => unknown };

            // 783 obf: bootstrap._frb
            method_1287: () => unknown;

            // 783 obf: bootstrap._sur
            method_1288: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 783 obf: bootstrap._sut
            method_1289: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 783 obf: bootstrap._sun
            method_1290: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_1287: () => unknown;
            method_1286: () => unknown;
            method_1290: () => ModelParticleSource[] | undefined;
            method_1288: () => unknown[];
            method_1292: () => number | undefined;
            method_1289: () => unknown[];
        }[],
        arg6?: {
            // 783 obf: bootstrap._bnm
            textureAtlasesInfo: unknown;
            // 783 obf: bootstrap._svs
            modelBounds: unknown;
            // 783 obf: bootstrap._stt
            geometryBatches: unknown[];
            // 783 obf: bootstrap._stz
            billboardBatches: unknown[];
            // 783 obf: bootstrap._jcp
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_4287.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_4287.call(this, arg1);
            }

            method_4286.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_4287.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_4287.call(this, arg1, arg3);
            }

            method_4286.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.field_1385 = (AABB as ((arg0: { serializedModel: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                serializedModel: arg6.modelBounds
            }) as {
                method_1247: (arg0: unknown) => void;
                method_1246: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_1243: () => Float32Array;
                getHeight: () => number;
                method_1248: () => unknown;
                serialize: () => unknown;
                method_798: (arg0: {
                    // 783 obf: bootstrap._gby
                    method_454: (arg0: number) => void;

                    // 783 obf: bootstrap._gbz
                    method_456: (arg0: number) => void;

                    // 783 obf: bootstrap._isk
                    method_458: (arg0: number) => void;

                    // 783 obf: bootstrap._isw
                    method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._isq
                    method_463: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_1404 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1404);
            for (let var1 = 0; var1 < this.field_1404; var1++) {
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
            this.field_1408 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1408);
            for (let var2 = 0; var2 < this.field_1408; var2++) {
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
                            // 783 obf: bootstrap._neb
                            emitterId?: number;
                            // 783 obf: bootstrap._box
                            vertexA?: unknown;
                            // 783 obf: bootstrap._boy
                            vertexB?: unknown;
                            // 783 obf: bootstrap._boz
                            vertexC?: unknown;
                            // 783 obf: bootstrap._fup
                            batchGroupId?: number;
                            // 783 obf: bootstrap._mxw
                            field_1208?: Packet;
                        }
                    );
                }
            }
            method_4286.call(this);
        } else if (arg7 !== undefined) {
            this.field_1404 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_1404);
            for (let var4 = 0; var4 < this.field_1404; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_1408 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_1408);
            for (let var5 = 0; var5 < this.field_1408; var5++) {
                this.billboardBatches[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
            }
            const var6 = arg7.method_171();
            if (var6 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    this.particleEmitter[var7] = new ModelParticleSource({ field_1208: arg7 });
                }
            }
            const var8 = arg7.g1() === 1;
            if (var8) {
                this.textureAtlasesInfo = TextureAtlasesInfo({
                    field_1208: arg7,
                    field_1209: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_1404; var9++) {
                        (this.geometryBatches[var9].method_1119 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_1408; var10++) {
                        (this.billboardBatches[var10].method_1119 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.method_1072();
                }
            }
            this.field_1385 = AABB({
                field_1208: arg7
            }) as {
                method_1247: (arg0: unknown) => void;
                method_1246: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_1243: () => Float32Array;
                getHeight: () => number;
                method_1248: () => unknown;
                serialize: () => unknown;
                method_798: (arg0: {
                    // 783 obf: bootstrap._gby
                    method_454: (arg0: number) => void;

                    // 783 obf: bootstrap._gbz
                    method_456: (arg0: number) => void;

                    // 783 obf: bootstrap._isk
                    method_458: (arg0: number) => void;

                    // 783 obf: bootstrap._isw
                    method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._isq
                    method_463: (arg0: number) => void;
                }) => void;
            } | null;
            method_4286.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_1285()) {
                throw new Error('1645 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_1286().serialize()
            );
            this.field_1385 = AABB(arg4.method_1287() as Float32Array<ArrayBufferLike>) as {
                method_1247: (arg0: unknown) => void;
                method_1246: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_1243: () => Float32Array;
                getHeight: () => number;
                method_1248: () => unknown;
                serialize: () => unknown;
                method_798: (arg0: {
                    // 783 obf: bootstrap._gby
                    method_454: (arg0: number) => void;

                    // 783 obf: bootstrap._gbz
                    method_456: (arg0: number) => void;

                    // 783 obf: bootstrap._isk
                    method_458: (arg0: number) => void;

                    // 783 obf: bootstrap._isw
                    method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._isq
                    method_463: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_1288();
            this.field_1404 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1404);
            for (let var12 = 0; var12 < this.field_1404; var12++) {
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
            const var13 = arg4.method_1289();
            this.field_1408 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1408);
            for (let var14 = 0; var14 < this.field_1408; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_1290();
            if (var15 !== undefined) {
                this.particleEmitter = method_4290(var15);
            }
            method_4286.call(this);
        } else if (arg5 !== undefined) {
            this.geometryBatches = new Array<GeometryBatch>(0);
            this.billboardBatches = new Array<BillboardBatch>(0);
            this.field_1385 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                method_1247: (arg0: unknown) => void;
                method_1246: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_1243: () => Float32Array;
                getHeight: () => number;
                method_1248: () => unknown;
                serialize: () => unknown;
                method_798: (arg0: {
                    // 783 obf: bootstrap._gby
                    method_454: (arg0: number) => void;

                    // 783 obf: bootstrap._gbz
                    method_456: (arg0: number) => void;

                    // 783 obf: bootstrap._isk
                    method_458: (arg0: number) => void;

                    // 783 obf: bootstrap._isw
                    method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._isq
                    method_463: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 783 obf: bootstrap._frb
                    method_1287: () => unknown;

                    // 783 obf: bootstrap._sui
                    method_1286: () => unknown;

                    // 783 obf: bootstrap._sun
                    method_1290: () => ModelParticleSource[] | undefined;

                    // 783 obf: bootstrap._sur
                    method_1288: () => unknown[];

                    // 783 obf: bootstrap._sug
                    method_1292: () => number | undefined;

                    // 783 obf: bootstrap._sut
                    method_1289: () => unknown[];
                } = arg5[var17];
                this.field_1385!.method_1247(var18.method_1287());
                (this.textureAtlasesInfo.method_1070 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_1070)(
                    var18.method_1286()
                );
                const var19 = var18.method_1290();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_1288();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_1111 as ((arg0: typeof var22) => boolean) & typeof var25.method_1111)(var22)) {
                            continue;
                        }
                        (var25.method_1108 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_1108)(
                            var22,
                            var18.method_1292()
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_1292())
                        );
                        this.field_1404++;
                    }
                }
                const var26 = var18.method_1289();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_1111 as ((arg0: typeof var28) => boolean) & typeof var31.method_1111)(var28)) {
                            continue;
                        }
                        (var31.method_1108 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_1108)(
                            var28,
                            var18.method_1292()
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
                            )(undefined, var28, undefined, var18.method_1292())
                        );
                        this.field_1408++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32].method_1112();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33].method_1112();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 783 obf: bootstrap._frb
                        method_1287: () => unknown;

                        // 783 obf: bootstrap._sui
                        method_1286: () => unknown;

                        // 783 obf: bootstrap._sun
                        method_1290: () => ModelParticleSource[] | undefined;

                        // 783 obf: bootstrap._sur
                        method_1288: () => unknown[];

                        // 783 obf: bootstrap._sug
                        method_1292: () => number | undefined;

                        // 783 obf: bootstrap._sut
                        method_1289: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_1290();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_1292();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.method_815();
            method_4286.call(this);
        } else {
            throw new Error('1646 ');
        }
    }

    // 783 obf: bootstrap.bku._sue
    method_1293(arg0: typeof RT7Core): void;
    method_1293(this: ModelRT7, arg0: typeof RT7Core): void {
        this.field_159 = arg0;
    }

    // 783 obf: bootstrap.bku._sug
    method_1292(): unknown {
        return this.field_1396;
    }

    // 783 obf: bootstrap.bku._sui
    method_1286(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 783 obf: bootstrap.bku._frb
    method_1287(): unknown {
        return this.field_1385;
    }

    // 783 obf: bootstrap.bku._suj
    method_1285(): boolean {
        return this.field_1403;
    }

    // 783 obf: bootstrap.bku._sul
    method_1296(): boolean {
        return this.field_84;
    }

    // 783 obf: bootstrap.bku._sun
    method_1290(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 783 obf: bootstrap.bku._sup
    method_1297(): number {
        return this.field_1404 + this.field_1408;
    }

    // 783 obf: bootstrap.bku._sur
    method_1288(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 783 obf: bootstrap.bku._sut
    method_1289(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 783 obf: bootstrap.bku._suv
    method_1298(): boolean {
        return this.field_1404 + this.field_1408 === 0 && this.particleEmitter === undefined;
    }

    // 783 obf: bootstrap.bku._sux
    method_1299(): void;
    method_1299(this: ModelRT7): void {
        this.field_1393 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_1395);
    }

    // 783 obf: bootstrap.bku._svb
    method_1300(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 783 obf: bootstrap._fuu
            method_311: () => number;

            // 783 obf: bootstrap._jgq
            method_1274: (arg0: number) => number;

            // 783 obf: bootstrap._jgs
            method_1275: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgx
            method_1276: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgz
            method_1277: (arg0: number) => unknown;

            // 783 obf: bootstrap._jha
            method_1278: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgt
            method_1279: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jex
            method_1080: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._jgv
            method_1280: (arg0: number) => unknown;

            // 783 obf: bootstrap._jgc
            method_1136: () => number;

            // 783 obf: bootstrap._jgd
            method_1281: (arg0: number) => number;

            // 783 obf: bootstrap._jgf
            method_1282: (arg0: number) => number;

            // 783 obf: bootstrap._jgi
            method_1283: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jgj
            method_1284: (arg0: number, arg1: number) => unknown;

            // 783 obf: bootstrap._jdz
            method_1102: () => number;

            // 783 obf: bootstrap._jdn
            method_1126: () => number;

            // 783 obf: bootstrap._jfc
            method_1078: (arg0: number) => number;

            // 783 obf: bootstrap._jdv
            method_1132: (arg0: number, arg1: unknown[]) => unknown;

            // 783 obf: bootstrap._bbx
            method_1086: (arg0: number) => unknown;

            // 783 obf: bootstrap._jez
            method_1131: (arg0: number) => unknown;

            // 783 obf: bootstrap._jhr
            method_1134: (arg0: {
                method_1156: () => boolean;
                method_1157: (arg0: number) => { method_300: unknown; method_1155: unknown };
            }) => unknown;
        }
    ): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg2; var3++) {
            const var4 = arg0![var3];
            const var5 = var4.method_864();
            if (var5 !== AlphaMode.field_937) {
                arg1![var1++] = var4;
            } else {
                arg1![arg2 - 1 - var2++] = var4;
                if (arg3 !== undefined) {
                    (var4.method_1114 as ((arg0: typeof arg3) => void) & typeof var4.method_1114)(arg3);
                }
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.bku.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1403) {
            throw new Error('1648 ');
        }
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_1408; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.field_1385!.transform(arg0);
    }

    // 783 obf: bootstrap.bku.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1403) {
            throw new Error('1649 ');
        }
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            this.geometryBatches![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_1408; var2++) {
            this.billboardBatches![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.field_1385!.translate(arg0);
    }

    // 783 obf: bootstrap.bku.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_1403) {
            throw new Error('1650 ');
        }
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1408; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.method_592(arg0, field_4876);
        this.field_1385!.transform(field_4876);
    }

    // 783 obf: bootstrap.bku._fvr
    zoneAngle(arg0: number, arg1: unknown): void {
        if (this.field_1403) {
            throw new Error('1651 ');
        }
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            this.geometryBatches![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1408; var2++) {
            this.billboardBatches![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4.method_590(field_4876);
        mat4.method_617(field_4876, (Math.PI * 2) / arg0);
        this.field_1385!.transform(field_4876);
    }

    // 783 obf: bootstrap.bku._fvs
    method_1118(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_1403) {
            throw new Error('1652 ');
        }
        const var1 = this.field_1385!.method_1243()[1];
        const var2 = this.field_1385!.getHeight();
        for (let var3 = 0; var3 < this.field_1404; var3++) {
            (
                this.geometryBatches![var3].method_1118 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4288
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4288);
        }
        for (let var4 = 0; var4 < this.field_1408; var4++) {
            (
                this.billboardBatches![var4].method_1118 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4288
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4288);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_1140().field_1267;
                var6[1] = method_4288(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_1141().field_1267;
                var7[1] = method_4288(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_1142().field_1267;
                var8[1] = method_4288(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 783 obf: bootstrap.bku._svd
    method_1301(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
                var1 = mat4.method_590();
                mat4.method_616(var1, var11);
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
                    var1 = mat4.method_590();
                }
                mat4.method_618(var1, var13);
            }
        }
        let var15 = var3 + var6;
        if (var4 + var5 > var15) {
            var15 = var4 + var5;
        }
        if (var15 !== 0) {
            field_4871[0] = field_4871[2] = 0;
            field_4871[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4.method_590();
            }
            mat4.translate(var1, field_4871);
        }
        return var1;
    }

    // 783 obf: bootstrap.bku._svg
    method_1302(): boolean {
        if (this.field_1408 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            if (this.geometryBatches![var1].method_864() === AlphaMode.field_937) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bku._svh
    method_1303(): boolean {
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            if (this.geometryBatches![var1].method_864() !== AlphaMode.field_937) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bku._bpy
    method_184(arg0?: boolean): undefined {
        if (this.field_1403 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            (
                this.geometryBatches![var1].method_184 as ((arg0: {
                    method_956: () => unknown;
                    method_1294: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_1004: () => void;
                    method_1005: () => void;
                    method_1295: () => void;
                    method_713: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_184
            )(this.field_159);
        }
        for (let var2 = 0; var2 < this.field_1408; var2++) {
            (
                this.billboardBatches![var2].method_184 as ((arg0: {
                    method_956: () => unknown;
                    method_1294: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_1004: () => void;
                    method_1005: () => void;
                    method_1295: () => void;
                    method_713: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_184
            )(this.field_159);
        }
        this.field_1403 = true;
    }

    // 783 obf: bootstrap.bku._svj
    method_1304(): boolean | undefined {
        if (!this.field_1393) {
            (globalThis as typeof globalThis & { method_1299: () => void }).method_1299();
        }
        if (!this.field_1393) {
            return false;
        }
    }

    // 783 obf: bootstrap.bku._svk
    method_1305(arg0: unknown): void {
        this.field_1252 = arg0 as { method_1094: () => boolean } | undefined;
        if (this.field_1252 === null || !this.method_1109) {
            this.field_1252 = undefined;
        }
    }

    // 783 obf: bootstrap.bku._svm
    method_1306(
        arg0: {
            // 783 obf: bootstrap._izl
            field_1357: unknown;
        },
        arg1: unknown
    ): void {
        this.field_1401 = false;
        const var1 = EffectManager.method_1055();
        if (var1!.method_1051(EffectId.field_371)) {
            const var2 = var1!.method_642(EffectId.field_371);
            if ((var2 as { method_1024: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_1024(arg1, this.field_1385!.method_1248(), arg0.field_1357)) {
                this.field_1401 = true;
            }
        }
    }

    // 783 obf: bootstrap.bku._svo
    method_1307(arg0?: number, arg1?: number[]): boolean {
        this.field_1406 = 0;
        this.field_1407 = this.field_1404;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_1252 !== undefined && this.field_1252.method_1094())) {
                if (arg0 !== AlphaMode.field_937) {
                    return false;
                }
            } else if (arg0 === AlphaMode.field_937) {
                this.field_1406 = this.field_1405;
            } else {
                this.field_1407 = this.field_1405;
            }
        }
        return true;
    }

    // 783 obf: bootstrap.bku._bqr
    method_1308(arg0: boolean): void {
        const var1 = EffectManager.method_1055();
        this.field_1397 = ShaderType.field_880;
        this.field_1398.enable(EffectType.field_414);
        if (this.field_159.method_956()) {
            this.field_1398.enable(EffectType.field_415);
        }
        if (this.field_1252 !== undefined) {
            this.field_1398.enable(EffectType.field_408);
        }
        const var2 = var1!.method_642(EffectId.field_370);
        if (var2.method_989() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_1398.enable(EffectType.field_400);
            if (this.textureAtlasesInfo.method_1069()) {
                this.field_1398.enable(EffectType.field_401);
            }
        }
        if (arg0) {
            this.field_1399 = ShaderType.field_882;
            this.field_1400 = new EffectList([EffectType.field_400]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_1069()) {
                this.field_1400.enable(EffectType.field_401);
            }
            if (this.field_1401) {
                this.field_1400.enable(EffectType.field_405);
            }
            if (this.field_1252 !== undefined) {
                this.field_1400.enable(EffectType.field_409);
            }
        }
    }

    // 783 obf: bootstrap.bku._bqt
    method_1309(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_1312(arg0, arg1, arg2);
        this.field_1398.enable(EffectType.field_369);
        this.field_1400.enable(EffectType.field_369);
    }

    // 783 obf: bootstrap.bku._bqu
    method_1310(arg0: boolean): void {
        const var1 = EffectManager.method_1055();
        this.field_1397 = ShaderType.field_880;
        this.field_1398.enable(EffectType.field_413);
        this.field_1398.enable(EffectType.field_414);
        if (this.field_159.method_956()) {
            this.field_1398.enable(EffectType.field_415);
        }
        if (this.field_1252 !== undefined) {
            this.field_1398.enable(EffectType.field_408);
        }
        const var2 = var1!.method_642(EffectId.field_370);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1398.enable(EffectType.field_400);
            if (this.textureAtlasesInfo.method_1069()) {
                this.field_1398.enable(EffectType.field_401);
            }
        }
        if (arg0) {
            this.field_1399 = ShaderType.field_882;
            this.field_1400 = new EffectList([EffectType.field_400]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_1069()) {
                this.field_1400.enable(EffectType.field_401);
            }
            if (this.field_1401) {
                this.field_1400.enable(EffectType.field_405);
            }
            if (this.field_1252 !== undefined) {
                this.field_1400.enable(EffectType.field_409);
            }
        }
    }

    // 783 obf: bootstrap.bku._bqw
    method_1311(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_1055();
        this.field_1397 = ShaderType.field_880;
        this.field_1398.enable(EffectType.field_413);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1398.enable(EffectType.field_400);
            if (this.textureAtlasesInfo.method_1069()) {
                this.field_1398.enable(EffectType.field_401);
            }
        }
        if (!arg1) {
            if (this.field_1252 !== undefined) {
                this.field_1398.enable(EffectType.field_408);
            }
            if (arg2 && var1!.method_1051(EffectId.field_378)) {
                this.field_1398.enable(EffectType.field_378);
            }
        }
        if (arg0) {
            this.field_1399 = ShaderType.field_882;
            this.field_1400 = new EffectList([EffectType.field_400]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_1069()) {
                this.field_1400.enable(EffectType.field_401);
            }
            if (this.field_1252 !== undefined) {
                this.field_1400.enable(EffectType.field_409);
            }
        }
        this.field_1398.enable(EffectType.field_381);
        this.field_1400.enable(EffectType.field_381);
    }

    // 783 obf: bootstrap.bku._bqy
    method_1312(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_1055();
        this.field_1397 = ShaderType.field_880;
        this.field_1398.enable(EffectType.field_413);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1398.enable(EffectType.field_400);
            if (this.textureAtlasesInfo.method_1069()) {
                this.field_1398.enable(EffectType.field_401);
            }
        }
        if (arg1) {
            this.field_1398.enable(EffectType.field_395);
        } else {
            this.field_1398.enable(EffectType.field_396);
        }
        if (this.field_1401) {
            this.field_1398.enable(EffectType.field_405);
        }
        if (!arg1) {
            const var2 = var1!.method_642(EffectId.field_368);
            if (var2.isEnabled() && (var2 as { method_1035: () => number }).method_1035() > 0) {
                this.field_1398.enable(EffectType.field_398);
            }
            if (var1!.method_1051(EffectId.field_370)) {
                this.field_1398.enable(EffectType.field_151);
                if (this.field_159.method_956()) {
                    this.field_1398.enable(EffectType.field_415);
                }
                const var3 = var1!.method_642(EffectId.field_370);
                ShadowQuality.method_977(this.field_1398, var3.method_989());
            }
            if (this.field_1252 !== undefined) {
                this.field_1398.enable(EffectType.field_408);
            }
            if (arg2 && var1!.method_1051(EffectId.field_378)) {
                this.field_1398.enable(EffectType.field_378);
            }
        }
        if (ReflectionManager.method_943()) {
            this.field_1398.enable(EffectType.field_410);
        }
        if (var1!.method_1051(EffectId.field_382)) {
            this.field_1398.enable(EffectType.field_382);
        }
        if (arg0) {
            this.field_1399 = ShaderType.field_882;
            this.field_1400 = new EffectList([EffectType.field_400]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_1069()) {
                this.field_1400.enable(EffectType.field_401);
            }
            if (this.field_1401) {
                this.field_1400.enable(EffectType.field_405);
            }
            if (this.field_1252 !== undefined) {
                this.field_1400.enable(EffectType.field_409);
            }
        }
    }

    // 783 obf: bootstrap.bku._bre
    method_1120(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._izl
            field_1357: unknown;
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
        this.method_1304();
        if (ReflectionManager.method_944()) {
            return;
        }
        this.method_1305(arg4);
        this.method_1306(arg1, arg2);
        if (!this.method_1307(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_377);
        const var3 = var1!.method_707(EffectId.field_370);
        const var4 = var1!.method_707(EffectId.field_369);
        const var5 = var1!.method_707(EffectId.field_380);
        const var6 = var1!.method_707(EffectId.field_381);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_1408 > 0 && (arg6 === undefined || arg6 === AlphaMode.field_937);
        this.field_1398.method_388();
        this.field_1400.method_388();
        if (var2) {
            return;
        } else if (var3) {
            this.method_1308(var7);
        } else if (var4) {
            this.method_1309(var7, arg5, arg8);
        } else if (var5) {
            this.method_1310(var7);
        } else if (var6) {
            this.method_1311(var7, arg5, arg8);
        } else {
            this.method_1312(var7, arg5, arg8);
            if (this.field_159.method_1294()) {
                this.field_1398.enable(EffectType.field_369);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_1406; var9! < this.field_1407!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_1120 as ((
                        arg0_2: {
                            method_956: () => unknown;
                            method_1294: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_1004: () => void;
                            method_1005: () => void;
                            method_1295: () => void;
                            method_713: () => void;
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
                        arg10: { method_1094: () => boolean } | undefined,
                        arg11: typeof arg9
                    ) => number) &
                        typeof GeometryBatch.prototype.method_1120
                )(
                    this.field_159,
                    var1,
                    this.field_1397,
                    this.field_1398,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_1252,
                    arg9
                );
        }
        if (var7) {
            this.field_159.setBlendState(true);
            this.field_159.method_1004();
            for (let var10: number | undefined = 0; var10 < this.field_1408; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_1120 as ((
                            arg0: {
                                method_956: () => unknown;
                                method_1294: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                method_1004: () => void;
                                method_1005: () => void;
                                method_1295: () => void;
                                method_713: () => void;
                            },
                            arg1_2: typeof var1,
                            arg2_2: unknown,
                            arg3: EffectList,
                            arg4: typeof arg1,
                            arg5: typeof arg2,
                            arg6: TextureAtlasesInfo | undefined,
                            arg7_2: typeof arg7,
                            arg8: { method_1094: () => boolean } | undefined,
                            arg9_2: typeof arg9
                        ) => boolean) &
                            typeof BillboardBatch.prototype.method_1120
                    )(
                        this.field_159,
                        var1,
                        this.field_1399,
                        this.field_1400,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_1252,
                        arg9
                    );
            }
            this.field_159.method_1005();
        }
        this.field_159.method_1295();
        this.field_159.method_713();
        return var8;
    }

    // 783 obf: bootstrap.bku._il
    method_1009(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._izl
            field_1357: unknown;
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
        this.method_1304();
        if (ReflectionManager.method_944()) {
            return;
        }
        this.method_1305(arg5);
        this.method_1306(arg2, arg3);
        if (!this.method_1307(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_377);
        const var3 = var1!.method_707(EffectId.field_370);
        const var4 = var1!.method_707(EffectId.field_369);
        const var5 = var1!.method_707(EffectId.field_380);
        const var6 = var1!.method_707(EffectId.field_381);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_1408 > 0 && (arg7 === undefined || arg7 === AlphaMode.field_937);
        this.field_1398.method_388();
        this.field_1400.method_388();
        if (var2) {
            return;
        } else if (var3) {
            this.method_1308(var7);
        } else if (var4) {
            this.method_1309(var7, arg6, arg9);
        } else if (var5) {
            this.method_1310(var7);
        } else if (var6) {
            this.method_1311(var7, arg6, arg9);
        } else {
            this.method_1312(var7, arg6, arg9);
            if (this.field_159.method_1294()) {
                this.field_1398.enable(EffectType.field_369);
            }
        }

        if (arg0.isDrawGathering(arg0.field_1409)) {
            this.method_1313(arg0, var7, arg0.field_1409, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1409 !== RenderPassType.field_381 && arg0.isDrawGathering(RenderPassType.field_381)) {
            this.field_1398.method_388();
            this.field_1400.method_388();
            this.method_1311(var7, arg6, arg9);
            this.method_1313(arg0, var7, RenderPassType.field_381, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1409 !== RenderPassType.field_380 && arg0.isDrawGathering(RenderPassType.field_380)) {
            this.field_1398.method_388();
            this.field_1400.method_388();
            this.method_1310(var7);
            this.method_1313(arg0, var7, RenderPassType.field_380, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1409 !== RenderPassType.field_369 && arg0.isDrawGathering(RenderPassType.field_369)) {
            var7 = false;
            this.field_1398.method_388();
            this.field_1400.method_388();
            this.method_1309(var7, arg6, arg9);
            this.method_1313(arg0, var7, RenderPassType.field_369, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_159.method_1295();
    }

    // 783 obf: bootstrap.bku._bra
    method_1313(
        arg0: DrawableQueueManager,
        arg1: boolean,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._izl
            field_1357: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: number[],
        arg7: unknown,
        arg8: unknown
    ): void {
        const var1 = EffectManager.method_1055();
        const var2 = EffectListPool.allocate();
        var2.method_388();
        this.field_1398.method_674(var2);
        for (let var3: number | undefined = this.field_1406; var3! < this.field_1407!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].method_1009 as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        method_956: () => unknown;
                        method_1294: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        method_1004: () => void;
                        method_1005: () => void;
                        method_1295: () => void;
                        method_713: () => void;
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
                    arg11: { method_1094: () => boolean } | undefined,
                    arg12: typeof arg8
                ) => unknown) &
                    typeof GeometryBatch.prototype.method_1009
            )(
                arg0,
                this.field_159,
                var1,
                this.field_1397,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_1252,
                arg8
            );
            arg0.method_1316(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.method_388();
            this.field_1400.method_674(var5);
            for (let var6: number | undefined = 0; var6 < this.field_1408; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].method_1009 as (
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            method_956: () => unknown;
                            method_1294: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_1004: () => void;
                            method_1005: () => void;
                            method_1295: () => void;
                            method_713: () => void;
                        },
                        arg4_2: typeof var1,
                        arg5: unknown,
                        arg6_2: typeof var5,
                        arg7: typeof arg3,
                        arg8_2: typeof arg4,
                        arg9: TextureAtlasesInfo | undefined,
                        arg10: typeof arg6,
                        arg11: { method_1094: () => boolean } | undefined,
                        arg12: typeof arg8
                    ) => unknown
                )(
                    arg0,
                    true,
                    false,
                    this.field_159,
                    var1,
                    this.field_1399,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_1252,
                    arg8
                );
                arg0.method_1316(arg2, var7);
            }
        }
    }

    // 783 obf: bootstrap.bku._svq
    method_1314(
        arg0: {
            // 783 obf: bootstrap._sob
            method_1291: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 783 obf: bootstrap._gbh
                  method_1099: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_1109) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_1143()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_1140();
            const var8 = var5.method_1141();
            const var9 = var5.method_1142();
            vec3.set(var7.field_1267, field_4871);
            vec3.set(var8.field_1267, field_4872);
            vec3.set(var9.field_1267, field_4873);
            if (arg2 !== undefined) {
                if (var7.field_1268 !== undefined) {
                    var1 = arg2.method_1099(null, var7.field_1268, field_4877);
                    mat4.method_613(var1 as number[] | Float32Array<ArrayBufferLike>, field_4871);
                }
                if (var8.field_1268 !== undefined) {
                    if (var8.field_1268 === var7.field_1268) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_1099(null, var8.field_1268, field_4877);
                    }
                    mat4.method_613(var2 as number[] | Float32Array<ArrayBufferLike>, field_4872);
                }
                if (var9.field_1268 !== undefined) {
                    if (var9.field_1268 === var7.field_1268) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_1099(null, var9.field_1268, field_4877);
                    }
                    mat4.method_613(var3 as number[] | Float32Array<ArrayBufferLike>, field_4873);
                }
            }
            mat4.method_594(arg1, field_4871);
            mat4.method_594(arg1, field_4872);
            mat4.method_594(arg1, field_4873);
            arg0.method_1291(this.particleEmitter[var4], field_4871, field_4872, field_4873, arg4);
        }
    }

    // 783 obf: bootstrap.bku._svr
    method_1315(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.method_818();
    }

    // 783 obf: bootstrap.bku._bcp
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
        if (this.field_1403) {
            throw new Error('1653 ');
        }
        if (this.field_84) {
            throw new Error('1654 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_4289(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.field_1385!.serialize()
        };
        for (let var2 = 0; var2 < this.field_1404; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_1408; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 783 obf: bootstrap.bku._fve
    method_798(arg0: {
        // 783 obf: bootstrap._gby
        method_454: (arg0: number) => void;

        // 783 obf: bootstrap._gbz
        method_456: (arg0: number) => void;

        // 783 obf: bootstrap._isk
        method_458: (arg0: number) => void;

        // 783 obf: bootstrap._isw
        method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 783 obf: bootstrap._isq
        method_463: (arg0: number) => void;
    }): void {
        if (this.field_1403) {
            throw new Error('1655 ');
        }
        if (this.field_84) {
            throw new Error('1656 ');
        }
        arg0.method_454(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            this.geometryBatches![var1].method_798(arg0);
        }
        arg0.method_454(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_1408; var2++) {
            this.billboardBatches![var2].method_798(arg0);
        }
        if (this.particleEmitter !== undefined) {
            arg0.method_456(this.particleEmitter.length);
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].method_798(arg0);
            }
        } else {
            arg0.method_456(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            arg0.method_454(1);
            this.textureAtlasesInfo.method_798(arg0, false, false);
        } else {
            arg0.method_454(0);
        }
        this.field_1385!.method_798(arg0);
    }

    // 783 obf: bootstrap.bku._it
    method_68(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_68();
        }
        for (let var1 = 0; var1 < this.field_1404; var1++) {
            (
                this.geometryBatches![var1].method_68 as ((arg0: {
                    method_956: () => unknown;
                    method_1294: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_1004: () => void;
                    method_1005: () => void;
                    method_1295: () => void;
                    method_713: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_68
            )(this.field_159);
        }
        for (let var2 = 0; var2 < this.field_1408; var2++) {
            (
                this.billboardBatches![var2].method_68 as ((arg0: {
                    method_956: () => unknown;
                    method_1294: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_1004: () => void;
                    method_1005: () => void;
                    method_1295: () => void;
                    method_713: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_68
            )(this.field_159);
        }
        this.particleEmitter = undefined;
        this.field_84 = true;
    }

    // 783 obf: bootstrap.bku._bnu
    method_51(): number {
        if (this.field_1403) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_1404; var2++) {
                var1 += this.geometryBatches![var2].method_1110();
            }
            for (let var3 = 0; var3 < this.field_1408; var3++) {
                var1 += this.billboardBatches![var3].method_1110();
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

// 783 obf: bootstrap.bku.o
method_4286 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_1404);
    this.field_1405 = this.method_1300(this.geometryBatches, var1, this.field_1404);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_1404; var2++) {
        if (this.geometryBatches[var2].method_1109()) {
            this.method_1109 = true;
            break;
        }
    }
    if (!this.method_1109) {
        for (let var3 = 0; var3 < this.field_1408; var3++) {
            if (this.billboardBatches![var3].method_1109()) {
                this.method_1109 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_16 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_58
    );
};

// 783 obf: bootstrap.bku.d
method_4287 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 783 obf: bootstrap._fuu
        method_311: () => number;

        // 783 obf: bootstrap._jgq
        method_1274: (arg0: number) => number;

        // 783 obf: bootstrap._jgs
        method_1275: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgx
        method_1276: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgz
        method_1277: (arg0: number) => unknown;

        // 783 obf: bootstrap._jha
        method_1278: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgt
        method_1279: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jex
        method_1080: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._jgv
        method_1280: (arg0: number) => unknown;

        // 783 obf: bootstrap._jgc
        method_1136: () => number;

        // 783 obf: bootstrap._jgd
        method_1281: (arg0: number) => number;

        // 783 obf: bootstrap._jgf
        method_1282: (arg0: number) => number;

        // 783 obf: bootstrap._jgi
        method_1283: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jgj
        method_1284: (arg0: number, arg1: number) => unknown;

        // 783 obf: bootstrap._jdz
        method_1102: () => number;

        // 783 obf: bootstrap._jdn
        method_1126: () => number;

        // 783 obf: bootstrap._jfc
        method_1078: (arg0: number) => number;

        // 783 obf: bootstrap._jdv
        method_1132: (arg0: number, arg1: unknown[]) => unknown;

        // 783 obf: bootstrap._bbx
        method_1086: (arg0: number) => unknown;

        // 783 obf: bootstrap._jez
        method_1131: (arg0: number) => unknown;

        // 783 obf: bootstrap._jhr
        method_1134: (arg0: {
            method_1156: () => boolean;
            method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_1395 = arg0;

    if (!MaterialManager.method_900() || !BillboardManager.method_1156()) {
        this.field_1393 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_1408 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_311();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_1157(arg0.method_1274(var4));
        const var6 = MaterialManager.method_901(var5!.method_300());
        if (var5!.method_1155()) {
            var2[arg0.method_1275(var4) as number] = true;
        }
        const var7 = arg0.method_1276(var4);
        var1 = arg0.method_1277(var4);
        const var8 = arg0.method_1278(var4);
        const var9 = (class_2 as ((arg0: unknown) => class_2) & typeof class_2)({
            field_1370: var5,
            vertexA: arg0.method_1279(var4, 0),
            vertexB: arg0.method_1279(var4, 1),
            vertexC: arg0.method_1279(var4, 2),
            field_1226: arg0.method_1080(arg0.method_1275(var4)),
            field_1268: var7,
            field_1372: var1,
            field_1373: var8,
            field_1371: arg0.method_1280(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_1408; var11++) {
            var10 = (
                this.billboardBatches[var11].method_1230 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_1230
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_1408] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_1408].method_1230 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_1230
            )(var9, var6, var7, var1, var8);
            this.field_1408++;
        }
    }
    const var12 = arg0.method_1136();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_1281(var13);
            const var15 = ParticleManager.method_1231(var14);
            if (var15.method_1155()) {
                var2[arg0.method_1282(var13)] = true;
            }
            const var16 = {
                field_1267: arg0.method_1283(var13, 0),
                field_1268: arg0.method_1284(var13, 0)
            };
            const var17 = {
                field_1267: arg0.method_1283(var13, 1),
                field_1268: arg0.method_1284(var13, 1)
            };
            const var18 = {
                field_1267: arg0.method_1283(var13, 2),
                field_1268: arg0.method_1284(var13, 2)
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
    const var21 = arg0.method_1102();
    const var22 = arg0.method_1126();
    for (let var23 = 0; var23 < var21; var23++) {
        if (var2[var23] === true) {
            continue;
        }
        let var24: unknown = undefined;
        const var25 = arg0.method_1078(var23);
        if (var25 !== undefined) {
            var24 = MaterialManager.method_901(var25);
        }
        const var26 = arg0.method_1132(var23, field_4878);
        var1 = arg0.method_1086(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_1131(var23)) {
            var27 = AlphaMode.field_937;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_1113 as (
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
            if (!(var20[var19].method_1113 as (arg0: number, arg1: typeof var24, arg2: number[] | undefined, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26 as number[] | undefined, var1, var27)) {
                throw new Error('1647 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_1134 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_1134>) & typeof arg0.method_1134
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.method_1060(var30 as number[]) as TextureAtlasesInfo | undefined;
    }
    this.field_1404 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_1404);
    this.field_1405 = (
        this.method_1300 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_1300
    )(var20, this.geometryBatches, this.field_1404, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_1254: number[]; field_1255: number }>(var22);
    for (let var33 = 0; var33 < this.field_1404; var33++) {
        (
            this.geometryBatches[var33].method_1115 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_1115
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_1254[0] /= var35.field_1255;
            var35.field_1254[1] /= var35.field_1255;
            var35.field_1254[2] /= var35.field_1255;
            vec3.normalize(var35.field_1254);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_1404; var38++) {
        (
            this.geometryBatches[var38].method_1116 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_1116
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_1408; var39++) {
        (
            this.billboardBatches[var39].method_1116 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_1116
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.field_1385 = AABB(var36, var37) as {
        method_1247: (arg0: unknown) => void;
        method_1246: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_1243: () => Float32Array;
        getHeight: () => number;
        method_1248: () => unknown;
        serialize: () => unknown;
        method_798: (arg0: {
            // 783 obf: bootstrap._gby
            method_454: (arg0: number) => void;

            // 783 obf: bootstrap._gbz
            method_456: (arg0: number) => void;

            // 783 obf: bootstrap._isk
            method_458: (arg0: number) => void;

            // 783 obf: bootstrap._isw
            method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 783 obf: bootstrap._isq
            method_463: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.field_1385!.method_1246(var41.method_1140().field_1267);
            this.field_1385!.method_1246(var41.method_1141().field_1267);
            this.field_1385!.method_1246(var41.method_1142().field_1267);
        }
    }
    this.aabbUpdated = true;
    if (this.field_159 !== undefined) {
        this.method_184(true);
    }
    var31 = undefined;
    (var32 as { field_1254: number[]; field_1255: number }[] | undefined) = undefined;
    this.field_1394 = true;
};

// 783 obf: bootstrap.bku.k
method_4288 = (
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
    if (arg0 === HillChange.field_952) {
        return arg7 + arg2(arg6, arg8);
    } else if (arg0 === HillChange.field_953) {
        const var1 = (arg7 * 65535) / arg4;
        if (var1 < arg1) {
            return arg7 + (arg2(arg6, arg8) * (arg1 - var1)) / arg1;
        } else {
            return arg7;
        }
    } else if (arg0 === HillChange.field_955) {
        const var2 = arg3(arg6, arg8);
        if (var2 === undefined) {
            return arg7;
        } else {
            return arg7 + var2 - arg5;
        }
    } else if (arg0 === HillChange.field_956) {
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

// 783 obf: bootstrap.bku.n
method_4289 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 783 obf: bootstrap.bku.g
method_4290 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 783 obf: bootstrap.bku
export const ModelRT7 = ModelRT7Impl as {
    new (
        arg0?: Model,
        arg1?:
            | {
                  // 783 obf: bootstrap._fuu
                  method_311: () => number;

                  // 783 obf: bootstrap._jgq
                  method_1274: (arg0: number) => number;

                  // 783 obf: bootstrap._jgs
                  method_1275: (arg0: number) => unknown;

                  // 783 obf: bootstrap._jgx
                  method_1276: (arg0: number) => unknown;

                  // 783 obf: bootstrap._jgz
                  method_1277: (arg0: number) => unknown;

                  // 783 obf: bootstrap._jha
                  method_1278: (arg0: number) => unknown;

                  // 783 obf: bootstrap._jgt
                  method_1279: (arg0: number, arg1: number) => unknown;

                  // 783 obf: bootstrap._jex
                  method_1080: (arg0: unknown) => unknown;

                  // 783 obf: bootstrap._jgv
                  method_1280: (arg0: number) => unknown;

                  // 783 obf: bootstrap._jgc
                  method_1136: () => number;

                  // 783 obf: bootstrap._jgd
                  method_1281: (arg0: number) => number;

                  // 783 obf: bootstrap._jgf
                  method_1282: (arg0: number) => number;

                  // 783 obf: bootstrap._jgi
                  method_1283: (arg0: number, arg1: number) => unknown;

                  // 783 obf: bootstrap._jgj
                  method_1284: (arg0: number, arg1: number) => unknown;

                  // 783 obf: bootstrap._jdz
                  method_1102: () => number;

                  // 783 obf: bootstrap._jdn
                  method_1126: () => number;

                  // 783 obf: bootstrap._jfc
                  method_1078: (arg0: number) => number;

                  // 783 obf: bootstrap._jdv
                  method_1132: (arg0: number, arg1: unknown[]) => unknown;

                  // 783 obf: bootstrap._bbx
                  method_1086: (arg0: number) => unknown;

                  // 783 obf: bootstrap._jez
                  method_1131: (arg0: number) => unknown;

                  // 783 obf: bootstrap._jhr
                  method_1134: (arg0: {
                      method_1156: () => boolean;
                      method_1157: (arg0: number) => { method_300: () => unknown; method_1155: () => unknown };
                  }) => unknown;
              }
            | ModelRaw_,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 783 obf: bootstrap._suj
            method_1285: () => unknown;

            // 783 obf: bootstrap._sui
            method_1286: () => { serialize: () => unknown };

            // 783 obf: bootstrap._frb
            method_1287: () => unknown;

            // 783 obf: bootstrap._sur
            method_1288: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 783 obf: bootstrap._sut
            method_1289: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 783 obf: bootstrap._sun
            method_1290: () => ModelParticleSource[] | undefined;
        },
        arg5?: ModelRT7[],
        arg6?: {
            // 783 obf: bootstrap._bnm
            textureAtlasesInfo: unknown;
            // 783 obf: bootstrap._svs
            modelBounds: unknown;
            // 783 obf: bootstrap._stt
            geometryBatches: unknown[];
            // 783 obf: bootstrap._stz
            billboardBatches: unknown[];
            // 783 obf: bootstrap._jcp
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ): ModelRT7;
    readonly prototype: ModelRT7;
};
