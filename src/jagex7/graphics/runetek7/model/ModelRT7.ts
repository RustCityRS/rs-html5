import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';

import type { Packet } from '../../../bytepacking/Packet';
import type { ModelRaw_ } from './ModelRaw';
import type { ParticleSystem } from '../particles/ParticleSystem';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { Model } from '../../runetek5/model/Model';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';
import { class_169 } from '../../../unidentified/class_169';
import { class_118 } from '../../../unidentified/class_118';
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

// 780 obf: bootstrap.nh
export type ModelRT7 = ModelRT7Impl;

// 780 obf: bootstrap.nh.m
let method_4274: (this: ModelRT7) => void;
// 780 obf: bootstrap.nh.d
let method_4275: (
    this: ModelRT7,
    arg0: {
        // 780 obf: bootstrap._fvf
        method_885: () => number;

        // 780 obf: bootstrap._jhc
        method_1045: (arg0: number) => number;

        // 780 obf: bootstrap._jhd
        method_1046: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhi
        method_1047: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhk
        method_1048: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhm
        method_1049: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhf
        method_1050: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jfk
        method_879: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._jhh
        method_1051: (arg0: number) => unknown;

        // 780 obf: bootstrap._jgo
        method_886: () => number;

        // 780 obf: bootstrap._jgp
        method_1052: (arg0: number) => number;

        // 780 obf: bootstrap._jgs
        method_1053: (arg0: number) => number;

        // 780 obf: bootstrap._jgw
        method_1054: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jgy
        method_1055: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jep
        method_860: () => number;

        // 780 obf: bootstrap._jec
        method_859: () => number;

        // 780 obf: bootstrap._jfn
        method_876: (arg0: number) => number;

        // 780 obf: bootstrap._jel
        method_871: (arg0: number, arg1: unknown[]) => unknown;

        // 780 obf: bootstrap._bck
        method_884: (arg0: number) => unknown;

        // 780 obf: bootstrap._jfl
        method_869: (arg0: number) => unknown;

        // 780 obf: bootstrap._jic
        method_877: (arg0: {
            method_898: () => boolean;
            method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 780 obf: bootstrap.nh.k
let method_4276: (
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
// 780 obf: bootstrap.nh.o
let method_4277: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 780 obf: bootstrap.nh.g
let method_4278: (arg0: class_118[]) => class_118[];

// Candidate method: _bof = getVboMemoryUsage
// Candidate method: _bqa = uploadState
// Candidate method: _ih = gatherDrawCommands
// Candidate method: _iq = destroy

// 780 obf: bootstrap.nh.j
const field_4838 = 1;
// 780 obf: bootstrap.nh.n
const field_4839 = 2;
// 780 obf: bootstrap.nh.e
const field_4840 = 3;
// 780 obf: bootstrap.nh.i
const field_4841 = new Float32Array(3);
// 780 obf: bootstrap.nh.r
const field_4842 = new Float32Array(3);
// 780 obf: bootstrap.nh.p
const field_4843 = new Float32Array(3);
// 780 obf: bootstrap.nh.h
const field_4844 = new Float32Array(4);
// 780 obf: bootstrap.nh.q
const field_4845 = new Float32Array(4);
// 780 obf: bootstrap.nh.b
const field_4846 = mat4.create();
// 780 obf: bootstrap.nh.f
const field_4847 = mat4.create();
// 780 obf: bootstrap.nh.a
const field_4848 = new Array<unknown>(3);
// 780 obf: bootstrap.nh
class ModelRT7Impl {
    // 780 obf: bootstrap.nh._bk
    field_266: {
        method_628: () => unknown;
        method_1064: () => unknown;
        setBlendState: (arg0: boolean) => void;
        method_701: () => void;
        method_702: () => void;
        method_1065: () => void;
        method_571: () => void;
    };
    // 780 obf: bootstrap.nh._ssb
    field_1136: boolean;
    // 780 obf: bootstrap.nh._ssd
    field_1137: boolean;
    // 780 obf: bootstrap.nh._sse
    field_1138: {
        // 780 obf: bootstrap._fvf
        method_885: () => number;

        // 780 obf: bootstrap._jhc
        method_1045: (arg0: number) => number;

        // 780 obf: bootstrap._jhd
        method_1046: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhi
        method_1047: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhk
        method_1048: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhm
        method_1049: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhf
        method_1050: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jfk
        method_879: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._jhh
        method_1051: (arg0: number) => unknown;

        // 780 obf: bootstrap._jgo
        method_886: () => number;

        // 780 obf: bootstrap._jgp
        method_1052: (arg0: number) => number;

        // 780 obf: bootstrap._jgs
        method_1053: (arg0: number) => number;

        // 780 obf: bootstrap._jgw
        method_1054: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jgy
        method_1055: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jep
        method_860: () => number;

        // 780 obf: bootstrap._jec
        method_859: () => number;

        // 780 obf: bootstrap._jfn
        method_876: (arg0: number) => number;

        // 780 obf: bootstrap._jel
        method_871: (arg0: number, arg1: unknown[]) => unknown;

        // 780 obf: bootstrap._bck
        method_884: (arg0: number) => unknown;

        // 780 obf: bootstrap._jfl
        method_869: (arg0: number) => unknown;

        // 780 obf: bootstrap._jic
        method_877: (arg0: {
            method_898: () => boolean;
            method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
        }) => unknown;
    } | null;
    // 780 obf: bootstrap.nh._myn
    field_1139: unknown;
    // 780 obf: bootstrap.nh._bnw
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 780 obf: bootstrap.nh._ssf
    field_1140: unknown;
    // 780 obf: bootstrap.nh._ssh
    field_1141: EffectList;
    // 780 obf: bootstrap.nh._ssi
    field_1142: unknown;
    // 780 obf: bootstrap.nh._ssj
    field_1143: EffectList;
    // 780 obf: bootstrap.nh._ssk
    field_1144: boolean;
    // 780 obf: bootstrap.nh._gra
    aabbUpdated: boolean;
    // 780 obf: bootstrap.nh._grc
    field_1125: {
        method_1024: (arg0: unknown) => void;
        method_1023: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_1020: () => Float32Array;
        getHeight: () => number;
        method_1025: () => unknown;
        serialize: () => unknown;
        method_764: (arg0: {
            // 780 obf: bootstrap._gcd
            method_286: (arg0: number) => void;

            // 780 obf: bootstrap._gcf
            method_288: (arg0: number) => void;

            // 780 obf: bootstrap._isr
            method_290: (arg0: number) => void;

            // 780 obf: bootstrap._itf
            method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 780 obf: bootstrap._isz
            method_295: (arg0: number) => void;
        }) => void;
    } | null;
    // 780 obf: bootstrap.nh._fvs
    method_996: boolean;
    // 780 obf: bootstrap.nh._foc
    field_1113: { method_263: () => boolean } | undefined;
    // 780 obf: bootstrap.nh._jdn
    billboard: null;
    // 780 obf: bootstrap.nh._bnp
    field_1145: null;
    // 780 obf: bootstrap.nh._bnt
    field_1146: boolean;
    // 780 obf: bootstrap.nh._juf
    field_856: boolean;
    // 780 obf: bootstrap.nh._jdk
    particleEmitter: class_118[] | undefined;
    // 780 obf: bootstrap.nh._ssm
    field_1147: number;
    // 780 obf: bootstrap.nh._ssn
    field_1148: number | undefined;
    // 780 obf: bootstrap.nh._sso
    geometryBatches: GeometryBatch[] | undefined;
    // 780 obf: bootstrap.nh._ssp
    field_1149: number | undefined;
    // 780 obf: bootstrap.nh._ssq
    field_1150: number | undefined;
    // 780 obf: bootstrap.nh._sss
    field_1151: number;
    // 780 obf: bootstrap.nh._sst
    billboardBatches: BillboardBatch[] | undefined;
    // 780 obf: bootstrap.bzj._ess
    method_601!: typeof RenderResource.prototype.method_601;
    // 780 obf: bootstrap.bzj._fql
    method_604!: typeof RenderResource.prototype.method_604;
    // 780 obf: bootstrap.bzj._juh
    method_574!: typeof RenderResource.prototype.method_574;
    // 780 obf: bootstrap.bzj._juj
    method_582!: typeof RenderResource.prototype.method_582;
    // 780 obf: bootstrap.bzj._juk
    method_606!: typeof RenderResource.prototype.method_606;
    // 780 obf: bootstrap.bzj._egq
    method_603!: typeof RenderResource.prototype.method_603;
    // 780 obf: bootstrap.bzj._jub
    field_853: number | undefined;
    // 780 obf: bootstrap.bzj._jud
    field_854!: number;
    // 780 obf: bootstrap.bzj._fpm
    field_855!: number;

    // 780 obf: bootstrap.nh.<init>
    constructor(
        arg0?: {
            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => number;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhi
            method_1047: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhk
            method_1048: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhf
            method_1050: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jfk
            method_879: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => number;

            // 780 obf: bootstrap._jgs
            method_1053: (arg0: number) => number;

            // 780 obf: bootstrap._jgw
            method_1054: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jgy
            method_1055: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number;

            // 780 obf: bootstrap._jel
            method_871: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfl
            method_869: (arg0: number) => unknown;

            // 780 obf: bootstrap._jic
            method_877: (arg0: {
                method_898: () => boolean;
                method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => number;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhi
            method_1047: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhk
            method_1048: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhf
            method_1050: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jfk
            method_879: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => number;

            // 780 obf: bootstrap._jgs
            method_1053: (arg0: number) => number;

            // 780 obf: bootstrap._jgw
            method_1054: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jgy
            method_1055: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number;

            // 780 obf: bootstrap._jel
            method_871: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfl
            method_869: (arg0: number) => unknown;

            // 780 obf: bootstrap._jic
            method_877: (arg0: {
                method_898: () => boolean;
                method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
            }) => unknown;
        },
        arg2?: typeof RT7Core,
        arg3?: unknown,
        arg4?: {
            // 780 obf: bootstrap._stb
            method_1056: () => unknown;

            // 780 obf: bootstrap._ssz
            method_1057: () => { serialize: () => unknown };

            // 780 obf: bootstrap._frd
            method_1058: () => unknown;

            // 780 obf: bootstrap._sti
            method_1059: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: bootstrap._stj
            method_1060: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: bootstrap._stf
            method_1061: () => class_118[] | undefined;
        },
        arg5?: {
            method_1058: () => unknown;
            method_1057: () => unknown;
            method_1061: () => class_118[] | undefined;
            method_1059: () => unknown[];
            method_1062: () => number | undefined;
            method_1060: () => unknown[];
        }[],
        arg6?: {
            // 780 obf: bootstrap._bnw
            textureAtlasesInfo: unknown;
            // 780 obf: bootstrap._sul
            modelBounds: unknown;
            // 780 obf: bootstrap._sso
            geometryBatches: unknown[];
            // 780 obf: bootstrap._sst
            billboardBatches: unknown[];
            // 780 obf: bootstrap._jdk
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ) {
        this.field_266 = arg2 as {
            method_628: () => unknown;
            method_1064: () => unknown;
            setBlendState: (arg0: boolean) => void;
            method_701: () => void;
            method_702: () => void;
            method_1065: () => void;
            method_571: () => void;
        };
        this.field_1136 = true;
        this.field_1137 = false;
        this.field_1138 = null;
        this.field_1139 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_1140 = undefined;
        this.field_1141 = new EffectList();
        this.field_1142 = undefined;
        this.field_1143 = new EffectList();
        this.field_1144 = false;
        this.aabbUpdated = false;
        this.field_1125 = null;
        this.method_996 = false;
        this.field_1113 = undefined;
        this.billboard = null;
        this.field_1145 = null;
        this.field_1146 = false;
        this.field_856 = false;
        this.particleEmitter = undefined;
        this.field_1147 = 0;
        this.field_1148 = undefined;
        this.geometryBatches = undefined;
        this.field_1149 = 0;
        this.field_1150 = 0;
        this.field_1151 = 0;
        this.billboardBatches = undefined;
        this.method_7(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 780 obf: bootstrap.nh._bi
    method_7(
        arg0?: {
            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => number;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhi
            method_1047: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhk
            method_1048: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhf
            method_1050: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jfk
            method_879: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => number;

            // 780 obf: bootstrap._jgs
            method_1053: (arg0: number) => number;

            // 780 obf: bootstrap._jgw
            method_1054: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jgy
            method_1055: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number;

            // 780 obf: bootstrap._jel
            method_871: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfl
            method_869: (arg0: number) => unknown;

            // 780 obf: bootstrap._jic
            method_877: (arg0: {
                method_898: () => boolean;
                method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => number;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhi
            method_1047: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhk
            method_1048: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhf
            method_1050: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jfk
            method_879: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => number;

            // 780 obf: bootstrap._jgs
            method_1053: (arg0: number) => number;

            // 780 obf: bootstrap._jgw
            method_1054: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jgy
            method_1055: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number;

            // 780 obf: bootstrap._jel
            method_871: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfl
            method_869: (arg0: number) => unknown;

            // 780 obf: bootstrap._jic
            method_877: (arg0: {
                method_898: () => boolean;
                method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 780 obf: bootstrap._stb
            method_1056: () => unknown;

            // 780 obf: bootstrap._ssz
            method_1057: () => { serialize: () => unknown };

            // 780 obf: bootstrap._frd
            method_1058: () => unknown;

            // 780 obf: bootstrap._sti
            method_1059: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: bootstrap._stj
            method_1060: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: bootstrap._stf
            method_1061: () => class_118[] | undefined;
        },
        arg5?: {
            method_1058: () => unknown;
            method_1057: () => unknown;
            method_1061: () => class_118[] | undefined;
            method_1059: () => unknown[];
            method_1062: () => number | undefined;
            method_1060: () => unknown[];
        }[],
        arg6?: {
            // 780 obf: bootstrap._bnw
            textureAtlasesInfo: unknown;
            // 780 obf: bootstrap._sul
            modelBounds: unknown;
            // 780 obf: bootstrap._sso
            geometryBatches: unknown[];
            // 780 obf: bootstrap._sst
            billboardBatches: unknown[];
            // 780 obf: bootstrap._jdk
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void;
    method_7(
        this: ModelRT7,
        arg0?: {
            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => number;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhi
            method_1047: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhk
            method_1048: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhf
            method_1050: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jfk
            method_879: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => number;

            // 780 obf: bootstrap._jgs
            method_1053: (arg0: number) => number;

            // 780 obf: bootstrap._jgw
            method_1054: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jgy
            method_1055: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number;

            // 780 obf: bootstrap._jel
            method_871: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfl
            method_869: (arg0: number) => unknown;

            // 780 obf: bootstrap._jic
            method_877: (arg0: {
                method_898: () => boolean;
                method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => number;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhi
            method_1047: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhk
            method_1048: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhf
            method_1050: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jfk
            method_879: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => number;

            // 780 obf: bootstrap._jgs
            method_1053: (arg0: number) => number;

            // 780 obf: bootstrap._jgw
            method_1054: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jgy
            method_1055: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number;

            // 780 obf: bootstrap._jel
            method_871: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfl
            method_869: (arg0: number) => unknown;

            // 780 obf: bootstrap._jic
            method_877: (arg0: {
                method_898: () => boolean;
                method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 780 obf: bootstrap._stb
            method_1056: () => unknown;

            // 780 obf: bootstrap._ssz
            method_1057: () => { serialize: () => unknown };

            // 780 obf: bootstrap._frd
            method_1058: () => unknown;

            // 780 obf: bootstrap._sti
            method_1059: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: bootstrap._stj
            method_1060: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: bootstrap._stf
            method_1061: () => class_118[] | undefined;
        },
        arg5?: {
            method_1058: () => unknown;
            method_1057: () => unknown;
            method_1061: () => class_118[] | undefined;
            method_1059: () => unknown[];
            method_1062: () => number | undefined;
            method_1060: () => unknown[];
        }[],
        arg6?: {
            // 780 obf: bootstrap._bnw
            textureAtlasesInfo: unknown;
            // 780 obf: bootstrap._sul
            modelBounds: unknown;
            // 780 obf: bootstrap._sso
            geometryBatches: unknown[];
            // 780 obf: bootstrap._sst
            billboardBatches: unknown[];
            // 780 obf: bootstrap._jdk
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_4275.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_4275.call(this, arg1);
            }

            method_4274.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_4275.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_4275.call(this, arg1, arg3);
            }

            method_4274.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.field_1125 = (AABB as ((arg0: { serializedModel: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                serializedModel: arg6.modelBounds
            }) as {
                method_1024: (arg0: unknown) => void;
                method_1023: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_1020: () => Float32Array;
                getHeight: () => number;
                method_1025: () => unknown;
                serialize: () => unknown;
                method_764: (arg0: {
                    // 780 obf: bootstrap._gcd
                    method_286: (arg0: number) => void;

                    // 780 obf: bootstrap._gcf
                    method_288: (arg0: number) => void;

                    // 780 obf: bootstrap._isr
                    method_290: (arg0: number) => void;

                    // 780 obf: bootstrap._itf
                    method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._isz
                    method_295: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_1147 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1147);
            for (let var1 = 0; var1 < this.field_1147; var1++) {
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
            this.field_1151 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1151);
            for (let var2 = 0; var2 < this.field_1151; var2++) {
                this.billboardBatches[var2] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, arg6.billboardBatches[var2], undefined);
            }
            this.particleEmitter = arg6.particleEmitter as class_118[] | undefined;
            if (this.particleEmitter !== undefined) {
                for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                    this.particleEmitter[var3] = new class_118(
                        this.particleEmitter[var3] as {
                            // 780 obf: bootstrap._nez
                            emitterId?: number;
                            // 780 obf: bootstrap._bpd
                            vertexA?: unknown;
                            // 780 obf: bootstrap._bpf
                            vertexB?: unknown;
                            // 780 obf: bootstrap._bpg
                            vertexC?: unknown;
                            // 780 obf: bootstrap._fvc
                            batchGroupId?: number;
                            // 780 obf: bootstrap._myr
                            field_1071?: Packet;
                        }
                    );
                }
            }
            method_4274.call(this);
        } else if (arg7 !== undefined) {
            this.field_1147 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_1147);
            for (let var4 = 0; var4 < this.field_1147; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_1151 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_1151);
            for (let var5 = 0; var5 < this.field_1151; var5++) {
                this.billboardBatches[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
            }
            const var6 = arg7.method_69();
            if (var6 > 0) {
                this.particleEmitter = new Array<class_118>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    this.particleEmitter[var7] = new class_118({ field_1071: arg7 });
                }
            }
            const var8 = arg7.g1() === 1;
            if (var8) {
                this.textureAtlasesInfo = TextureAtlasesInfo({
                    field_1071: arg7,
                    field_1072: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_1147; var9++) {
                        (this.geometryBatches[var9].method_1006 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_1151; var10++) {
                        (this.billboardBatches[var10].method_1006 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.method_978();
                }
            }
            this.field_1125 = AABB({
                field_1071: arg7
            }) as {
                method_1024: (arg0: unknown) => void;
                method_1023: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_1020: () => Float32Array;
                getHeight: () => number;
                method_1025: () => unknown;
                serialize: () => unknown;
                method_764: (arg0: {
                    // 780 obf: bootstrap._gcd
                    method_286: (arg0: number) => void;

                    // 780 obf: bootstrap._gcf
                    method_288: (arg0: number) => void;

                    // 780 obf: bootstrap._isr
                    method_290: (arg0: number) => void;

                    // 780 obf: bootstrap._itf
                    method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._isz
                    method_295: (arg0: number) => void;
                }) => void;
            } | null;
            method_4274.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_1056()) {
                throw new Error('1361 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_1057().serialize()
            );
            this.field_1125 = AABB(arg4.method_1058() as Float32Array<ArrayBufferLike>) as {
                method_1024: (arg0: unknown) => void;
                method_1023: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_1020: () => Float32Array;
                getHeight: () => number;
                method_1025: () => unknown;
                serialize: () => unknown;
                method_764: (arg0: {
                    // 780 obf: bootstrap._gcd
                    method_286: (arg0: number) => void;

                    // 780 obf: bootstrap._gcf
                    method_288: (arg0: number) => void;

                    // 780 obf: bootstrap._isr
                    method_290: (arg0: number) => void;

                    // 780 obf: bootstrap._itf
                    method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._isz
                    method_295: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_1059();
            this.field_1147 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_1147);
            for (let var12 = 0; var12 < this.field_1147; var12++) {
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
            const var13 = arg4.method_1060();
            this.field_1151 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1151);
            for (let var14 = 0; var14 < this.field_1151; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_1061();
            if (var15 !== undefined) {
                this.particleEmitter = method_4278(var15);
            }
            method_4274.call(this);
        } else if (arg5 !== undefined) {
            this.geometryBatches = new Array<GeometryBatch>(0);
            this.billboardBatches = new Array<BillboardBatch>(0);
            this.field_1125 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                method_1024: (arg0: unknown) => void;
                method_1023: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_1020: () => Float32Array;
                getHeight: () => number;
                method_1025: () => unknown;
                serialize: () => unknown;
                method_764: (arg0: {
                    // 780 obf: bootstrap._gcd
                    method_286: (arg0: number) => void;

                    // 780 obf: bootstrap._gcf
                    method_288: (arg0: number) => void;

                    // 780 obf: bootstrap._isr
                    method_290: (arg0: number) => void;

                    // 780 obf: bootstrap._itf
                    method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._isz
                    method_295: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 780 obf: bootstrap._frd
                    method_1058: () => unknown;

                    // 780 obf: bootstrap._ssz
                    method_1057: () => unknown;

                    // 780 obf: bootstrap._stf
                    method_1061: () => class_118[] | undefined;

                    // 780 obf: bootstrap._sti
                    method_1059: () => unknown[];

                    // 780 obf: bootstrap._ssx
                    method_1062: () => number | undefined;

                    // 780 obf: bootstrap._stj
                    method_1060: () => unknown[];
                } = arg5[var17];
                this.field_1125!.method_1024(var18.method_1058());
                (this.textureAtlasesInfo.method_976 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_976)(
                    var18.method_1057()
                );
                const var19 = var18.method_1061();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_1059();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_998 as ((arg0: typeof var22) => boolean) & typeof var25.method_998)(var22)) {
                            continue;
                        }
                        (var25.method_995 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_995)(
                            var22,
                            var18.method_1062()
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_1062())
                        );
                        this.field_1147++;
                    }
                }
                const var26 = var18.method_1060();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_998 as ((arg0: typeof var28) => boolean) & typeof var31.method_998)(var28)) {
                            continue;
                        }
                        (var31.method_995 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_995)(
                            var28,
                            var18.method_1062()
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
                            )(undefined, var28, undefined, var18.method_1062())
                        );
                        this.field_1151++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32].method_999();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33].method_999();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<class_118>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 780 obf: bootstrap._frd
                        method_1058: () => unknown;

                        // 780 obf: bootstrap._ssz
                        method_1057: () => unknown;

                        // 780 obf: bootstrap._stf
                        method_1061: () => class_118[] | undefined;

                        // 780 obf: bootstrap._sti
                        method_1059: () => unknown[];

                        // 780 obf: bootstrap._ssx
                        method_1062: () => number | undefined;

                        // 780 obf: bootstrap._stj
                        method_1060: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_1061();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_1062();
                        this.particleEmitter[var34++] = new class_118(var39);
                    }
                }
            }
            this.textureAtlasesInfo.method_756();
            method_4274.call(this);
        } else {
            throw new Error('1362 ');
        }
    }

    // 780 obf: bootstrap.nh._ssv
    method_1063(arg0: typeof RT7Core): void;
    method_1063(this: ModelRT7, arg0: typeof RT7Core): void {
        this.field_266 = arg0;
    }

    // 780 obf: bootstrap.nh._ssx
    method_1062(): unknown {
        return this.field_1139;
    }

    // 780 obf: bootstrap.nh._ssz
    method_1057(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 780 obf: bootstrap.nh._frd
    method_1058(): unknown {
        return this.field_1125;
    }

    // 780 obf: bootstrap.nh._stb
    method_1056(): boolean {
        return this.field_1146;
    }

    // 780 obf: bootstrap.nh._std
    method_1066(): boolean {
        return this.field_856;
    }

    // 780 obf: bootstrap.nh._stf
    method_1061(): class_118[] | undefined {
        return this.particleEmitter;
    }

    // 780 obf: bootstrap.nh._stg
    method_1067(): number {
        return this.field_1147 + this.field_1151;
    }

    // 780 obf: bootstrap.nh._sti
    method_1059(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 780 obf: bootstrap.nh._stj
    method_1060(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 780 obf: bootstrap.nh._stl
    method_1068(): boolean {
        return this.field_1147 + this.field_1151 === 0 && this.particleEmitter === undefined;
    }

    // 780 obf: bootstrap.nh._stm
    method_1069(): void;
    method_1069(this: ModelRT7): void {
        this.field_1136 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_1138);
    }

    // 780 obf: bootstrap.nh._stp
    method_1070(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => number;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhi
            method_1047: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhk
            method_1048: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhf
            method_1050: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jfk
            method_879: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => number;

            // 780 obf: bootstrap._jgs
            method_1053: (arg0: number) => number;

            // 780 obf: bootstrap._jgw
            method_1054: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jgy
            method_1055: (arg0: number, arg1: number) => unknown;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number;

            // 780 obf: bootstrap._jel
            method_871: (arg0: number, arg1: unknown[]) => unknown;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfl
            method_869: (arg0: number) => unknown;

            // 780 obf: bootstrap._jic
            method_877: (arg0: {
                method_898: () => boolean;
                method_899: (arg0: number) => { method_199: unknown; method_200: unknown };
            }) => unknown;
        }
    ): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg2; var3++) {
            const var4 = arg0![var3];
            const var5 = var4.method_114();
            if (var5 !== AlphaMode.field_925) {
                arg1![var1++] = var4;
            } else {
                arg1![arg2 - 1 - var2++] = var4;
                if (arg3 !== undefined) {
                    (var4.method_1001 as ((arg0: typeof arg3) => void) & typeof var4.method_1001)(arg3);
                }
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.nh.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1146) {
            throw new Error('1364 ');
        }
        for (let var1 = 0; var1 < this.field_1147; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_1151; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.field_1125!.transform(arg0);
    }

    // 780 obf: bootstrap.nh.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_1146) {
            throw new Error('1365 ');
        }
        for (let var1 = 0; var1 < this.field_1147; var1++) {
            this.geometryBatches![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_1151; var2++) {
            this.billboardBatches![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.field_1125!.translate(arg0);
    }

    // 780 obf: bootstrap.nh.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_1146) {
            throw new Error('1366 ');
        }
        for (let var1 = 0; var1 < this.field_1147; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1151; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.method_37(arg0, field_4846);
        this.field_1125!.transform(field_4846);
    }

    // 780 obf: bootstrap.nh._fwf
    method_1005(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_1146) {
            throw new Error('1367 ');
        }
        const var1 = this.field_1125!.method_1020()[1];
        const var2 = this.field_1125!.getHeight();
        for (let var3 = 0; var3 < this.field_1147; var3++) {
            (
                this.geometryBatches![var3].method_1005 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4276
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4276);
        }
        for (let var4 = 0; var4 < this.field_1151; var4++) {
            (
                this.billboardBatches![var4].method_1005 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4276
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4276);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_1013().field_1124;
                var6[1] = method_4276(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_1014().field_1124;
                var7[1] = method_4276(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_1015().field_1124;
                var8[1] = method_4276(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 780 obf: bootstrap.nh._stt
    method_1071(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
                var1 = mat4.method_22();
                mat4.method_47(var1, var11);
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
                    var1 = mat4.method_22();
                }
                mat4.method_49(var1, var13);
            }
        }
        let var15 = var3 + var6;
        if (var4 + var5 > var15) {
            var15 = var4 + var5;
        }
        if (var15 !== 0) {
            field_4841[0] = field_4841[2] = 0;
            field_4841[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4.method_22();
            }
            mat4.translate(var1, field_4841);
        }
        return var1;
    }

    // 780 obf: bootstrap.nh._stv
    method_1072(): boolean {
        if (this.field_1151 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_1147; var1++) {
            if (this.geometryBatches![var1].method_114() === AlphaMode.field_925) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.nh._stx
    method_1073(): boolean {
        for (let var1 = 0; var1 < this.field_1147; var1++) {
            if (this.geometryBatches![var1].method_114() !== AlphaMode.field_925) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.nh._bqa
    method_617(arg0?: boolean): undefined {
        if (this.field_1146 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1147; var1++) {
            (
                this.geometryBatches![var1].method_617 as ((arg0: {
                    method_628: () => unknown;
                    method_1064: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_701: () => void;
                    method_702: () => void;
                    method_1065: () => void;
                    method_571: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_617
            )(this.field_266);
        }
        for (let var2 = 0; var2 < this.field_1151; var2++) {
            (
                this.billboardBatches![var2].method_617 as ((arg0: {
                    method_628: () => unknown;
                    method_1064: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_701: () => void;
                    method_702: () => void;
                    method_1065: () => void;
                    method_571: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_617
            )(this.field_266);
        }
        this.field_1146 = true;
    }

    // 780 obf: bootstrap.nh._stz
    method_1074(): boolean | undefined {
        if (!this.field_1136) {
            (globalThis as typeof globalThis & { method_1069: () => void }).method_1069();
        }
        if (!this.field_1136) {
            return false;
        }
    }

    // 780 obf: bootstrap.nh._sud
    method_1075(arg0: unknown): void {
        this.field_1113 = arg0 as { method_263: () => boolean } | undefined;
        if (this.field_1113 === null || !this.method_996) {
            this.field_1113 = undefined;
        }
    }

    // 780 obf: bootstrap.nh._suf
    method_1076(
        arg0: {
            // 780 obf: bootstrap._izy
            field_1135: unknown;
        },
        arg1: unknown
    ): void {
        this.field_1144 = false;
        const var1 = EffectManager.method_889();
        if (var1!.method_735(EffectId.field_386)) {
            const var2 = var1!.method_703(EffectId.field_386);
            if ((var2 as { method_579: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_579(arg1, this.field_1125!.method_1025(), arg0.field_1135)) {
                this.field_1144 = true;
            }
        }
    }

    // 780 obf: bootstrap.nh._suh
    method_1077(arg0?: number, arg1?: number[]): boolean {
        this.field_1149 = 0;
        this.field_1150 = this.field_1147;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_1113 !== undefined && this.field_1113.method_263())) {
                if (arg0 !== AlphaMode.field_925) {
                    return false;
                }
            } else if (arg0 === AlphaMode.field_925) {
                this.field_1149 = this.field_1148;
            } else {
                this.field_1150 = this.field_1148;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.nh._bqx
    method_1078(arg0: boolean): void {
        const var1 = EffectManager.method_889();
        this.field_1140 = ShaderType.field_769;
        this.field_1141.enable(EffectType.field_305);
        if (this.field_266.method_628()) {
            this.field_1141.enable(EffectType.field_306);
        }
        if (this.field_1113 !== undefined) {
            this.field_1141.enable(EffectType.field_299);
        }
        const var2 = var1!.method_703(EffectId.field_385);
        if (var2.method_664() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_1141.enable(EffectType.field_288);
            if (this.textureAtlasesInfo.method_975()) {
                this.field_1141.enable(EffectType.field_289);
            }
        }
        if (arg0) {
            this.field_1142 = ShaderType.field_771;
            this.field_1143 = new EffectList([EffectType.field_288]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_975()) {
                this.field_1143.enable(EffectType.field_289);
            }
            if (this.field_1144) {
                this.field_1143.enable(EffectType.field_295);
            }
            if (this.field_1113 !== undefined) {
                this.field_1143.enable(EffectType.field_300);
            }
        }
    }

    // 780 obf: bootstrap.nh._bqz
    method_1079(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_1082(arg0, arg1, arg2);
        this.field_1141.enable(EffectType.field_291);
        this.field_1143.enable(EffectType.field_291);
    }

    // 780 obf: bootstrap.nh._bra
    method_1080(arg0: boolean): void {
        const var1 = EffectManager.method_889();
        this.field_1140 = ShaderType.field_769;
        this.field_1141.enable(EffectType.field_304);
        this.field_1141.enable(EffectType.field_305);
        if (this.field_266.method_628()) {
            this.field_1141.enable(EffectType.field_306);
        }
        if (this.field_1113 !== undefined) {
            this.field_1141.enable(EffectType.field_299);
        }
        const var2 = var1!.method_703(EffectId.field_385);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1141.enable(EffectType.field_288);
            if (this.textureAtlasesInfo.method_975()) {
                this.field_1141.enable(EffectType.field_289);
            }
        }
        if (arg0) {
            this.field_1142 = ShaderType.field_771;
            this.field_1143 = new EffectList([EffectType.field_288]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_975()) {
                this.field_1143.enable(EffectType.field_289);
            }
            if (this.field_1144) {
                this.field_1143.enable(EffectType.field_295);
            }
            if (this.field_1113 !== undefined) {
                this.field_1143.enable(EffectType.field_300);
            }
        }
    }

    // 780 obf: bootstrap.nh._brc
    method_1081(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_889();
        this.field_1140 = ShaderType.field_769;
        this.field_1141.enable(EffectType.field_304);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1141.enable(EffectType.field_288);
            if (this.textureAtlasesInfo.method_975()) {
                this.field_1141.enable(EffectType.field_289);
            }
        }
        if (!arg1) {
            if (this.field_1113 !== undefined) {
                this.field_1141.enable(EffectType.field_299);
            }
            if (arg2 && var1!.method_735(EffectId.field_297)) {
                this.field_1141.enable(EffectType.field_297);
            }
        }
        if (arg0) {
            this.field_1142 = ShaderType.field_771;
            this.field_1143 = new EffectList([EffectType.field_288]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_975()) {
                this.field_1143.enable(EffectType.field_289);
            }
            if (this.field_1113 !== undefined) {
                this.field_1143.enable(EffectType.field_300);
            }
        }
        this.field_1141.enable(EffectType.field_312);
        this.field_1143.enable(EffectType.field_312);
    }

    // 780 obf: bootstrap.nh._bre
    method_1082(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_889();
        this.field_1140 = ShaderType.field_769;
        this.field_1141.enable(EffectType.field_304);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_1141.enable(EffectType.field_288);
            if (this.textureAtlasesInfo.method_975()) {
                this.field_1141.enable(EffectType.field_289);
            }
        }
        if (arg1) {
            this.field_1141.enable(EffectType.field_283);
        } else {
            this.field_1141.enable(EffectType.field_284);
        }
        if (this.field_1144) {
            this.field_1141.enable(EffectType.field_295);
        }
        if (!arg1) {
            const var2 = var1!.method_703(EffectId.field_384);
            if (var2.isEnabled() && (var2 as { method_649: () => number }).method_649() > 0) {
                this.field_1141.enable(EffectType.field_286);
            }
            if (var1!.method_735(EffectId.field_385)) {
                this.field_1141.enable(EffectType.field_290);
                if (this.field_266.method_628()) {
                    this.field_1141.enable(EffectType.field_306);
                }
                const var3 = var1!.method_703(EffectId.field_385);
                ShadowQuality.method_605(this.field_1141, var3.method_664());
            }
            if (this.field_1113 !== undefined) {
                this.field_1141.enable(EffectType.field_299);
            }
            if (arg2 && var1!.method_735(EffectId.field_297)) {
                this.field_1141.enable(EffectType.field_297);
            }
        }
        if (ReflectionManager.method_949()) {
            this.field_1141.enable(EffectType.field_301);
        }
        if (var1!.method_735(EffectId.field_313)) {
            this.field_1141.enable(EffectType.field_313);
        }
        if (arg0) {
            this.field_1142 = ShaderType.field_771;
            this.field_1143 = new EffectList([EffectType.field_288]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_975()) {
                this.field_1143.enable(EffectType.field_289);
            }
            if (this.field_1144) {
                this.field_1143.enable(EffectType.field_295);
            }
            if (this.field_1113 !== undefined) {
                this.field_1143.enable(EffectType.field_300);
            }
        }
    }

    // 780 obf: bootstrap.nh._brk
    method_768(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._izy
            field_1135: unknown;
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
        this.method_1074();
        if (ReflectionManager.method_950()) {
            return;
        }
        this.method_1075(arg4);
        this.method_1076(arg1, arg2);
        if (!this.method_1077(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_393);
        const var3 = var1!.method_178(EffectId.field_385);
        const var4 = var1!.method_178(EffectId.field_291);
        const var5 = var1!.method_178(EffectId.field_395);
        const var6 = var1!.method_178(EffectId.field_312);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_1151 > 0 && (arg6 === undefined || arg6 === AlphaMode.field_925);
        this.field_1141.method_179();
        this.field_1143.method_179();
        if (var2) {
            return;
        } else if (var3) {
            this.method_1078(var7);
        } else if (var4) {
            this.method_1079(var7, arg5, arg8);
        } else if (var5) {
            this.method_1080(var7);
        } else if (var6) {
            this.method_1081(var7, arg5, arg8);
        } else {
            this.method_1082(var7, arg5, arg8);
            if (this.field_266.method_1064()) {
                this.field_1141.enable(EffectType.field_291);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_1149; var9! < this.field_1150!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_768 as ((
                        arg0_2: {
                            method_628: () => unknown;
                            method_1064: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_701: () => void;
                            method_702: () => void;
                            method_1065: () => void;
                            method_571: () => void;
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
                        arg10: { method_263: () => boolean } | undefined,
                        arg11: typeof arg9
                    ) => number) &
                        typeof GeometryBatch.prototype.method_768
                )(
                    this.field_266,
                    var1,
                    this.field_1140,
                    this.field_1141,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_1113,
                    arg9
                );
        }
        if (var7) {
            this.field_266.setBlendState(true);
            this.field_266.method_701();
            for (let var10: number | undefined = 0; var10 < this.field_1151; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_768 as ((
                            arg0: {
                                method_628: () => unknown;
                                method_1064: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                method_701: () => void;
                                method_702: () => void;
                                method_1065: () => void;
                                method_571: () => void;
                            },
                            arg1_2: typeof var1,
                            arg2_2: unknown,
                            arg3: EffectList,
                            arg4: typeof arg1,
                            arg5: typeof arg2,
                            arg6: TextureAtlasesInfo | undefined,
                            arg7_2: typeof arg7,
                            arg8: { method_263: () => boolean } | undefined,
                            arg9_2: typeof arg9
                        ) => boolean) &
                            typeof BillboardBatch.prototype.method_768
                    )(
                        this.field_266,
                        var1,
                        this.field_1142,
                        this.field_1143,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_1113,
                        arg9
                    );
            }
            this.field_266.method_702();
        }
        this.field_266.method_1065();
        this.field_266.method_571();
        return var8;
    }

    // 780 obf: bootstrap.nh._ih
    method_707(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._izy
            field_1135: unknown;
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
        this.method_1074();
        if (ReflectionManager.method_950()) {
            return;
        }
        this.method_1075(arg5);
        this.method_1076(arg2, arg3);
        if (!this.method_1077(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_393);
        const var3 = var1!.method_178(EffectId.field_385);
        const var4 = var1!.method_178(EffectId.field_291);
        const var5 = var1!.method_178(EffectId.field_395);
        const var6 = var1!.method_178(EffectId.field_312);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_1151 > 0 && (arg7 === undefined || arg7 === AlphaMode.field_925);
        this.field_1141.method_179();
        this.field_1143.method_179();
        if (var2) {
            return;
        } else if (var3) {
            this.method_1078(var7);
        } else if (var4) {
            this.method_1079(var7, arg6, arg9);
        } else if (var5) {
            this.method_1080(var7);
        } else if (var6) {
            this.method_1081(var7, arg6, arg9);
        } else {
            this.method_1082(var7, arg6, arg9);
            if (this.field_266.method_1064()) {
                this.field_1141.enable(EffectType.field_291);
            }
        }

        if (arg0.isDrawGathering(arg0.field_1152)) {
            this.method_1083(arg0, var7, arg0.field_1152, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1152 !== RenderPassType.field_312 && arg0.isDrawGathering(RenderPassType.field_312)) {
            this.field_1141.method_179();
            this.field_1143.method_179();
            this.method_1081(var7, arg6, arg9);
            this.method_1083(arg0, var7, RenderPassType.field_312, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1152 !== RenderPassType.field_395 && arg0.isDrawGathering(RenderPassType.field_395)) {
            this.field_1141.method_179();
            this.field_1143.method_179();
            this.method_1080(var7);
            this.method_1083(arg0, var7, RenderPassType.field_395, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_1152 !== RenderPassType.field_291 && arg0.isDrawGathering(RenderPassType.field_291)) {
            var7 = false;
            this.field_1141.method_179();
            this.field_1143.method_179();
            this.method_1079(var7, arg6, arg9);
            this.method_1083(arg0, var7, RenderPassType.field_291, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_266.method_1065();
    }

    // 780 obf: bootstrap.nh._brg
    method_1083(
        arg0: DrawableQueueManager,
        arg1: boolean,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._izy
            field_1135: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: number[],
        arg7: unknown,
        arg8: unknown
    ): void {
        const var1 = EffectManager.method_889();
        const var2 = EffectListPool.allocate();
        var2.method_179();
        this.field_1141.method_253(var2);
        for (let var3: number | undefined = this.field_1149; var3! < this.field_1150!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].method_707 as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        method_628: () => unknown;
                        method_1064: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        method_701: () => void;
                        method_702: () => void;
                        method_1065: () => void;
                        method_571: () => void;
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
                    arg11: { method_263: () => boolean } | undefined,
                    arg12: typeof arg8
                ) => unknown) &
                    typeof GeometryBatch.prototype.method_707
            )(
                arg0,
                this.field_266,
                var1,
                this.field_1140,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_1113,
                arg8
            );
            arg0.method_1086(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.method_179();
            this.field_1143.method_253(var5);
            for (let var6: number | undefined = 0; var6 < this.field_1151; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].method_707 as (
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            method_628: () => unknown;
                            method_1064: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_701: () => void;
                            method_702: () => void;
                            method_1065: () => void;
                            method_571: () => void;
                        },
                        arg4_2: typeof var1,
                        arg5: unknown,
                        arg6_2: typeof var5,
                        arg7: typeof arg3,
                        arg8_2: typeof arg4,
                        arg9: TextureAtlasesInfo | undefined,
                        arg10: typeof arg6,
                        arg11: { method_263: () => boolean } | undefined,
                        arg12: typeof arg8
                    ) => unknown
                )(
                    arg0,
                    true,
                    false,
                    this.field_266,
                    var1,
                    this.field_1142,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_1113,
                    arg8
                );
                arg0.method_1086(arg2, var7);
            }
        }
    }

    // 780 obf: bootstrap.nh._sui
    method_1084(
        arg0: ParticleSystem,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: { method_269: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[] },
        arg3?: number[]
    ): undefined {
        let var1: unknown;
        let var2: unknown;
        let var3: unknown;

        if (this.particleEmitter === undefined) {
            return;
        }
        if (arg2 === null || !this.method_996) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_1016()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_1013();
            const var8 = var5.method_1014();
            const var9 = var5.method_1015();
            vec3.set(var7.field_1124, field_4841);
            vec3.set(var8.field_1124, field_4842);
            vec3.set(var9.field_1124, field_4843);
            if (arg2 !== undefined) {
                if (var7.field_1046 !== undefined) {
                    var1 = arg2.method_269(null, var7.field_1046, field_4847);
                    mat4.method_44(var1 as number[] | Float32Array<ArrayBufferLike>, field_4841);
                }
                if (var8.field_1046 !== undefined) {
                    if (var8.field_1046 === var7.field_1046) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_269(null, var8.field_1046, field_4847);
                    }
                    mat4.method_44(var2 as number[] | Float32Array<ArrayBufferLike>, field_4842);
                }
                if (var9.field_1046 !== undefined) {
                    if (var9.field_1046 === var7.field_1046) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_269(null, var9.field_1046, field_4847);
                    }
                    mat4.method_44(var3 as number[] | Float32Array<ArrayBufferLike>, field_4843);
                }
            }
            mat4.method_38(arg1, field_4841);
            mat4.method_38(arg1, field_4842);
            mat4.method_38(arg1, field_4843);
            arg0.method_1087(this.particleEmitter[var4], field_4841, field_4842, field_4843);
        }
    }

    // 780 obf: bootstrap.nh._suk
    method_1085(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.method_759();
    }

    // 780 obf: bootstrap.nh._bcy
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
        if (this.field_1146) {
            throw new Error('1368 ');
        }
        if (this.field_856) {
            throw new Error('1369 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_4277(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.field_1125!.serialize()
        };
        for (let var2 = 0; var2 < this.field_1147; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_1151; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 780 obf: bootstrap.nh._fvq
    method_764(arg0: {
        // 780 obf: bootstrap._gcd
        method_286: (arg0: number) => void;

        // 780 obf: bootstrap._gcf
        method_288: (arg0: number) => void;

        // 780 obf: bootstrap._isr
        method_290: (arg0: number) => void;

        // 780 obf: bootstrap._itf
        method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 780 obf: bootstrap._isz
        method_295: (arg0: number) => void;
    }): void {
        if (this.field_1146) {
            throw new Error('1370 ');
        }
        if (this.field_856) {
            throw new Error('1371 ');
        }
        arg0.method_286(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_1147; var1++) {
            this.geometryBatches![var1].method_764(arg0);
        }
        arg0.method_286(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_1151; var2++) {
            this.billboardBatches![var2].method_764(arg0);
        }
        if (this.particleEmitter !== undefined) {
            arg0.method_288(this.particleEmitter.length);
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].method_764(arg0);
            }
        } else {
            arg0.method_288(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            arg0.method_286(1);
            this.textureAtlasesInfo.method_764(arg0, false, false);
        } else {
            arg0.method_286(0);
        }
        this.field_1125!.method_764(arg0);
    }

    // 780 obf: bootstrap.nh._iq
    method_607(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_607();
        }
        for (let var1 = 0; var1 < this.field_1147; var1++) {
            (
                this.geometryBatches![var1].method_607 as ((arg0: {
                    method_628: () => unknown;
                    method_1064: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_701: () => void;
                    method_702: () => void;
                    method_1065: () => void;
                    method_571: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_607
            )(this.field_266);
        }
        for (let var2 = 0; var2 < this.field_1151; var2++) {
            (
                this.billboardBatches![var2].method_607 as ((arg0: {
                    method_628: () => unknown;
                    method_1064: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_701: () => void;
                    method_702: () => void;
                    method_1065: () => void;
                    method_571: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_607
            )(this.field_266);
        }
        this.particleEmitter = undefined;
        this.field_856 = true;
    }

    // 780 obf: bootstrap.nh._bof
    method_602(): number {
        if (this.field_1146) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_1147; var2++) {
                var1 += this.geometryBatches![var2].method_997();
            }
            for (let var3 = 0; var3 < this.field_1151; var3++) {
                var1 += this.billboardBatches![var3].method_997();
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
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: bootstrap.nh.m
method_4274 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_1147);
    this.field_1148 = this.method_1070(this.geometryBatches, var1, this.field_1147);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_1147; var2++) {
        if (this.geometryBatches[var2].method_996()) {
            this.method_996 = true;
            break;
        }
    }
    if (!this.method_996) {
        for (let var3 = 0; var3 < this.field_1151; var3++) {
            if (this.billboardBatches![var3].method_996()) {
                this.method_996 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_16 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_832
    );
};

// 780 obf: bootstrap.nh.d
method_4275 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 780 obf: bootstrap._fvf
        method_885: () => number;

        // 780 obf: bootstrap._jhc
        method_1045: (arg0: number) => number;

        // 780 obf: bootstrap._jhd
        method_1046: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhi
        method_1047: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhk
        method_1048: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhm
        method_1049: (arg0: number) => unknown;

        // 780 obf: bootstrap._jhf
        method_1050: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jfk
        method_879: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._jhh
        method_1051: (arg0: number) => unknown;

        // 780 obf: bootstrap._jgo
        method_886: () => number;

        // 780 obf: bootstrap._jgp
        method_1052: (arg0: number) => number;

        // 780 obf: bootstrap._jgs
        method_1053: (arg0: number) => number;

        // 780 obf: bootstrap._jgw
        method_1054: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jgy
        method_1055: (arg0: number, arg1: number) => unknown;

        // 780 obf: bootstrap._jep
        method_860: () => number;

        // 780 obf: bootstrap._jec
        method_859: () => number;

        // 780 obf: bootstrap._jfn
        method_876: (arg0: number) => number;

        // 780 obf: bootstrap._jel
        method_871: (arg0: number, arg1: unknown[]) => unknown;

        // 780 obf: bootstrap._bck
        method_884: (arg0: number) => unknown;

        // 780 obf: bootstrap._jfl
        method_869: (arg0: number) => unknown;

        // 780 obf: bootstrap._jic
        method_877: (arg0: {
            method_898: () => boolean;
            method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_1138 = arg0;

    if (!MaterialManager.method_831() || !BillboardManager.method_898()) {
        this.field_1136 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_1151 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_885();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_899(arg0.method_1045(var4));
        const var6 = MaterialManager.method_801(var5!.method_199());
        if (var5!.method_200()) {
            var2[arg0.method_1046(var4) as number] = true;
        }
        const var7 = arg0.method_1047(var4);
        var1 = arg0.method_1048(var4);
        const var8 = arg0.method_1049(var4);
        const var9 = (class_169 as ((arg0: unknown) => class_169) & typeof class_169)({
            field_1043: var5,
            vertexA: arg0.method_1050(var4, 0),
            vertexB: arg0.method_1050(var4, 1),
            vertexC: arg0.method_1050(var4, 2),
            field_1044: arg0.method_879(arg0.method_1046(var4)),
            field_1046: var7,
            field_1047: var1,
            field_1048: var8,
            field_1045: arg0.method_1051(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_1151; var11++) {
            var10 = (
                this.billboardBatches[var11].method_1044 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_1044
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_1151] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_1151].method_1044 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_1044
            )(var9, var6, var7, var1, var8);
            this.field_1151++;
        }
    }
    const var12 = arg0.method_886();
    if (var12 > 0) {
        this.particleEmitter = new Array<class_118>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_1052(var13);
            const var15 = ParticleManager.method_838(var14);
            if (var15.method_200()) {
                var2[arg0.method_1053(var13)] = true;
            }
            const var16 = {
                field_1124: arg0.method_1054(var13, 0),
                field_1046: arg0.method_1055(var13, 0)
            };
            const var17 = {
                field_1124: arg0.method_1054(var13, 1),
                field_1046: arg0.method_1055(var13, 1)
            };
            const var18 = {
                field_1124: arg0.method_1054(var13, 2),
                field_1046: arg0.method_1055(var13, 2)
            };
            this.particleEmitter[var13] = new class_118({
                emitterId: var14,
                vertexA: var16,
                vertexB: var17,
                vertexC: var18
            });
        }
    }
    let var19 = 0;
    const var20 = new Array<GeometryBatch>(0);
    const var21 = arg0.method_860();
    const var22 = arg0.method_859();
    for (let var23 = 0; var23 < var21; var23++) {
        if (var2[var23] === true) {
            continue;
        }
        let var24: unknown = undefined;
        const var25 = arg0.method_876(var23);
        if (var25 !== undefined) {
            var24 = MaterialManager.method_801(var25);
        }
        const var26 = arg0.method_871(var23, field_4848);
        var1 = arg0.method_884(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_869(var23)) {
            var27 = AlphaMode.field_925;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_1000 as (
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
            if (!(var20[var19].method_1000 as (arg0: number, arg1: typeof var24, arg2: number[] | undefined, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26 as number[] | undefined, var1, var27)) {
                throw new Error('1363 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_877 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_877>) & typeof arg0.method_877
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.method_966(var30 as number[]) as TextureAtlasesInfo | undefined;
    }
    this.field_1147 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_1147);
    this.field_1148 = (
        this.method_1070 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_1070
    )(var20, this.geometryBatches, this.field_1147, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_1115: number[]; field_1116: number }>(var22);
    for (let var33 = 0; var33 < this.field_1147; var33++) {
        (
            this.geometryBatches[var33].method_1002 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_1002
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_1115[0] /= var35.field_1116;
            var35.field_1115[1] /= var35.field_1116;
            var35.field_1115[2] /= var35.field_1116;
            vec3.normalize(var35.field_1115);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_1147; var38++) {
        (
            this.geometryBatches[var38].method_1003 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_1003
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_1151; var39++) {
        (
            this.billboardBatches[var39].method_1003 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_1003
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.field_1125 = AABB(var36, var37) as {
        method_1024: (arg0: unknown) => void;
        method_1023: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_1020: () => Float32Array;
        getHeight: () => number;
        method_1025: () => unknown;
        serialize: () => unknown;
        method_764: (arg0: {
            // 780 obf: bootstrap._gcd
            method_286: (arg0: number) => void;

            // 780 obf: bootstrap._gcf
            method_288: (arg0: number) => void;

            // 780 obf: bootstrap._isr
            method_290: (arg0: number) => void;

            // 780 obf: bootstrap._itf
            method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 780 obf: bootstrap._isz
            method_295: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.field_1125!.method_1023(var41.method_1013().field_1124);
            this.field_1125!.method_1023(var41.method_1014().field_1124);
            this.field_1125!.method_1023(var41.method_1015().field_1124);
        }
    }
    this.aabbUpdated = true;
    if (this.field_266 !== undefined) {
        this.method_617(true);
    }
    var31 = undefined;
    (var32 as { field_1115: number[]; field_1116: number }[] | undefined) = undefined;
    this.field_1137 = true;
};

// 780 obf: bootstrap.nh.k
method_4276 = (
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
    if (arg0 === HillChange.field_1023) {
        return arg7 + arg2(arg6, arg8);
    } else if (arg0 === HillChange.field_1024) {
        const var1 = (arg7 * 65535) / arg4;
        if (var1 < arg1) {
            return arg7 + (arg2(arg6, arg8) * (arg1 - var1)) / arg1;
        } else {
            return arg7;
        }
    } else if (arg0 === HillChange.field_1026) {
        const var2 = arg3(arg6, arg8);
        if (var2 === undefined) {
            return arg7;
        } else {
            return arg7 + var2 - arg5;
        }
    } else if (arg0 === HillChange.field_1027) {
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

// 780 obf: bootstrap.nh.o
method_4277 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 780 obf: bootstrap.nh.g
method_4278 = (arg0: class_118[]) => {
    const var1 = new Array<class_118>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new class_118(arg0[var2].serialize());
    }
    return var1;
};

// 780 obf: bootstrap.nh
export const ModelRT7 = ModelRT7Impl as {
    new (
        arg0?: Model,
        arg1?:
            | {
                  // 780 obf: bootstrap._fvf
                  method_885: () => number;

                  // 780 obf: bootstrap._jhc
                  method_1045: (arg0: number) => number;

                  // 780 obf: bootstrap._jhd
                  method_1046: (arg0: number) => unknown;

                  // 780 obf: bootstrap._jhi
                  method_1047: (arg0: number) => unknown;

                  // 780 obf: bootstrap._jhk
                  method_1048: (arg0: number) => unknown;

                  // 780 obf: bootstrap._jhm
                  method_1049: (arg0: number) => unknown;

                  // 780 obf: bootstrap._jhf
                  method_1050: (arg0: number, arg1: number) => unknown;

                  // 780 obf: bootstrap._jfk
                  method_879: (arg0: unknown) => unknown;

                  // 780 obf: bootstrap._jhh
                  method_1051: (arg0: number) => unknown;

                  // 780 obf: bootstrap._jgo
                  method_886: () => number;

                  // 780 obf: bootstrap._jgp
                  method_1052: (arg0: number) => number;

                  // 780 obf: bootstrap._jgs
                  method_1053: (arg0: number) => number;

                  // 780 obf: bootstrap._jgw
                  method_1054: (arg0: number, arg1: number) => unknown;

                  // 780 obf: bootstrap._jgy
                  method_1055: (arg0: number, arg1: number) => unknown;

                  // 780 obf: bootstrap._jep
                  method_860: () => number;

                  // 780 obf: bootstrap._jec
                  method_859: () => number;

                  // 780 obf: bootstrap._jfn
                  method_876: (arg0: number) => number;

                  // 780 obf: bootstrap._jel
                  method_871: (arg0: number, arg1: unknown[]) => unknown;

                  // 780 obf: bootstrap._bck
                  method_884: (arg0: number) => unknown;

                  // 780 obf: bootstrap._jfl
                  method_869: (arg0: number) => unknown;

                  // 780 obf: bootstrap._jic
                  method_877: (arg0: {
                      method_898: () => boolean;
                      method_899: (arg0: number) => { method_199: () => unknown; method_200: () => unknown };
                  }) => unknown;
              }
            | ModelRaw_,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 780 obf: bootstrap._stb
            method_1056: () => unknown;

            // 780 obf: bootstrap._ssz
            method_1057: () => { serialize: () => unknown };

            // 780 obf: bootstrap._frd
            method_1058: () => unknown;

            // 780 obf: bootstrap._sti
            method_1059: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: bootstrap._stj
            method_1060: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 780 obf: bootstrap._stf
            method_1061: () => class_118[] | undefined;
        },
        arg5?: ModelRT7[],
        arg6?: {
            // 780 obf: bootstrap._bnw
            textureAtlasesInfo: unknown;
            // 780 obf: bootstrap._sul
            modelBounds: unknown;
            // 780 obf: bootstrap._sso
            geometryBatches: unknown[];
            // 780 obf: bootstrap._sst
            billboardBatches: unknown[];
            // 780 obf: bootstrap._jdk
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ): ModelRT7;
    readonly prototype: ModelRT7;
};
