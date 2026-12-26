import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 858 obf: bootstrap.yl
export type Model = ModelImpl;
// 858 obf: bootstrap.yl.y
let method_3435: (this: Model) => void;
// 858 obf: bootstrap.yl.M
let method_3436: (this: Model, arg0: Packet | undefined) => void;
// 858 obf: bootstrap.yl.k
let method_3437: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_1168: () => number;
              textureVertexCount: number;
              method_524: () => number;
              method_1169: () => number;
              method_93: () => number;
              method_1170: () => unknown;
              method_450: () => unknown;
              method_1171: () => number;
              method_1172: () => unknown;
              method_1173: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_1174: () => number | boolean;
              vertexCount: number;
              method_517: (arg0: number) => number;
              method_518: (arg0: number) => number;
              method_521: (arg0: number) => number;
              method_523: (arg0: number) => number;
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
              method_1175: (arg0: number) => number;
              method_451: (arg0: number) => number;
              method_1176: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_458: (arg0: number) => unknown;
              faceTextureVertexOffset1: number[];
              faceTextureVertexOffset2: number[];
              faceTextureVertexOffset3: number[];
              method_1177: (arg0: number) => number;
              method_525: (arg0: number) => number;
              method_1178: (arg0: number, arg1: number) => number;
              method_1179: (arg0: number) => number;
              method_1180: (arg0: number) => number;
              method_1181: (arg0: number) => number;
              faceMapping: number[];
              method_1182: (arg0: number) => number;
              method_1183: (arg0: number) => unknown;
              method_1184: (arg0: number) => unknown;
              method_1185: (arg0: number) => unknown;
              method_1186: (arg0: number) => number;
              method_1187: (arg0: number) => number;
              method_1188: (arg0: number) => number;
              method_1189: (arg0: number) => number;
              method_1190: (arg0: number) => number;
              method_1191: (arg0: number) => number;
              method_1192: (arg0: number) => number;
              method_1193: (arg0: number) => number;
              method_461: (arg0: unknown) => number;
              method_462: (arg0: unknown) => number;
              method_463: (arg0: unknown) => number;
              method_236: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 858 obf: bootstrap.yl.j
let method_3438: (this: Model) => void;
// 858 obf: bootstrap.yl.G
let method_3439: (this: Model) => void;

// 858 obf: bootstrap.yl.o
let field_3650 = 0;
// 858 obf: bootstrap.yl.C
const field_3651 = -1;
// 858 obf: bootstrap.yl.I
const field_3652 = -1;
// 858 obf: bootstrap.yl.x
const field_3653 = 65535;
// 858 obf: bootstrap.yl.F
const field_3654 = 65535;
// 858 obf: bootstrap.yl.J
const field_3655 = 65535;
// 858 obf: bootstrap.yl.t
const field_3656 = 32766;
// 858 obf: bootstrap.yl.i
const field_3657 = 65535;
// 858 obf: bootstrap.yl.h
const field_3658 = new Float32Array(3);
// 858 obf: bootstrap.yl.e
const field_3659 = new Float32Array(3);
// 858 obf: bootstrap.yl.c
const field_3660 = new Float32Array(3);
// 858 obf: bootstrap.yl.A
const field_3661 = new Float32Array(3);
// 858 obf: bootstrap.yl.z
const field_3662 = new Float32Array(3);
// 858 obf: bootstrap.yl.q
const field_3663 = new Float32Array(3);
// 858 obf: bootstrap.yl.v
const field_3664 = new Float32Array(3);
// 858 obf: bootstrap.yl.a
const field_3665 = new Float32Array(3);
// 858 obf: bootstrap.yl.d
const field_3666 = new Float32Array(3);
// 858 obf: bootstrap.yl.g
const field_3667 = new Float32Array(3);
// 858 obf: bootstrap.yl.E
const field_3668 = mat3_.create();
// 858 obf: bootstrap.yl.B
const field_3669 = mat3_.create();
// 858 obf: bootstrap.yl.b
const field_3670 = mat3_.create();
// 858 obf: bootstrap.yl.s
const field_3671 = 1;
// 858 obf: bootstrap.yl.K
const field_3672 = 3;
// 858 obf: bootstrap.yl.H
const field_3673 = 26;
// 858 obf: bootstrap.yl
class ModelImpl {
    // 858 obf: bootstrap.yl._jlg
    field_1149: number;
    // 858 obf: bootstrap.yl._jli
    readonly field_1150: number;
    // 858 obf: bootstrap.yl._jll
    field_1151: number | undefined;
    // 858 obf: bootstrap.yl._jlm
    modelVersion: number;
    // 858 obf: bootstrap.yl._jlo
    vertexCount: number;
    // 858 obf: bootstrap.yl._jlq
    vertexNormalCount: number;
    // 858 obf: bootstrap.yl._jlr
    vertexX: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jls
    vertexY: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jlu
    vertexZ: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jlv
    vertexLabels: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jlw
    labelVertices: Int32Array<ArrayBuffer>[] | undefined;
    // 858 obf: bootstrap.yl._jlx
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jly
    vertexTextureVertex: Uint16Array | undefined;
    // 858 obf: bootstrap.yl._boj
    faceCount: number;
    // 858 obf: bootstrap.yl._jlz
    faceVertex1: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jma
    faceVertex2: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmb
    faceVertex3: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmd
    faceTypes: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jme
    facePriority: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmg
    modelPriority: number | undefined;
    // 858 obf: bootstrap.yl._jmi
    faceMapping: Uint16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmk
    faceColour: Uint16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jml
    faceTrans: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jbq
    faceAmbient: number;
    // 858 obf: bootstrap.yl._jmn
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmo
    faceLabels: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmp
    faceSourceModel: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmq
    faceTextureVertexOffset1: Uint8Array | undefined;
    // 858 obf: bootstrap.yl._jms
    faceTextureVertexOffset2: Uint8Array | undefined;
    // 858 obf: bootstrap.yl._jmu
    faceTextureVertexOffset3: Uint8Array | undefined;
    // 858 obf: bootstrap.yl._jmw
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmx
    textureFaceCount: number;
    // 858 obf: bootstrap.yl._jmy
    textureFaceType: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jmz
    textureFaceVertex1: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jnb
    textureFaceVertex2: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jnc
    textureFaceVertex3: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jne
    textureFaceScaleX: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jnf
    textureFaceScaleY: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jng
    textureFaceScaleZ: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jnh
    textureFaceSpeed: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jni
    textureFaceTranslationU: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jnk
    textureFaceTranslationV: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jnl
    textureFaceRotation: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jnm
    textureFaceDirection: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: bootstrap.yl._jnn
    textureFaceCentroid: Float32Array[] | undefined;
    // 858 obf: bootstrap.yl._jno
    textureFaceMat3: Float32Array[] | undefined;
    // 858 obf: bootstrap.yl._jnq
    textureVertexCount: number;
    // 858 obf: bootstrap.yl.u
    u: Float32Array | undefined;
    // 858 obf: bootstrap.yl._jnt
    textureVertexV: Float32Array | undefined;
    // 858 obf: bootstrap.yl._jnu
    particleEmitter:
        { field_839: number; field_1144: number; field_1143: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 858 obf: bootstrap.yl._jnw
    particleEffector: { field_1145: number; field_1146: number }[] | undefined;
    // 858 obf: bootstrap.yl._jny
    billboard: { field_549: number; field_1147: number; field_550: number; field_1148: number | undefined }[] | undefined;

    // 858 obf: bootstrap.yl.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_1168: () => number;
            textureVertexCount: number;
            method_524: () => number;
            method_1169: () => number;
            method_93: () => number;
            method_1170: () => unknown;
            method_450: () => unknown;
            method_1171: () => number;
            method_1172: () => unknown;
            method_1173: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_1174: () => number | boolean;
            vertexCount: number;
            method_517: (arg0: number) => number;
            method_518: (arg0: number) => number;
            method_521: (arg0: number) => number;
            method_523: (arg0: number) => number;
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
            method_1175: (arg0: number) => number;
            method_451: (arg0: number) => number;
            method_1176: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_458: (arg0: number) => unknown;
            faceTextureVertexOffset1: number[];
            faceTextureVertexOffset2: number[];
            faceTextureVertexOffset3: number[];
            method_1177: (arg0: number) => number;
            method_525: (arg0: number) => number;
            method_1178: (arg0: number, arg1: number) => number;
            method_1179: (arg0: number) => number;
            method_1180: (arg0: number) => number;
            method_1181: (arg0: number) => number;
            faceMapping: number[];
            method_1182: (arg0: number) => number;
            method_1183: (arg0: number) => unknown;
            method_1184: (arg0: number) => unknown;
            method_1185: (arg0: number) => unknown;
            method_1186: (arg0: number) => number;
            method_1187: (arg0: number) => number;
            method_1188: (arg0: number) => number;
            method_1189: (arg0: number) => number;
            method_1190: (arg0: number) => number;
            method_1191: (arg0: number) => number;
            method_1192: (arg0: number) => number;
            method_1193: (arg0: number) => number;
            method_461: (arg0: unknown) => number;
            method_462: (arg0: unknown) => number;
            method_463: (arg0: unknown) => number;
            method_236: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 858 obf: bootstrap._jlm
            modelVersion: number;
            // 858 obf: bootstrap._jlo
            vertexCount: number;
            // 858 obf: bootstrap._jlq
            vertexNormalCount: number;
            // 858 obf: bootstrap._jlr
            vertexX: Int32Array<ArrayBuffer>;
            // 858 obf: bootstrap._jls
            vertexY: Int32Array<ArrayBuffer>;
            // 858 obf: bootstrap._jlu
            vertexZ: Int32Array<ArrayBuffer>;
            // 858 obf: bootstrap._jlv
            vertexLabels: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jlw
            labelVertices: Int32Array<ArrayBuffer>[];
            // 858 obf: bootstrap._jlx
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jly
            vertexTextureVertex: Uint16Array | undefined;
            // 858 obf: bootstrap._boj
            faceCount: number;
            // 858 obf: bootstrap._jlz
            faceVertex1: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jma
            faceVertex2: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmb
            faceVertex3: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmd
            faceTypes: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jme
            facePriority: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmg
            modelPriority: number | undefined;
            // 858 obf: bootstrap._jmi
            faceMapping: Uint16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmk
            faceColour: Uint16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jml
            faceTrans: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jbq
            faceAmbient: number;
            // 858 obf: bootstrap._jmn
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmo
            faceLabels: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmp
            faceSourceModel: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmq
            faceTextureVertexOffset1: Uint8Array | undefined;
            // 858 obf: bootstrap._jms
            faceTextureVertexOffset2: Uint8Array | undefined;
            // 858 obf: bootstrap._jmu
            faceTextureVertexOffset3: Uint8Array | undefined;
            // 858 obf: bootstrap._jmw
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmx
            textureFaceCount: number;
            // 858 obf: bootstrap._jmy
            textureFaceType: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jmz
            textureFaceVertex1: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jnb
            textureFaceVertex2: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jnc
            textureFaceVertex3: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jne
            textureFaceScaleX: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jnf
            textureFaceScaleY: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jng
            textureFaceScaleZ: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jnh
            textureFaceSpeed: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jni
            textureFaceTranslationU: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jnk
            textureFaceTranslationV: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jnl
            textureFaceRotation: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jnm
            textureFaceDirection: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: bootstrap._jnq
            textureVertexCount: number;
            // 858 obf: bootstrap.u
            u: Float32Array | undefined;
            // 858 obf: bootstrap._jnt
            textureVertexV: Float32Array | undefined;
            // 858 obf: bootstrap._jnu
            particleEmitter: {
                field_839: number;
                field_1143: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_1144: number;
            }[];
            // 858 obf: bootstrap._jnw
            particleEffector: { field_1145: number; field_1146: number }[];
            // 858 obf: bootstrap._jny
            billboard: { field_549: number; field_1147: number; field_1148: number | undefined; field_550: number }[];
        },
        arg3?: {
            // 858 obf: bootstrap._jed
            g1: () => number;

            // 858 obf: bootstrap._jeg
            g2: () => number;

            // 858 obf: bootstrap._jfl
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 858 obf: bootstrap._jel
            g4: () => number;

            // 858 obf: bootstrap._jei
            g2s: () => number;
        }
    ) {
        this.field_1149 = -1;
        this.field_1150 = HillChange.field_398;
        this.field_1151 = undefined;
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
            method_3436.call(this, arg0);
            method_3438.call(this);
            method_3439.call(this);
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
            this.field_1150 = arg3.g1();
            this.modelVersion = arg3.g1();
            this.vertexCount = arg3.g2();
            this.vertexNormalCount = arg3.g2();
            this.vertexX = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.vertexX.buffer, 0, this.vertexX.buffer.byteLength);
            this.vertexY = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.vertexY.buffer, 0, this.vertexY.buffer.byteLength);
            this.vertexZ = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.vertexZ.buffer, 0, this.vertexZ.buffer.byteLength);
            this.vertexLabels = this.method_1196(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.labelVertices = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.labelVertices[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.labelVertices[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_1196(arg3, Int16Array);
            this.vertexTextureVertex = this.method_1196(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.faceVertex1 = this.method_1196(arg3, Int16Array);
            this.faceVertex2 = this.method_1196(arg3, Int16Array);
            this.faceVertex3 = this.method_1196(arg3, Int16Array);
            this.faceTypes = this.method_1196(arg3, Int8Array);
            this.facePriority = this.method_1196(arg3, Int8Array);
            this.modelPriority = arg3.g2s();
            this.faceMapping = this.method_1196(arg3, Uint16Array);
            this.faceColour = this.method_1196(arg3, Uint16Array);
            this.faceTrans = this.method_1196(arg3, Int8Array);
            this.faceAmbient = arg3.g2();
            this.faceMaterials = this.method_1196(arg3, Uint16Array);
            this.faceLabels = this.method_1196(arg3, Int32Array);
            this.faceSourceModel = this.method_1196(arg3, Int16Array);
            this.faceTextureVertexOffset1 = this.method_1196(arg3, Uint8Array);
            this.faceTextureVertexOffset2 = this.method_1196(arg3, Uint8Array);
            this.faceTextureVertexOffset3 = this.method_1196(arg3, Uint8Array);
            this.faceUVs = this.method_1196(arg3, Float32Array);
            this.textureFaceCount = arg3.g2();
            this.textureFaceType = this.method_1196(arg3, Int8Array);
            this.textureFaceVertex1 = this.method_1196(arg3, Int16Array);
            this.textureFaceVertex2 = this.method_1196(arg3, Int16Array);
            this.textureFaceVertex3 = this.method_1196(arg3, Int16Array);
            this.textureFaceScaleX = this.method_1196(arg3, Int32Array);
            this.textureFaceScaleY = this.method_1196(arg3, Int32Array);
            this.textureFaceScaleZ = this.method_1196(arg3, Int32Array);
            this.textureFaceSpeed = this.method_1196(arg3, Int8Array);
            this.textureFaceTranslationU = this.method_1196(arg3, Int8Array);
            this.textureFaceTranslationV = this.method_1196(arg3, Int8Array);
            this.textureFaceRotation = this.method_1196(arg3, Int8Array);
            this.textureFaceDirection = this.method_1196(arg3, Int8Array);
            this.textureVertexCount = arg3.g2();
            this.u = this.method_1196(arg3, Float32Array);
            this.textureVertexV = this.method_1196(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_839: number;
                    field_1144: number;
                    field_1143: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 858 obf: bootstrap._joa
                              field_839: number;
                              // 858 obf: bootstrap._joc
                              field_1143: number;
                              // 858 obf: bootstrap._bpw
                              vertexA: number;
                              // 858 obf: bootstrap._bpy
                              vertexB: number;
                              // 858 obf: bootstrap._bqa
                              vertexC: number;
                              // 858 obf: bootstrap._jod
                              field_1144: number;
                              // 858 obf: bootstrap._joe
                              field_1145: number;
                              // 858 obf: bootstrap._jof
                              field_1146: number;
                          }
                        | { field_839: number; field_1144: number; field_1143: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_1145: number; field_1146: number } = (this.particleEmitter[var6] = {} as {
                        // 858 obf: bootstrap._joa
                        field_839: number;
                        // 858 obf: bootstrap._joc
                        field_1143: number;
                        // 858 obf: bootstrap._bpw
                        vertexA: number;
                        // 858 obf: bootstrap._bpy
                        vertexB: number;
                        // 858 obf: bootstrap._bqa
                        vertexC: number;
                        // 858 obf: bootstrap._jod
                        field_1144: number;
                        // 858 obf: bootstrap._joe
                        field_1145: number;
                        // 858 obf: bootstrap._jof
                        field_1146: number;
                    }) as {
                        field_839: number;
                        field_1144: number;
                        field_1143: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_839 = arg3.g2();
                    var7.field_1143 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_1144 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.particleEffector = new Array<{ field_1145: number; field_1146: number }>(var8);
                for (let var9 = 0; var9 < this.particleEffector.length; var9++) {
                    const var10:
                        | {
                              // 858 obf: bootstrap._joa
                              field_839: number;
                              // 858 obf: bootstrap._joc
                              field_1143: number;
                              // 858 obf: bootstrap._bpw
                              vertexA: number;
                              // 858 obf: bootstrap._bpy
                              vertexB: number;
                              // 858 obf: bootstrap._bqa
                              vertexC: number;
                              // 858 obf: bootstrap._jod
                              field_1144: number;
                              // 858 obf: bootstrap._joe
                              field_1145: number;
                              // 858 obf: bootstrap._jof
                              field_1146: number;
                          }
                        | { field_839: number; field_1144: number; field_1143: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_1145: number; field_1146: number } = (this.particleEffector[var9] = {} as {
                        // 858 obf: bootstrap._joa
                        field_839: number;
                        // 858 obf: bootstrap._joc
                        field_1143: number;
                        // 858 obf: bootstrap._bpw
                        vertexA: number;
                        // 858 obf: bootstrap._bpy
                        vertexB: number;
                        // 858 obf: bootstrap._bqa
                        vertexC: number;
                        // 858 obf: bootstrap._jod
                        field_1144: number;
                        // 858 obf: bootstrap._joe
                        field_1145: number;
                        // 858 obf: bootstrap._jof
                        field_1146: number;
                    }) as {
                        field_1145: number;
                        field_1146: number;
                    };
                    var10.field_1145 = arg3.g2();
                    var10.field_1146 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_549: number; field_1147: number; field_550: number; field_1148: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_549: number;
                        field_1147: number;
                        field_550: number;
                        field_1148: number | undefined;
                    });
                    var13.field_549 = arg3.g2();
                    var13.field_1147 = arg3.g2();
                    var13.field_1148 = arg3.g2();
                    var13.field_550 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_3437.call(this, arg1);
            method_3438.call(this);
            method_3439.call(this);
        } else {
            throw new Error('1186 ');
        }

        method_3435.call(this);
    }

    // 858 obf: bootstrap.yl._jol
    method_566(): number {
        return HillChange.field_398;
    }

    // 858 obf: bootstrap.yl._jon
    getModelVersion(): number {
        return this.modelVersion;
    }

    // 858 obf: bootstrap.yl._joo
    method_1194(): number {
        return this.field_1149;
    }

    // 858 obf: bootstrap.yl._joq
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 858 obf: bootstrap.yl._jos
    method_461(arg0: number): number {
        return this.vertexX![arg0];
    }

    // 858 obf: bootstrap.yl._jou
    method_462(arg0: number): number {
        return this.vertexY![arg0];
    }

    // 858 obf: bootstrap.yl._jow
    method_463(arg0: number): number {
        return this.vertexZ![arg0];
    }

    // 858 obf: bootstrap.yl._jox
    method_578(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.vertexX![arg0];
        arg1[1] = this.vertexY![arg0];
        arg1[2] = this.vertexZ![arg0];
        return arg1;
    }

    // 858 obf: bootstrap.yl._joy
    method_576(): boolean {
        return this.vertexLabels !== undefined;
    }

    // 858 obf: bootstrap.yl._bci
    method_236(arg0: number): number | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else if (this.vertexLabels[arg0] === field_3651) {
            return undefined;
        } else {
            return this.vertexLabels[arg0];
        }
    }

    // 858 obf: bootstrap.yl._jpa
    method_529(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else {
            arg1[0] = this.vertexLabels[this.faceVertex1![arg0]] === field_3651 ? undefined : this.vertexLabels[this.faceVertex1![arg0]];
            arg1[1] = this.vertexLabels[this.faceVertex2![arg0]] === field_3651 ? undefined : this.vertexLabels[this.faceVertex2![arg0]];
            arg1[2] = this.vertexLabels[this.faceVertex3![arg0]] === field_3651 ? undefined : this.vertexLabels[this.faceVertex3![arg0]];
            return arg1;
        }
    }

    // 858 obf: bootstrap.yl._jpb
    method_577(arg0: number): Int32Array {
        return this.labelVertices![arg0];
    }

    // 858 obf: bootstrap.yl._jpc
    getFaceCount(): number {
        return this.faceCount;
    }

    // 858 obf: bootstrap.yl._jpe
    method_459(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.faceVertex1![arg0];
        } else if (arg1 === 1) {
            var1 = this.faceVertex2![arg0];
        } else if (arg1 === 2) {
            var1 = this.faceVertex3![arg0];
        }

        if (var1 === field_3657) {
            var1 = undefined;
        }
        return var1;
    }

    // 858 obf: bootstrap.yl._jpg
    method_456(arg0: number): Float32Array {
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
        field_3667[0] = var4 - this.vertexX![var3];
        field_3667[1] = var5 - this.vertexY![var3];
        field_3667[2] = var6 - this.vertexZ![var3];
        const var8 = var7;
        vec3.cross(var8, field_3667);
        vec3.normalize(var8);
        return var8;
    }

    // 858 obf: bootstrap.yl._jpi
    method_1170(): boolean {
        return this.faceTypes !== undefined;
    }

    // 858 obf: bootstrap.yl._jpk
    method_1175(arg0: number): number {
        return this.faceTypes![arg0];
    }

    // 858 obf: bootstrap.yl._jpl
    method_453(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: bootstrap.yl._jpn
    method_455(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: bootstrap.yl._jpp
    method_450(): boolean {
        return this.facePriority !== undefined;
    }

    // 858 obf: bootstrap.yl._jpq
    method_451(arg0: number): number | undefined {
        if (this.facePriority === undefined) {
            return this.modelPriority;
        } else {
            return this.facePriority[arg0];
        }
    }

    // 858 obf: bootstrap.yl._jps
    method_1171(): number | undefined {
        return this.modelPriority;
    }

    // 858 obf: bootstrap.yl._jpu
    method_1173(): boolean {
        return this.faceMapping !== undefined;
    }

    // 858 obf: bootstrap.yl._jpw
    method_452(arg0: number): number | undefined {
        if (this.faceMapping !== undefined) {
            if (this.faceMapping[arg0] === field_3656 || this.faceMapping[arg0] === field_3655) {
                return undefined;
            } else {
                return this.faceMapping[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 858 obf: bootstrap.yl._jpx
    method_1177(arg0: number): number {
        return this.faceColour![arg0];
    }

    // 858 obf: bootstrap.yl._jpz
    method_1172(): boolean {
        return this.faceTrans !== undefined;
    }

    // 858 obf: bootstrap.yl._jqa
    method_1176(arg0: number): number {
        return this.faceTrans![arg0];
    }

    // 858 obf: bootstrap.yl._jqb
    method_454(
        arg0: number,
        arg1?: {
            // 858 obf: bootstrap._deo
            getSaturation: () => number;

            // 858 obf: bootstrap._dem
            getLightness: () => number;
        }
    ): number {
        const var1 = this.faceColour![arg0];
        let var2 = ColourUtils.method_241(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.faceAmbient, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.faceTrans !== undefined) {
            var3 |= 255 - this.faceTrans[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 858 obf: bootstrap.yl._jqd
    method_530(arg0: number): boolean {
        if (this.faceTrans === undefined) {
            return false;
        } else {
            return this.faceTrans[arg0] !== 0;
        }
    }

    // 858 obf: bootstrap.yl._jqe
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 858 obf: bootstrap.yl._jqf
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 858 obf: bootstrap.yl._jqg
    method_1174(): boolean {
        return this.faceLabels !== undefined;
    }

    // 858 obf: bootstrap.yl._bck
    method_458(arg0: number): number | undefined {
        if (this.faceLabels !== undefined) {
            if (this.faceLabels[arg0] === field_3652) {
                return undefined;
            } else {
                return this.faceLabels[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 858 obf: bootstrap.yl._jqh
    method_457(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 858 obf: bootstrap.yl._jqj
    method_1168(): number {
        return this.textureFaceCount;
    }

    // 858 obf: bootstrap.yl._jqk
    method_1182(arg0: number): number {
        return this.textureFaceType![arg0];
    }

    // 858 obf: bootstrap.yl._jql
    method_1183(arg0: number): number {
        return this.textureFaceVertex1![arg0];
    }

    // 858 obf: bootstrap.yl._jqm
    method_1184(arg0: number): number {
        return this.textureFaceVertex2![arg0];
    }

    // 858 obf: bootstrap.yl._jqn
    method_1185(arg0: number): number {
        return this.textureFaceVertex3![arg0];
    }

    // 858 obf: bootstrap.yl._jqp
    method_1186(arg0: number): number {
        return this.textureFaceScaleX![arg0];
    }

    // 858 obf: bootstrap.yl._jqq
    method_1187(arg0: number): number {
        return this.textureFaceScaleY![arg0];
    }

    // 858 obf: bootstrap.yl._jqs
    method_1188(arg0: number): number {
        return this.textureFaceScaleZ![arg0];
    }

    // 858 obf: bootstrap.yl._jqu
    method_1191(arg0: number): number {
        return this.textureFaceSpeed![arg0];
    }

    // 858 obf: bootstrap.yl._jqv
    method_1192(arg0: number): number {
        return this.textureFaceTranslationU![arg0];
    }

    // 858 obf: bootstrap.yl._jqw
    method_1193(arg0: number): number {
        return this.textureFaceTranslationV![arg0];
    }

    // 858 obf: bootstrap.yl._jqx
    method_1189(arg0: number): number {
        return this.textureFaceRotation![arg0];
    }

    // 858 obf: bootstrap.yl._jqz
    method_1190(arg0: number): number {
        return this.textureFaceDirection![arg0];
    }

    // 858 obf: bootstrap.yl._jrb
    method_524(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 858 obf: bootstrap.yl._jrd
    method_525(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_839;
    }

    // 858 obf: bootstrap.yl._jre
    method_1179(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_1144;
    }

    // 858 obf: bootstrap.yl._jrg
    method_526(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_1143;
    }

    // 858 obf: bootstrap.yl._jri
    method_1178(arg0: number, arg1: number): number | undefined {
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

    // 858 obf: bootstrap.yl._jrj
    method_527(arg0: number, arg1: number): Float32Array | undefined {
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

    // 858 obf: bootstrap.yl._jrl
    method_528(arg0: number, arg1: number): number | undefined {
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

            if (this.vertexLabels[var1!] === field_3651) {
                return undefined;
            }
            return this.vertexLabels[var1!];
        }
    }

    // 858 obf: bootstrap.yl._jrn
    method_1169(): number {
        if (this.particleEffector === undefined) {
            return 0;
        } else {
            return this.particleEffector.length;
        }
    }

    // 858 obf: bootstrap.yl._jro
    method_1180(arg0: number): number | undefined {
        return this.particleEffector?.[arg0].field_1145;
    }

    // 858 obf: bootstrap.yl._jrp
    method_1181(arg0: number): number | undefined {
        return this.particleEffector?.[arg0].field_1146;
    }

    // 858 obf: bootstrap.yl._fyj
    method_93(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 858 obf: bootstrap.yl._jrr
    method_517(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_549;
    }

    // 858 obf: bootstrap.yl._jrt
    method_518(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_1147;
    }

    // 858 obf: bootstrap.yl._jrv
    method_522(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_1147;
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

    // 858 obf: bootstrap.yl._jrw
    method_523(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_550;
    }

    // 858 obf: bootstrap.yl._jry
    method_519(arg0: number): number | undefined {
        if (this.billboard === undefined || this.vertexLabels === undefined) {
            return undefined;
        }
        const var1 = this.vertexLabels[this.faceVertex1![this.billboard[arg0].field_1147]];
        if (var1 === field_3651) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.yl._jrz
    method_520(arg0: number): number | undefined {
        if (this.billboard === undefined || this.faceLabels === undefined) {
            return undefined;
        } else {
            const var1 = this.faceLabels[this.billboard[arg0].field_1147];
            if (var1 === field_3652) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 858 obf: bootstrap.yl._jsa
    method_521(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_1148;
    }

    // 858 obf: bootstrap.yl._bdb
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
            { field_839: number; field_1144: number; field_1143: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        particleEffector: { field_1145: number; field_1146: number }[] | undefined;
        billboard: { field_549: number; field_1147: number; field_550: number; field_1148: number | undefined }[] | undefined;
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
            { field_839: number; field_1144: number; field_1143: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        particleEffector: { field_1145: number; field_1146: number }[] | undefined;
        billboard: { field_549: number; field_1147: number; field_550: number; field_1148: number | undefined }[] | undefined;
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

    // 858 obf: bootstrap.yl._fyr
    serializeToPacket(arg0: {
        // 858 obf: bootstrap._ggr
        p1: (arg0: number) => void;

        // 858 obf: bootstrap._ggs
        p2: (arg0: number | undefined) => void;

        // 858 obf: bootstrap._jea
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 858 obf: bootstrap._jde
        getPos: () => number;

        // 858 obf: bootstrap._jdc
        setPos: (arg0: number) => void;

        // 858 obf: bootstrap._jdn
        p4: (arg0: number) => void;

        // 858 obf: bootstrap.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_1150);
        arg0.p1(this.modelVersion);
        arg0.p2(this.vertexCount);
        arg0.p2(this.vertexNormalCount);
        arg0.pArrayBuffer(this.vertexX!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.vertexY!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.vertexZ!.buffer, 0, this.vertexCount * 4);
        this.method_1195(arg0, this.vertexLabels);
        if (this.labelVertices !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.labelVertices.length; var3++) {
                if (this.labelVertices[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.labelVertices[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.labelVertices[var3].buffer, 0, this.labelVertices[var3].buffer.byteLength);
                    var2++;
                }
            }
            const var4 = arg0.getPos();
            arg0.setPos(var1);
            arg0.p2(var2);
            arg0.setPos(var4);
        } else {
            arg0.p2(0);
        }
        this.method_1195(arg0, this.vertexSource);
        this.method_1195(arg0, this.vertexTextureVertex);
        arg0.p2(this.faceCount);
        this.method_1195(arg0, this.faceVertex1);
        this.method_1195(arg0, this.faceVertex2);
        this.method_1195(arg0, this.faceVertex3);
        this.method_1195(arg0, this.faceTypes);
        this.method_1195(arg0, this.facePriority);
        arg0.p2(this.modelPriority);
        this.method_1195(arg0, this.faceMapping);
        this.method_1195(arg0, this.faceColour);
        this.method_1195(arg0, this.faceTrans);
        arg0.p2(this.faceAmbient);
        this.method_1195(arg0, this.faceMaterials);
        this.method_1195(arg0, this.faceLabels);
        this.method_1195(arg0, this.faceSourceModel);
        this.method_1195(arg0, this.faceTextureVertexOffset1);
        this.method_1195(arg0, this.faceTextureVertexOffset2);
        this.method_1195(arg0, this.faceTextureVertexOffset3);
        this.method_1195(arg0, this.faceUVs);
        arg0.p2(this.textureFaceCount);
        this.method_1195(arg0, this.textureFaceType);
        this.method_1195(arg0, this.textureFaceVertex1);
        this.method_1195(arg0, this.textureFaceVertex2);
        this.method_1195(arg0, this.textureFaceVertex3);
        this.method_1195(arg0, this.textureFaceScaleX);
        this.method_1195(arg0, this.textureFaceScaleY);
        this.method_1195(arg0, this.textureFaceScaleZ);
        this.method_1195(arg0, this.textureFaceSpeed);
        this.method_1195(arg0, this.textureFaceTranslationU);
        this.method_1195(arg0, this.textureFaceTranslationV);
        this.method_1195(arg0, this.textureFaceRotation);
        this.method_1195(arg0, this.textureFaceDirection);
        arg0.p2(this.textureVertexCount);
        this.method_1195(arg0, this.u);
        this.method_1195(arg0, this.textureVertexV);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 858 obf: bootstrap._joa
                    field_839: number;
                    // 858 obf: bootstrap._joc
                    field_1143: number;
                    // 858 obf: bootstrap._bpw
                    vertexA: number;
                    // 858 obf: bootstrap._bpy
                    vertexB: number;
                    // 858 obf: bootstrap._bqa
                    vertexC: number;
                    // 858 obf: bootstrap._jod
                    field_1144: number;
                    // 858 obf: bootstrap._joe
                    field_1145: number;
                    // 858 obf: bootstrap._jof
                    field_1146: number;
                };
                arg0.p2(var6.field_839);
                arg0.p2(var6.field_1143);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_1144);
            }
        } else {
            arg0.p2(0);
        }
        if (this.particleEffector !== undefined) {
            arg0.p2(this.particleEffector.length);
            for (let var7 = 0; var7 < this.particleEffector.length; var7++) {
                const var8 = this.particleEffector[var7] as {
                    // 858 obf: bootstrap._joa
                    field_839: number;
                    // 858 obf: bootstrap._joc
                    field_1143: number;
                    // 858 obf: bootstrap._bpw
                    vertexA: number;
                    // 858 obf: bootstrap._bpy
                    vertexB: number;
                    // 858 obf: bootstrap._bqa
                    vertexC: number;
                    // 858 obf: bootstrap._jod
                    field_1144: number;
                    // 858 obf: bootstrap._joe
                    field_1145: number;
                    // 858 obf: bootstrap._jof
                    field_1146: number;
                };
                arg0.p2(var8.field_1145);
                arg0.p2(var8.field_1146);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_549);
                arg0.p2(var10.field_1147);
                arg0.p2(var10.field_1148);
                arg0.p2(var10.field_550);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 858 obf: bootstrap.yl._jsl
    method_1195(
        arg0: {
            // 858 obf: bootstrap._ggr
            p1: (arg0: number) => void;

            // 858 obf: bootstrap._jdn
            p4: (arg0: number) => void;

            // 858 obf: bootstrap._jea
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1?: Int32Array | Int16Array | Uint16Array | Int8Array | Uint8Array | Float32Array
    ): void {
        if (arg1 !== undefined) {
            arg0.p1(1);
            arg0.p4(arg1.buffer.byteLength);
            arg0.pArrayBuffer(arg1.buffer as ArrayBuffer, 0, arg1.buffer.byteLength);
        } else {
            arg0.p1(0);
        }
    }

    // 858 obf: bootstrap.yl._jsn
    method_1196<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 858 obf: bootstrap._jed
            g1: () => number;

            // 858 obf: bootstrap._jel
            g4: () => number;

            // 858 obf: bootstrap._jfl
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1: new (buffer: ArrayBuffer) => T
    ): T | undefined {
        const var1 = arg0.g1() === 1;
        if (var1) {
            const var2 = new arg1(new ArrayBuffer(arg0.g4()));
            arg0.gArrayBuffer(var2.buffer, 0, var2.buffer.byteLength);
            return var2;
        } else {
            return undefined;
        }
    }

    // 858 obf: bootstrap.yl._jso
    clone(): Model {
        let var1:
            { field_839: number; field_1143: number; vertexA: number; vertexB: number; vertexC: number; field_1144: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_839: number;
                field_1143: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_1144: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 858 obf: bootstrap._joa
                    field_839: number;
                    // 858 obf: bootstrap._joc
                    field_1143: number;
                    // 858 obf: bootstrap._bpw
                    vertexA: number;
                    // 858 obf: bootstrap._bpy
                    vertexB: number;
                    // 858 obf: bootstrap._bqa
                    vertexC: number;
                    // 858 obf: bootstrap._jod
                    field_1144: number;
                    // 858 obf: bootstrap._joe
                    field_1145: number;
                    // 858 obf: bootstrap._jof
                    field_1146: number;
                };
                var1[var2] = {
                    field_839: var3.field_839,
                    field_1143: var3.field_1143,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_1144: var3.field_1144
                };
            }
        }
        let var4: { field_1145: number; field_1146: number }[] | undefined;
        if (this.particleEffector !== undefined) {
            var4 = new Array<{ field_1145: number; field_1146: number }>(this.particleEffector.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.particleEffector[var5] as {
                    // 858 obf: bootstrap._joa
                    field_839: number;
                    // 858 obf: bootstrap._joc
                    field_1143: number;
                    // 858 obf: bootstrap._bpw
                    vertexA: number;
                    // 858 obf: bootstrap._bpy
                    vertexB: number;
                    // 858 obf: bootstrap._bqa
                    vertexC: number;
                    // 858 obf: bootstrap._jod
                    field_1144: number;
                    // 858 obf: bootstrap._joe
                    field_1145: number;
                    // 858 obf: bootstrap._jof
                    field_1146: number;
                };
                var4[var5] = {
                    field_1145: var6.field_1145,
                    field_1146: var6.field_1146
                };
            }
        }
        let var7: { field_549: number; field_1147: number; field_1148: number | undefined; field_550: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_549: number; field_1147: number; field_1148: number | undefined; field_550: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_549: var9.field_549,
                    field_1147: var9.field_1147,
                    field_1148: var9.field_1148,
                    field_550: var9.field_550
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

    // 858 obf: bootstrap.yl._jsp
    method_531(arg0: {
        // 858 obf: bootstrap._bce
        method_98: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_3654) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_98(this.billboard[var6].field_549);
                const var8 = var7.getMaterialID();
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

    // 858 obf: bootstrap.yl.translate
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
        method_3435.call(this);
    }

    // 858 obf: bootstrap.yl.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.vertexX![var3] * var2 - this.vertexY![var3] * var1) >> Trig.field_783;
                this.vertexY![var3] = (this.vertexY![var3] * var2 + this.vertexX![var3] * var1) >> Trig.field_783;
                this.vertexX![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.vertexY![var7] * var6 + this.vertexZ![var7] * var5) >> Trig.field_783;
                this.vertexZ![var7] = (this.vertexZ![var7] * var6 - this.vertexY![var7] * var5) >> Trig.field_783;
                this.vertexY![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.vertexZ![var11] * var9 + this.vertexX![var11] * var10) >> Trig.field_783;
                this.vertexZ![var11] = (this.vertexZ![var11] * var10 - this.vertexX![var11] * var9) >> Trig.field_783;
                this.vertexX![var11] = var12;
            }
        }
    }

    // 858 obf: bootstrap.yl._jsr
    scaleByPowerOfTwo(arg0: number): undefined;
    scaleByPowerOfTwo(this: Model, arg0: number): undefined {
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
        method_3435.call(this);
    }

    // 858 obf: bootstrap.yl.scale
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
        method_3435.call(this);
    }

    // 858 obf: bootstrap.yl._jst
    method_1197(): void;
    method_1197(this: Model): void {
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
        method_3435.call(this);
    }

    // 858 obf: bootstrap.yl._jsv
    recolour(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    recolour(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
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
            method_3435.call(this);
        }
    }

    // 858 obf: bootstrap.yl._jsw
    method_1198(arg0: number, arg1: number): void;
    method_1198(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.faceColour![var2];
            if (var3 === arg0) {
                this.faceColour![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_3435.call(this);
        }
    }

    // 858 obf: bootstrap.yl._jsy
    retexture(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    retexture(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_3654;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_3435.call(this);
        }
    }

    // 858 obf: bootstrap.yl._jsz
    method_1199(arg0: number, arg1: number): undefined;
    method_1199(this: Model, arg0: number, arg1: number): undefined {
        if (this.faceMaterials === undefined) {
            return;
        }
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.faceMaterials[var2];
            if (var3 === arg0) {
                let var4 = arg1;
                if (var4 === undefined) {
                    var4 = field_3654;
                }
                this.faceMaterials[var2] = var4;
                var1 = true;
            }
        }
        if (var1) {
            method_3435.call(this);
        }
    }

    // 858 obf: bootstrap.yl._jtb
    method_1200(arg0: number): void;
    method_1200(this: Model, arg0: number): void {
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
        method_3435.call(this);
    }

    // 858 obf: bootstrap.yl._jtd
    method_637(): undefined {
        if (this.vertexLabels === undefined || this.labelVertices !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.vertexNormalCount;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.vertexLabels[var4];
            if (var5 !== field_3651) {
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
            if (var8 !== field_3651) {
                this.labelVertices[var8][var1[var8]++] = var7;
            }
        }
    }

    // 858 obf: bootstrap.yl._jte
    method_460(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.yl.y
method_3435 = function initializeModel(this: Model): void {
    this.field_1149 = field_3650++;
};

// 858 obf: bootstrap.yl.M
method_3436 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_398) {
        throw new Error('1187 ' + var11);
    }
    this.field_1151 = var4.g1();
    this.modelVersion = var4.g1();
    var4.setPos(arg0!.getSize() - field_3673);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.textureFaceCount = var4.g2();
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
    const var25 = var4.g2();
    const var26 = var4.g2();
    const var27 = var4.g2();
    const var28 = var4.g2();
    const var29 = var4.g2();
    let var30 = var4.g2();
    let var31 = var4.g2();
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
        var4.setPos(field_3672);
        for (let var35 = 0; var35 < this.textureFaceCount; var35++) {
            const var36 = (this.textureFaceType[var35] = var4.g1s());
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
    let var37 = field_3672 + this.textureFaceCount;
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
        var64.pos = arg0!.getSize() - field_3673 - 1;
        var64.pos -= var64.g1() - 1;
        this.textureVertexCount = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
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
            var72 = var5.gSmart1or2s();
        }
        let var73 = 0;
        if ((var71 & 2) !== 0) {
            var73 = -var6.gSmart1or2s();
        }
        let var74 = 0;
        if ((var71 & 4) !== 0) {
            var74 = var7.gSmart1or2s();
        }
        var67 = this.vertexX[var70] = var67 + var72;
        var68 = this.vertexY[var70] = var68 + var73;
        var69 = this.vertexZ[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.vertexLabels![var70] = var8.gSmart1or2null();
            } else {
                this.vertexLabels![var70] = var8.g1();
                if (this.vertexLabels![var70] === 255) {
                    this.vertexLabels![var70] = field_3651;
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
            this.u[var2] = var5.g2s() / 4096;
            this.textureVertexV[var2] = var6.g2s() / 4096;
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
        this.faceColour[var75] = var4.g2();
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
                this.faceLabels![var75] = var8.gSmart1or2null();
            } else {
                this.faceLabels![var75] = var8.g1();
                if (this.faceLabels![var75] === 255) {
                    this.faceLabels![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.faceMapping !== undefined) {
            if (this.faceMaterials![var75] !== field_3654) {
                if (this.modelVersion >= 16) {
                    this.faceMapping[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.faceMapping[var75] = var10.g1() - 1;
                }
            } else {
                this.faceMapping[var75] = field_3655;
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
            var79 = var4.gSmart1or2s() + var82;
            var82 = var79;
            var80 = var4.gSmart1or2s() + var82;
            var82 = var80;
            var81 = var4.gSmart1or2s() + var82;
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
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.faceVertex1[var83] = var79;
            this.faceVertex2[var83] = var80;
            this.faceVertex3[var83] = var81;
            if (var81 > this.vertexNormalCount) {
                this.vertexNormalCount = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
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
            var81 = var4.gSmart1or2s() + var82;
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
            this.textureFaceVertex1![var87] = var4.g2s();
            this.textureFaceVertex2![var87] = var4.g2s();
            this.textureFaceVertex3![var87] = var4.g2s();
        } else {
            this.textureFaceVertex1![var87] = var5.g2s();
            this.textureFaceVertex2![var87] = var5.g2s();
            this.textureFaceVertex3![var87] = var5.g2s();
            if (this.modelVersion < 15) {
                this.textureFaceScaleX![var87] = var6.g2();
                if (this.modelVersion < 14) {
                    this.textureFaceScaleY![var87] = var6.g2();
                } else {
                    this.textureFaceScaleY![var87] = var6.g3();
                }
                this.textureFaceScaleZ![var87] = var6.g2();
            } else {
                this.textureFaceScaleX![var87] = var6.g3();
                this.textureFaceScaleY![var87] = var6.g3();
                this.textureFaceScaleZ![var87] = var6.g3();
            }
            this.textureFaceRotation![var87] = var7.g1();
            this.textureFaceDirection![var87] = var8.g1s();
            this.textureFaceSpeed![var87] = var9.g1s();
            if (var88 === 2) {
                this.textureFaceTranslationU![var87] = var9.g1s();
                this.textureFaceTranslationV![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_839: number;
                field_1144: number;
                field_1143: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.facePriority![var92];
                }
                this.particleEmitter[var90] = {
                    field_839: var91,
                    field_1143: var92,
                    vertexA: this.faceVertex1[var92],
                    vertexB: this.faceVertex2[var92],
                    vertexC: this.faceVertex3[var92],
                    field_1144: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.particleEffector = new Array<{ field_1145: number; field_1146: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.particleEffector[var95] = {
                    field_1145: var96,
                    field_1146: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_549: number; field_1147: number; field_550: number; field_1148: number | undefined }>(var98);
            for (let var99 = 0; var99 < var98; var99++) {
                const var100 = var4.g2();
                const var101 = var4.g2();

                if (var18) {
                    var1 = var4.gSmart1or2null();
                    if (var1 === -1) {
                        var1 = undefined;
                    }
                } else {
                    var1 = var4.g1();
                    if (var1 === 255) {
                        var1 = undefined;
                    }
                }
                const var102 = var4.g1s();
                this.billboard[var99] = {
                    field_549: var100,
                    field_1147: var101,
                    field_1148: var1,
                    field_550: var102
                };
            }
        }
    }
};

// 858 obf: bootstrap.yl.k
method_3437 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_1168: () => number;
              textureVertexCount: number;
              method_524: () => number;
              method_1169: () => number;
              method_93: () => number;
              method_1170: () => unknown;
              method_450: () => unknown;
              method_1171: () => number;
              method_1172: () => unknown;
              method_1173: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_1174: () => number | boolean;
              vertexCount: number;
              method_517: (arg0: number) => number;
              method_518: (arg0: number) => number;
              method_521: (arg0: number) => number;
              method_523: (arg0: number) => number;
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
              method_1175: (arg0: number) => number;
              method_451: (arg0: number) => number;
              method_1176: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_458: (arg0: number) => unknown;
              faceTextureVertexOffset1: number[];
              faceTextureVertexOffset2: number[];
              faceTextureVertexOffset3: number[];
              method_1177: (arg0: number) => number;
              method_525: (arg0: number) => number;
              method_1178: (arg0: number, arg1: number) => number;
              method_1179: (arg0: number) => number;
              method_1180: (arg0: number) => number;
              method_1181: (arg0: number) => number;
              faceMapping: number[];
              method_1182: (arg0: number) => number;
              method_1183: (arg0: number) => unknown;
              method_1184: (arg0: number) => unknown;
              method_1185: (arg0: number) => unknown;
              method_1186: (arg0: number) => number;
              method_1187: (arg0: number) => number;
              method_1188: (arg0: number) => number;
              method_1189: (arg0: number) => number;
              method_1190: (arg0: number) => number;
              method_1191: (arg0: number) => number;
              method_1192: (arg0: number) => number;
              method_1193: (arg0: number) => number;
              method_461: (arg0: unknown) => number;
              method_462: (arg0: unknown) => number;
              method_463: (arg0: unknown) => number;
              method_236: (arg0: unknown) => number;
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
            // 858 obf: bootstrap._joq
            getVertexCount: () => number;

            // 858 obf: bootstrap._jpc
            getFaceCount: () => number;

            // 858 obf: bootstrap._jqj
            method_1168: () => number;
            // 858 obf: bootstrap._jnq
            textureVertexCount: number;

            // 858 obf: bootstrap._jrb
            method_524: () => number;

            // 858 obf: bootstrap._jrn
            method_1169: () => number;

            // 858 obf: bootstrap._fyj
            method_93: () => number;

            // 858 obf: bootstrap._jpi
            method_1170: () => unknown;

            // 858 obf: bootstrap._jpp
            method_450: () => unknown;

            // 858 obf: bootstrap._jps
            method_1171: () => number;

            // 858 obf: bootstrap._jpz
            method_1172: () => unknown;

            // 858 obf: bootstrap._jpu
            method_1173: () => unknown;

            // 858 obf: bootstrap._jqe
            hasFaceMaterials: () => number | boolean;

            // 858 obf: bootstrap._jqg
            method_1174: () => number | boolean;
            // 858 obf: bootstrap._jlo
            vertexCount: number;

            // 858 obf: bootstrap._jrr
            method_517: (arg0: number) => number;

            // 858 obf: bootstrap._jrt
            method_518: (arg0: number) => number;

            // 858 obf: bootstrap._jsa
            method_521: (arg0: number) => number;

            // 858 obf: bootstrap._jrw
            method_523: (arg0: number) => number;
            // 858 obf: bootstrap._boj
            faceCount: number;
            // 858 obf: bootstrap._jlz
            faceVertex1: number[];
            // 858 obf: bootstrap._jma
            faceVertex2: number[];
            // 858 obf: bootstrap._jmb
            faceVertex3: number[];
            // 858 obf: bootstrap._jlr
            vertexX: number[];
            // 858 obf: bootstrap._jls
            vertexY: number[];
            // 858 obf: bootstrap._jlu
            vertexZ: number[];
            // 858 obf: bootstrap._jly
            vertexTextureVertex: number[];
            // 858 obf: bootstrap.u
            u: number[];
            // 858 obf: bootstrap._jnt
            textureVertexV: number[];
            // 858 obf: bootstrap._jlv
            vertexLabels: number[];

            // 858 obf: bootstrap._jpk
            method_1175: (arg0: number) => number;

            // 858 obf: bootstrap._jpq
            method_451: (arg0: number) => number;

            // 858 obf: bootstrap._jqa
            method_1176: (arg0: number) => number;

            // 858 obf: bootstrap._jqf
            getFaceMaterial: (arg0: number) => unknown;

            // 858 obf: bootstrap._bck
            method_458: (arg0: number) => unknown;
            // 858 obf: bootstrap._jmq
            faceTextureVertexOffset1: number[];
            // 858 obf: bootstrap._jms
            faceTextureVertexOffset2: number[];
            // 858 obf: bootstrap._jmu
            faceTextureVertexOffset3: number[];

            // 858 obf: bootstrap._jpx
            method_1177: (arg0: number) => number;

            // 858 obf: bootstrap._jrd
            method_525: (arg0: number) => number;

            // 858 obf: bootstrap._jri
            method_1178: (arg0: number, arg1: number) => number;

            // 858 obf: bootstrap._jre
            method_1179: (arg0: number) => number;

            // 858 obf: bootstrap._jro
            method_1180: (arg0: number) => number;

            // 858 obf: bootstrap._jrp
            method_1181: (arg0: number) => number;
            // 858 obf: bootstrap._jmi
            faceMapping: number[];

            // 858 obf: bootstrap._jqk
            method_1182: (arg0: number) => number;

            // 858 obf: bootstrap._jql
            method_1183: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqm
            method_1184: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqn
            method_1185: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqp
            method_1186: (arg0: number) => number;

            // 858 obf: bootstrap._jqq
            method_1187: (arg0: number) => number;

            // 858 obf: bootstrap._jqs
            method_1188: (arg0: number) => number;

            // 858 obf: bootstrap._jqx
            method_1189: (arg0: number) => number;

            // 858 obf: bootstrap._jqz
            method_1190: (arg0: number) => number;

            // 858 obf: bootstrap._jqu
            method_1191: (arg0: number) => number;

            // 858 obf: bootstrap._jqv
            method_1192: (arg0: number) => number;

            // 858 obf: bootstrap._jqw
            method_1193: (arg0: number) => number;

            // 858 obf: bootstrap._jos
            method_461: (arg0: unknown) => number;

            // 858 obf: bootstrap._jou
            method_462: (arg0: unknown) => number;

            // 858 obf: bootstrap._jow
            method_463: (arg0: unknown) => number;

            // 858 obf: bootstrap._bci
            method_236: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.textureFaceCount += var12.method_1168();
            this.textureVertexCount += var12.textureVertexCount;
            var8 += var12.method_524();
            var9 += var12.method_1169();
            var10 += var12.method_93();
            var2 = +var2 | +(var12.method_1170() as number);
            if (var12.method_450()) {
                var3 = true;
            } else {
                if (this.modelPriority === undefined) {
                    this.modelPriority = var12.method_1171();
                }
                if (this.modelPriority !== var12.method_1171()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_1172() as number);
            var5 = +var5 | +(var12.method_1173() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_1174();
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
        this.billboard = new Array<{ field_549: number; field_1147: number; field_550: number; field_1148: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_839: number;
            field_1144: number;
            field_1143: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.particleEffector = new Array<{ field_1145: number; field_1146: number }>(var9);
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
            // 858 obf: bootstrap._joq
            getVertexCount: () => number;

            // 858 obf: bootstrap._jpc
            getFaceCount: () => number;

            // 858 obf: bootstrap._jqj
            method_1168: () => number;
            // 858 obf: bootstrap._jnq
            textureVertexCount: number;

            // 858 obf: bootstrap._jrb
            method_524: () => number;

            // 858 obf: bootstrap._jrn
            method_1169: () => number;

            // 858 obf: bootstrap._fyj
            method_93: () => number;

            // 858 obf: bootstrap._jpi
            method_1170: () => unknown;

            // 858 obf: bootstrap._jpp
            method_450: () => unknown;

            // 858 obf: bootstrap._jps
            method_1171: () => number;

            // 858 obf: bootstrap._jpz
            method_1172: () => unknown;

            // 858 obf: bootstrap._jpu
            method_1173: () => unknown;

            // 858 obf: bootstrap._jqe
            hasFaceMaterials: () => number | boolean;

            // 858 obf: bootstrap._jqg
            method_1174: () => number | boolean;
            // 858 obf: bootstrap._jlo
            vertexCount: number;

            // 858 obf: bootstrap._jrr
            method_517: (arg0: number) => number;

            // 858 obf: bootstrap._jrt
            method_518: (arg0: number) => number;

            // 858 obf: bootstrap._jsa
            method_521: (arg0: number) => number;

            // 858 obf: bootstrap._jrw
            method_523: (arg0: number) => number;
            // 858 obf: bootstrap._boj
            faceCount: number;
            // 858 obf: bootstrap._jlz
            faceVertex1: number[];
            // 858 obf: bootstrap._jma
            faceVertex2: number[];
            // 858 obf: bootstrap._jmb
            faceVertex3: number[];
            // 858 obf: bootstrap._jlr
            vertexX: number[];
            // 858 obf: bootstrap._jls
            vertexY: number[];
            // 858 obf: bootstrap._jlu
            vertexZ: number[];
            // 858 obf: bootstrap._jly
            vertexTextureVertex: number[];
            // 858 obf: bootstrap.u
            u: number[];
            // 858 obf: bootstrap._jnt
            textureVertexV: number[];
            // 858 obf: bootstrap._jlv
            vertexLabels: number[];

            // 858 obf: bootstrap._jpk
            method_1175: (arg0: number) => number;

            // 858 obf: bootstrap._jpq
            method_451: (arg0: number) => number;

            // 858 obf: bootstrap._jqa
            method_1176: (arg0: number) => number;

            // 858 obf: bootstrap._jqf
            getFaceMaterial: (arg0: number) => unknown;

            // 858 obf: bootstrap._bck
            method_458: (arg0: number) => unknown;
            // 858 obf: bootstrap._jmq
            faceTextureVertexOffset1: number[];
            // 858 obf: bootstrap._jms
            faceTextureVertexOffset2: number[];
            // 858 obf: bootstrap._jmu
            faceTextureVertexOffset3: number[];

            // 858 obf: bootstrap._jpx
            method_1177: (arg0: number) => number;

            // 858 obf: bootstrap._jrd
            method_525: (arg0: number) => number;

            // 858 obf: bootstrap._jri
            method_1178: (arg0: number, arg1: number) => number;

            // 858 obf: bootstrap._jre
            method_1179: (arg0: number) => number;

            // 858 obf: bootstrap._jro
            method_1180: (arg0: number) => number;

            // 858 obf: bootstrap._jrp
            method_1181: (arg0: number) => number;
            // 858 obf: bootstrap._jmi
            faceMapping: number[];

            // 858 obf: bootstrap._jqk
            method_1182: (arg0: number) => number;

            // 858 obf: bootstrap._jql
            method_1183: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqm
            method_1184: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqn
            method_1185: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqp
            method_1186: (arg0: number) => number;

            // 858 obf: bootstrap._jqq
            method_1187: (arg0: number) => number;

            // 858 obf: bootstrap._jqs
            method_1188: (arg0: number) => number;

            // 858 obf: bootstrap._jqx
            method_1189: (arg0: number) => number;

            // 858 obf: bootstrap._jqz
            method_1190: (arg0: number) => number;

            // 858 obf: bootstrap._jqu
            method_1191: (arg0: number) => number;

            // 858 obf: bootstrap._jqv
            method_1192: (arg0: number) => number;

            // 858 obf: bootstrap._jqw
            method_1193: (arg0: number) => number;

            // 858 obf: bootstrap._jos
            method_461: (arg0: unknown) => number;

            // 858 obf: bootstrap._jou
            method_462: (arg0: unknown) => number;

            // 858 obf: bootstrap._jow
            method_463: (arg0: unknown) => number;

            // 858 obf: bootstrap._bci
            method_236: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_93();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_549: var20.method_517(var23),
                    field_1147: var20.method_518(var23) + this.faceCount,
                    field_1148: var20.method_521(var23),
                    field_550: var20.method_523(var23)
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
                        this.vertexLabels[this.vertexCount] = var20.vertexLabels != null ? var20.vertexLabels[var26] : field_3651;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_1170()) {
                        this.faceTypes![this.faceCount] = var20.method_1175(var33);
                    }
                }
                if (var3) {
                    if (var20.method_450()) {
                        this.facePriority![this.faceCount] = var20.method_451(var33);
                    } else {
                        this.facePriority![this.faceCount] = var20.method_1171();
                    }
                }
                if (var4) {
                    if (var20.method_1172()) {
                        this.faceTrans![this.faceCount] = var20.method_1176(var33);
                    } else {
                        this.faceTrans![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_3654;
                    }
                }
                if (var7) {
                    if (var20.method_1174() && var20.method_458(var33) !== undefined) {
                        this.faceLabels![this.faceCount] = var20.method_458(var33) as number;
                    } else {
                        this.faceLabels![this.faceCount] = field_3652;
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
                this.faceColour[this.faceCount] = var20.method_1177(var33);
                this.faceCount++;
            }
            const var34 = var20.method_524();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_839: number; field_1144: number; field_1143: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_839: number; vertexA: number; vertexB: number; vertexC: number; field_1144: number }) = {
                    field_839: var20.method_525(var35),
                    vertexA: var15[var20.method_1178(var35, 0)],
                    vertexB: var15[var20.method_1178(var35, 1)],
                    vertexC: var15[var20.method_1178(var35, 2)],
                    field_1144: var20.method_1179(var35)
                };
                var8++;
            }
            const var36 = var20.method_1169();
            for (let var37 = 0; var37 < var36; var37++) {
                this.particleEffector![var9] = {
                    field_1145: var20.method_1180(var37),
                    field_1146: var15[var20.method_1181(var37)]
                };
                var9++;
            }
        }
    }
    if (this.textureVertexCount > 0) {
        (
            SortUtils.method_1166 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_1166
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
            // 858 obf: bootstrap._joq
            getVertexCount: () => number;

            // 858 obf: bootstrap._jpc
            getFaceCount: () => number;

            // 858 obf: bootstrap._jqj
            method_1168: () => number;
            // 858 obf: bootstrap._jnq
            textureVertexCount: number;

            // 858 obf: bootstrap._jrb
            method_524: () => number;

            // 858 obf: bootstrap._jrn
            method_1169: () => number;

            // 858 obf: bootstrap._fyj
            method_93: () => number;

            // 858 obf: bootstrap._jpi
            method_1170: () => unknown;

            // 858 obf: bootstrap._jpp
            method_450: () => unknown;

            // 858 obf: bootstrap._jps
            method_1171: () => number;

            // 858 obf: bootstrap._jpz
            method_1172: () => unknown;

            // 858 obf: bootstrap._jpu
            method_1173: () => unknown;

            // 858 obf: bootstrap._jqe
            hasFaceMaterials: () => number | boolean;

            // 858 obf: bootstrap._jqg
            method_1174: () => number | boolean;
            // 858 obf: bootstrap._jlo
            vertexCount: number;

            // 858 obf: bootstrap._jrr
            method_517: (arg0: number) => number;

            // 858 obf: bootstrap._jrt
            method_518: (arg0: number) => number;

            // 858 obf: bootstrap._jsa
            method_521: (arg0: number) => number;

            // 858 obf: bootstrap._jrw
            method_523: (arg0: number) => number;
            // 858 obf: bootstrap._boj
            faceCount: number;
            // 858 obf: bootstrap._jlz
            faceVertex1: number[];
            // 858 obf: bootstrap._jma
            faceVertex2: number[];
            // 858 obf: bootstrap._jmb
            faceVertex3: number[];
            // 858 obf: bootstrap._jlr
            vertexX: number[];
            // 858 obf: bootstrap._jls
            vertexY: number[];
            // 858 obf: bootstrap._jlu
            vertexZ: number[];
            // 858 obf: bootstrap._jly
            vertexTextureVertex: number[];
            // 858 obf: bootstrap.u
            u: number[];
            // 858 obf: bootstrap._jnt
            textureVertexV: number[];
            // 858 obf: bootstrap._jlv
            vertexLabels: number[];

            // 858 obf: bootstrap._jpk
            method_1175: (arg0: number) => number;

            // 858 obf: bootstrap._jpq
            method_451: (arg0: number) => number;

            // 858 obf: bootstrap._jqa
            method_1176: (arg0: number) => number;

            // 858 obf: bootstrap._jqf
            getFaceMaterial: (arg0: number) => unknown;

            // 858 obf: bootstrap._bck
            method_458: (arg0: number) => unknown;
            // 858 obf: bootstrap._jmq
            faceTextureVertexOffset1: number[];
            // 858 obf: bootstrap._jms
            faceTextureVertexOffset2: number[];
            // 858 obf: bootstrap._jmu
            faceTextureVertexOffset3: number[];

            // 858 obf: bootstrap._jpx
            method_1177: (arg0: number) => number;

            // 858 obf: bootstrap._jrd
            method_525: (arg0: number) => number;

            // 858 obf: bootstrap._jri
            method_1178: (arg0: number, arg1: number) => number;

            // 858 obf: bootstrap._jre
            method_1179: (arg0: number) => number;

            // 858 obf: bootstrap._jro
            method_1180: (arg0: number) => number;

            // 858 obf: bootstrap._jrp
            method_1181: (arg0: number) => number;
            // 858 obf: bootstrap._jmi
            faceMapping: number[];

            // 858 obf: bootstrap._jqk
            method_1182: (arg0: number) => number;

            // 858 obf: bootstrap._jql
            method_1183: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqm
            method_1184: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqn
            method_1185: (arg0: number) => unknown;

            // 858 obf: bootstrap._jqp
            method_1186: (arg0: number) => number;

            // 858 obf: bootstrap._jqq
            method_1187: (arg0: number) => number;

            // 858 obf: bootstrap._jqs
            method_1188: (arg0: number) => number;

            // 858 obf: bootstrap._jqx
            method_1189: (arg0: number) => number;

            // 858 obf: bootstrap._jqz
            method_1190: (arg0: number) => number;

            // 858 obf: bootstrap._jqu
            method_1191: (arg0: number) => number;

            // 858 obf: bootstrap._jqv
            method_1192: (arg0: number) => number;

            // 858 obf: bootstrap._jqw
            method_1193: (arg0: number) => number;

            // 858 obf: bootstrap._jos
            method_461: (arg0: unknown) => number;

            // 858 obf: bootstrap._jou
            method_462: (arg0: unknown) => number;

            // 858 obf: bootstrap._jow
            method_463: (arg0: unknown) => number;

            // 858 obf: bootstrap._bci
            method_236: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_1173() ? var43.faceMapping[var45] : field_3655;
                    this.faceMapping![var40++] = var46 !== field_3656 && var46 !== field_3655 ? var46 + this.textureFaceCount : var46;
                }
            }
            const var47 = var43.method_1168();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.textureFaceType![this.textureFaceCount] = var43.method_1182(var48));
                if (var49 === 0) {
                    this.textureFaceVertex1![this.textureFaceCount] = method_3440.call(this, var43, var43.method_1183(var48), var42);
                    this.textureFaceVertex2![this.textureFaceCount] = method_3440.call(this, var43, var43.method_1184(var48), var42);
                    this.textureFaceVertex3![this.textureFaceCount] = method_3440.call(this, var43, var43.method_1185(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.textureFaceVertex1![this.textureFaceCount] = var43.method_1183(var48) as number;
                    this.textureFaceVertex2![this.textureFaceCount] = var43.method_1184(var48) as number;
                    this.textureFaceVertex3![this.textureFaceCount] = var43.method_1185(var48) as number;
                    this.textureFaceScaleX![this.textureFaceCount] = var43.method_1186(var48);
                    this.textureFaceScaleY![this.textureFaceCount] = var43.method_1187(var48);
                    this.textureFaceScaleZ![this.textureFaceCount] = var43.method_1188(var48);
                    this.textureFaceRotation![this.textureFaceCount] = var43.method_1189(var48);
                    this.textureFaceDirection![this.textureFaceCount] = var43.method_1190(var48);
                    this.textureFaceSpeed![this.textureFaceCount] = var43.method_1191(var48);
                }
                if (var49 === 2) {
                    this.textureFaceTranslationU![this.textureFaceCount] = var43.method_1192(var48);
                    this.textureFaceTranslationV![this.textureFaceCount] = var43.method_1193(var48);
                }
                this.textureFaceCount++;
            }
        }
    }
};

// 858 obf: bootstrap.yl.n
const method_3440 = function initializeModel(
    this: Model,
    arg0: {
        method_461: (arg0: unknown) => number;
        method_462: (arg0: unknown) => number;
        method_463: (arg0: unknown) => number;
        method_236: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_461(arg1);
    const var2 = arg0.method_462(arg1);
    const var3 = arg0.method_463(arg1);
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
    let var5 = arg0.method_236(arg1);
    if (var5 === undefined) {
        var5 = field_3651;
    }
    this.vertexLabels![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 858 obf: bootstrap.yl.j
method_3438 = function initializeModel(this: Model): void {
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
            if (this.faceMapping[var9] !== field_3656 && this.faceMapping[var9] !== field_3655) {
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
                        field_3665[0] = 1;
                        field_3665[2] = 1;
                    } else if (var17 > 0) {
                        field_3665[0] = 1;
                        field_3665[2] = var17 / 1024;
                    } else {
                        field_3665[2] = 1;
                        field_3665[0] = -var17 / 1024;
                    }

                    field_3665[1] = 64 / this.textureFaceScaleY![var15];
                } else if (var16 === 2) {
                    field_3665[0] = 64 / this.textureFaceScaleX![var15];
                    field_3665[1] = 64 / this.textureFaceScaleY![var15];
                    field_3665[2] = 64 / this.textureFaceScaleZ![var15];
                } else {
                    field_3665[0] = this.textureFaceScaleX![var15] / 1024;
                    field_3665[1] = this.textureFaceScaleY![var15] / 1024;
                    field_3665[2] = this.textureFaceScaleZ![var15] / 1024;
                }

                const var18 = (this.textureFaceRotation![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_3669[0] = var19;
                field_3669[1] = 0;
                field_3669[2] = var20;
                field_3669[3] = 0;
                field_3669[4] = 1;
                field_3669[5] = 0;
                field_3669[6] = -var20;
                field_3669[7] = 0;
                field_3669[8] = var19;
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
                    mat3_.set(field_3669, field_3670);
                } else {
                    if (var24 != 0) {
                        var21 = -this.textureFaceVertex3![var15] / var24;
                        var22 = this.textureFaceVertex1![var15] / var24;
                    }
                    field_3668[0] = var19 + var21 * var21 * var23;
                    field_3668[1] = var22 * var20;
                    field_3668[2] = var22 * var21 * var23;
                    field_3668[3] = -var22 * var20;
                    field_3668[4] = var19;
                    field_3668[5] = var21 * var20;
                    field_3668[6] = var21 * var22 * var23;
                    field_3668[7] = -var21 * var20;
                    field_3668[8] = var19 + var22 * var22 * var23;
                    field_3670[0] = field_3669[0] * field_3668[0] + field_3669[1] * field_3668[3] + field_3669[2] * field_3668[6];
                    field_3670[1] = field_3669[0] * field_3668[1] + field_3669[1] * field_3668[4] + field_3669[2] * field_3668[7];
                    field_3670[2] = field_3669[0] * field_3668[2] + field_3669[1] * field_3668[5] + field_3669[2] * field_3668[8];
                    field_3670[3] = field_3669[3] * field_3668[0] + field_3669[4] * field_3668[3] + field_3669[5] * field_3668[6];
                    field_3670[4] = field_3669[3] * field_3668[1] + field_3669[4] * field_3668[4] + field_3669[5] * field_3668[7];
                    field_3670[5] = field_3669[3] * field_3668[2] + field_3669[4] * field_3668[5] + field_3669[5] * field_3668[8];
                    field_3670[6] = field_3669[6] * field_3668[0] + field_3669[7] * field_3668[3] + field_3669[8] * field_3668[6];
                    field_3670[7] = field_3669[6] * field_3668[1] + field_3669[7] * field_3668[4] + field_3669[8] * field_3668[7];
                    field_3670[8] = field_3669[6] * field_3668[2] + field_3669[7] * field_3668[5] + field_3669[8] * field_3668[8];
                }
                field_3670[0] *= field_3665[0];
                field_3670[1] *= field_3665[0];
                field_3670[2] *= field_3665[0];
                field_3670[3] *= field_3665[1];
                field_3670[4] *= field_3665[1];
                field_3670[5] *= field_3665[1];
                field_3670[6] *= field_3665[2];
                field_3670[7] *= field_3665[2];
                field_3670[8] *= field_3665[2];
                mat3_.transpose(field_3670);
                this.textureFaceMat3[var15] = mat3_.toMat4(field_3670);
            }
        }
    }
};

// 858 obf: bootstrap.yl.G
method_3439 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_3654) {
            let var11 = field_3655;
            if (this.faceMapping !== undefined) {
                var11 = this.faceMapping[var4];
            }
            if (var11 === field_3655) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_3656) {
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
                    field_3658[0] = this.vertexX![var1];
                    field_3658[1] = -this.vertexY![var1];
                    field_3658[2] = this.vertexZ![var1];
                    field_3659[0] = this.vertexX![var2];
                    field_3659[1] = -this.vertexY![var2];
                    field_3659[2] = this.vertexZ![var2];
                    field_3660[0] = this.vertexX![var3];
                    field_3660[1] = -this.vertexY![var3];
                    field_3660[2] = this.vertexZ![var3];
                    const var44 = this.textureFaceCentroid![var11];
                    const var45 = this.textureFaceMat3![var11];
                    const var46 = this.textureFaceDirection![var11];
                    const var47 = this.textureFaceSpeed![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.textureFaceScaleZ![var11] / 1024;
                        let var49: {
                            // 858 obf: bootstrap.u
                            u: number;
                            // 858 obf: bootstrap._jnt
                            textureVertexV: number;
                        } = method_3442(field_3658, var44, var45, var48, var46, var47);
                        var5 = var49.u;
                        var6 = var49.textureVertexV;
                        var49 = method_3442(field_3659, var44, var45, var48, var46, var47);
                        var7 = var49.u;
                        var8 = var49.textureVertexV;
                        var49 = method_3442(field_3660, var44, var45, var48, var46, var47);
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
                        vec3.subtract(field_3659, field_3658, field_3661);
                        vec3.subtract(field_3660, field_3658, field_3662);
                        vec3.cross(field_3662, field_3661, field_3663);
                        mat4.multiplyVec3(var45, field_3663, field_3664);
                        field_3665[0] = 1 / (64 / this.textureFaceScaleX![var11]);
                        field_3665[1] = 1 / (64 / this.textureFaceScaleY![var11]);
                        field_3665[2] = 1 / (64 / this.textureFaceScaleZ![var11]);
                        vec3.multiply(field_3664, field_3665);
                        const var53 = method_3443(field_3664);
                        let var54: {
                            // 858 obf: bootstrap.u
                            u: number;
                            // 858 obf: bootstrap._jnt
                            textureVertexV: number;
                        } = method_3444(field_3658, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.u;
                        var6 = var54.textureVertexV;
                        var54 = method_3444(field_3659, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.u;
                        var8 = var54.textureVertexV;
                        var54 = method_3444(field_3660, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.u;
                        var10 = var54.textureVertexV;
                    } else if (var15 === 3) {
                        let var55: {
                            // 858 obf: bootstrap.u
                            u: number;
                            // 858 obf: bootstrap._jnt
                            textureVertexV: number;
                        } = method_3441(field_3658, var44, var45, var46, var47);
                        var5 = var55.u;
                        var6 = var55.textureVertexV;
                        var55 = method_3441(field_3659, var44, var45, var46, var47);
                        var7 = var55.u;
                        var8 = var55.textureVertexV;
                        var55 = method_3441(field_3660, var44, var45, var46, var47);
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

// 858 obf: bootstrap.yl.r
const method_3441 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
    vec3.subtract(arg0, arg1);
    mat4.multiplyVec3(arg2, arg0);
    vec3.normalize(arg0);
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

// 858 obf: bootstrap.yl.u
const method_3442 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
    vec3.subtract(arg0, arg1);
    mat4.multiplyVec3(arg2, arg0);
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

// 858 obf: bootstrap.yl.D
const method_3443 = (arg0: Float32Array) => {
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

// 858 obf: bootstrap.yl.m
const method_3444 = (
    arg0: Float32Array,
    arg1: Float32Array,
    arg2: number,
    arg3: Float32Array,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number
) => {
    vec3.subtract(arg0, arg1);
    mat4.multiplyVec3(arg3, arg0);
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

// 858 obf: bootstrap.yl
export const Model = ModelImpl as new (
    arg0?: Packet,
    arg1?: (Model | null)[],
    arg2?: {
        // 858 obf: bootstrap._jlm
        modelVersion: number;
        // 858 obf: bootstrap._jlo
        vertexCount: number;
        // 858 obf: bootstrap._jlq
        vertexNormalCount: number;
        // 858 obf: bootstrap._jlr
        vertexX: Int32Array;
        // 858 obf: bootstrap._jls
        vertexY: Int32Array;
        // 858 obf: bootstrap._jlu
        vertexZ: Int32Array;
        // 858 obf: bootstrap._jlv
        vertexLabels: Int32Array | undefined;
        // 858 obf: bootstrap._jlw
        labelVertices: Int32Array[];
        // 858 obf: bootstrap._jlx
        vertexSource: Int16Array | undefined;
        // 858 obf: bootstrap._jly
        vertexTextureVertex: Uint16Array | undefined;
        // 858 obf: bootstrap._boj
        faceCount: number;
        // 858 obf: bootstrap._jlz
        faceVertex1: Int16Array | undefined;
        // 858 obf: bootstrap._jma
        faceVertex2: Int16Array | undefined;
        // 858 obf: bootstrap._jmb
        faceVertex3: Int16Array | undefined;
        // 858 obf: bootstrap._jmd
        faceTypes: Int8Array | undefined;
        // 858 obf: bootstrap._jme
        facePriority: Int8Array | undefined;
        // 858 obf: bootstrap._jmg
        modelPriority: number | undefined;
        // 858 obf: bootstrap._jmi
        faceMapping: Uint16Array | undefined;
        // 858 obf: bootstrap._jmk
        faceColour: Uint16Array | undefined;
        // 858 obf: bootstrap._jml
        faceTrans: Int8Array | undefined;
        // 858 obf: bootstrap._jbq
        faceAmbient: number;
        // 858 obf: bootstrap._jmn
        faceMaterials: Uint16Array | undefined;
        // 858 obf: bootstrap._jmo
        faceLabels: Int32Array | undefined;
        // 858 obf: bootstrap._jmp
        faceSourceModel: Int16Array | undefined;
        // 858 obf: bootstrap._jmq
        faceTextureVertexOffset1: Uint8Array | undefined;
        // 858 obf: bootstrap._jms
        faceTextureVertexOffset2: Uint8Array | undefined;
        // 858 obf: bootstrap._jmu
        faceTextureVertexOffset3: Uint8Array | undefined;
        // 858 obf: bootstrap._jmw
        faceUVs: Float32Array | undefined;
        // 858 obf: bootstrap._jmx
        textureFaceCount: number;
        // 858 obf: bootstrap._jmy
        textureFaceType: Int8Array | undefined;
        // 858 obf: bootstrap._jmz
        textureFaceVertex1: Int16Array | undefined;
        // 858 obf: bootstrap._jnb
        textureFaceVertex2: Int16Array | undefined;
        // 858 obf: bootstrap._jnc
        textureFaceVertex3: Int16Array | undefined;
        // 858 obf: bootstrap._jne
        textureFaceScaleX: Int32Array | undefined;
        // 858 obf: bootstrap._jnf
        textureFaceScaleY: Int32Array | undefined;
        // 858 obf: bootstrap._jng
        textureFaceScaleZ: Int32Array | undefined;
        // 858 obf: bootstrap._jnh
        textureFaceSpeed: Int8Array | undefined;
        // 858 obf: bootstrap._jni
        textureFaceTranslationU: Int8Array | undefined;
        // 858 obf: bootstrap._jnk
        textureFaceTranslationV: Int8Array | undefined;
        // 858 obf: bootstrap._jnl
        textureFaceRotation: Int8Array | undefined;
        // 858 obf: bootstrap._jnm
        textureFaceDirection: Int8Array | undefined;
        // 858 obf: bootstrap._jnq
        textureVertexCount: number;
        // 858 obf: bootstrap.u
        u: Float32Array | undefined;
        // 858 obf: bootstrap._jnt
        textureVertexV: Float32Array | undefined;
        // 858 obf: bootstrap._jnu
        particleEmitter: { field_839: number; field_1143: number; vertexA: number; vertexB: number; vertexC: number; field_1144: number }[];
        // 858 obf: bootstrap._jnw
        particleEffector: { field_1145: number; field_1146: number }[];
        // 858 obf: bootstrap._jny
        billboard: { field_549: number; field_1147: number; field_1148: number | undefined; field_550: number }[];
    },
    arg3?: Packet
) => Model;
