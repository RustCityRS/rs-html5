import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 831 obf: bootstrap.bwa
export type Model = ModelImpl;
// 831 obf: bootstrap.bwa.y
let method_4634: (this: Model) => void;
// 831 obf: bootstrap.bwa.M
let method_4635: (this: Model, arg0: Packet | undefined) => void;
// 831 obf: bootstrap.bwa.m
let method_4636: (
    this: Model,
    arg0:
        | {
              method_304: () => number;
              method_305: () => number;
              method_1547: () => number;
              textureVertexCount: number;
              method_331: () => number;
              method_1548: () => number;
              method_330: () => number;
              method_1549: () => unknown;
              method_328: () => unknown;
              method_1550: () => number;
              method_1551: () => unknown;
              method_1552: () => unknown;
              method_320: () => number | boolean;
              method_1553: () => number | boolean;
              vertexCount: number;
              method_1011: (arg0: number) => unknown;
              method_1012: (arg0: number) => number;
              method_1015: (arg0: number) => unknown;
              method_1017: (arg0: number) => unknown;
              faceCount: number;
              faceVertex1: number[];
              faceVertex2: number[];
              faceVertex3: number[];
              vertexX: number[];
              vertexY: number[];
              vertexZ: number[];
              vertexTextureVertex: number[];
              u: number[];
              textureVertexV: number[];
              vertexLabels: number[];
              method_1554: (arg0: number) => number;
              method_922: (arg0: number) => number;
              method_1555: (arg0: number) => number;
              method_321: (arg0: number) => unknown;
              method_329: (arg0: number) => unknown;
              faceTextureVertexOffset1: number[];
              faceTextureVertexOffset2: number[];
              faceTextureVertexOffset3: number[];
              method_1556: (arg0: number) => number;
              method_1018: (arg0: number) => unknown;
              method_1557: (arg0: number, arg1: number) => number;
              method_1558: (arg0: number) => number;
              method_1559: (arg0: number) => unknown;
              method_1560: (arg0: number) => number;
              faceMapping: number[];
              method_1561: (arg0: number) => number;
              method_1562: (arg0: number) => unknown;
              method_1563: (arg0: number) => unknown;
              method_1564: (arg0: number) => unknown;
              method_1565: (arg0: number) => number;
              method_1566: (arg0: number) => number;
              method_1567: (arg0: number) => number;
              method_1568: (arg0: number) => number;
              method_1569: (arg0: number) => number;
              method_1570: (arg0: number) => number;
              method_1571: (arg0: number) => number;
              method_1572: (arg0: number) => number;
              method_310: (arg0: unknown) => number;
              method_311: (arg0: unknown) => number;
              method_312: (arg0: unknown) => number;
              method_315: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 831 obf: bootstrap.bwa.k
let method_4637: (this: Model) => void;
// 831 obf: bootstrap.bwa.G
let method_4638: (this: Model) => void;

// Candidate method: _gbx = serializeToPacket

// 831 obf: bootstrap.bwa.q
let field_5492 = 0;
// 831 obf: bootstrap.bwa.C
const field_5493 = -1;
// 831 obf: bootstrap.bwa.I
const field_5494 = -1;
// 831 obf: bootstrap.bwa.x
const field_5495 = 65535;
// 831 obf: bootstrap.bwa.F
const field_5496 = 65535;
// 831 obf: bootstrap.bwa.J
const field_5497 = 65535;
// 831 obf: bootstrap.bwa.t
const field_5498 = 32766;
// 831 obf: bootstrap.bwa.j
const field_5499 = 65535;
// 831 obf: bootstrap.bwa.i
const field_5500 = new Float32Array(3);
// 831 obf: bootstrap.bwa.g
const field_5501 = new Float32Array(3);
// 831 obf: bootstrap.bwa.d
const field_5502 = new Float32Array(3);
// 831 obf: bootstrap.bwa.A
const field_5503 = new Float32Array(3);
// 831 obf: bootstrap.bwa.z
const field_5504 = new Float32Array(3);
// 831 obf: bootstrap.bwa.b
const field_5505 = new Float32Array(3);
// 831 obf: bootstrap.bwa.v
const field_5506 = new Float32Array(3);
// 831 obf: bootstrap.bwa.a
const field_5507 = new Float32Array(3);
// 831 obf: bootstrap.bwa.e
const field_5508 = new Float32Array(3);
// 831 obf: bootstrap.bwa.h
const field_5509 = new Float32Array(3);
// 831 obf: bootstrap.bwa.E
const field_5510 = mat3_.create();
// 831 obf: bootstrap.bwa.B
const field_5511 = mat3_.create();
// 831 obf: bootstrap.bwa.c
const field_5512 = mat3_.create();
// 831 obf: bootstrap.bwa.s
const field_5513 = 1;
// 831 obf: bootstrap.bwa.K
const field_5514 = 3;
// 831 obf: bootstrap.bwa.H
const field_5515 = 26;
// 831 obf: bootstrap.bwa
class ModelImpl {
    // 831 obf: bootstrap.bwa._jng
    field_2107: number;
    // 831 obf: bootstrap.bwa._jni
    readonly field_2108: number;
    // 831 obf: bootstrap.bwa._jnk
    field_2109: number | undefined;
    // 831 obf: bootstrap.bwa._jnl
    modelVersion: number;
    // 831 obf: bootstrap.bwa._jnm
    vertexCount: number;
    // 831 obf: bootstrap.bwa._jnn
    vertexNormalCount: number;
    // 831 obf: bootstrap.bwa._jnp
    vertexX: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jnr
    vertexY: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jnt
    vertexZ: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jnv
    vertexLabels: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jnw
    labelVertices: Int32Array<ArrayBuffer>[] | undefined;
    // 831 obf: bootstrap.bwa._jny
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._joa
    vertexTextureVertex: Uint16Array | undefined;
    // 831 obf: bootstrap.bwa._bor
    faceCount: number;
    // 831 obf: bootstrap.bwa._joc
    faceVertex1: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jod
    faceVertex2: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._joe
    faceVertex3: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jof
    faceTypes: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jog
    facePriority: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._joi
    modelPriority: number | undefined;
    // 831 obf: bootstrap.bwa._joj
    faceMapping: Uint16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jol
    faceColour: Uint16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jon
    faceTrans: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jdx
    faceAmbient: number;
    // 831 obf: bootstrap.bwa._jop
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jor
    faceLabels: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jot
    faceSourceModel: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jou
    faceTextureVertexOffset1: Uint8Array | undefined;
    // 831 obf: bootstrap.bwa._jow
    faceTextureVertexOffset2: Uint8Array | undefined;
    // 831 obf: bootstrap.bwa._joy
    faceTextureVertexOffset3: Uint8Array | undefined;
    // 831 obf: bootstrap.bwa._joz
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpa
    textureFaceCount: number;
    // 831 obf: bootstrap.bwa._jpc
    textureFaceType: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpd
    textureFaceVertex1: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpe
    textureFaceVertex2: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpf
    textureFaceVertex3: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpg
    textureFaceScaleX: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jph
    textureFaceScaleY: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpj
    textureFaceScaleZ: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpl
    textureFaceSpeed: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpm
    textureFaceTranslationU: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpn
    textureFaceTranslationV: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpo
    textureFaceRotation: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jpq
    textureFaceDirection: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: bootstrap.bwa._jps
    textureFaceCentroid: Float32Array[] | undefined;
    // 831 obf: bootstrap.bwa._jpu
    textureFaceMat3: Float32Array[] | undefined;
    // 831 obf: bootstrap.bwa._jpv
    textureVertexCount: number;
    // 831 obf: bootstrap.bwa.u
    u: Float32Array | undefined;
    // 831 obf: bootstrap.bwa._jpx
    textureVertexV: Float32Array | undefined;
    // 831 obf: bootstrap.bwa._jpy
    particleEmitter:
        { field_1812: unknown; field_2102: number; field_2101: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 831 obf: bootstrap.bwa._jpz
    particleEffector: { field_2103: unknown; field_2104: number }[] | undefined;
    // 831 obf: bootstrap.bwa._jqa
    billboard: { field_1492: unknown; field_2105: number; field_1493: unknown; field_2106: number | undefined }[] | undefined;

    // 831 obf: bootstrap.bwa.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            method_304: () => number;
            method_305: () => number;
            method_1547: () => number;
            textureVertexCount: number;
            method_331: () => number;
            method_1548: () => number;
            method_330: () => number;
            method_1549: () => unknown;
            method_328: () => unknown;
            method_1550: () => number;
            method_1551: () => unknown;
            method_1552: () => unknown;
            method_320: () => number | boolean;
            method_1553: () => number | boolean;
            vertexCount: number;
            method_1011: (arg0: number) => unknown;
            method_1012: (arg0: number) => number;
            method_1015: (arg0: number) => unknown;
            method_1017: (arg0: number) => unknown;
            faceCount: number;
            faceVertex1: number[];
            faceVertex2: number[];
            faceVertex3: number[];
            vertexX: number[];
            vertexY: number[];
            vertexZ: number[];
            vertexTextureVertex: number[];
            u: number[];
            textureVertexV: number[];
            vertexLabels: number[];
            method_1554: (arg0: number) => number;
            method_922: (arg0: number) => number;
            method_1555: (arg0: number) => number;
            method_321: (arg0: number) => unknown;
            method_329: (arg0: number) => unknown;
            faceTextureVertexOffset1: number[];
            faceTextureVertexOffset2: number[];
            faceTextureVertexOffset3: number[];
            method_1556: (arg0: number) => number;
            method_1018: (arg0: number) => unknown;
            method_1557: (arg0: number, arg1: number) => number;
            method_1558: (arg0: number) => number;
            method_1559: (arg0: number) => unknown;
            method_1560: (arg0: number) => number;
            faceMapping: number[];
            method_1561: (arg0: number) => number;
            method_1562: (arg0: number) => unknown;
            method_1563: (arg0: number) => unknown;
            method_1564: (arg0: number) => unknown;
            method_1565: (arg0: number) => number;
            method_1566: (arg0: number) => number;
            method_1567: (arg0: number) => number;
            method_1568: (arg0: number) => number;
            method_1569: (arg0: number) => number;
            method_1570: (arg0: number) => number;
            method_1571: (arg0: number) => number;
            method_1572: (arg0: number) => number;
            method_310: (arg0: unknown) => number;
            method_311: (arg0: unknown) => number;
            method_312: (arg0: unknown) => number;
            method_315: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 831 obf: bootstrap._jnl
            modelVersion: number;
            // 831 obf: bootstrap._jnm
            vertexCount: number;
            // 831 obf: bootstrap._jnn
            vertexNormalCount: number;
            // 831 obf: bootstrap._jnp
            vertexX: Int32Array<ArrayBuffer>;
            // 831 obf: bootstrap._jnr
            vertexY: Int32Array<ArrayBuffer>;
            // 831 obf: bootstrap._jnt
            vertexZ: Int32Array<ArrayBuffer>;
            // 831 obf: bootstrap._jnv
            vertexLabels: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jnw
            labelVertices: Int32Array<ArrayBuffer>[];
            // 831 obf: bootstrap._jny
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._joa
            vertexTextureVertex: Uint16Array | undefined;
            // 831 obf: bootstrap._bor
            faceCount: number;
            // 831 obf: bootstrap._joc
            faceVertex1: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jod
            faceVertex2: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._joe
            faceVertex3: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jof
            faceTypes: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jog
            facePriority: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._joi
            modelPriority: number | undefined;
            // 831 obf: bootstrap._joj
            faceMapping: Uint16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jol
            faceColour: Uint16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jon
            faceTrans: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jdx
            faceAmbient: number;
            // 831 obf: bootstrap._jop
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jor
            faceLabels: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jot
            faceSourceModel: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jou
            faceTextureVertexOffset1: Uint8Array | undefined;
            // 831 obf: bootstrap._jow
            faceTextureVertexOffset2: Uint8Array | undefined;
            // 831 obf: bootstrap._joy
            faceTextureVertexOffset3: Uint8Array | undefined;
            // 831 obf: bootstrap._joz
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpa
            textureFaceCount: number;
            // 831 obf: bootstrap._jpc
            textureFaceType: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpd
            textureFaceVertex1: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpe
            textureFaceVertex2: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpf
            textureFaceVertex3: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpg
            textureFaceScaleX: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jph
            textureFaceScaleY: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpj
            textureFaceScaleZ: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpl
            textureFaceSpeed: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpm
            textureFaceTranslationU: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpn
            textureFaceTranslationV: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpo
            textureFaceRotation: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpq
            textureFaceDirection: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: bootstrap._jpv
            textureVertexCount: number;
            // 831 obf: bootstrap.u
            u: Float32Array | undefined;
            // 831 obf: bootstrap._jpx
            textureVertexV: Float32Array | undefined;
            // 831 obf: bootstrap._jpy
            particleEmitter: {
                field_1812: unknown;
                field_2101: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_2102: number;
            }[];
            // 831 obf: bootstrap._jpz
            particleEffector: { field_2103: unknown; field_2104: number }[];
            // 831 obf: bootstrap._jqa
            billboard: { field_1492: unknown; field_2105: number; field_2106: number | undefined; field_1493: unknown }[];
        },
        arg3?: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgp
            method_226: () => unknown;

            // 831 obf: bootstrap._jhr
            method_244: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 831 obf: bootstrap._jgs
            g4: () => number;

            // 831 obf: bootstrap._jgq
            method_227: () => number;
        }
    ) {
        this.field_2107 = -1;
        this.field_2108 = HillChange.field_887;
        this.field_2109 = undefined;
        this.modelVersion = 12;
        this.vertexCount = 0;
        this.vertexNormalCount = 0;
        this.vertexX = undefined;
        this.vertexY = undefined;
        this.vertexZ = undefined;
        this.vertexLabels = undefined;
        this.labelVertices = undefined;
        this.vertexSource = undefined;
        this.vertexTextureVertex = undefined;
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
        this.faceTextureVertexOffset1 = undefined;
        this.faceTextureVertexOffset2 = undefined;
        this.faceTextureVertexOffset3 = undefined;
        this.faceUVs = undefined;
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
        this.textureFaceCentroid = undefined;
        this.textureFaceMat3 = undefined;
        this.textureVertexCount = 0;
        this.u = undefined;
        this.textureVertexV = undefined;
        this.particleEmitter = undefined;
        this.particleEffector = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_4635.call(this, arg0);
            method_4637.call(this);
            method_4638.call(this);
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
            this.vertexTextureVertex = arg2.vertexTextureVertex;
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
            this.faceTextureVertexOffset1 = arg2.faceTextureVertexOffset1;
            this.faceTextureVertexOffset2 = arg2.faceTextureVertexOffset2;
            this.faceTextureVertexOffset3 = arg2.faceTextureVertexOffset3;
            this.faceUVs = arg2.faceUVs;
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
            this.textureVertexCount = arg2.textureVertexCount;
            this.u = arg2.u;
            this.textureVertexV = arg2.textureVertexV;
            this.particleEmitter = arg2.particleEmitter;
            this.particleEffector = arg2.particleEffector;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_2108 = arg3.g1();
            this.modelVersion = arg3.g1();
            this.vertexCount = arg3.method_226() as number;
            this.vertexNormalCount = arg3.method_226() as number;
            this.vertexX = new Int32Array(this.vertexCount);
            arg3.method_244(this.vertexX.buffer, 0, this.vertexX.buffer.byteLength);
            this.vertexY = new Int32Array(this.vertexCount);
            arg3.method_244(this.vertexY.buffer, 0, this.vertexY.buffer.byteLength);
            this.vertexZ = new Int32Array(this.vertexCount);
            arg3.method_244(this.vertexZ.buffer, 0, this.vertexZ.buffer.byteLength);
            this.vertexLabels = this.method_1575(arg3, Int32Array);
            const var1 = arg3.method_226();
            if ((var1 as number) > 0) {
                this.labelVertices = new Array<Int32Array<ArrayBuffer>>(var1 as number | undefined as number);
                for (let var2 = 0; var2 < (var1 as number); var2++) {
                    const var3 = arg3.method_226();
                    const var4 = arg3.g4();
                    this.labelVertices[var3 as number] = new Int32Array(var4 / 4);
                    arg3.method_244(this.labelVertices[var3 as number].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_1575(arg3, Int16Array);
            this.vertexTextureVertex = this.method_1575(arg3, Uint16Array);
            this.faceCount = arg3.method_226() as number;
            this.faceVertex1 = this.method_1575(arg3, Int16Array);
            this.faceVertex2 = this.method_1575(arg3, Int16Array);
            this.faceVertex3 = this.method_1575(arg3, Int16Array);
            this.faceTypes = this.method_1575(arg3, Int8Array);
            this.facePriority = this.method_1575(arg3, Int8Array);
            this.modelPriority = arg3.method_227();
            this.faceMapping = this.method_1575(arg3, Uint16Array);
            this.faceColour = this.method_1575(arg3, Uint16Array);
            this.faceTrans = this.method_1575(arg3, Int8Array);
            this.faceAmbient = arg3.method_226() as number;
            this.faceMaterials = this.method_1575(arg3, Uint16Array);
            this.faceLabels = this.method_1575(arg3, Int32Array);
            this.faceSourceModel = this.method_1575(arg3, Int16Array);
            this.faceTextureVertexOffset1 = this.method_1575(arg3, Uint8Array);
            this.faceTextureVertexOffset2 = this.method_1575(arg3, Uint8Array);
            this.faceTextureVertexOffset3 = this.method_1575(arg3, Uint8Array);
            this.faceUVs = this.method_1575(arg3, Float32Array);
            this.textureFaceCount = arg3.method_226() as number;
            this.textureFaceType = this.method_1575(arg3, Int8Array);
            this.textureFaceVertex1 = this.method_1575(arg3, Int16Array);
            this.textureFaceVertex2 = this.method_1575(arg3, Int16Array);
            this.textureFaceVertex3 = this.method_1575(arg3, Int16Array);
            this.textureFaceScaleX = this.method_1575(arg3, Int32Array);
            this.textureFaceScaleY = this.method_1575(arg3, Int32Array);
            this.textureFaceScaleZ = this.method_1575(arg3, Int32Array);
            this.textureFaceSpeed = this.method_1575(arg3, Int8Array);
            this.textureFaceTranslationU = this.method_1575(arg3, Int8Array);
            this.textureFaceTranslationV = this.method_1575(arg3, Int8Array);
            this.textureFaceRotation = this.method_1575(arg3, Int8Array);
            this.textureFaceDirection = this.method_1575(arg3, Int8Array);
            this.textureVertexCount = arg3.method_226() as number;
            this.u = this.method_1575(arg3, Float32Array);
            this.textureVertexV = this.method_1575(arg3, Float32Array);
            const var5 = arg3.method_226();
            if ((var5 as number) > 0) {
                this.particleEmitter = new Array<{
                    field_1812: unknown;
                    field_2102: number;
                    field_2101: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5 as number | undefined as number);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 831 obf: bootstrap._jqb
                              field_1812: unknown;
                              // 831 obf: bootstrap._jqc
                              field_2101: unknown;
                              // 831 obf: bootstrap._bqf
                              vertexA: unknown;
                              // 831 obf: bootstrap._bqg
                              vertexB: unknown;
                              // 831 obf: bootstrap._bqi
                              vertexC: unknown;
                              // 831 obf: bootstrap._jqd
                              field_2102: unknown;
                              // 831 obf: bootstrap._jqf
                              field_2103: unknown;
                              // 831 obf: bootstrap._jqg
                              field_2104: unknown;
                          }
                        | { field_1812: unknown; field_2102: number; field_2101: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_2103: unknown; field_2104: number } = ((this.particleEmitter[var6] as
                        | { field_1812: unknown; field_2102: number; field_2101: number; vertexA: number; vertexB: number; vertexC: number }
                        | {
                              // 831 obf: bootstrap._jqb
                              field_1812: unknown;
                              // 831 obf: bootstrap._jqc
                              field_2101: unknown;
                              // 831 obf: bootstrap._bqf
                              vertexA: unknown;
                              // 831 obf: bootstrap._bqg
                              vertexB: unknown;
                              // 831 obf: bootstrap._bqi
                              vertexC: unknown;
                              // 831 obf: bootstrap._jqd
                              field_2102: unknown;
                              // 831 obf: bootstrap._jqf
                              field_2103: unknown;
                              // 831 obf: bootstrap._jqg
                              field_2104: unknown;
                          }) = {} as {
                        // 831 obf: bootstrap._jqb
                        field_1812: unknown;
                        // 831 obf: bootstrap._jqc
                        field_2101: unknown;
                        // 831 obf: bootstrap._bqf
                        vertexA: unknown;
                        // 831 obf: bootstrap._bqg
                        vertexB: unknown;
                        // 831 obf: bootstrap._bqi
                        vertexC: unknown;
                        // 831 obf: bootstrap._jqd
                        field_2102: unknown;
                        // 831 obf: bootstrap._jqf
                        field_2103: unknown;
                        // 831 obf: bootstrap._jqg
                        field_2104: unknown;
                    }) as {
                        field_1812: unknown;
                        field_2102: number;
                        field_2101: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_1812 = arg3.method_226();
                    var7.field_2101 = arg3.method_226() as number;
                    var7.vertexA = arg3.method_226() as number;
                    var7.vertexB = arg3.method_226() as number;
                    var7.vertexC = arg3.method_226() as number;
                    var7.field_2102 = arg3.method_226() as number;
                }
            }
            const var8 = arg3.method_226();
            if ((var8 as number) > 0) {
                this.particleEffector = new Array<{ field_2103: unknown; field_2104: number }>(var8 as number | undefined as number);
                for (let var9 = 0; var9 < this.particleEffector.length; var9++) {
                    const var10:
                        | {
                              // 831 obf: bootstrap._jqb
                              field_1812: unknown;
                              // 831 obf: bootstrap._jqc
                              field_2101: unknown;
                              // 831 obf: bootstrap._bqf
                              vertexA: unknown;
                              // 831 obf: bootstrap._bqg
                              vertexB: unknown;
                              // 831 obf: bootstrap._bqi
                              vertexC: unknown;
                              // 831 obf: bootstrap._jqd
                              field_2102: unknown;
                              // 831 obf: bootstrap._jqf
                              field_2103: unknown;
                              // 831 obf: bootstrap._jqg
                              field_2104: unknown;
                          }
                        | { field_1812: unknown; field_2102: number; field_2101: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_2103: unknown; field_2104: number } = ((this.particleEffector[var9] as
                        | { field_2103: unknown; field_2104: number }
                        | {
                              // 831 obf: bootstrap._jqb
                              field_1812: unknown;
                              // 831 obf: bootstrap._jqc
                              field_2101: unknown;
                              // 831 obf: bootstrap._bqf
                              vertexA: unknown;
                              // 831 obf: bootstrap._bqg
                              vertexB: unknown;
                              // 831 obf: bootstrap._bqi
                              vertexC: unknown;
                              // 831 obf: bootstrap._jqd
                              field_2102: unknown;
                              // 831 obf: bootstrap._jqf
                              field_2103: unknown;
                              // 831 obf: bootstrap._jqg
                              field_2104: unknown;
                          }) = {} as {
                        // 831 obf: bootstrap._jqb
                        field_1812: unknown;
                        // 831 obf: bootstrap._jqc
                        field_2101: unknown;
                        // 831 obf: bootstrap._bqf
                        vertexA: unknown;
                        // 831 obf: bootstrap._bqg
                        vertexB: unknown;
                        // 831 obf: bootstrap._bqi
                        vertexC: unknown;
                        // 831 obf: bootstrap._jqd
                        field_2102: unknown;
                        // 831 obf: bootstrap._jqf
                        field_2103: unknown;
                        // 831 obf: bootstrap._jqg
                        field_2104: unknown;
                    }) as {
                        field_2103: unknown;
                        field_2104: number;
                    };
                    var10.field_2103 = arg3.method_226();
                    var10.field_2104 = arg3.method_226() as number;
                }
            }
            const var11 = arg3.method_226();
            if ((var11 as number) > 0) {
                this.billboard = new Array<{
                    field_1492: unknown;
                    field_2105: number;
                    field_1493: unknown;
                    field_2106: number | undefined;
                }>(var11 as number | undefined as number);
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_1492: unknown;
                        field_2105: number;
                        field_1493: unknown;
                        field_2106: number | undefined;
                    });
                    var13.field_1492 = arg3.method_226();
                    var13.field_2105 = arg3.method_226() as number;
                    var13.field_2106 = arg3.method_226() as number | undefined;
                    var13.field_1493 = arg3.method_226();
                }
            }
        } else if (arg1 !== undefined) {
            method_4636.call(this, arg1);
            method_4637.call(this);
            method_4638.call(this);
        } else {
            throw new Error('321 ');
        }

        method_4634.call(this);
    }

    // 831 obf: bootstrap.bwa._jqk
    method_323(): number {
        return HillChange.field_887;
    }

    // 831 obf: bootstrap.bwa._jql
    method_1573(): number {
        return this.modelVersion;
    }

    // 831 obf: bootstrap.bwa._jqm
    method_1515(): number {
        return this.field_2107;
    }

    // 831 obf: bootstrap.bwa._jqo
    method_304(): number {
        return this.vertexCount;
    }

    // 831 obf: bootstrap.bwa._jqp
    method_310(arg0: number): number {
        return this.vertexX![arg0];
    }

    // 831 obf: bootstrap.bwa._jqr
    method_311(arg0: number): number {
        return this.vertexY![arg0];
    }

    // 831 obf: bootstrap.bwa._jqs
    method_312(arg0: number): number {
        return this.vertexZ![arg0];
    }

    // 831 obf: bootstrap.bwa._jqu
    method_641(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.vertexX![arg0];
        arg1[1] = this.vertexY![arg0];
        arg1[2] = this.vertexZ![arg0];
        return arg1;
    }

    // 831 obf: bootstrap.bwa._jqw
    method_639(): boolean {
        return this.vertexLabels !== undefined;
    }

    // 831 obf: bootstrap.bwa._bcv
    method_315(arg0: number): number | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else if (this.vertexLabels[arg0] === field_5493) {
            return undefined;
        } else {
            return this.vertexLabels[arg0];
        }
    }

    // 831 obf: bootstrap.bwa._jqy
    method_316(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else {
            arg1[0] = this.vertexLabels[this.faceVertex1![arg0]] === field_5493 ? undefined : this.vertexLabels[this.faceVertex1![arg0]];
            arg1[1] = this.vertexLabels[this.faceVertex2![arg0]] === field_5493 ? undefined : this.vertexLabels[this.faceVertex2![arg0]];
            arg1[2] = this.vertexLabels[this.faceVertex3![arg0]] === field_5493 ? undefined : this.vertexLabels[this.faceVertex3![arg0]];
            return arg1;
        }
    }

    // 831 obf: bootstrap.bwa._jra
    method_640(arg0: number): Int32Array {
        return this.labelVertices![arg0];
    }

    // 831 obf: bootstrap.bwa._jrc
    method_305(): number {
        return this.faceCount;
    }

    // 831 obf: bootstrap.bwa._jre
    method_317(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.faceVertex1![arg0];
        } else if (arg1 === 1) {
            var1 = this.faceVertex2![arg0];
        } else if (arg1 === 2) {
            var1 = this.faceVertex3![arg0];
        }

        if (var1 === field_5499) {
            var1 = undefined;
        }
        return var1;
    }

    // 831 obf: bootstrap.bwa._jrf
    method_318(arg0: number): Float32Array {
        const var1 = this.faceVertex1![arg0];
        const var2 = this.faceVertex3![arg0];
        const var3 = this.faceVertex2![arg0];
        const var4 = this.vertexX![var1];
        const var5 = this.vertexY![var1];
        const var6 = this.vertexZ![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.vertexX![var2];
        var7[1] = var5 - this.vertexY![var2];
        var7[2] = var6 - this.vertexZ![var2];
        field_5509[0] = var4 - this.vertexX![var3];
        field_5509[1] = var5 - this.vertexY![var3];
        field_5509[2] = var6 - this.vertexZ![var3];
        const var8 = var7;
        (vec3.method_187 as ((arg0: typeof var8, arg1: typeof field_5509) => number[]) & typeof vec3.method_187)(var8, field_5509);
        (vec3.normalize as ((arg0: typeof var8) => number[]) & typeof vec3.normalize)(var8);
        return var8;
    }

    // 831 obf: bootstrap.bwa._jrg
    method_1549(): boolean {
        return this.faceTypes !== undefined;
    }

    // 831 obf: bootstrap.bwa._jri
    method_1554(arg0: number): number {
        return this.faceTypes![arg0];
    }

    // 831 obf: bootstrap.bwa._jrj
    method_326(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: bootstrap.bwa._jrk
    method_325(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: bootstrap.bwa._jrl
    method_328(): boolean {
        return this.facePriority !== undefined;
    }

    // 831 obf: bootstrap.bwa._jrn
    method_922(arg0: number): number | undefined {
        if (this.facePriority === undefined) {
            return this.modelPriority;
        } else {
            return this.facePriority[arg0];
        }
    }

    // 831 obf: bootstrap.bwa._jrp
    method_1550(): number | undefined {
        return this.modelPriority;
    }

    // 831 obf: bootstrap.bwa._jrq
    method_1552(): boolean {
        return this.faceMapping !== undefined;
    }

    // 831 obf: bootstrap.bwa._jrr
    method_327(arg0: number): number | undefined {
        if (this.faceMapping !== undefined) {
            if (this.faceMapping[arg0] === field_5498 || this.faceMapping[arg0] === field_5497) {
                return undefined;
            } else {
                return this.faceMapping[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 831 obf: bootstrap.bwa._jrt
    method_1556(arg0: number): number {
        return this.faceColour![arg0];
    }

    // 831 obf: bootstrap.bwa._jru
    method_1551(): boolean {
        return this.faceTrans !== undefined;
    }

    // 831 obf: bootstrap.bwa._jrv
    method_1555(arg0: number): number {
        return this.faceTrans![arg0];
    }

    // 831 obf: bootstrap.bwa._jrx
    method_324(
        arg0: number,
        arg1?: {
            // 831 obf: bootstrap._dgw
            method_730: () => number;

            // 831 obf: bootstrap._dgu
            method_729: () => number;
        }
    ): number {
        const var1 = this.faceColour![arg0];
        let var2 = ColourUtils.method_89(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.method_93(var2, this.faceAmbient, arg1.method_730(), arg1.method_729());
        }
        let var3 = var2 << 8;
        if (this.faceTrans !== undefined) {
            var3 |= 255 - this.faceTrans[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 831 obf: bootstrap.bwa._jrz
    method_314(arg0: number): boolean {
        if (this.faceTrans === undefined) {
            return false;
        } else {
            return this.faceTrans[arg0] !== 0;
        }
    }

    // 831 obf: bootstrap.bwa._jsb
    method_320(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 831 obf: bootstrap.bwa._jsc
    method_321(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 831 obf: bootstrap.bwa._jse
    method_1553(): boolean {
        return this.faceLabels !== undefined;
    }

    // 831 obf: bootstrap.bwa._bcx
    method_329(arg0: number): number | undefined {
        if (this.faceLabels !== undefined) {
            if (this.faceLabels[arg0] === field_5494) {
                return undefined;
            } else {
                return this.faceLabels[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 831 obf: bootstrap.bwa._jsf
    method_319(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 831 obf: bootstrap.bwa._jsh
    method_1547(): number {
        return this.textureFaceCount;
    }

    // 831 obf: bootstrap.bwa._jsj
    method_1561(arg0: number): number {
        return this.textureFaceType![arg0];
    }

    // 831 obf: bootstrap.bwa._jsl
    method_1562(arg0: number): number {
        return this.textureFaceVertex1![arg0];
    }

    // 831 obf: bootstrap.bwa._jsm
    method_1563(arg0: number): number {
        return this.textureFaceVertex2![arg0];
    }

    // 831 obf: bootstrap.bwa._jsn
    method_1564(arg0: number): number {
        return this.textureFaceVertex3![arg0];
    }

    // 831 obf: bootstrap.bwa._jso
    method_1565(arg0: number): number {
        return this.textureFaceScaleX![arg0];
    }

    // 831 obf: bootstrap.bwa._jsp
    method_1566(arg0: number): number {
        return this.textureFaceScaleY![arg0];
    }

    // 831 obf: bootstrap.bwa._jsr
    method_1567(arg0: number): number {
        return this.textureFaceScaleZ![arg0];
    }

    // 831 obf: bootstrap.bwa._jst
    method_1570(arg0: number): number {
        return this.textureFaceSpeed![arg0];
    }

    // 831 obf: bootstrap.bwa._jsv
    method_1571(arg0: number): number {
        return this.textureFaceTranslationU![arg0];
    }

    // 831 obf: bootstrap.bwa._jsx
    method_1572(arg0: number): number {
        return this.textureFaceTranslationV![arg0];
    }

    // 831 obf: bootstrap.bwa._jsy
    method_1568(arg0: number): number {
        return this.textureFaceRotation![arg0];
    }

    // 831 obf: bootstrap.bwa._jsz
    method_1569(arg0: number): number {
        return this.textureFaceDirection![arg0];
    }

    // 831 obf: bootstrap.bwa._jtb
    method_331(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 831 obf: bootstrap.bwa._jtc
    method_1018(arg0: number): unknown {
        return this.particleEmitter?.[arg0].field_1812;
    }

    // 831 obf: bootstrap.bwa._jtd
    method_1558(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_2102;
    }

    // 831 obf: bootstrap.bwa._jtf
    method_1019(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_2101;
    }

    // 831 obf: bootstrap.bwa._jth
    method_1557(arg0: number, arg1: number): number | undefined {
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

    // 831 obf: bootstrap.bwa._jti
    method_1020(arg0: number, arg1: number): Float32Array | undefined {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            let var1: number | undefined;
            if (arg1 === 0) {
                var1 = this.particleEmitter[arg0].vertexA;
            } else if (arg1 === 1) {
                var1 = this.particleEmitter[arg0].vertexB;
            } else if (arg1 === 2) {
                var1 = this.particleEmitter[arg0].vertexC;
            }

            return new Float32Array([this.vertexX![var1!], this.vertexY![var1!], this.vertexZ![var1!]]);
        }
    }

    // 831 obf: bootstrap.bwa._jtk
    method_1021(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.vertexLabels === undefined) {
            return undefined;
        } else {
            let var1: number | undefined;
            if (arg1 === 0) {
                var1 = this.particleEmitter[arg0].vertexA;
            } else if (arg1 === 1) {
                var1 = this.particleEmitter[arg0].vertexB;
            } else if (arg1 === 2) {
                var1 = this.particleEmitter[arg0].vertexC;
            }

            if (this.vertexLabels[var1!] === field_5493) {
                return undefined;
            }
            return this.vertexLabels[var1!];
        }
    }

    // 831 obf: bootstrap.bwa._jtm
    method_1548(): number {
        if (this.particleEffector === undefined) {
            return 0;
        } else {
            return this.particleEffector.length;
        }
    }

    // 831 obf: bootstrap.bwa._jto
    method_1559(arg0: number): unknown {
        return this.particleEffector?.[arg0].field_2103;
    }

    // 831 obf: bootstrap.bwa._jtp
    method_1560(arg0: number): number | undefined {
        return this.particleEffector?.[arg0].field_2104;
    }

    // 831 obf: bootstrap.bwa._gbo
    method_330(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 831 obf: bootstrap.bwa._jtq
    method_1011(arg0: number): unknown {
        return this.billboard?.[arg0].field_1492;
    }

    // 831 obf: bootstrap.bwa._jtr
    method_1012(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_2105;
    }

    // 831 obf: bootstrap.bwa._jts
    method_1016(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_2105;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.faceVertex1![var1];
            } else if (arg1 === 1) {
                var2 = this.faceVertex2![var1];
            } else if (arg1 === 2) {
                var2 = this.faceVertex3![var1];
            }

            return new Float32Array([this.vertexX![var2!], this.vertexY![var2!], this.vertexZ![var2!]]);
        }
    }

    // 831 obf: bootstrap.bwa._jtu
    method_1017(arg0: number): unknown {
        return this.billboard?.[arg0].field_1493;
    }

    // 831 obf: bootstrap.bwa._jtv
    method_1013(arg0: number): number | undefined {
        if (this.billboard === undefined || this.vertexLabels === undefined) {
            return undefined;
        }
        const var1 = this.vertexLabels[this.faceVertex1![this.billboard[arg0].field_2105]];
        if (var1 === field_5493) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.bwa._jtw
    method_1014(arg0: number): number | undefined {
        if (this.billboard === undefined || this.faceLabels === undefined) {
            return undefined;
        } else {
            const var1 = this.faceLabels[this.billboard[arg0].field_2105];
            if (var1 === field_5494) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 831 obf: bootstrap.bwa._jtx
    method_1015(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_2106;
    }

    // 831 obf: bootstrap.bwa._bdo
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
        vertexTextureVertex: Uint16Array | undefined;
        faceCount: number;
        faceVertex1: Int16Array | undefined;
        faceVertex2: Int16Array | undefined;
        faceVertex3: Int16Array | undefined;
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
        faceTextureVertexOffset1: Uint8Array | undefined;
        faceTextureVertexOffset2: Uint8Array | undefined;
        faceTextureVertexOffset3: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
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
        textureVertexCount: number;
        u: Float32Array | undefined;
        textureVertexV: Float32Array | undefined;
        particleEmitter:
            | { field_1812: unknown; field_2102: number; field_2101: number; vertexA: number; vertexB: number; vertexC: number }[]
            | undefined;
        particleEffector: { field_2103: unknown; field_2104: number }[] | undefined;
        billboard: { field_1492: unknown; field_2105: number; field_1493: unknown; field_2106: number | undefined }[] | undefined;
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
        vertexTextureVertex: Uint16Array | undefined;
        faceCount: number;
        faceVertex1: Int16Array | undefined;
        faceVertex2: Int16Array | undefined;
        faceVertex3: Int16Array | undefined;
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
        faceTextureVertexOffset1: Uint8Array | undefined;
        faceTextureVertexOffset2: Uint8Array | undefined;
        faceTextureVertexOffset3: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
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
        textureVertexCount: number;
        u: Float32Array | undefined;
        textureVertexV: Float32Array | undefined;
        particleEmitter:
            | { field_1812: unknown; field_2102: number; field_2101: number; vertexA: number; vertexB: number; vertexC: number }[]
            | undefined;
        particleEffector: { field_2103: unknown; field_2104: number }[] | undefined;
        billboard: { field_1492: unknown; field_2105: number; field_1493: unknown; field_2106: number | undefined }[] | undefined;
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
            vertexTextureVertex: var1.vertexTextureVertex,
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
            faceTextureVertexOffset1: var1.faceTextureVertexOffset1,
            faceTextureVertexOffset2: var1.faceTextureVertexOffset2,
            faceTextureVertexOffset3: var1.faceTextureVertexOffset3,
            faceUVs: var1.faceUVs,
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
            textureVertexCount: var1.textureVertexCount,
            u: var1.u,
            textureVertexV: var1.textureVertexV,
            particleEmitter: var1.particleEmitter,
            particleEffector: var1.particleEffector,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.vertexX!.buffer);
            arg1.push(var1.vertexY!.buffer);
            arg1.push(var1.vertexZ!.buffer);
            if (var1.vertexLabels !== undefined) {
                arg1.push(var1.vertexLabels.buffer);
            }
            if (var1.labelVertices !== undefined) {
                for (let var3 = 0; var3 < var1.labelVertices.length; var3++) {
                    if (var1.labelVertices[var3] !== undefined) {
                        arg1.push(var1.labelVertices[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
            }
            if (var1.faceVertex1 !== undefined) {
                arg1.push(var1.faceVertex1.buffer);
            }
            if (var1.faceVertex2 !== undefined) {
                arg1.push(var1.faceVertex2.buffer);
            }
            if (var1.faceVertex3 !== undefined) {
                arg1.push(var1.faceVertex3.buffer);
            }
            if (var1.faceTypes !== undefined) {
                arg1.push(var1.faceTypes.buffer);
            }
            if (var1.facePriority !== undefined) {
                arg1.push(var1.facePriority.buffer);
            }
            if (var1.faceMapping !== undefined) {
                arg1.push(var1.faceMapping.buffer);
            }
            if (var1.faceColour !== undefined) {
                arg1.push(var1.faceColour.buffer);
            }
            if (var1.faceTrans !== undefined) {
                arg1.push(var1.faceTrans.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.faceLabels !== undefined) {
                arg1.push(var1.faceLabels.buffer);
            }
            if (var1.faceSourceModel !== undefined) {
                arg1.push(var1.faceSourceModel.buffer);
            }
            if (var1.textureFaceType !== undefined) {
                arg1.push(var1.textureFaceType.buffer);
            }
            if (var1.textureFaceVertex1 !== undefined) {
                arg1.push(var1.textureFaceVertex1.buffer);
            }
            if (var1.textureFaceVertex2 !== undefined) {
                arg1.push(var1.textureFaceVertex2.buffer);
            }
            if (var1.textureFaceVertex3 !== undefined) {
                arg1.push(var1.textureFaceVertex3.buffer);
            }
            if (var1.textureFaceScaleX !== undefined) {
                arg1.push(var1.textureFaceScaleX.buffer);
            }
            if (var1.textureFaceScaleY !== undefined) {
                arg1.push(var1.textureFaceScaleY.buffer);
            }
            if (var1.textureFaceScaleZ !== undefined) {
                arg1.push(var1.textureFaceScaleZ.buffer);
            }
            if (var1.textureFaceSpeed !== undefined) {
                arg1.push(var1.textureFaceSpeed.buffer);
            }
            if (var1.textureFaceTranslationU !== undefined) {
                arg1.push(var1.textureFaceTranslationU.buffer);
            }
            if (var1.textureFaceTranslationV !== undefined) {
                arg1.push(var1.textureFaceTranslationV.buffer);
            }
            if (var1.textureFaceRotation !== undefined) {
                arg1.push(var1.textureFaceRotation.buffer);
            }
            if (var1.textureFaceDirection !== undefined) {
                arg1.push(var1.textureFaceDirection.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 831 obf: bootstrap.bwa._gbx
    method_780(arg0: {
        // 831 obf: bootstrap._gjx
        method_210: (arg0: number) => void;

        // 831 obf: bootstrap._gjz
        method_212: (arg0: unknown) => void;

        // 831 obf: bootstrap._jgj
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 831 obf: bootstrap._jfm
        getPos: () => unknown;

        // 831 obf: bootstrap._jfk
        setPos: (arg0: unknown) => void;

        // 831 obf: bootstrap._jfw
        method_214: (arg0: number) => void;

        // 831 obf: bootstrap.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_210(this.field_2108);
        arg0.method_210(this.modelVersion);
        arg0.method_212(this.vertexCount);
        arg0.method_212(this.vertexNormalCount);
        arg0.pArrayBuffer(this.vertexX!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.vertexY!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.vertexZ!.buffer, 0, this.vertexCount * 4);
        this.method_1574(arg0, this.vertexLabels);
        if (this.labelVertices !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos((var1 as number) + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.labelVertices.length; var3++) {
                if (this.labelVertices[var3] !== undefined) {
                    arg0.method_212(var3);
                    arg0.method_214(this.labelVertices[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.labelVertices[var3].buffer, 0, this.labelVertices[var3].buffer.byteLength);
                    var2++;
                }
            }
            const var4 = arg0.getPos();
            arg0.setPos(var1);
            arg0.method_212(var2);
            arg0.setPos(var4);
        } else {
            arg0.method_212(0);
        }
        this.method_1574(arg0, this.vertexSource);
        this.method_1574(arg0, this.vertexTextureVertex);
        arg0.method_212(this.faceCount);
        this.method_1574(arg0, this.faceVertex1);
        this.method_1574(arg0, this.faceVertex2);
        this.method_1574(arg0, this.faceVertex3);
        this.method_1574(arg0, this.faceTypes);
        this.method_1574(arg0, this.facePriority);
        arg0.method_212(this.modelPriority);
        this.method_1574(arg0, this.faceMapping);
        this.method_1574(arg0, this.faceColour);
        this.method_1574(arg0, this.faceTrans);
        arg0.method_212(this.faceAmbient);
        this.method_1574(arg0, this.faceMaterials);
        this.method_1574(arg0, this.faceLabels);
        this.method_1574(arg0, this.faceSourceModel);
        this.method_1574(arg0, this.faceTextureVertexOffset1);
        this.method_1574(arg0, this.faceTextureVertexOffset2);
        this.method_1574(arg0, this.faceTextureVertexOffset3);
        this.method_1574(arg0, this.faceUVs);
        arg0.method_212(this.textureFaceCount);
        this.method_1574(arg0, this.textureFaceType);
        this.method_1574(arg0, this.textureFaceVertex1);
        this.method_1574(arg0, this.textureFaceVertex2);
        this.method_1574(arg0, this.textureFaceVertex3);
        this.method_1574(arg0, this.textureFaceScaleX);
        this.method_1574(arg0, this.textureFaceScaleY);
        this.method_1574(arg0, this.textureFaceScaleZ);
        this.method_1574(arg0, this.textureFaceSpeed);
        this.method_1574(arg0, this.textureFaceTranslationU);
        this.method_1574(arg0, this.textureFaceTranslationV);
        this.method_1574(arg0, this.textureFaceRotation);
        this.method_1574(arg0, this.textureFaceDirection);
        arg0.method_212(this.textureVertexCount);
        this.method_1574(arg0, this.u);
        this.method_1574(arg0, this.textureVertexV);
        if (this.particleEmitter !== undefined) {
            arg0.method_212(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 831 obf: bootstrap._jqb
                    field_1812: unknown;
                    // 831 obf: bootstrap._jqc
                    field_2101: number;
                    // 831 obf: bootstrap._bqf
                    vertexA: number;
                    // 831 obf: bootstrap._bqg
                    vertexB: number;
                    // 831 obf: bootstrap._bqi
                    vertexC: number;
                    // 831 obf: bootstrap._jqd
                    field_2102: number;
                    // 831 obf: bootstrap._jqf
                    field_2103: unknown;
                    // 831 obf: bootstrap._jqg
                    field_2104: number;
                };
                arg0.method_212(var6.field_1812);
                arg0.method_212(var6.field_2101);
                arg0.method_212(var6.vertexA);
                arg0.method_212(var6.vertexB);
                arg0.method_212(var6.vertexC);
                arg0.method_212(var6.field_2102);
            }
        } else {
            arg0.method_212(0);
        }
        if (this.particleEffector !== undefined) {
            arg0.method_212(this.particleEffector.length);
            for (let var7 = 0; var7 < this.particleEffector.length; var7++) {
                const var8 = this.particleEffector[var7] as {
                    // 831 obf: bootstrap._jqb
                    field_1812: unknown;
                    // 831 obf: bootstrap._jqc
                    field_2101: number;
                    // 831 obf: bootstrap._bqf
                    vertexA: number;
                    // 831 obf: bootstrap._bqg
                    vertexB: number;
                    // 831 obf: bootstrap._bqi
                    vertexC: number;
                    // 831 obf: bootstrap._jqd
                    field_2102: number;
                    // 831 obf: bootstrap._jqf
                    field_2103: unknown;
                    // 831 obf: bootstrap._jqg
                    field_2104: number;
                };
                arg0.method_212(var8.field_2103);
                arg0.method_212(var8.field_2104);
            }
        } else {
            arg0.method_212(0);
        }
        if (this.billboard !== undefined) {
            arg0.method_212(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.method_212(var10.field_1492);
                arg0.method_212(var10.field_2105);
                arg0.method_212(var10.field_2106);
                arg0.method_212(var10.field_1493);
            }
        } else {
            arg0.method_212(0);
        }
    }

    // 831 obf: bootstrap.bwa._juj
    method_1574(
        arg0: {
            // 831 obf: bootstrap._gjx
            method_210: (arg0: number) => void;

            // 831 obf: bootstrap._jfw
            method_214: (arg0: number) => void;

            // 831 obf: bootstrap._jgj
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1?: Int32Array | Int16Array | Uint16Array | Int8Array | Uint8Array | Float32Array
    ): void {
        if (arg1 !== undefined) {
            arg0.method_210(1);
            arg0.method_214(arg1.buffer.byteLength);
            arg0.pArrayBuffer(arg1.buffer as ArrayBuffer, 0, arg1.buffer.byteLength);
        } else {
            arg0.method_210(0);
        }
    }

    // 831 obf: bootstrap.bwa._jul
    method_1575<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgs
            g4: () => number;

            // 831 obf: bootstrap._jhr
            method_244: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1: new (buffer: ArrayBuffer) => T
    ): T | undefined {
        const var1 = arg0.g1() === 1;
        if (var1) {
            const var2 = new arg1(new ArrayBuffer(arg0.g4()));
            arg0.method_244(var2.buffer, 0, var2.buffer.byteLength);
            return var2;
        } else {
            return undefined;
        }
    }

    // 831 obf: bootstrap.bwa._jun
    clone(): Model {
        let var1:
            | { field_1812: unknown; field_2101: number; vertexA: number; vertexB: number; vertexC: number; field_2102: number }[]
            | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_1812: unknown;
                field_2101: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_2102: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 831 obf: bootstrap._jqb
                    field_1812: unknown;
                    // 831 obf: bootstrap._jqc
                    field_2101: number;
                    // 831 obf: bootstrap._bqf
                    vertexA: number;
                    // 831 obf: bootstrap._bqg
                    vertexB: number;
                    // 831 obf: bootstrap._bqi
                    vertexC: number;
                    // 831 obf: bootstrap._jqd
                    field_2102: number;
                    // 831 obf: bootstrap._jqf
                    field_2103: unknown;
                    // 831 obf: bootstrap._jqg
                    field_2104: number;
                };
                var1[var2] = {
                    field_1812: var3.field_1812,
                    field_2101: var3.field_2101,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_2102: var3.field_2102
                };
            }
        }
        let var4: { field_2103: unknown; field_2104: number }[] | undefined;
        if (this.particleEffector !== undefined) {
            var4 = new Array<{ field_2103: unknown; field_2104: number }>(this.particleEffector.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.particleEffector[var5] as {
                    // 831 obf: bootstrap._jqb
                    field_1812: unknown;
                    // 831 obf: bootstrap._jqc
                    field_2101: number;
                    // 831 obf: bootstrap._bqf
                    vertexA: number;
                    // 831 obf: bootstrap._bqg
                    vertexB: number;
                    // 831 obf: bootstrap._bqi
                    vertexC: number;
                    // 831 obf: bootstrap._jqd
                    field_2102: number;
                    // 831 obf: bootstrap._jqf
                    field_2103: unknown;
                    // 831 obf: bootstrap._jqg
                    field_2104: number;
                };
                var4[var5] = {
                    field_2103: var6.field_2103,
                    field_2104: var6.field_2104
                };
            }
        }
        let var7: { field_1492: unknown; field_2105: number; field_2106: number | undefined; field_1493: unknown }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_1492: unknown; field_2105: number; field_2106: number | undefined; field_1493: unknown }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_1492: var9.field_1492,
                    field_2105: var9.field_2105,
                    field_2106: var9.field_2106,
                    field_1493: var9.field_1493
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
                vertexTextureVertex:
                    this.vertexTextureVertex === undefined ? undefined : new Uint16Array(this.vertexTextureVertex.buffer.slice(0)),
                faceCount: this.faceCount,
                faceVertex1: this.faceVertex1 === undefined ? undefined : new Int16Array(this.faceVertex1.buffer.slice(0)),
                faceVertex2: this.faceVertex2 === undefined ? undefined : new Int16Array(this.faceVertex2.buffer.slice(0)),
                faceVertex3: this.faceVertex3 === undefined ? undefined : new Int16Array(this.faceVertex3.buffer.slice(0)),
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
                faceTextureVertexOffset1:
                    this.faceTextureVertexOffset1 === undefined ? undefined : new Uint8Array(this.faceTextureVertexOffset1.buffer.slice(0)),
                faceTextureVertexOffset2:
                    this.faceTextureVertexOffset2 === undefined ? undefined : new Uint8Array(this.faceTextureVertexOffset2.buffer.slice(0)),
                faceTextureVertexOffset3:
                    this.faceTextureVertexOffset3 === undefined ? undefined : new Uint8Array(this.faceTextureVertexOffset3.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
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
                textureVertexCount: this.textureVertexCount,
                u: this.u === undefined ? undefined : new Float32Array(this.u.buffer.slice(0)),
                textureVertexV: this.textureVertexV === undefined ? undefined : new Float32Array(this.textureVertexV.buffer.slice(0)),
                particleEmitter: var1,
                particleEffector: var4,
                billboard: var7
            }
        );
    }

    // 831 obf: bootstrap.bwa._jup
    method_322(arg0: {
        // 831 obf: bootstrap._bcs
        method_675: (arg0: unknown) => { method_659: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_5496) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_675(this.billboard[var6].field_1492);
                const var8 = var7.method_659();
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

    // 831 obf: bootstrap.bwa.translate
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
        method_4634.call(this);
    }

    // 831 obf: bootstrap.bwa.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.vertexX![var3] * var2 - this.vertexY![var3] * var1) >> Trig.field_2092;
                this.vertexY![var3] = (this.vertexY![var3] * var2 + this.vertexX![var3] * var1) >> Trig.field_2092;
                this.vertexX![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.vertexY![var7] * var6 + this.vertexZ![var7] * var5) >> Trig.field_2092;
                this.vertexZ![var7] = (this.vertexZ![var7] * var6 - this.vertexY![var7] * var5) >> Trig.field_2092;
                this.vertexY![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.vertexZ![var11] * var9 + this.vertexX![var11] * var10) >> Trig.field_2092;
                this.vertexZ![var11] = (this.vertexZ![var11] * var10 - this.vertexX![var11] * var9) >> Trig.field_2092;
                this.vertexX![var11] = var12;
            }
        }
    }

    // 831 obf: bootstrap.bwa._juq
    method_1576(arg0: number): undefined;
    method_1576(this: Model, arg0: number): undefined {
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
        method_4634.call(this);
    }

    // 831 obf: bootstrap.bwa.scale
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
        method_4634.call(this);
    }

    // 831 obf: bootstrap.bwa._jus
    method_1577(): void;
    method_1577(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.vertexZ![var1] = -this.vertexZ![var1];
        }
        const var2 = this.faceVertex2;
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
        method_4634.call(this);
    }

    // 831 obf: bootstrap.bwa._jut
    method_1578(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_1578(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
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
            method_4634.call(this);
        }
    }

    // 831 obf: bootstrap.bwa._juu
    method_1579(arg0: number, arg1: number): void;
    method_1579(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.faceColour![var2];
            if (var3 === arg0) {
                this.faceColour![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_4634.call(this);
        }
    }

    // 831 obf: bootstrap.bwa._juw
    method_1580(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_1580(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_5496;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_4634.call(this);
        }
    }

    // 831 obf: bootstrap.bwa._jux
    method_1581(arg0: number): void;
    method_1581(this: Model, arg0: number): void {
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
        method_4634.call(this);
    }

    // 831 obf: bootstrap.bwa._jva
    method_1582(): undefined {
        if (this.vertexLabels === undefined || this.labelVertices !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.vertexNormalCount;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.vertexLabels[var4];
            if (var5 !== field_5493) {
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
            if (var8 !== field_5493) {
                this.labelVertices[var8][var1[var8]++] = var7;
            }
        }
    }

    // 831 obf: bootstrap.bwa._jvc
    method_313(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bwa.y
method_4634 = function initializeModel(this: Model): void {
    this.field_2107 = field_5492++;
};

// 831 obf: bootstrap.bwa.M
method_4635 = function initializeModel(this: Model, arg0: Packet | undefined): void {
    let var1: number | undefined;

    let var2: number;
    let var3: number;

    const var4 = new Packet(undefined, arg0!.getData());
    const var5 = new Packet(undefined, arg0!.getData());
    const var6 = new Packet(undefined, arg0!.getData());
    const var7 = new Packet(undefined, arg0!.getData());
    const var8 = new Packet(undefined, arg0!.getData());
    const var9 = new Packet(undefined, arg0!.getData());
    const var10 = new Packet(undefined, arg0!.getData());
    const var11 = var4.g1();
    if (var11 !== HillChange.field_887) {
        throw new Error('322 ' + var11);
    }
    this.field_2109 = var4.g1();
    this.modelVersion = var4.g1();
    var4.setPos(arg0!.getSize() - field_5515);
    this.vertexCount = var4.method_226();
    this.faceCount = var4.method_226();
    this.textureFaceCount = var4.method_226();
    const var12 = var4.g1();
    const var13 = (var12 & 1) === 1;
    const var14 = (var12 & 2) === 2;
    const var15 = (var12 & 4) === 4;
    const var16 = (var12 & 16) === 16;
    const var17 = (var12 & 32) === 32;
    const var18 = (var12 & 64) === 64;
    const var19 = (var12 & 128) === 128;
    const var20 = var4.g1();
    const var21 = var4.g1();
    const var22 = var4.g1();
    const var23 = var4.g1();
    const var24 = var4.g1();
    const var25 = var4.method_226();
    const var26 = var4.method_226();
    const var27 = var4.method_226();
    const var28 = var4.method_226();
    const var29 = var4.method_226();
    let var30 = var4.method_226();
    let var31 = var4.method_226();
    if (!var16) {
        if (var24 === 1) {
            var30 = this.vertexCount;
        } else {
            var30 = 0;
        }
    }
    if (!var17) {
        if (var22 === 1) {
            var31 = this.faceCount;
        } else {
            var31 = 0;
        }
    }
    let var32 = 0;
    let var33 = 0;
    let var34 = 0;
    if (this.textureFaceCount > 0) {
        this.textureFaceType = new Int8Array(this.textureFaceCount);
        var4.setPos(field_5514);
        for (let var35 = 0; var35 < this.textureFaceCount; var35++) {
            const var36 = (this.textureFaceType[var35] = var4.method_225());
            if (var36 === 0) {
                var32++;
            }
            if (var36 >= 1 && var36 <= 3) {
                var33++;
            }
            if (var36 === 2) {
                var34++;
            }
        }
    }
    let var37 = field_5514 + this.textureFaceCount;
    const var38 = var37;
    var37 += this.vertexCount;
    const var39 = var37;
    if (var13) {
        var37 += this.faceCount;
    }
    const var40 = var37;
    var37 += this.faceCount;
    const var41 = var37;
    if (var20 === 255) {
        var37 += this.faceCount;
    }
    const var42 = var37;
    var37 += var31;
    const var43 = var37;
    var37 += var30;
    const var44 = var37;
    if (var21 === 1) {
        var37 += this.faceCount;
    }
    const var45 = var37;
    var37 += var28;
    const var46 = var37;
    if (var23 === 1) {
        var37 += this.faceCount * 2;
    }
    const var47 = var37;
    var37 += var29;
    const var48 = var37;
    var37 += this.faceCount * 2;
    const var49 = var37;
    var37 += var25;
    const var50 = var37;
    var37 += var26;
    const var51 = var37;
    var37 += var27;
    const var52 = var37;
    var37 += var32 * 6;
    const var53 = var37;
    var37 += var33 * 6;
    let var54 = 6;
    if (this.modelVersion === 14) {
        var54 = 7;
    } else if (this.modelVersion >= 15) {
        var54 = 9;
    }

    const var55 = var37;
    var37 += var33 * var54;
    const var56 = var37;
    var37 += var33;
    const var57 = var37;
    var37 += var33;
    const var58 = var37;
    var37 += var33 + var34 * 2;
    const var59 = var37;
    let var60 = arg0!.getSize();
    let var61 = arg0!.getSize();
    let var62 = arg0!.getSize();
    let var63 = arg0!.getSize();
    if (var19) {
        const var64 = new Packet(undefined, arg0!.getData());
        var64.pos = arg0!.getSize() - field_5515 - 1;
        var64.pos -= var64.g1() - 1;
        this.textureVertexCount = var64.method_226();
        const var65 = var64.method_226();
        const var66 = var64.method_226();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.textureVertexCount * 2;
    }
    this.vertexX = new Int32Array(this.vertexCount);
    this.vertexY = new Int32Array(this.vertexCount);
    this.vertexZ = new Int32Array(this.vertexCount);
    this.faceVertex1 = new Int16Array(this.faceCount);
    this.faceVertex2 = new Int16Array(this.faceCount);
    this.faceVertex3 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.vertexLabels = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.faceTypes = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.facePriority = new Int8Array(this.faceCount);
    } else {
        this.modelPriority = var20;
    }
    if (var21) {
        this.faceTrans = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.faceLabels = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.textureFaceCount > 0 || this.textureVertexCount > 0) {
            this.faceMapping = new Uint16Array(this.faceCount);
        }
    }
    this.faceColour = new Uint16Array(this.faceCount);
    if (this.textureFaceCount > 0) {
        this.textureFaceVertex1 = new Int16Array(this.textureFaceCount);
        this.textureFaceVertex2 = new Int16Array(this.textureFaceCount);
        this.textureFaceVertex3 = new Int16Array(this.textureFaceCount);
        if (var33 > 0) {
            this.textureFaceScaleX = new Int32Array(this.textureFaceCount);
            this.textureFaceScaleY = new Int32Array(this.textureFaceCount);
            this.textureFaceScaleZ = new Int32Array(this.textureFaceCount);
            this.textureFaceRotation = new Int8Array(this.textureFaceCount);
            this.textureFaceDirection = new Int8Array(this.textureFaceCount);
            this.textureFaceSpeed = new Int8Array(this.textureFaceCount);
        }
        if (var34 > 0) {
            this.textureFaceTranslationU = new Int8Array(this.textureFaceCount);
            this.textureFaceTranslationV = new Int8Array(this.textureFaceCount);
        }
    }
    var4.setPos(var38);
    var5.setPos(var49);
    var6.setPos(var50);
    var7.setPos(var51);
    var8.setPos(var43);
    let var67 = 0;
    let var68 = 0;
    let var69 = 0;
    for (let var70 = 0; var70 < this.vertexCount; var70++) {
        const var71 = var4.g1();
        let var72 = 0;
        if ((var71 & 1) !== 0) {
            var72 = var5.method_234();
        }
        let var73 = 0;
        if ((var71 & 2) !== 0) {
            var73 = -var6.method_234();
        }
        let var74 = 0;
        if ((var71 & 4) !== 0) {
            var74 = var7.method_234();
        }
        var67 = this.vertexX[var70] = var67 + var72;
        var68 = this.vertexY[var70] = var68 + var73;
        var69 = this.vertexZ[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.vertexLabels![var70] = var8.method_235();
            } else {
                this.vertexLabels![var70] = var8.g1();
                if (this.vertexLabels![var70] === 255) {
                    this.vertexLabels![var70] = field_5493;
                }
            }
        }
    }
    if (this.textureVertexCount > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.vertexTextureVertex = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.vertexTextureVertex[var2] = var3;
            var3 += var4.g1();
        }
        this.faceTextureVertexOffset1 = new Uint8Array(this.faceCount);
        this.faceTextureVertexOffset2 = new Uint8Array(this.faceCount);
        this.faceTextureVertexOffset3 = new Uint8Array(this.faceCount);
        this.u = new Float32Array(this.textureVertexCount);
        this.textureVertexV = new Float32Array(this.textureVertexCount);
        for (var2 = 0; var2 < this.textureVertexCount; ++var2) {
            this.u[var2] = var5.method_227() / 4096;
            this.textureVertexV[var2] = var6.method_227() / 4096;
        }
    }
    var4.setPos(var48);
    var5.setPos(var39);
    var6.setPos(var41);
    var7.setPos(var44);
    var8.setPos(var42);
    var9.setPos(var46);
    var10.setPos(var47);
    for (let var75 = 0; var75 < this.faceCount; var75++) {
        this.faceColour[var75] = var4.method_226();
        if (var13) {
            this.faceTypes![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.facePriority![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.faceTrans![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.faceLabels![var75] = var8.method_235();
            } else {
                this.faceLabels![var75] = var8.g1();
                if (this.faceLabels![var75] === 255) {
                    this.faceLabels![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.method_226() - 1;
        }
        if (this.faceMapping !== undefined) {
            if (this.faceMaterials![var75] !== field_5496) {
                if (this.modelVersion >= 16) {
                    this.faceMapping[var75] = var10.method_232() - 1;
                } else {
                    this.faceMapping[var75] = var10.g1() - 1;
                }
            } else {
                this.faceMapping[var75] = field_5497;
            }
        }
    }
    this.vertexNormalCount = -1;
    var4.setPos(var45);
    var5.setPos(var40);
    var6.setPos(var60);
    const var76 = 0;
    const var77 = 0;
    const var78 = 0;
    let var79 = 0;
    let var80 = 0;
    let var81 = 0;
    let var82 = 0;
    for (let var83 = 0; var83 < this.faceCount; var83++) {
        const var84 = var5.g1();
        const var85 = var84 & 7;
        if (var85 === 1) {
            var79 = var4.method_234() + var82;
            var82 = var79;
            var80 = var4.method_234() + var82;
            var82 = var80;
            var81 = var4.method_234() + var82;
            var82 = var81;
            this.faceVertex1[var83] = var79;
            this.faceVertex2[var83] = var80;
            this.faceVertex3[var83] = var81;
            if (var79 > this.vertexNormalCount) {
                this.vertexNormalCount = var79;
            }
            if (var80 > this.vertexNormalCount) {
                this.vertexNormalCount = var80;
            }
            if (var81 > this.vertexNormalCount) {
                this.vertexNormalCount = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.method_234() + var82;
            var82 = var81;
            this.faceVertex1[var83] = var79;
            this.faceVertex2[var83] = var80;
            this.faceVertex3[var83] = var81;
            if (var81 > this.vertexNormalCount) {
                this.vertexNormalCount = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.method_234() + var82;
            var82 = var81;
            this.faceVertex1[var83] = var79;
            this.faceVertex2[var83] = var80;
            this.faceVertex3[var83] = var81;
            if (var81 > this.vertexNormalCount) {
                this.vertexNormalCount = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.method_234() + var82;
            var82 = var81;
            this.faceVertex1[var83] = var79;
            this.faceVertex2[var83] = var80;
            this.faceVertex3[var83] = var81;
            if (var81 > this.vertexNormalCount) {
                this.vertexNormalCount = var81;
            }
        }

        if (this.textureVertexCount > 0) {
            if ((var84 & 8) !== 0) {
                this.faceTextureVertexOffset1![var83] = var6.g1();
                this.faceTextureVertexOffset2![var83] = var6.g1();
                this.faceTextureVertexOffset3![var83] = var6.g1();
            }
        }
    }
    this.vertexNormalCount++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.textureFaceCount; var87++) {
        const var88 = this.textureFaceType![var87];
        if (var88 === 0) {
            this.textureFaceVertex1![var87] = var4.method_227();
            this.textureFaceVertex2![var87] = var4.method_227();
            this.textureFaceVertex3![var87] = var4.method_227();
        } else {
            this.textureFaceVertex1![var87] = var5.method_227();
            this.textureFaceVertex2![var87] = var5.method_227();
            this.textureFaceVertex3![var87] = var5.method_227();
            if (this.modelVersion < 15) {
                this.textureFaceScaleX![var87] = var6.method_226();
                if (this.modelVersion < 14) {
                    this.textureFaceScaleY![var87] = var6.method_226();
                } else {
                    this.textureFaceScaleY![var87] = var6.g3();
                }
                this.textureFaceScaleZ![var87] = var6.method_226();
            } else {
                this.textureFaceScaleX![var87] = var6.g3();
                this.textureFaceScaleY![var87] = var6.g3();
                this.textureFaceScaleZ![var87] = var6.g3();
            }
            this.textureFaceRotation![var87] = var7.g1();
            this.textureFaceDirection![var87] = var8.method_225();
            this.textureFaceSpeed![var87] = var9.method_225();
            if (var88 === 2) {
                this.textureFaceTranslationU![var87] = var9.method_225();
                this.textureFaceTranslationV![var87] = var9.method_225();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_1812: unknown;
                field_2102: number;
                field_2101: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.method_226();
                const var92 = var4.method_226();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.facePriority![var92];
                }
                this.particleEmitter[var90] = {
                    field_1812: var91,
                    field_2101: var92,
                    vertexA: this.faceVertex1[var92],
                    vertexB: this.faceVertex2[var92],
                    vertexC: this.faceVertex3[var92],
                    field_2102: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.particleEffector = new Array<{ field_2103: unknown; field_2104: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.method_226();
                const var97 = var4.method_226();
                this.particleEffector[var95] = {
                    field_2103: var96,
                    field_2104: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_1492: unknown; field_2105: number; field_1493: unknown; field_2106: number | undefined }>(
                var98
            );
            for (let var99 = 0; var99 < var98; var99++) {
                const var100 = var4.method_226();
                const var101 = var4.method_226();

                if (var18) {
                    var1 = var4.method_235();
                    if (var1 === -1) {
                        var1 = undefined;
                    }
                } else {
                    var1 = var4.g1();
                    if (var1 === 255) {
                        var1 = undefined;
                    }
                }
                const var102 = var4.method_225();
                this.billboard[var99] = {
                    field_1492: var100,
                    field_2105: var101,
                    field_2106: var1,
                    field_1493: var102
                };
            }
        }
    }
};

// 831 obf: bootstrap.bwa.m
method_4636 = function initializeModel(
    this: Model,
    arg0:
        | {
              method_304: () => number;
              method_305: () => number;
              method_1547: () => number;
              textureVertexCount: number;
              method_331: () => number;
              method_1548: () => number;
              method_330: () => number;
              method_1549: () => unknown;
              method_328: () => unknown;
              method_1550: () => number;
              method_1551: () => unknown;
              method_1552: () => unknown;
              method_320: () => number | boolean;
              method_1553: () => number | boolean;
              vertexCount: number;
              method_1011: (arg0: number) => unknown;
              method_1012: (arg0: number) => number;
              method_1015: (arg0: number) => unknown;
              method_1017: (arg0: number) => unknown;
              faceCount: number;
              faceVertex1: number[];
              faceVertex2: number[];
              faceVertex3: number[];
              vertexX: number[];
              vertexY: number[];
              vertexZ: number[];
              vertexTextureVertex: number[];
              u: number[];
              textureVertexV: number[];
              vertexLabels: number[];
              method_1554: (arg0: number) => number;
              method_922: (arg0: number) => number;
              method_1555: (arg0: number) => number;
              method_321: (arg0: number) => unknown;
              method_329: (arg0: number) => unknown;
              faceTextureVertexOffset1: number[];
              faceTextureVertexOffset2: number[];
              faceTextureVertexOffset3: number[];
              method_1556: (arg0: number) => number;
              method_1018: (arg0: number) => unknown;
              method_1557: (arg0: number, arg1: number) => number;
              method_1558: (arg0: number) => number;
              method_1559: (arg0: number) => unknown;
              method_1560: (arg0: number) => number;
              faceMapping: number[];
              method_1561: (arg0: number) => number;
              method_1562: (arg0: number) => unknown;
              method_1563: (arg0: number) => unknown;
              method_1564: (arg0: number) => unknown;
              method_1565: (arg0: number) => number;
              method_1566: (arg0: number) => number;
              method_1567: (arg0: number) => number;
              method_1568: (arg0: number) => number;
              method_1569: (arg0: number) => number;
              method_1570: (arg0: number) => number;
              method_1571: (arg0: number) => number;
              method_1572: (arg0: number) => number;
              method_310: (arg0: unknown) => number;
              method_311: (arg0: unknown) => number;
              method_312: (arg0: unknown) => number;
              method_315: (arg0: unknown) => number;
          }[]
        | undefined
): void {
    let var1: number;

    let var2: boolean | number = false;
    let var3 = false;
    let var4: boolean | number = false;
    let var5: boolean | number = false;
    let var6: boolean | number = false;
    let var7: boolean | number = false;
    let var8 = 0;
    let var9 = 0;
    let var10 = 0;
    this.modelPriority = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jsh
            method_1547: () => number;
            // 831 obf: bootstrap._jpv
            textureVertexCount: number;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtm
            method_1548: () => number;

            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jrg
            method_1549: () => unknown;

            // 831 obf: bootstrap._jrl
            method_328: () => unknown;

            // 831 obf: bootstrap._jrp
            method_1550: () => number;

            // 831 obf: bootstrap._jru
            method_1551: () => unknown;

            // 831 obf: bootstrap._jrq
            method_1552: () => unknown;

            // 831 obf: bootstrap._jsb
            method_320: () => number | boolean;

            // 831 obf: bootstrap._jse
            method_1553: () => number | boolean;
            // 831 obf: bootstrap._jnm
            vertexCount: number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => number;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;
            // 831 obf: bootstrap._bor
            faceCount: number;
            // 831 obf: bootstrap._joc
            faceVertex1: number[];
            // 831 obf: bootstrap._jod
            faceVertex2: number[];
            // 831 obf: bootstrap._joe
            faceVertex3: number[];
            // 831 obf: bootstrap._jnp
            vertexX: number[];
            // 831 obf: bootstrap._jnr
            vertexY: number[];
            // 831 obf: bootstrap._jnt
            vertexZ: number[];
            // 831 obf: bootstrap._joa
            vertexTextureVertex: number[];
            // 831 obf: bootstrap.u
            u: number[];
            // 831 obf: bootstrap._jpx
            textureVertexV: number[];
            // 831 obf: bootstrap._jnv
            vertexLabels: number[];

            // 831 obf: bootstrap._jri
            method_1554: (arg0: number) => number;

            // 831 obf: bootstrap._jrn
            method_922: (arg0: number) => number;

            // 831 obf: bootstrap._jrv
            method_1555: (arg0: number) => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;
            // 831 obf: bootstrap._jou
            faceTextureVertexOffset1: number[];
            // 831 obf: bootstrap._jow
            faceTextureVertexOffset2: number[];
            // 831 obf: bootstrap._joy
            faceTextureVertexOffset3: number[];

            // 831 obf: bootstrap._jrt
            method_1556: (arg0: number) => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => unknown;

            // 831 obf: bootstrap._jth
            method_1557: (arg0: number, arg1: number) => number;

            // 831 obf: bootstrap._jtd
            method_1558: (arg0: number) => number;

            // 831 obf: bootstrap._jto
            method_1559: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtp
            method_1560: (arg0: number) => number;
            // 831 obf: bootstrap._joj
            faceMapping: number[];

            // 831 obf: bootstrap._jsj
            method_1561: (arg0: number) => number;

            // 831 obf: bootstrap._jsl
            method_1562: (arg0: number) => unknown;

            // 831 obf: bootstrap._jsm
            method_1563: (arg0: number) => unknown;

            // 831 obf: bootstrap._jsn
            method_1564: (arg0: number) => unknown;

            // 831 obf: bootstrap._jso
            method_1565: (arg0: number) => number;

            // 831 obf: bootstrap._jsp
            method_1566: (arg0: number) => number;

            // 831 obf: bootstrap._jsr
            method_1567: (arg0: number) => number;

            // 831 obf: bootstrap._jsy
            method_1568: (arg0: number) => number;

            // 831 obf: bootstrap._jsz
            method_1569: (arg0: number) => number;

            // 831 obf: bootstrap._jst
            method_1570: (arg0: number) => number;

            // 831 obf: bootstrap._jsv
            method_1571: (arg0: number) => number;

            // 831 obf: bootstrap._jsx
            method_1572: (arg0: number) => number;

            // 831 obf: bootstrap._jqp
            method_310: (arg0: unknown) => number;

            // 831 obf: bootstrap._jqr
            method_311: (arg0: unknown) => number;

            // 831 obf: bootstrap._jqs
            method_312: (arg0: unknown) => number;

            // 831 obf: bootstrap._bcv
            method_315: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.method_304();
            this.faceCount += var12.method_305();
            this.textureFaceCount += var12.method_1547();
            this.textureVertexCount += var12.textureVertexCount;
            var8 += var12.method_331();
            var9 += var12.method_1548();
            var10 += var12.method_330();
            var2 = +var2 | +(var12.method_1549() as number);
            if (var12.method_328()) {
                var3 = true;
            } else {
                if (this.modelPriority === undefined) {
                    this.modelPriority = var12.method_1550();
                }
                if (this.modelPriority !== var12.method_1550()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_1551() as number);
            var5 = +var5 | +(var12.method_1552() as number);
            var6 = +var6 | +var12.method_320();
            var7 = +var7 | +var12.method_1553();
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
    if (var2) {
        this.faceTypes = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.facePriority = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.faceTrans = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.faceMapping = new Uint16Array(this.faceCount);
    }
    this.faceColour = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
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
    if (var10 > 0) {
        this.billboard = new Array<{ field_1492: unknown; field_2105: number; field_1493: unknown; field_2106: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_1812: unknown;
            field_2102: number;
            field_2101: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.particleEffector = new Array<{ field_2103: unknown; field_2104: number }>(var9);
    }
    if (this.textureVertexCount > 0) {
        this.u = new Float32Array(this.textureVertexCount);
        this.textureVertexV = new Float32Array(this.textureVertexCount);
        this.vertexTextureVertex = new Uint16Array(this.vertexCount);
        this.faceTextureVertexOffset1 = new Uint8Array(this.faceCount);
        this.faceTextureVertexOffset2 = new Uint8Array(this.faceCount);
        this.faceTextureVertexOffset3 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.textureVertexCount);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.textureFaceCount = 0;
    this.textureVertexCount = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jsh
            method_1547: () => number;
            // 831 obf: bootstrap._jpv
            textureVertexCount: number;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtm
            method_1548: () => number;

            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jrg
            method_1549: () => unknown;

            // 831 obf: bootstrap._jrl
            method_328: () => unknown;

            // 831 obf: bootstrap._jrp
            method_1550: () => number;

            // 831 obf: bootstrap._jru
            method_1551: () => unknown;

            // 831 obf: bootstrap._jrq
            method_1552: () => unknown;

            // 831 obf: bootstrap._jsb
            method_320: () => number | boolean;

            // 831 obf: bootstrap._jse
            method_1553: () => number | boolean;
            // 831 obf: bootstrap._jnm
            vertexCount: number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => number;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;
            // 831 obf: bootstrap._bor
            faceCount: number;
            // 831 obf: bootstrap._joc
            faceVertex1: number[];
            // 831 obf: bootstrap._jod
            faceVertex2: number[];
            // 831 obf: bootstrap._joe
            faceVertex3: number[];
            // 831 obf: bootstrap._jnp
            vertexX: number[];
            // 831 obf: bootstrap._jnr
            vertexY: number[];
            // 831 obf: bootstrap._jnt
            vertexZ: number[];
            // 831 obf: bootstrap._joa
            vertexTextureVertex: number[];
            // 831 obf: bootstrap.u
            u: number[];
            // 831 obf: bootstrap._jpx
            textureVertexV: number[];
            // 831 obf: bootstrap._jnv
            vertexLabels: number[];

            // 831 obf: bootstrap._jri
            method_1554: (arg0: number) => number;

            // 831 obf: bootstrap._jrn
            method_922: (arg0: number) => number;

            // 831 obf: bootstrap._jrv
            method_1555: (arg0: number) => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;
            // 831 obf: bootstrap._jou
            faceTextureVertexOffset1: number[];
            // 831 obf: bootstrap._jow
            faceTextureVertexOffset2: number[];
            // 831 obf: bootstrap._joy
            faceTextureVertexOffset3: number[];

            // 831 obf: bootstrap._jrt
            method_1556: (arg0: number) => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => unknown;

            // 831 obf: bootstrap._jth
            method_1557: (arg0: number, arg1: number) => number;

            // 831 obf: bootstrap._jtd
            method_1558: (arg0: number) => number;

            // 831 obf: bootstrap._jto
            method_1559: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtp
            method_1560: (arg0: number) => number;
            // 831 obf: bootstrap._joj
            faceMapping: number[];

            // 831 obf: bootstrap._jsj
            method_1561: (arg0: number) => number;

            // 831 obf: bootstrap._jsl
            method_1562: (arg0: number) => unknown;

            // 831 obf: bootstrap._jsm
            method_1563: (arg0: number) => unknown;

            // 831 obf: bootstrap._jsn
            method_1564: (arg0: number) => unknown;

            // 831 obf: bootstrap._jso
            method_1565: (arg0: number) => number;

            // 831 obf: bootstrap._jsp
            method_1566: (arg0: number) => number;

            // 831 obf: bootstrap._jsr
            method_1567: (arg0: number) => number;

            // 831 obf: bootstrap._jsy
            method_1568: (arg0: number) => number;

            // 831 obf: bootstrap._jsz
            method_1569: (arg0: number) => number;

            // 831 obf: bootstrap._jst
            method_1570: (arg0: number) => number;

            // 831 obf: bootstrap._jsv
            method_1571: (arg0: number) => number;

            // 831 obf: bootstrap._jsx
            method_1572: (arg0: number) => number;

            // 831 obf: bootstrap._jqp
            method_310: (arg0: unknown) => number;

            // 831 obf: bootstrap._jqr
            method_311: (arg0: unknown) => number;

            // 831 obf: bootstrap._jqs
            method_312: (arg0: unknown) => number;

            // 831 obf: bootstrap._bcv
            method_315: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_330();
            for (let var23 = 0; var23 < var22; var23++) {
                (this.billboard![var10++] as
                    | { field_1492: unknown; field_2105: number; field_1493: unknown; field_2106: number | undefined }
                    | { field_1492: unknown; field_2105: number; field_2106: unknown; field_1493: unknown }) = {
                    field_1492: var20.method_1011(var23),
                    field_2105: var20.method_1012(var23) + this.faceCount,
                    field_2106: var20.method_1015(var23),
                    field_1493: var20.method_1017(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.faceVertex1[var24];
                var17[1] = var20.faceVertex2[var24];
                var17[2] = var20.faceVertex3[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.vertexX[var26];
                    const var28 = var20.vertexY[var26];
                    const var29 = var20.vertexZ[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.vertexX[var1] && var28 == this.vertexY[var1] && var29 == this.vertexZ[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.textureVertexCount > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.vertexTextureVertex[var26 + 1] : var20.textureVertexCount) -
                            var20.vertexTextureVertex[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.u![this.textureVertexCount] = var20.u[var20.vertexTextureVertex[var26] + var31];
                            this.textureVertexV![this.textureVertexCount] = var20.textureVertexV[var20.vertexTextureVertex[var26] + var31];
                            var14[this.textureVertexCount] = (var1 << 16) | (var13[var1] + var31);
                            this.textureVertexCount++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.vertexX[this.vertexCount] = var27;
                        this.vertexY[this.vertexCount] = var28;
                        this.vertexZ[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.vertexLabels[this.vertexCount] = var20.vertexLabels != null ? var20.vertexLabels[var26] : field_5493;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.method_305();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_1549()) {
                        this.faceTypes![this.faceCount] = var20.method_1554(var33);
                    }
                }
                if (var3) {
                    if (var20.method_328()) {
                        this.facePriority![this.faceCount] = var20.method_922(var33);
                    } else {
                        this.facePriority![this.faceCount] = var20.method_1550();
                    }
                }
                if (var4) {
                    if (var20.method_1551()) {
                        this.faceTrans![this.faceCount] = var20.method_1555(var33);
                    } else {
                        this.faceTrans![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.method_320() && var20.method_321(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.method_321(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_5496;
                    }
                }
                if (var7) {
                    if (var20.method_1553() && var20.method_329(var33) !== undefined) {
                        this.faceLabels![this.faceCount] = var20.method_329(var33) as number;
                    } else {
                        this.faceLabels![this.faceCount] = field_5494;
                    }
                }
                if (var20.textureVertexCount > 0) {
                    this.faceTextureVertexOffset1![this.faceCount] =
                        var20.faceTextureVertexOffset1[var33] + var16[var20.faceVertex1[var33]];
                    this.faceTextureVertexOffset2![this.faceCount] =
                        var20.faceTextureVertexOffset2[var33] + var16[var20.faceVertex2[var33]];
                    this.faceTextureVertexOffset3![this.faceCount] =
                        var20.faceTextureVertexOffset3[var33] + var16[var20.faceVertex3[var33]];
                }
                this.faceVertex1[this.faceCount] = var15[var20.faceVertex1[var33]];
                this.faceVertex2[this.faceCount] = var15[var20.faceVertex2[var33]];
                this.faceVertex3[this.faceCount] = var15[var20.faceVertex3[var33]];
                this.faceSourceModel[this.faceCount] = var19;
                this.faceColour[this.faceCount] = var20.method_1556(var33);
                this.faceCount++;
            }
            const var34 = var20.method_331();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_1812: unknown; field_2102: number; field_2101: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_1812: unknown; vertexA: number; vertexB: number; vertexC: number; field_2102: number }) = {
                    field_1812: var20.method_1018(var35),
                    vertexA: var15[var20.method_1557(var35, 0)],
                    vertexB: var15[var20.method_1557(var35, 1)],
                    vertexC: var15[var20.method_1557(var35, 2)],
                    field_2102: var20.method_1558(var35)
                };
                var8++;
            }
            const var36 = var20.method_1548();
            for (let var37 = 0; var37 < var36; var37++) {
                this.particleEffector![var9] = {
                    field_2103: var20.method_1559(var37),
                    field_2104: var15[var20.method_1560(var37)]
                };
                var9++;
            }
        }
    }
    if (this.textureVertexCount > 0) {
        (
            SortUtils.method_104 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_104
        )(var14, this.u, this.textureVertexV, 0, this.textureVertexCount - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.vertexTextureVertex![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.vertexNormalCount = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 831 obf: bootstrap._jqo
            method_304: () => number;

            // 831 obf: bootstrap._jrc
            method_305: () => number;

            // 831 obf: bootstrap._jsh
            method_1547: () => number;
            // 831 obf: bootstrap._jpv
            textureVertexCount: number;

            // 831 obf: bootstrap._jtb
            method_331: () => number;

            // 831 obf: bootstrap._jtm
            method_1548: () => number;

            // 831 obf: bootstrap._gbo
            method_330: () => number;

            // 831 obf: bootstrap._jrg
            method_1549: () => unknown;

            // 831 obf: bootstrap._jrl
            method_328: () => unknown;

            // 831 obf: bootstrap._jrp
            method_1550: () => number;

            // 831 obf: bootstrap._jru
            method_1551: () => unknown;

            // 831 obf: bootstrap._jrq
            method_1552: () => unknown;

            // 831 obf: bootstrap._jsb
            method_320: () => number | boolean;

            // 831 obf: bootstrap._jse
            method_1553: () => number | boolean;
            // 831 obf: bootstrap._jnm
            vertexCount: number;

            // 831 obf: bootstrap._jtq
            method_1011: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtr
            method_1012: (arg0: number) => number;

            // 831 obf: bootstrap._jtx
            method_1015: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtu
            method_1017: (arg0: number) => unknown;
            // 831 obf: bootstrap._bor
            faceCount: number;
            // 831 obf: bootstrap._joc
            faceVertex1: number[];
            // 831 obf: bootstrap._jod
            faceVertex2: number[];
            // 831 obf: bootstrap._joe
            faceVertex3: number[];
            // 831 obf: bootstrap._jnp
            vertexX: number[];
            // 831 obf: bootstrap._jnr
            vertexY: number[];
            // 831 obf: bootstrap._jnt
            vertexZ: number[];
            // 831 obf: bootstrap._joa
            vertexTextureVertex: number[];
            // 831 obf: bootstrap.u
            u: number[];
            // 831 obf: bootstrap._jpx
            textureVertexV: number[];
            // 831 obf: bootstrap._jnv
            vertexLabels: number[];

            // 831 obf: bootstrap._jri
            method_1554: (arg0: number) => number;

            // 831 obf: bootstrap._jrn
            method_922: (arg0: number) => number;

            // 831 obf: bootstrap._jrv
            method_1555: (arg0: number) => number;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => unknown;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => unknown;
            // 831 obf: bootstrap._jou
            faceTextureVertexOffset1: number[];
            // 831 obf: bootstrap._jow
            faceTextureVertexOffset2: number[];
            // 831 obf: bootstrap._joy
            faceTextureVertexOffset3: number[];

            // 831 obf: bootstrap._jrt
            method_1556: (arg0: number) => number;

            // 831 obf: bootstrap._jtc
            method_1018: (arg0: number) => unknown;

            // 831 obf: bootstrap._jth
            method_1557: (arg0: number, arg1: number) => number;

            // 831 obf: bootstrap._jtd
            method_1558: (arg0: number) => number;

            // 831 obf: bootstrap._jto
            method_1559: (arg0: number) => unknown;

            // 831 obf: bootstrap._jtp
            method_1560: (arg0: number) => number;
            // 831 obf: bootstrap._joj
            faceMapping: number[];

            // 831 obf: bootstrap._jsj
            method_1561: (arg0: number) => number;

            // 831 obf: bootstrap._jsl
            method_1562: (arg0: number) => unknown;

            // 831 obf: bootstrap._jsm
            method_1563: (arg0: number) => unknown;

            // 831 obf: bootstrap._jsn
            method_1564: (arg0: number) => unknown;

            // 831 obf: bootstrap._jso
            method_1565: (arg0: number) => number;

            // 831 obf: bootstrap._jsp
            method_1566: (arg0: number) => number;

            // 831 obf: bootstrap._jsr
            method_1567: (arg0: number) => number;

            // 831 obf: bootstrap._jsy
            method_1568: (arg0: number) => number;

            // 831 obf: bootstrap._jsz
            method_1569: (arg0: number) => number;

            // 831 obf: bootstrap._jst
            method_1570: (arg0: number) => number;

            // 831 obf: bootstrap._jsv
            method_1571: (arg0: number) => number;

            // 831 obf: bootstrap._jsx
            method_1572: (arg0: number) => number;

            // 831 obf: bootstrap._jqp
            method_310: (arg0: unknown) => number;

            // 831 obf: bootstrap._jqr
            method_311: (arg0: unknown) => number;

            // 831 obf: bootstrap._jqs
            method_312: (arg0: unknown) => number;

            // 831 obf: bootstrap._bcv
            method_315: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.method_305();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_1552() ? var43.faceMapping[var45] : field_5497;
                    this.faceMapping![var40++] = var46 !== field_5498 && var46 !== field_5497 ? var46 + this.textureFaceCount : var46;
                }
            }
            const var47 = var43.method_1547();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.textureFaceType![this.textureFaceCount] = var43.method_1561(var48));
                if (var49 === 0) {
                    this.textureFaceVertex1![this.textureFaceCount] = method_4639.call(this, var43, var43.method_1562(var48), var42);
                    this.textureFaceVertex2![this.textureFaceCount] = method_4639.call(this, var43, var43.method_1563(var48), var42);
                    this.textureFaceVertex3![this.textureFaceCount] = method_4639.call(this, var43, var43.method_1564(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.textureFaceVertex1![this.textureFaceCount] = var43.method_1562(var48) as number;
                    this.textureFaceVertex2![this.textureFaceCount] = var43.method_1563(var48) as number;
                    this.textureFaceVertex3![this.textureFaceCount] = var43.method_1564(var48) as number;
                    this.textureFaceScaleX![this.textureFaceCount] = var43.method_1565(var48);
                    this.textureFaceScaleY![this.textureFaceCount] = var43.method_1566(var48);
                    this.textureFaceScaleZ![this.textureFaceCount] = var43.method_1567(var48);
                    this.textureFaceRotation![this.textureFaceCount] = var43.method_1568(var48);
                    this.textureFaceDirection![this.textureFaceCount] = var43.method_1569(var48);
                    this.textureFaceSpeed![this.textureFaceCount] = var43.method_1570(var48);
                }
                if (var49 === 2) {
                    this.textureFaceTranslationU![this.textureFaceCount] = var43.method_1571(var48);
                    this.textureFaceTranslationV![this.textureFaceCount] = var43.method_1572(var48);
                }
                this.textureFaceCount++;
            }
        }
    }
};

// 831 obf: bootstrap.bwa.o
const method_4639 = function initializeModel(
    this: Model,
    arg0: {
        method_310: (arg0: unknown) => number;
        method_311: (arg0: unknown) => number;
        method_312: (arg0: unknown) => number;
        method_315: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_310(arg1);
    const var2 = arg0.method_311(arg1);
    const var3 = arg0.method_312(arg1);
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
    let var5 = arg0.method_315(arg1);
    if (var5 === undefined) {
        var5 = field_5493;
    }
    this.vertexLabels![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 831 obf: bootstrap.bwa.k
method_4637 = function initializeModel(this: Model): void {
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
            if (this.faceMapping[var9] !== field_5498 && this.faceMapping[var9] !== field_5497) {
                const var10 = this.faceMapping[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.faceVertex1![var9];
                    } else if (var11 === 1) {
                        var1 = this.faceVertex2![var9];
                    } else {
                        var1 = this.faceVertex3![var9];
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
        this.textureFaceCentroid = new Array<Float32Array>(this.textureFaceCount);
        this.textureFaceMat3 = new Array<Float32Array>(this.textureFaceCount);
        for (let var15 = 0; var15 < this.textureFaceCount; var15++) {
            const var16 = this.textureFaceType![var15];
            if (var16 > 0) {
                this.textureFaceCentroid[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.textureFaceScaleX![var15];
                    if (var17 === 0) {
                        field_5507[0] = 1;
                        field_5507[2] = 1;
                    } else if (var17 > 0) {
                        field_5507[0] = 1;
                        field_5507[2] = var17 / 1024;
                    } else {
                        field_5507[2] = 1;
                        field_5507[0] = -var17 / 1024;
                    }

                    field_5507[1] = 64 / this.textureFaceScaleY![var15];
                } else if (var16 === 2) {
                    field_5507[0] = 64 / this.textureFaceScaleX![var15];
                    field_5507[1] = 64 / this.textureFaceScaleY![var15];
                    field_5507[2] = 64 / this.textureFaceScaleZ![var15];
                } else {
                    field_5507[0] = this.textureFaceScaleX![var15] / 1024;
                    field_5507[1] = this.textureFaceScaleY![var15] / 1024;
                    field_5507[2] = this.textureFaceScaleZ![var15] / 1024;
                }

                const var18 = (this.textureFaceRotation![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_5511[0] = var19;
                field_5511[1] = 0;
                field_5511[2] = var20;
                field_5511[3] = 0;
                field_5511[4] = 1;
                field_5511[5] = 0;
                field_5511[6] = -var20;
                field_5511[7] = 0;
                field_5511[8] = var19;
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
                    mat3_.set(field_5511, field_5512);
                } else {
                    if (var24 != 0) {
                        var21 = -this.textureFaceVertex3![var15] / var24;
                        var22 = this.textureFaceVertex1![var15] / var24;
                    }
                    field_5510[0] = var19 + var21 * var21 * var23;
                    field_5510[1] = var22 * var20;
                    field_5510[2] = var22 * var21 * var23;
                    field_5510[3] = -var22 * var20;
                    field_5510[4] = var19;
                    field_5510[5] = var21 * var20;
                    field_5510[6] = var21 * var22 * var23;
                    field_5510[7] = -var21 * var20;
                    field_5510[8] = var19 + var22 * var22 * var23;
                    field_5512[0] = field_5511[0] * field_5510[0] + field_5511[1] * field_5510[3] + field_5511[2] * field_5510[6];
                    field_5512[1] = field_5511[0] * field_5510[1] + field_5511[1] * field_5510[4] + field_5511[2] * field_5510[7];
                    field_5512[2] = field_5511[0] * field_5510[2] + field_5511[1] * field_5510[5] + field_5511[2] * field_5510[8];
                    field_5512[3] = field_5511[3] * field_5510[0] + field_5511[4] * field_5510[3] + field_5511[5] * field_5510[6];
                    field_5512[4] = field_5511[3] * field_5510[1] + field_5511[4] * field_5510[4] + field_5511[5] * field_5510[7];
                    field_5512[5] = field_5511[3] * field_5510[2] + field_5511[4] * field_5510[5] + field_5511[5] * field_5510[8];
                    field_5512[6] = field_5511[6] * field_5510[0] + field_5511[7] * field_5510[3] + field_5511[8] * field_5510[6];
                    field_5512[7] = field_5511[6] * field_5510[1] + field_5511[7] * field_5510[4] + field_5511[8] * field_5510[7];
                    field_5512[8] = field_5511[6] * field_5510[2] + field_5511[7] * field_5510[5] + field_5511[8] * field_5510[8];
                }
                field_5512[0] *= field_5507[0];
                field_5512[1] *= field_5507[0];
                field_5512[2] *= field_5507[0];
                field_5512[3] *= field_5507[1];
                field_5512[4] *= field_5507[1];
                field_5512[5] *= field_5507[1];
                field_5512[6] *= field_5507[2];
                field_5512[7] *= field_5507[2];
                field_5512[8] *= field_5507[2];
                mat3_.method_169(field_5512);
                this.textureFaceMat3[var15] = mat3_.method_366(field_5512);
            }
        }
    }
};

// 831 obf: bootstrap.bwa.G
method_4638 = function initializeModel(this: Model): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.faceUVs = new Float32Array(this.faceCount * 6);

    for (let var4 = 0; var4 < this.faceCount; var4++) {
        let var5 = 0;
        let var6 = 0;
        let var7 = 0;
        let var8 = 0;
        let var9 = 0;
        let var10 = 0;
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_5496) {
            let var11 = field_5497;
            if (this.faceMapping !== undefined) {
                var11 = this.faceMapping[var4];
            }
            if (var11 === field_5497) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_5498) {
                const var12 = this.vertexTextureVertex![this.faceVertex1![var4]] + this.faceTextureVertexOffset1![var4];
                const var13 = this.vertexTextureVertex![this.faceVertex2![var4]] + this.faceTextureVertexOffset2![var4];
                const var14 = this.vertexTextureVertex![this.faceVertex3![var4]] + this.faceTextureVertexOffset3![var4];
                var5 = this.u![var12];
                var6 = this.textureVertexV![var12];
                var7 = this.u![var13];
                var8 = this.textureVertexV![var13];
                var9 = this.u![var14];
                var10 = this.textureVertexV![var14];
            } else {
                const var15 = this.textureFaceType![var11];
                if (var15 === 0) {
                    var1 = this.faceVertex1![var4];
                    var2 = this.faceVertex2![var4];
                    var3 = this.faceVertex3![var4];
                    const var16 = this.textureFaceVertex1![var11];
                    const var17 = this.textureFaceVertex2![var11];
                    const var18 = this.textureFaceVertex3![var11];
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
                    var2 = this.faceVertex2![var4];
                    var3 = this.faceVertex3![var4];
                    field_5500[0] = this.vertexX![var1];
                    field_5500[1] = -this.vertexY![var1];
                    field_5500[2] = this.vertexZ![var1];
                    field_5501[0] = this.vertexX![var2];
                    field_5501[1] = -this.vertexY![var2];
                    field_5501[2] = this.vertexZ![var2];
                    field_5502[0] = this.vertexX![var3];
                    field_5502[1] = -this.vertexY![var3];
                    field_5502[2] = this.vertexZ![var3];
                    const var44 = this.textureFaceCentroid![var11];
                    const var45 = this.textureFaceMat3![var11];
                    const var46 = this.textureFaceDirection![var11];
                    const var47 = this.textureFaceSpeed![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.textureFaceScaleZ![var11] / 1024;
                        let var49: {
                            // 831 obf: bootstrap.u
                            u: number;
                            // 831 obf: bootstrap._jpx
                            textureVertexV: number;
                        } = method_4641(field_5500, var44, var45, var48, var46, var47);
                        var5 = var49.u;
                        var6 = var49.textureVertexV;
                        var49 = method_4641(field_5501, var44, var45, var48, var46, var47);
                        var7 = var49.u;
                        var8 = var49.textureVertexV;
                        var49 = method_4641(field_5502, var44, var45, var48, var46, var47);
                        var9 = var49.u;
                        var10 = var49.textureVertexV;
                        const var50 = var48 / 2;
                        if ((var46 & 1) === 0) {
                            if (var7 - var5 > var50) {
                                var7 -= var48;
                            } else if (var5 - var7 > var50) {
                                var7 += var48;
                            }

                            if (var9 - var5 > var50) {
                                var9 -= var48;
                            } else if (var5 - var9 > var50) {
                                var9 += var48;
                            }
                        } else {
                            if (var8 - var6 > var50) {
                                var8 -= var48;
                            } else if (var6 - var8 > var50) {
                                var8 += var48;
                            }

                            if (var10 - var6 > var50) {
                                var10 -= var48;
                            } else if (var6 - var10 > var50) {
                                var10 += var48;
                            }
                        }
                    } else if (var15 === 2) {
                        const var51 = this.textureFaceTranslationU![var11] / 256;
                        const var52 = this.textureFaceTranslationV![var11] / 256;
                        (
                            vec3.method_184 as ((arg0: typeof field_5501, arg1: typeof field_5500, arg2: typeof field_5503) => number[]) &
                                typeof vec3.method_184
                        )(field_5501, field_5500, field_5503);
                        (
                            vec3.method_184 as ((arg0: typeof field_5502, arg1: typeof field_5500, arg2: typeof field_5504) => number[]) &
                                typeof vec3.method_184
                        )(field_5502, field_5500, field_5504);
                        (
                            vec3.method_187 as ((arg0: typeof field_5504, arg1: typeof field_5503, arg2: typeof field_5505) => number[]) &
                                typeof vec3.method_187
                        )(field_5504, field_5503, field_5505);
                        mat4.method_368(var45, field_5505, field_5506);
                        field_5507[0] = 1 / (64 / this.textureFaceScaleX![var11]);
                        field_5507[1] = 1 / (64 / this.textureFaceScaleY![var11]);
                        field_5507[2] = 1 / (64 / this.textureFaceScaleZ![var11]);
                        (vec3.method_185 as ((arg0: typeof field_5506, arg1: typeof field_5507) => number[]) & typeof vec3.method_185)(
                            field_5506,
                            field_5507
                        );
                        const var53 = method_4642(field_5506);
                        let var54: {
                            // 831 obf: bootstrap.u
                            u: number;
                            // 831 obf: bootstrap._jpx
                            textureVertexV: number;
                        } = method_4643(field_5500, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.u;
                        var6 = var54.textureVertexV;
                        var54 = method_4643(field_5501, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.u;
                        var8 = var54.textureVertexV;
                        var54 = method_4643(field_5502, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.u;
                        var10 = var54.textureVertexV;
                    } else if (var15 === 3) {
                        let var55: {
                            // 831 obf: bootstrap.u
                            u: number;
                            // 831 obf: bootstrap._jpx
                            textureVertexV: number;
                        } = method_4640(field_5500, var44, var45, var46, var47);
                        var5 = var55.u;
                        var6 = var55.textureVertexV;
                        var55 = method_4640(field_5501, var44, var45, var46, var47);
                        var7 = var55.u;
                        var8 = var55.textureVertexV;
                        var55 = method_4640(field_5502, var44, var45, var46, var47);
                        var9 = var55.u;
                        var10 = var55.textureVertexV;
                        if ((var46 & 1) === 0) {
                            if (var7 - var5 > 0.5) {
                                var7 -= 1;
                            } else if (var5 - var7 > 0.5) {
                                var7 += 1;
                            }

                            if (var9 - var5 > 0.5) {
                                var9 -= 1;
                            } else if (var5 - var9 > 0.5) {
                                var9 += 1;
                            }
                        } else {
                            if (var8 - var6 > 0.5) {
                                var8 -= 1;
                            } else if (var6 - var8 > 0.5) {
                                var8 += 1;
                            }

                            if (var10 - var6 > 0.5) {
                                var10 -= 1;
                            } else if (var6 - var10 > 0.5) {
                                var10 += 1;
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
    }
};

// 831 obf: bootstrap.bwa.r
const method_4640 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
    (vec3.method_184 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(arg0, arg1);
    mat4.method_368(arg2, arg0);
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
        textureVertexV: var2
    };
};

// 831 obf: bootstrap.bwa.u
const method_4641 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
    (vec3.method_184 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(arg0, arg1);
    mat4.method_368(arg2, arg0);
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
        textureVertexV: var2
    };
};

// 831 obf: bootstrap.bwa.D
const method_4642 = (arg0: Float32Array) => {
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

// 831 obf: bootstrap.bwa.n
const method_4643 = (
    arg0: Float32Array,
    arg1: Float32Array,
    arg2: number,
    arg3: Float32Array,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number
) => {
    (vec3.method_184 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(arg0, arg1);
    mat4.method_368(arg3, arg0);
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
        textureVertexV: var2
    };
};

// 831 obf: bootstrap.bwa
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: (Model | null)[],
        arg2?: {
            // 831 obf: bootstrap._jnl
            modelVersion: number;
            // 831 obf: bootstrap._jnm
            vertexCount: number;
            // 831 obf: bootstrap._jnn
            vertexNormalCount: number;
            // 831 obf: bootstrap._jnp
            vertexX: Int32Array;
            // 831 obf: bootstrap._jnr
            vertexY: Int32Array;
            // 831 obf: bootstrap._jnt
            vertexZ: Int32Array;
            // 831 obf: bootstrap._jnv
            vertexLabels: Int32Array | undefined;
            // 831 obf: bootstrap._jnw
            labelVertices: Int32Array[];
            // 831 obf: bootstrap._jny
            vertexSource: Int16Array | undefined;
            // 831 obf: bootstrap._joa
            vertexTextureVertex: Uint16Array | undefined;
            // 831 obf: bootstrap._bor
            faceCount: number;
            // 831 obf: bootstrap._joc
            faceVertex1: Int16Array | undefined;
            // 831 obf: bootstrap._jod
            faceVertex2: Int16Array | undefined;
            // 831 obf: bootstrap._joe
            faceVertex3: Int16Array | undefined;
            // 831 obf: bootstrap._jof
            faceTypes: Int8Array | undefined;
            // 831 obf: bootstrap._jog
            facePriority: Int8Array | undefined;
            // 831 obf: bootstrap._joi
            modelPriority: number | undefined;
            // 831 obf: bootstrap._joj
            faceMapping: Uint16Array | undefined;
            // 831 obf: bootstrap._jol
            faceColour: Uint16Array | undefined;
            // 831 obf: bootstrap._jon
            faceTrans: Int8Array | undefined;
            // 831 obf: bootstrap._jdx
            faceAmbient: number;
            // 831 obf: bootstrap._jop
            faceMaterials: Uint16Array | undefined;
            // 831 obf: bootstrap._jor
            faceLabels: Int32Array | undefined;
            // 831 obf: bootstrap._jot
            faceSourceModel: Int16Array | undefined;
            // 831 obf: bootstrap._jou
            faceTextureVertexOffset1: Uint8Array | undefined;
            // 831 obf: bootstrap._jow
            faceTextureVertexOffset2: Uint8Array | undefined;
            // 831 obf: bootstrap._joy
            faceTextureVertexOffset3: Uint8Array | undefined;
            // 831 obf: bootstrap._joz
            faceUVs: Float32Array | undefined;
            // 831 obf: bootstrap._jpa
            textureFaceCount: number;
            // 831 obf: bootstrap._jpc
            textureFaceType: Int8Array | undefined;
            // 831 obf: bootstrap._jpd
            textureFaceVertex1: Int16Array | undefined;
            // 831 obf: bootstrap._jpe
            textureFaceVertex2: Int16Array | undefined;
            // 831 obf: bootstrap._jpf
            textureFaceVertex3: Int16Array | undefined;
            // 831 obf: bootstrap._jpg
            textureFaceScaleX: Int32Array | undefined;
            // 831 obf: bootstrap._jph
            textureFaceScaleY: Int32Array | undefined;
            // 831 obf: bootstrap._jpj
            textureFaceScaleZ: Int32Array | undefined;
            // 831 obf: bootstrap._jpl
            textureFaceSpeed: Int8Array | undefined;
            // 831 obf: bootstrap._jpm
            textureFaceTranslationU: Int8Array | undefined;
            // 831 obf: bootstrap._jpn
            textureFaceTranslationV: Int8Array | undefined;
            // 831 obf: bootstrap._jpo
            textureFaceRotation: Int8Array | undefined;
            // 831 obf: bootstrap._jpq
            textureFaceDirection: Int8Array | undefined;
            // 831 obf: bootstrap._jpv
            textureVertexCount: number;
            // 831 obf: bootstrap.u
            u: Float32Array | undefined;
            // 831 obf: bootstrap._jpx
            textureVertexV: Float32Array | undefined;
            // 831 obf: bootstrap._jpy
            particleEmitter: {
                field_1812: unknown;
                field_2101: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_2102: number;
            }[];
            // 831 obf: bootstrap._jpz
            particleEffector: { field_2103: unknown; field_2104: number }[];
            // 831 obf: bootstrap._jqa
            billboard: { field_1492: unknown; field_2105: number; field_2106: number | undefined; field_1493: unknown }[];
        },
        arg3?: Packet
    ): Model;
    readonly prototype: Model;
};
