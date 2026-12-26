import { Packet } from '../../../bytepacking/Packet';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 780 obf: bootstrap.bon
export type Model = ModelImpl;
// 780 obf: bootstrap.bon.s
let method_4438: (this: Model) => void;
// 780 obf: bootstrap.bon.J
let method_4439: (this: Model, arg0: Packet | undefined) => void;
// 780 obf: bootstrap.bon.j
let method_4440: (
    this: Model,
    arg0:
        | {
              method_859: () => number;
              method_860: () => number;
              method_1874: () => number;
              method_886: () => number;
              method_1875: () => number;
              method_885: () => number;
              method_1876: () => boolean;
              method_883: () => boolean;
              method_1877: () => number;
              method_1878: () => boolean;
              method_1879: () => number | boolean;
              method_875: () => number | boolean;
              method_1880: () => number | boolean;
              method_1045: (arg0: number) => unknown;
              method_1046: (arg0: number) => number;
              method_1049: (arg0: number) => number | undefined;
              method_1051: (arg0: number) => unknown;
              method_1881: (arg0: number) => number;
              method_981: (arg0: number) => number;
              method_1882: (arg0: number) => number;
              method_876: (arg0: number) => number | undefined;
              method_884: (arg0: number) => number | undefined;
              method_872: (arg0: number, arg1: number) => number;
              method_1883: (arg0: number) => number;
              method_1884: (arg0: number, arg1: number) => number;
              method_1052: (arg0: number) => unknown;
              method_1885: (arg0: number) => number;
              method_1886: (arg0: number) => number;
              method_1887: (arg0: number) => unknown;
              method_882: (arg0: number) => number | undefined;
              method_1888: (arg0: number) => number;
              method_1889: (arg0: number) => number;
              method_1890: (arg0: number) => number;
              method_1891: (arg0: number) => number;
              method_1892: (arg0: number) => number;
              method_1893: (arg0: number) => number;
              method_1894: (arg0: number) => number;
              method_1895: (arg0: number) => number;
              method_1896: (arg0: number) => number;
              method_1897: (arg0: number) => number;
              method_1898: (arg0: number) => number;
              method_1899: (arg0: number) => number;
              method_865: (arg0: number) => number;
              method_866: (arg0: number) => number;
              method_867: (arg0: number) => number;
              method_870: (arg0: number) => number;
          }[]
        | undefined
) => void;
// 780 obf: bootstrap.bon.i
let method_4441: (this: Model) => void;
// 780 obf: bootstrap.bon.C
let method_4442: (this: Model) => void;

// 780 obf: bootstrap.bon.m
let field_5370 = 0;
// 780 obf: bootstrap.bon.y
const field_5371 = -1;
// 780 obf: bootstrap.bon.E
const field_5372 = -1;
// 780 obf: bootstrap.bon.r
const field_5373 = 65535;
// 780 obf: bootstrap.bon.B
const field_5374 = 65535;
// 780 obf: bootstrap.bon.F
const field_5375 = 65535;
// 780 obf: bootstrap.bon.h
const field_5376 = 65535;
// 780 obf: bootstrap.bon.f
const field_5377 = new Float32Array(3);
// 780 obf: bootstrap.bon.e
const field_5378 = new Float32Array(3);
// 780 obf: bootstrap.bon.c
const field_5379 = new Float32Array(3);
// 780 obf: bootstrap.bon.v
const field_5380 = new Float32Array(3);
// 780 obf: bootstrap.bon.u
const field_5381 = new Float32Array(3);
// 780 obf: bootstrap.bon.t
const field_5382 = new Float32Array(3);
// 780 obf: bootstrap.bon.q
const field_5383 = new Float32Array(3);
// 780 obf: bootstrap.bon.a
const field_5384 = new Float32Array(3);
// 780 obf: bootstrap.bon.d
const field_5385 = new Float32Array(3);
// 780 obf: bootstrap.bon.g
const field_5386 = new Float32Array(3);
// 780 obf: bootstrap.bon.A
const field_5387 = mat3_.create();
// 780 obf: bootstrap.bon.x
const field_5388 = mat3_.create();
// 780 obf: bootstrap.bon.b
const field_5389 = mat3_.create();
// 780 obf: bootstrap.bon.o
const field_5390 = 1;
// 780 obf: bootstrap.bon.G
const field_5391 = 3;
// 780 obf: bootstrap.bon.D
const field_5392 = 26;
// 780 obf: bootstrap.bon
class ModelImpl {
    // 780 obf: bootstrap.bon._jao
    field_2578: number;
    // 780 obf: bootstrap.bon._jaq
    readonly field_2579: number;
    // 780 obf: bootstrap.bon._jat
    field_2580: number | undefined;
    // 780 obf: bootstrap.bon._jav
    modelVersion: number;
    // 780 obf: bootstrap.bon._jaw
    vertexCount: number;
    // 780 obf: bootstrap.bon._jay
    vertexNormalCount: number;
    // 780 obf: bootstrap.bon._jaz
    vertexX: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: bootstrap.bon._jbb
    vertexY: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: bootstrap.bon._jbc
    vertexZ: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: bootstrap.bon._jbd
    vertexLabels: Int32Array | undefined;
    // 780 obf: bootstrap.bon._jbe
    labelVertices: Int32Array<ArrayBuffer>[] | undefined;
    // 780 obf: bootstrap.bon._jbg
    vertexSource: Int16Array | undefined;
    // 780 obf: bootstrap.bon._bnv
    faceCount: number;
    // 780 obf: bootstrap.bon._jbi
    faceVertex1: Int16Array | undefined;
    // 780 obf: bootstrap.bon._jbk
    faceVertex2: Int16Array | number | undefined;
    // 780 obf: bootstrap.bon._jbl
    faceVertex3: Int16Array | number | undefined;
    // 780 obf: bootstrap.bon._jbn
    faceTypes: Int8Array | undefined;
    // 780 obf: bootstrap.bon._jbp
    facePriority: Int8Array | undefined;
    // 780 obf: bootstrap.bon._jbr
    modelPriority: number | undefined;
    // 780 obf: bootstrap.bon._jbt
    faceMapping: Uint16Array | undefined;
    // 780 obf: bootstrap.bon._jbu
    faceColour: Uint16Array | undefined;
    // 780 obf: bootstrap.bon._jbw
    faceTrans: Int8Array | undefined;
    // 780 obf: bootstrap.bon._iqw
    faceAmbient: number;
    // 780 obf: bootstrap.bon._jby
    faceMaterials: Uint16Array | undefined;
    // 780 obf: bootstrap.bon._jbz
    faceLabels: Int32Array | undefined;
    // 780 obf: bootstrap.bon._jcb
    faceSourceModel: Int16Array | undefined;
    // 780 obf: bootstrap.bon._jcd
    faceUVs: Float32Array | undefined;
    // 780 obf: bootstrap.bon._jce
    field_2570: Uint8Array | undefined;
    // 780 obf: bootstrap.bon._jcf
    field_2571: Uint8Array | undefined;
    // 780 obf: bootstrap.bon._jch
    textureFaceCount: number;
    // 780 obf: bootstrap.bon._jci
    textureFaceType: Int8Array | undefined;
    // 780 obf: bootstrap.bon._jck
    textureFaceVertex1: Int16Array | undefined;
    // 780 obf: bootstrap.bon._jcl
    textureFaceVertex2: Int16Array | undefined;
    // 780 obf: bootstrap.bon._jcn
    textureFaceVertex3: Int16Array | undefined;
    // 780 obf: bootstrap.bon._jcp
    textureFaceScaleX: Int32Array | undefined;
    // 780 obf: bootstrap.bon._jcr
    textureFaceScaleY: Int32Array | undefined;
    // 780 obf: bootstrap.bon._jct
    textureFaceScaleZ: Int32Array | undefined;
    // 780 obf: bootstrap.bon._jcu
    textureFaceSpeed: Int8Array | undefined;
    // 780 obf: bootstrap.bon._jcy
    textureFaceTranslationU: Int8Array | undefined;
    // 780 obf: bootstrap.bon._jda
    textureFaceTranslationV: Int8Array | undefined;
    // 780 obf: bootstrap.bon._jdc
    textureFaceRotation: Int8Array | undefined;
    // 780 obf: bootstrap.bon._jde
    textureFaceDirection: Int8Array | undefined;
    // 780 obf: bootstrap.bon._jdg
    field_2581: Float32Array[] | undefined;
    // 780 obf: bootstrap.bon._jdi
    field_2582: Float32Array[] | undefined;
    // 780 obf: bootstrap.bon._jdk
    particleEmitter:
        | {
              field_1352: unknown;
              field_2573: number;
              field_2572: number;
              vertexA: number;
              vertexB: number | Int16Array | undefined;
              vertexC: number | Int16Array | undefined;
          }[]
        | undefined;
    // 780 obf: bootstrap.bon._jdl
    particleEffector: { field_2574: unknown; field_2575: number }[] | undefined;
    // 780 obf: bootstrap.bon._jdn
    billboard: { field_1043: unknown; field_2576: number; field_1045: unknown; field_2577: number | undefined }[] | undefined;

    // 780 obf: bootstrap.bon.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            method_859: () => number;
            method_860: () => number;
            method_1874: () => number;
            method_886: () => number;
            method_1875: () => number;
            method_885: () => number;
            method_1876: () => boolean;
            method_883: () => boolean;
            method_1877: () => number;
            method_1878: () => boolean;
            method_1879: () => number | boolean;
            method_875: () => number | boolean;
            method_1880: () => number | boolean;
            method_1045: (arg0: number) => unknown;
            method_1046: (arg0: number) => number;
            method_1049: (arg0: number) => number | undefined;
            method_1051: (arg0: number) => unknown;
            method_1881: (arg0: number) => number;
            method_981: (arg0: number) => number;
            method_1882: (arg0: number) => number;
            method_876: (arg0: number) => number | undefined;
            method_884: (arg0: number) => number | undefined;
            method_872: (arg0: number, arg1: number) => number;
            method_1883: (arg0: number) => number;
            method_1884: (arg0: number, arg1: number) => number;
            method_1052: (arg0: number) => unknown;
            method_1885: (arg0: number) => number;
            method_1886: (arg0: number) => number;
            method_1887: (arg0: number) => unknown;
            method_882: (arg0: number) => number | undefined;
            method_1888: (arg0: number) => number;
            method_1889: (arg0: number) => number;
            method_1890: (arg0: number) => number;
            method_1891: (arg0: number) => number;
            method_1892: (arg0: number) => number;
            method_1893: (arg0: number) => number;
            method_1894: (arg0: number) => number;
            method_1895: (arg0: number) => number;
            method_1896: (arg0: number) => number;
            method_1897: (arg0: number) => number;
            method_1898: (arg0: number) => number;
            method_1899: (arg0: number) => number;
            method_865: (arg0: number) => number;
            method_866: (arg0: number) => number;
            method_867: (arg0: number) => number;
            method_870: (arg0: number) => number;
        }[],
        arg2?: {
            // 780 obf: bootstrap._jav
            modelVersion: number;
            // 780 obf: bootstrap._jaw
            vertexCount: number;
            // 780 obf: bootstrap._jay
            vertexNormalCount: number;
            // 780 obf: bootstrap._jaz
            vertexX: Int32Array<ArrayBuffer>;
            // 780 obf: bootstrap._jbb
            vertexY: Int32Array<ArrayBuffer>;
            // 780 obf: bootstrap._jbc
            vertexZ: Int32Array<ArrayBuffer>;
            // 780 obf: bootstrap._jbd
            vertexLabels: Int32Array | undefined;
            // 780 obf: bootstrap._jbe
            labelVertices: Int32Array<ArrayBuffer>[];
            // 780 obf: bootstrap._jbg
            vertexSource: Int16Array | undefined;
            // 780 obf: bootstrap._bnv
            faceCount: number;
            // 780 obf: bootstrap._jbi
            faceVertex1: Int16Array | undefined;
            // 780 obf: bootstrap._jbk
            faceVertex2: Int16Array | undefined;
            // 780 obf: bootstrap._jbl
            faceVertex3: Int16Array | undefined;
            // 780 obf: bootstrap._jbn
            faceTypes: Int8Array | undefined;
            // 780 obf: bootstrap._jbp
            facePriority: Int8Array | undefined;
            // 780 obf: bootstrap._jbr
            modelPriority: number | undefined;
            // 780 obf: bootstrap._jbt
            faceMapping: Uint16Array | undefined;
            // 780 obf: bootstrap._jbu
            faceColour: Uint16Array | undefined;
            // 780 obf: bootstrap._jbw
            faceTrans: Int8Array | undefined;
            // 780 obf: bootstrap._iqw
            faceAmbient: number;
            // 780 obf: bootstrap._jby
            faceMaterials: Uint16Array | undefined;
            // 780 obf: bootstrap._jbz
            faceLabels: Int32Array | undefined;
            // 780 obf: bootstrap._jcb
            faceSourceModel: Int16Array | undefined;
            // 780 obf: bootstrap._jcd
            faceUVs: Float32Array | undefined;
            // 780 obf: bootstrap._jce
            field_2570: Uint8Array | undefined;
            // 780 obf: bootstrap._jcf
            field_2571: Uint8Array | undefined;
            // 780 obf: bootstrap._jch
            textureFaceCount: number;
            // 780 obf: bootstrap._jci
            textureFaceType: Int8Array | undefined;
            // 780 obf: bootstrap._jck
            textureFaceVertex1: Int16Array | undefined;
            // 780 obf: bootstrap._jcl
            textureFaceVertex2: Int16Array | undefined;
            // 780 obf: bootstrap._jcn
            textureFaceVertex3: Int16Array | undefined;
            // 780 obf: bootstrap._jcp
            textureFaceScaleX: Int32Array | undefined;
            // 780 obf: bootstrap._jcr
            textureFaceScaleY: Int32Array | undefined;
            // 780 obf: bootstrap._jct
            textureFaceScaleZ: Int32Array | undefined;
            // 780 obf: bootstrap._jcu
            textureFaceSpeed: Int8Array | undefined;
            // 780 obf: bootstrap._jcy
            textureFaceTranslationU: Int8Array | undefined;
            // 780 obf: bootstrap._jda
            textureFaceTranslationV: Int8Array | undefined;
            // 780 obf: bootstrap._jdc
            textureFaceRotation: Int8Array | undefined;
            // 780 obf: bootstrap._jde
            textureFaceDirection: Int8Array | undefined;
            // 780 obf: bootstrap._jdk
            particleEmitter: {
                field_1352: unknown;
                field_2572: number;
                vertexA: number;
                vertexB: number | Int16Array | undefined;
                vertexC: number | Int16Array | undefined;
                field_2573: number;
            }[];
            // 780 obf: bootstrap._jdl
            particleEffector: { field_2574: unknown; field_2575: number }[];
            // 780 obf: bootstrap._jdn
            billboard: { field_1043: unknown; field_2576: number; field_2577: number | undefined; field_1045: unknown }[];
        },
        arg3?: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._iuu
            method_318: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 780 obf: bootstrap._itu
            g4: () => number;

            // 780 obf: bootstrap._itq
            method_302: () => number;
        }
    ) {
        this.field_2578 = -1;
        this.field_2579 = HillChange.field_1029;
        this.field_2580 = undefined;
        this.modelVersion = 12;
        this.vertexCount = 0;
        this.vertexNormalCount = 0;
        this.vertexX = undefined;
        this.vertexY = undefined;
        this.vertexZ = undefined;
        this.vertexLabels = undefined;
        this.labelVertices = undefined;
        this.vertexSource = undefined;
        this.faceCount = 0;
        this.faceVertex1 = undefined;
        this.faceVertex2 = undefined;
        this.faceVertex3 = undefined;
        this.faceTypes = undefined;
        this.facePriority = undefined;
        this.modelPriority = 0;
        this.faceMapping = undefined;
        this.faceColour = undefined;
        this.faceTrans = undefined;
        this.faceAmbient = 127;
        this.faceMaterials = undefined;
        this.faceLabels = undefined;
        this.faceSourceModel = undefined;
        this.faceUVs = undefined;
        this.field_2570 = undefined;
        this.field_2571 = undefined;
        this.textureFaceCount = 0;
        this.textureFaceType = undefined;
        this.textureFaceVertex1 = undefined;
        this.textureFaceVertex2 = undefined;
        this.textureFaceVertex3 = undefined;
        this.textureFaceScaleX = undefined;
        this.textureFaceScaleY = undefined;
        this.textureFaceScaleZ = undefined;
        this.textureFaceSpeed = undefined;
        this.textureFaceTranslationU = undefined;
        this.textureFaceTranslationV = undefined;
        this.textureFaceRotation = undefined;
        this.textureFaceDirection = undefined;
        this.field_2581 = undefined;
        this.field_2582 = undefined;
        this.particleEmitter = undefined;
        this.particleEffector = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_4439.call(this, arg0);
            method_4441.call(this);
            method_4442.call(this);
        } else if (arg2 !== undefined) {
            this.modelVersion = arg2.modelVersion;
            this.vertexCount = arg2.vertexCount;
            this.vertexNormalCount = arg2.vertexNormalCount;
            this.vertexX = arg2.vertexX;
            this.vertexY = arg2.vertexY;
            this.vertexZ = arg2.vertexZ;
            this.vertexLabels = arg2.vertexLabels;
            this.labelVertices = arg2.labelVertices;
            this.vertexSource = arg2.vertexSource;
            this.faceCount = arg2.faceCount;
            this.faceVertex1 = arg2.faceVertex1;
            this.faceVertex2 = arg2.faceVertex2;
            this.faceVertex3 = arg2.faceVertex3;
            this.faceTypes = arg2.faceTypes;
            this.facePriority = arg2.facePriority;
            this.modelPriority = arg2.modelPriority;
            this.faceMapping = arg2.faceMapping;
            this.faceColour = arg2.faceColour;
            this.faceTrans = arg2.faceTrans;
            this.faceAmbient = arg2.faceAmbient;
            this.faceMaterials = arg2.faceMaterials;
            this.faceLabels = arg2.faceLabels;
            this.faceSourceModel = arg2.faceSourceModel;
            this.faceUVs = arg2.faceUVs;
            this.field_2570 = arg2.field_2570;
            this.field_2571 = arg2.field_2571;
            this.textureFaceCount = arg2.textureFaceCount;
            this.textureFaceType = arg2.textureFaceType;
            this.textureFaceVertex1 = arg2.textureFaceVertex1;
            this.textureFaceVertex2 = arg2.textureFaceVertex2;
            this.textureFaceVertex3 = arg2.textureFaceVertex3;
            this.textureFaceScaleX = arg2.textureFaceScaleX;
            this.textureFaceScaleY = arg2.textureFaceScaleY;
            this.textureFaceScaleZ = arg2.textureFaceScaleZ;
            this.textureFaceSpeed = arg2.textureFaceSpeed;
            this.textureFaceTranslationU = arg2.textureFaceTranslationU;
            this.textureFaceTranslationV = arg2.textureFaceTranslationV;
            this.textureFaceRotation = arg2.textureFaceRotation;
            this.textureFaceDirection = arg2.textureFaceDirection;
            this.particleEmitter = arg2.particleEmitter;
            this.particleEffector = arg2.particleEffector;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_2579 = arg3.g1();
            this.modelVersion = arg3.g1();
            this.vertexCount = arg3.method_69();
            this.vertexNormalCount = arg3.method_69();
            this.vertexX = new Int32Array(this.vertexCount);
            arg3.method_318(this.vertexX.buffer, 0, this.vertexX.buffer.byteLength);
            this.vertexY = new Int32Array(this.vertexCount);
            arg3.method_318(this.vertexY.buffer, 0, this.vertexY.buffer.byteLength);
            this.vertexZ = new Int32Array(this.vertexCount);
            arg3.method_318(this.vertexZ.buffer, 0, this.vertexZ.buffer.byteLength);
            this.vertexLabels = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int32Array) => Int32Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int32Array);
            const var1 = arg3.method_69();
            if (var1 > 0) {
                this.labelVertices = new Array<Int32Array<ArrayBuffer>>(var1 as number | undefined as number);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.method_69();
                    const var4 = arg3.g4();
                    this.labelVertices[var3] = new Int32Array(var4 / 4);
                    arg3.method_318(this.labelVertices[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int16Array) => Int16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int16Array);
            this.faceCount = arg3.method_69();
            this.faceVertex1 = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int16Array) => Int16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int16Array);
            this.faceVertex2 = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int16Array) => number | Int16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int16Array);
            this.faceVertex3 = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int16Array) => number | Int16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int16Array);
            this.faceTypes = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            this.facePriority = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            this.modelPriority = arg3.method_302();
            this.faceMapping = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Uint16Array) => Uint16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Uint16Array);
            this.faceColour = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Uint16Array) => Uint16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Uint16Array);
            this.faceTrans = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            this.faceAmbient = arg3.method_69();
            this.faceMaterials = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Uint16Array) => Uint16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Uint16Array);
            this.faceLabels = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int32Array) => Int32Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int32Array);
            this.faceSourceModel = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int16Array) => Int16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int16Array);
            this.faceUVs = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Float32Array) => Float32Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Float32Array);
            this.field_2570 = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Uint8Array) => Uint8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Uint8Array);
            this.field_2571 = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Uint8Array) => Uint8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Uint8Array);
            this.textureFaceCount = arg3.method_69();
            this.textureFaceType = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            this.textureFaceVertex1 = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int16Array) => Int16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int16Array);
            this.textureFaceVertex2 = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int16Array) => Int16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int16Array);
            this.textureFaceVertex3 = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int16Array) => Int16Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int16Array);
            this.textureFaceScaleX = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int32Array) => Int32Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int32Array);
            this.textureFaceScaleY = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int32Array) => Int32Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int32Array);
            this.textureFaceScaleZ = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int32Array) => Int32Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int32Array);
            this.textureFaceSpeed = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            this.textureFaceTranslationU = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            this.textureFaceTranslationV = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            this.textureFaceRotation = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            this.textureFaceDirection = (
                this.method_1903 as ((arg0: typeof arg3, arg1: typeof Int8Array) => Int8Array<ArrayBufferLike> | undefined) &
                    typeof this.method_1903
            )(arg3, Int8Array);
            const var5 = arg3.method_69();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_1352: unknown;
                    field_2573: number;
                    field_2572: number;
                    vertexA: number;
                    vertexB: number | Int16Array | undefined;
                    vertexC: number | Int16Array | undefined;
                }>(var5 as number | undefined as number);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 780 obf: bootstrap._jdo
                              field_1352: unknown;
                              // 780 obf: bootstrap._jdq
                              field_2572: unknown;
                              // 780 obf: bootstrap._bpd
                              vertexA: unknown;
                              // 780 obf: bootstrap._bpf
                              vertexB: unknown;
                              // 780 obf: bootstrap._bpg
                              vertexC: unknown;
                              // 780 obf: bootstrap._jdr
                              field_2573: unknown;
                              // 780 obf: bootstrap._jds
                              field_2574: unknown;
                              // 780 obf: bootstrap._jdu
                              field_2575: unknown;
                          }
                        | {
                              field_1352: unknown;
                              field_2573: number;
                              field_2572: number;
                              vertexA: number;
                              vertexB: number | Int16Array | undefined;
                              vertexC: number | Int16Array | undefined;
                          }
                        | { field_2574: unknown; field_2575: number } = ((this.particleEmitter[var6] as
                        | {
                              field_1352: unknown;
                              field_2573: number;
                              field_2572: number;
                              vertexA: number;
                              vertexB: number | Int16Array | undefined;
                              vertexC: number | Int16Array | undefined;
                          }
                        | {
                              // 780 obf: bootstrap._jdo
                              field_1352: unknown;
                              // 780 obf: bootstrap._jdq
                              field_2572: unknown;
                              // 780 obf: bootstrap._bpd
                              vertexA: unknown;
                              // 780 obf: bootstrap._bpf
                              vertexB: unknown;
                              // 780 obf: bootstrap._bpg
                              vertexC: unknown;
                              // 780 obf: bootstrap._jdr
                              field_2573: unknown;
                              // 780 obf: bootstrap._jds
                              field_2574: unknown;
                              // 780 obf: bootstrap._jdu
                              field_2575: unknown;
                          }) = {} as {
                        // 780 obf: bootstrap._jdo
                        field_1352: unknown;
                        // 780 obf: bootstrap._jdq
                        field_2572: unknown;
                        // 780 obf: bootstrap._bpd
                        vertexA: unknown;
                        // 780 obf: bootstrap._bpf
                        vertexB: unknown;
                        // 780 obf: bootstrap._bpg
                        vertexC: unknown;
                        // 780 obf: bootstrap._jdr
                        field_2573: unknown;
                        // 780 obf: bootstrap._jds
                        field_2574: unknown;
                        // 780 obf: bootstrap._jdu
                        field_2575: unknown;
                    }) as {
                        field_1352: unknown;
                        field_2573: number;
                        field_2572: number;
                        vertexA: number;
                        vertexB: number | Int16Array | undefined;
                        vertexC: number | Int16Array | undefined;
                    };
                    var7.field_1352 = arg3.method_69();
                    var7.field_2572 = arg3.method_69();
                    var7.vertexA = arg3.method_69();
                    var7.vertexB = arg3.method_69();
                    var7.vertexC = arg3.method_69();
                    var7.field_2573 = arg3.method_69();
                }
            }
            const var8 = arg3.method_69();
            if (var8 > 0) {
                this.particleEffector = new Array<{ field_2574: unknown; field_2575: number }>(var8 as number | undefined as number);
                for (let var9 = 0; var9 < this.particleEffector.length; var9++) {
                    const var10:
                        | {
                              // 780 obf: bootstrap._jdo
                              field_1352: unknown;
                              // 780 obf: bootstrap._jdq
                              field_2572: unknown;
                              // 780 obf: bootstrap._bpd
                              vertexA: unknown;
                              // 780 obf: bootstrap._bpf
                              vertexB: unknown;
                              // 780 obf: bootstrap._bpg
                              vertexC: unknown;
                              // 780 obf: bootstrap._jdr
                              field_2573: unknown;
                              // 780 obf: bootstrap._jds
                              field_2574: unknown;
                              // 780 obf: bootstrap._jdu
                              field_2575: unknown;
                          }
                        | {
                              field_1352: unknown;
                              field_2573: number;
                              field_2572: number;
                              vertexA: number;
                              vertexB: number | Int16Array | undefined;
                              vertexC: number | Int16Array | undefined;
                          }
                        | { field_2574: unknown; field_2575: number } = ((this.particleEffector[var9] as
                        | { field_2574: unknown; field_2575: number }
                        | {
                              // 780 obf: bootstrap._jdo
                              field_1352: unknown;
                              // 780 obf: bootstrap._jdq
                              field_2572: unknown;
                              // 780 obf: bootstrap._bpd
                              vertexA: unknown;
                              // 780 obf: bootstrap._bpf
                              vertexB: unknown;
                              // 780 obf: bootstrap._bpg
                              vertexC: unknown;
                              // 780 obf: bootstrap._jdr
                              field_2573: unknown;
                              // 780 obf: bootstrap._jds
                              field_2574: unknown;
                              // 780 obf: bootstrap._jdu
                              field_2575: unknown;
                          }) = {} as {
                        // 780 obf: bootstrap._jdo
                        field_1352: unknown;
                        // 780 obf: bootstrap._jdq
                        field_2572: unknown;
                        // 780 obf: bootstrap._bpd
                        vertexA: unknown;
                        // 780 obf: bootstrap._bpf
                        vertexB: unknown;
                        // 780 obf: bootstrap._bpg
                        vertexC: unknown;
                        // 780 obf: bootstrap._jdr
                        field_2573: unknown;
                        // 780 obf: bootstrap._jds
                        field_2574: unknown;
                        // 780 obf: bootstrap._jdu
                        field_2575: unknown;
                    }) as {
                        field_2574: unknown;
                        field_2575: number;
                    };
                    var10.field_2574 = arg3.method_69();
                    var10.field_2575 = arg3.method_69();
                }
            }
            const var11 = arg3.method_69();
            if (var11 > 0) {
                this.billboard = new Array<{
                    field_1043: unknown;
                    field_2576: number;
                    field_1045: unknown;
                    field_2577: number | undefined;
                }>(var11 as number | undefined as number);
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_1043: unknown;
                        field_2576: number;
                        field_1045: unknown;
                        field_2577: number | undefined;
                    });
                    var13.field_1043 = arg3.method_69();
                    var13.field_2576 = arg3.method_69();
                    var13.field_2577 = arg3.method_69();
                    var13.field_1045 = arg3.method_69();
                }
            }
        } else if (arg1 !== undefined) {
            method_4440.call(this, arg1);
            method_4441.call(this);
            method_4442.call(this);
        } else {
            throw new Error('936 ');
        }

        method_4438.call(this);
    }

    // 780 obf: bootstrap.bon._jdx
    method_878(): number {
        return HillChange.field_1029;
    }

    // 780 obf: bootstrap.bon._jdz
    method_1900(): number {
        return this.modelVersion;
    }

    // 780 obf: bootstrap.bon._jea
    method_1901(): number {
        return this.field_2578;
    }

    // 780 obf: bootstrap.bon._jec
    method_859(): number {
        return this.vertexCount;
    }

    // 780 obf: bootstrap.bon._jed
    method_865(arg0: number): number {
        return this.vertexX![arg0];
    }

    // 780 obf: bootstrap.bon._jef
    method_866(arg0: number): number {
        return this.vertexY![arg0];
    }

    // 780 obf: bootstrap.bon._jeg
    method_867(arg0: number): number {
        return this.vertexZ![arg0];
    }

    // 780 obf: bootstrap.bon._jei
    method_1245(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.vertexX![arg0];
        arg1[1] = this.vertexY![arg0];
        arg1[2] = this.vertexZ![arg0];
        return arg1;
    }

    // 780 obf: bootstrap.bon._jek
    method_1243(): boolean {
        return this.vertexLabels !== undefined;
    }

    // 780 obf: bootstrap.bon._bcj
    method_870(arg0: number): number | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else if (this.vertexLabels[arg0] === field_5371) {
            return undefined;
        } else {
            return this.vertexLabels[arg0];
        }
    }

    // 780 obf: bootstrap.bon._jel
    method_871(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else {
            arg1[0] = this.vertexLabels[this.faceVertex1![arg0]] === field_5371 ? undefined : this.vertexLabels[this.faceVertex1![arg0]];
            arg1[1] =
                this.vertexLabels[(this.faceVertex2 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[arg0]] === field_5371
                    ? undefined
                    : this.vertexLabels[(this.faceVertex2 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[arg0]];
            arg1[2] =
                this.vertexLabels[(this.faceVertex3 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[arg0]] === field_5371
                    ? undefined
                    : this.vertexLabels[(this.faceVertex3 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[arg0]];
            return arg1;
        }
    }

    // 780 obf: bootstrap.bon._jen
    method_1244(arg0: number): Int32Array {
        return this.labelVertices![arg0];
    }

    // 780 obf: bootstrap.bon._jep
    method_860(): number {
        return this.faceCount;
    }

    // 780 obf: bootstrap.bon._jeq
    method_872(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.faceVertex1![arg0];
        } else if (arg1 === 1) {
            var1 = (this.faceVertex2 as (number | Int16Array<ArrayBufferLike> | undefined) & (number | undefined)[])[arg0];
        } else if (arg1 === 2) {
            var1 = (this.faceVertex3 as (number | Int16Array<ArrayBufferLike> | undefined) & (number | undefined)[])[arg0];
        }

        if (var1 === field_5376) {
            var1 = undefined;
        }
        return var1;
    }

    // 780 obf: bootstrap.bon._jer
    method_873(arg0: number): Float32Array {
        const var1 = this.faceVertex1![arg0];
        const var2 = (this.faceVertex3 as (number | Int16Array<ArrayBufferLike> | undefined) & unknown[])[arg0];
        const var3 = (this.faceVertex2 as (number | Int16Array<ArrayBufferLike> | undefined) & unknown[])[arg0];
        const var4 = this.vertexX![var1];
        const var5 = this.vertexY![var1];
        const var6 = this.vertexZ![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.vertexX![var2 as number];
        var7[1] = var5 - this.vertexY![var2 as number];
        var7[2] = var6 - this.vertexZ![var2 as number];
        field_5386[0] = var4 - this.vertexX![var3 as number];
        field_5386[1] = var5 - this.vertexY![var3 as number];
        field_5386[2] = var6 - this.vertexZ![var3 as number];
        const var8 = var7;
        (vec3.method_26 as ((arg0: typeof var8, arg1: typeof field_5386) => number[]) & typeof vec3.method_26)(var8, field_5386);
        (vec3.normalize as ((arg0: typeof var8) => number[]) & typeof vec3.normalize)(var8);
        return var8;
    }

    // 780 obf: bootstrap.bon._jet
    method_1876(): boolean {
        return this.faceTypes !== undefined;
    }

    // 780 obf: bootstrap.bon._jeu
    method_1881(arg0: number): number {
        return this.faceTypes![arg0];
    }

    // 780 obf: bootstrap.bon._jev
    method_881(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: bootstrap.bon._jex
    method_880(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: bootstrap.bon._jez
    method_883(): boolean {
        return this.facePriority !== undefined;
    }

    // 780 obf: bootstrap.bon._jfb
    method_981(arg0: number): number | undefined {
        if (this.facePriority === undefined) {
            return this.modelPriority;
        } else {
            return this.facePriority[arg0];
        }
    }

    // 780 obf: bootstrap.bon._jfd
    method_1877(): number | undefined {
        return this.modelPriority;
    }

    // 780 obf: bootstrap.bon._jfe
    method_1879(): boolean {
        return this.faceMapping !== undefined;
    }

    // 780 obf: bootstrap.bon._jff
    method_882(arg0: number): number | undefined {
        if (this.faceMapping !== undefined) {
            if (this.faceMapping[arg0] === field_5375) {
                return undefined;
            } else {
                return this.faceMapping[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 780 obf: bootstrap.bon._jfg
    method_1883(arg0: number): number {
        return this.faceColour![arg0];
    }

    // 780 obf: bootstrap.bon._jfh
    method_1878(): boolean {
        return this.faceTrans !== undefined;
    }

    // 780 obf: bootstrap.bon._jfi
    method_1882(arg0: number): number {
        return this.faceTrans![arg0];
    }

    // 780 obf: bootstrap.bon._jfk
    method_879(
        arg0: number,
        arg1?: {
            // 780 obf: bootstrap._der
            method_127: () => number;

            // 780 obf: bootstrap._deq
            method_126: () => number;
        }
    ): number {
        const var1 = this.faceColour![arg0];
        let var2 = ColourUtils.method_214(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.method_217(var2, this.faceAmbient, arg1.method_127(), arg1.method_126());
        }
        let var3 = var2 << 8;
        if (this.faceTrans !== undefined) {
            var3 |= 255 - this.faceTrans[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 780 obf: bootstrap.bon._jfl
    method_869(arg0: number): boolean {
        if (this.faceTrans === undefined) {
            return false;
        } else {
            return this.faceTrans[arg0] !== 0;
        }
    }

    // 780 obf: bootstrap.bon._jfm
    method_875(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 780 obf: bootstrap.bon._jfn
    method_876(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 780 obf: bootstrap.bon._jfp
    method_1880(): boolean {
        return this.faceLabels !== undefined;
    }

    // 780 obf: bootstrap.bon._bck
    method_884(arg0: number): number | undefined {
        if (this.faceLabels !== undefined) {
            if (this.faceLabels[arg0] === field_5372) {
                return undefined;
            } else {
                return this.faceLabels[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 780 obf: bootstrap.bon._jfq
    method_874(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 780 obf: bootstrap.bon._jfs
    method_982(arg0: number): number | undefined {
        return this.field_2570?.[arg0];
    }

    // 780 obf: bootstrap.bon._jft
    method_983(arg0: number): number | undefined {
        return this.field_2571?.[arg0];
    }

    // 780 obf: bootstrap.bon._jfu
    method_1874(): number {
        return this.textureFaceCount;
    }

    // 780 obf: bootstrap.bon._jfv
    method_1888(arg0: number): number {
        return this.textureFaceType![arg0];
    }

    // 780 obf: bootstrap.bon._jfw
    method_1889(arg0: number): number {
        return this.textureFaceVertex1![arg0];
    }

    // 780 obf: bootstrap.bon._jfy
    method_1890(arg0: number): number {
        return this.textureFaceVertex2![arg0];
    }

    // 780 obf: bootstrap.bon._jga
    method_1891(arg0: number): number {
        return this.textureFaceVertex3![arg0];
    }

    // 780 obf: bootstrap.bon._jgc
    method_1892(arg0: number): number {
        return this.textureFaceScaleX![arg0];
    }

    // 780 obf: bootstrap.bon._jgd
    method_1893(arg0: number): number {
        return this.textureFaceScaleY![arg0];
    }

    // 780 obf: bootstrap.bon._jgf
    method_1894(arg0: number): number {
        return this.textureFaceScaleZ![arg0];
    }

    // 780 obf: bootstrap.bon._jgh
    method_1897(arg0: number): number {
        return this.textureFaceSpeed![arg0];
    }

    // 780 obf: bootstrap.bon._jgi
    method_1898(arg0: number): number {
        return this.textureFaceTranslationU![arg0];
    }

    // 780 obf: bootstrap.bon._jgk
    method_1899(arg0: number): number {
        return this.textureFaceTranslationV![arg0];
    }

    // 780 obf: bootstrap.bon._jgl
    method_1895(arg0: number): number {
        return this.textureFaceRotation![arg0];
    }

    // 780 obf: bootstrap.bon._jgm
    method_1896(arg0: number): number {
        return this.textureFaceDirection![arg0];
    }

    // 780 obf: bootstrap.bon._jgo
    method_886(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 780 obf: bootstrap.bon._jgp
    method_1052(arg0: number): unknown {
        return this.particleEmitter?.[arg0].field_1352;
    }

    // 780 obf: bootstrap.bon._jgr
    method_1885(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_2573;
    }

    // 780 obf: bootstrap.bon._jgs
    method_1053(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_2572;
    }

    // 780 obf: bootstrap.bon._jgu
    method_1884(arg0: number, arg1: number): number | Int16Array | undefined {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else if (arg1 === 0) {
            return this.particleEmitter[arg0].vertexA;
        } else if (arg1 === 1) {
            return this.particleEmitter[arg0].vertexB;
        } else if (arg1 === 2) {
            return this.particleEmitter[arg0].vertexC;
        }
    }

    // 780 obf: bootstrap.bon._jgw
    method_1054(arg0: number, arg1: number): Float32Array | undefined {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            let var1: number | Int16Array | undefined;
            if (arg1 === 0) {
                var1 = this.particleEmitter[arg0].vertexA;
            } else if (arg1 === 1) {
                var1 = this.particleEmitter[arg0].vertexB;
            } else if (arg1 === 2) {
                var1 = this.particleEmitter[arg0].vertexC;
            }

            return new Float32Array([this.vertexX![var1 as number], this.vertexY![var1 as number], this.vertexZ![var1 as number]]);
        }
    }

    // 780 obf: bootstrap.bon._jgy
    method_1055(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.vertexLabels === undefined) {
            return undefined;
        } else {
            let var1: number | Int16Array | undefined;
            if (arg1 === 0) {
                var1 = this.particleEmitter[arg0].vertexA;
            } else if (arg1 === 1) {
                var1 = this.particleEmitter[arg0].vertexB;
            } else if (arg1 === 2) {
                var1 = this.particleEmitter[arg0].vertexC;
            }

            if (this.vertexLabels[var1 as number] === field_5371) {
                return undefined;
            }
            return this.vertexLabels[var1 as number];
        }
    }

    // 780 obf: bootstrap.bon._jgz
    method_1875(): number {
        if (this.particleEffector === undefined) {
            return 0;
        } else {
            return this.particleEffector.length;
        }
    }

    // 780 obf: bootstrap.bon._jha
    method_1887(arg0: number): unknown {
        return this.particleEffector?.[arg0].field_2574;
    }

    // 780 obf: bootstrap.bon._jhb
    method_1886(arg0: number): number | undefined {
        return this.particleEffector?.[arg0].field_2575;
    }

    // 780 obf: bootstrap.bon._fvf
    method_885(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 780 obf: bootstrap.bon._jhc
    method_1045(arg0: number): unknown {
        return this.billboard?.[arg0].field_1043;
    }

    // 780 obf: bootstrap.bon._jhd
    method_1046(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_2576;
    }

    // 780 obf: bootstrap.bon._jhf
    method_1050(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_2576;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.faceVertex1![var1];
            } else if (arg1 === 1) {
                var2 = (this.faceVertex2 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[var1];
            } else if (arg1 === 2) {
                var2 = (this.faceVertex3 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[var1];
            }

            return new Float32Array([this.vertexX![var2!], this.vertexY![var2!], this.vertexZ![var2!]]);
        }
    }

    // 780 obf: bootstrap.bon._jhh
    method_1051(arg0: number): unknown {
        return this.billboard?.[arg0].field_1045;
    }

    // 780 obf: bootstrap.bon._jhi
    method_1047(arg0: number): number | undefined {
        if (this.billboard === undefined || this.vertexLabels === undefined) {
            return undefined;
        }
        const var1 = this.vertexLabels[this.faceVertex1![this.billboard[arg0].field_2576]];
        if (var1 === field_5371) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bon._jhk
    method_1048(arg0: number): number | undefined {
        if (this.billboard === undefined || this.faceLabels === undefined) {
            return undefined;
        } else {
            const var1 = this.faceLabels[this.billboard[arg0].field_2576];
            if (var1 === field_5372) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 780 obf: bootstrap.bon._jhm
    method_1049(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_2577;
    }

    // 780 obf: bootstrap.bon._bcy
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        modelVersion: number;
        vertexCount: number;
        vertexNormalCount: number;
        vertexX: Int32Array | undefined;
        vertexY: Int32Array | undefined;
        vertexZ: Int32Array | undefined;
        vertexLabels: Int32Array | undefined;
        labelVertices: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        faceCount: number;
        faceVertex1: Int16Array | undefined;
        faceVertex2: Int16Array | number | undefined;
        faceVertex3: Int16Array | number | undefined;
        faceTypes: Int8Array | undefined;
        facePriority: Int8Array | undefined;
        modelPriority: number | undefined;
        faceMapping: Uint16Array | undefined;
        faceColour: Uint16Array | undefined;
        faceTrans: Int8Array | undefined;
        faceAmbient: number;
        faceMaterials: Uint16Array | undefined;
        faceLabels: Int32Array | undefined;
        faceSourceModel: Int16Array | undefined;
        faceUVs: Float32Array | undefined;
        field_2570: Uint8Array | undefined;
        field_2571: Uint8Array | undefined;
        textureFaceCount: number;
        textureFaceType: Int8Array | undefined;
        textureFaceVertex1: Int16Array | undefined;
        textureFaceVertex2: Int16Array | undefined;
        textureFaceVertex3: Int16Array | undefined;
        textureFaceScaleX: Int32Array | undefined;
        textureFaceScaleY: Int32Array | undefined;
        textureFaceScaleZ: Int32Array | undefined;
        textureFaceSpeed: Int8Array | undefined;
        textureFaceTranslationU: Int8Array | undefined;
        textureFaceTranslationV: Int8Array | undefined;
        textureFaceRotation: Int8Array | undefined;
        textureFaceDirection: Int8Array | undefined;
        particleEmitter:
            | {
                  field_1352: unknown;
                  field_2573: number;
                  field_2572: number;
                  vertexA: number;
                  vertexB: number | Int16Array | undefined;
                  vertexC: number | Int16Array | undefined;
              }[]
            | undefined;
        particleEffector: { field_2574: unknown; field_2575: number }[] | undefined;
        billboard: { field_1043: unknown; field_2576: number; field_1045: unknown; field_2577: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        modelVersion: number;
        vertexCount: number;
        vertexNormalCount: number;
        vertexX: Int32Array | undefined;
        vertexY: Int32Array | undefined;
        vertexZ: Int32Array | undefined;
        vertexLabels: Int32Array | undefined;
        labelVertices: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        faceCount: number;
        faceVertex1: Int16Array | undefined;
        faceVertex2: Int16Array | number | undefined;
        faceVertex3: Int16Array | number | undefined;
        faceTypes: Int8Array | undefined;
        facePriority: Int8Array | undefined;
        modelPriority: number | undefined;
        faceMapping: Uint16Array | undefined;
        faceColour: Uint16Array | undefined;
        faceTrans: Int8Array | undefined;
        faceAmbient: number;
        faceMaterials: Uint16Array | undefined;
        faceLabels: Int32Array | undefined;
        faceSourceModel: Int16Array | undefined;
        faceUVs: Float32Array | undefined;
        field_2570: Uint8Array | undefined;
        field_2571: Uint8Array | undefined;
        textureFaceCount: number;
        textureFaceType: Int8Array | undefined;
        textureFaceVertex1: Int16Array | undefined;
        textureFaceVertex2: Int16Array | undefined;
        textureFaceVertex3: Int16Array | undefined;
        textureFaceScaleX: Int32Array | undefined;
        textureFaceScaleY: Int32Array | undefined;
        textureFaceScaleZ: Int32Array | undefined;
        textureFaceSpeed: Int8Array | undefined;
        textureFaceTranslationU: Int8Array | undefined;
        textureFaceTranslationV: Int8Array | undefined;
        textureFaceRotation: Int8Array | undefined;
        textureFaceDirection: Int8Array | undefined;
        particleEmitter:
            | {
                  field_1352: unknown;
                  field_2573: number;
                  field_2572: number;
                  vertexA: number;
                  vertexB: number | Int16Array | undefined;
                  vertexC: number | Int16Array | undefined;
              }[]
            | undefined;
        particleEffector: { field_2574: unknown; field_2575: number }[] | undefined;
        billboard: { field_1043: unknown; field_2576: number; field_1045: unknown; field_2577: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            modelVersion: var1.modelVersion,
            vertexCount: var1.vertexCount,
            vertexNormalCount: var1.vertexNormalCount,
            vertexX: var1.vertexX,
            vertexY: var1.vertexY,
            vertexZ: var1.vertexZ,
            vertexLabels: var1.vertexLabels,
            labelVertices: var1.labelVertices,
            vertexSource: var1.vertexSource,
            faceCount: var1.faceCount,
            faceVertex1: var1.faceVertex1,
            faceVertex2: var1.faceVertex2,
            faceVertex3: var1.faceVertex3,
            faceTypes: var1.faceTypes,
            facePriority: var1.facePriority,
            modelPriority: var1.modelPriority,
            faceMapping: var1.faceMapping,
            faceColour: var1.faceColour,
            faceTrans: var1.faceTrans,
            faceAmbient: var1.faceAmbient,
            faceMaterials: var1.faceMaterials,
            faceLabels: var1.faceLabels,
            faceSourceModel: var1.faceSourceModel,
            faceUVs: var1.faceUVs,
            field_2570: var1.field_2570,
            field_2571: var1.field_2571,
            textureFaceCount: var1.textureFaceCount,
            textureFaceType: var1.textureFaceType,
            textureFaceVertex1: var1.textureFaceVertex1,
            textureFaceVertex2: var1.textureFaceVertex2,
            textureFaceVertex3: var1.textureFaceVertex3,
            textureFaceScaleX: var1.textureFaceScaleX,
            textureFaceScaleY: var1.textureFaceScaleY,
            textureFaceScaleZ: var1.textureFaceScaleZ,
            textureFaceSpeed: var1.textureFaceSpeed,
            textureFaceTranslationU: var1.textureFaceTranslationU,
            textureFaceTranslationV: var1.textureFaceTranslationV,
            textureFaceRotation: var1.textureFaceRotation,
            textureFaceDirection: var1.textureFaceDirection,
            particleEmitter: var1.particleEmitter,
            particleEffector: var1.particleEffector,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.vertexX!.buffer);
            arg1.push(var1.vertexY!.buffer);
            arg1.push(var1.vertexZ!.buffer);
            if (var1.vertexLabels !== undefined) {
                arg1.push(var1.vertexLabels.buffer as ArrayBuffer);
            }
            if (var1.labelVertices !== undefined) {
                for (let var3 = 0; var3 < var1.labelVertices.length; var3++) {
                    if (var1.labelVertices[var3] !== undefined) {
                        arg1.push(var1.labelVertices[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer as ArrayBuffer);
            }
            if (var1.faceVertex1 !== undefined) {
                arg1.push(var1.faceVertex1.buffer as ArrayBuffer);
            }
            if (var1.faceVertex2 !== undefined) {
                arg1.push((var1.faceVertex2 as (number | Int16Array<ArrayBufferLike>) & { buffer: ArrayBuffer }).buffer);
            }
            if (var1.faceVertex3 !== undefined) {
                arg1.push((var1.faceVertex3 as (number | Int16Array<ArrayBufferLike>) & { buffer: ArrayBuffer }).buffer);
            }
            if (var1.faceTypes !== undefined) {
                arg1.push(var1.faceTypes.buffer as ArrayBuffer);
            }
            if (var1.facePriority !== undefined) {
                arg1.push(var1.facePriority.buffer as ArrayBuffer);
            }
            if (var1.faceMapping !== undefined) {
                arg1.push(var1.faceMapping.buffer as ArrayBuffer);
            }
            if (var1.faceColour !== undefined) {
                arg1.push(var1.faceColour.buffer as ArrayBuffer);
            }
            if (var1.faceTrans !== undefined) {
                arg1.push(var1.faceTrans.buffer as ArrayBuffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer as ArrayBuffer);
            }
            if (var1.faceLabels !== undefined) {
                arg1.push(var1.faceLabels.buffer as ArrayBuffer);
            }
            if (var1.faceSourceModel !== undefined) {
                arg1.push(var1.faceSourceModel.buffer as ArrayBuffer);
            }
            if (var1.textureFaceType !== undefined) {
                arg1.push(var1.textureFaceType.buffer as ArrayBuffer);
            }
            if (var1.textureFaceVertex1 !== undefined) {
                arg1.push(var1.textureFaceVertex1.buffer as ArrayBuffer);
            }
            if (var1.textureFaceVertex2 !== undefined) {
                arg1.push(var1.textureFaceVertex2.buffer as ArrayBuffer);
            }
            if (var1.textureFaceVertex3 !== undefined) {
                arg1.push(var1.textureFaceVertex3.buffer as ArrayBuffer);
            }
            if (var1.textureFaceScaleX !== undefined) {
                arg1.push(var1.textureFaceScaleX.buffer as ArrayBuffer);
            }
            if (var1.textureFaceScaleY !== undefined) {
                arg1.push(var1.textureFaceScaleY.buffer as ArrayBuffer);
            }
            if (var1.textureFaceScaleZ !== undefined) {
                arg1.push(var1.textureFaceScaleZ.buffer as ArrayBuffer);
            }
            if (var1.textureFaceSpeed !== undefined) {
                arg1.push(var1.textureFaceSpeed.buffer as ArrayBuffer);
            }
            if (var1.textureFaceTranslationU !== undefined) {
                arg1.push(var1.textureFaceTranslationU.buffer as ArrayBuffer);
            }
            if (var1.textureFaceTranslationV !== undefined) {
                arg1.push(var1.textureFaceTranslationV.buffer as ArrayBuffer);
            }
            if (var1.textureFaceRotation !== undefined) {
                arg1.push(var1.textureFaceRotation.buffer as ArrayBuffer);
            }
            if (var1.textureFaceDirection !== undefined) {
                arg1.push(var1.textureFaceDirection.buffer as ArrayBuffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer as ArrayBuffer);
                arg1.push(var1.field_2570!.buffer as ArrayBuffer);
                arg1.push(var1.field_2571!.buffer as ArrayBuffer);
            }
        }
        return var2;
    }

    // 780 obf: bootstrap.bon._fvq
    method_764(arg0: {
        // 780 obf: bootstrap._gcd
        method_286: (arg0: number) => void;

        // 780 obf: bootstrap._gcf
        method_288: (arg0: unknown) => void;

        // 780 obf: bootstrap._itf
        method_299: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 780 obf: bootstrap._isj
        getPos: () => unknown;

        // 780 obf: bootstrap._isi
        setPos: (arg0: unknown) => void;

        // 780 obf: bootstrap._isr
        method_290: (arg0: number) => void;

        // 780 obf: bootstrap.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_286(this.field_2579);
        arg0.method_286(this.modelVersion);
        arg0.method_288(this.vertexCount);
        arg0.method_288(this.vertexNormalCount);
        arg0.method_299(this.vertexX!.buffer, 0, this.vertexCount * 4);
        arg0.method_299(this.vertexY!.buffer, 0, this.vertexCount * 4);
        arg0.method_299(this.vertexZ!.buffer, 0, this.vertexCount * 4);
        this.method_1902(arg0, this.vertexLabels);
        if (this.labelVertices !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos((var1 as number) + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.labelVertices.length; var3++) {
                if (this.labelVertices[var3] !== undefined) {
                    arg0.method_288(var3);
                    arg0.method_290(this.labelVertices[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.labelVertices[var3].buffer, 0, this.labelVertices[var3].buffer.byteLength);
                    var2++;
                }
            }
            const var4 = arg0.getPos();
            arg0.setPos(var1);
            arg0.method_288(var2);
            arg0.setPos(var4);
        } else {
            arg0.method_288(0);
        }
        this.method_1902(arg0, this.vertexSource);
        arg0.method_288(this.faceCount);
        this.method_1902(arg0, this.faceVertex1);
        this.method_1902(arg0, this.faceVertex2);
        this.method_1902(arg0, this.faceVertex3);
        this.method_1902(arg0, this.faceTypes);
        this.method_1902(arg0, this.facePriority);
        arg0.method_288(this.modelPriority);
        this.method_1902(arg0, this.faceMapping);
        this.method_1902(arg0, this.faceColour);
        this.method_1902(arg0, this.faceTrans);
        arg0.method_288(this.faceAmbient);
        this.method_1902(arg0, this.faceMaterials);
        this.method_1902(arg0, this.faceLabels);
        this.method_1902(arg0, this.faceSourceModel);
        this.method_1902(arg0, this.faceUVs);
        this.method_1902(arg0, this.field_2570);
        this.method_1902(arg0, this.field_2571);
        arg0.method_288(this.textureFaceCount);
        this.method_1902(arg0, this.textureFaceType);
        this.method_1902(arg0, this.textureFaceVertex1);
        this.method_1902(arg0, this.textureFaceVertex2);
        this.method_1902(arg0, this.textureFaceVertex3);
        this.method_1902(arg0, this.textureFaceScaleX);
        this.method_1902(arg0, this.textureFaceScaleY);
        this.method_1902(arg0, this.textureFaceScaleZ);
        this.method_1902(arg0, this.textureFaceSpeed);
        this.method_1902(arg0, this.textureFaceTranslationU);
        this.method_1902(arg0, this.textureFaceTranslationV);
        this.method_1902(arg0, this.textureFaceRotation);
        this.method_1902(arg0, this.textureFaceDirection);
        if (this.particleEmitter !== undefined) {
            arg0.method_288(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 780 obf: bootstrap._jdo
                    field_1352: unknown;
                    // 780 obf: bootstrap._jdq
                    field_2572: number;
                    // 780 obf: bootstrap._bpd
                    vertexA: number;
                    // 780 obf: bootstrap._bpf
                    vertexB: number | Int16Array | undefined;
                    // 780 obf: bootstrap._bpg
                    vertexC: number | Int16Array | undefined;
                    // 780 obf: bootstrap._jdr
                    field_2573: number;
                    // 780 obf: bootstrap._jds
                    field_2574: unknown;
                    // 780 obf: bootstrap._jdu
                    field_2575: number;
                };
                arg0.method_288(var6.field_1352);
                arg0.method_288(var6.field_2572);
                arg0.method_288(var6.vertexA);
                arg0.method_288(var6.vertexB);
                arg0.method_288(var6.vertexC);
                arg0.method_288(var6.field_2573);
            }
        } else {
            arg0.method_288(0);
        }
        if (this.particleEffector !== undefined) {
            arg0.method_288(this.particleEffector.length);
            for (let var7 = 0; var7 < this.particleEffector.length; var7++) {
                const var8 = this.particleEffector[var7] as {
                    // 780 obf: bootstrap._jdo
                    field_1352: unknown;
                    // 780 obf: bootstrap._jdq
                    field_2572: number;
                    // 780 obf: bootstrap._bpd
                    vertexA: number;
                    // 780 obf: bootstrap._bpf
                    vertexB: number | Int16Array | undefined;
                    // 780 obf: bootstrap._bpg
                    vertexC: number | Int16Array | undefined;
                    // 780 obf: bootstrap._jdr
                    field_2573: number;
                    // 780 obf: bootstrap._jds
                    field_2574: unknown;
                    // 780 obf: bootstrap._jdu
                    field_2575: number;
                };
                arg0.method_288(var8.field_2574);
                arg0.method_288(var8.field_2575);
            }
        } else {
            arg0.method_288(0);
        }
        if (this.billboard !== undefined) {
            arg0.method_288(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.method_288(var10.field_1043);
                arg0.method_288(var10.field_2576);
                arg0.method_288(var10.field_2577);
                arg0.method_288(var10.field_1045);
            }
        } else {
            arg0.method_288(0);
        }
    }

    // 780 obf: bootstrap.bon._jhz
    method_1902(
        arg0: {
            // 780 obf: bootstrap._gcd
            method_286: (arg0: number) => void;

            // 780 obf: bootstrap._isr
            method_290: (arg0: number) => void;

            // 780 obf: bootstrap._itf
            method_299: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1?: Int32Array | Int16Array | Int8Array | Uint16Array | Float32Array | Uint8Array | number
    ): void {
        if (arg1 !== undefined) {
            arg0.method_286(1);
            arg0.method_290((arg1 as typeof arg1 & { buffer: { byteLength: number } }).buffer.byteLength);
            arg0.method_299(
                (arg1 as typeof arg1 & { buffer: ArrayBuffer }).buffer,
                0,
                (arg1 as typeof arg1 & { buffer: { byteLength: number } }).buffer.byteLength
            );
        } else {
            arg0.method_286(0);
        }
    }

    // 780 obf: bootstrap.bon._jia
    method_1903(
        arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._itu
            g4: () => number;

            // 780 obf: bootstrap._iuu
            method_318: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1: (arg0: ArrayBuffer) => { buffer: ArrayBuffer }
    ): unknown {
        const var1 = arg0.g1() === 1;
        if (var1) {
            const var2 = new (arg1 as typeof arg1 & (new (arg0: ArrayBuffer) => unknown))(new ArrayBuffer(arg0.g4()));
            arg0.method_318((var2 as { buffer: ArrayBuffer }).buffer, 0, (var2 as { buffer: { byteLength: number } }).buffer.byteLength);
            return var2;
        } else {
            return undefined;
        }
    }

    // 780 obf: bootstrap.bon._jib
    clone(): Model {
        let var1:
            | {
                  field_1352: unknown;
                  field_2572: number;
                  vertexA: number;
                  vertexB: number | Int16Array | undefined;
                  vertexC: number | Int16Array | undefined;
                  field_2573: number;
              }[]
            | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_1352: unknown;
                field_2572: number;
                vertexA: number;
                vertexB: number | Int16Array | undefined;
                vertexC: number | Int16Array | undefined;
                field_2573: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 780 obf: bootstrap._jdo
                    field_1352: unknown;
                    // 780 obf: bootstrap._jdq
                    field_2572: number;
                    // 780 obf: bootstrap._bpd
                    vertexA: number;
                    // 780 obf: bootstrap._bpf
                    vertexB: number | Int16Array | undefined;
                    // 780 obf: bootstrap._bpg
                    vertexC: number | Int16Array | undefined;
                    // 780 obf: bootstrap._jdr
                    field_2573: number;
                    // 780 obf: bootstrap._jds
                    field_2574: unknown;
                    // 780 obf: bootstrap._jdu
                    field_2575: number;
                };
                var1[var2] = {
                    field_1352: var3.field_1352,
                    field_2572: var3.field_2572,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_2573: var3.field_2573
                };
            }
        }
        let var4: { field_2574: unknown; field_2575: number }[] | undefined;
        if (this.particleEffector !== undefined) {
            var4 = new Array<{ field_2574: unknown; field_2575: number }>(this.particleEffector.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.particleEffector[var5] as {
                    // 780 obf: bootstrap._jdo
                    field_1352: unknown;
                    // 780 obf: bootstrap._jdq
                    field_2572: number;
                    // 780 obf: bootstrap._bpd
                    vertexA: number;
                    // 780 obf: bootstrap._bpf
                    vertexB: number | Int16Array | undefined;
                    // 780 obf: bootstrap._bpg
                    vertexC: number | Int16Array | undefined;
                    // 780 obf: bootstrap._jdr
                    field_2573: number;
                    // 780 obf: bootstrap._jds
                    field_2574: unknown;
                    // 780 obf: bootstrap._jdu
                    field_2575: number;
                };
                var4[var5] = {
                    field_2574: var6.field_2574,
                    field_2575: var6.field_2575
                };
            }
        }
        let var7: { field_1043: unknown; field_2576: number; field_2577: number | undefined; field_1045: unknown }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_1043: unknown; field_2576: number; field_2577: number | undefined; field_1045: unknown }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_1043: var9.field_1043,
                    field_2576: var9.field_2576,
                    field_2577: var9.field_2577,
                    field_1045: var9.field_1045
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.labelVertices !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.labelVertices.length; var11++) {
                if (this.labelVertices[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.labelVertices[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                modelVersion: this.modelVersion,
                vertexCount: this.vertexCount,
                vertexNormalCount: this.vertexNormalCount,
                vertexX: new Int32Array(this.vertexX!.buffer.slice(0)),
                vertexY: new Int32Array(this.vertexY!.buffer.slice(0)),
                vertexZ: new Int32Array(this.vertexZ!.buffer.slice(0)),
                vertexLabels: this.vertexLabels === undefined ? undefined : new Int32Array(this.vertexLabels.buffer.slice(0)),
                labelVertices: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                faceCount: this.faceCount,
                faceVertex1: this.faceVertex1 === undefined ? undefined : new Int16Array(this.faceVertex1.buffer.slice(0)),
                faceVertex2:
                    this.faceVertex2 === undefined
                        ? undefined
                        : new (Int16Array as (new (arg0: unknown) => Int16Array<ArrayBuffer>) & typeof Int16Array)(
                              (
                                  this.faceVertex2 as (number | Int16Array<ArrayBufferLike>) & {
                                      buffer: { slice: (arg0: number) => unknown };
                                  }
                              ).buffer.slice(0)
                          ),
                faceVertex3:
                    this.faceVertex3 === undefined
                        ? undefined
                        : new (Int16Array as (new (arg0: unknown) => Int16Array<ArrayBuffer>) & typeof Int16Array)(
                              (
                                  this.faceVertex3 as (number | Int16Array<ArrayBufferLike>) & {
                                      buffer: { slice: (arg0: number) => unknown };
                                  }
                              ).buffer.slice(0)
                          ),
                faceTypes: this.faceTypes === undefined ? undefined : new Int8Array(this.faceTypes.buffer.slice(0)),
                facePriority: this.facePriority === undefined ? undefined : new Int8Array(this.facePriority.buffer.slice(0)),
                modelPriority: this.modelPriority,
                faceMapping: this.faceMapping === undefined ? undefined : new Uint16Array(this.faceMapping.buffer.slice(0)),
                faceColour: this.faceColour === undefined ? undefined : new Uint16Array(this.faceColour.buffer.slice(0)),
                faceTrans: this.faceTrans === undefined ? undefined : new Int8Array(this.faceTrans.buffer.slice(0)),
                faceAmbient: this.faceAmbient,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                faceLabels: this.faceLabels === undefined ? undefined : new Int32Array(this.faceLabels.buffer.slice(0)),
                faceSourceModel: this.faceSourceModel === undefined ? undefined : new Int16Array(this.faceSourceModel.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_2570: this.field_2570 === undefined ? undefined : new Uint8Array(this.field_2570.buffer.slice(0)),
                field_2571: this.field_2571 === undefined ? undefined : new Uint8Array(this.field_2571.buffer.slice(0)),
                textureFaceCount: this.textureFaceCount,
                textureFaceType: this.textureFaceType === undefined ? undefined : new Int8Array(this.textureFaceType.buffer.slice(0)),
                textureFaceVertex1:
                    this.textureFaceVertex1 === undefined ? undefined : new Int16Array(this.textureFaceVertex1.buffer.slice(0)),
                textureFaceVertex2:
                    this.textureFaceVertex2 === undefined ? undefined : new Int16Array(this.textureFaceVertex2.buffer.slice(0)),
                textureFaceVertex3:
                    this.textureFaceVertex3 === undefined ? undefined : new Int16Array(this.textureFaceVertex3.buffer.slice(0)),
                textureFaceScaleX:
                    this.textureFaceScaleX === undefined ? undefined : new Int32Array(this.textureFaceScaleX.buffer.slice(0)),
                textureFaceScaleY:
                    this.textureFaceScaleY === undefined ? undefined : new Int32Array(this.textureFaceScaleY.buffer.slice(0)),
                textureFaceScaleZ:
                    this.textureFaceScaleZ === undefined ? undefined : new Int32Array(this.textureFaceScaleZ.buffer.slice(0)),
                textureFaceSpeed: this.textureFaceSpeed === undefined ? undefined : new Int8Array(this.textureFaceSpeed.buffer.slice(0)),
                textureFaceTranslationU:
                    this.textureFaceTranslationU === undefined ? undefined : new Int8Array(this.textureFaceTranslationU.buffer.slice(0)),
                textureFaceTranslationV:
                    this.textureFaceTranslationV === undefined ? undefined : new Int8Array(this.textureFaceTranslationV.buffer.slice(0)),
                textureFaceRotation:
                    this.textureFaceRotation === undefined ? undefined : new Int8Array(this.textureFaceRotation.buffer.slice(0)),
                textureFaceDirection:
                    this.textureFaceDirection === undefined ? undefined : new Int8Array(this.textureFaceDirection.buffer.slice(0)),
                particleEmitter: var1,
                particleEffector: var4,
                billboard: var7
            }
        );
    }

    // 780 obf: bootstrap.bon._jic
    method_877(arg0: {
        // 780 obf: bootstrap._bcg
        method_899: (arg0: unknown) => { method_199: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_5374) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_899(this.billboard[var6].field_1043);
                const var8 = var7.method_199();
                if (var8 !== undefined) {
                    if (var2[var8] === undefined) {
                        var3[var1++] = var8;
                        var2[var8] = 1;
                    }
                }
            }
        }
        return var3;
    }

    // 780 obf: bootstrap.bon.translate
    translate(arg0: ArrayLike<number>): undefined;
    translate(this: Model, arg0: ArrayLike<number>): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.vertexX![var1] += arg0[0];
            this.vertexY![var1] += arg0[1];
            this.vertexZ![var1] += arg0[2];
        }
        method_4438.call(this);
    }

    // 780 obf: bootstrap.bon.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.vertexX![var3] * var2 - this.vertexY![var3] * var1) >> Trig.field_2569;
                this.vertexY![var3] = (this.vertexY![var3] * var2 + this.vertexX![var3] * var1) >> Trig.field_2569;
                this.vertexX![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.vertexY![var7] * var6 + this.vertexZ![var7] * var5) >> Trig.field_2569;
                this.vertexZ![var7] = (this.vertexZ![var7] * var6 - this.vertexY![var7] * var5) >> Trig.field_2569;
                this.vertexY![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.vertexZ![var11] * var9 + this.vertexX![var11] * var10) >> Trig.field_2569;
                this.vertexZ![var11] = (this.vertexZ![var11] * var10 - this.vertexX![var11] * var9) >> Trig.field_2569;
                this.vertexX![var11] = var12;
            }
        }
    }

    // 780 obf: bootstrap.bon._jie
    method_1904(arg0: number): undefined;
    method_1904(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.vertexX![var1] <<= arg0;
            this.vertexY![var1] <<= arg0;
            this.vertexZ![var1] <<= arg0;
        }
        if (this.textureFaceCount > 0) {
            if (this.textureFaceScaleX !== undefined) {
                for (let var2 = 0; var2 < this.textureFaceScaleX.length; var2++) {
                    this.textureFaceScaleX[var2] <<= arg0;
                    this.textureFaceScaleY![var2] <<= arg0;
                    if (this.textureFaceType![var2] !== 1) {
                        this.textureFaceScaleZ![var2] <<= arg0;
                    }
                }
            }
        }
        method_4438.call(this);
    }

    // 780 obf: bootstrap.bon.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.vertexX![var1] *= arg0;
            this.vertexY![var1] *= arg1;
            this.vertexZ![var1] *= arg2;
        }
        if (this.textureFaceCount > 0) {
            if (this.textureFaceScaleX !== undefined) {
                for (let var2 = 0; var2 < this.textureFaceScaleX.length; var2++) {
                    this.textureFaceScaleX[var2] *= arg0;
                    this.textureFaceScaleY![var2] *= arg1;
                    if (this.textureFaceType![var2] !== 1) {
                        this.textureFaceScaleZ![var2] *= arg2;
                    }
                }
            }
        }
        method_4438.call(this);
    }

    // 780 obf: bootstrap.bon._jig
    method_1905(): void;
    method_1905(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.vertexZ![var1] = -this.vertexZ![var1];
        }
        let var2: Int16Array | number | undefined = this.faceVertex2;
        this.faceVertex2 = this.faceVertex3;
        this.faceVertex3 = var2;
        if (this.faceUVs !== undefined) {
            for (let var3 = 0; var3 < this.faceCount; var3++) {
                const var4 = this.faceUVs[var3 * 6 + 1];
                this.faceUVs[var3 * 6 + 1] = this.faceUVs[var3 * 6 + 2];
                this.faceUVs[var3 * 6 + 2] = var4;
                const var5 = this.faceUVs[var3 * 6 + 4];
                this.faceUVs[var3 * 6 + 4] = this.faceUVs[var3 * 6 + 5];
                this.faceUVs[var3 * 6 + 5] = var5;
            }
        }
        if (this.particleEmitter !== undefined) {
            for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                var2 = this.particleEmitter[var6].vertexB;
                this.particleEmitter[var6].vertexB = this.particleEmitter[var6].vertexC;
                this.particleEmitter[var6].vertexC = var2;
            }
        }
        method_4438.call(this);
    }

    // 780 obf: bootstrap.bon._jii
    method_1906(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_1906(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.faceColour![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.faceColour![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_4438.call(this);
        }
    }

    // 780 obf: bootstrap.bon._jik
    method_1907(arg0: number, arg1: number): void;
    method_1907(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.faceColour![var2];
            if (var3 === arg0) {
                this.faceColour![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_4438.call(this);
        }
    }

    // 780 obf: bootstrap.bon._jim
    method_1908(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_1908(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
        if (this.faceMaterials === undefined) {
            return;
        }
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.faceMaterials[var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    let var5 = arg1[var4];
                    if (var5 === undefined) {
                        var5 = field_5374;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_4438.call(this);
        }
    }

    // 780 obf: bootstrap.bon._jin
    method_1909(arg0: number): void;
    method_1909(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.faceColour![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.faceColour![var1] = (var2 & -128) | var3;
        }
        this.faceAmbient = arg0;
        method_4438.call(this);
    }

    // 780 obf: bootstrap.bon._jip
    method_1803(): undefined {
        if (this.vertexLabels === undefined || this.labelVertices !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.vertexNormalCount;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.vertexLabels[var4];
            if (var5 !== field_5371) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.labelVertices = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.labelVertices[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.vertexLabels[var7];
            if (var8 !== field_5371) {
                this.labelVertices[var8][var1[var8]++] = var7;
            }
        }
    }

    // 780 obf: bootstrap.bon._jiq
    method_868(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bon.s
method_4438 = function initializeModel(this: Model): void {
    this.field_2578 = field_5370++;
};

// 780 obf: bootstrap.bon.J
method_4439 = function initializeModel(this: Model, arg0: Packet | undefined): void {
    let var1: number | undefined;

    const var2 = new Packet(undefined, arg0!.getData());
    const var3 = new Packet(undefined, arg0!.getData());
    const var4 = new Packet(undefined, arg0!.getData());
    const var5 = new Packet(undefined, arg0!.getData());
    const var6 = new Packet(undefined, arg0!.getData());
    const var7 = new Packet(undefined, arg0!.getData());
    const var8 = new Packet(undefined, arg0!.getData());
    const var9 = var2.g1();
    if (var9 !== HillChange.field_1029) {
        throw new Error('937 ' + var9);
    }
    this.field_2580 = var2.g1();
    this.modelVersion = var2.g1();
    var2.setPos(arg0!.getSize() - field_5392);
    this.vertexCount = var2.method_69();
    this.faceCount = var2.method_69();
    this.textureFaceCount = var2.method_69();
    const var10 = var2.g1();
    const var11 = (var10 & 1) === 1;
    const var12 = (var10 & 2) === 2;
    const var13 = (var10 & 4) === 4;
    const var14 = (var10 & 16) === 16;
    const var15 = (var10 & 32) === 32;
    const var16 = (var10 & 64) === 64;
    const var17 = var2.g1();
    const var18 = var2.g1();
    const var19 = var2.g1();
    const var20 = var2.g1();
    const var21 = var2.g1();
    const var22 = var2.method_69();
    const var23 = var2.method_69();
    const var24 = var2.method_69();
    const var25 = var2.method_69();
    const var26 = var2.method_69();
    let var27 = var2.method_69();
    let var28 = var2.method_69();
    if (!var14) {
        if (var21 === 1) {
            var27 = this.vertexCount;
        } else {
            var27 = 0;
        }
    }
    if (!var15) {
        if (var19 === 1) {
            var28 = this.faceCount;
        } else {
            var28 = 0;
        }
    }
    let var29 = 0;
    let var30 = 0;
    let var31 = 0;
    if (this.textureFaceCount > 0) {
        this.textureFaceType = new Int8Array(this.textureFaceCount);
        var2.setPos(field_5391);
        for (let var32 = 0; var32 < this.textureFaceCount; var32++) {
            const var33 = (this.textureFaceType[var32] = var2.method_70());
            if (var33 === 0) {
                var29++;
            }
            if (var33 >= 1 && var33 <= 3) {
                var30++;
            }
            if (var33 === 2) {
                var31++;
            }
        }
    }
    let var34 = field_5391 + this.textureFaceCount;
    const var35 = var34;
    var34 += this.vertexCount;
    const var36 = var34;
    if (var11) {
        var34 += this.faceCount;
    }
    const var37 = var34;
    var34 += this.faceCount;
    const var38 = var34;
    if (var17 === 255) {
        var34 += this.faceCount;
    }
    const var39 = var34;
    var34 += var28;
    const var40 = var34;
    var34 += var27;
    const var41 = var34;
    if (var18 === 1) {
        var34 += this.faceCount;
    }
    const var42 = var34;
    var34 += var25;
    const var43 = var34;
    if (var20 === 1) {
        var34 += this.faceCount * 2;
    }
    const var44 = var34;
    var34 += var26;
    const var45 = var34;
    var34 += this.faceCount * 2;
    const var46 = var34;
    var34 += var22;
    const var47 = var34;
    var34 += var23;
    const var48 = var34;
    var34 += var24;
    const var49 = var34;
    var34 += var29 * 6;
    const var50 = var34;
    var34 += var30 * 6;
    let var51 = 6;
    if (this.modelVersion === 14) {
        var51 = 7;
    } else if (this.modelVersion >= 15) {
        var51 = 9;
    }

    const var52 = var34;
    var34 += var30 * var51;
    const var53 = var34;
    var34 += var30;
    const var54 = var34;
    var34 += var30;
    const var55 = var34;
    var34 += var30 + var31 * 2;
    const var56 = var34;
    this.vertexX = new Int32Array(this.vertexCount);
    this.vertexY = new Int32Array(this.vertexCount);
    this.vertexZ = new Int32Array(this.vertexCount);
    this.faceVertex1 = new Int16Array(this.faceCount);
    this.faceVertex2 = new Int16Array(this.faceCount);
    this.faceVertex3 = new Int16Array(this.faceCount);
    if (var21 === 1) {
        this.vertexLabels = new Int32Array(this.vertexCount);
    }
    if (var11) {
        this.faceTypes = new Int8Array(this.faceCount);
    }
    if (var17 === 255) {
        this.facePriority = new Int8Array(this.faceCount);
    } else {
        this.modelPriority = var17;
    }
    if (var18) {
        this.faceTrans = new Int8Array(this.faceCount);
    }
    if (var19) {
        this.faceLabels = new Int32Array(this.faceCount);
    }
    if (var20 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.textureFaceCount > 0) {
            this.faceMapping = new Uint16Array(this.faceCount);
        }
    }
    this.faceColour = new Uint16Array(this.faceCount);
    if (this.textureFaceCount > 0) {
        this.textureFaceVertex1 = new Int16Array(this.textureFaceCount);
        this.textureFaceVertex2 = new Int16Array(this.textureFaceCount);
        this.textureFaceVertex3 = new Int16Array(this.textureFaceCount);
        if (var30 > 0) {
            this.textureFaceScaleX = new Int32Array(this.textureFaceCount);
            this.textureFaceScaleY = new Int32Array(this.textureFaceCount);
            this.textureFaceScaleZ = new Int32Array(this.textureFaceCount);
            this.textureFaceRotation = new Int8Array(this.textureFaceCount);
            this.textureFaceDirection = new Int8Array(this.textureFaceCount);
            this.textureFaceSpeed = new Int8Array(this.textureFaceCount);
        }
        if (var31 > 0) {
            this.textureFaceTranslationU = new Int8Array(this.textureFaceCount);
            this.textureFaceTranslationV = new Int8Array(this.textureFaceCount);
        }
    }
    var2.setPos(var35);
    var3.setPos(var46);
    var4.setPos(var47);
    var5.setPos(var48);
    var6.setPos(var40);
    let var57 = 0;
    let var58 = 0;
    let var59 = 0;
    for (let var60 = 0; var60 < this.vertexCount; var60++) {
        const var61 = var2.g1();
        let var62 = 0;
        if ((var61 & 1) !== 0) {
            var62 = var3.method_308();
        }
        let var63 = 0;
        if ((var61 & 2) !== 0) {
            var63 = -var4.method_308();
        }
        let var64 = 0;
        if ((var61 & 4) !== 0) {
            var64 = var5.method_308();
        }
        var57 = this.vertexX[var60] = var57 + var62;
        var58 = this.vertexY[var60] = var58 + var63;
        var59 = this.vertexZ[var60] = var59 + var64;
        if (var21 === 1) {
            if (var14) {
                this.vertexLabels![var60] = var6.method_309();
            } else {
                this.vertexLabels![var60] = var6.g1();
                if (this.vertexLabels![var60] === 255) {
                    this.vertexLabels![var60] = field_5371;
                }
            }
        }
    }
    var2.setPos(var45);
    var3.setPos(var36);
    var4.setPos(var38);
    var5.setPos(var41);
    var6.setPos(var39);
    var7.setPos(var43);
    var8.setPos(var44);
    for (let var65 = 0; var65 < this.faceCount; var65++) {
        this.faceColour[var65] = var2.method_69();
        if (var11) {
            this.faceTypes![var65] = var3.g1();
        }
        if (var17 === 255) {
            this.facePriority![var65] = var4.g1();
        }
        if (var18 === 1) {
            this.faceTrans![var65] = var5.g1();
        }
        if (var19 === 1) {
            if (var15) {
                this.faceLabels![var65] = var6.method_309();
            } else {
                this.faceLabels![var65] = var6.g1();
                if (this.faceLabels![var65] === 255) {
                    this.faceLabels![var65] = -1;
                }
            }
        }
        if (var20 === 1) {
            this.faceMaterials![var65] = var7.method_69() - 1;
        }
        if (this.faceMapping !== undefined) {
            if (this.faceMaterials![var65] !== field_5374) {
                if (this.modelVersion >= 16) {
                    this.faceMapping[var65] = var8.method_306() - 1;
                } else {
                    this.faceMapping[var65] = var8.g1() - 1;
                }
            } else {
                this.faceMapping[var65] = field_5375;
            }
        }
    }
    this.vertexNormalCount = -1;
    var2.setPos(var42);
    var3.setPos(var37);
    let var66 = 0;
    let var67 = 0;
    let var68 = 0;
    let var69 = 0;
    for (let var70 = 0; var70 < this.faceCount; var70++) {
        const var71 = var3.g1();
        if (var71 === 1) {
            var66 = var2.method_308() + var69;
            var69 = var66;
            var67 = var2.method_308() + var69;
            var69 = var67;
            var68 = var2.method_308() + var69;
            var69 = var68;
            this.faceVertex1[var70] = var66;
            this.faceVertex2[var70] = var67;
            this.faceVertex3[var70] = var68;
            if (var66 > this.vertexNormalCount) {
                this.vertexNormalCount = var66;
            }
            if (var67 > this.vertexNormalCount) {
                this.vertexNormalCount = var67;
            }
            if (var68 > this.vertexNormalCount) {
                this.vertexNormalCount = var68;
            }
        } else if (var71 === 2) {
            var67 = var68;
            var68 = var2.method_308() + var69;
            var69 = var68;
            this.faceVertex1[var70] = var66;
            this.faceVertex2[var70] = var67;
            this.faceVertex3[var70] = var68;
            if (var68 > this.vertexNormalCount) {
                this.vertexNormalCount = var68;
            }
        } else if (var71 === 3) {
            var66 = var68;
            var68 = var2.method_308() + var69;
            var69 = var68;
            this.faceVertex1[var70] = var66;
            this.faceVertex2[var70] = var67;
            this.faceVertex3[var70] = var68;
            if (var68 > this.vertexNormalCount) {
                this.vertexNormalCount = var68;
            }
        } else if (var71 === 4) {
            const var72 = var66;
            var66 = var67;
            var67 = var72;
            var68 = var2.method_308() + var69;
            var69 = var68;
            this.faceVertex1[var70] = var66;
            this.faceVertex2[var70] = var67;
            this.faceVertex3[var70] = var68;
            if (var68 > this.vertexNormalCount) {
                this.vertexNormalCount = var68;
            }
        }
    }
    this.vertexNormalCount++;
    var2.setPos(var49);
    var3.setPos(var50);
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var54);
    var7.setPos(var55);
    for (let var73 = 0; var73 < this.textureFaceCount; var73++) {
        const var74 = this.textureFaceType![var73];
        if (var74 === 0) {
            this.textureFaceVertex1![var73] = var2.method_302();
            this.textureFaceVertex2![var73] = var2.method_302();
            this.textureFaceVertex3![var73] = var2.method_302();
        } else {
            this.textureFaceVertex1![var73] = var3.method_302();
            this.textureFaceVertex2![var73] = var3.method_302();
            this.textureFaceVertex3![var73] = var3.method_302();
            if (this.modelVersion < 15) {
                this.textureFaceScaleX![var73] = var4.method_69();
                if (this.modelVersion < 14) {
                    this.textureFaceScaleY![var73] = var4.method_69();
                } else {
                    this.textureFaceScaleY![var73] = var4.g3();
                }
                this.textureFaceScaleZ![var73] = var4.method_69();
            } else {
                this.textureFaceScaleX![var73] = var4.g3();
                this.textureFaceScaleY![var73] = var4.g3();
                this.textureFaceScaleZ![var73] = var4.g3();
            }
            this.textureFaceRotation![var73] = var5.g1();
            this.textureFaceDirection![var73] = var6.method_70();
            this.textureFaceSpeed![var73] = var7.method_70();
            if (var74 === 2) {
                this.textureFaceTranslationU![var73] = var7.method_70();
                this.textureFaceTranslationV![var73] = var7.method_70();
            }
        }
    }
    var2.setPos(var56);
    if (var12) {
        const var75 = var2.g1();
        if (var75 > 0) {
            this.particleEmitter = new Array<{
                field_1352: unknown;
                field_2573: number;
                field_2572: number;
                vertexA: number;
                vertexB: number | Int16Array | undefined;
                vertexC: number | Int16Array | undefined;
            }>(var75);
            for (let var76 = 0; var76 < var75; var76++) {
                const var77 = var2.method_69();
                const var78 = var2.method_69();
                let var79 = var17;
                if (var17 === 255) {
                    var79 = this.facePriority![var78];
                }
                this.particleEmitter[var76] = {
                    field_1352: var77,
                    field_2572: var78,
                    vertexA: this.faceVertex1[var78],
                    vertexB: this.faceVertex2[var78],
                    vertexC: this.faceVertex3[var78],
                    field_2573: var79
                };
            }
        }
        const var80 = var2.g1();
        if (var80 > 0) {
            this.particleEffector = new Array<{ field_2574: unknown; field_2575: number }>(var80);
            for (let var81 = 0; var81 < var80; var81++) {
                const var82 = var2.method_69();
                const var83 = var2.method_69();
                this.particleEffector[var81] = {
                    field_2574: var82,
                    field_2575: var83
                };
            }
        }
    }
    if (var13) {
        const var84 = var2.g1();
        if (var84 > 0) {
            this.billboard = new Array<{ field_1043: unknown; field_2576: number; field_1045: unknown; field_2577: number | undefined }>(
                var84
            );
            for (let var85 = 0; var85 < var84; var85++) {
                const var86 = var2.method_69();
                const var87 = var2.method_69();

                if (var16) {
                    var1 = var2.method_309();
                    if (var1 === -1) {
                        var1 = undefined;
                    }
                } else {
                    var1 = var2.g1();
                    if (var1 === 255) {
                        var1 = undefined;
                    }
                }
                const var88 = var2.method_70();
                this.billboard[var85] = {
                    field_1043: var86,
                    field_2576: var87,
                    field_2577: var1,
                    field_1045: var88
                };
            }
        }
    }
};

// 780 obf: bootstrap.bon.j
method_4440 = function initializeModel(
    this: Model,
    arg0:
        | {
              method_859: () => number;
              method_860: () => number;
              method_1874: () => number;
              method_886: () => number;
              method_1875: () => number;
              method_885: () => number;
              method_1876: () => boolean;
              method_883: () => boolean;
              method_1877: () => number;
              method_1878: () => boolean;
              method_1879: () => number | boolean;
              method_875: () => number | boolean;
              method_1880: () => number | boolean;
              method_1045: (arg0: number) => unknown;
              method_1046: (arg0: number) => number;
              method_1049: (arg0: number) => number | undefined;
              method_1051: (arg0: number) => unknown;
              method_1881: (arg0: number) => number;
              method_981: (arg0: number) => number;
              method_1882: (arg0: number) => number;
              method_876: (arg0: number) => number | undefined;
              method_884: (arg0: number) => number | undefined;
              method_872: (arg0: number, arg1: number) => number;
              method_1883: (arg0: number) => number;
              method_1884: (arg0: number, arg1: number) => number;
              method_1052: (arg0: number) => unknown;
              method_1885: (arg0: number) => number;
              method_1886: (arg0: number) => number;
              method_1887: (arg0: number) => unknown;
              method_882: (arg0: number) => number | undefined;
              method_1888: (arg0: number) => number;
              method_1889: (arg0: number) => number;
              method_1890: (arg0: number) => number;
              method_1891: (arg0: number) => number;
              method_1892: (arg0: number) => number;
              method_1893: (arg0: number) => number;
              method_1894: (arg0: number) => number;
              method_1895: (arg0: number) => number;
              method_1896: (arg0: number) => number;
              method_1897: (arg0: number) => number;
              method_1898: (arg0: number) => number;
              method_1899: (arg0: number) => number;
              method_865: (arg0: number) => number;
              method_866: (arg0: number) => number;
              method_867: (arg0: number) => number;
              method_870: (arg0: number) => number;
          }[]
        | undefined
): void {
    let var1: boolean | number = false;
    let var2 = false;
    let var3: boolean | number = false;
    let var4: boolean | number = false;
    let var5: boolean | number = false;
    let var6: boolean | number = false;
    let var7 = 0;
    let var8 = 0;
    let var9 = 0;
    this.modelPriority = undefined;
    for (let var10 = 0; var10 < arg0!.length; var10++) {
        const var11: {
            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jfu
            method_1874: () => number;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgz
            method_1875: () => number;

            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jet
            method_1876: () => unknown;

            // 780 obf: bootstrap._jez
            method_883: () => unknown;

            // 780 obf: bootstrap._jfd
            method_1877: () => number;

            // 780 obf: bootstrap._jfh
            method_1878: () => unknown;

            // 780 obf: bootstrap._jfe
            method_1879: () => number | boolean;

            // 780 obf: bootstrap._jfm
            method_875: () => number | boolean;

            // 780 obf: bootstrap._jfp
            method_1880: () => number | boolean;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => number;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jeu
            method_1881: (arg0: number) => number;

            // 780 obf: bootstrap._jfb
            method_981: (arg0: number) => number;

            // 780 obf: bootstrap._jfi
            method_1882: (arg0: number) => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => unknown;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => unknown;

            // 780 obf: bootstrap._jeq
            method_872: (arg0: number, arg1: number) => number;

            // 780 obf: bootstrap._jfg
            method_1883: (arg0: number) => number;

            // 780 obf: bootstrap._jgu
            method_1884: (arg0: number, arg1: number) => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgr
            method_1885: (arg0: number) => number;

            // 780 obf: bootstrap._jhb
            method_1886: (arg0: number) => number;

            // 780 obf: bootstrap._jha
            method_1887: (arg0: number) => unknown;

            // 780 obf: bootstrap._jff
            method_882: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfv
            method_1888: (arg0: number) => number;

            // 780 obf: bootstrap._jfw
            method_1889: (arg0: number) => unknown;

            // 780 obf: bootstrap._jfy
            method_1890: (arg0: number) => unknown;

            // 780 obf: bootstrap._jga
            method_1891: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgc
            method_1892: (arg0: number) => number;

            // 780 obf: bootstrap._jgd
            method_1893: (arg0: number) => number;

            // 780 obf: bootstrap._jgf
            method_1894: (arg0: number) => number;

            // 780 obf: bootstrap._jgl
            method_1895: (arg0: number) => number;

            // 780 obf: bootstrap._jgm
            method_1896: (arg0: number) => number;

            // 780 obf: bootstrap._jgh
            method_1897: (arg0: number) => number;

            // 780 obf: bootstrap._jgi
            method_1898: (arg0: number) => number;

            // 780 obf: bootstrap._jgk
            method_1899: (arg0: number) => number;

            // 780 obf: bootstrap._jed
            method_865: (arg0: number) => number;

            // 780 obf: bootstrap._jef
            method_866: (arg0: number) => number;

            // 780 obf: bootstrap._jeg
            method_867: (arg0: number) => number;

            // 780 obf: bootstrap._bcj
            method_870: (arg0: number) => number;
        } = arg0![var10];
        if (var11 !== null && var11 !== undefined) {
            this.vertexCount += var11.method_859();
            this.faceCount += var11.method_860();
            this.textureFaceCount += var11.method_1874();
            var7 += var11.method_886();
            var8 += var11.method_1875();
            var9 += var11.method_885();
            var1 = +var1 | +(var11.method_1876() as number);
            if (var11.method_883()) {
                var2 = true;
            } else {
                if (this.modelPriority === undefined) {
                    this.modelPriority = var11.method_1877();
                }
                if (this.modelPriority !== var11.method_1877()) {
                    var2 = true;
                }
            }
            var3 = +var3 | +(var11.method_1878() as number);
            var4 = +var4 | +var11.method_1879();
            var5 = +var5 | +var11.method_875();
            var6 = +var6 | +var11.method_1880();
        }
    }
    this.vertexX = new Int32Array(this.vertexCount);
    this.vertexY = new Int32Array(this.vertexCount);
    this.vertexZ = new Int32Array(this.vertexCount);
    this.vertexLabels = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.faceVertex1 = new Int16Array(this.faceCount);
    this.faceVertex2 = new Int16Array(this.faceCount);
    this.faceVertex3 = new Int16Array(this.faceCount);
    if (var1) {
        this.faceTypes = new Int8Array(this.faceCount);
    }
    if (var2) {
        this.facePriority = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.faceTrans = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.faceMapping = new Uint16Array(this.faceCount);
    }
    this.faceColour = new Uint16Array(this.faceCount);
    if (var5) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var6) {
        this.faceLabels = new Int32Array(this.faceCount);
    }
    this.faceSourceModel = new Int16Array(this.faceCount);
    if (this.textureFaceCount > 0) {
        this.textureFaceType = new Int8Array(this.textureFaceCount);
        this.textureFaceVertex1 = new Int16Array(this.textureFaceCount);
        this.textureFaceVertex2 = new Int16Array(this.textureFaceCount);
        this.textureFaceVertex3 = new Int16Array(this.textureFaceCount);
        this.textureFaceScaleX = new Int32Array(this.textureFaceCount);
        this.textureFaceScaleY = new Int32Array(this.textureFaceCount);
        this.textureFaceScaleZ = new Int32Array(this.textureFaceCount);
        this.textureFaceRotation = new Int8Array(this.textureFaceCount);
        this.textureFaceDirection = new Int8Array(this.textureFaceCount);
        this.textureFaceSpeed = new Int8Array(this.textureFaceCount);
        this.textureFaceTranslationU = new Int8Array(this.textureFaceCount);
        this.textureFaceTranslationV = new Int8Array(this.textureFaceCount);
    }
    if (var9 > 0) {
        this.billboard = new Array<{ field_1043: unknown; field_2576: number; field_1045: unknown; field_2577: number | undefined }>(var9);
    }
    if (var7 > 0) {
        this.particleEmitter = new Array<{
            field_1352: unknown;
            field_2573: number;
            field_2572: number;
            vertexA: number;
            vertexB: number | Int16Array | undefined;
            vertexC: number | Int16Array | undefined;
        }>(var7);
    }
    if (var8 > 0) {
        this.particleEffector = new Array<{ field_2574: unknown; field_2575: number }>(var8);
    }
    this.vertexCount = 0;
    this.faceCount = 0;
    this.textureFaceCount = 0;
    var7 = 0;
    var8 = 0;
    var9 = 0;
    for (let var12 = 0; var12 < arg0!.length; var12++) {
        const var13 = 1 << var12;
        const var14: {
            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jfu
            method_1874: () => number;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgz
            method_1875: () => number;

            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jet
            method_1876: () => boolean;

            // 780 obf: bootstrap._jez
            method_883: () => boolean;

            // 780 obf: bootstrap._jfd
            method_1877: () => number;

            // 780 obf: bootstrap._jfh
            method_1878: () => boolean;

            // 780 obf: bootstrap._jfe
            method_1879: () => number | boolean;

            // 780 obf: bootstrap._jfm
            method_875: () => number | boolean;

            // 780 obf: bootstrap._jfp
            method_1880: () => number | boolean;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => number;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jeu
            method_1881: (arg0: number) => number;

            // 780 obf: bootstrap._jfb
            method_981: (arg0: number) => number;

            // 780 obf: bootstrap._jfi
            method_1882: (arg0: number) => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._jeq
            method_872: (arg0: number, arg1: number) => number;

            // 780 obf: bootstrap._jfg
            method_1883: (arg0: number) => number;

            // 780 obf: bootstrap._jgu
            method_1884: (arg0: number, arg1: number) => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgr
            method_1885: (arg0: number) => number;

            // 780 obf: bootstrap._jhb
            method_1886: (arg0: number) => number;

            // 780 obf: bootstrap._jha
            method_1887: (arg0: number) => unknown;

            // 780 obf: bootstrap._jff
            method_882: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._jfv
            method_1888: (arg0: number) => number;

            // 780 obf: bootstrap._jfw
            method_1889: (arg0: number) => number;

            // 780 obf: bootstrap._jfy
            method_1890: (arg0: number) => number;

            // 780 obf: bootstrap._jga
            method_1891: (arg0: number) => number;

            // 780 obf: bootstrap._jgc
            method_1892: (arg0: number) => number;

            // 780 obf: bootstrap._jgd
            method_1893: (arg0: number) => number;

            // 780 obf: bootstrap._jgf
            method_1894: (arg0: number) => number;

            // 780 obf: bootstrap._jgl
            method_1895: (arg0: number) => number;

            // 780 obf: bootstrap._jgm
            method_1896: (arg0: number) => number;

            // 780 obf: bootstrap._jgh
            method_1897: (arg0: number) => number;

            // 780 obf: bootstrap._jgi
            method_1898: (arg0: number) => number;

            // 780 obf: bootstrap._jgk
            method_1899: (arg0: number) => number;

            // 780 obf: bootstrap._jed
            method_865: (arg0: number) => number;

            // 780 obf: bootstrap._jef
            method_866: (arg0: number) => number;

            // 780 obf: bootstrap._jeg
            method_867: (arg0: number) => number;

            // 780 obf: bootstrap._bcj
            method_870: (arg0: number) => number;
        } = arg0![var12];
        if (var14 !== null && var14 !== undefined) {
            const var15 = var14.method_885();
            for (let var16 = 0; var16 < var15; var16++) {
                this.billboard![var9++] = {
                    field_1043: var14.method_1045(var16),
                    field_2576: var14.method_1046(var16) + this.faceCount,
                    field_2577: var14.method_1049(var16),
                    field_1045: var14.method_1051(var16)
                };
            }
            const var17 = var14.method_860();
            for (let var18 = 0; var18 < var17; var18++) {
                if (var1) {
                    if (var14.method_1876()) {
                        this.faceTypes![this.faceCount] = var14.method_1881(var18);
                    }
                }
                if (var2) {
                    if (var14.method_883()) {
                        this.facePriority![this.faceCount] = var14.method_981(var18);
                    } else {
                        this.facePriority![this.faceCount] = var14.method_1877();
                    }
                }
                if (var3) {
                    if (var14.method_1878()) {
                        this.faceTrans![this.faceCount] = var14.method_1882(var18);
                    } else {
                        this.faceTrans![this.faceCount] = 0;
                    }
                }
                if (var5) {
                    if (var14.method_875() && var14.method_876(var18) !== undefined) {
                        this.faceMaterials![this.faceCount] = var14.method_876(var18) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_5374;
                    }
                }
                if (var6) {
                    if (var14.method_1880() && var14.method_884(var18) !== undefined) {
                        this.faceLabels![this.faceCount] = var14.method_884(var18) as number;
                    } else {
                        this.faceLabels![this.faceCount] = field_5372;
                    }
                }
                let var19 = var14.method_872(var18, 0);
                if (var19 === undefined) {
                    var19 = field_5376;
                }
                this.faceVertex1[this.faceCount] = method_4443.call(this, var14, var19, var13);
                var19 = var14.method_872(var18, 1);
                if (var19 === undefined) {
                    var19 = field_5376;
                }
                this.faceVertex2[this.faceCount] = method_4443.call(this, var14, var19, var13);
                var19 = var14.method_872(var18, 2);
                if (var19 === undefined) {
                    var19 = field_5376;
                }
                this.faceVertex3[this.faceCount] = method_4443.call(this, var14, var19, var13);
                this.faceSourceModel[this.faceCount] = var13;
                this.faceColour[this.faceCount] = var14.method_1883(var18);
                this.faceCount++;
            }
            const var20 = var14.method_886();
            for (let var21 = 0; var21 < var20; var21++) {
                const var22 = method_4443.call(this, var14, var14.method_1884(var21, 0), var13);
                const var23 = method_4443.call(this, var14, var14.method_1884(var21, 1), var13);
                const var24 = method_4443.call(this, var14, var14.method_1884(var21, 2), var13);
                (this.particleEmitter![var7] as
                    | {
                          field_1352: unknown;
                          field_2573: number;
                          field_2572: number;
                          vertexA: number;
                          vertexB: number | Int16Array | undefined;
                          vertexC: number | Int16Array | undefined;
                      }
                    | { field_1352: unknown; vertexA: number; vertexB: number; vertexC: number; field_2573: number }) = {
                    field_1352: var14.method_1052(var21),
                    vertexA: var22,
                    vertexB: var23,
                    vertexC: var24,
                    field_2573: var14.method_1885(var21)
                };
                var7++;
            }
            const var25 = var14.method_1875();
            for (let var26 = 0; var26 < var25; var26++) {
                const var27 = method_4443.call(this, var14, var14.method_1886(var26), var13);
                this.particleEffector![var8++] = {
                    field_2574: var14.method_1887(var26),
                    field_2575: var27
                };
                var8++;
            }
        }
    }
    let var28 = 0;
    this.vertexNormalCount = this.vertexCount;
    for (let var29 = 0; var29 < arg0!.length; var29++) {
        const var30 = 1 << var29;
        const var31: {
            // 780 obf: bootstrap._jec
            method_859: () => number;

            // 780 obf: bootstrap._jep
            method_860: () => number;

            // 780 obf: bootstrap._jfu
            method_1874: () => number;

            // 780 obf: bootstrap._jgo
            method_886: () => number;

            // 780 obf: bootstrap._jgz
            method_1875: () => number;

            // 780 obf: bootstrap._fvf
            method_885: () => number;

            // 780 obf: bootstrap._jet
            method_1876: () => boolean;

            // 780 obf: bootstrap._jez
            method_883: () => boolean;

            // 780 obf: bootstrap._jfd
            method_1877: () => number;

            // 780 obf: bootstrap._jfh
            method_1878: () => boolean;

            // 780 obf: bootstrap._jfe
            method_1879: () => number | boolean;

            // 780 obf: bootstrap._jfm
            method_875: () => number | boolean;

            // 780 obf: bootstrap._jfp
            method_1880: () => number | boolean;

            // 780 obf: bootstrap._jhc
            method_1045: (arg0: number) => unknown;

            // 780 obf: bootstrap._jhd
            method_1046: (arg0: number) => number;

            // 780 obf: bootstrap._jhm
            method_1049: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._jhh
            method_1051: (arg0: number) => unknown;

            // 780 obf: bootstrap._jeu
            method_1881: (arg0: number) => number;

            // 780 obf: bootstrap._jfb
            method_981: (arg0: number) => number;

            // 780 obf: bootstrap._jfi
            method_1882: (arg0: number) => number;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._jeq
            method_872: (arg0: number, arg1: number) => number;

            // 780 obf: bootstrap._jfg
            method_1883: (arg0: number) => number;

            // 780 obf: bootstrap._jgu
            method_1884: (arg0: number, arg1: number) => number;

            // 780 obf: bootstrap._jgp
            method_1052: (arg0: number) => unknown;

            // 780 obf: bootstrap._jgr
            method_1885: (arg0: number) => number;

            // 780 obf: bootstrap._jhb
            method_1886: (arg0: number) => number;

            // 780 obf: bootstrap._jha
            method_1887: (arg0: number) => unknown;

            // 780 obf: bootstrap._jff
            method_882: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._jfv
            method_1888: (arg0: number) => number;

            // 780 obf: bootstrap._jfw
            method_1889: (arg0: number) => number;

            // 780 obf: bootstrap._jfy
            method_1890: (arg0: number) => number;

            // 780 obf: bootstrap._jga
            method_1891: (arg0: number) => number;

            // 780 obf: bootstrap._jgc
            method_1892: (arg0: number) => number;

            // 780 obf: bootstrap._jgd
            method_1893: (arg0: number) => number;

            // 780 obf: bootstrap._jgf
            method_1894: (arg0: number) => number;

            // 780 obf: bootstrap._jgl
            method_1895: (arg0: number) => number;

            // 780 obf: bootstrap._jgm
            method_1896: (arg0: number) => number;

            // 780 obf: bootstrap._jgh
            method_1897: (arg0: number) => number;

            // 780 obf: bootstrap._jgi
            method_1898: (arg0: number) => number;

            // 780 obf: bootstrap._jgk
            method_1899: (arg0: number) => number;

            // 780 obf: bootstrap._jed
            method_865: (arg0: number) => number;

            // 780 obf: bootstrap._jef
            method_866: (arg0: number) => number;

            // 780 obf: bootstrap._jeg
            method_867: (arg0: number) => number;

            // 780 obf: bootstrap._bcj
            method_870: (arg0: number) => number;
        } = arg0![var29];
        if (var31 !== null && var31 !== undefined) {
            if (var4) {
                const var32 = var31.method_860();
                for (let var33 = 0; var33 < var32; var33++) {
                    if (var31.method_1879() && var31.method_882(var33) !== undefined) {
                        this.faceMapping![var28++] = (var31.method_882(var33) as number) + this.textureFaceCount;
                    } else {
                        this.faceMapping![var28++] = field_5375;
                    }
                }
            }
            const var34 = var31.method_1874();
            for (let var35 = 0; var35 < var34; var35++) {
                const var36 = (this.textureFaceType![this.textureFaceCount] = var31.method_1888(var35));
                if (var36 === 0) {
                    this.textureFaceVertex1![this.textureFaceCount] = method_4443.call(this, var31, var31.method_1889(var35), var30);
                    this.textureFaceVertex2![this.textureFaceCount] = method_4443.call(this, var31, var31.method_1890(var35), var30);
                    this.textureFaceVertex3![this.textureFaceCount] = method_4443.call(this, var31, var31.method_1891(var35), var30);
                }
                if (var36 >= 1 && var36 <= 3) {
                    this.textureFaceVertex1![this.textureFaceCount] = var31.method_1889(var35);
                    this.textureFaceVertex2![this.textureFaceCount] = var31.method_1890(var35);
                    this.textureFaceVertex3![this.textureFaceCount] = var31.method_1891(var35);
                    this.textureFaceScaleX![this.textureFaceCount] = var31.method_1892(var35);
                    this.textureFaceScaleY![this.textureFaceCount] = var31.method_1893(var35);
                    this.textureFaceScaleZ![this.textureFaceCount] = var31.method_1894(var35);
                    this.textureFaceRotation![this.textureFaceCount] = var31.method_1895(var35);
                    this.textureFaceDirection![this.textureFaceCount] = var31.method_1896(var35);
                    this.textureFaceSpeed![this.textureFaceCount] = var31.method_1897(var35);
                }
                if (var36 === 2) {
                    this.textureFaceTranslationU![this.textureFaceCount] = var31.method_1898(var35);
                    this.textureFaceTranslationV![this.textureFaceCount] = var31.method_1899(var35);
                }
                this.textureFaceCount++;
            }
        }
    }
};

// 780 obf: bootstrap.bon.I
const method_4443 = function initializeModel(
    this: Model,
    arg0: {
        method_865: (arg0: number) => number;
        method_866: (arg0: number) => number;
        method_867: (arg0: number) => number;
        method_870: (arg0: number) => number;
    },
    arg1: number,
    arg2: number
): number {
    const var1 = arg0.method_865(arg1);
    const var2 = arg0.method_866(arg1);
    const var3 = arg0.method_867(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.vertexX![var4] && var2 === this.vertexY![var4] && var3 === this.vertexZ![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.vertexX![this.vertexCount] = var1;
    this.vertexY![this.vertexCount] = var2;
    this.vertexZ![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_870(arg1);
    if (var5 === undefined) {
        var5 = field_5371;
    }
    this.vertexLabels![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 780 obf: bootstrap.bon.i
method_4441 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.faceMapping !== undefined) {
        const var2 = new Array<number>(this.textureFaceCount);
        const var3 = new Array<number>(this.textureFaceCount);
        const var4 = new Array<number>(this.textureFaceCount);
        const var5 = new Array<number>(this.textureFaceCount);
        const var6 = new Array<number>(this.textureFaceCount);
        const var7 = new Array<number>(this.textureFaceCount);
        for (let var8 = 0; var8 < this.textureFaceCount; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.faceMapping[var9] !== field_5375) {
                const var10 = this.faceMapping[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.faceVertex1![var9];
                    } else if (var11 === 1) {
                        var1 = (this.faceVertex2 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[var9];
                    } else {
                        var1 = (this.faceVertex3 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[var9];
                    }

                    const var12 = this.vertexX![var1];
                    const var13 = -this.vertexY![var1];
                    const var14 = this.vertexZ![var1];
                    if (var12 < var2[var10]) {
                        var2[var10] = var12;
                    }
                    if (var12 > var3[var10]) {
                        var3[var10] = var12;
                    }
                    if (var13 < var4[var10]) {
                        var4[var10] = var13;
                    }
                    if (var13 > var5[var10]) {
                        var5[var10] = var13;
                    }
                    if (var14 < var6[var10]) {
                        var6[var10] = var14;
                    }
                    if (var14 > var7[var10]) {
                        var7[var10] = var14;
                    }
                }
            }
        }
        this.field_2581 = new Array<Float32Array>(this.textureFaceCount);
        this.field_2582 = new Array<Float32Array>(this.textureFaceCount);
        for (let var15 = 0; var15 < this.textureFaceCount; var15++) {
            const var16 = this.textureFaceType![var15];
            if (var16 > 0) {
                this.field_2581[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.textureFaceScaleX![var15];
                    if (var17 === 0) {
                        field_5384[0] = 1;
                        field_5384[2] = 1;
                    } else if (var17 > 0) {
                        field_5384[0] = 1;
                        field_5384[2] = var17 / 1024;
                    } else {
                        field_5384[2] = 1;
                        field_5384[0] = -var17 / 1024;
                    }

                    field_5384[1] = 64 / this.textureFaceScaleY![var15];
                } else if (var16 === 2) {
                    field_5384[0] = 64 / this.textureFaceScaleX![var15];
                    field_5384[1] = 64 / this.textureFaceScaleY![var15];
                    field_5384[2] = 64 / this.textureFaceScaleZ![var15];
                } else {
                    field_5384[0] = this.textureFaceScaleX![var15] / 1024;
                    field_5384[1] = this.textureFaceScaleY![var15] / 1024;
                    field_5384[2] = this.textureFaceScaleZ![var15] / 1024;
                }

                const var18 = (this.textureFaceRotation![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_5388[0] = var19;
                field_5388[1] = 0;
                field_5388[2] = var20;
                field_5388[3] = 0;
                field_5388[4] = 1;
                field_5388[5] = 0;
                field_5388[6] = -var20;
                field_5388[7] = 0;
                field_5388[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.textureFaceVertex2![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.textureFaceVertex1![var15] * this.textureFaceVertex1![var15] +
                        this.textureFaceVertex3![var15] * this.textureFaceVertex3![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_5388, field_5389);
                } else {
                    if (var24 != 0) {
                        var21 = -this.textureFaceVertex3![var15] / var24;
                        var22 = this.textureFaceVertex1![var15] / var24;
                    }
                    field_5387[0] = var19 + var21 * var21 * var23;
                    field_5387[1] = var22 * var20;
                    field_5387[2] = var22 * var21 * var23;
                    field_5387[3] = -var22 * var20;
                    field_5387[4] = var19;
                    field_5387[5] = var21 * var20;
                    field_5387[6] = var21 * var22 * var23;
                    field_5387[7] = -var21 * var20;
                    field_5387[8] = var19 + var22 * var22 * var23;
                    field_5389[0] = field_5388[0] * field_5387[0] + field_5388[1] * field_5387[3] + field_5388[2] * field_5387[6];
                    field_5389[1] = field_5388[0] * field_5387[1] + field_5388[1] * field_5387[4] + field_5388[2] * field_5387[7];
                    field_5389[2] = field_5388[0] * field_5387[2] + field_5388[1] * field_5387[5] + field_5388[2] * field_5387[8];
                    field_5389[3] = field_5388[3] * field_5387[0] + field_5388[4] * field_5387[3] + field_5388[5] * field_5387[6];
                    field_5389[4] = field_5388[3] * field_5387[1] + field_5388[4] * field_5387[4] + field_5388[5] * field_5387[7];
                    field_5389[5] = field_5388[3] * field_5387[2] + field_5388[4] * field_5387[5] + field_5388[5] * field_5387[8];
                    field_5389[6] = field_5388[6] * field_5387[0] + field_5388[7] * field_5387[3] + field_5388[8] * field_5387[6];
                    field_5389[7] = field_5388[6] * field_5387[1] + field_5388[7] * field_5387[4] + field_5388[8] * field_5387[7];
                    field_5389[8] = field_5388[6] * field_5387[2] + field_5388[7] * field_5387[5] + field_5388[8] * field_5387[8];
                }
                field_5389[0] *= field_5384[0];
                field_5389[1] *= field_5384[0];
                field_5389[2] *= field_5384[0];
                field_5389[3] *= field_5384[1];
                field_5389[4] *= field_5384[1];
                field_5389[5] *= field_5384[1];
                field_5389[6] *= field_5384[2];
                field_5389[7] *= field_5384[2];
                field_5389[8] *= field_5384[2];
                mat3_.method_36(field_5389);
                this.field_2582[var15] = mat3_.method_37(field_5389);
            }
        }
    }
};

// 780 obf: bootstrap.bon.C
method_4442 = function initializeModel(this: Model): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.faceUVs = new Float32Array(this.faceCount * 6);
    this.field_2570 = new Uint8Array(this.faceCount);
    this.field_2571 = new Uint8Array(this.faceCount);

    for (let var4 = 0; var4 < this.faceCount; var4++) {
        let var5 = 0;
        let var6 = 0;
        let var7 = 0;
        let var8 = 0;
        let var9 = 0;
        let var10 = 0;
        let var11 = 0;
        let var12 = 0;
        let var13 = 0;
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_5374) {
            let var14 = field_5375;
            if (this.faceMapping !== undefined) {
                var14 = this.faceMapping[var4];
            }
            if (var14 === field_5375) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var11 = 1;
                var9 = 0;
                var10 = 0;
                var12 = 2;
            } else {
                const var15 = this.textureFaceType![var14];
                if (var15 === 0) {
                    var1 = this.faceVertex1![var4];
                    var2 = (this.faceVertex2 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[var4];
                    var3 = (this.faceVertex3 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[var4];
                    const var16 = this.textureFaceVertex1![var14];
                    const var17 = this.textureFaceVertex2![var14];
                    const var18 = this.textureFaceVertex3![var14];
                    const var19 = this.vertexX![var16];
                    const var20 = this.vertexY![var16];
                    const var21 = this.vertexZ![var16];
                    const var22 = this.vertexX![var17] - var19;
                    const var23 = this.vertexY![var17] - var20;
                    const var24 = this.vertexZ![var17] - var21;
                    const var25 = this.vertexX![var18] - var19;
                    const var26 = this.vertexY![var18] - var20;
                    const var27 = this.vertexZ![var18] - var21;
                    const var28 = this.vertexX![var1] - var19;
                    const var29 = this.vertexY![var1] - var20;
                    const var30 = this.vertexZ![var1] - var21;
                    const var31 = this.vertexX![var2] - var19;
                    const var32 = this.vertexY![var2] - var20;
                    const var33 = this.vertexZ![var2] - var21;
                    const var34 = this.vertexX![var3] - var19;
                    const var35 = this.vertexY![var3] - var20;
                    const var36 = this.vertexZ![var3] - var21;
                    const var37 = var23 * var27 - var24 * var26;
                    const var38 = var24 * var25 - var22 * var27;
                    const var39 = var22 * var26 - var23 * var25;
                    let var40 = var26 * var39 - var27 * var38;
                    let var41 = var27 * var37 - var25 * var39;
                    let var42 = var25 * var38 - var26 * var37;
                    let var43 = 1 / (var40 * var22 + var41 * var23 + var42 * var24);
                    var5 = (var40 * var28 + var41 * var29 + var42 * var30) * var43;
                    var7 = (var40 * var31 + var41 * var32 + var42 * var33) * var43;
                    var9 = (var40 * var34 + var41 * var35 + var42 * var36) * var43;
                    var40 = var23 * var39 - var24 * var38;
                    var41 = var24 * var37 - var22 * var39;
                    var42 = var22 * var38 - var23 * var37;
                    var43 = 1 / (var40 * var25 + var41 * var26 + var42 * var27);
                    var6 = (var40 * var28 + var41 * var29 + var42 * var30) * var43;
                    var8 = (var40 * var31 + var41 * var32 + var42 * var33) * var43;
                    var10 = (var40 * var34 + var41 * var35 + var42 * var36) * var43;
                } else {
                    var1 = this.faceVertex1![var4];
                    var2 = (this.faceVertex2 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[var4];
                    var3 = (this.faceVertex3 as (number | Int16Array<ArrayBufferLike> | undefined) & number[])[var4];
                    field_5377[0] = this.vertexX![var1];
                    field_5377[1] = -this.vertexY![var1];
                    field_5377[2] = this.vertexZ![var1];
                    field_5378[0] = this.vertexX![var2];
                    field_5378[1] = -this.vertexY![var2];
                    field_5378[2] = this.vertexZ![var2];
                    field_5379[0] = this.vertexX![var3];
                    field_5379[1] = -this.vertexY![var3];
                    field_5379[2] = this.vertexZ![var3];
                    const var44 = this.field_2581![var14];
                    const var45 = this.field_2582![var14];
                    const var46 = this.textureFaceDirection![var14];
                    const var47 = this.textureFaceSpeed![var14] / 256;
                    if (var15 === 1) {
                        const var48 = this.textureFaceScaleZ![var14] / 1024;
                        let var49: {
                            // 780 obf: bootstrap.u
                            u: number;
                            // 780 obf: bootstrap._jhv
                            field_1033: number;
                        } = method_4445(field_5377, var44, var45, var48, var46, var47);
                        var5 = var49.u;
                        var6 = var49.field_1033;
                        var49 = method_4445(field_5378, var44, var45, var48, var46, var47);
                        var7 = var49.u;
                        var8 = var49.field_1033;
                        var49 = method_4445(field_5379, var44, var45, var48, var46, var47);
                        var9 = var49.u;
                        var10 = var49.field_1033;
                        const var50 = var48 / 2;
                        if ((var46 & 1) === 0) {
                            if (var7 - var5 > var50) {
                                var7 -= var48;
                                var11 = 1;
                            } else if (var5 - var7 > var50) {
                                var7 += var48;
                                var11 = 2;
                            }

                            if (var9 - var5 > var50) {
                                var9 -= var48;
                                var12 = 1;
                            } else if (var5 - var9 > var50) {
                                var9 += var48;
                                var12 = 2;
                            }
                        } else {
                            if (var8 - var6 > var50) {
                                var8 -= var48;
                                var11 = 1;
                            } else if (var6 - var8 > var50) {
                                var8 += var48;
                                var11 = 2;
                            }

                            if (var10 - var6 > var50) {
                                var10 -= var48;
                                var12 = 1;
                            } else if (var6 - var10 > var50) {
                                var10 += var48;
                                var12 = 2;
                            }
                        }
                    } else if (var15 === 2) {
                        const var51 = this.textureFaceTranslationU![var14] / 256;
                        const var52 = this.textureFaceTranslationV![var14] / 256;
                        (
                            vec3.method_23 as ((arg0: typeof field_5378, arg1: typeof field_5377, arg2: typeof field_5380) => number[]) &
                                typeof vec3.method_23
                        )(field_5378, field_5377, field_5380);
                        (
                            vec3.method_23 as ((arg0: typeof field_5379, arg1: typeof field_5377, arg2: typeof field_5381) => number[]) &
                                typeof vec3.method_23
                        )(field_5379, field_5377, field_5381);
                        (
                            vec3.method_26 as ((arg0: typeof field_5381, arg1: typeof field_5380, arg2: typeof field_5382) => number[]) &
                                typeof vec3.method_26
                        )(field_5381, field_5380, field_5382);
                        mat4.method_38(var45, field_5382, field_5383);
                        field_5384[0] = 1 / (64 / this.textureFaceScaleX![var14]);
                        field_5384[1] = 1 / (64 / this.textureFaceScaleY![var14]);
                        field_5384[2] = 1 / (64 / this.textureFaceScaleZ![var14]);
                        (vec3.method_24 as ((arg0: typeof field_5383, arg1: typeof field_5384) => number[]) & typeof vec3.method_24)(
                            field_5383,
                            field_5384
                        );
                        var13 = method_4446(field_5383);
                        let var53: {
                            // 780 obf: bootstrap.u
                            u: number;
                            // 780 obf: bootstrap._jhv
                            field_1033: number;
                        } = method_4447(field_5377, var44, var13, var45, var46, var47, var51, var52);
                        var5 = var53.u;
                        var6 = var53.field_1033;
                        var53 = method_4447(field_5378, var44, var13, var45, var46, var47, var51, var52);
                        var7 = var53.u;
                        var8 = var53.field_1033;
                        var53 = method_4447(field_5379, var44, var13, var45, var46, var47, var51, var52);
                        var9 = var53.u;
                        var10 = var53.field_1033;
                        var11 = 10 + var13;
                    } else if (var15 === 3) {
                        let var54: {
                            // 780 obf: bootstrap.u
                            u: number;
                            // 780 obf: bootstrap._jhv
                            field_1033: number;
                        } = method_4444(field_5377, var44, var45, var46, var47);
                        var5 = var54.u;
                        var6 = var54.field_1033;
                        var54 = method_4444(field_5378, var44, var45, var46, var47);
                        var7 = var54.u;
                        var8 = var54.field_1033;
                        var54 = method_4444(field_5379, var44, var45, var46, var47);
                        var9 = var54.u;
                        var10 = var54.field_1033;
                        if ((var46 & 1) === 0) {
                            if (var7 - var5 > 0.5) {
                                var7 -= 1;
                                var11 = 1;
                            } else if (var5 - var7 > 0.5) {
                                var7 += 1;
                                var11 = 2;
                            }

                            if (var9 - var5 > 0.5) {
                                var9 -= 1;
                                var12 = 1;
                            } else if (var5 - var9 > 0.5) {
                                var9 += 1;
                                var12 = 2;
                            }
                        } else {
                            if (var8 - var6 > 0.5) {
                                var8 -= 1;
                                var11 = 1;
                            } else if (var6 - var8 > 0.5) {
                                var8 += 1;
                                var11 = 2;
                            }

                            if (var10 - var6 > 0.5) {
                                var10 -= 1;
                                var12 = 1;
                            } else if (var6 - var10 > 0.5) {
                                var10 += 1;
                                var12 = 2;
                            }
                        }
                    }
                }
            }
        }
        this.faceUVs[var4 * 6] = var5;
        this.faceUVs[var4 * 6 + 1] = var7;
        this.faceUVs[var4 * 6 + 2] = var9;
        this.faceUVs[var4 * 6 + 3] = var6;
        this.faceUVs[var4 * 6 + 4] = var8;
        this.faceUVs[var4 * 6 + 5] = var10;
        this.field_2570[var4] = var11;
        this.field_2571[var4] = var12;
    }
};

// 780 obf: bootstrap.bon.n
const method_4444 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
    (vec3.method_23 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(arg0, arg1);
    mat4.method_38(arg2, arg0);
    (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
    let var1 = Math.atan2(arg0[0], arg0[2]) / (Math.PI * 2) + 0.5;
    let var2 = Math.asin(arg0[1]) / Math.PI + 0.5 + arg4;
    if (arg3 === 1) {
        const var3 = var1;
        var1 = -var2;
        var2 = var3;
    } else if (arg3 === 2) {
        var1 = -var1;
        var2 = -var2;
    } else if (arg3 === 3) {
        const var4 = var1;
        var1 = var2;
        var2 = -var4;
    }

    return {
        u: var1,
        field_1033: var2
    };
};

// 780 obf: bootstrap.bon.p
const method_4445 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
    (vec3.method_23 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(arg0, arg1);
    mat4.method_38(arg2, arg0);
    let var1 = Math.atan2(arg0[0], arg0[2]) / (Math.PI * 2) + 0.5;
    if (arg3 !== 1) {
        var1 *= arg3;
    }
    let var2 = arg0[1] + 0.5 + arg5;
    if (arg4 === 1) {
        const var3 = var1;
        var1 = -var2;
        var2 = var3;
    } else if (arg4 === 2) {
        var1 = -var1;
        var2 = -var2;
    } else if (arg4 === 3) {
        const var4 = var1;
        var1 = var2;
        var2 = -var4;
    }

    return {
        u: var1,
        field_1033: var2
    };
};

// 780 obf: bootstrap.bon.z
const method_4446 = (arg0: Float32Array) => {
    const var1 = arg0[0] < 0 ? -arg0[0] : arg0[0];
    const var2 = arg0[1] < 0 ? -arg0[1] : arg0[1];
    const var3 = arg0[2] < 0 ? -arg0[2] : arg0[2];
    if (var2 > var1 && var2 > var3) {
        if (arg0[1] < 0) {
            return 0;
        } else {
            return 1;
        }
    } else if (var3 > var1 && var3 > var2) {
        if (arg0[2] > 0) {
            return 2;
        } else {
            return 3;
        }
    } else if (arg0[0] > 0) {
        return 4;
    } else {
        return 5;
    }
};

// 780 obf: bootstrap.bon.k
const method_4447 = (
    arg0: Float32Array,
    arg1: Float32Array,
    arg2: number,
    arg3: Float32Array,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number
) => {
    (vec3.method_23 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(arg0, arg1);
    mat4.method_38(arg3, arg0);
    let var1: number;
    let var2: number;
    if (arg2 === 0) {
        var1 = arg0[0] + arg5 + 0.5;
        var2 = -arg0[2] + arg7 + 0.5;
    } else if (arg2 === 1) {
        var1 = arg0[0] + arg5 + 0.5;
        var2 = arg0[2] + arg7 + 0.5;
    } else if (arg2 === 2) {
        var1 = arg0[0] + arg5 + 0.5;
        var2 = -arg0[1] + arg6 + 0.5;
    } else if (arg2 === 3) {
        var1 = -arg0[0] + arg5 + 0.5;
        var2 = -arg0[1] + arg6 + 0.5;
    } else if (arg2 === 4) {
        var1 = -arg0[2] + arg7 + 0.5;
        var2 = -arg0[1] + arg6 + 0.5;
    } else {
        var1 = arg0[2] + arg7 + 0.5;
        var2 = -arg0[1] + arg6 + 0.5;
    }

    if (arg4 === 1) {
        const var3 = var1;
        var1 = -var2;
        var2 = var3;
    } else if (arg4 === 2) {
        var1 = -var1;
        var2 = -var2;
    } else if (arg4 == 3) {
        const var4 = var1;
        var1 = var2;
        var2 = -var4;
    }

    return {
        u: var1,
        field_1033: var2
    };
};

// 780 obf: bootstrap.bon
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: (Model | null)[],
        arg2?: {
            // 780 obf: bootstrap._jav
            modelVersion: number;
            // 780 obf: bootstrap._jaw
            vertexCount: number;
            // 780 obf: bootstrap._jay
            vertexNormalCount: number;
            // 780 obf: bootstrap._jaz
            vertexX: Int32Array;
            // 780 obf: bootstrap._jbb
            vertexY: Int32Array;
            // 780 obf: bootstrap._jbc
            vertexZ: Int32Array;
            // 780 obf: bootstrap._jbd
            vertexLabels: Int32Array | undefined;
            // 780 obf: bootstrap._jbe
            labelVertices: Int32Array[];
            // 780 obf: bootstrap._jbg
            vertexSource: Int16Array | undefined;
            // 780 obf: bootstrap._bnv
            faceCount: number;
            // 780 obf: bootstrap._jbi
            faceVertex1: Int16Array | undefined;
            // 780 obf: bootstrap._jbk
            faceVertex2: Int16Array | undefined;
            // 780 obf: bootstrap._jbl
            faceVertex3: Int16Array | undefined;
            // 780 obf: bootstrap._jbn
            faceTypes: Int8Array | undefined;
            // 780 obf: bootstrap._jbp
            facePriority: Int8Array | undefined;
            // 780 obf: bootstrap._jbr
            modelPriority: number | undefined;
            // 780 obf: bootstrap._jbt
            faceMapping: Uint16Array | undefined;
            // 780 obf: bootstrap._jbu
            faceColour: Uint16Array | undefined;
            // 780 obf: bootstrap._jbw
            faceTrans: Int8Array | undefined;
            // 780 obf: bootstrap._iqw
            faceAmbient: number;
            // 780 obf: bootstrap._jby
            faceMaterials: Uint16Array | undefined;
            // 780 obf: bootstrap._jbz
            faceLabels: Int32Array | undefined;
            // 780 obf: bootstrap._jcb
            faceSourceModel: Int16Array | undefined;
            // 780 obf: bootstrap._jcd
            faceUVs: Float32Array | undefined;
            // 780 obf: bootstrap._jce
            field_2570: Uint8Array | undefined;
            // 780 obf: bootstrap._jcf
            field_2571: Uint8Array | undefined;
            // 780 obf: bootstrap._jch
            textureFaceCount: number;
            // 780 obf: bootstrap._jci
            textureFaceType: Int8Array | undefined;
            // 780 obf: bootstrap._jck
            textureFaceVertex1: Int16Array | undefined;
            // 780 obf: bootstrap._jcl
            textureFaceVertex2: Int16Array | undefined;
            // 780 obf: bootstrap._jcn
            textureFaceVertex3: Int16Array | undefined;
            // 780 obf: bootstrap._jcp
            textureFaceScaleX: Int32Array | undefined;
            // 780 obf: bootstrap._jcr
            textureFaceScaleY: Int32Array | undefined;
            // 780 obf: bootstrap._jct
            textureFaceScaleZ: Int32Array | undefined;
            // 780 obf: bootstrap._jcu
            textureFaceSpeed: Int8Array | undefined;
            // 780 obf: bootstrap._jcy
            textureFaceTranslationU: Int8Array | undefined;
            // 780 obf: bootstrap._jda
            textureFaceTranslationV: Int8Array | undefined;
            // 780 obf: bootstrap._jdc
            textureFaceRotation: Int8Array | undefined;
            // 780 obf: bootstrap._jde
            textureFaceDirection: Int8Array | undefined;
            // 780 obf: bootstrap._jdk
            particleEmitter: {
                field_1352: unknown;
                field_2572: number;
                vertexA: number;
                vertexB: number | Int16Array | undefined;
                vertexC: number | Int16Array | undefined;
                field_2573: number;
            }[];
            // 780 obf: bootstrap._jdl
            particleEffector: { field_2574: unknown; field_2575: number }[];
            // 780 obf: bootstrap._jdn
            billboard: { field_1043: unknown; field_2576: number; field_2577: number | undefined; field_1045: unknown }[];
        },
        arg3?: Packet
    ): Model;
    readonly prototype: Model;
};
