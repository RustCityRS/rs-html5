import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 855 obf: f.dcr
export type Model = ModelImpl;
// 855 obf: f.dcr.v
let method_6370: (this: Model) => void;
// 855 obf: f.dcr.K
let method_6371: (this: Model, arg0: Packet | undefined) => void;
// 855 obf: f.dcr.k
let method_6372: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6030: () => number;
              textureVertexCount: number;
              method_5908: () => number;
              method_6031: () => number;
              method_5832: () => number;
              method_6032: () => unknown;
              method_5907: () => unknown;
              method_6033: () => number;
              method_6034: () => unknown;
              method_6035: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6036: () => number | boolean;
              vertexCount: number;
              method_5989: (arg0: number) => number;
              method_5990: (arg0: number) => number;
              method_5993: (arg0: number) => number;
              method_5995: (arg0: number) => number;
              faceCount: number;
              faceVertex1: number[];
              faceVertex2: number[];
              faceVertex3: number[];
              vertexX: number[];
              vertexY: number[];
              vertexZ: number[];
              vertexTextureVertex: number[];
              field_7661: number[];
              textureVertexV: number[];
              vertexLabels: number[];
              method_6037: (arg0: number) => number;
              method_5914: (arg0: number) => number;
              method_6038: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_5837: (arg0: number) => unknown;
              faceTextureVertexOffset1: number[];
              faceTextureVertexOffset2: number[];
              faceTextureVertexOffset3: number[];
              method_6039: (arg0: number) => number;
              method_5996: (arg0: number) => number;
              method_6040: (arg0: number, arg1: number) => number;
              method_6041: (arg0: number) => number;
              method_6042: (arg0: number) => number;
              method_6043: (arg0: number) => number;
              faceMapping: number[];
              method_6044: (arg0: number) => number;
              method_6045: (arg0: number) => unknown;
              method_6046: (arg0: number) => unknown;
              method_6047: (arg0: number) => unknown;
              method_6048: (arg0: number) => number;
              method_6049: (arg0: number) => number;
              method_6050: (arg0: number) => number;
              method_6051: (arg0: number) => number;
              method_6052: (arg0: number) => number;
              method_6053: (arg0: number) => number;
              method_6054: (arg0: number) => number;
              method_6055: (arg0: number) => number;
              method_5892: (arg0: unknown) => number;
              method_5893: (arg0: unknown) => number;
              method_5894: (arg0: unknown) => number;
              method_5836: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 855 obf: f.dcr.j
let method_6373: (this: Model) => void;
// 855 obf: f.dcr.E
let method_6374: (this: Model) => void;

// 855 obf: f.dcr.m
let field_8401 = 0;
// 855 obf: f.dcr.A
const field_8402 = -1;
// 855 obf: f.dcr.G
const field_8403 = -1;
// 855 obf: f.dcr.u
const field_8404 = 65535;
// 855 obf: f.dcr.D
const field_8405 = 65535;
// 855 obf: f.dcr.H
const field_8406 = 65535;
// 855 obf: f.dcr.r
const field_8407 = 32766;
// 855 obf: f.dcr.i
const field_8408 = 65535;
// 855 obf: f.dcr.h
const field_8409 = new Float32Array(3);
// 855 obf: f.dcr.e
const field_8410 = new Float32Array(3);
// 855 obf: f.dcr.c
const field_8411 = new Float32Array(3);
// 855 obf: f.dcr.y
const field_8412 = new Float32Array(3);
// 855 obf: f.dcr.x
const field_8413 = new Float32Array(3);
// 855 obf: f.dcr.q
const field_8414 = new Float32Array(3);
// 855 obf: f.dcr.t
const field_8415 = new Float32Array(3);
// 855 obf: f.dcr.a
const field_8416 = new Float32Array(3);
// 855 obf: f.dcr.d
const field_8417 = new Float32Array(3);
// 855 obf: f.dcr.g
const field_8418 = new Float32Array(3);
// 855 obf: f.dcr.C
const field_8419 = mat3_.create();
// 855 obf: f.dcr.z
const field_8420 = mat3_.create();
// 855 obf: f.dcr.b
const field_8421 = mat3_.create();
// 855 obf: f.dcr.p
const field_8422 = 1;
// 855 obf: f.dcr.I
const field_8423 = 3;
// 855 obf: f.dcr.F
const field_8424 = 26;
// 855 obf: f.dcr
class ModelImpl {
    // 855 obf: f.dcr._pex
    field_7767: number;
    // 855 obf: f.dcr._pez
    private readonly field_7768: number;
    // 855 obf: f.dcr._pfc
    field_7769: number | undefined;
    // 855 obf: f.dcr._jld
    modelVersion: number;
    // 855 obf: f.dcr._jlf
    vertexCount: number;
    // 855 obf: f.dcr._jlh
    vertexNormalCount: number;
    // 855 obf: f.dcr._jli
    vertexX: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jlk
    vertexY: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jlm
    vertexZ: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jln
    vertexLabels: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jlo
    labelVertices: Int32Array<ArrayBuffer>[] | undefined;
    // 855 obf: f.dcr._jlq
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jls
    vertexTextureVertex: Uint16Array | undefined;
    // 855 obf: f.dcr._cab
    faceCount: number;
    // 855 obf: f.dcr._jlu
    faceVertex1: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jlw
    faceVertex2: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jly
    faceVertex3: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jma
    faceTypes: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmc
    facePriority: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jme
    modelPriority: number | undefined;
    // 855 obf: f.dcr._jmf
    faceMapping: Uint16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmg
    faceColour: Uint16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmh
    faceTrans: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jbt
    faceAmbient: number;
    // 855 obf: f.dcr._jmi
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmj
    faceLabels: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmk
    faceSourceModel: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jml
    faceTextureVertexOffset1: Uint8Array | undefined;
    // 855 obf: f.dcr._jmm
    faceTextureVertexOffset2: Uint8Array | undefined;
    // 855 obf: f.dcr._jmn
    faceTextureVertexOffset3: Uint8Array | undefined;
    // 855 obf: f.dcr._jmp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmq
    textureFaceCount: number;
    // 855 obf: f.dcr._jmr
    textureFaceType: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jms
    textureFaceVertex1: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmt
    textureFaceVertex2: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmu
    textureFaceVertex3: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmw
    textureFaceScaleX: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmx
    textureFaceScaleY: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jmz
    textureFaceScaleZ: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jna
    textureFaceSpeed: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jnc
    textureFaceTranslationU: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jnd
    textureFaceTranslationV: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jne
    textureFaceRotation: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._jng
    textureFaceDirection: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: f.dcr._phk
    textureFaceCentroid: Float32Array[] | undefined;
    // 855 obf: f.dcr._phl
    textureFaceMat3: Float32Array[] | undefined;
    // 855 obf: f.dcr._jnm
    textureVertexCount: number;
    // 855 obf: f.dcr._gmc
    field_7661: Float32Array | undefined;
    // 855 obf: f.dcr._jno
    textureVertexV: Float32Array | undefined;
    // 855 obf: f.dcr._jnp
    particleEmitter:
        { field_7760: number; field_7762: number; field_7761: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 855 obf: f.dcr._jnr
    particleEffector: { field_7763: number; field_7764: number }[] | undefined;
    // 855 obf: f.dcr._jns
    billboard: { field_7737: number; field_7765: number; field_7738: number; field_7766: number | undefined }[] | undefined;

    // 855 obf: f.dcr.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_6030: () => number;
            textureVertexCount: number;
            method_5908: () => number;
            method_6031: () => number;
            method_5832: () => number;
            method_6032: () => unknown;
            method_5907: () => unknown;
            method_6033: () => number;
            method_6034: () => unknown;
            method_6035: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_6036: () => number | boolean;
            vertexCount: number;
            method_5989: (arg0: number) => number;
            method_5990: (arg0: number) => number;
            method_5993: (arg0: number) => number;
            method_5995: (arg0: number) => number;
            faceCount: number;
            faceVertex1: number[];
            faceVertex2: number[];
            faceVertex3: number[];
            vertexX: number[];
            vertexY: number[];
            vertexZ: number[];
            vertexTextureVertex: number[];
            field_7661: number[];
            textureVertexV: number[];
            vertexLabels: number[];
            method_6037: (arg0: number) => number;
            method_5914: (arg0: number) => number;
            method_6038: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_5837: (arg0: number) => unknown;
            faceTextureVertexOffset1: number[];
            faceTextureVertexOffset2: number[];
            faceTextureVertexOffset3: number[];
            method_6039: (arg0: number) => number;
            method_5996: (arg0: number) => number;
            method_6040: (arg0: number, arg1: number) => number;
            method_6041: (arg0: number) => number;
            method_6042: (arg0: number) => number;
            method_6043: (arg0: number) => number;
            faceMapping: number[];
            method_6044: (arg0: number) => number;
            method_6045: (arg0: number) => unknown;
            method_6046: (arg0: number) => unknown;
            method_6047: (arg0: number) => unknown;
            method_6048: (arg0: number) => number;
            method_6049: (arg0: number) => number;
            method_6050: (arg0: number) => number;
            method_6051: (arg0: number) => number;
            method_6052: (arg0: number) => number;
            method_6053: (arg0: number) => number;
            method_6054: (arg0: number) => number;
            method_6055: (arg0: number) => number;
            method_5892: (arg0: unknown) => number;
            method_5893: (arg0: unknown) => number;
            method_5894: (arg0: unknown) => number;
            method_5836: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 855 obf: f._jld
            modelVersion: number;
            // 855 obf: f._jlf
            vertexCount: number;
            // 855 obf: f._jlh
            vertexNormalCount: number;
            // 855 obf: f._jli
            vertexX: Int32Array<ArrayBuffer>;
            // 855 obf: f._jlk
            vertexY: Int32Array<ArrayBuffer>;
            // 855 obf: f._jlm
            vertexZ: Int32Array<ArrayBuffer>;
            // 855 obf: f._jln
            vertexLabels: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: f._jlo
            labelVertices: Int32Array<ArrayBuffer>[];
            // 855 obf: f._jlq
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jls
            vertexTextureVertex: Uint16Array | undefined;
            // 855 obf: f._cab
            faceCount: number;
            // 855 obf: f._jlu
            faceVertex1: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jlw
            faceVertex2: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jly
            faceVertex3: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jma
            faceTypes: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmc
            facePriority: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jme
            modelPriority: number | undefined;
            // 855 obf: f._jmf
            faceMapping: Uint16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmg
            faceColour: Uint16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmh
            faceTrans: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jbt
            faceAmbient: number;
            // 855 obf: f._jmi
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmj
            faceLabels: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmk
            faceSourceModel: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jml
            faceTextureVertexOffset1: Uint8Array | undefined;
            // 855 obf: f._jmm
            faceTextureVertexOffset2: Uint8Array | undefined;
            // 855 obf: f._jmn
            faceTextureVertexOffset3: Uint8Array | undefined;
            // 855 obf: f._jmp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmq
            textureFaceCount: number;
            // 855 obf: f._jmr
            textureFaceType: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jms
            textureFaceVertex1: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmt
            textureFaceVertex2: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmu
            textureFaceVertex3: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmw
            textureFaceScaleX: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmx
            textureFaceScaleY: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: f._jmz
            textureFaceScaleZ: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: f._jna
            textureFaceSpeed: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jnc
            textureFaceTranslationU: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jnd
            textureFaceTranslationV: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jne
            textureFaceRotation: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jng
            textureFaceDirection: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: f._jnm
            textureVertexCount: number;
            // 855 obf: f._gmc
            field_7661: Float32Array | undefined;
            // 855 obf: f._jno
            textureVertexV: Float32Array | undefined;
            // 855 obf: f._jnp
            particleEmitter: {
                field_7760: number;
                field_7761: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_7762: number;
            }[];
            // 855 obf: f._jnr
            particleEffector: { field_7763: number; field_7764: number }[];
            // 855 obf: f._jns
            billboard: { field_7737: number; field_7765: number; field_7766: number | undefined; field_7738: number }[];
        },
        arg3?: Packet
    ) {
        this.field_7767 = -1;
        this.field_7768 = HillChange.field_7657;
        this.field_7769 = undefined;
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
        this.field_7661 = undefined;
        this.textureVertexV = undefined;
        this.particleEmitter = undefined;
        this.particleEffector = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_6371.call(this, arg0);
            method_6373.call(this);
            method_6374.call(this);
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
            this.field_7661 = arg2.field_7661;
            this.textureVertexV = arg2.textureVertexV;
            this.particleEmitter = arg2.particleEmitter;
            this.particleEffector = arg2.particleEffector;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_7768 = arg3.g1();
            this.modelVersion = arg3.g1();
            this.vertexCount = arg3.g2();
            this.vertexNormalCount = arg3.g2();
            this.vertexX = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.vertexX.buffer, 0, this.vertexX.buffer.byteLength);
            this.vertexY = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.vertexY.buffer, 0, this.vertexY.buffer.byteLength);
            this.vertexZ = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.vertexZ.buffer, 0, this.vertexZ.buffer.byteLength);
            this.vertexLabels = this.method_6059(arg3, Int32Array);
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
            this.vertexSource = this.method_6059(arg3, Int16Array);
            this.vertexTextureVertex = this.method_6059(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.faceVertex1 = this.method_6059(arg3, Int16Array);
            this.faceVertex2 = this.method_6059(arg3, Int16Array);
            this.faceVertex3 = this.method_6059(arg3, Int16Array);
            this.faceTypes = this.method_6059(arg3, Int8Array);
            this.facePriority = this.method_6059(arg3, Int8Array);
            this.modelPriority = arg3.g2s();
            this.faceMapping = this.method_6059(arg3, Uint16Array);
            this.faceColour = this.method_6059(arg3, Uint16Array);
            this.faceTrans = this.method_6059(arg3, Int8Array);
            this.faceAmbient = arg3.g2();
            this.faceMaterials = this.method_6059(arg3, Uint16Array);
            this.faceLabels = this.method_6059(arg3, Int32Array);
            this.faceSourceModel = this.method_6059(arg3, Int16Array);
            this.faceTextureVertexOffset1 = this.method_6059(arg3, Uint8Array);
            this.faceTextureVertexOffset2 = this.method_6059(arg3, Uint8Array);
            this.faceTextureVertexOffset3 = this.method_6059(arg3, Uint8Array);
            this.faceUVs = this.method_6059(arg3, Float32Array);
            this.textureFaceCount = arg3.g2();
            this.textureFaceType = this.method_6059(arg3, Int8Array);
            this.textureFaceVertex1 = this.method_6059(arg3, Int16Array);
            this.textureFaceVertex2 = this.method_6059(arg3, Int16Array);
            this.textureFaceVertex3 = this.method_6059(arg3, Int16Array);
            this.textureFaceScaleX = this.method_6059(arg3, Int32Array);
            this.textureFaceScaleY = this.method_6059(arg3, Int32Array);
            this.textureFaceScaleZ = this.method_6059(arg3, Int32Array);
            this.textureFaceSpeed = this.method_6059(arg3, Int8Array);
            this.textureFaceTranslationU = this.method_6059(arg3, Int8Array);
            this.textureFaceTranslationV = this.method_6059(arg3, Int8Array);
            this.textureFaceRotation = this.method_6059(arg3, Int8Array);
            this.textureFaceDirection = this.method_6059(arg3, Int8Array);
            this.textureVertexCount = arg3.g2();
            this.field_7661 = this.method_6059(arg3, Float32Array);
            this.textureVertexV = this.method_6059(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_7760: number;
                    field_7762: number;
                    field_7761: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 855 obf: f._pho
                              field_7760: number;
                              // 855 obf: f._php
                              field_7761: number;
                              // 855 obf: f._bpd
                              vertexA: number;
                              // 855 obf: f._bpg
                              vertexB: number;
                              // 855 obf: f._bph
                              vertexC: number;
                              // 855 obf: f._phq
                              field_7762: number;
                              // 855 obf: f._phs
                              field_7763: number;
                              // 855 obf: f._phu
                              field_7764: number;
                          }
                        | { field_7760: number; field_7762: number; field_7761: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_7763: number; field_7764: number } = (this.particleEmitter[var6] = {} as {
                        // 855 obf: f._pho
                        field_7760: number;
                        // 855 obf: f._php
                        field_7761: number;
                        // 855 obf: f._bpd
                        vertexA: number;
                        // 855 obf: f._bpg
                        vertexB: number;
                        // 855 obf: f._bph
                        vertexC: number;
                        // 855 obf: f._phq
                        field_7762: number;
                        // 855 obf: f._phs
                        field_7763: number;
                        // 855 obf: f._phu
                        field_7764: number;
                    }) as {
                        field_7760: number;
                        field_7762: number;
                        field_7761: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_7760 = arg3.g2();
                    var7.field_7761 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_7762 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.particleEffector = new Array<{ field_7763: number; field_7764: number }>(var8);
                for (let var9 = 0; var9 < this.particleEffector.length; var9++) {
                    const var10:
                        | {
                              // 855 obf: f._pho
                              field_7760: number;
                              // 855 obf: f._php
                              field_7761: number;
                              // 855 obf: f._bpd
                              vertexA: number;
                              // 855 obf: f._bpg
                              vertexB: number;
                              // 855 obf: f._bph
                              vertexC: number;
                              // 855 obf: f._phq
                              field_7762: number;
                              // 855 obf: f._phs
                              field_7763: number;
                              // 855 obf: f._phu
                              field_7764: number;
                          }
                        | { field_7760: number; field_7762: number; field_7761: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_7763: number; field_7764: number } = (this.particleEffector[var9] = {} as {
                        // 855 obf: f._pho
                        field_7760: number;
                        // 855 obf: f._php
                        field_7761: number;
                        // 855 obf: f._bpd
                        vertexA: number;
                        // 855 obf: f._bpg
                        vertexB: number;
                        // 855 obf: f._bph
                        vertexC: number;
                        // 855 obf: f._phq
                        field_7762: number;
                        // 855 obf: f._phs
                        field_7763: number;
                        // 855 obf: f._phu
                        field_7764: number;
                    }) as {
                        field_7763: number;
                        field_7764: number;
                    };
                    var10.field_7763 = arg3.g2();
                    var10.field_7764 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_7737: number; field_7765: number; field_7738: number; field_7766: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_7737: number;
                        field_7765: number;
                        field_7738: number;
                        field_7766: number | undefined;
                    });
                    var13.field_7737 = arg3.g2();
                    var13.field_7765 = arg3.g2();
                    var13.field_7766 = arg3.g2();
                    var13.field_7738 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_6372.call(this, arg1);
            method_6373.call(this);
            method_6374.call(this);
        } else {
            throw new Error('2037 ');
        }

        method_6370.call(this);
    }

    // 855 obf: f.dcr._gmm
    method_5902(): number {
        return HillChange.field_7657;
    }

    // 855 obf: f.dcr._phy
    method_6056(): number {
        return this.modelVersion;
    }

    // 855 obf: f.dcr._pia
    method_6057(): number {
        return this.field_7767;
    }

    // 855 obf: f.dcr._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 855 obf: f.dcr._gll
    method_5892(arg0: number): number {
        return this.vertexX![arg0];
    }

    // 855 obf: f.dcr._gln
    method_5893(arg0: number): number {
        return this.vertexY![arg0];
    }

    // 855 obf: f.dcr._glp
    method_5894(arg0: number): number {
        return this.vertexZ![arg0];
    }

    // 855 obf: f.dcr._pib
    method_5934(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.vertexX![arg0];
        arg1[1] = this.vertexY![arg0];
        arg1[2] = this.vertexZ![arg0];
        return arg1;
    }

    // 855 obf: f.dcr._pic
    method_5932(): boolean {
        return this.vertexLabels !== undefined;
    }

    // 855 obf: f.dcr._bhz
    method_5836(arg0: number): number | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else if (this.vertexLabels[arg0] === field_8402) {
            return undefined;
        } else {
            return this.vertexLabels[arg0];
        }
    }

    // 855 obf: f.dcr._glu
    method_5897(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else {
            arg1[0] = this.vertexLabels[this.faceVertex1![arg0]] === field_8402 ? undefined : this.vertexLabels[this.faceVertex1![arg0]];
            arg1[1] = this.vertexLabels[this.faceVertex2![arg0]] === field_8402 ? undefined : this.vertexLabels[this.faceVertex2![arg0]];
            arg1[2] = this.vertexLabels[this.faceVertex3![arg0]] === field_8402 ? undefined : this.vertexLabels[this.faceVertex3![arg0]];
            return arg1;
        }
    }

    // 855 obf: f.dcr._pie
    method_5933(arg0: number): Int32Array {
        return this.labelVertices![arg0];
    }

    // 855 obf: f.dcr._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 855 obf: f.dcr._glx
    method_5898(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.faceVertex1![arg0];
        } else if (arg1 === 1) {
            var1 = this.faceVertex2![arg0];
        } else if (arg1 === 2) {
            var1 = this.faceVertex3![arg0];
        }

        if (var1 === field_8408) {
            var1 = undefined;
        }
        return var1;
    }

    // 855 obf: f.dcr._glz
    method_5899(arg0: number): Float32Array {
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
        field_8418[0] = var4 - this.vertexX![var3];
        field_8418[1] = var5 - this.vertexY![var3];
        field_8418[2] = var6 - this.vertexZ![var3];
        const var8 = var7;
        vec3.cross(var8, field_8418);
        vec3.normalize(var8);
        return var8;
    }

    // 855 obf: f.dcr._pig
    method_6032(): boolean {
        return this.faceTypes !== undefined;
    }

    // 855 obf: f.dcr._pih
    method_6037(arg0: number): number {
        return this.faceTypes![arg0];
    }

    // 855 obf: f.dcr._gmq
    method_5905(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: f.dcr._gmp
    method_5904(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: f.dcr._gmu
    method_5907(): boolean {
        return this.facePriority !== undefined;
    }

    // 855 obf: f.dcr._pii
    method_5914(arg0: number): number | undefined {
        if (this.facePriority === undefined) {
            return this.modelPriority;
        } else {
            return this.facePriority[arg0];
        }
    }

    // 855 obf: f.dcr._pik
    method_6033(): number | undefined {
        return this.modelPriority;
    }

    // 855 obf: f.dcr._pim
    method_6035(): boolean {
        return this.faceMapping !== undefined;
    }

    // 855 obf: f.dcr._gms
    method_5906(arg0: number): number | undefined {
        if (this.faceMapping !== undefined) {
            if (this.faceMapping[arg0] === field_8407 || this.faceMapping[arg0] === field_8406) {
                return undefined;
            } else {
                return this.faceMapping[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 855 obf: f.dcr._pio
    method_6039(arg0: number): number {
        return this.faceColour![arg0];
    }

    // 855 obf: f.dcr._piq
    method_6034(): boolean {
        return this.faceTrans !== undefined;
    }

    // 855 obf: f.dcr._pir
    method_6038(arg0: number): number {
        return this.faceTrans![arg0];
    }

    // 855 obf: f.dcr._gmo
    method_5903(
        arg0: number,
        arg1?: {
            // 855 obf: f._dwl
            getSaturation: () => number;

            // 855 obf: f._dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.faceColour![arg0];
        let var2 = ColourUtils.method_5773(var1);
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

    // 855 obf: f.dcr._gls
    method_5896(arg0: number): boolean {
        if (this.faceTrans === undefined) {
            return false;
        } else {
            return this.faceTrans[arg0] !== 0;
        }
    }

    // 855 obf: f.dcr._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 855 obf: f.dcr._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 855 obf: f.dcr._pis
    method_6036(): boolean {
        return this.faceLabels !== undefined;
    }

    // 855 obf: f.dcr._bib
    method_5837(arg0: number): number | undefined {
        if (this.faceLabels !== undefined) {
            if (this.faceLabels[arg0] === field_8403) {
                return undefined;
            } else {
                return this.faceLabels[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 855 obf: f.dcr._gmb
    method_5900(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 855 obf: f.dcr._pit
    method_6030(): number {
        return this.textureFaceCount;
    }

    // 855 obf: f.dcr._piv
    method_6044(arg0: number): number {
        return this.textureFaceType![arg0];
    }

    // 855 obf: f.dcr._pix
    method_6045(arg0: number): number {
        return this.textureFaceVertex1![arg0];
    }

    // 855 obf: f.dcr._piy
    method_6046(arg0: number): number {
        return this.textureFaceVertex2![arg0];
    }

    // 855 obf: f.dcr._piz
    method_6047(arg0: number): number {
        return this.textureFaceVertex3![arg0];
    }

    // 855 obf: f.dcr._pja
    method_6048(arg0: number): number {
        return this.textureFaceScaleX![arg0];
    }

    // 855 obf: f.dcr._pjc
    method_6049(arg0: number): number {
        return this.textureFaceScaleY![arg0];
    }

    // 855 obf: f.dcr._pje
    method_6050(arg0: number): number {
        return this.textureFaceScaleZ![arg0];
    }

    // 855 obf: f.dcr._pjg
    method_6053(arg0: number): number {
        return this.textureFaceSpeed![arg0];
    }

    // 855 obf: f.dcr._pji
    method_6054(arg0: number): number {
        return this.textureFaceTranslationU![arg0];
    }

    // 855 obf: f.dcr._pjj
    method_6055(arg0: number): number {
        return this.textureFaceTranslationV![arg0];
    }

    // 855 obf: f.dcr._pjk
    method_6051(arg0: number): number {
        return this.textureFaceRotation![arg0];
    }

    // 855 obf: f.dcr._pjm
    method_6052(arg0: number): number {
        return this.textureFaceDirection![arg0];
    }

    // 855 obf: f.dcr._dmh
    method_5908(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 855 obf: f.dcr._pjo
    method_5996(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_7760;
    }

    // 855 obf: f.dcr._pjq
    method_6041(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_7762;
    }

    // 855 obf: f.dcr._pjr
    method_5997(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_7761;
    }

    // 855 obf: f.dcr._pjs
    method_6040(arg0: number, arg1: number): number | undefined {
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

    // 855 obf: f.dcr._pjt
    method_5998(arg0: number, arg1: number): Float32Array | undefined {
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

    // 855 obf: f.dcr._pju
    method_5999(arg0: number, arg1: number): number | undefined {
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

            if (this.vertexLabels[var1!] === field_8402) {
                return undefined;
            }
            return this.vertexLabels[var1!];
        }
    }

    // 855 obf: f.dcr._pjv
    method_6031(): number {
        if (this.particleEffector === undefined) {
            return 0;
        } else {
            return this.particleEffector.length;
        }
    }

    // 855 obf: f.dcr._pjx
    method_6042(arg0: number): number | undefined {
        return this.particleEffector?.[arg0].field_7763;
    }

    // 855 obf: f.dcr._pjz
    method_6043(arg0: number): number | undefined {
        return this.particleEffector?.[arg0].field_7764;
    }

    // 855 obf: f.dcr._gmv
    method_5832(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 855 obf: f.dcr._pkb
    method_5989(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_7737;
    }

    // 855 obf: f.dcr._pkd
    method_5990(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_7765;
    }

    // 855 obf: f.dcr._pkf
    method_5994(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_7765;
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

    // 855 obf: f.dcr._pkg
    method_5995(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_7738;
    }

    // 855 obf: f.dcr._pki
    method_5991(arg0: number): number | undefined {
        if (this.billboard === undefined || this.vertexLabels === undefined) {
            return undefined;
        }
        const var1 = this.vertexLabels[this.faceVertex1![this.billboard[arg0].field_7765]];
        if (var1 === field_8402) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 855 obf: f.dcr._pkk
    method_5992(arg0: number): number | undefined {
        if (this.billboard === undefined || this.faceLabels === undefined) {
            return undefined;
        } else {
            const var1 = this.faceLabels[this.billboard[arg0].field_7765];
            if (var1 === field_8403) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 855 obf: f.dcr._pkl
    method_5993(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_7766;
    }

    // 855 obf: f.dcr._rv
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
        field_7661: Float32Array | undefined;
        textureVertexV: Float32Array | undefined;
        particleEmitter:
            { field_7760: number; field_7762: number; field_7761: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        particleEffector: { field_7763: number; field_7764: number }[] | undefined;
        billboard: { field_7737: number; field_7765: number; field_7738: number; field_7766: number | undefined }[] | undefined;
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
        field_7661: Float32Array | undefined;
        textureVertexV: Float32Array | undefined;
        particleEmitter:
            { field_7760: number; field_7762: number; field_7761: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        particleEffector: { field_7763: number; field_7764: number }[] | undefined;
        billboard: { field_7737: number; field_7765: number; field_7738: number; field_7766: number | undefined }[] | undefined;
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
            field_7661: var1.field_7661,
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

    // 855 obf: f.dcr._dsf
    serializeToPacket(arg0: {
        // 855 obf: f._lhh
        p1: (arg0: number) => void;

        // 855 obf: f._lhi
        p2: (arg0: number | undefined) => void;

        // 855 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 855 obf: f._loi
        getPos: () => number;

        // 855 obf: f._loj
        setPos: (arg0: number) => void;

        // 855 obf: f._loz
        p4: (arg0: number) => void;

        // 855 obf: f.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_7768);
        arg0.p1(this.modelVersion);
        arg0.p2(this.vertexCount);
        arg0.p2(this.vertexNormalCount);
        arg0.pArrayBuffer(this.vertexX!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.vertexY!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.vertexZ!.buffer, 0, this.vertexCount * 4);
        this.method_6058(arg0, this.vertexLabels);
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
        this.method_6058(arg0, this.vertexSource);
        this.method_6058(arg0, this.vertexTextureVertex);
        arg0.p2(this.faceCount);
        this.method_6058(arg0, this.faceVertex1);
        this.method_6058(arg0, this.faceVertex2);
        this.method_6058(arg0, this.faceVertex3);
        this.method_6058(arg0, this.faceTypes);
        this.method_6058(arg0, this.facePriority);
        arg0.p2(this.modelPriority);
        this.method_6058(arg0, this.faceMapping);
        this.method_6058(arg0, this.faceColour);
        this.method_6058(arg0, this.faceTrans);
        arg0.p2(this.faceAmbient);
        this.method_6058(arg0, this.faceMaterials);
        this.method_6058(arg0, this.faceLabels);
        this.method_6058(arg0, this.faceSourceModel);
        this.method_6058(arg0, this.faceTextureVertexOffset1);
        this.method_6058(arg0, this.faceTextureVertexOffset2);
        this.method_6058(arg0, this.faceTextureVertexOffset3);
        this.method_6058(arg0, this.faceUVs);
        arg0.p2(this.textureFaceCount);
        this.method_6058(arg0, this.textureFaceType);
        this.method_6058(arg0, this.textureFaceVertex1);
        this.method_6058(arg0, this.textureFaceVertex2);
        this.method_6058(arg0, this.textureFaceVertex3);
        this.method_6058(arg0, this.textureFaceScaleX);
        this.method_6058(arg0, this.textureFaceScaleY);
        this.method_6058(arg0, this.textureFaceScaleZ);
        this.method_6058(arg0, this.textureFaceSpeed);
        this.method_6058(arg0, this.textureFaceTranslationU);
        this.method_6058(arg0, this.textureFaceTranslationV);
        this.method_6058(arg0, this.textureFaceRotation);
        this.method_6058(arg0, this.textureFaceDirection);
        arg0.p2(this.textureVertexCount);
        this.method_6058(arg0, this.field_7661);
        this.method_6058(arg0, this.textureVertexV);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 855 obf: f._pho
                    field_7760: number;
                    // 855 obf: f._php
                    field_7761: number;
                    // 855 obf: f._bpd
                    vertexA: number;
                    // 855 obf: f._bpg
                    vertexB: number;
                    // 855 obf: f._bph
                    vertexC: number;
                    // 855 obf: f._phq
                    field_7762: number;
                    // 855 obf: f._phs
                    field_7763: number;
                    // 855 obf: f._phu
                    field_7764: number;
                };
                arg0.p2(var6.field_7760);
                arg0.p2(var6.field_7761);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_7762);
            }
        } else {
            arg0.p2(0);
        }
        if (this.particleEffector !== undefined) {
            arg0.p2(this.particleEffector.length);
            for (let var7 = 0; var7 < this.particleEffector.length; var7++) {
                const var8 = this.particleEffector[var7] as {
                    // 855 obf: f._pho
                    field_7760: number;
                    // 855 obf: f._php
                    field_7761: number;
                    // 855 obf: f._bpd
                    vertexA: number;
                    // 855 obf: f._bpg
                    vertexB: number;
                    // 855 obf: f._bph
                    vertexC: number;
                    // 855 obf: f._phq
                    field_7762: number;
                    // 855 obf: f._phs
                    field_7763: number;
                    // 855 obf: f._phu
                    field_7764: number;
                };
                arg0.p2(var8.field_7763);
                arg0.p2(var8.field_7764);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_7737);
                arg0.p2(var10.field_7765);
                arg0.p2(var10.field_7766);
                arg0.p2(var10.field_7738);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 855 obf: f.dcr._pkx
    method_6058(
        arg0: {
            // 855 obf: f._lhh
            p1: (arg0: number) => void;

            // 855 obf: f._loz
            p4: (arg0: number) => void;

            // 855 obf: f._lpe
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

    // 855 obf: f.dcr._pkz
    method_6059<T extends ArrayBufferView<ArrayBuffer>>(arg0: Packet, arg1: new (buffer: ArrayBuffer) => T): T | undefined {
        const var1 = arg0.g1() === 1;
        if (var1) {
            const var2 = new arg1(new ArrayBuffer(arg0.g4()));
            arg0.gArrayBuffer(var2.buffer, 0, var2.buffer.byteLength);
            return var2;
        } else {
            return undefined;
        }
    }

    // 855 obf: f.dcr._pla
    clone(): Model {
        let var1:
            { field_7760: number; field_7761: number; vertexA: number; vertexB: number; vertexC: number; field_7762: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_7760: number;
                field_7761: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_7762: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 855 obf: f._pho
                    field_7760: number;
                    // 855 obf: f._php
                    field_7761: number;
                    // 855 obf: f._bpd
                    vertexA: number;
                    // 855 obf: f._bpg
                    vertexB: number;
                    // 855 obf: f._bph
                    vertexC: number;
                    // 855 obf: f._phq
                    field_7762: number;
                    // 855 obf: f._phs
                    field_7763: number;
                    // 855 obf: f._phu
                    field_7764: number;
                };
                var1[var2] = {
                    field_7760: var3.field_7760,
                    field_7761: var3.field_7761,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_7762: var3.field_7762
                };
            }
        }
        let var4: { field_7763: number; field_7764: number }[] | undefined;
        if (this.particleEffector !== undefined) {
            var4 = new Array<{ field_7763: number; field_7764: number }>(this.particleEffector.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.particleEffector[var5] as {
                    // 855 obf: f._pho
                    field_7760: number;
                    // 855 obf: f._php
                    field_7761: number;
                    // 855 obf: f._bpd
                    vertexA: number;
                    // 855 obf: f._bpg
                    vertexB: number;
                    // 855 obf: f._bph
                    vertexC: number;
                    // 855 obf: f._phq
                    field_7762: number;
                    // 855 obf: f._phs
                    field_7763: number;
                    // 855 obf: f._phu
                    field_7764: number;
                };
                var4[var5] = {
                    field_7763: var6.field_7763,
                    field_7764: var6.field_7764
                };
            }
        }
        let var7: { field_7737: number; field_7765: number; field_7766: number | undefined; field_7738: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_7737: number; field_7765: number; field_7766: number | undefined; field_7738: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_7737: var9.field_7737,
                    field_7765: var9.field_7765,
                    field_7766: var9.field_7766,
                    field_7738: var9.field_7738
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
                field_7661: this.field_7661 === undefined ? undefined : new Float32Array(this.field_7661.buffer.slice(0)),
                textureVertexV: this.textureVertexV === undefined ? undefined : new Float32Array(this.textureVertexV.buffer.slice(0)),
                particleEmitter: var1,
                particleEffector: var4,
                billboard: var7
            }
        );
    }

    // 855 obf: f.dcr._gmk
    method_5901(arg0: {
        // 855 obf: f._bhw
        method_5833: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_8405) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_5833(this.billboard[var6].field_7737);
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

    // 855 obf: f.dcr.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.vertexX![var1] += arg0[0];
            this.vertexY![var1] += arg0[1];
            this.vertexZ![var1] += arg0[2];
        }
        method_6370.call(this);
    }

    // 855 obf: f.dcr.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.vertexX![var3] * var2 - this.vertexY![var3] * var1) >> Trig.field_7409;
                this.vertexY![var3] = (this.vertexY![var3] * var2 + this.vertexX![var3] * var1) >> Trig.field_7409;
                this.vertexX![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.vertexY![var7] * var6 + this.vertexZ![var7] * var5) >> Trig.field_7409;
                this.vertexZ![var7] = (this.vertexZ![var7] * var6 - this.vertexY![var7] * var5) >> Trig.field_7409;
                this.vertexY![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.vertexZ![var11] * var9 + this.vertexX![var11] * var10) >> Trig.field_7409;
                this.vertexZ![var11] = (this.vertexZ![var11] * var10 - this.vertexX![var11] * var9) >> Trig.field_7409;
                this.vertexX![var11] = var12;
            }
        }
    }

    // 855 obf: f.dcr._plb
    method_6060(arg0: number): undefined;
    method_6060(this: Model, arg0: number): undefined {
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
        method_6370.call(this);
    }

    // 855 obf: f.dcr.scale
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
        method_6370.call(this);
    }

    // 855 obf: f.dcr._plc
    method_6061(): void;
    method_6061(this: Model): void {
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
        method_6370.call(this);
    }

    // 855 obf: f.dcr._ple
    method_6062(arg0: number[], arg1: number[]): void;
    method_6062(this: Model, arg0: number[], arg1: number[]): void {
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
            method_6370.call(this);
        }
    }

    // 855 obf: f.dcr._plg
    method_6063(arg0: number, arg1: number): void;
    method_6063(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.faceColour![var2];
            if (var3 === arg0) {
                this.faceColour![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_6370.call(this);
        }
    }

    // 855 obf: f.dcr._pli
    method_6064(arg0: number[], arg1: number[]): undefined;
    method_6064(this: Model, arg0: number[], arg1: number[]): undefined {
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
                        var5 = field_8405;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_6370.call(this);
        }
    }

    // 855 obf: f.dcr._jsz
    method_6065(arg0: number, arg1: number): undefined;
    method_6065(this: Model, arg0: number, arg1: number): undefined {
        if (this.faceMaterials === undefined) {
            return;
        }
        let var1 = false;
        for (let var2 = 0; var2 < (this as Model & { field_7770: number }).field_7770; var2++) {
            const var3 = this.faceMaterials[var2];
            if (var3 === arg0) {
                let var4 = arg1;
                if (var4 === undefined) {
                    var4 = field_8424;
                }
                this.faceMaterials[var2] = var4;
                var1 = true;
            }
        }
        if (var1) {
            method_6370.call(this);
        }
    }

    // 855 obf: f.dcr._plk
    method_6066(arg0: number): void;
    method_6066(this: Model, arg0: number): void {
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
        method_6370.call(this);
    }

    // 855 obf: f.dcr._pln
    method_6067(): undefined {
        if (this.vertexLabels === undefined || this.labelVertices !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.vertexNormalCount;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.vertexLabels[var4];
            if (var5 !== field_8402) {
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
            if (var8 !== field_8402) {
                this.labelVertices[var8][var1[var8]++] = var7;
            }
        }
    }

    // 855 obf: f.dcr._glq
    method_5895(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.dcr.v
method_6370 = function initializeModel(this: Model): void {
    this.field_7767 = field_8401++;
};

// 855 obf: f.dcr.K
method_6371 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_7657) {
        throw new Error('2038 ' + var11);
    }
    this.field_7769 = var4.g1();
    this.modelVersion = var4.g1();
    var4.setPos(arg0!.getSize() - field_8424);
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
        var4.setPos(field_8423);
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
    let var37 = field_8423 + this.textureFaceCount;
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
        var64.pos = arg0!.getSize() - field_8424 - 1;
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
                    this.vertexLabels![var70] = field_8402;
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
        this.field_7661 = new Float32Array(this.textureVertexCount);
        this.textureVertexV = new Float32Array(this.textureVertexCount);
        for (var2 = 0; var2 < this.textureVertexCount; ++var2) {
            this.field_7661[var2] = var5.g2s() / 4096;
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
            if (this.faceMaterials![var75] !== field_8405) {
                if (this.modelVersion >= 16) {
                    this.faceMapping[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.faceMapping[var75] = var10.g1() - 1;
                }
            } else {
                this.faceMapping[var75] = field_8406;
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
                field_7760: number;
                field_7762: number;
                field_7761: number;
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
                    field_7760: var91,
                    field_7761: var92,
                    vertexA: this.faceVertex1[var92],
                    vertexB: this.faceVertex2[var92],
                    vertexC: this.faceVertex3[var92],
                    field_7762: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.particleEffector = new Array<{ field_7763: number; field_7764: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.particleEffector[var95] = {
                    field_7763: var96,
                    field_7764: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_7737: number; field_7765: number; field_7738: number; field_7766: number | undefined }>(
                var98
            );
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
                    field_7737: var100,
                    field_7765: var101,
                    field_7766: var1,
                    field_7738: var102
                };
            }
        }
    }
};

// 855 obf: f.dcr.k
method_6372 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6030: () => number;
              textureVertexCount: number;
              method_5908: () => number;
              method_6031: () => number;
              method_5832: () => number;
              method_6032: () => unknown;
              method_5907: () => unknown;
              method_6033: () => number;
              method_6034: () => unknown;
              method_6035: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6036: () => number | boolean;
              vertexCount: number;
              method_5989: (arg0: number) => number;
              method_5990: (arg0: number) => number;
              method_5993: (arg0: number) => number;
              method_5995: (arg0: number) => number;
              faceCount: number;
              faceVertex1: number[];
              faceVertex2: number[];
              faceVertex3: number[];
              vertexX: number[];
              vertexY: number[];
              vertexZ: number[];
              vertexTextureVertex: number[];
              field_7661: number[];
              textureVertexV: number[];
              vertexLabels: number[];
              method_6037: (arg0: number) => number;
              method_5914: (arg0: number) => number;
              method_6038: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_5837: (arg0: number) => unknown;
              faceTextureVertexOffset1: number[];
              faceTextureVertexOffset2: number[];
              faceTextureVertexOffset3: number[];
              method_6039: (arg0: number) => number;
              method_5996: (arg0: number) => number;
              method_6040: (arg0: number, arg1: number) => number;
              method_6041: (arg0: number) => number;
              method_6042: (arg0: number) => number;
              method_6043: (arg0: number) => number;
              faceMapping: number[];
              method_6044: (arg0: number) => number;
              method_6045: (arg0: number) => unknown;
              method_6046: (arg0: number) => unknown;
              method_6047: (arg0: number) => unknown;
              method_6048: (arg0: number) => number;
              method_6049: (arg0: number) => number;
              method_6050: (arg0: number) => number;
              method_6051: (arg0: number) => number;
              method_6052: (arg0: number) => number;
              method_6053: (arg0: number) => number;
              method_6054: (arg0: number) => number;
              method_6055: (arg0: number) => number;
              method_5892: (arg0: unknown) => number;
              method_5893: (arg0: unknown) => number;
              method_5894: (arg0: unknown) => number;
              method_5836: (arg0: unknown) => number;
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
            // 855 obf: f._glj
            getVertexCount: () => number;

            // 855 obf: f._glw
            getFaceCount: () => number;

            // 855 obf: f._pit
            method_6030: () => number;
            // 855 obf: f._jnm
            textureVertexCount: number;

            // 855 obf: f._dmh
            method_5908: () => number;

            // 855 obf: f._pjv
            method_6031: () => number;

            // 855 obf: f._gmv
            method_5832: () => number;

            // 855 obf: f._pig
            method_6032: () => unknown;

            // 855 obf: f._gmu
            method_5907: () => unknown;

            // 855 obf: f._pik
            method_6033: () => number;

            // 855 obf: f._piq
            method_6034: () => unknown;

            // 855 obf: f._pim
            method_6035: () => unknown;

            // 855 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 855 obf: f._pis
            method_6036: () => number | boolean;
            // 855 obf: f._jlf
            vertexCount: number;

            // 855 obf: f._pkb
            method_5989: (arg0: number) => number;

            // 855 obf: f._pkd
            method_5990: (arg0: number) => number;

            // 855 obf: f._pkl
            method_5993: (arg0: number) => number;

            // 855 obf: f._pkg
            method_5995: (arg0: number) => number;
            // 855 obf: f._cab
            faceCount: number;
            // 855 obf: f._jlu
            faceVertex1: number[];
            // 855 obf: f._jlw
            faceVertex2: number[];
            // 855 obf: f._jly
            faceVertex3: number[];
            // 855 obf: f._jli
            vertexX: number[];
            // 855 obf: f._jlk
            vertexY: number[];
            // 855 obf: f._jlm
            vertexZ: number[];
            // 855 obf: f._jls
            vertexTextureVertex: number[];
            // 855 obf: f._gmc
            field_7661: number[];
            // 855 obf: f._jno
            textureVertexV: number[];
            // 855 obf: f._jln
            vertexLabels: number[];

            // 855 obf: f._pih
            method_6037: (arg0: number) => number;

            // 855 obf: f._pii
            method_5914: (arg0: number) => number;

            // 855 obf: f._pir
            method_6038: (arg0: number) => number;

            // 855 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 855 obf: f._bib
            method_5837: (arg0: number) => unknown;
            // 855 obf: f._jml
            faceTextureVertexOffset1: number[];
            // 855 obf: f._jmm
            faceTextureVertexOffset2: number[];
            // 855 obf: f._jmn
            faceTextureVertexOffset3: number[];

            // 855 obf: f._pio
            method_6039: (arg0: number) => number;

            // 855 obf: f._pjo
            method_5996: (arg0: number) => number;

            // 855 obf: f._pjs
            method_6040: (arg0: number, arg1: number) => number;

            // 855 obf: f._pjq
            method_6041: (arg0: number) => number;

            // 855 obf: f._pjx
            method_6042: (arg0: number) => number;

            // 855 obf: f._pjz
            method_6043: (arg0: number) => number;
            // 855 obf: f._jmf
            faceMapping: number[];

            // 855 obf: f._piv
            method_6044: (arg0: number) => number;

            // 855 obf: f._pix
            method_6045: (arg0: number) => unknown;

            // 855 obf: f._piy
            method_6046: (arg0: number) => unknown;

            // 855 obf: f._piz
            method_6047: (arg0: number) => unknown;

            // 855 obf: f._pja
            method_6048: (arg0: number) => number;

            // 855 obf: f._pjc
            method_6049: (arg0: number) => number;

            // 855 obf: f._pje
            method_6050: (arg0: number) => number;

            // 855 obf: f._pjk
            method_6051: (arg0: number) => number;

            // 855 obf: f._pjm
            method_6052: (arg0: number) => number;

            // 855 obf: f._pjg
            method_6053: (arg0: number) => number;

            // 855 obf: f._pji
            method_6054: (arg0: number) => number;

            // 855 obf: f._pjj
            method_6055: (arg0: number) => number;

            // 855 obf: f._gll
            method_5892: (arg0: unknown) => number;

            // 855 obf: f._gln
            method_5893: (arg0: unknown) => number;

            // 855 obf: f._glp
            method_5894: (arg0: unknown) => number;

            // 855 obf: f._bhz
            method_5836: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.textureFaceCount += var12.method_6030();
            this.textureVertexCount += var12.textureVertexCount;
            var8 += var12.method_5908();
            var9 += var12.method_6031();
            var10 += var12.method_5832();
            var2 = +var2 | +(var12.method_6032() as number);
            if (var12.method_5907()) {
                var3 = true;
            } else {
                if (this.modelPriority === undefined) {
                    this.modelPriority = var12.method_6033();
                }
                if (this.modelPriority !== var12.method_6033()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_6034() as number);
            var5 = +var5 | +(var12.method_6035() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_6036();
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
        this.billboard = new Array<{ field_7737: number; field_7765: number; field_7738: number; field_7766: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_7760: number;
            field_7762: number;
            field_7761: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.particleEffector = new Array<{ field_7763: number; field_7764: number }>(var9);
    }
    if (this.textureVertexCount > 0) {
        this.field_7661 = new Float32Array(this.textureVertexCount);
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
            // 855 obf: f._glj
            getVertexCount: () => number;

            // 855 obf: f._glw
            getFaceCount: () => number;

            // 855 obf: f._pit
            method_6030: () => number;
            // 855 obf: f._jnm
            textureVertexCount: number;

            // 855 obf: f._dmh
            method_5908: () => number;

            // 855 obf: f._pjv
            method_6031: () => number;

            // 855 obf: f._gmv
            method_5832: () => number;

            // 855 obf: f._pig
            method_6032: () => unknown;

            // 855 obf: f._gmu
            method_5907: () => unknown;

            // 855 obf: f._pik
            method_6033: () => number;

            // 855 obf: f._piq
            method_6034: () => unknown;

            // 855 obf: f._pim
            method_6035: () => unknown;

            // 855 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 855 obf: f._pis
            method_6036: () => number | boolean;
            // 855 obf: f._jlf
            vertexCount: number;

            // 855 obf: f._pkb
            method_5989: (arg0: number) => number;

            // 855 obf: f._pkd
            method_5990: (arg0: number) => number;

            // 855 obf: f._pkl
            method_5993: (arg0: number) => number;

            // 855 obf: f._pkg
            method_5995: (arg0: number) => number;
            // 855 obf: f._cab
            faceCount: number;
            // 855 obf: f._jlu
            faceVertex1: number[];
            // 855 obf: f._jlw
            faceVertex2: number[];
            // 855 obf: f._jly
            faceVertex3: number[];
            // 855 obf: f._jli
            vertexX: number[];
            // 855 obf: f._jlk
            vertexY: number[];
            // 855 obf: f._jlm
            vertexZ: number[];
            // 855 obf: f._jls
            vertexTextureVertex: number[];
            // 855 obf: f._gmc
            field_7661: number[];
            // 855 obf: f._jno
            textureVertexV: number[];
            // 855 obf: f._jln
            vertexLabels: number[];

            // 855 obf: f._pih
            method_6037: (arg0: number) => number;

            // 855 obf: f._pii
            method_5914: (arg0: number) => number;

            // 855 obf: f._pir
            method_6038: (arg0: number) => number;

            // 855 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 855 obf: f._bib
            method_5837: (arg0: number) => unknown;
            // 855 obf: f._jml
            faceTextureVertexOffset1: number[];
            // 855 obf: f._jmm
            faceTextureVertexOffset2: number[];
            // 855 obf: f._jmn
            faceTextureVertexOffset3: number[];

            // 855 obf: f._pio
            method_6039: (arg0: number) => number;

            // 855 obf: f._pjo
            method_5996: (arg0: number) => number;

            // 855 obf: f._pjs
            method_6040: (arg0: number, arg1: number) => number;

            // 855 obf: f._pjq
            method_6041: (arg0: number) => number;

            // 855 obf: f._pjx
            method_6042: (arg0: number) => number;

            // 855 obf: f._pjz
            method_6043: (arg0: number) => number;
            // 855 obf: f._jmf
            faceMapping: number[];

            // 855 obf: f._piv
            method_6044: (arg0: number) => number;

            // 855 obf: f._pix
            method_6045: (arg0: number) => unknown;

            // 855 obf: f._piy
            method_6046: (arg0: number) => unknown;

            // 855 obf: f._piz
            method_6047: (arg0: number) => unknown;

            // 855 obf: f._pja
            method_6048: (arg0: number) => number;

            // 855 obf: f._pjc
            method_6049: (arg0: number) => number;

            // 855 obf: f._pje
            method_6050: (arg0: number) => number;

            // 855 obf: f._pjk
            method_6051: (arg0: number) => number;

            // 855 obf: f._pjm
            method_6052: (arg0: number) => number;

            // 855 obf: f._pjg
            method_6053: (arg0: number) => number;

            // 855 obf: f._pji
            method_6054: (arg0: number) => number;

            // 855 obf: f._pjj
            method_6055: (arg0: number) => number;

            // 855 obf: f._gll
            method_5892: (arg0: unknown) => number;

            // 855 obf: f._gln
            method_5893: (arg0: unknown) => number;

            // 855 obf: f._glp
            method_5894: (arg0: unknown) => number;

            // 855 obf: f._bhz
            method_5836: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_5832();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_7737: var20.method_5989(var23),
                    field_7765: var20.method_5990(var23) + this.faceCount,
                    field_7766: var20.method_5993(var23),
                    field_7738: var20.method_5995(var23)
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
                            this.field_7661![this.textureVertexCount] = var20.field_7661[var20.vertexTextureVertex[var26] + var31];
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
                        this.vertexLabels[this.vertexCount] = var20.vertexLabels != null ? var20.vertexLabels[var26] : field_8402;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_6032()) {
                        this.faceTypes![this.faceCount] = var20.method_6037(var33);
                    }
                }
                if (var3) {
                    if (var20.method_5907()) {
                        this.facePriority![this.faceCount] = var20.method_5914(var33);
                    } else {
                        this.facePriority![this.faceCount] = var20.method_6033();
                    }
                }
                if (var4) {
                    if (var20.method_6034()) {
                        this.faceTrans![this.faceCount] = var20.method_6038(var33);
                    } else {
                        this.faceTrans![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_8405;
                    }
                }
                if (var7) {
                    if (var20.method_6036() && var20.method_5837(var33) !== undefined) {
                        this.faceLabels![this.faceCount] = var20.method_5837(var33) as number;
                    } else {
                        this.faceLabels![this.faceCount] = field_8403;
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
                this.faceColour[this.faceCount] = var20.method_6039(var33);
                this.faceCount++;
            }
            const var34 = var20.method_5908();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_7760: number; field_7762: number; field_7761: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_7760: number; vertexA: number; vertexB: number; vertexC: number; field_7762: number }) = {
                    field_7760: var20.method_5996(var35),
                    vertexA: var15[var20.method_6040(var35, 0)],
                    vertexB: var15[var20.method_6040(var35, 1)],
                    vertexC: var15[var20.method_6040(var35, 2)],
                    field_7762: var20.method_6041(var35)
                };
                var8++;
            }
            const var36 = var20.method_6031();
            for (let var37 = 0; var37 < var36; var37++) {
                this.particleEffector![var9] = {
                    field_7763: var20.method_6042(var37),
                    field_7764: var15[var20.method_6043(var37)]
                };
                var9++;
            }
        }
    }
    if (this.textureVertexCount > 0) {
        (
            SortUtils._internal_hca as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils._internal_hca
        )(var14, this.field_7661, this.textureVertexV, 0, this.textureVertexCount - 1);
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
            // 855 obf: f._glj
            getVertexCount: () => number;

            // 855 obf: f._glw
            getFaceCount: () => number;

            // 855 obf: f._pit
            method_6030: () => number;
            // 855 obf: f._jnm
            textureVertexCount: number;

            // 855 obf: f._dmh
            method_5908: () => number;

            // 855 obf: f._pjv
            method_6031: () => number;

            // 855 obf: f._gmv
            method_5832: () => number;

            // 855 obf: f._pig
            method_6032: () => unknown;

            // 855 obf: f._gmu
            method_5907: () => unknown;

            // 855 obf: f._pik
            method_6033: () => number;

            // 855 obf: f._piq
            method_6034: () => unknown;

            // 855 obf: f._pim
            method_6035: () => unknown;

            // 855 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 855 obf: f._pis
            method_6036: () => number | boolean;
            // 855 obf: f._jlf
            vertexCount: number;

            // 855 obf: f._pkb
            method_5989: (arg0: number) => number;

            // 855 obf: f._pkd
            method_5990: (arg0: number) => number;

            // 855 obf: f._pkl
            method_5993: (arg0: number) => number;

            // 855 obf: f._pkg
            method_5995: (arg0: number) => number;
            // 855 obf: f._cab
            faceCount: number;
            // 855 obf: f._jlu
            faceVertex1: number[];
            // 855 obf: f._jlw
            faceVertex2: number[];
            // 855 obf: f._jly
            faceVertex3: number[];
            // 855 obf: f._jli
            vertexX: number[];
            // 855 obf: f._jlk
            vertexY: number[];
            // 855 obf: f._jlm
            vertexZ: number[];
            // 855 obf: f._jls
            vertexTextureVertex: number[];
            // 855 obf: f._gmc
            field_7661: number[];
            // 855 obf: f._jno
            textureVertexV: number[];
            // 855 obf: f._jln
            vertexLabels: number[];

            // 855 obf: f._pih
            method_6037: (arg0: number) => number;

            // 855 obf: f._pii
            method_5914: (arg0: number) => number;

            // 855 obf: f._pir
            method_6038: (arg0: number) => number;

            // 855 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 855 obf: f._bib
            method_5837: (arg0: number) => unknown;
            // 855 obf: f._jml
            faceTextureVertexOffset1: number[];
            // 855 obf: f._jmm
            faceTextureVertexOffset2: number[];
            // 855 obf: f._jmn
            faceTextureVertexOffset3: number[];

            // 855 obf: f._pio
            method_6039: (arg0: number) => number;

            // 855 obf: f._pjo
            method_5996: (arg0: number) => number;

            // 855 obf: f._pjs
            method_6040: (arg0: number, arg1: number) => number;

            // 855 obf: f._pjq
            method_6041: (arg0: number) => number;

            // 855 obf: f._pjx
            method_6042: (arg0: number) => number;

            // 855 obf: f._pjz
            method_6043: (arg0: number) => number;
            // 855 obf: f._jmf
            faceMapping: number[];

            // 855 obf: f._piv
            method_6044: (arg0: number) => number;

            // 855 obf: f._pix
            method_6045: (arg0: number) => unknown;

            // 855 obf: f._piy
            method_6046: (arg0: number) => unknown;

            // 855 obf: f._piz
            method_6047: (arg0: number) => unknown;

            // 855 obf: f._pja
            method_6048: (arg0: number) => number;

            // 855 obf: f._pjc
            method_6049: (arg0: number) => number;

            // 855 obf: f._pje
            method_6050: (arg0: number) => number;

            // 855 obf: f._pjk
            method_6051: (arg0: number) => number;

            // 855 obf: f._pjm
            method_6052: (arg0: number) => number;

            // 855 obf: f._pjg
            method_6053: (arg0: number) => number;

            // 855 obf: f._pji
            method_6054: (arg0: number) => number;

            // 855 obf: f._pjj
            method_6055: (arg0: number) => number;

            // 855 obf: f._gll
            method_5892: (arg0: unknown) => number;

            // 855 obf: f._gln
            method_5893: (arg0: unknown) => number;

            // 855 obf: f._glp
            method_5894: (arg0: unknown) => number;

            // 855 obf: f._bhz
            method_5836: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_6035() ? var43.faceMapping[var45] : field_8406;
                    this.faceMapping![var40++] = var46 !== field_8407 && var46 !== field_8406 ? var46 + this.textureFaceCount : var46;
                }
            }
            const var47 = var43.method_6030();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.textureFaceType![this.textureFaceCount] = var43.method_6044(var48));
                if (var49 === 0) {
                    this.textureFaceVertex1![this.textureFaceCount] = method_6375.call(this, var43, var43.method_6045(var48), var42);
                    this.textureFaceVertex2![this.textureFaceCount] = method_6375.call(this, var43, var43.method_6046(var48), var42);
                    this.textureFaceVertex3![this.textureFaceCount] = method_6375.call(this, var43, var43.method_6047(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.textureFaceVertex1![this.textureFaceCount] = var43.method_6045(var48) as number;
                    this.textureFaceVertex2![this.textureFaceCount] = var43.method_6046(var48) as number;
                    this.textureFaceVertex3![this.textureFaceCount] = var43.method_6047(var48) as number;
                    this.textureFaceScaleX![this.textureFaceCount] = var43.method_6048(var48);
                    this.textureFaceScaleY![this.textureFaceCount] = var43.method_6049(var48);
                    this.textureFaceScaleZ![this.textureFaceCount] = var43.method_6050(var48);
                    this.textureFaceRotation![this.textureFaceCount] = var43.method_6051(var48);
                    this.textureFaceDirection![this.textureFaceCount] = var43.method_6052(var48);
                    this.textureFaceSpeed![this.textureFaceCount] = var43.method_6053(var48);
                }
                if (var49 === 2) {
                    this.textureFaceTranslationU![this.textureFaceCount] = var43.method_6054(var48);
                    this.textureFaceTranslationV![this.textureFaceCount] = var43.method_6055(var48);
                }
                this.textureFaceCount++;
            }
        }
    }
};

// 855 obf: f.dcr.n
const method_6375 = function initializeModel(
    this: Model,
    arg0: {
        method_5892: (arg0: unknown) => number;
        method_5893: (arg0: unknown) => number;
        method_5894: (arg0: unknown) => number;
        method_5836: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_5892(arg1);
    const var2 = arg0.method_5893(arg1);
    const var3 = arg0.method_5894(arg1);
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
    let var5 = arg0.method_5836(arg1);
    if (var5 === undefined) {
        var5 = field_8402;
    }
    this.vertexLabels![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 855 obf: f.dcr.j
method_6373 = function initializeModel(this: Model): void {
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
            if (this.faceMapping[var9] !== field_8407 && this.faceMapping[var9] !== field_8406) {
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
                        field_8416[0] = 1;
                        field_8416[2] = 1;
                    } else if (var17 > 0) {
                        field_8416[0] = 1;
                        field_8416[2] = var17 / 1024;
                    } else {
                        field_8416[2] = 1;
                        field_8416[0] = -var17 / 1024;
                    }

                    field_8416[1] = 64 / this.textureFaceScaleY![var15];
                } else if (var16 === 2) {
                    field_8416[0] = 64 / this.textureFaceScaleX![var15];
                    field_8416[1] = 64 / this.textureFaceScaleY![var15];
                    field_8416[2] = 64 / this.textureFaceScaleZ![var15];
                } else {
                    field_8416[0] = this.textureFaceScaleX![var15] / 1024;
                    field_8416[1] = this.textureFaceScaleY![var15] / 1024;
                    field_8416[2] = this.textureFaceScaleZ![var15] / 1024;
                }

                const var18 = (this.textureFaceRotation![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_8420[0] = var19;
                field_8420[1] = 0;
                field_8420[2] = var20;
                field_8420[3] = 0;
                field_8420[4] = 1;
                field_8420[5] = 0;
                field_8420[6] = -var20;
                field_8420[7] = 0;
                field_8420[8] = var19;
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
                    mat3_.set(field_8420, field_8421);
                } else {
                    if (var24 != 0) {
                        var21 = -this.textureFaceVertex3![var15] / var24;
                        var22 = this.textureFaceVertex1![var15] / var24;
                    }
                    field_8419[0] = var19 + var21 * var21 * var23;
                    field_8419[1] = var22 * var20;
                    field_8419[2] = var22 * var21 * var23;
                    field_8419[3] = -var22 * var20;
                    field_8419[4] = var19;
                    field_8419[5] = var21 * var20;
                    field_8419[6] = var21 * var22 * var23;
                    field_8419[7] = -var21 * var20;
                    field_8419[8] = var19 + var22 * var22 * var23;
                    field_8421[0] = field_8420[0] * field_8419[0] + field_8420[1] * field_8419[3] + field_8420[2] * field_8419[6];
                    field_8421[1] = field_8420[0] * field_8419[1] + field_8420[1] * field_8419[4] + field_8420[2] * field_8419[7];
                    field_8421[2] = field_8420[0] * field_8419[2] + field_8420[1] * field_8419[5] + field_8420[2] * field_8419[8];
                    field_8421[3] = field_8420[3] * field_8419[0] + field_8420[4] * field_8419[3] + field_8420[5] * field_8419[6];
                    field_8421[4] = field_8420[3] * field_8419[1] + field_8420[4] * field_8419[4] + field_8420[5] * field_8419[7];
                    field_8421[5] = field_8420[3] * field_8419[2] + field_8420[4] * field_8419[5] + field_8420[5] * field_8419[8];
                    field_8421[6] = field_8420[6] * field_8419[0] + field_8420[7] * field_8419[3] + field_8420[8] * field_8419[6];
                    field_8421[7] = field_8420[6] * field_8419[1] + field_8420[7] * field_8419[4] + field_8420[8] * field_8419[7];
                    field_8421[8] = field_8420[6] * field_8419[2] + field_8420[7] * field_8419[5] + field_8420[8] * field_8419[8];
                }
                field_8421[0] *= field_8416[0];
                field_8421[1] *= field_8416[0];
                field_8421[2] *= field_8416[0];
                field_8421[3] *= field_8416[1];
                field_8421[4] *= field_8416[1];
                field_8421[5] *= field_8416[1];
                field_8421[6] *= field_8416[2];
                field_8421[7] *= field_8416[2];
                field_8421[8] *= field_8416[2];
                mat3_.transpose(field_8421);
                this.textureFaceMat3[var15] = mat3_.toMat4(field_8421);
            }
        }
    }
};

// 855 obf: f.dcr.E
method_6374 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_8405) {
            let var11 = field_8406;
            if (this.faceMapping !== undefined) {
                var11 = this.faceMapping[var4];
            }
            if (var11 === field_8406) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_8407) {
                const var12 = this.vertexTextureVertex![this.faceVertex1![var4]] + this.faceTextureVertexOffset1![var4];
                const var13 = this.vertexTextureVertex![this.faceVertex2![var4]] + this.faceTextureVertexOffset2![var4];
                const var14 = this.vertexTextureVertex![this.faceVertex3![var4]] + this.faceTextureVertexOffset3![var4];
                var5 = this.field_7661![var12];
                var6 = this.textureVertexV![var12];
                var7 = this.field_7661![var13];
                var8 = this.textureVertexV![var13];
                var9 = this.field_7661![var14];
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
                    field_8409[0] = this.vertexX![var1];
                    field_8409[1] = -this.vertexY![var1];
                    field_8409[2] = this.vertexZ![var1];
                    field_8410[0] = this.vertexX![var2];
                    field_8410[1] = -this.vertexY![var2];
                    field_8410[2] = this.vertexZ![var2];
                    field_8411[0] = this.vertexX![var3];
                    field_8411[1] = -this.vertexY![var3];
                    field_8411[2] = this.vertexZ![var3];
                    const var44 = this.textureFaceCentroid![var11];
                    const var45 = this.textureFaceMat3![var11];
                    const var46 = this.textureFaceDirection![var11];
                    const var47 = this.textureFaceSpeed![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.textureFaceScaleZ![var11] / 1024;
                        let var49: {
                            // 855 obf: f._gmc
                            field_7661: number;
                            // 855 obf: f._jno
                            textureVertexV: number;
                        } = method_6377(field_8409, var44, var45, var48, var46, var47);
                        var5 = var49.field_7661;
                        var6 = var49.textureVertexV;
                        var49 = method_6377(field_8410, var44, var45, var48, var46, var47);
                        var7 = var49.field_7661;
                        var8 = var49.textureVertexV;
                        var49 = method_6377(field_8411, var44, var45, var48, var46, var47);
                        var9 = var49.field_7661;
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
                        vec3.subtract(field_8410, field_8409, field_8412);
                        vec3.subtract(field_8411, field_8409, field_8413);
                        vec3.cross(field_8413, field_8412, field_8414);
                        mat4_.multiplyVec3(var45, field_8414, field_8415);
                        field_8416[0] = 1 / (64 / this.textureFaceScaleX![var11]);
                        field_8416[1] = 1 / (64 / this.textureFaceScaleY![var11]);
                        field_8416[2] = 1 / (64 / this.textureFaceScaleZ![var11]);
                        vec3.multiply(field_8415, field_8416);
                        const var53 = method_6378(field_8415);
                        let var54: {
                            // 855 obf: f._gmc
                            field_7661: number;
                            // 855 obf: f._jno
                            textureVertexV: number;
                        } = method_6379(field_8409, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_7661;
                        var6 = var54.textureVertexV;
                        var54 = method_6379(field_8410, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_7661;
                        var8 = var54.textureVertexV;
                        var54 = method_6379(field_8411, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_7661;
                        var10 = var54.textureVertexV;
                    } else if (var15 === 3) {
                        let var55: {
                            // 855 obf: f._gmc
                            field_7661: number;
                            // 855 obf: f._jno
                            textureVertexV: number;
                        } = method_6376(field_8409, var44, var45, var46, var47);
                        var5 = var55.field_7661;
                        var6 = var55.textureVertexV;
                        var55 = method_6376(field_8410, var44, var45, var46, var47);
                        var7 = var55.field_7661;
                        var8 = var55.textureVertexV;
                        var55 = method_6376(field_8411, var44, var45, var46, var47);
                        var9 = var55.field_7661;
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

// 855 obf: f.dcr.o
const method_6376 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
    vec3.subtract(arg0, arg1);
    mat4_.multiplyVec3(arg2, arg0);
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
        field_7661: var1,
        textureVertexV: var2
    };
};

// 855 obf: f.dcr.s
const method_6377 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
    vec3.subtract(arg0, arg1);
    mat4_.multiplyVec3(arg2, arg0);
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
        field_7661: var1,
        textureVertexV: var2
    };
};

// 855 obf: f.dcr.B
const method_6378 = (arg0: Float32Array) => {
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

// 855 obf: f.dcr.l
const method_6379 = (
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
    mat4_.multiplyVec3(arg3, arg0);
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
        field_7661: var1,
        textureVertexV: var2
    };
};

// 855 obf: f.dcr
export const Model = ModelImpl as new (
    arg0?: Packet,
    arg1?: Model[],
    arg2?: {
        // 855 obf: f._jld
        modelVersion: number;
        // 855 obf: f._jlf
        vertexCount: number;
        // 855 obf: f._jlh
        vertexNormalCount: number;
        // 855 obf: f._jli
        vertexX: Int32Array;
        // 855 obf: f._jlk
        vertexY: Int32Array;
        // 855 obf: f._jlm
        vertexZ: Int32Array;
        // 855 obf: f._jln
        vertexLabels: Int32Array | undefined;
        // 855 obf: f._jlo
        labelVertices: Int32Array[];
        // 855 obf: f._jlq
        vertexSource: Int16Array | undefined;
        // 855 obf: f._jls
        vertexTextureVertex: Uint16Array | undefined;
        // 855 obf: f._cab
        faceCount: number;
        // 855 obf: f._jlu
        faceVertex1: Int16Array | undefined;
        // 855 obf: f._jlw
        faceVertex2: Int16Array | undefined;
        // 855 obf: f._jly
        faceVertex3: Int16Array | undefined;
        // 855 obf: f._jma
        faceTypes: Int8Array | undefined;
        // 855 obf: f._jmc
        facePriority: Int8Array | undefined;
        // 855 obf: f._jme
        modelPriority: number | undefined;
        // 855 obf: f._jmf
        faceMapping: Uint16Array | undefined;
        // 855 obf: f._jmg
        faceColour: Uint16Array | undefined;
        // 855 obf: f._jmh
        faceTrans: Int8Array | undefined;
        // 855 obf: f._jbt
        faceAmbient: number;
        // 855 obf: f._jmi
        faceMaterials: Uint16Array | undefined;
        // 855 obf: f._jmj
        faceLabels: Int32Array | undefined;
        // 855 obf: f._jmk
        faceSourceModel: Int16Array | undefined;
        // 855 obf: f._jml
        faceTextureVertexOffset1: Uint8Array | undefined;
        // 855 obf: f._jmm
        faceTextureVertexOffset2: Uint8Array | undefined;
        // 855 obf: f._jmn
        faceTextureVertexOffset3: Uint8Array | undefined;
        // 855 obf: f._jmp
        faceUVs: Float32Array | undefined;
        // 855 obf: f._jmq
        textureFaceCount: number;
        // 855 obf: f._jmr
        textureFaceType: Int8Array | undefined;
        // 855 obf: f._jms
        textureFaceVertex1: Int16Array | undefined;
        // 855 obf: f._jmt
        textureFaceVertex2: Int16Array | undefined;
        // 855 obf: f._jmu
        textureFaceVertex3: Int16Array | undefined;
        // 855 obf: f._jmw
        textureFaceScaleX: Int32Array | undefined;
        // 855 obf: f._jmx
        textureFaceScaleY: Int32Array | undefined;
        // 855 obf: f._jmz
        textureFaceScaleZ: Int32Array | undefined;
        // 855 obf: f._jna
        textureFaceSpeed: Int8Array | undefined;
        // 855 obf: f._jnc
        textureFaceTranslationU: Int8Array | undefined;
        // 855 obf: f._jnd
        textureFaceTranslationV: Int8Array | undefined;
        // 855 obf: f._jne
        textureFaceRotation: Int8Array | undefined;
        // 855 obf: f._jng
        textureFaceDirection: Int8Array | undefined;
        // 855 obf: f._jnm
        textureVertexCount: number;
        // 855 obf: f._gmc
        field_7661: Float32Array | undefined;
        // 855 obf: f._jno
        textureVertexV: Float32Array | undefined;
        // 855 obf: f._jnp
        particleEmitter: {
            field_7760: number;
            field_7761: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
            field_7762: number;
        }[];
        // 855 obf: f._jnr
        particleEffector: { field_7763: number; field_7764: number }[];
        // 855 obf: f._jns
        billboard: { field_7737: number; field_7765: number; field_7766: number | undefined; field_7738: number }[];
    },
    arg3?: Packet
) => Model;
