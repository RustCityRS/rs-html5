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
import { class_36 } from '../../../unidentified/class_36';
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

// 822 obf: bootstrap.uj
export type ModelRT7 = ModelRT7Impl;

// 822 obf: bootstrap.uj.q
let method_4370: (this: ModelRT7) => void;
// 822 obf: bootstrap.uj.d
let method_4371: (
    this: ModelRT7,
    arg0: {
        // 822 obf: bootstrap._gap
        method_585: () => number;

        // 822 obf: bootstrap._jnv
        method_926: (arg0: number) => number;

        // 822 obf: bootstrap._jnw
        method_927: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnz
        method_928: (arg0: number) => unknown;

        // 822 obf: bootstrap._joc
        method_929: (arg0: number) => unknown;

        // 822 obf: bootstrap._joe
        method_930: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnx
        method_931: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jme
        method_729: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._jny
        method_932: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnh
        method_913: () => number;

        // 822 obf: bootstrap._jni
        method_933: (arg0: number) => number;

        // 822 obf: bootstrap._jnl
        method_934: (arg0: number) => number;

        // 822 obf: bootstrap._jno
        method_935: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jnp
        method_936: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jli
        method_742: () => number;

        // 822 obf: bootstrap._jkt
        method_903: () => number;

        // 822 obf: bootstrap._jmj
        method_727: (arg0: number) => number;

        // 822 obf: bootstrap._jle
        method_909: (arg0: number, arg1: unknown[]) => unknown;

        // 822 obf: bootstrap._bco
        method_593: (arg0: number) => unknown;

        // 822 obf: bootstrap._jmg
        method_908: (arg0: number) => unknown;

        // 822 obf: bootstrap._jov
        method_911: (arg0: {
            method_801: () => boolean;
            method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) => void;
// 822 obf: bootstrap.uj.m
let method_4372: (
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
// 822 obf: bootstrap.uj.o
let method_4373: (arg0?: { serialize: () => unknown }[]) => unknown[] | undefined;
// 822 obf: bootstrap.uj.h
let method_4374: (arg0: ModelParticleSource[]) => ModelParticleSource[];

// Candidate method: _bny = getVboMemoryUsage
// Candidate method: _bqh = uploadState
// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy

// 822 obf: bootstrap.uj.k
const field_4834 = 1;
// 822 obf: bootstrap.uj.n
const field_4835 = 2;
// 822 obf: bootstrap.uj.e
const field_4836 = 3;
// 822 obf: bootstrap.uj.j
const field_4837 = new Float32Array(3);
// 822 obf: bootstrap.uj.t
const field_4838 = new Float32Array(3);
// 822 obf: bootstrap.uj.r
const field_4839 = new Float32Array(3);
// 822 obf: bootstrap.uj.i
const field_4840 = new Float32Array(4);
// 822 obf: bootstrap.uj.s
const field_4841 = new Float32Array(4);
// 822 obf: bootstrap.uj.b
const field_4842 = mat4.create();
// 822 obf: bootstrap.uj.g
const field_4843 = mat4.create();
// 822 obf: bootstrap.uj.a
const field_4844 = new Array<unknown>(3);
// 822 obf: bootstrap.uj
class ModelRT7Impl {
    // 822 obf: bootstrap.uj._bi
    field_236: {
        method_414: () => unknown;
        method_946: () => unknown;
        setBlendState: (arg0: boolean) => void;
        method_327: () => void;
        method_328: () => void;
        method_947: () => void;
        method_329: () => void;
    };
    // 822 obf: bootstrap.uj._trj
    field_985: boolean;
    // 822 obf: bootstrap.uj._trk
    field_986: boolean;
    // 822 obf: bootstrap.uj._trm
    field_987: {
        // 822 obf: bootstrap._gap
        method_585: () => number;

        // 822 obf: bootstrap._jnv
        method_926: (arg0: number) => number;

        // 822 obf: bootstrap._jnw
        method_927: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnz
        method_928: (arg0: number) => unknown;

        // 822 obf: bootstrap._joc
        method_929: (arg0: number) => unknown;

        // 822 obf: bootstrap._joe
        method_930: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnx
        method_931: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jme
        method_729: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._jny
        method_932: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnh
        method_913: () => number;

        // 822 obf: bootstrap._jni
        method_933: (arg0: number) => number;

        // 822 obf: bootstrap._jnl
        method_934: (arg0: number) => number;

        // 822 obf: bootstrap._jno
        method_935: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jnp
        method_936: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jli
        method_742: () => number;

        // 822 obf: bootstrap._jkt
        method_903: () => number;

        // 822 obf: bootstrap._jmj
        method_727: (arg0: number) => number;

        // 822 obf: bootstrap._jle
        method_909: (arg0: number, arg1: unknown[]) => unknown;

        // 822 obf: bootstrap._bco
        method_593: (arg0: number) => unknown;

        // 822 obf: bootstrap._jmg
        method_908: (arg0: number) => unknown;

        // 822 obf: bootstrap._jov
        method_911: (arg0: {
            method_801: () => boolean;
            method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
        }) => unknown;
    } | null;
    // 822 obf: bootstrap.uj._nnd
    field_988: unknown;
    // 822 obf: bootstrap.uj._bnr
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 822 obf: bootstrap.uj._trn
    field_989: unknown;
    // 822 obf: bootstrap.uj._tro
    field_990: EffectList;
    // 822 obf: bootstrap.uj._trq
    field_991: unknown;
    // 822 obf: bootstrap.uj._trr
    field_992: EffectList;
    // 822 obf: bootstrap.uj._trt
    field_993: boolean;
    // 822 obf: bootstrap.uj._gxk
    aabbUpdated: boolean;
    // 822 obf: bootstrap.uj._gxl
    field_709: {
        method_625: (arg0: unknown) => void;
        method_624: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_620: () => Float32Array;
        getHeight: () => number;
        method_626: () => unknown;
        serialize: () => unknown;
        method_117: (arg0: {
            // 822 obf: bootstrap._giw
            method_119: (arg0: number) => void;

            // 822 obf: bootstrap._giy
            method_118: (arg0: number) => void;

            // 822 obf: bootstrap._izy
            method_120: (arg0: number) => void;

            // 822 obf: bootstrap._jaj
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 822 obf: bootstrap._jad
            method_621: (arg0: number) => void;
        }) => void;
    } | null;
    // 822 obf: bootstrap.uj._gaz
    method_610: boolean;
    // 822 obf: bootstrap.uj._ftw
    field_702: { method_739: () => boolean } | undefined;
    // 822 obf: bootstrap.uj._jke
    billboard: null;
    // 822 obf: bootstrap.uj._bnk
    field_994: null;
    // 822 obf: bootstrap.uj._bno
    field_995: boolean;
    // 822 obf: bootstrap.uj._kbu
    field_235: boolean;
    // 822 obf: bootstrap.uj._jkb
    particleEmitter: ModelParticleSource[] | undefined;
    // 822 obf: bootstrap.uj._tru
    field_996: number;
    // 822 obf: bootstrap.uj._trw
    field_997: number | undefined;
    // 822 obf: bootstrap.uj._trx
    geometryBatches: GeometryBatch[] | undefined;
    // 822 obf: bootstrap.uj._trz
    field_998: number | undefined;
    // 822 obf: bootstrap.uj._tsa
    field_999: number | undefined;
    // 822 obf: bootstrap.uj._tsb
    field_1000: number;
    // 822 obf: bootstrap.uj._tsc
    billboardBatches: BillboardBatch[] | undefined;
    // 822 obf: bootstrap.bud._exp
    method_126!: typeof RenderResource.prototype.method_126;
    // 822 obf: bootstrap.bud._fwc
    method_129!: typeof RenderResource.prototype.method_129;
    // 822 obf: bootstrap.bud._kbw
    method_155!: typeof RenderResource.prototype.method_155;
    // 822 obf: bootstrap.bud._kby
    method_156!: typeof RenderResource.prototype.method_156;
    // 822 obf: bootstrap.bud._kbz
    method_157!: typeof RenderResource.prototype.method_157;
    // 822 obf: bootstrap.bud._elj
    method_128!: typeof RenderResource.prototype.method_128;
    // 822 obf: bootstrap.bud._kbr
    field_232: number | undefined;
    // 822 obf: bootstrap.bud._kbt
    field_233!: number;
    // 822 obf: bootstrap.bud._fvf
    field_234!: number;

    // 822 obf: bootstrap.uj.<init>
    constructor(
        arg0?: {
            // 822 obf: bootstrap._gap
            method_585: () => number;

            // 822 obf: bootstrap._jnv
            method_926: (arg0: number) => number;

            // 822 obf: bootstrap._jnw
            method_927: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnz
            method_928: (arg0: number) => unknown;

            // 822 obf: bootstrap._joc
            method_929: (arg0: number) => unknown;

            // 822 obf: bootstrap._joe
            method_930: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnx
            method_931: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jme
            method_729: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._jny
            method_932: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnh
            method_913: () => number;

            // 822 obf: bootstrap._jni
            method_933: (arg0: number) => number;

            // 822 obf: bootstrap._jnl
            method_934: (arg0: number) => number;

            // 822 obf: bootstrap._jno
            method_935: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jnp
            method_936: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jli
            method_742: () => number;

            // 822 obf: bootstrap._jkt
            method_903: () => number;

            // 822 obf: bootstrap._jmj
            method_727: (arg0: number) => number;

            // 822 obf: bootstrap._jle
            method_909: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: bootstrap._bco
            method_593: (arg0: number) => unknown;

            // 822 obf: bootstrap._jmg
            method_908: (arg0: number) => unknown;

            // 822 obf: bootstrap._jov
            method_911: (arg0: {
                method_801: () => boolean;
                method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 822 obf: bootstrap._gap
            method_585: () => number;

            // 822 obf: bootstrap._jnv
            method_926: (arg0: number) => number;

            // 822 obf: bootstrap._jnw
            method_927: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnz
            method_928: (arg0: number) => unknown;

            // 822 obf: bootstrap._joc
            method_929: (arg0: number) => unknown;

            // 822 obf: bootstrap._joe
            method_930: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnx
            method_931: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jme
            method_729: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._jny
            method_932: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnh
            method_913: () => number;

            // 822 obf: bootstrap._jni
            method_933: (arg0: number) => number;

            // 822 obf: bootstrap._jnl
            method_934: (arg0: number) => number;

            // 822 obf: bootstrap._jno
            method_935: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jnp
            method_936: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jli
            method_742: () => number;

            // 822 obf: bootstrap._jkt
            method_903: () => number;

            // 822 obf: bootstrap._jmj
            method_727: (arg0: number) => number;

            // 822 obf: bootstrap._jle
            method_909: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: bootstrap._bco
            method_593: (arg0: number) => unknown;

            // 822 obf: bootstrap._jmg
            method_908: (arg0: number) => unknown;

            // 822 obf: bootstrap._jov
            method_911: (arg0: {
                method_801: () => boolean;
                method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
            }) => unknown;
        },
        arg2?: typeof RT7Core,
        arg3?: unknown,
        arg4?: {
            // 822 obf: bootstrap._tsj
            method_937: () => unknown;

            // 822 obf: bootstrap._tsi
            method_938: () => { serialize: () => unknown };

            // 822 obf: bootstrap._fwx
            method_939: () => unknown;

            // 822 obf: bootstrap._tso
            method_940: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: bootstrap._tsq
            method_941: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: bootstrap._tsl
            method_942: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_939: () => unknown;
            method_938: () => unknown;
            method_942: () => ModelParticleSource[] | undefined;
            method_940: () => unknown[];
            method_944: () => number | undefined;
            method_941: () => unknown[];
        }[],
        arg6?: {
            // 822 obf: bootstrap._bnr
            textureAtlasesInfo: unknown;
            // 822 obf: bootstrap._ttl
            modelBounds: unknown;
            // 822 obf: bootstrap._trx
            geometryBatches: unknown[];
            // 822 obf: bootstrap._tsc
            billboardBatches: unknown[];
            // 822 obf: bootstrap._jkb
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ) {
        this.field_236 = arg2 as {
            method_414: () => unknown;
            method_946: () => unknown;
            setBlendState: (arg0: boolean) => void;
            method_327: () => void;
            method_328: () => void;
            method_947: () => void;
            method_329: () => void;
        };
        this.field_985 = true;
        this.field_986 = false;
        this.field_987 = null;
        this.field_988 = arg7;
        this.textureAtlasesInfo = undefined;
        this.field_989 = undefined;
        this.field_990 = new EffectList();
        this.field_991 = undefined;
        this.field_992 = new EffectList();
        this.field_993 = false;
        this.aabbUpdated = false;
        this.field_709 = null;
        this.method_610 = false;
        this.field_702 = undefined;
        this.billboard = null;
        this.field_994 = null;
        this.field_995 = false;
        this.field_235 = false;
        this.particleEmitter = undefined;
        this.field_996 = 0;
        this.field_997 = undefined;
        this.geometryBatches = undefined;
        this.field_998 = 0;
        this.field_999 = 0;
        this.field_1000 = 0;
        this.billboardBatches = undefined;
        this.method_1(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg8, arg9);
    }

    // 822 obf: bootstrap.uj._bg
    method_1(
        arg0?: {
            // 822 obf: bootstrap._gap
            method_585: () => number;

            // 822 obf: bootstrap._jnv
            method_926: (arg0: number) => number;

            // 822 obf: bootstrap._jnw
            method_927: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnz
            method_928: (arg0: number) => unknown;

            // 822 obf: bootstrap._joc
            method_929: (arg0: number) => unknown;

            // 822 obf: bootstrap._joe
            method_930: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnx
            method_931: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jme
            method_729: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._jny
            method_932: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnh
            method_913: () => number;

            // 822 obf: bootstrap._jni
            method_933: (arg0: number) => number;

            // 822 obf: bootstrap._jnl
            method_934: (arg0: number) => number;

            // 822 obf: bootstrap._jno
            method_935: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jnp
            method_936: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jli
            method_742: () => number;

            // 822 obf: bootstrap._jkt
            method_903: () => number;

            // 822 obf: bootstrap._jmj
            method_727: (arg0: number) => number;

            // 822 obf: bootstrap._jle
            method_909: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: bootstrap._bco
            method_593: (arg0: number) => unknown;

            // 822 obf: bootstrap._jmg
            method_908: (arg0: number) => unknown;

            // 822 obf: bootstrap._jov
            method_911: (arg0: {
                method_801: () => boolean;
                method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 822 obf: bootstrap._gap
            method_585: () => number;

            // 822 obf: bootstrap._jnv
            method_926: (arg0: number) => number;

            // 822 obf: bootstrap._jnw
            method_927: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnz
            method_928: (arg0: number) => unknown;

            // 822 obf: bootstrap._joc
            method_929: (arg0: number) => unknown;

            // 822 obf: bootstrap._joe
            method_930: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnx
            method_931: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jme
            method_729: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._jny
            method_932: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnh
            method_913: () => number;

            // 822 obf: bootstrap._jni
            method_933: (arg0: number) => number;

            // 822 obf: bootstrap._jnl
            method_934: (arg0: number) => number;

            // 822 obf: bootstrap._jno
            method_935: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jnp
            method_936: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jli
            method_742: () => number;

            // 822 obf: bootstrap._jkt
            method_903: () => number;

            // 822 obf: bootstrap._jmj
            method_727: (arg0: number) => number;

            // 822 obf: bootstrap._jle
            method_909: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: bootstrap._bco
            method_593: (arg0: number) => unknown;

            // 822 obf: bootstrap._jmg
            method_908: (arg0: number) => unknown;

            // 822 obf: bootstrap._jov
            method_911: (arg0: {
                method_801: () => boolean;
                method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 822 obf: bootstrap._tsj
            method_937: () => unknown;

            // 822 obf: bootstrap._tsi
            method_938: () => { serialize: () => unknown };

            // 822 obf: bootstrap._fwx
            method_939: () => unknown;

            // 822 obf: bootstrap._tso
            method_940: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: bootstrap._tsq
            method_941: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: bootstrap._tsl
            method_942: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_939: () => unknown;
            method_938: () => unknown;
            method_942: () => ModelParticleSource[] | undefined;
            method_940: () => unknown[];
            method_944: () => number | undefined;
            method_941: () => unknown[];
        }[],
        arg6?: {
            // 822 obf: bootstrap._bnr
            textureAtlasesInfo: unknown;
            // 822 obf: bootstrap._ttl
            modelBounds: unknown;
            // 822 obf: bootstrap._trx
            geometryBatches: unknown[];
            // 822 obf: bootstrap._tsc
            billboardBatches: unknown[];
            // 822 obf: bootstrap._jkb
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void;
    method_1(
        this: ModelRT7,
        arg0?: {
            // 822 obf: bootstrap._gap
            method_585: () => number;

            // 822 obf: bootstrap._jnv
            method_926: (arg0: number) => number;

            // 822 obf: bootstrap._jnw
            method_927: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnz
            method_928: (arg0: number) => unknown;

            // 822 obf: bootstrap._joc
            method_929: (arg0: number) => unknown;

            // 822 obf: bootstrap._joe
            method_930: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnx
            method_931: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jme
            method_729: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._jny
            method_932: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnh
            method_913: () => number;

            // 822 obf: bootstrap._jni
            method_933: (arg0: number) => number;

            // 822 obf: bootstrap._jnl
            method_934: (arg0: number) => number;

            // 822 obf: bootstrap._jno
            method_935: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jnp
            method_936: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jli
            method_742: () => number;

            // 822 obf: bootstrap._jkt
            method_903: () => number;

            // 822 obf: bootstrap._jmj
            method_727: (arg0: number) => number;

            // 822 obf: bootstrap._jle
            method_909: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: bootstrap._bco
            method_593: (arg0: number) => unknown;

            // 822 obf: bootstrap._jmg
            method_908: (arg0: number) => unknown;

            // 822 obf: bootstrap._jov
            method_911: (arg0: {
                method_801: () => boolean;
                method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
            }) => unknown;
        },
        arg1?: {
            // 822 obf: bootstrap._gap
            method_585: () => number;

            // 822 obf: bootstrap._jnv
            method_926: (arg0: number) => number;

            // 822 obf: bootstrap._jnw
            method_927: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnz
            method_928: (arg0: number) => unknown;

            // 822 obf: bootstrap._joc
            method_929: (arg0: number) => unknown;

            // 822 obf: bootstrap._joe
            method_930: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnx
            method_931: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jme
            method_729: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._jny
            method_932: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnh
            method_913: () => number;

            // 822 obf: bootstrap._jni
            method_933: (arg0: number) => number;

            // 822 obf: bootstrap._jnl
            method_934: (arg0: number) => number;

            // 822 obf: bootstrap._jno
            method_935: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jnp
            method_936: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jli
            method_742: () => number;

            // 822 obf: bootstrap._jkt
            method_903: () => number;

            // 822 obf: bootstrap._jmj
            method_727: (arg0: number) => number;

            // 822 obf: bootstrap._jle
            method_909: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: bootstrap._bco
            method_593: (arg0: number) => unknown;

            // 822 obf: bootstrap._jmg
            method_908: (arg0: number) => unknown;

            // 822 obf: bootstrap._jov
            method_911: (arg0: {
                method_801: () => boolean;
                method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
            }) => unknown;
        },
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 822 obf: bootstrap._tsj
            method_937: () => unknown;

            // 822 obf: bootstrap._tsi
            method_938: () => { serialize: () => unknown };

            // 822 obf: bootstrap._fwx
            method_939: () => unknown;

            // 822 obf: bootstrap._tso
            method_940: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: bootstrap._tsq
            method_941: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: bootstrap._tsl
            method_942: () => ModelParticleSource[] | undefined;
        },
        arg5?: {
            method_939: () => unknown;
            method_938: () => unknown;
            method_942: () => ModelParticleSource[] | undefined;
            method_940: () => unknown[];
            method_944: () => number | undefined;
            method_941: () => unknown[];
        }[],
        arg6?: {
            // 822 obf: bootstrap._bnr
            textureAtlasesInfo: unknown;
            // 822 obf: bootstrap._ttl
            modelBounds: unknown;
            // 822 obf: bootstrap._trx
            geometryBatches: unknown[];
            // 822 obf: bootstrap._tsc
            billboardBatches: unknown[];
            // 822 obf: bootstrap._jkb
            particleEmitter: unknown;
        },
        arg7?: Packet,
        arg8?: boolean
    ): void {
        if (arg2 !== undefined && (arg0 !== undefined || arg1 !== undefined)) {
            if (arg0 !== undefined) {
                method_4371.call(this, arg0);
            } else if (arg1 !== undefined) {
                method_4371.call(this, arg1);
            }

            method_4370.call(this);
        } else if ((arg0 !== undefined || arg1 !== undefined) && arg3 !== undefined) {
            if (arg0 !== undefined) {
                method_4371.call(this, arg0, arg3);
            } else if (arg1 !== undefined) {
                method_4371.call(this, arg1, arg3);
            }

            method_4370.call(this);
        } else if (arg6 !== undefined) {
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg6.textureAtlasesInfo
            );
            this.field_709 = (AABB as ((arg0: { serializedModel: unknown }) => ReturnType<typeof AABB>) & typeof AABB)({
                serializedModel: arg6.modelBounds
            }) as {
                method_625: (arg0: unknown) => void;
                method_624: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_620: () => Float32Array;
                getHeight: () => number;
                method_626: () => unknown;
                serialize: () => unknown;
                method_117: (arg0: {
                    // 822 obf: bootstrap._giw
                    method_119: (arg0: number) => void;

                    // 822 obf: bootstrap._giy
                    method_118: (arg0: number) => void;

                    // 822 obf: bootstrap._izy
                    method_120: (arg0: number) => void;

                    // 822 obf: bootstrap._jaj
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jad
                    method_621: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.field_996 = arg6.geometryBatches.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_996);
            for (let var1 = 0; var1 < this.field_996; var1++) {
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
            this.field_1000 = arg6.billboardBatches.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1000);
            for (let var2 = 0; var2 < this.field_1000; var2++) {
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
                            // 822 obf: bootstrap._ntr
                            emitterId?: number;
                            // 822 obf: bootstrap._bpd
                            vertexA?: unknown;
                            // 822 obf: bootstrap._bpf
                            vertexB?: unknown;
                            // 822 obf: bootstrap._bph
                            vertexC?: unknown;
                            // 822 obf: bootstrap._gal
                            batchGroupId?: number;
                            // 822 obf: bootstrap._nng
                            field_678?: Packet;
                        }
                    );
                }
            }
            method_4370.call(this);
        } else if (arg7 !== undefined) {
            this.field_996 = arg7.g1();
            this.geometryBatches = new Array<GeometryBatch>(this.field_996);
            for (let var4 = 0; var4 < this.field_996; var4++) {
                this.geometryBatches[var4] = new GeometryBatch(undefined, undefined, undefined, undefined, undefined, undefined, arg7);
            }
            this.field_1000 = arg7.g1();
            this.billboardBatches = new Array<BillboardBatch>(this.field_1000);
            for (let var5 = 0; var5 < this.field_1000; var5++) {
                this.billboardBatches[var5] = new BillboardBatch(undefined, undefined, undefined, undefined, arg7);
            }
            const var6 = arg7.method_116();
            if (var6 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    this.particleEmitter[var7] = new ModelParticleSource({ field_678: arg7 });
                }
            }
            const var8 = arg7.g1() === 1;
            if (var8) {
                this.textureAtlasesInfo = TextureAtlasesInfo({
                    field_678: arg7,
                    field_679: arg8
                });
                if (arg8) {
                    for (let var9 = 0; var9 < this.field_996; var9++) {
                        (this.geometryBatches[var9].method_617 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    for (let var10 = 0; var10 < this.field_1000; var10++) {
                        (this.billboardBatches[var10].method_617 as (arg0: TextureAtlasesInfo) => void)(this.textureAtlasesInfo);
                    }
                    this.textureAtlasesInfo.method_580();
                }
            }
            this.field_709 = AABB({
                field_678: arg7
            }) as {
                method_625: (arg0: unknown) => void;
                method_624: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_620: () => Float32Array;
                getHeight: () => number;
                method_626: () => unknown;
                serialize: () => unknown;
                method_117: (arg0: {
                    // 822 obf: bootstrap._giw
                    method_119: (arg0: number) => void;

                    // 822 obf: bootstrap._giy
                    method_118: (arg0: number) => void;

                    // 822 obf: bootstrap._izy
                    method_120: (arg0: number) => void;

                    // 822 obf: bootstrap._jaj
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jad
                    method_621: (arg0: number) => void;
                }) => void;
            } | null;
            method_4370.call(this);
        } else if (arg4 !== undefined) {
            if (arg4.method_937()) {
                throw new Error('1503 ');
            }
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg4.method_938().serialize()
            );
            this.field_709 = AABB(arg4.method_939() as Float32Array<ArrayBufferLike>) as {
                method_625: (arg0: unknown) => void;
                method_624: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_620: () => Float32Array;
                getHeight: () => number;
                method_626: () => unknown;
                serialize: () => unknown;
                method_117: (arg0: {
                    // 822 obf: bootstrap._giw
                    method_119: (arg0: number) => void;

                    // 822 obf: bootstrap._giy
                    method_118: (arg0: number) => void;

                    // 822 obf: bootstrap._izy
                    method_120: (arg0: number) => void;

                    // 822 obf: bootstrap._jaj
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jad
                    method_621: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            const var11 = arg4.method_940();
            this.field_996 = var11.length;
            this.geometryBatches = new Array<GeometryBatch>(this.field_996);
            for (let var12 = 0; var12 < this.field_996; var12++) {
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
            const var13 = arg4.method_941();
            this.field_1000 = var13.length;
            this.billboardBatches = new Array<BillboardBatch>(this.field_1000);
            for (let var14 = 0; var14 < this.field_1000; var14++) {
                this.billboardBatches[var14] = new (
                    BillboardBatch as (new (arg0: undefined, arg1: undefined, arg2: unknown, arg3: undefined) => BillboardBatch) &
                        typeof BillboardBatch
                )(undefined, undefined, var13[var14].serialize(true, undefined), undefined);
            }
            const var15 = arg4.method_942();
            if (var15 !== undefined) {
                this.particleEmitter = method_4374(var15);
            }
            method_4370.call(this);
        } else if (arg5 !== undefined) {
            this.geometryBatches = new Array<GeometryBatch>(0);
            this.billboardBatches = new Array<BillboardBatch>(0);
            this.field_709 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0])) as {
                method_625: (arg0: unknown) => void;
                method_624: (arg0: unknown) => void;
                transform: (arg0: unknown) => void;
                translate: (arg0: unknown) => void;
                method_620: () => Float32Array;
                getHeight: () => number;
                method_626: () => unknown;
                serialize: () => unknown;
                method_117: (arg0: {
                    // 822 obf: bootstrap._giw
                    method_119: (arg0: number) => void;

                    // 822 obf: bootstrap._giy
                    method_118: (arg0: number) => void;

                    // 822 obf: bootstrap._izy
                    method_120: (arg0: number) => void;

                    // 822 obf: bootstrap._jaj
                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jad
                    method_621: (arg0: number) => void;
                }) => void;
            } | null;
            this.aabbUpdated = true;
            this.textureAtlasesInfo = (
                TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
            )({ empty: true });
            let var16 = 0;
            for (let var17 = 0; var17 < arg5.length; var17++) {
                const var18: {
                    // 822 obf: bootstrap._fwx
                    method_939: () => unknown;

                    // 822 obf: bootstrap._tsi
                    method_938: () => unknown;

                    // 822 obf: bootstrap._tsl
                    method_942: () => ModelParticleSource[] | undefined;

                    // 822 obf: bootstrap._tso
                    method_940: () => unknown[];

                    // 822 obf: bootstrap._tsh
                    method_944: () => number | undefined;

                    // 822 obf: bootstrap._tsq
                    method_941: () => unknown[];
                } = arg5[var17];
                this.field_709!.method_625(var18.method_939());
                (this.textureAtlasesInfo.method_578 as ((arg0: unknown) => void) & typeof this.textureAtlasesInfo.method_578)(
                    var18.method_938()
                );
                const var19 = var18.method_942();
                var16 += var19 === undefined ? 0 : var19.length;
                const var20 = var18.method_940();
                for (let var21 = 0; var21 < var20.length; var21++) {
                    const var22 = var20[var21];
                    let var23: boolean = false;
                    for (let var24 = 0; var24 < this.geometryBatches.length; var24++) {
                        const var25 = this.geometryBatches[var24];
                        if (!(var25.method_612 as ((arg0: typeof var22) => boolean) & typeof var25.method_612)(var22)) {
                            continue;
                        }
                        (var25.method_609 as ((arg0: typeof var22, arg1: unknown) => void) & typeof var25.method_609)(
                            var22,
                            var18.method_944()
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
                            )(undefined, undefined, undefined, var22, undefined, var18.method_944())
                        );
                        this.field_996++;
                    }
                }
                const var26 = var18.method_941();
                for (let var27 = 0; var27 < var26.length; var27++) {
                    const var28 = var26[var27];
                    let var29: boolean = false;
                    for (let var30 = 0; var30 < this.billboardBatches.length; var30++) {
                        const var31 = this.billboardBatches[var30];
                        if (!(var31.method_612 as ((arg0: typeof var28) => boolean) & typeof var31.method_612)(var28)) {
                            continue;
                        }
                        (var31.method_609 as ((arg0: typeof var28, arg1: unknown) => void) & typeof var31.method_609)(
                            var28,
                            var18.method_944()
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
                            )(undefined, var28, undefined, var18.method_944())
                        );
                        this.field_1000++;
                    }
                }
            }
            for (let var32 = 0; var32 < this.geometryBatches.length; var32++) {
                this.geometryBatches[var32].method_613();
            }
            for (let var33 = 0; var33 < this.billboardBatches.length; var33++) {
                this.billboardBatches[var33].method_613();
            }
            if (var16 > 0) {
                this.particleEmitter = new Array<ModelParticleSource>(var16);
                let var34 = 0;
                for (let var35 = 0; var35 < arg5.length; var35++) {
                    const var36: {
                        // 822 obf: bootstrap._fwx
                        method_939: () => unknown;

                        // 822 obf: bootstrap._tsi
                        method_938: () => unknown;

                        // 822 obf: bootstrap._tsl
                        method_942: () => ModelParticleSource[] | undefined;

                        // 822 obf: bootstrap._tso
                        method_940: () => unknown[];

                        // 822 obf: bootstrap._tsh
                        method_944: () => number | undefined;

                        // 822 obf: bootstrap._tsq
                        method_941: () => unknown[];
                    } = arg5[var35];
                    const var37 = var36.method_942();
                    if (var37 === undefined) {
                        continue;
                    }
                    for (let var38 = 0; var38 < var37.length; var38++) {
                        const var39 = var37[var38].serialize();
                        var39.batchGroupId = var36.method_944();
                        this.particleEmitter[var34++] = new ModelParticleSource(var39);
                    }
                }
            }
            this.textureAtlasesInfo.method_186();
            method_4370.call(this);
        } else {
            throw new Error('1504 ');
        }
    }

    // 822 obf: bootstrap.uj._tsf
    method_945(arg0: typeof RT7Core): void;
    method_945(this: ModelRT7, arg0: typeof RT7Core): void {
        this.field_236 = arg0;
    }

    // 822 obf: bootstrap.uj._tsh
    method_944(): unknown {
        return this.field_988;
    }

    // 822 obf: bootstrap.uj._tsi
    method_938(): TextureAtlasesInfo | undefined {
        return this.textureAtlasesInfo;
    }

    // 822 obf: bootstrap.uj._fwx
    method_939(): unknown {
        return this.field_709;
    }

    // 822 obf: bootstrap.uj._tsj
    method_937(): boolean {
        return this.field_995;
    }

    // 822 obf: bootstrap.uj._tsk
    method_948(): boolean {
        return this.field_235;
    }

    // 822 obf: bootstrap.uj._tsl
    method_942(): ModelParticleSource[] | undefined {
        return this.particleEmitter;
    }

    // 822 obf: bootstrap.uj._tsm
    method_949(): number {
        return this.field_996 + this.field_1000;
    }

    // 822 obf: bootstrap.uj._tso
    method_940(): GeometryBatch[] | undefined {
        return this.geometryBatches;
    }

    // 822 obf: bootstrap.uj._tsq
    method_941(): BillboardBatch[] | undefined {
        return this.billboardBatches;
    }

    // 822 obf: bootstrap.uj._tsr
    method_950(): boolean {
        return this.field_996 + this.field_1000 === 0 && this.particleEmitter === undefined;
    }

    // 822 obf: bootstrap.uj._tst
    method_951(): void;
    method_951(this: ModelRT7): void {
        this.field_985 = true;
        (this as ModelRT7 & { constructFromModelRaw: (arg0: unknown) => void }).constructFromModelRaw(this.field_987);
    }

    // 822 obf: bootstrap.uj._tsw
    method_952(
        arg0: GeometryBatch[] | undefined,
        arg1: GeometryBatch[] | undefined,
        arg2: number,
        arg3?: {
            // 822 obf: bootstrap._gap
            method_585: () => number;

            // 822 obf: bootstrap._jnv
            method_926: (arg0: number) => number;

            // 822 obf: bootstrap._jnw
            method_927: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnz
            method_928: (arg0: number) => unknown;

            // 822 obf: bootstrap._joc
            method_929: (arg0: number) => unknown;

            // 822 obf: bootstrap._joe
            method_930: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnx
            method_931: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jme
            method_729: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._jny
            method_932: (arg0: number) => unknown;

            // 822 obf: bootstrap._jnh
            method_913: () => number;

            // 822 obf: bootstrap._jni
            method_933: (arg0: number) => number;

            // 822 obf: bootstrap._jnl
            method_934: (arg0: number) => number;

            // 822 obf: bootstrap._jno
            method_935: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jnp
            method_936: (arg0: number, arg1: number) => unknown;

            // 822 obf: bootstrap._jli
            method_742: () => number;

            // 822 obf: bootstrap._jkt
            method_903: () => number;

            // 822 obf: bootstrap._jmj
            method_727: (arg0: number) => number;

            // 822 obf: bootstrap._jle
            method_909: (arg0: number, arg1: unknown[]) => unknown;

            // 822 obf: bootstrap._bco
            method_593: (arg0: number) => unknown;

            // 822 obf: bootstrap._jmg
            method_908: (arg0: number) => unknown;

            // 822 obf: bootstrap._jov
            method_911: (arg0: {
                method_801: () => boolean;
                method_586: (arg0: number) => { method_587: unknown; method_691: unknown };
            }) => unknown;
        }
    ): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg2; var3++) {
            const var4 = arg0![var3];
            const var5 = var4.method_91();
            if (var5 !== AlphaMode.field_59) {
                arg1![var1++] = var4;
            } else {
                arg1![arg2 - 1 - var2++] = var4;
                if (arg3 !== undefined) {
                    (var4.method_747 as ((arg0: typeof arg3) => void) & typeof var4.method_747)(arg3);
                }
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.uj.transform
    transform(arg0: unknown): void;
    transform(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_995) {
            throw new Error('1506 ');
        }
        for (let var1 = 0; var1 < this.field_996; var1++) {
            this.geometryBatches![var1].transform(arg0);
        }
        for (let var2 = 0; var2 < this.field_1000; var2++) {
            this.billboardBatches![var2].transform(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].transform(arg0);
            }
        }
        this.field_709!.transform(arg0);
    }

    // 822 obf: bootstrap.uj.translate
    translate(arg0: unknown): void;
    translate(this: ModelRT7, arg0: number[] | Float32Array): void {
        if (this.field_995) {
            throw new Error('1507 ');
        }
        for (let var1 = 0; var1 < this.field_996; var1++) {
            this.geometryBatches![var1].translate(arg0 as number[]);
        }
        for (let var2 = 0; var2 < this.field_1000; var2++) {
            this.billboardBatches![var2].translate(arg0 as number[]);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].translate(arg0);
            }
        }
        this.field_709!.translate(arg0);
    }

    // 822 obf: bootstrap.uj.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        if (this.field_995) {
            throw new Error('1508 ');
        }
        for (let var1 = 0; var1 < this.field_996; var1++) {
            this.geometryBatches![var1].rotate(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1000; var2++) {
            this.billboardBatches![var2].rotate(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].rotate(arg0);
            }
        }
        quat4.method_241(arg0, field_4842);
        this.field_709!.transform(field_4842);
    }

    // 822 obf: bootstrap.uj._gbm
    zoneAngle(arg0: number, arg1: unknown): void {
        if (this.field_995) {
            throw new Error('1509 ');
        }
        for (let var1 = 0; var1 < this.field_996; var1++) {
            this.geometryBatches![var1].zoneAngle(arg0, arg1);
        }
        for (let var2 = 0; var2 < this.field_1000; var2++) {
            this.billboardBatches![var2].zoneAngle(arg0);
        }
        if (this.particleEmitter !== undefined) {
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].zoneAngle(arg0);
            }
        }
        mat4.method_225(field_4842);
        mat4.method_253(field_4842, (Math.PI * 2 * arg0) / 4);
        this.field_709!.transform(field_4842);
    }

    // 822 obf: bootstrap.uj._gbo
    method_616(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number) => number,
        arg3: (arg0: number, arg1: number) => number
    ): void {
        if (this.field_995) {
            throw new Error('1510 ');
        }
        const var1 = this.field_709!.method_620()[1];
        const var2 = this.field_709!.getHeight();
        for (let var3 = 0; var3 < this.field_996; var3++) {
            (
                this.geometryBatches![var3].method_616 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4372
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4372);
        }
        for (let var4 = 0; var4 < this.field_1000; var4++) {
            (
                this.billboardBatches![var4].method_616 as (
                    arg0: number,
                    arg1: number,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: typeof method_4372
                ) => void
            )(arg0, arg1, arg2, arg3, var1, var2, method_4372);
        }
        if (this.particleEmitter !== undefined) {
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5].method_756().field_827;
                var6[1] = method_4372(arg0, arg1, arg2, arg3, var1, var2, var6[0], var6[1], var6[2])!;
                const var7 = this.particleEmitter[var5].method_757().field_827;
                var7[1] = method_4372(arg0, arg1, arg2, arg3, var1, var2, var7[0], var7[1], var7[2])!;
                const var8 = this.particleEmitter[var5].method_758().field_827;
                var8[1] = method_4372(arg0, arg1, arg2, arg3, var1, var2, var8[0], var8[1], var8[2])!;
            }
        }
    }

    // 822 obf: bootstrap.uj._tsx
    method_953(arg0: number, arg1: number, arg2: number, arg3: number, arg4: (arg0: number, arg1: number) => number): unknown {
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
                var1 = mat4.method_225();
                mat4.method_252(var1, var11);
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
                    var1 = mat4.method_225();
                }
                mat4.method_254(var1, var13);
            }
        }
        let var15 = var3 + var6;
        if (var4 + var5 > var15) {
            var15 = var4 + var5;
        }
        if (var15 !== 0) {
            field_4837[0] = field_4837[2] = 0;
            field_4837[1] = var15 / 2;
            if (var1 === undefined) {
                var1 = mat4.method_225();
            }
            mat4.translate(var1, field_4837);
        }
        return var1;
    }

    // 822 obf: bootstrap.uj._ttb
    method_954(): boolean {
        if (this.field_1000 > 0) {
            return true;
        }
        for (let var1 = 0; var1 < this.field_996; var1++) {
            if (this.geometryBatches![var1].method_91() === AlphaMode.field_59) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.uj._ttd
    method_955(): boolean {
        for (let var1 = 0; var1 < this.field_996; var1++) {
            if (this.geometryBatches![var1].method_91() !== AlphaMode.field_59) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.uj._bqh
    method_169(arg0?: boolean): undefined {
        if (this.field_995 && !arg0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_996; var1++) {
            (
                this.geometryBatches![var1].method_169 as ((arg0: {
                    method_414: () => unknown;
                    method_946: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_327: () => void;
                    method_328: () => void;
                    method_947: () => void;
                    method_329: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_169
            )(this.field_236);
        }
        for (let var2 = 0; var2 < this.field_1000; var2++) {
            (
                this.billboardBatches![var2].method_169 as ((arg0: {
                    method_414: () => unknown;
                    method_946: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_327: () => void;
                    method_328: () => void;
                    method_947: () => void;
                    method_329: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_169
            )(this.field_236);
        }
        this.field_995 = true;
    }

    // 822 obf: bootstrap.uj._tte
    method_956(): boolean | undefined {
        if (!this.field_985) {
            this.method_951();
        }
        if (!this.field_985) {
            return false;
        }
    }

    // 822 obf: bootstrap.uj._ttf
    method_957(arg0: unknown): void {
        this.field_702 = arg0 as { method_739: () => boolean } | undefined;
        if (this.field_702 === null || !this.method_610) {
            this.field_702 = undefined;
        }
    }

    // 822 obf: bootstrap.uj._ttg
    method_958(
        arg0: {
            // 822 obf: bootstrap._jgw
            viewMatrix: unknown;
        },
        arg1: unknown
    ): void {
        this.field_993 = false;
        const var1 = EffectManager.getEffectState();
        if (var1!.method_538(EffectId.field_385)) {
            const var2 = var1!.method_212(EffectId.field_385);
            if ((var2 as { method_509: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }).method_509(arg1, this.field_709!.method_626(), arg0.viewMatrix)) {
                this.field_993 = true;
            }
        }
    }

    // 822 obf: bootstrap.uj._tti
    method_959(arg0?: number, arg1?: number[]): boolean {
        this.field_998 = 0;
        this.field_999 = this.field_996;
        if (arg0 !== undefined) {
            if ((arg1 !== undefined && arg1[3] < 0) || (this.field_702 !== undefined && this.field_702.method_739())) {
                if (arg0 !== AlphaMode.field_59) {
                    return false;
                }
            } else if (arg0 === AlphaMode.field_59) {
                this.field_998 = this.field_997;
            } else {
                this.field_999 = this.field_997;
            }
        }
        return true;
    }

    // 822 obf: bootstrap.uj._brc
    method_960(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_989 = ShaderType.field_451;
        this.field_990.enable(EffectType.field_141);
        if (this.field_236.method_414()) {
            this.field_990.enable(EffectType.field_142);
        }
        if (this.field_702 !== undefined) {
            this.field_990.enable(EffectType.field_135);
        }
        const var2 = var1!.method_212(EffectId.field_384);
        if (var2.method_426() >= ShadowQuality.HIGH && this.textureAtlasesInfo !== undefined) {
            this.field_990.enable(EffectType.field_124);
            if (this.textureAtlasesInfo.method_577()) {
                this.field_990.enable(EffectType.field_125);
            }
        }
        if (arg0) {
            this.field_991 = ShaderType.field_455;
            this.field_992 = new EffectList([EffectType.field_124]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_577()) {
                this.field_992.enable(EffectType.field_125);
            }
            if (this.field_993) {
                this.field_992.enable(EffectType.field_131);
            }
            if (this.field_702 !== undefined) {
                this.field_992.enable(EffectType.field_136);
            }
        }
    }

    // 822 obf: bootstrap.uj._brd
    method_961(arg0: boolean, arg1: unknown, arg2: unknown): void {
        this.method_964(arg0, arg1, arg2);
        this.field_990.enable(EffectType.field_127);
        this.field_992.enable(EffectType.field_127);
    }

    // 822 obf: bootstrap.uj._brf
    method_962(arg0: boolean): void {
        const var1 = EffectManager.getEffectState();
        this.field_989 = ShaderType.field_451;
        this.field_990.enable(EffectType.field_140);
        this.field_990.enable(EffectType.field_141);
        if (this.field_236.method_414()) {
            this.field_990.enable(EffectType.field_142);
        }
        if (this.field_702 !== undefined) {
            this.field_990.enable(EffectType.field_135);
        }
        const var2 = var1!.method_212(EffectId.field_384);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_990.enable(EffectType.field_124);
            if (this.textureAtlasesInfo.method_577()) {
                this.field_990.enable(EffectType.field_125);
            }
        }
        if (arg0) {
            this.field_991 = ShaderType.field_455;
            this.field_992 = new EffectList([EffectType.field_124]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_577()) {
                this.field_992.enable(EffectType.field_125);
            }
            if (this.field_993) {
                this.field_992.enable(EffectType.field_131);
            }
            if (this.field_702 !== undefined) {
                this.field_992.enable(EffectType.field_136);
            }
        }
    }

    // 822 obf: bootstrap.uj._brg
    method_963(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_989 = ShaderType.field_451;
        this.field_990.enable(EffectType.field_140);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_990.enable(EffectType.field_124);
            if (this.textureAtlasesInfo.method_577()) {
                this.field_990.enable(EffectType.field_125);
            }
        }
        if (!arg1) {
            if (this.field_702 !== undefined) {
                this.field_990.enable(EffectType.field_135);
            }
            if (arg2 && var1!.method_538(EffectId.field_133)) {
                this.field_990.enable(EffectType.field_133);
            }
        }
        if (arg0) {
            this.field_991 = ShaderType.field_455;
            this.field_992 = new EffectList([EffectType.field_124]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_577()) {
                this.field_992.enable(EffectType.field_125);
            }
            if (this.field_702 !== undefined) {
                this.field_992.enable(EffectType.field_136);
            }
        }
        this.field_990.enable(EffectType.field_148);
        this.field_992.enable(EffectType.field_148);
    }

    // 822 obf: bootstrap.uj._brh
    method_964(arg0: boolean, arg1: unknown, arg2: unknown): void {
        const var1 = EffectManager.getEffectState();
        this.field_989 = ShaderType.field_451;
        this.field_990.enable(EffectType.field_140);
        if (this.textureAtlasesInfo !== undefined) {
            this.field_990.enable(EffectType.field_124);
            if (this.textureAtlasesInfo.method_577()) {
                this.field_990.enable(EffectType.field_125);
            }
        }
        if (arg1) {
            this.field_990.enable(EffectType.field_119);
        } else {
            this.field_990.enable(EffectType.field_120);
        }
        if (this.field_993) {
            this.field_990.enable(EffectType.field_131);
        }
        if (!arg1) {
            const var2 = var1!.method_212(EffectId.field_383);
            if (var2.isEnabled() && (var2 as { method_521: () => number }).method_521() > 0) {
                this.field_990.enable(EffectType.field_122);
            }
            if (var1!.method_538(EffectId.field_384)) {
                this.field_990.enable(EffectType.field_126);
                if (this.field_236.method_414()) {
                    this.field_990.enable(EffectType.field_142);
                }
                const var3 = var1!.method_212(EffectId.field_384);
                ShadowQuality.method_412(this.field_990, var3.method_426());
            }
            if (this.field_702 !== undefined) {
                this.field_990.enable(EffectType.field_135);
            }
            if (arg2 && var1!.method_538(EffectId.field_133)) {
                this.field_990.enable(EffectType.field_133);
            }
        }
        if (ReflectionManager.method_716()) {
            this.field_990.enable(EffectType.field_137);
        }
        if (var1!.method_538(EffectId.field_149)) {
            this.field_990.enable(EffectType.field_149);
        }
        if (arg0) {
            this.field_991 = ShaderType.field_455;
            this.field_992 = new EffectList([EffectType.field_124]);
            if (this.textureAtlasesInfo !== undefined && this.textureAtlasesInfo.method_577()) {
                this.field_992.enable(EffectType.field_125);
            }
            if (this.field_993) {
                this.field_992.enable(EffectType.field_131);
            }
            if (this.field_702 !== undefined) {
                this.field_992.enable(EffectType.field_136);
            }
        }
    }

    // 822 obf: bootstrap.uj._brp
    method_601(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._jgw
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
        this.method_956();
        if (ReflectionManager.method_717()) {
            return;
        }
        this.method_957(arg4);
        this.method_958(arg1, arg2);
        if (!this.method_959(arg6, arg7)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_391);
        const var3 = var1!.method_285(EffectId.field_384);
        const var4 = var1!.method_285(EffectId.field_127);
        const var5 = var1!.method_285(EffectId.field_393);
        const var6 = var1!.method_285(EffectId.field_148);
        const var7 = !arg5 && !var3 && !var2 && !var4 && this.field_1000 > 0 && (arg6 === undefined || arg6 === AlphaMode.field_59);
        this.field_990.method_33();
        this.field_992.method_33();
        if (var2) {
            return;
        } else if (var3) {
            this.method_960(var7);
        } else if (var4) {
            this.method_961(var7, arg5, arg8);
        } else if (var5) {
            this.method_962(var7);
        } else if (var6) {
            this.method_963(var7, arg5, arg8);
        } else {
            this.method_964(var7, arg5, arg8);
            if (this.field_236.method_946()) {
                this.field_990.enable(EffectType.field_127);
            }
        }

        let var8: boolean | number = true;
        for (let var9: number | undefined = this.field_998; var9! < this.field_999!; var9!++) {
            var8 =
                +var8 &
                +(
                    this.geometryBatches![var9!].method_601 as ((
                        arg0_2: {
                            method_414: () => unknown;
                            method_946: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_327: () => void;
                            method_328: () => void;
                            method_947: () => void;
                            method_329: () => void;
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
                        arg10: { method_739: () => boolean } | undefined,
                        arg11: typeof arg9
                    ) => number) &
                        typeof GeometryBatch.prototype.method_601
                )(
                    this.field_236,
                    var1,
                    this.field_989,
                    this.field_990,
                    arg1,
                    arg2,
                    arg3,
                    this.textureAtlasesInfo,
                    arg7,
                    arg0,
                    this.field_702,
                    arg9
                );
        }
        if (var7) {
            this.field_236.setBlendState(true);
            this.field_236.method_327();
            for (let var10: number | undefined = 0; var10 < this.field_1000; var10++) {
                var8 =
                    +var8 &
                    +(
                        this.billboardBatches![var10].method_601 as ((
                            arg0: {
                                method_414: () => unknown;
                                method_946: () => unknown;
                                setBlendState: (arg0: boolean) => void;
                                method_327: () => void;
                                method_328: () => void;
                                method_947: () => void;
                                method_329: () => void;
                            },
                            arg1_2: typeof var1,
                            arg2_2: unknown,
                            arg3: EffectList,
                            arg4: typeof arg1,
                            arg5: typeof arg2,
                            arg6: TextureAtlasesInfo | undefined,
                            arg7_2: typeof arg7,
                            arg8: { method_739: () => boolean } | undefined,
                            arg9_2: typeof arg9
                        ) => boolean) &
                            typeof BillboardBatch.prototype.method_601
                    )(
                        this.field_236,
                        var1,
                        this.field_991,
                        this.field_992,
                        arg1,
                        arg2,
                        this.textureAtlasesInfo,
                        arg7,
                        this.field_702,
                        arg9
                    );
            }
            this.field_236.method_328();
        }
        this.field_236.method_947();
        this.field_236.method_329();
        return var8;
    }

    // 822 obf: bootstrap.uj._jd
    method_334(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._jgw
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
        this.method_956();
        if (ReflectionManager.method_717()) {
            return;
        }
        this.method_957(arg5);
        this.method_958(arg2, arg3);
        if (!this.method_959(arg7, arg8)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_391);
        const var3 = var1!.method_285(EffectId.field_384);
        const var4 = var1!.method_285(EffectId.field_127);
        const var5 = var1!.method_285(EffectId.field_393);
        const var6 = var1!.method_285(EffectId.field_148);
        let var7 = !arg6 && !var3 && !var2 && !var4 && this.field_1000 > 0 && (arg7 === undefined || arg7 === AlphaMode.field_59);
        this.field_990.method_33();
        this.field_992.method_33();
        if (var2) {
            return;
        } else if (var3) {
            this.method_960(var7);
        } else if (var4) {
            this.method_961(var7, arg6, arg9);
        } else if (var5) {
            this.method_962(var7);
        } else if (var6) {
            this.method_963(var7, arg6, arg9);
        } else {
            this.method_964(var7, arg6, arg9);
            if (this.field_236.method_946()) {
                this.field_990.enable(EffectType.field_127);
            }
        }

        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_965(arg0, var7, arg0.drawRenderPassType, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_148 && arg0.isDrawGathering(RenderPassType.field_148)) {
            this.field_990.method_33();
            this.field_992.method_33();
            this.method_963(var7, arg6, arg9);
            this.method_965(arg0, var7, RenderPassType.field_148, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_393 && arg0.isDrawGathering(RenderPassType.field_393)) {
            this.field_990.method_33();
            this.field_992.method_33();
            this.method_962(var7);
            this.method_965(arg0, var7, RenderPassType.field_393, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_127 && arg0.isDrawGathering(RenderPassType.field_127)) {
            var7 = false;
            this.field_990.method_33();
            this.field_992.method_33();
            this.method_961(var7, arg6, arg9);
            this.method_965(arg0, var7, RenderPassType.field_127, arg2, arg3, arg4, arg8, arg1, arg10);
        }
        this.field_236.method_947();
    }

    // 822 obf: bootstrap.uj._brj
    method_965(
        arg0: DrawableQueueManager,
        arg1: boolean,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._jgw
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
        var2.method_33();
        this.field_990.method_264(var2);
        for (let var3: number | undefined = this.field_998; var3! < this.field_999!; var3!++) {
            const var4: unknown = (
                this.geometryBatches![var3!].method_334 as ((
                    arg0_2: typeof arg0,
                    arg1: {
                        method_414: () => unknown;
                        method_946: () => unknown;
                        setBlendState: (arg0: boolean) => void;
                        method_327: () => void;
                        method_328: () => void;
                        method_947: () => void;
                        method_329: () => void;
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
                    arg11: { method_739: () => boolean } | undefined,
                    arg12: typeof arg8
                ) => unknown) &
                    typeof GeometryBatch.prototype.method_334
            )(
                arg0,
                this.field_236,
                var1,
                this.field_989,
                var2,
                arg3,
                arg4,
                arg5,
                this.textureAtlasesInfo,
                arg6,
                arg7,
                this.field_702,
                arg8
            );
            arg0.append2(arg2, var4);
        }
        if (arg1) {
            const var5 = EffectListPool.allocate();
            var5.method_33();
            this.field_992.method_264(var5);
            for (let var6: number | undefined = 0; var6 < this.field_1000; var6++) {
                const var7: unknown = (
                    this.billboardBatches![var6].method_334 as (
                        arg0_2: typeof arg0,
                        arg1: boolean,
                        arg2: boolean,
                        arg3_2: {
                            method_414: () => unknown;
                            method_946: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            method_327: () => void;
                            method_328: () => void;
                            method_947: () => void;
                            method_329: () => void;
                        },
                        arg4_2: typeof var1,
                        arg5: unknown,
                        arg6_2: typeof var5,
                        arg7: typeof arg3,
                        arg8_2: typeof arg4,
                        arg9: TextureAtlasesInfo | undefined,
                        arg10: typeof arg6,
                        arg11: { method_739: () => boolean } | undefined,
                        arg12: typeof arg8
                    ) => unknown
                )(
                    arg0,
                    true,
                    false,
                    this.field_236,
                    var1,
                    this.field_991,
                    var5,
                    arg3,
                    arg4,
                    this.textureAtlasesInfo,
                    arg6,
                    this.field_702,
                    arg8
                );
                arg0.append2(arg2, var7);
            }
        }
    }

    // 822 obf: bootstrap.uj._ttj
    method_966(
        arg0: {
            // 822 obf: bootstrap._tle
            method_943: (arg0: ModelParticleSource, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array, arg4: unknown) => void;
        },
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2:
            | {
                  // 822 obf: bootstrap._gig
                  method_598: (arg0: null, arg1: unknown, arg2: Float32Array) => Float32Array | number[];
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
        if (arg2 === null || !this.method_610) {
            arg2 = undefined;
        }
        for (let var4 = 0; var4 < this.particleEmitter.length; var4++) {
            const var5 = this.particleEmitter[var4];
            const var6 = arg3 === undefined || arg3[var5.method_759()!] === 0;
            if (!var6) {
                continue;
            }
            const var7 = var5.method_756();
            const var8 = var5.method_757();
            const var9 = var5.method_758();
            vec3.set(var7.field_827, field_4837);
            vec3.set(var8.field_827, field_4838);
            vec3.set(var9.field_827, field_4839);
            if (arg2 !== undefined) {
                if (var7.field_826 !== undefined) {
                    var1 = arg2.method_598(null, var7.field_826, field_4843);
                    mat4.method_249(var1 as number[] | Float32Array<ArrayBufferLike>, field_4837);
                }
                if (var8.field_826 !== undefined) {
                    if (var8.field_826 === var7.field_826) {
                        var2 = var1;
                    } else {
                        var2 = arg2.method_598(null, var8.field_826, field_4843);
                    }
                    mat4.method_249(var2 as number[] | Float32Array<ArrayBufferLike>, field_4838);
                }
                if (var9.field_826 !== undefined) {
                    if (var9.field_826 === var7.field_826) {
                        var3 = var1;
                    } else {
                        var3 = arg2.method_598(null, var9.field_826, field_4843);
                    }
                    mat4.method_249(var3 as number[] | Float32Array<ArrayBufferLike>, field_4839);
                }
            }
            mat4.method_243(arg1, field_4837);
            mat4.method_243(arg1, field_4838);
            mat4.method_243(arg1, field_4839);
            arg0.method_943(this.particleEmitter[var4], field_4837, field_4838, field_4839, arg4);
        }
    }

    // 822 obf: bootstrap.uj._ttk
    method_967(): boolean {
        return this.textureAtlasesInfo === undefined || this.textureAtlasesInfo.method_189();
    }

    // 822 obf: bootstrap.uj._bdd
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
        if (this.field_995) {
            throw new Error('1511 ');
        }
        if (this.field_235) {
            throw new Error('1512 ');
        }
        const var1 = {
            geometryBatches: new Array<unknown>(this.geometryBatches!.length),
            billboardBatches: new Array<unknown>(this.billboardBatches!.length),
            particleEmitter: method_4373(this.particleEmitter),
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(false),
            modelBounds: this.field_709!.serialize()
        };
        for (let var2 = 0; var2 < this.field_996; var2++) {
            var1.geometryBatches[var2] = this.geometryBatches![var2].serialize(arg0, arg1);
        }
        for (let var3 = 0; var3 < this.field_1000; var3++) {
            var1.billboardBatches[var3] = this.billboardBatches![var3].serialize(arg0, arg1);
        }
        return var1;
    }

    // 822 obf: bootstrap.uj._gay
    method_117(arg0: {
        // 822 obf: bootstrap._giw
        method_119: (arg0: number) => void;

        // 822 obf: bootstrap._giy
        method_118: (arg0: number) => void;

        // 822 obf: bootstrap._izy
        method_120: (arg0: number) => void;

        // 822 obf: bootstrap._jaj
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

        // 822 obf: bootstrap._jad
        method_621: (arg0: number) => void;
    }): void {
        if (this.field_995) {
            throw new Error('1513 ');
        }
        if (this.field_235) {
            throw new Error('1514 ');
        }
        arg0.method_119(this.geometryBatches!.length);
        for (let var1 = 0; var1 < this.field_996; var1++) {
            this.geometryBatches![var1].method_117(arg0);
        }
        arg0.method_119(this.billboardBatches!.length);
        for (let var2 = 0; var2 < this.field_1000; var2++) {
            this.billboardBatches![var2].method_117(arg0);
        }
        if (this.particleEmitter !== undefined) {
            arg0.method_118(this.particleEmitter.length);
            for (let var3 = 0; var3 < this.particleEmitter.length; var3++) {
                this.particleEmitter[var3].method_117(arg0);
            }
        } else {
            arg0.method_118(0);
        }
        if (this.textureAtlasesInfo !== undefined) {
            arg0.method_119(1);
            this.textureAtlasesInfo.method_117(arg0, false, false);
        } else {
            arg0.method_119(0);
        }
        this.field_709!.method_117(arg0);
    }

    // 822 obf: bootstrap.uj._jk
    method_150(): void {
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_150();
        }
        for (let var1 = 0; var1 < this.field_996; var1++) {
            (
                this.geometryBatches![var1].method_150 as ((arg0: {
                    method_414: () => unknown;
                    method_946: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_327: () => void;
                    method_328: () => void;
                    method_947: () => void;
                    method_329: () => void;
                }) => void) &
                    typeof GeometryBatch.prototype.method_150
            )(this.field_236);
        }
        for (let var2 = 0; var2 < this.field_1000; var2++) {
            (
                this.billboardBatches![var2].method_150 as ((arg0: {
                    method_414: () => unknown;
                    method_946: () => unknown;
                    setBlendState: (arg0: boolean) => void;
                    method_327: () => void;
                    method_328: () => void;
                    method_947: () => void;
                    method_329: () => void;
                }) => void) &
                    typeof BillboardBatch.prototype.method_150
            )(this.field_236);
        }
        this.particleEmitter = undefined;
        this.field_235 = true;
    }

    // 822 obf: bootstrap.uj._bny
    method_127(): number {
        if (this.field_995) {
            let var1 = 0;
            for (let var2 = 0; var2 < this.field_996; var2++) {
                var1 += this.geometryBatches![var2].method_611();
            }
            for (let var3 = 0; var3 < this.field_1000; var3++) {
                var1 += this.billboardBatches![var3].method_611();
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

// 822 obf: bootstrap.uj.q
method_4370 = function initializeModelRT7(this: ModelRT7): void {
    const var1 = new Array<GeometryBatch>(this.field_996);
    this.field_997 = this.method_952(this.geometryBatches, var1, this.field_996);
    this.geometryBatches = var1;
    for (let var2 = 0; var2 < this.field_996; var2++) {
        if (this.geometryBatches[var2].method_610()) {
            this.method_610 = true;
            break;
        }
    }
    if (!this.method_610) {
        for (let var3 = 0; var3 < this.field_1000; var3++) {
            if (this.billboardBatches![var3].method_610()) {
                this.method_610 = true;
                break;
            }
        }
    }
    (BrowserRuntime.method_16 as (arg0: ModelRT7, arg1: typeof RenderResource, arg2: number) => void)(
        this,
        RenderResource,
        RenderResourceTracker.field_157
    );
};

// 822 obf: bootstrap.uj.d
method_4371 = function initializeModelRT7(
    this: ModelRT7,
    arg0: {
        // 822 obf: bootstrap._gap
        method_585: () => number;

        // 822 obf: bootstrap._jnv
        method_926: (arg0: number) => number;

        // 822 obf: bootstrap._jnw
        method_927: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnz
        method_928: (arg0: number) => unknown;

        // 822 obf: bootstrap._joc
        method_929: (arg0: number) => unknown;

        // 822 obf: bootstrap._joe
        method_930: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnx
        method_931: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jme
        method_729: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._jny
        method_932: (arg0: number) => unknown;

        // 822 obf: bootstrap._jnh
        method_913: () => number;

        // 822 obf: bootstrap._jni
        method_933: (arg0: number) => number;

        // 822 obf: bootstrap._jnl
        method_934: (arg0: number) => number;

        // 822 obf: bootstrap._jno
        method_935: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jnp
        method_936: (arg0: number, arg1: number) => unknown;

        // 822 obf: bootstrap._jli
        method_742: () => number;

        // 822 obf: bootstrap._jkt
        method_903: () => number;

        // 822 obf: bootstrap._jmj
        method_727: (arg0: number) => number;

        // 822 obf: bootstrap._jle
        method_909: (arg0: number, arg1: unknown[]) => unknown;

        // 822 obf: bootstrap._bco
        method_593: (arg0: number) => unknown;

        // 822 obf: bootstrap._jmg
        method_908: (arg0: number) => unknown;

        // 822 obf: bootstrap._jov
        method_911: (arg0: {
            method_801: () => boolean;
            method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
        }) => unknown;
    },
    arg1?: unknown
) {
    let var1: unknown;

    this.field_987 = arg0;

    if (!MaterialManager.method_194() || !BillboardManager.method_801()) {
        this.field_985 = false;
        return;
    }
    const var2: Record<number, boolean> = {};
    this.field_1000 = 0;
    this.billboardBatches = new Array<BillboardBatch>(0);
    const var3 = arg0.method_585();
    for (let var4 = 0; var4 < var3; var4++) {
        const var5 = BillboardManager.method_586(arg0.method_926(var4));
        const var6 = MaterialManager.method_195(var5!.method_587());
        if (var5!.method_691()) {
            var2[arg0.method_927(var4) as number] = true;
        }
        const var7 = arg0.method_928(var4);
        var1 = arg0.method_929(var4);
        const var8 = arg0.method_930(var4);
        const var9 = (class_36 as ((arg0: unknown) => class_36) & typeof class_36)({
            field_980: var5,
            vertexA: arg0.method_931(var4, 0),
            vertexB: arg0.method_931(var4, 1),
            vertexC: arg0.method_931(var4, 2),
            field_802: arg0.method_729(arg0.method_927(var4)),
            field_826: var7,
            field_982: var1,
            field_983: var8,
            field_981: arg0.method_932(var4)
        });
        let var10: boolean = false;
        for (let var11 = 0; var11 < this.field_1000; var11++) {
            var10 = (
                this.billboardBatches[var11].method_614 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_614
            )(var9, var6, var7, var1, var8);
            if (var10) {
                break;
            }
        }
        if (!var10) {
            this.billboardBatches[this.field_1000] = new BillboardBatch(var6, undefined, undefined, undefined);
            (
                this.billboardBatches[this.field_1000].method_614 as ((
                    arg0: typeof var9,
                    arg1: typeof var6,
                    arg2: typeof var7,
                    arg3: typeof var1,
                    arg4: typeof var8
                ) => boolean) &
                    typeof BillboardBatch.prototype.method_614
            )(var9, var6, var7, var1, var8);
            this.field_1000++;
        }
    }
    const var12 = arg0.method_913();
    if (var12 > 0) {
        this.particleEmitter = new Array<ModelParticleSource>(var12);
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = arg0.method_933(var13);
            const var15 = ParticleManager.method_343(var14);
            if (var15.method_691()) {
                var2[arg0.method_934(var13)] = true;
            }
            const var16 = {
                field_827: arg0.method_935(var13, 0),
                field_826: arg0.method_936(var13, 0)
            };
            const var17 = {
                field_827: arg0.method_935(var13, 1),
                field_826: arg0.method_936(var13, 1)
            };
            const var18 = {
                field_827: arg0.method_935(var13, 2),
                field_826: arg0.method_936(var13, 2)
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
    const var21 = arg0.method_742();
    const var22 = arg0.method_903();
    for (let var23 = 0; var23 < var21; var23++) {
        if (var2[var23] === true) {
            continue;
        }
        let var24: unknown = undefined;
        const var25 = arg0.method_727(var23);
        if (var25 !== undefined) {
            var24 = MaterialManager.method_195(var25);
        }
        const var26 = arg0.method_909(var23, field_4844);
        var1 = arg0.method_593(var23);
        let var27: number | undefined = undefined;
        if (arg0.method_908(var23)) {
            var27 = AlphaMode.field_59;
        }
        let var28: boolean = false;
        for (let var29 = 0; var29 < var19; var29++) {
            var28 = (
                var20[var29].method_746 as (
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
            if (!(var20[var19].method_746 as (arg0: number, arg1: typeof var24, arg2: number[] | undefined, arg3: typeof var1, arg4: typeof var27) => boolean)(var23, var24, var26 as number[] | undefined, var1, var27)) {
                throw new Error('1505 ');
            }
            var19++;
        }
    }
    if (arg1 !== undefined) {
        this.textureAtlasesInfo = arg1 as TextureAtlasesInfo | undefined;
    } else {
        const var30 = (
            arg0.method_911 as ((arg0_2: typeof BillboardManager) => ReturnType<typeof arg0.method_911>) & typeof arg0.method_911
        )(BillboardManager);
        this.textureAtlasesInfo = TextureAtlasManager.method_203(var30 as number[]) as TextureAtlasesInfo | undefined;
    }
    this.field_996 = var19;
    this.geometryBatches = new Array<GeometryBatch>(this.field_996);
    this.field_997 = (
        this.method_952 as ((arg0_2: typeof var20, arg1: GeometryBatch[], arg2: number, arg3: typeof arg0) => number) &
            typeof this.method_952
    )(var20, this.geometryBatches, this.field_996, arg0);
    let var31: unknown[] | undefined = new Array<unknown>(var21);
    let var32 = new Array<{ field_821: number[]; field_822: number }>(var22);
    for (let var33 = 0; var33 < this.field_996; var33++) {
        (
            this.geometryBatches[var33].method_748 as ((
                arg0_2: typeof arg0,
                arg1: typeof var31,
                arg2: typeof var32,
                arg3: TextureAtlasesInfo | undefined
            ) => void) &
                typeof GeometryBatch.prototype.method_748
        )(arg0, var31, var32, this.textureAtlasesInfo);
    }
    for (let var34 = 0; var34 < var22; var34++) {
        const var35 = var32[var34];
        if (var35 !== undefined) {
            var35.field_821[0] /= var35.field_822;
            var35.field_821[1] /= var35.field_822;
            var35.field_821[2] /= var35.field_822;
            vec3.normalize(var35.field_821);
        }
    }
    const var36 = new Float32Array([9999999999, 9999999999, 9999999999]);
    const var37 = new Float32Array([-9999999999, -9999999999, -9999999999]);
    for (let var38 = 0; var38 < this.field_996; var38++) {
        (
            this.geometryBatches[var38].method_615 as ((
                arg0_2: typeof arg0,
                arg1: typeof var32,
                arg2: typeof var31,
                arg3: typeof var36,
                arg4: typeof var37
            ) => void) &
                typeof GeometryBatch.prototype.method_615
        )(arg0, var32, var31, var36, var37);
    }
    for (let var39 = 0; var39 < this.field_1000; var39++) {
        (
            this.billboardBatches[var39].method_615 as ((arg0: TextureAtlasesInfo, arg1: typeof var36, arg2: typeof var37) => void) &
                typeof BillboardBatch.prototype.method_615
        )(this.textureAtlasesInfo!, var36, var37);
    }
    this.field_709 = AABB(var36, var37) as {
        method_625: (arg0: unknown) => void;
        method_624: (arg0: unknown) => void;
        transform: (arg0: unknown) => void;
        translate: (arg0: unknown) => void;
        method_620: () => Float32Array;
        getHeight: () => number;
        method_626: () => unknown;
        serialize: () => unknown;
        method_117: (arg0: {
            // 822 obf: bootstrap._giw
            method_119: (arg0: number) => void;

            // 822 obf: bootstrap._giy
            method_118: (arg0: number) => void;

            // 822 obf: bootstrap._izy
            method_120: (arg0: number) => void;

            // 822 obf: bootstrap._jaj
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 822 obf: bootstrap._jad
            method_621: (arg0: number) => void;
        }) => void;
    } | null;
    if (this.particleEmitter !== undefined) {
        for (let var40 = 0; var40 < this.particleEmitter.length; var40++) {
            const var41 = this.particleEmitter[var40];
            this.field_709!.method_624(var41.method_756().field_827);
            this.field_709!.method_624(var41.method_757().field_827);
            this.field_709!.method_624(var41.method_758().field_827);
        }
    }
    this.aabbUpdated = true;
    if (this.field_236 !== undefined) {
        this.method_169(true);
    }
    var31 = undefined;
    (var32 as { field_821: number[]; field_822: number }[] | undefined) = undefined;
    this.field_986 = true;
};

// 822 obf: bootstrap.uj.m
method_4372 = (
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
    if (arg0 === HillChange.field_829) {
        return arg7 + arg2(arg6, arg8);
    } else if (arg0 === HillChange.field_830) {
        const var1 = (arg7 * 65535) / arg4;
        if (var1 < arg1) {
            return arg7 + (arg2(arg6, arg8) * (arg1 - var1)) / arg1;
        } else {
            return arg7;
        }
    } else if (arg0 === HillChange.field_832) {
        const var2 = arg3(arg6, arg8);
        if (var2 === undefined) {
            return arg7;
        } else {
            return arg7 + var2 - arg5;
        }
    } else if (arg0 === HillChange.field_833) {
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

// 822 obf: bootstrap.uj.o
method_4373 = (arg0?: { serialize: () => unknown }[]) => {
    if (arg0 === undefined) {
        return undefined;
    }
    const var1 = new Array<unknown>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = arg0[var2].serialize();
    }
    return var1;
};

// 822 obf: bootstrap.uj.h
method_4374 = (arg0: ModelParticleSource[]) => {
    const var1 = new Array<ModelParticleSource>(arg0.length);
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1[var2] = new ModelParticleSource(arg0[var2].serialize());
    }
    return var1;
};

// 822 obf: bootstrap.uj
export const ModelRT7 = ModelRT7Impl as {
    new (
        arg0?: Model,
        arg1?:
            | {
                  // 822 obf: bootstrap._gap
                  method_585: () => number;

                  // 822 obf: bootstrap._jnv
                  method_926: (arg0: number) => number;

                  // 822 obf: bootstrap._jnw
                  method_927: (arg0: number) => unknown;

                  // 822 obf: bootstrap._jnz
                  method_928: (arg0: number) => unknown;

                  // 822 obf: bootstrap._joc
                  method_929: (arg0: number) => unknown;

                  // 822 obf: bootstrap._joe
                  method_930: (arg0: number) => unknown;

                  // 822 obf: bootstrap._jnx
                  method_931: (arg0: number, arg1: number) => unknown;

                  // 822 obf: bootstrap._jme
                  method_729: (arg0: unknown) => unknown;

                  // 822 obf: bootstrap._jny
                  method_932: (arg0: number) => unknown;

                  // 822 obf: bootstrap._jnh
                  method_913: () => number;

                  // 822 obf: bootstrap._jni
                  method_933: (arg0: number) => number;

                  // 822 obf: bootstrap._jnl
                  method_934: (arg0: number) => number;

                  // 822 obf: bootstrap._jno
                  method_935: (arg0: number, arg1: number) => unknown;

                  // 822 obf: bootstrap._jnp
                  method_936: (arg0: number, arg1: number) => unknown;

                  // 822 obf: bootstrap._jli
                  method_742: () => number;

                  // 822 obf: bootstrap._jkt
                  method_903: () => number;

                  // 822 obf: bootstrap._jmj
                  method_727: (arg0: number) => number;

                  // 822 obf: bootstrap._jle
                  method_909: (arg0: number, arg1: unknown[]) => unknown;

                  // 822 obf: bootstrap._bco
                  method_593: (arg0: number) => unknown;

                  // 822 obf: bootstrap._jmg
                  method_908: (arg0: number) => unknown;

                  // 822 obf: bootstrap._jov
                  method_911: (arg0: {
                      method_801: () => boolean;
                      method_586: (arg0: number) => { method_587: () => unknown; method_691: () => unknown };
                  }) => unknown;
              }
            | ModelRaw_,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: {
            // 822 obf: bootstrap._tsj
            method_937: () => unknown;

            // 822 obf: bootstrap._tsi
            method_938: () => { serialize: () => unknown };

            // 822 obf: bootstrap._fwx
            method_939: () => unknown;

            // 822 obf: bootstrap._tso
            method_940: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: bootstrap._tsq
            method_941: () => { serialize: (arg0: boolean, arg1: number | undefined) => unknown }[];

            // 822 obf: bootstrap._tsl
            method_942: () => ModelParticleSource[] | undefined;
        },
        arg5?: ModelRT7[],
        arg6?: {
            // 822 obf: bootstrap._bnr
            textureAtlasesInfo: unknown;
            // 822 obf: bootstrap._ttl
            modelBounds: unknown;
            // 822 obf: bootstrap._trx
            geometryBatches: unknown[];
            // 822 obf: bootstrap._tsc
            billboardBatches: unknown[];
            // 822 obf: bootstrap._jkb
            particleEmitter: unknown;
        },
        arg7?: unknown,
        arg8?: Packet,
        arg9?: boolean
    ): ModelRT7;
    readonly prototype: ModelRT7;
};
