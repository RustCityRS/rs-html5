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
import { class_66 } from '../../../unidentified/class_66';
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

// 854 obf: bootstrap.bdj
export type ModelRT7 = ModelRT7Impl;

// 854 obf: bootstrap.bdj.k
let method_4315: (this: ModelRT7) => void;
// 854 obf: bootstrap.bdj.d
let method_4316: (
    this: ModelRT7,
    arg0: {
        // 854 obf: bootstrap._fza
        method_871: () => number;

        // 854 obf: bootstrap._jrb
        method_895: (arg0: number) => number;

        // 854 obf: bootstrap._jrd
        method_896: (arg0: number) => unknown;

        // 854 obf: bootstrap._jrh
        method_897: (arg0: number) => unknown;

        // 854 obf: bootstrap._jri
        method_898: (arg0: number) => unknown;

        // 854 obf: bootstrap._jrk
        method_899: (arg0: number) => unknown;

        // 854 obf: bootstrap._jre
        method_900: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jpm
        method_717: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._jrf
        method_901: (arg0: number) => unknown;

        // 854 obf: bootstrap._jqo
        method_872: () => number;

        // 854 obf: bootstrap._jqp
        method_902: (arg0: number) => number;

        // 854 obf: bootstrap._jqt
        method_903: (arg0: number) => number;

        // 854 obf: bootstrap._jqv
        method_904: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jqw
        method_905: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jor
        method_737: () => number;

        // 854 obf: bootstrap._jog
        method_861: () => number;

        // 854 obf: bootstrap._jpp
        method_715: (arg0: number) => number;

        // 854 obf: bootstrap._joo
        method_867: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: bootstrap._bci
        method_721: (arg0: number) => unknown;

        // 854 obf: bootstrap._jpn
        method_866: (arg0: number) => unknown;

        // 854 obf: bootstrap._jsa
        method_869: (arg0: {
            method_883: () => boolean;
            method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 854 obf: bootstrap.bdj.n
let method_4317: (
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
// 854 obf: bootstrap.bdj.q
let method_4318: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 854 obf: bootstrap.bdj.h
let method_4319: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// Candidate method: _boi = getVboMemoryUsage
// Candidate method: _bqo = uploadState
// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy

// 854 obf: bootstrap.bdj.m
const field_4796 = 1;
// 854 obf: bootstrap.bdj.o
const field_4797 = 2;
// 854 obf: bootstrap.bdj.e
const field_4798 = 3;
// 854 obf: bootstrap.bdj.j
const field_4799 = new Float32Array(3);
// 854 obf: bootstrap.bdj.t
const field_4800 = new Float32Array(3);
// 854 obf: bootstrap.bdj.r
const field_4801 = new Float32Array(3);
// 854 obf: bootstrap.bdj.i
const field_4802 = new Float32Array(4);
// 854 obf: bootstrap.bdj.s
const field_4803 = new Float32Array(4);
// 854 obf: bootstrap.bdj.b
const field_4804 = mat4.create();
// 854 obf: bootstrap.bdj.g
const field_4805 = mat4.create();
// 854 obf: bootstrap.bdj.a
const field_4806 = new Array<unknown>(3);
// 854 obf: bootstrap.bdj
class ModelRT7Impl {
    // 854 obf: bootstrap.bdj._bi
    field_261: {
        method_624: () => unknown;
        method_914: () => unknown;
        setBlendState: (arg0: boolean) => void;
        method_606: () => void;
        method_607: () => void;
        method_915: () => void;
        method_326: () => void;
    };
    // 854 obf: bootstrap.bdj._udo
    field_915: boolean;
    // 854 obf: bootstrap.bdj._udq
    field_916: boolean;
    // 854 obf: bootstrap.bdj._udr
    field_917: {
        // 854 obf: bootstrap._fza
        method_871: () => number;

        // 854 obf: bootstrap._jrb
        method_895: (arg0: number) => number;

        // 854 obf: bootstrap._jrd
        method_896: (arg0: number) => unknown;

        // 854 obf: bootstrap._jrh
        method_897: (arg0: number) => unknown;

        // 854 obf: bootstrap._jri
        method_898: (arg0: number) => unknown;

        // 854 obf: bootstrap._jrk
        method_899: (arg0: number) => unknown;

        // 854 obf: bootstrap._jre
        method_900: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jpm
        method_717: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._jrf
        method_901: (arg0: number) => unknown;

        // 854 obf: bootstrap._jqo
        method_872: () => number;

        // 854 obf: bootstrap._jqp
        method_902: (arg0: number) => number;

        // 854 obf: bootstrap._jqt
        method_903: (arg0: number) => number;

        // 854 obf: bootstrap._jqv
        method_904: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jqw
        method_905: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jor
        method_737: () => number;

        // 854 obf: bootstrap._jog
        method_861: () => number;

        // 854 obf: bootstrap._jpp
        method_715: (arg0: number) => number;

        // 854 obf: bootstrap._joo
        method_867: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: bootstrap._bci
        method_721: (arg0: number) => unknown;

        // 854 obf: bootstrap._jpn
        method_866: (arg0: number) => unknown;

        // 854 obf: bootstrap._jsa
        method_869: (arg0: {
            method_883: () => boolean;
            method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
        }) => unknown;
    } | null;
    // 854 obf: bootstrap.bdj._nrv
    field_918: unknown;
    // 854 obf: bootstrap.bdj._boa
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 854 obf: bootstrap.bdj._udt
    field_919: unknown;
    // 854 obf: bootstrap.bdj._udu
    field_920: EffectList;
    // 854 obf: bootstrap.bdj._udv
    field_921: unknown;
    // 854 obf: bootstrap.bdj._udx
    field_922: EffectList;
    // 854 obf: bootstrap.bdj._udz
    field_923: boolean;
    // 854 obf: bootstrap.bdj._gxr
    aabbUpdated: boolean;
    // 854 obf: bootstrap.bdj._gxs
    field_48: {
        method_67: (arg0: unknown) => void;
        method_66: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_60: () => Float32Array;
        getHeight: () => number;
        method_69: () => unknown;
        serialize: () => unknown;
        method_63: (arg0: {
            // 854 obf: bootstrap._ghz
            method_149: (arg0: number) => void;

            // 854 obf: bootstrap._gib
            method_151: (arg0: number) => void;

            // 854 obf: bootstrap._jdn
            method_153: (arg0: number) => void;

            // 854 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 854 obf: bootstrap._jdv
            method_61: (arg0: number) => void;
        }) => void;
    } | null;
    // 854 obf: bootstrap.bdj._fzo
    method_744: boolean;
    // 854 obf: bootstrap.bdj._fsh
    field_773: { method_729: () => boolean } | undefined;
    // 854 obf: bootstrap.bdj._jnn
    billboard: null;
    // 854 obf: bootstrap.bdj._bns
    field_924: null;
    // 854 obf: bootstrap.bdj._bnx
    field_925: boolean;
    // 854 obf: bootstrap.bdj._kfd
    field_436: boolean;
    // 854 obf: bootstrap.bdj._jnj
    particleEmitter: ModelParticleSource[] | undefined;
    // 854 obf: bootstrap.bdj._ueb
    field_926: number;
    // 854 obf: bootstrap.bdj._ued
    field_927: number | undefined;
    // 854 obf: bootstrap.bdj._uef
    geometryBatches: GeometryBatch[] | undefined;
    // 854 obf: bootstrap.bdj._ueh
    field_928: number | undefined;
    // 854 obf: bootstrap.bdj._uej
    field_929: number | undefined;
    // 854 obf: bootstrap.bdj._uek
    field_930: number;
    // 854 obf: bootstrap.bdj._uel
    billboardBatches: BillboardBatch[] | undefined;
    // 854 obf: bootstrap.fw._evd
    method_297!: typeof RenderResource.prototype.method_297;
    // 854 obf: bootstrap.fw._fui
    method_300!: typeof RenderResource.prototype.method_300;
    // 854 obf: bootstrap.fw._kfe
    method_129!: typeof RenderResource.prototype.method_129;
    // 854 obf: bootstrap.fw._kfg
    method_128!: typeof RenderResource.prototype.method_128;
    // 854 obf: bootstrap.fw._kfh
    method_301!: typeof RenderResource.prototype.method_301;
    // 854 obf: bootstrap.fw._eiz
    method_299!: typeof RenderResource.prototype.method_299;
    // 854 obf: bootstrap.fw._kfb
    field_433: number | undefined;
    // 854 obf: bootstrap.fw._kfc
    field_434!: number;
    // 854 obf: bootstrap.fw._ftn
    field_435!: number;

    // 854 obf: bootstrap.bdj.<init>
    constructor(
        arg0?: {
            // 854 obf: bootstrap._fza
            method_871: () => number;

            // 854 obf: bootstrap._jrb
            method_895: (arg0: number) => number;

            // 854 obf: bootstrap._jrd
            method_896: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrh
            method_897: (arg0: number) => unknown;

            // 854 obf: bootstrap._jri
            method_898: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrk
            method_899: (arg0: number) => unknown;

            // 854 obf: bootstrap._jre
            method_900: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jpm
            method_717: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._jrf
            method_901: (arg0: number) => unknown;

            // 854 obf: bootstrap._jqo
            method_872: () => number;

            // 854 obf: bootstrap._jqp
            method_902: (arg0: number) => number;

            // 854 obf: bootstrap._jqt
            method_903: (arg0: number) => number;

            // 854 obf: bootstrap._jqv
            method_904: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jqw
            method_905: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jor
            method_737: () => number;

            // 854 obf: bootstrap._jog
            method_861: () => number;

            // 854 obf: bootstrap._jpp
            method_715: (arg0: number) => number;

            // 854 obf: bootstrap._joo
            method_867: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: bootstrap._bci
            method_721: (arg0: number) => unknown;

            // 854 obf: bootstrap._jpn
            method_866: (arg0: number) => unknown;

            // 854 obf: bootstrap._jsa
            method_869: (arg0: {
                method_883: () => boolean;
                method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: bootstrap._fza
            method_871: () => number;

            // 854 obf: bootstrap._jrb
            method_895: (arg0: number) => number;

            // 854 obf: bootstrap._jrd
            method_896: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrh
            method_897: (arg0: number) => unknown;

            // 854 obf: bootstrap._jri
            method_898: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrk
            method_899: (arg0: number) => unknown;

            // 854 obf: bootstrap._jre
            method_900: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jpm
            method_717: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._jrf
            method_901: (arg0: number) => unknown;

            // 854 obf: bootstrap._jqo
            method_872: () => number;

            // 854 obf: bootstrap._jqp
            method_902: (arg0: number) => number;

            // 854 obf: bootstrap._jqt
            method_903: (arg0: number) => number;

            // 854 obf: bootstrap._jqv
            method_904: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jqw
            method_905: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jor
            method_737: () => number;

            // 854 obf: bootstrap._jog
            method_861: () => number;

            // 854 obf: bootstrap._jpp
            method_715: (arg0: number) => number;

            // 854 obf: bootstrap._joo
            method_867: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: bootstrap._bci
            method_721: (arg0: number) => unknown;

            // 854 obf: bootstrap._jpn
            method_866: (arg0: number) => unknown;

            // 854 obf: bootstrap._jsa
            method_869: (arg0: {
                method_883: () => boolean;
                method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
            }) => unknown;
        },
        arg2?: typeof RT7Core,
        arg3?: unknown,
        arg4?: {
            // 854 obf: bootstrap._ues
            method_906: () => unknown;

            // 854 obf: bootstrap._uer
            method_907: () => { serialize: () => unknown };

            // 854 obf: bootstrap._fvc
            method_89: () => unknown;

            // 854 obf: bootstrap._uey
            method_908: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: bootstrap._ufa
            method_909: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: bootstrap._ueu
            method_910: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_89: () => unknown;
            method_907: () => unknown;
            method_910: () => ModelParticleSource[] | undefined;
            method_908: () => unknown[];
            method_912: () => number | undefined;
            method_909: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: bootstrap._boa
            textureAtlasesInfo: unknown;
            // 854 obf: bootstrap._ufz
            modelBounds: unknown;
            // 854 obf: bootstrap._uef
            geometryBatches: unknown[];
            // 854 obf: bootstrap._uel
            billboardBatches: unknown[];
            // 854 obf: bootstrap._jnj
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ) {
        this.field_261 = arg2 as {
            method_624: () => unknown;
            method_914: () => unknown;
            setBlendState: (arg0: boolean) => void;
            method_606: () => void;
            method_607: () => void;
            method_915: () => void;
            method_326: () => void;
        };
        this.field_915 = true;
        this.field_916 = false;
        this.field_917 = null;
        this.field_918 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_919 = undefined;
        this.field_920 = new EffectList();
        this.field_921 = undefined;
        this.field_922 = new EffectList();
        this.field_923 = false;
        this.aabbUpdated = false;
        this.field_48 = null;
        this.method_744 = false;
        this.field_773 = undefined;
        this.billboard = null;
        this.field_924 = null;
        this.field_925 = false;
        this.field_436 = false;
        this.particleEmitter = undefined;
        this.field_926 = 0;
        this.field_927 = undefined;
        this.geometryBatches = undefined;
        this.field_928 = 0;
        this.field_929 = 0;
        this.field_930 = 0;
        this.billboardBatches = undefined;
        this.method_1(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 854 obf: bootstrap.bdj._bg
    method_1(
        arg0?: {
            // 854 obf: bootstrap._fza
            method_871: () => number;

            // 854 obf: bootstrap._jrb
            method_895: (arg0: number) => number;

            // 854 obf: bootstrap._jrd
            method_896: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrh
            method_897: (arg0: number) => unknown;

            // 854 obf: bootstrap._jri
            method_898: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrk
            method_899: (arg0: number) => unknown;

            // 854 obf: bootstrap._jre
            method_900: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jpm
            method_717: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._jrf
            method_901: (arg0: number) => unknown;

            // 854 obf: bootstrap._jqo
            method_872: () => number;

            // 854 obf: bootstrap._jqp
            method_902: (arg0: number) => number;

            // 854 obf: bootstrap._jqt
            method_903: (arg0: number) => number;

            // 854 obf: bootstrap._jqv
            method_904: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jqw
            method_905: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jor
            method_737: () => number;

            // 854 obf: bootstrap._jog
            method_861: () => number;

            // 854 obf: bootstrap._jpp
            method_715: (arg0: number) => number;

            // 854 obf: bootstrap._joo
            method_867: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: bootstrap._bci
            method_721: (arg0: number) => unknown;

            // 854 obf: bootstrap._jpn
            method_866: (arg0: number) => unknown;

            // 854 obf: bootstrap._jsa
            method_869: (arg0: {
                method_883: () => boolean;
                method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: bootstrap._fza
            method_871: () => number;

            // 854 obf: bootstrap._jrb
            method_895: (arg0: number) => number;

            // 854 obf: bootstrap._jrd
            method_896: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrh
            method_897: (arg0: number) => unknown;

            // 854 obf: bootstrap._jri
            method_898: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrk
            method_899: (arg0: number) => unknown;

            // 854 obf: bootstrap._jre
            method_900: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jpm
            method_717: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._jrf
            method_901: (arg0: number) => unknown;

            // 854 obf: bootstrap._jqo
            method_872: () => number;

            // 854 obf: bootstrap._jqp
            method_902: (arg0: number) => number;

            // 854 obf: bootstrap._jqt
            method_903: (arg0: number) => number;

            // 854 obf: bootstrap._jqv
            method_904: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jqw
            method_905: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jor
            method_737: () => number;

            // 854 obf: bootstrap._jog
            method_861: () => number;

            // 854 obf: bootstrap._jpp
            method_715: (arg0: number) => number;

            // 854 obf: bootstrap._joo
            method_867: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: bootstrap._bci
            method_721: (arg0: number) => unknown;

            // 854 obf: bootstrap._jpn
            method_866: (arg0: number) => unknown;

            // 854 obf: bootstrap._jsa
            method_869: (arg0: {
                method_883: () => boolean;
                method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 854 obf: bootstrap._ues
            method_906: () => unknown;

            // 854 obf: bootstrap._uer
            method_907: () => { serialize: () => unknown };

            // 854 obf: bootstrap._fvc
            method_89: () => unknown;

            // 854 obf: bootstrap._uey
            method_908: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: bootstrap._ufa
            method_909: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: bootstrap._ueu
            method_910: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_89: () => unknown;
            method_907: () => unknown;
            method_910: () => ModelParticleSource[] | undefined;
            method_908: () => unknown[];
            method_912: () => number | undefined;
            method_909: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: bootstrap._boa
            textureAtlasesInfo: unknown;
            // 854 obf: bootstrap._ufz
            modelBounds: unknown;
            // 854 obf: bootstrap._uef
            geometryBatches: unknown[];
            // 854 obf: bootstrap._uel
            billboardBatches: unknown[];
            // 854 obf: bootstrap._jnj
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void;
    method_1(
        this: ModelRT7,
        arg0?: {
            // 854 obf: bootstrap._fza
            method_871: () => number;

            // 854 obf: bootstrap._jrb
            method_895: (arg0: number) => number;

            // 854 obf: bootstrap._jrd
            method_896: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrh
            method_897: (arg0: number) => unknown;

            // 854 obf: bootstrap._jri
            method_898: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrk
            method_899: (arg0: number) => unknown;

            // 854 obf: bootstrap._jre
            method_900: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jpm
            method_717: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._jrf
            method_901: (arg0: number) => unknown;

            // 854 obf: bootstrap._jqo
            method_872: () => number;

            // 854 obf: bootstrap._jqp
            method_902: (arg0: number) => number;

            // 854 obf: bootstrap._jqt
            method_903: (arg0: number) => number;

            // 854 obf: bootstrap._jqv
            method_904: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jqw
            method_905: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jor
            method_737: () => number;

            // 854 obf: bootstrap._jog
            method_861: () => number;

            // 854 obf: bootstrap._jpp
            method_715: (arg0: number) => number;

            // 854 obf: bootstrap._joo
            method_867: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: bootstrap._bci
            method_721: (arg0: number) => unknown;

            // 854 obf: bootstrap._jpn
            method_866: (arg0: number) => unknown;

            // 854 obf: bootstrap._jsa
            method_869: (arg0: {
                method_883: () => boolean;
                method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 854 obf: bootstrap._fza
            method_871: () => number;

            // 854 obf: bootstrap._jrb
            method_895: (arg0: number) => number;

            // 854 obf: bootstrap._jrd
            method_896: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrh
            method_897: (arg0: number) => unknown;

            // 854 obf: bootstrap._jri
            method_898: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrk
            method_899: (arg0: number) => unknown;

            // 854 obf: bootstrap._jre
            method_900: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jpm
            method_717: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._jrf
            method_901: (arg0: number) => unknown;

            // 854 obf: bootstrap._jqo
            method_872: () => number;

            // 854 obf: bootstrap._jqp
            method_902: (arg0: number) => number;

            // 854 obf: bootstrap._jqt
            method_903: (arg0: number) => number;

            // 854 obf: bootstrap._jqv
            method_904: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jqw
            method_905: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jor
            method_737: () => number;

            // 854 obf: bootstrap._jog
            method_861: () => number;

            // 854 obf: bootstrap._jpp
            method_715: (arg0: number) => number;

            // 854 obf: bootstrap._joo
            method_867: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: bootstrap._bci
            method_721: (arg0: number) => unknown;

            // 854 obf: bootstrap._jpn
            method_866: (arg0: number) => unknown;

            // 854 obf: bootstrap._jsa
            method_869: (arg0: {
                method_883: () => boolean;
                method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 854 obf: bootstrap._ues
            method_906: () => unknown;

            // 854 obf: bootstrap._uer
            method_907: () => { serialize: () => unknown };

            // 854 obf: bootstrap._fvc
            method_89: () => unknown;

            // 854 obf: bootstrap._uey
            method_908: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: bootstrap._ufa
            method_909: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: bootstrap._ueu
            method_910: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_89: () => unknown;
            method_907: () => unknown;
            method_910: () => ModelParticleSource[] | undefined;
            method_908: () => unknown[];
            method_912: () => number | undefined;
            method_909: () => unknown[];
        }[],
        arg6?: {
            // 854 obf: bootstrap._boa
            textureAtlasesInfo: unknown;
            // 854 obf: bootstrap._ufz
            modelBounds: unknown;
            // 854 obf: bootstrap._uef
            geometryBatches: unknown[];
            // 854 obf: bootstrap._uel
            billboardBatches: unknown[];
            // 854 obf: bootstrap._jnj
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_4316.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_4316.call(this, arg1);
            }

            method_4315.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_4316.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_4316.call(this, arg1, arg3);
            }

            method_4315.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.field_48 = (AABB as ((arg0: { serializedModel: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                serializedModel: arg6.modelBounds
            }) as {
                method_67: (arg0: unknown) => void;
                method_66: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_60: () => Float32Array;
                getHeight: () => number;
                method_69: () => unknown;
                serialize: () => unknown;
                method_63: (arg0: {
                    // 854 obf: bootstrap._ghz
                    method_149: (arg0: number) => void;

                    // 854 obf: bootstrap._gib
                    method_151: (arg0: number) => void;

                    // 854 obf: bootstrap._jdn
                    method_153: (arg0: number) => void;

                    // 854 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jdv
                    method_61: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_926 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_926);
            for (let var1 = 0; var1 < this.field_926; var1++) {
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
            this.field_930 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_930);
            for (let var2 = 0; var2 < this.field_930; var2++) {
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
                            // 854 obf: bootstrap._nyg
                            emitterId?: number;
                            // 854 obf: bootstrap._bpk
                            vertexA?: unknown;
                            // 854 obf: bootstrap._bpl
                            vertexB?: unknown;
                            // 854 obf: bootstrap._bpn
                            vertexC?: unknown;
                            // 854 obf: bootstrap._fyy
                            batchGroupId?: number;
                            // 854 obf: bootstrap._nrx
                            field_49?: Packet;
                        }
                    );
                }
            }
            method_4315.call(this);
        } else if (arg7 !== undefined) {
            this.field_926 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_926);
            for (let var4 = 0; var4 < this.field_926; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_930 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_930);
            for (let var5 = 0; var5 < this.field_930; var5++) {
                this.billboardBatches[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
            }
            const var6 = arg7.method_112();
            if (var6 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    this.particleEmitter[var7] = new ModelParticleSource({ field_49: arg7 });
                }
            }
            const var8 = arg7.g1() === 1;
            if (var8) {
                this.textureAtlasesInfo = TextureAtlasesInfo({
                    field_49: arg7,
                    field_523: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_926; var9++) {
                        (this.geometryBatches[var9].method_754 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_930; var10++) {
                        (this.billboardBatches[var10].method_754 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.method_467();
                }
            }
            this.field_48 = AABB({
                field_49: arg7
            }) as {
                method_67: (arg0: unknown) => void;
                method_66: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_60: () => Float32Array;
                getHeight: () => number;
                method_69: () => unknown;
                serialize: () => unknown;
                method_63: (arg0: {
                    // 854 obf: bootstrap._ghz
                    method_149: (arg0: number) => void;

                    // 854 obf: bootstrap._gib
                    method_151: (arg0: number) => void;

                    // 854 obf: bootstrap._jdn
                    method_153: (arg0: number) => void;

                    // 854 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jdv
                    method_61: (arg0: number) => void;
                }) => void;
            } | null;
            method_4315.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_906()) {
                throw new Error('1772 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_907().serialize()
            );
            this.field_48 = AABB(arg4.method_89() as Float32Array<ArrayBufferLike>) as {
                method_67: (arg0: unknown) => void;
                method_66: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_60: () => Float32Array;
                getHeight: () => number;
                method_69: () => unknown;
                serialize: () => unknown;
                method_63: (arg0: {
                    // 854 obf: bootstrap._ghz
                    method_149: (arg0: number) => void;

                    // 854 obf: bootstrap._gib
                    method_151: (arg0: number) => void;

                    // 854 obf: bootstrap._jdn
                    method_153: (arg0: number) => void;

                    // 854 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jdv
                    method_61: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_908();
            this.field_926 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_926);
            for (let var12 = 0; var12 < this.field_926; var12++) {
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
            const var13 = arg4.method_909();
            this.field_930 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_930);
            for (let var14 = 0; var14 < this.field_930; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_910();
            if (var15 !== undefined) {
                this.particleEmitter = method_4319(var15);
            }
            method_4315.call(this);
        } else if (arg5 !== undefined) {
            this.geometryBatches = new Array<GeometryBatch>(0);
            this.billboardBatches = new Array<BillboardBatch>(0);
            this.field_48 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                method_67: (arg0: unknown) => void;
                method_66: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_60: () => Float32Array;
                getHeight: () => number;
                method_69: () => unknown;
                serialize: () => unknown;
                method_63: (arg0: {
                    // 854 obf: bootstrap._ghz
                    method_149: (arg0: number) => void;

                    // 854 obf: bootstrap._gib
                    method_151: (arg0: number) => void;

                    // 854 obf: bootstrap._jdn
                    method_153: (arg0: number) => void;

                    // 854 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jdv
                    method_61: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 854 obf: bootstrap._fvc
                    method_89: () => unknown;

                    // 854 obf: bootstrap._uer
                    method_907: () => unknown;

                    // 854 obf: bootstrap._ueu
                    method_910: () => ModelParticleSource[] | undefined;

                    // 854 obf: bootstrap._uey
                    method_908: () => unknown[];

                    // 854 obf: bootstrap._uep
                    method_912: () => number | undefined;

                    // 854 obf: bootstrap._ufa
                    method_909: () => unknown[];
                } = arg5[var17];
                this.field_48!.method_67(var18.method_89());
                (this.textureAtlasesInfo.method_465 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_465)(
                    var18.method_907()
                );
                const var19 = var18.method_910();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_908();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_746 as ((arg0: typeof var22) => boolean) & typeof var25.method_746)(var22)) {
                            continue;
                        }
                        (var25.method_743 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_743)(
                            var22,
                            var18.method_912()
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_912())
                        );
                        this.field_926++;
                    }
                }
                const var26 = var18.method_909();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_746 as ((arg0: typeof var28) => boolean) & typeof var31.method_746)(var28)) {
                            continue;
                        }
                        (var31.method_743 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_743)(
                            var28,
                            var18.method_912()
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
                            )(undefined, var28, undefined, var18.method_912())
                        );
                        this.field_930++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32].method_747();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33].method_747();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 854 obf: bootstrap._fvc
                        method_89: () => unknown;

                        // 854 obf: bootstrap._uer
                        method_907: () => unknown;

                        // 854 obf: bootstrap._ueu
                        method_910: () => ModelParticleSource[] | undefined;

                        // 854 obf: bootstrap._uey
                        method_908: () => unknown[];

                        // 854 obf: bootstrap._uep
                        method_912: () => number | undefined;

                        // 854 obf: bootstrap._ufa
                        method_909: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_910();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_912();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.method_440();
            method_4315.call(this);
        } else {
            throw new Error('1773 ');
        }
    }

    // 854 obf: bootstrap.bdj._ueo
    method_913(arg0: typeof RT7Core): void;
    method_913(this: ModelRT7, arg0: typeof RT7Core): void {
        this.field_261 = arg0;
    }

    // 854 obf: bootstrap.bdj._uep
    method_912(): unknown {
        return this.field_918;
    }

    // 854 obf: bootstrap.bdj._uer
    method_907(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 854 obf: bootstrap.bdj._fvc
    method_89(): unknown {
        return this.field_48;
    }

    // 854 obf: bootstrap.bdj._ues
    method_906(): boolean {
        return this.field_925;
    }

    // 854 obf: bootstrap.bdj._uet
    method_916(): boolean {
        return this.field_436;
    }

    // 854 obf: bootstrap.bdj._ueu
    method_910(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 854 obf: bootstrap.bdj._uew
    method_917(): number {
        return this.field_926 + this.field_930;
    }

    // 854 obf: bootstrap.bdj._uey
    method_908(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 854 obf: bootstrap.bdj._ufa
    method_909(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 854 obf: bootstrap.bdj._ufc
    method_918(): boolean {
        return this.field_926 + this.field_930 === 0 && this.particleEmitter === undefined;
    }

    // 854 obf: bootstrap.bdj._ufe
    method_919(): void;
    method_919(this: ModelRT7): void {
        this.field_915 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_917);
    }

    // 854 obf: bootstrap.bdj._ufh
    method_920(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 854 obf: bootstrap._fza
            method_871: () => number;

            // 854 obf: bootstrap._jrb
            method_895: (arg0: number) => number;

            // 854 obf: bootstrap._jrd
            method_896: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrh
            method_897: (arg0: number) => unknown;

            // 854 obf: bootstrap._jri
            method_898: (arg0: number) => unknown;

            // 854 obf: bootstrap._jrk
            method_899: (arg0: number) => unknown;

            // 854 obf: bootstrap._jre
            method_900: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jpm
            method_717: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._jrf
            method_901: (arg0: number) => unknown;

            // 854 obf: bootstrap._jqo
            method_872: () => number;

            // 854 obf: bootstrap._jqp
            method_902: (arg0: number) => number;

            // 854 obf: bootstrap._jqt
            method_903: (arg0: number) => number;

            // 854 obf: bootstrap._jqv
            method_904: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jqw
            method_905: (arg0: number, arg1: number) => unknown;

            // 854 obf: bootstrap._jor
            method_737: () => number;

            // 854 obf: bootstrap._jog
            method_861: () => number;

            // 854 obf: bootstrap._jpp
            method_715: (arg0: number) => number;

            // 854 obf: bootstrap._joo
            method_867: (arg0: number, arg1: unknown[]) => unknown;

            // 854 obf: bootstrap._bci
            method_721: (arg0: number) => unknown;

            // 854 obf: bootstrap._jpn
            method_866: (arg0: number) => unknown;

            // 854 obf: bootstrap._jsa
            method_869: (arg0: {
                method_883: () => boolean;
                method_884: (arg0: number) => { method_810: unknown; method_811: unknown };
            }) => unknown;
        }
    ): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg2; var3++) {
            const var4 = arg0![var3];
            const var5 = var4.method_379();
            if (var5 !== AlphaMode.field_497) {
                arg1![var1++] = var4;
            } else {
                arg1![arg2 - 1 - var2++] = var4;
                if (arg3 !== undefined) {
                    (var4.method_749 as ((arg0: typeof arg3) => void) & typeof var4.method_749)(arg3);
                }
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.bdj.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_925) {
            throw new Error('1775 ');
        }
        for (let var1 = 0; var1 < this.field_926; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_930; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.field_48!.transform(arg0);
    }

    // 854 obf: bootstrap.bdj.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_925) {
            throw new Error('1776 ');
        }
        for (let var1 = 0; var1 < this.field_926; var1++) {
            this.geometryBatches![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_930; var2++) {
            this.billboardBatches![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.field_48!.translate(arg0);
    }

    // 854 obf: bootstrap.bdj.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_925) {
            throw new Error('1777 ');
        }
        for (let var1 = 0; var1 < this.field_926; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_930; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.method_38(arg0, field_4804);
        this.field_48!.transform(field_4804);
    }

    // 854 obf: bootstrap.bdj._fzz
    zoneAngle(arg0: number, arg1: unknown): void {
        if (this.field_925) {
            throw new Error('1778 ');
        }
        for (let var1 = 0; var1 < this.field_926; var1++) {
            this.geometryBatches![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_930; var2++) {
            this.billboardBatches![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4.method_22(field_4804);
        mat4.method_50(field_4804, (Math.PI * 2 * arg0) / 4);
        this.field_48!.transform(field_4804);
    }

    // 854 obf: bootstrap.bdj._gab
    method_753(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_925) {
            throw new Error('1779 ');
        }
        const var1 = this.field_48!.method_60()[1];
        const var2 = this.field_48!.getHeight();
        for (let var3 = 0; var3 < this.field_926; var3++) {
            (
                this.geometryBatches![var3].method_753 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4317
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4317);
        }
        for (let var4 = 0; var4 < this.field_930; var4++) {
            (
                this.billboardBatches![var4].method_753 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4317
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4317);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_857().field_881;
                var6[1] = method_4317(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_858().field_881;
                var7[1] = method_4317(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_859().field_881;
                var8[1] = method_4317(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 854 obf: bootstrap.bdj._ufj
    method_921(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
                mat4.method_49(var1, var11);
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
                mat4.method_51(var1, var13);
            }
        }
        let var15 = var3 + var6;
        if (var4 + var5 > var15) {
            var15 = var4 + var5;
        }
        if (var15 !== 0) {
            field_4799[0] = field_4799[2] = 0;
            field_4799[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4.method_22();
            }
            mat4.translate(var1, field_4799);
        }
        return var1;
    }

    // 854 obf: bootstrap.bdj._ufn
    method_922(): boolean {
        if (this.field_930 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_926; var1++) {
            if (this.geometryBatches![var1].method_379() === AlphaMode.field_497) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.bdj._ufp
    method_923(): boolean {
        for (let var1 = 0; var1 < this.field_926; var1++) {
            if (this.geometryBatches![var1].method_379() !== AlphaMode.field_497) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.bdj._bqo
    method_315(arg0?: boolean): undefined {
        if (this.field_925 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_926; var1++) {
            (
                this.geometryBatches![var1].method_315 as ((arg0: {
                    method_624: () => unknown;
                    method_914: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_606: () => void;
                    method_607: () => void;
                    method_915: () => void;
                    method_326: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_315
            )(this.field_261);
        }
        for (let var2 = 0; var2 < this.field_930; var2++) {
            (
                this.billboardBatches![var2].method_315 as ((arg0: {
                    method_624: () => unknown;
                    method_914: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_606: () => void;
                    method_607: () => void;
                    method_915: () => void;
                    method_326: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_315
            )(this.field_261);
        }
        this.field_925 = true;
    }

    // 854 obf: bootstrap.bdj._ufr
    method_924(): boolean | undefined {
        if (!this.field_915) {
            this.method_919();
        }
        if (!this.field_915) {
            return false;
        }
    }

    // 854 obf: bootstrap.bdj._ufs
    method_925(arg0: unknown): void {
        this.field_773 = arg0 as { method_729: () => boolean } | undefined;
        if (this.field_773 === null || !this.method_744) {
            this.field_773 = undefined;
        }
    }

    // 854 obf: bootstrap.bdj._uft
    method_926(
        arg0: {
            // 854 obf: bootstrap._jkb
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_923 = false;
        const var1 = EffectManager.method_703();
        if (var1!.method_699(EffectId.field_88)) {
            const var2 = var1!.method_608(EffectId.field_88);
            if ((var2 as { method_675: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_675(arg1, this.field_48!.method_69(), arg0.viewMatrix)) {
                this.field_923 = true;
            }
        }
    }

    // 854 obf: bootstrap.bdj._ufu
    method_927(arg0?: number, arg1?: number[]): boolean {
        this.field_928 = 0;
        this.field_929 = this.field_926;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_773 !== undefined && this.field_773.method_729())) {
                if (arg0 !== AlphaMode.field_497) {
                    return false;
                }
            } else if (arg0 === AlphaMode.field_497) {
                this.field_928 = this.field_927;
            } else {
                this.field_929 = this.field_927;
            }
        }
        return true;
    }

    // 854 obf: bootstrap.bdj._brl
    method_928(arg0: boolean): void {
        const var1 = EffectManager.method_703();
        this.field_919 = ShaderType.field_372;
        this.field_920.enable(EffectType.field_323);
        if (this.field_261.method_624()) {
            this.field_920.enable(EffectType.field_324);
        }
        if (this.field_773 !== undefined) {
            this.field_920.enable(EffectType.field_317);
        }
        const var2 = var1!.method_608(EffectId.field_87);
        if (var2.method_654() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_920.enable(EffectType.field_309);
            if (this.textureAtlasesInfo.method_464()) {
                this.field_920.enable(EffectType.field_310);
            }
        }
        if (arg0) {
            this.field_921 = ShaderType.field_376;
            this.field_922 = new EffectList([EffectType.field_309]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_464()) {
                this.field_922.enable(EffectType.field_310);
            }
            if (this.field_923) {
                this.field_922.enable(EffectType.field_314);
            }
            if (this.field_773 !== undefined) {
                this.field_922.enable(EffectType.field_318);
            }
        }
    }

    // 854 obf: bootstrap.bdj._brn
    method_929(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_932(arg0, arg1, arg2);
        this.field_920.enable(EffectType.field_86);
        this.field_922.enable(EffectType.field_86);
    }

    // 854 obf: bootstrap.bdj._brp
    method_930(arg0: boolean): void {
        const var1 = EffectManager.method_703();
        this.field_919 = ShaderType.field_372;
        this.field_920.enable(EffectType.field_322);
        this.field_920.enable(EffectType.field_323);
        if (this.field_261.method_624()) {
            this.field_920.enable(EffectType.field_324);
        }
        if (this.field_773 !== undefined) {
            this.field_920.enable(EffectType.field_317);
        }
        const var2 = var1!.method_608(EffectId.field_87);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_920.enable(EffectType.field_309);
            if (this.textureAtlasesInfo.method_464()) {
                this.field_920.enable(EffectType.field_310);
            }
        }
        if (arg0) {
            this.field_921 = ShaderType.field_376;
            this.field_922 = new EffectList([EffectType.field_309]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_464()) {
                this.field_922.enable(EffectType.field_310);
            }
            if (this.field_923) {
                this.field_922.enable(EffectType.field_314);
            }
            if (this.field_773 !== undefined) {
                this.field_922.enable(EffectType.field_318);
            }
        }
    }

    // 854 obf: bootstrap.bdj._brr
    method_931(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_703();
        this.field_919 = ShaderType.field_372;
        this.field_920.enable(EffectType.field_322);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_920.enable(EffectType.field_309);
            if (this.textureAtlasesInfo.method_464()) {
                this.field_920.enable(EffectType.field_310);
            }
        }
        if (!arg1) {
            if (this.field_773 !== undefined) {
                this.field_920.enable(EffectType.field_317);
            }
            if (arg2 && var1!.method_699(EffectId.field_96)) {
                this.field_920.enable(EffectType.field_96);
            }
        }
        if (arg0) {
            this.field_921 = ShaderType.field_376;
            this.field_922 = new EffectList([EffectType.field_309]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_464()) {
                this.field_922.enable(EffectType.field_310);
            }
            if (this.field_773 !== undefined) {
                this.field_922.enable(EffectType.field_318);
            }
        }
        this.field_920.enable(EffectType.field_99);
        this.field_922.enable(EffectType.field_99);
    }

    // 854 obf: bootstrap.bdj._brt
    method_932(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.method_703();
        this.field_919 = ShaderType.field_372;
        this.field_920.enable(EffectType.field_322);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_920.enable(EffectType.field_309);
            if (this.textureAtlasesInfo.method_464()) {
                this.field_920.enable(EffectType.field_310);
            }
        }
        if (arg1) {
            this.field_920.enable(EffectType.field_304);
        } else {
            this.field_920.enable(EffectType.field_305);
        }
        if (this.field_923) {
            this.field_920.enable(EffectType.field_314);
        }
        if (!arg1) {
            const var2 = var1!.method_608(EffectId.field_85);
            if (var2.isEnabled() && (var2 as { method_596: () => number }).method_596() > 0) {
                this.field_920.enable(EffectType.field_307);
            }
            if (var1!.method_699(EffectId.field_87)) {
                this.field_920.enable(EffectType.field_253);
                if (this.field_261.method_624()) {
                    this.field_920.enable(EffectType.field_324);
                }
                const var3 = var1!.method_608(EffectId.field_87);
                ShadowQuality.method_620(this.field_920, var3.method_654());
            }
            if (this.field_773 !== undefined) {
                this.field_920.enable(EffectType.field_317);
            }
            if (arg2 && var1!.method_699(EffectId.field_96)) {
                this.field_920.enable(EffectType.field_96);
            }
        }
        if (ReflectionManager.method_344()) {
            this.field_920.enable(EffectType.field_319);
        }
        if (var1!.method_699(EffectId.field_100)) {
            this.field_920.enable(EffectType.field_100);
        }
        if (arg0) {
            this.field_921 = ShaderType.field_376;
            this.field_922 = new EffectList([EffectType.field_309]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_464()) {
                this.field_922.enable(EffectType.field_310);
            }
            if (this.field_923) {
                this.field_922.enable(EffectType.field_314);
            }
            if (this.field_773 !== undefined) {
                this.field_922.enable(EffectType.field_318);
            }
        }
    }

    // 854 obf: bootstrap.bdj._bry
    method_755(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._jkb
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
        this.method_924();
        if (ReflectionManager.method_345()) {
            return;
        }
        this.method_925(arg4);
        this.method_926(arg1, arg2);
        if (!this.method_927(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_95);
        const var3 = var1!.method_126(EffectId.field_87);
        const var4 = var1!.method_126(EffectId.field_86);
        const var5 = var1!.method_126(EffectId.field_98);
        const var6 = var1!.method_126(EffectId.field_99);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_930 > 0 && (arg6 === undefined || arg6 === AlphaMode.field_497);
        this.field_920.method_64();
        this.field_922.method_64();
        if (var2) {
            return;
        } else if (var3) {
            this.method_928(var7);
        } else if (var4) {
            this.method_929(var7, arg5, arg8);
        } else if (var5) {
            this.method_930(var7);
        } else if (var6) {
            this.method_931(var7, arg5, arg8);
        } else {
            this.method_932(var7, arg5, arg8);
            if (this.field_261.method_914()) {
                this.field_920.enable(EffectType.field_86);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_928; var9! < this.field_929!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_755 as ((
                        arg0_2: {
                            method_624: () => unknown;
                            method_914: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_606: () => void;
                            method_607: () => void;
                            method_915: () => void;
                            method_326: () => void;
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
                        arg10: { method_729: () => boolean } | undefined,
                        arg11: typeof arg9
                    ) => number) &
                        typeof GeometryBatch.prototype.method_755
                )(
                    this.field_261,
                    var1,
                    this.field_919,
                    this.field_920,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_773,
                    arg9
                );
        }
        if (var7) {
            this.field_261.setBlendState(true);
            this.field_261.method_606();
            for (let var10: number | undefined = 0; var10 < this.field_930; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_755 as ((
                            arg0: {
                                method_624: () => unknown;
                                method_914: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                method_606: () => void;
                                method_607: () => void;
                                method_915: () => void;
                                method_326: () => void;
                            },
                            arg1_2: typeof var1,
                            arg2_2: unknown,
                            arg3: EffectList,
                            arg4: typeof arg1,
                            arg5: typeof arg2,
                            arg6: TextureAtlasesInfo | undefined,
                            arg7_2: typeof arg7,
                            arg8: { method_729: () => boolean } | undefined,
                            arg9_2: typeof arg9
                        ) => boolean) &
                            typeof BillboardBatch.prototype.method_755
                    )(
                        this.field_261,
                        var1,
                        this.field_921,
                        this.field_922,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_773,
                        arg9
                    );
            }
            this.field_261.method_607();
        }
        this.field_261.method_915();
        this.field_261.method_326();
        return var8;
    }

    // 854 obf: bootstrap.bdj._jf
    method_612(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._jkb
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
        this.method_924();
        if (ReflectionManager.method_345()) {
            return;
        }
        this.method_925(arg5);
        this.method_926(arg2, arg3);
        if (!this.method_927(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_95);
        const var3 = var1!.method_126(EffectId.field_87);
        const var4 = var1!.method_126(EffectId.field_86);
        const var5 = var1!.method_126(EffectId.field_98);
        const var6 = var1!.method_126(EffectId.field_99);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_930 > 0 && (arg7 === undefined || arg7 === AlphaMode.field_497);
        this.field_920.method_64();
        this.field_922.method_64();
        if (var2) {
            return;
        } else if (var3) {
            this.method_928(var7);
        } else if (var4) {
            this.method_929(var7, arg6, arg9);
        } else if (var5) {
            this.method_930(var7);
        } else if (var6) {
            this.method_931(var7, arg6, arg9);
        } else {
            this.method_932(var7, arg6, arg9);
            if (this.field_261.method_914()) {
                this.field_920.enable(EffectType.field_86);
            }
        }

        if (arg0.isDrawGathering(arg0.field_931)) {
            this.method_933(arg0, var7, arg0.field_931, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_931 !== RenderPassType.field_99 && arg0.isDrawGathering(RenderPassType.field_99)) {
            this.field_920.method_64();
            this.field_922.method_64();
            this.method_931(var7, arg6, arg9);
            this.method_933(arg0, var7, RenderPassType.field_99, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_931 !== RenderPassType.field_98 && arg0.isDrawGathering(RenderPassType.field_98)) {
            this.field_920.method_64();
            this.field_922.method_64();
            this.method_930(var7);
            this.method_933(arg0, var7, RenderPassType.field_98, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.field_931 !== RenderPassType.field_86 && arg0.isDrawGathering(RenderPassType.field_86)) {
            var7 = false;
            this.field_920.method_64();
            this.field_922.method_64();
            this.method_929(var7, arg6, arg9);
            this.method_933(arg0, var7, RenderPassType.field_86, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_261.method_915();
    }

    // 854 obf: bootstrap.bdj._bru
    method_933(
        arg0: DrawableQueueManager,
        arg1: boolean,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._jkb
            viewMatrix: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: number[],
        arg7: unknown,
        arg8: unknown
    ): void {
        const var1 = EffectManager.method_703();
        const var2 = EffectListPool.allocate();
        var2.method_64();
        this.field_920.method_245(var2);
        for (let var3: number | undefined = this.field_928; var3! < this.field_929!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].method_612 as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        method_624: () => unknown;
                        method_914: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        method_606: () => void;
                        method_607: () => void;
                        method_915: () => void;
                        method_326: () => void;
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
                    arg11: { method_729: () => boolean } | undefined,
                    arg12: typeof arg8
                ) => unknown) &
                    typeof GeometryBatch.prototype.method_612
            )(
                arg0,
                this.field_261,
                var1,
                this.field_919,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_773,
                arg8
            );
            arg0.method_936(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.method_64();
            this.field_922.method_245(var5);
            for (let var6: number | undefined = 0; var6 < this.field_930; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].method_612 as (
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            method_624: () => unknown;
                            method_914: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_606: () => void;
                            method_607: () => void;
                            method_915: () => void;
                            method_326: () => void;
                        },
                        arg4_2: typeof var1,
                        arg5: unknown,
                        arg6_2: typeof var5,
                        arg7: typeof arg3,
                        arg8_2: typeof arg4,
                        arg9: TextureAtlasesInfo | undefined,
                        arg10: typeof arg6,
                        arg11: { method_729: () => boolean } | undefined,
                        arg12: typeof arg8
                    ) => unknown
                )(
                    arg0,
                    true,
                    false,
                    this.field_261,
                    var1,
                    this.field_921,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_773,
                    arg8
                );
                arg0.method_936(arg2, var7);
            }
        }
    }

    // 854 obf: bootstrap.bdj._ufv
    method_934(
        arg0: {
            // 854 obf: bootstrap._twv
            method_911: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 854 obf: bootstrap._ghi
                  method_734: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_744) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_860()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_857();
            const var8 = var5.method_858();
            const var9 = var5.method_859();
            vec3.set(var7.field_881, field_4799);
            vec3.set(var8.field_881, field_4800);
            vec3.set(var9.field_881, field_4801);
            if (arg2 !== undefined) {
                if (var7.field_879 !== undefined) {
                    var1 = arg2.method_734(null, var7.field_879, field_4805);
                    mat4.method_46(var1 as number[] | Float32Array<ArrayBufferLike>, field_4799);
                }
                if (var8.field_879 !== undefined) {
                    if (var8.field_879 === var7.field_879) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_734(null, var8.field_879, field_4805);
                    }
                    mat4.method_46(var2 as number[] | Float32Array<ArrayBufferLike>, field_4800);
                }
                if (var9.field_879 !== undefined) {
                    if (var9.field_879 === var7.field_879) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_734(null, var9.field_879, field_4805);
                    }
                    mat4.method_46(var3 as number[] | Float32Array<ArrayBufferLike>, field_4801);
                }
            }
            mat4.method_40(arg1, field_4799);
            mat4.method_40(arg1, field_4800);
            mat4.method_40(arg1, field_4801);
            arg0.method_911(this.particleEmitter[var4], field_4799, field_4800, field_4801, arg4);
        }
    }

    // 854 obf: bootstrap.bdj._ufx
    method_935(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.method_443();
    }

    // 854 obf: bootstrap.bdj._bcw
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
        if (this.field_925) {
            throw new Error('1780 ');
        }
        if (this.field_436) {
            throw new Error('1781 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_4318(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.field_48!.serialize()
        };
        for (let var2 = 0; var2 < this.field_926; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_930; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 854 obf: bootstrap.bdj._fzm
    method_63(arg0: {
        // 854 obf: bootstrap._ghz
        method_149: (arg0: number) => void;

        // 854 obf: bootstrap._gib
        method_151: (arg0: number) => void;

        // 854 obf: bootstrap._jdn
        method_153: (arg0: number) => void;

        // 854 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 854 obf: bootstrap._jdv
        method_61: (arg0: number) => void;
    }): void {
        if (this.field_925) {
            throw new Error('1782 ');
        }
        if (this.field_436) {
            throw new Error('1783 ');
        }
        arg0.method_149(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_926; var1++) {
            this.geometryBatches![var1].method_63(arg0);
        }
        arg0.method_149(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_930; var2++) {
            this.billboardBatches![var2].method_63(arg0);
        }
        if (this.particleEmitter !== undefined) {
            arg0.method_151(this.particleEmitter.length);
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].method_63(arg0);
            }
        } else {
            arg0.method_151(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            arg0.method_149(1);
            this.textureAtlasesInfo.method_63(arg0, false, false);
        } else {
            arg0.method_149(0);
        }
        this.field_48!.method_63(arg0);
    }

    // 854 obf: bootstrap.bdj._jl
    method_302(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_302();
        }
        for (let var1 = 0; var1 < this.field_926; var1++) {
            (
                this.geometryBatches![var1].method_302 as ((arg0: {
                    method_624: () => unknown;
                    method_914: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_606: () => void;
                    method_607: () => void;
                    method_915: () => void;
                    method_326: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_302
            )(this.field_261);
        }
        for (let var2 = 0; var2 < this.field_930; var2++) {
            (
                this.billboardBatches![var2].method_302 as ((arg0: {
                    method_624: () => unknown;
                    method_914: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_606: () => void;
                    method_607: () => void;
                    method_915: () => void;
                    method_326: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_302
            )(this.field_261);
        }
        this.particleEmitter = undefined;
        this.field_436 = true;
    }

    // 854 obf: bootstrap.bdj._boi
    method_298(): number {
        if (this.field_925) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_926; var2++) {
                var1 += this.geometryBatches![var2].method_745();
            }
            for (let var3 = 0; var3 < this.field_930; var3++) {
                var1 += this.billboardBatches![var3].method_745();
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

// 854 obf: bootstrap.bdj.k
method_4315 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_926);
    this.field_927 = this.method_920(this.geometryBatches, var1, this.field_926);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_926; var2++) {
        if (this.geometryBatches[var2].method_744()) {
            this.method_744 = true;
            break;
        }
    }
    if (!this.method_744) {
        for (let var3 = 0; var3 < this.field_930; var3++) {
            if (this.billboardBatches![var3].method_744()) {
                this.method_744 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_16 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_419
    );
};

// 854 obf: bootstrap.bdj.d
method_4316 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 854 obf: bootstrap._fza
        method_871: () => number;

        // 854 obf: bootstrap._jrb
        method_895: (arg0: number) => number;

        // 854 obf: bootstrap._jrd
        method_896: (arg0: number) => unknown;

        // 854 obf: bootstrap._jrh
        method_897: (arg0: number) => unknown;

        // 854 obf: bootstrap._jri
        method_898: (arg0: number) => unknown;

        // 854 obf: bootstrap._jrk
        method_899: (arg0: number) => unknown;

        // 854 obf: bootstrap._jre
        method_900: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jpm
        method_717: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._jrf
        method_901: (arg0: number) => unknown;

        // 854 obf: bootstrap._jqo
        method_872: () => number;

        // 854 obf: bootstrap._jqp
        method_902: (arg0: number) => number;

        // 854 obf: bootstrap._jqt
        method_903: (arg0: number) => number;

        // 854 obf: bootstrap._jqv
        method_904: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jqw
        method_905: (arg0: number, arg1: number) => unknown;

        // 854 obf: bootstrap._jor
        method_737: () => number;

        // 854 obf: bootstrap._jog
        method_861: () => number;

        // 854 obf: bootstrap._jpp
        method_715: (arg0: number) => number;

        // 854 obf: bootstrap._joo
        method_867: (arg0: number, arg1: unknown[]) => unknown;

        // 854 obf: bootstrap._bci
        method_721: (arg0: number) => unknown;

        // 854 obf: bootstrap._jpn
        method_866: (arg0: number) => unknown;

        // 854 obf: bootstrap._jsa
        method_869: (arg0: {
            method_883: () => boolean;
            method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_917 = arg0;

    if (!MaterialManager.method_448() || !BillboardManager.method_883()) {
        this.field_915 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_930 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_871();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_884(arg0.method_895(var4));
        const var6 = MaterialManager.method_449(var5!.method_810());
        if (var5!.method_811()) {
            var2[arg0.method_896(var4) as number] = true;
        }
        const var7 = arg0.method_897(var4);
        var1 = arg0.method_898(var4);
        const var8 = arg0.method_899(var4);
        const var9 = (class_66 as ((arg0: unknown) => class_66) & typeof class_66)({
            field_910: var5,
            vertexA: arg0.method_900(var4, 0),
            vertexB: arg0.method_900(var4, 1),
            vertexC: arg0.method_900(var4, 2),
            field_750: arg0.method_717(arg0.method_896(var4)),
            field_879: var7,
            field_912: var1,
            field_913: var8,
            field_911: arg0.method_901(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_930; var11++) {
            var10 = (
                this.billboardBatches[var11].method_894 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_894
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_930] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_930].method_894 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_894
            )(var9, var6, var7, var1, var8);
            this.field_930++;
        }
    }
    const var12 = arg0.method_872();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_902(var13);
            const var15 = ParticleManager.method_824(var14);
            if (var15.method_811()) {
                var2[arg0.method_903(var13)] = true;
            }
            const var16 = {
                field_881: arg0.method_904(var13, 0),
                field_879: arg0.method_905(var13, 0)
            };
            const var17 = {
                field_881: arg0.method_904(var13, 1),
                field_879: arg0.method_905(var13, 1)
            };
            const var18 = {
                field_881: arg0.method_904(var13, 2),
                field_879: arg0.method_905(var13, 2)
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
    const var21 = arg0.method_737();
    const var22 = arg0.method_861();
    for (let var23 = 0; var23 < var21; var23++) {
        if (var2[var23] === true) {
            continue;
        }
        let var24: Material | undefined = undefined;
        const var25 = arg0.method_715(var23);
        if (var25 !== undefined) {
            var24 = MaterialManager.method_449(var25);
            if (var24 !== undefined && var24.method_424()) {
                continue;
            }
        }
        const var26 = arg0.method_867(var23, field_4806);
        var1 = arg0.method_721(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_866(var23)) {
            var27 = AlphaMode.field_497;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_748 as (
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
            if (!(var20[var19].method_748 as (arg0: number, arg1: typeof var24, arg2: typeof var26, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26, var1, var27)) {
                throw new Error('1774 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_869 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_869>) & typeof arg0.method_869
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.method_454(var30 as number[]) as TextureAtlasesInfo | undefined;
    }
    this.field_926 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_926);
    this.field_927 = (
        this.method_920 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_920
    )(var20, this.geometryBatches, this.field_926, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_775: number[]; field_776: number }>(var22);
    for (let var33 = 0; var33 < this.field_926; var33++) {
        (
            this.geometryBatches[var33].method_750 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_750
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_775[0] /= var35.field_776;
            var35.field_775[1] /= var35.field_776;
            var35.field_775[2] /= var35.field_776;
            vec3.normalize(var35.field_775);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_926; var38++) {
        (
            this.geometryBatches[var38].method_751 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_751
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_930; var39++) {
        (
            this.billboardBatches[var39].method_751 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_751
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.field_48 = AABB(var36, var37) as {
        method_67: (arg0: unknown) => void;
        method_66: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_60: () => Float32Array;
        getHeight: () => number;
        method_69: () => unknown;
        serialize: () => unknown;
        method_63: (arg0: {
            // 854 obf: bootstrap._ghz
            method_149: (arg0: number) => void;

            // 854 obf: bootstrap._gib
            method_151: (arg0: number) => void;

            // 854 obf: bootstrap._jdn
            method_153: (arg0: number) => void;

            // 854 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 854 obf: bootstrap._jdv
            method_61: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.field_48!.method_66(var41.method_857().field_881);
            this.field_48!.method_66(var41.method_858().field_881);
            this.field_48!.method_66(var41.method_859().field_881);
        }
    }
    this.aabbUpdated = true;
    if (this.field_261 !== undefined) {
        this.method_315(true);
    }
    var31 = undefined;
    (var32 as { field_775: number[]; field_776: number }[] | undefined) = undefined;
    this.field_916 = true;
};

// 854 obf: bootstrap.bdj.n
method_4317 = (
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
    if (arg0 === HillChange.field_883) {
        return arg7 + arg2(arg6, arg8);
    } else if (arg0 === HillChange.field_884) {
        const var1 = (arg7 * 65535) / arg4;
        if (var1 < arg1) {
            return arg7 + (arg2(arg6, arg8) * (arg1 - var1)) / arg1;
        } else {
            return arg7;
        }
    } else if (arg0 === HillChange.field_886) {
        const var2 = arg3(arg6, arg8);
        if (var2 === undefined) {
            return arg7;
        } else {
            return arg7 + var2 - arg5;
        }
    } else if (arg0 === HillChange.field_887) {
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

// 854 obf: bootstrap.bdj.q
method_4318 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 854 obf: bootstrap.bdj.h
method_4319 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 854 obf: bootstrap.bdj
export const ModelRT7 = ModelRT7Impl as {
    new (
        arg0?: Model,
        arg1?:
            | {
                  // 854 obf: bootstrap._fza
                  method_871: () => number;

                  // 854 obf: bootstrap._jrb
                  method_895: (arg0: number) => number;

                  // 854 obf: bootstrap._jrd
                  method_896: (arg0: number) => unknown;

                  // 854 obf: bootstrap._jrh
                  method_897: (arg0: number) => unknown;

                  // 854 obf: bootstrap._jri
                  method_898: (arg0: number) => unknown;

                  // 854 obf: bootstrap._jrk
                  method_899: (arg0: number) => unknown;

                  // 854 obf: bootstrap._jre
                  method_900: (arg0: number, arg1: number) => unknown;

                  // 854 obf: bootstrap._jpm
                  method_717: (arg0: unknown) => unknown;

                  // 854 obf: bootstrap._jrf
                  method_901: (arg0: number) => unknown;

                  // 854 obf: bootstrap._jqo
                  method_872: () => number;

                  // 854 obf: bootstrap._jqp
                  method_902: (arg0: number) => number;

                  // 854 obf: bootstrap._jqt
                  method_903: (arg0: number) => number;

                  // 854 obf: bootstrap._jqv
                  method_904: (arg0: number, arg1: number) => unknown;

                  // 854 obf: bootstrap._jqw
                  method_905: (arg0: number, arg1: number) => unknown;

                  // 854 obf: bootstrap._jor
                  method_737: () => number;

                  // 854 obf: bootstrap._jog
                  method_861: () => number;

                  // 854 obf: bootstrap._jpp
                  method_715: (arg0: number) => number;

                  // 854 obf: bootstrap._joo
                  method_867: (arg0: number, arg1: unknown[]) => unknown;

                  // 854 obf: bootstrap._bci
                  method_721: (arg0: number) => unknown;

                  // 854 obf: bootstrap._jpn
                  method_866: (arg0: number) => unknown;

                  // 854 obf: bootstrap._jsa
                  method_869: (arg0: {
                      method_883: () => boolean;
                      method_884: (arg0: number) => { method_810: () => unknown; method_811: () => unknown };
                  }) => unknown;
              }
            | ModelRaw_,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 854 obf: bootstrap._ues
            method_906: () => unknown;

            // 854 obf: bootstrap._uer
            method_907: () => { serialize: () => unknown };

            // 854 obf: bootstrap._fvc
            method_89: () => unknown;

            // 854 obf: bootstrap._uey
            method_908: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: bootstrap._ufa
            method_909: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 854 obf: bootstrap._ueu
            method_910: () => ModelParticleSource[] | undefined;
        },
        arg5?: ModelRT7[],
        arg6?: {
            // 854 obf: bootstrap._boa
            textureAtlasesInfo: unknown;
            // 854 obf: bootstrap._ufz
            modelBounds: unknown;
            // 854 obf: bootstrap._uef
            geometryBatches: unknown[];
            // 854 obf: bootstrap._uel
            billboardBatches: unknown[];
            // 854 obf: bootstrap._jnj
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ): ModelRT7;
    readonly prototype: ModelRT7;
};
