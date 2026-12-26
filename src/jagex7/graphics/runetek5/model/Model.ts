import { Packet } from '../../../bytepacking/Packet';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 789 obf: bootstrap.wh
export type Model = ModelImpl;
// 789 obf: bootstrap.wh.t
let method_4517: (this: Model) => void;
// 789 obf: bootstrap.wh.J
let method_4518: (this: Model, arg0: Packet | undefined) => void;
// 789 obf: bootstrap.wh.j
let method_4519: (
    this: Model,
    arg0:
        | {
              method_383: () => number;
              method_384: () => number;
              method_1444: () => number;
              method_410: () => number;
              method_1445: () => number;
              method_409: () => number;
              method_1446: () => boolean;
              method_407: () => boolean;
              method_1447: () => number;
              method_1448: () => boolean;
              method_1449: () => number | boolean;
              method_399: () => number | boolean;
              method_1450: () => number | boolean;
              method_992: (arg0: number) => unknown;
              method_993: (arg0: number) => number;
              method_996: (arg0: number) => number | undefined;
              method_998: (arg0: number) => unknown;
              method_1451: (arg0: number) => number;
              method_973: (arg0: number) => number;
              method_1452: (arg0: number) => number;
              method_400: (arg0: number) => number | undefined;
              method_408: (arg0: number) => number | undefined;
              method_396: (arg0: number, arg1: number) => number;
              method_1453: (arg0: number) => number;
              method_1454: (arg0: number, arg1: number) => number;
              method_999: (arg0: number) => unknown;
              method_1455: (arg0: number) => number;
              method_1456: (arg0: number) => number;
              method_1457: (arg0: number) => unknown;
              method_406: (arg0: number) => number | undefined;
              method_1458: (arg0: number) => number;
              method_1459: (arg0: number) => number;
              method_1460: (arg0: number) => number;
              method_1461: (arg0: number) => number;
              method_1462: (arg0: number) => number;
              method_1463: (arg0: number) => number;
              method_1464: (arg0: number) => number;
              method_1465: (arg0: number) => number;
              method_1466: (arg0: number) => number;
              method_1467: (arg0: number) => number;
              method_1468: (arg0: number) => number;
              method_1469: (arg0: number) => number;
              method_389: (arg0: number) => number;
              method_390: (arg0: number) => number;
              method_391: (arg0: number) => number;
              method_394: (arg0: number) => number;
          }[]
        | undefined
) => void;
// 789 obf: bootstrap.wh.i
let method_4520: (this: Model) => void;
// 789 obf: bootstrap.wh.D
let method_4521: (this: Model) => void;

// 789 obf: bootstrap.wh.m
let field_5227 = 0;
// 789 obf: bootstrap.wh.y
const field_5228 = -1;
// 789 obf: bootstrap.wh.F
const field_5229 = -1;
// 789 obf: bootstrap.wh.s
const field_5230 = 65535;
// 789 obf: bootstrap.wh.B
const field_5231 = 65535;
// 789 obf: bootstrap.wh.G
const field_5232 = 65535;
// 789 obf: bootstrap.wh.h
const field_5233 = 65535;
// 789 obf: bootstrap.wh.f
const field_5234 = new Float32Array(3);
// 789 obf: bootstrap.wh.e
const field_5235 = new Float32Array(3);
// 789 obf: bootstrap.wh.c
const field_5236 = new Float32Array(3);
// 789 obf: bootstrap.wh.v
const field_5237 = new Float32Array(3);
// 789 obf: bootstrap.wh.u
const field_5238 = new Float32Array(3);
// 789 obf: bootstrap.wh.K
const field_5239 = new Float32Array(3);
// 789 obf: bootstrap.wh.r
const field_5240 = new Float32Array(3);
// 789 obf: bootstrap.wh.a
const field_5241 = new Float32Array(3);
// 789 obf: bootstrap.wh.d
const field_5242 = new Float32Array(3);
// 789 obf: bootstrap.wh.g
const field_5243 = new Float32Array(3);
// 789 obf: bootstrap.wh.A
const field_5244 = mat3_.create();
// 789 obf: bootstrap.wh.x
const field_5245 = mat3_.create();
// 789 obf: bootstrap.wh.b
const field_5246 = mat3_.create();
// 789 obf: bootstrap.wh.o
const field_5247 = 1;
// 789 obf: bootstrap.wh.H
const field_5248 = 3;
// 789 obf: bootstrap.wh.E
const field_5249 = 26;
// 789 obf: bootstrap.wh
class ModelImpl {
    // 789 obf: bootstrap.wh._jcg
    field_1493: number;
    // 789 obf: bootstrap.wh._jch
    readonly field_1494: number;
    // 789 obf: bootstrap.wh._jck
    field_1495: number | undefined;
    // 789 obf: bootstrap.wh._jcm
    modelVersion: number;
    // 789 obf: bootstrap.wh._jco
    vertexCount: number;
    // 789 obf: bootstrap.wh._jcq
    vertexNormalCount: number;
    // 789 obf: bootstrap.wh._jcr
    vertexX: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jcs
    vertexY: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jcu
    vertexZ: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jcv
    vertexLabels: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jcx
    labelVertices: Int32Array<ArrayBuffer>[] | undefined;
    // 789 obf: bootstrap.wh._jcy
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._bnk
    faceCount: number;
    // 789 obf: bootstrap.wh._jcz
    faceVertex1: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdb
    faceVertex2: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdc
    faceVertex3: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jde
    faceTypes: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdg
    facePriority: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdi
    modelPriority: number | undefined;
    // 789 obf: bootstrap.wh._jdj
    faceMapping: Uint16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdl
    faceColour: Uint16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdm
    faceTrans: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._isy
    faceAmbient: number;
    // 789 obf: bootstrap.wh._jdo
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdq
    faceLabels: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdr
    faceSourceModel: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdt
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdv
    field_1484: Uint8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdx
    field_1485: Uint8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jdy
    textureFaceCount: number;
    // 789 obf: bootstrap.wh._jdz
    textureFaceType: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jeb
    textureFaceVertex1: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jec
    textureFaceVertex2: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jee
    textureFaceVertex3: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jeg
    textureFaceScaleX: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jeh
    textureFaceScaleY: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jej
    textureFaceScaleZ: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jek
    textureFaceSpeed: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jel
    textureFaceTranslationU: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jem
    textureFaceTranslationV: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jeo
    textureFaceRotation: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jep
    textureFaceDirection: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: bootstrap.wh._jer
    field_1496: Float32Array[] | undefined;
    // 789 obf: bootstrap.wh._jes
    field_1497: Float32Array[] | undefined;
    // 789 obf: bootstrap.wh._jeu
    particleEmitter:
        { field_1486: unknown; field_1488: number; field_1487: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 789 obf: bootstrap.wh._jew
    particleEffector: { field_1489: unknown; field_1490: number }[] | undefined;
    // 789 obf: bootstrap.wh._jex
    billboard: { field_1031: unknown; field_1491: number; field_1033: unknown; field_1492: number | undefined }[] | undefined;

    // 789 obf: bootstrap.wh.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            method_383: () => number;
            method_384: () => number;
            method_1444: () => number;
            method_410: () => number;
            method_1445: () => number;
            method_409: () => number;
            method_1446: () => boolean;
            method_407: () => boolean;
            method_1447: () => number;
            method_1448: () => boolean;
            method_1449: () => number | boolean;
            method_399: () => number | boolean;
            method_1450: () => number | boolean;
            method_992: (arg0: number) => unknown;
            method_993: (arg0: number) => number;
            method_996: (arg0: number) => number | undefined;
            method_998: (arg0: number) => unknown;
            method_1451: (arg0: number) => number;
            method_973: (arg0: number) => number;
            method_1452: (arg0: number) => number;
            method_400: (arg0: number) => number | undefined;
            method_408: (arg0: number) => number | undefined;
            method_396: (arg0: number, arg1: number) => number;
            method_1453: (arg0: number) => number;
            method_1454: (arg0: number, arg1: number) => number;
            method_999: (arg0: number) => unknown;
            method_1455: (arg0: number) => number;
            method_1456: (arg0: number) => number;
            method_1457: (arg0: number) => unknown;
            method_406: (arg0: number) => number | undefined;
            method_1458: (arg0: number) => number;
            method_1459: (arg0: number) => number;
            method_1460: (arg0: number) => number;
            method_1461: (arg0: number) => number;
            method_1462: (arg0: number) => number;
            method_1463: (arg0: number) => number;
            method_1464: (arg0: number) => number;
            method_1465: (arg0: number) => number;
            method_1466: (arg0: number) => number;
            method_1467: (arg0: number) => number;
            method_1468: (arg0: number) => number;
            method_1469: (arg0: number) => number;
            method_389: (arg0: number) => number;
            method_390: (arg0: number) => number;
            method_391: (arg0: number) => number;
            method_394: (arg0: number) => number;
        }[],
        arg2?: {
            // 789 obf: bootstrap._jcm
            modelVersion: number;
            // 789 obf: bootstrap._jco
            vertexCount: number;
            // 789 obf: bootstrap._jcq
            vertexNormalCount: number;
            // 789 obf: bootstrap._jcr
            vertexX: Int32Array<ArrayBuffer>;
            // 789 obf: bootstrap._jcs
            vertexY: Int32Array<ArrayBuffer>;
            // 789 obf: bootstrap._jcu
            vertexZ: Int32Array<ArrayBuffer>;
            // 789 obf: bootstrap._jcv
            vertexLabels: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jcx
            labelVertices: Int32Array<ArrayBuffer>[];
            // 789 obf: bootstrap._jcy
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._bnk
            faceCount: number;
            // 789 obf: bootstrap._jcz
            faceVertex1: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdb
            faceVertex2: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdc
            faceVertex3: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jde
            faceTypes: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdg
            facePriority: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdi
            modelPriority: number | undefined;
            // 789 obf: bootstrap._jdj
            faceMapping: Uint16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdl
            faceColour: Uint16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdm
            faceTrans: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._isy
            faceAmbient: number;
            // 789 obf: bootstrap._jdo
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdq
            faceLabels: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdr
            faceSourceModel: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdt
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdv
            field_1484: Uint8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdx
            field_1485: Uint8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jdy
            textureFaceCount: number;
            // 789 obf: bootstrap._jdz
            textureFaceType: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jeb
            textureFaceVertex1: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jec
            textureFaceVertex2: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jee
            textureFaceVertex3: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jeg
            textureFaceScaleX: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jeh
            textureFaceScaleY: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jej
            textureFaceScaleZ: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jek
            textureFaceSpeed: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jel
            textureFaceTranslationU: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jem
            textureFaceTranslationV: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jeo
            textureFaceRotation: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jep
            textureFaceDirection: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: bootstrap._jeu
            particleEmitter: {
                field_1486: unknown;
                field_1487: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_1488: number;
            }[];
            // 789 obf: bootstrap._jew
            particleEffector: { field_1489: unknown; field_1490: number }[];
            // 789 obf: bootstrap._jex
            billboard: { field_1031: unknown; field_1491: number; field_1492: number | undefined; field_1033: unknown }[];
        },
        arg3?: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._iwu
            method_308: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 789 obf: bootstrap._ivt
            g4: () => number;

            // 789 obf: bootstrap._ivr
            method_292: () => number;
        }
    ) {
        this.field_1493 = -1;
        this.field_1494 = HillChange.field_565;
        this.field_1495 = undefined;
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
        this.field_1484 = undefined;
        this.field_1485 = undefined;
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
        this.field_1496 = undefined;
        this.field_1497 = undefined;
        this.particleEmitter = undefined;
        this.particleEffector = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_4518.call(this, arg0);
            method_4520.call(this);
            method_4521.call(this);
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
            this.field_1484 = arg2.field_1484;
            this.field_1485 = arg2.field_1485;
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
            this.field_1494 = arg3.g1();
            this.modelVersion = arg3.g1();
            this.vertexCount = arg3.method_46();
            this.vertexNormalCount = arg3.method_46();
            this.vertexX = new Int32Array(this.vertexCount);
            arg3.method_308(this.vertexX.buffer, 0, this.vertexX.buffer.byteLength);
            this.vertexY = new Int32Array(this.vertexCount);
            arg3.method_308(this.vertexY.buffer, 0, this.vertexY.buffer.byteLength);
            this.vertexZ = new Int32Array(this.vertexCount);
            arg3.method_308(this.vertexZ.buffer, 0, this.vertexZ.buffer.byteLength);
            this.vertexLabels = this.method_1473(arg3, Int32Array);
            const var1 = arg3.method_46();
            if (var1 > 0) {
                this.labelVertices = new Array<Int32Array<ArrayBuffer>>(var1 as number | undefined as number);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.method_46();
                    const var4 = arg3.g4();
                    this.labelVertices[var3] = new Int32Array(var4 / 4);
                    arg3.method_308(this.labelVertices[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_1473(arg3, Int16Array);
            this.faceCount = arg3.method_46();
            this.faceVertex1 = this.method_1473(arg3, Int16Array);
            this.faceVertex2 = this.method_1473(arg3, Int16Array);
            this.faceVertex3 = this.method_1473(arg3, Int16Array);
            this.faceTypes = this.method_1473(arg3, Int8Array);
            this.facePriority = this.method_1473(arg3, Int8Array);
            this.modelPriority = arg3.method_292();
            this.faceMapping = this.method_1473(arg3, Uint16Array);
            this.faceColour = this.method_1473(arg3, Uint16Array);
            this.faceTrans = this.method_1473(arg3, Int8Array);
            this.faceAmbient = arg3.method_46();
            this.faceMaterials = this.method_1473(arg3, Uint16Array);
            this.faceLabels = this.method_1473(arg3, Int32Array);
            this.faceSourceModel = this.method_1473(arg3, Int16Array);
            this.faceUVs = this.method_1473(arg3, Float32Array);
            this.field_1484 = this.method_1473(arg3, Uint8Array);
            this.field_1485 = this.method_1473(arg3, Uint8Array);
            this.textureFaceCount = arg3.method_46();
            this.textureFaceType = this.method_1473(arg3, Int8Array);
            this.textureFaceVertex1 = this.method_1473(arg3, Int16Array);
            this.textureFaceVertex2 = this.method_1473(arg3, Int16Array);
            this.textureFaceVertex3 = this.method_1473(arg3, Int16Array);
            this.textureFaceScaleX = this.method_1473(arg3, Int32Array);
            this.textureFaceScaleY = this.method_1473(arg3, Int32Array);
            this.textureFaceScaleZ = this.method_1473(arg3, Int32Array);
            this.textureFaceSpeed = this.method_1473(arg3, Int8Array);
            this.textureFaceTranslationU = this.method_1473(arg3, Int8Array);
            this.textureFaceTranslationV = this.method_1473(arg3, Int8Array);
            this.textureFaceRotation = this.method_1473(arg3, Int8Array);
            this.textureFaceDirection = this.method_1473(arg3, Int8Array);
            const var5 = arg3.method_46();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_1486: unknown;
                    field_1488: number;
                    field_1487: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5 as number | undefined as number);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 789 obf: bootstrap._jey
                              field_1486: unknown;
                              // 789 obf: bootstrap._jez
                              field_1487: unknown;
                              // 789 obf: bootstrap._bpb
                              vertexA: unknown;
                              // 789 obf: bootstrap._bpd
                              vertexB: unknown;
                              // 789 obf: bootstrap._bpf
                              vertexC: unknown;
                              // 789 obf: bootstrap._jfa
                              field_1488: unknown;
                              // 789 obf: bootstrap._jfc
                              field_1489: unknown;
                              // 789 obf: bootstrap._jfe
                              field_1490: unknown;
                          }
                        | { field_1486: unknown; field_1488: number; field_1487: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_1489: unknown; field_1490: number } = ((this.particleEmitter[var6] as
                        | { field_1486: unknown; field_1488: number; field_1487: number; vertexA: number; vertexB: number; vertexC: number }
                        | {
                              // 789 obf: bootstrap._jey
                              field_1486: unknown;
                              // 789 obf: bootstrap._jez
                              field_1487: unknown;
                              // 789 obf: bootstrap._bpb
                              vertexA: unknown;
                              // 789 obf: bootstrap._bpd
                              vertexB: unknown;
                              // 789 obf: bootstrap._bpf
                              vertexC: unknown;
                              // 789 obf: bootstrap._jfa
                              field_1488: unknown;
                              // 789 obf: bootstrap._jfc
                              field_1489: unknown;
                              // 789 obf: bootstrap._jfe
                              field_1490: unknown;
                          }) = {} as {
                        // 789 obf: bootstrap._jey
                        field_1486: unknown;
                        // 789 obf: bootstrap._jez
                        field_1487: unknown;
                        // 789 obf: bootstrap._bpb
                        vertexA: unknown;
                        // 789 obf: bootstrap._bpd
                        vertexB: unknown;
                        // 789 obf: bootstrap._bpf
                        vertexC: unknown;
                        // 789 obf: bootstrap._jfa
                        field_1488: unknown;
                        // 789 obf: bootstrap._jfc
                        field_1489: unknown;
                        // 789 obf: bootstrap._jfe
                        field_1490: unknown;
                    }) as {
                        field_1486: unknown;
                        field_1488: number;
                        field_1487: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_1486 = arg3.method_46();
                    var7.field_1487 = arg3.method_46();
                    var7.vertexA = arg3.method_46();
                    var7.vertexB = arg3.method_46();
                    var7.vertexC = arg3.method_46();
                    var7.field_1488 = arg3.method_46();
                }
            }
            const var8 = arg3.method_46();
            if (var8 > 0) {
                this.particleEffector = new Array<{ field_1489: unknown; field_1490: number }>(var8 as number | undefined as number);
                for (let var9 = 0; var9 < this.particleEffector.length; var9++) {
                    const var10:
                        | {
                              // 789 obf: bootstrap._jey
                              field_1486: unknown;
                              // 789 obf: bootstrap._jez
                              field_1487: unknown;
                              // 789 obf: bootstrap._bpb
                              vertexA: unknown;
                              // 789 obf: bootstrap._bpd
                              vertexB: unknown;
                              // 789 obf: bootstrap._bpf
                              vertexC: unknown;
                              // 789 obf: bootstrap._jfa
                              field_1488: unknown;
                              // 789 obf: bootstrap._jfc
                              field_1489: unknown;
                              // 789 obf: bootstrap._jfe
                              field_1490: unknown;
                          }
                        | { field_1486: unknown; field_1488: number; field_1487: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_1489: unknown; field_1490: number } = ((this.particleEffector[var9] as
                        | { field_1489: unknown; field_1490: number }
                        | {
                              // 789 obf: bootstrap._jey
                              field_1486: unknown;
                              // 789 obf: bootstrap._jez
                              field_1487: unknown;
                              // 789 obf: bootstrap._bpb
                              vertexA: unknown;
                              // 789 obf: bootstrap._bpd
                              vertexB: unknown;
                              // 789 obf: bootstrap._bpf
                              vertexC: unknown;
                              // 789 obf: bootstrap._jfa
                              field_1488: unknown;
                              // 789 obf: bootstrap._jfc
                              field_1489: unknown;
                              // 789 obf: bootstrap._jfe
                              field_1490: unknown;
                          }) = {} as {
                        // 789 obf: bootstrap._jey
                        field_1486: unknown;
                        // 789 obf: bootstrap._jez
                        field_1487: unknown;
                        // 789 obf: bootstrap._bpb
                        vertexA: unknown;
                        // 789 obf: bootstrap._bpd
                        vertexB: unknown;
                        // 789 obf: bootstrap._bpf
                        vertexC: unknown;
                        // 789 obf: bootstrap._jfa
                        field_1488: unknown;
                        // 789 obf: bootstrap._jfc
                        field_1489: unknown;
                        // 789 obf: bootstrap._jfe
                        field_1490: unknown;
                    }) as {
                        field_1489: unknown;
                        field_1490: number;
                    };
                    var10.field_1489 = arg3.method_46();
                    var10.field_1490 = arg3.method_46();
                }
            }
            const var11 = arg3.method_46();
            if (var11 > 0) {
                this.billboard = new Array<{
                    field_1031: unknown;
                    field_1491: number;
                    field_1033: unknown;
                    field_1492: number | undefined;
                }>(var11 as number | undefined as number);
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_1031: unknown;
                        field_1491: number;
                        field_1033: unknown;
                        field_1492: number | undefined;
                    });
                    var13.field_1031 = arg3.method_46();
                    var13.field_1491 = arg3.method_46();
                    var13.field_1492 = arg3.method_46();
                    var13.field_1033 = arg3.method_46();
                }
            }
        } else if (arg1 !== undefined) {
            method_4519.call(this, arg1);
            method_4520.call(this);
            method_4521.call(this);
        } else {
            throw new Error('750 ');
        }

        method_4517.call(this);
    }

    // 789 obf: bootstrap.wh._jfj
    method_402(): number {
        return HillChange.field_565;
    }

    // 789 obf: bootstrap.wh._jfl
    method_1470(): number {
        return this.modelVersion;
    }

    // 789 obf: bootstrap.wh._jfm
    method_1471(): number {
        return this.field_1493;
    }

    // 789 obf: bootstrap.wh._jfo
    method_383(): number {
        return this.vertexCount;
    }

    // 789 obf: bootstrap.wh._jfq
    method_389(arg0: number): number {
        return this.vertexX![arg0];
    }

    // 789 obf: bootstrap.wh._jfs
    method_390(arg0: number): number {
        return this.vertexY![arg0];
    }

    // 789 obf: bootstrap.wh._jft
    method_391(arg0: number): number {
        return this.vertexZ![arg0];
    }

    // 789 obf: bootstrap.wh._jfu
    method_1115(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.vertexX![arg0];
        arg1[1] = this.vertexY![arg0];
        arg1[2] = this.vertexZ![arg0];
        return arg1;
    }

    // 789 obf: bootstrap.wh._jfv
    method_1113(): boolean {
        return this.vertexLabels !== undefined;
    }

    // 789 obf: bootstrap.wh._bbt
    method_394(arg0: number): number | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else if (this.vertexLabels[arg0] === field_5228) {
            return undefined;
        } else {
            return this.vertexLabels[arg0];
        }
    }

    // 789 obf: bootstrap.wh._jfw
    method_395(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else {
            arg1[0] = this.vertexLabels[this.faceVertex1![arg0]] === field_5228 ? undefined : this.vertexLabels[this.faceVertex1![arg0]];
            arg1[1] = this.vertexLabels[this.faceVertex2![arg0]] === field_5228 ? undefined : this.vertexLabels[this.faceVertex2![arg0]];
            arg1[2] = this.vertexLabels[this.faceVertex3![arg0]] === field_5228 ? undefined : this.vertexLabels[this.faceVertex3![arg0]];
            return arg1;
        }
    }

    // 789 obf: bootstrap.wh._jfy
    method_1114(arg0: number): Int32Array {
        return this.labelVertices![arg0];
    }

    // 789 obf: bootstrap.wh._jga
    method_384(): number {
        return this.faceCount;
    }

    // 789 obf: bootstrap.wh._jgc
    method_396(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.faceVertex1![arg0];
        } else if (arg1 === 1) {
            var1 = this.faceVertex2![arg0];
        } else if (arg1 === 2) {
            var1 = this.faceVertex3![arg0];
        }

        if (var1 === field_5233) {
            var1 = undefined;
        }
        return var1;
    }

    // 789 obf: bootstrap.wh._jge
    method_397(arg0: number): Float32Array {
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
        field_5243[0] = var4 - this.vertexX![var3];
        field_5243[1] = var5 - this.vertexY![var3];
        field_5243[2] = var6 - this.vertexZ![var3];
        const var8 = var7;
        (vec3.method_373 as ((arg0: typeof var8, arg1: typeof field_5243) => number[]) & typeof vec3.method_373)(var8, field_5243);
        (vec3.normalize as ((arg0: typeof var8) => number[]) & typeof vec3.normalize)(var8);
        return var8;
    }

    // 789 obf: bootstrap.wh._jgf
    method_1446(): boolean {
        return this.faceTypes !== undefined;
    }

    // 789 obf: bootstrap.wh._jgh
    method_1451(arg0: number): number {
        return this.faceTypes![arg0];
    }

    // 789 obf: bootstrap.wh._jgj
    method_405(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: bootstrap.wh._jgl
    method_404(arg0: number): boolean {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: bootstrap.wh._jgn
    method_407(): boolean {
        return this.facePriority !== undefined;
    }

    // 789 obf: bootstrap.wh._jgp
    method_973(arg0: number): number | undefined {
        if (this.facePriority === undefined) {
            return this.modelPriority;
        } else {
            return this.facePriority[arg0];
        }
    }

    // 789 obf: bootstrap.wh._jgq
    method_1447(): number | undefined {
        return this.modelPriority;
    }

    // 789 obf: bootstrap.wh._jgs
    method_1449(): boolean {
        return this.faceMapping !== undefined;
    }

    // 789 obf: bootstrap.wh._jgu
    method_406(arg0: number): number | undefined {
        if (this.faceMapping !== undefined) {
            if (this.faceMapping[arg0] === field_5232) {
                return undefined;
            } else {
                return this.faceMapping[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 789 obf: bootstrap.wh._jgv
    method_1453(arg0: number): number {
        return this.faceColour![arg0];
    }

    // 789 obf: bootstrap.wh._jgw
    method_1448(): boolean {
        return this.faceTrans !== undefined;
    }

    // 789 obf: bootstrap.wh._jgy
    method_1452(arg0: number): number {
        return this.faceTrans![arg0];
    }

    // 789 obf: bootstrap.wh._jha
    method_403(
        arg0: number,
        arg1?: {
            // 789 obf: bootstrap._dfu
            method_105: () => number;

            // 789 obf: bootstrap._dfs
            method_104: () => number;
        }
    ): number {
        const var1 = this.faceColour![arg0];
        let var2 = ColourUtils.method_109(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.method_112(var2, this.faceAmbient, arg1.method_105(), arg1.method_104());
        }
        let var3 = var2 << 8;
        if (this.faceTrans !== undefined) {
            var3 |= 255 - this.faceTrans[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 789 obf: bootstrap.wh._jhc
    method_393(arg0: number): boolean {
        if (this.faceTrans === undefined) {
            return false;
        } else {
            return this.faceTrans[arg0] !== 0;
        }
    }

    // 789 obf: bootstrap.wh._jhe
    method_399(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 789 obf: bootstrap.wh._jhg
    method_400(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 789 obf: bootstrap.wh._jhi
    method_1450(): boolean {
        return this.faceLabels !== undefined;
    }

    // 789 obf: bootstrap.wh._bbu
    method_408(arg0: number): number | undefined {
        if (this.faceLabels !== undefined) {
            if (this.faceLabels[arg0] === field_5229) {
                return undefined;
            } else {
                return this.faceLabels[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 789 obf: bootstrap.wh._jhk
    method_398(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 789 obf: bootstrap.wh._jhm
    method_974(arg0: number): number | undefined {
        return this.field_1484?.[arg0];
    }

    // 789 obf: bootstrap.wh._jhn
    method_975(arg0: number): number | undefined {
        return this.field_1485?.[arg0];
    }

    // 789 obf: bootstrap.wh._jho
    method_1444(): number {
        return this.textureFaceCount;
    }

    // 789 obf: bootstrap.wh._jhp
    method_1458(arg0: number): number {
        return this.textureFaceType![arg0];
    }

    // 789 obf: bootstrap.wh._jhq
    method_1459(arg0: number): number {
        return this.textureFaceVertex1![arg0];
    }

    // 789 obf: bootstrap.wh._jhr
    method_1460(arg0: number): number {
        return this.textureFaceVertex2![arg0];
    }

    // 789 obf: bootstrap.wh._jht
    method_1461(arg0: number): number {
        return this.textureFaceVertex3![arg0];
    }

    // 789 obf: bootstrap.wh._jhv
    method_1462(arg0: number): number {
        return this.textureFaceScaleX![arg0];
    }

    // 789 obf: bootstrap.wh._jhx
    method_1463(arg0: number): number {
        return this.textureFaceScaleY![arg0];
    }

    // 789 obf: bootstrap.wh._jhz
    method_1464(arg0: number): number {
        return this.textureFaceScaleZ![arg0];
    }

    // 789 obf: bootstrap.wh._jia
    method_1467(arg0: number): number {
        return this.textureFaceSpeed![arg0];
    }

    // 789 obf: bootstrap.wh._jib
    method_1468(arg0: number): number {
        return this.textureFaceTranslationU![arg0];
    }

    // 789 obf: bootstrap.wh._jic
    method_1469(arg0: number): number {
        return this.textureFaceTranslationV![arg0];
    }

    // 789 obf: bootstrap.wh._jie
    method_1465(arg0: number): number {
        return this.textureFaceRotation![arg0];
    }

    // 789 obf: bootstrap.wh._jif
    method_1466(arg0: number): number {
        return this.textureFaceDirection![arg0];
    }

    // 789 obf: bootstrap.wh._jih
    method_410(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 789 obf: bootstrap.wh._jij
    method_999(arg0: number): unknown {
        return this.particleEmitter?.[arg0].field_1486;
    }

    // 789 obf: bootstrap.wh._jil
    method_1455(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_1488;
    }

    // 789 obf: bootstrap.wh._jim
    method_1000(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_1487;
    }

    // 789 obf: bootstrap.wh._jin
    method_1454(arg0: number, arg1: number): number | undefined {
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

    // 789 obf: bootstrap.wh._jip
    method_1001(arg0: number, arg1: number): Float32Array | undefined {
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

    // 789 obf: bootstrap.wh._jiq
    method_1002(arg0: number, arg1: number): number | undefined {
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

            if (this.vertexLabels[var1!] === field_5228) {
                return undefined;
            }
            return this.vertexLabels[var1!];
        }
    }

    // 789 obf: bootstrap.wh._jis
    method_1445(): number {
        if (this.particleEffector === undefined) {
            return 0;
        } else {
            return this.particleEffector.length;
        }
    }

    // 789 obf: bootstrap.wh._jiu
    method_1457(arg0: number): unknown {
        return this.particleEffector?.[arg0].field_1489;
    }

    // 789 obf: bootstrap.wh._jiv
    method_1456(arg0: number): number | undefined {
        return this.particleEffector?.[arg0].field_1490;
    }

    // 789 obf: bootstrap.wh._fxt
    method_409(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 789 obf: bootstrap.wh._jix
    method_992(arg0: number): unknown {
        return this.billboard?.[arg0].field_1031;
    }

    // 789 obf: bootstrap.wh._jiz
    method_993(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_1491;
    }

    // 789 obf: bootstrap.wh._jja
    method_997(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_1491;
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

    // 789 obf: bootstrap.wh._jjc
    method_998(arg0: number): unknown {
        return this.billboard?.[arg0].field_1033;
    }

    // 789 obf: bootstrap.wh._jjd
    method_994(arg0: number): number | undefined {
        if (this.billboard === undefined || this.vertexLabels === undefined) {
            return undefined;
        }
        const var1 = this.vertexLabels[this.faceVertex1![this.billboard[arg0].field_1491]];
        if (var1 === field_5228) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.wh._jjf
    method_995(arg0: number): number | undefined {
        if (this.billboard === undefined || this.faceLabels === undefined) {
            return undefined;
        } else {
            const var1 = this.faceLabels[this.billboard[arg0].field_1491];
            if (var1 === field_5229) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 789 obf: bootstrap.wh._jjh
    method_996(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_1492;
    }

    // 789 obf: bootstrap.wh._bch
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
        faceUVs: Float32Array | undefined;
        field_1484: Uint8Array | undefined;
        field_1485: Uint8Array | undefined;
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
            | { field_1486: unknown; field_1488: number; field_1487: number; vertexA: number; vertexB: number; vertexC: number }[]
            | undefined;
        particleEffector: { field_1489: unknown; field_1490: number }[] | undefined;
        billboard: { field_1031: unknown; field_1491: number; field_1033: unknown; field_1492: number | undefined }[] | undefined;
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
        faceUVs: Float32Array | undefined;
        field_1484: Uint8Array | undefined;
        field_1485: Uint8Array | undefined;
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
            | { field_1486: unknown; field_1488: number; field_1487: number; vertexA: number; vertexB: number; vertexC: number }[]
            | undefined;
        particleEffector: { field_1489: unknown; field_1490: number }[] | undefined;
        billboard: { field_1031: unknown; field_1491: number; field_1033: unknown; field_1492: number | undefined }[] | undefined;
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
            field_1484: var1.field_1484,
            field_1485: var1.field_1485,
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
                arg1.push(var1.field_1484!.buffer);
                arg1.push(var1.field_1485!.buffer);
            }
        }
        return var2;
    }

    // 789 obf: bootstrap.wh._fyf
    method_209(arg0: {
        // 789 obf: bootstrap._gfd
        method_187: (arg0: number) => void;

        // 789 obf: bootstrap._gfe
        method_186: (arg0: unknown) => void;

        // 789 obf: bootstrap._ivi
        method_289: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 789 obf: bootstrap._iuo
        getPos: () => unknown;

        // 789 obf: bootstrap._iun
        setPos: (arg0: unknown) => void;

        // 789 obf: bootstrap._iuv
        method_196: (arg0: number) => void;

        // 789 obf: bootstrap.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_187(this.field_1494);
        arg0.method_187(this.modelVersion);
        arg0.method_186(this.vertexCount);
        arg0.method_186(this.vertexNormalCount);
        arg0.method_289(this.vertexX!.buffer, 0, this.vertexCount * 4);
        arg0.method_289(this.vertexY!.buffer, 0, this.vertexCount * 4);
        arg0.method_289(this.vertexZ!.buffer, 0, this.vertexCount * 4);
        this.method_1472(arg0, this.vertexLabels);
        if (this.labelVertices !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos((var1 as number) + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.labelVertices.length; var3++) {
                if (this.labelVertices[var3] !== undefined) {
                    arg0.method_186(var3);
                    arg0.method_196(this.labelVertices[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.labelVertices[var3].buffer, 0, this.labelVertices[var3].buffer.byteLength);
                    var2++;
                }
            }
            const var4 = arg0.getPos();
            arg0.setPos(var1);
            arg0.method_186(var2);
            arg0.setPos(var4);
        } else {
            arg0.method_186(0);
        }
        this.method_1472(arg0, this.vertexSource);
        arg0.method_186(this.faceCount);
        this.method_1472(arg0, this.faceVertex1);
        this.method_1472(arg0, this.faceVertex2);
        this.method_1472(arg0, this.faceVertex3);
        this.method_1472(arg0, this.faceTypes);
        this.method_1472(arg0, this.facePriority);
        arg0.method_186(this.modelPriority);
        this.method_1472(arg0, this.faceMapping);
        this.method_1472(arg0, this.faceColour);
        this.method_1472(arg0, this.faceTrans);
        arg0.method_186(this.faceAmbient);
        this.method_1472(arg0, this.faceMaterials);
        this.method_1472(arg0, this.faceLabels);
        this.method_1472(arg0, this.faceSourceModel);
        this.method_1472(arg0, this.faceUVs);
        this.method_1472(arg0, this.field_1484);
        this.method_1472(arg0, this.field_1485);
        arg0.method_186(this.textureFaceCount);
        this.method_1472(arg0, this.textureFaceType);
        this.method_1472(arg0, this.textureFaceVertex1);
        this.method_1472(arg0, this.textureFaceVertex2);
        this.method_1472(arg0, this.textureFaceVertex3);
        this.method_1472(arg0, this.textureFaceScaleX);
        this.method_1472(arg0, this.textureFaceScaleY);
        this.method_1472(arg0, this.textureFaceScaleZ);
        this.method_1472(arg0, this.textureFaceSpeed);
        this.method_1472(arg0, this.textureFaceTranslationU);
        this.method_1472(arg0, this.textureFaceTranslationV);
        this.method_1472(arg0, this.textureFaceRotation);
        this.method_1472(arg0, this.textureFaceDirection);
        if (this.particleEmitter !== undefined) {
            arg0.method_186(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 789 obf: bootstrap._jey
                    field_1486: unknown;
                    // 789 obf: bootstrap._jez
                    field_1487: number;
                    // 789 obf: bootstrap._bpb
                    vertexA: number;
                    // 789 obf: bootstrap._bpd
                    vertexB: number;
                    // 789 obf: bootstrap._bpf
                    vertexC: number;
                    // 789 obf: bootstrap._jfa
                    field_1488: number;
                    // 789 obf: bootstrap._jfc
                    field_1489: unknown;
                    // 789 obf: bootstrap._jfe
                    field_1490: number;
                };
                arg0.method_186(var6.field_1486);
                arg0.method_186(var6.field_1487);
                arg0.method_186(var6.vertexA);
                arg0.method_186(var6.vertexB);
                arg0.method_186(var6.vertexC);
                arg0.method_186(var6.field_1488);
            }
        } else {
            arg0.method_186(0);
        }
        if (this.particleEffector !== undefined) {
            arg0.method_186(this.particleEffector.length);
            for (let var7 = 0; var7 < this.particleEffector.length; var7++) {
                const var8 = this.particleEffector[var7] as {
                    // 789 obf: bootstrap._jey
                    field_1486: unknown;
                    // 789 obf: bootstrap._jez
                    field_1487: number;
                    // 789 obf: bootstrap._bpb
                    vertexA: number;
                    // 789 obf: bootstrap._bpd
                    vertexB: number;
                    // 789 obf: bootstrap._bpf
                    vertexC: number;
                    // 789 obf: bootstrap._jfa
                    field_1488: number;
                    // 789 obf: bootstrap._jfc
                    field_1489: unknown;
                    // 789 obf: bootstrap._jfe
                    field_1490: number;
                };
                arg0.method_186(var8.field_1489);
                arg0.method_186(var8.field_1490);
            }
        } else {
            arg0.method_186(0);
        }
        if (this.billboard !== undefined) {
            arg0.method_186(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.method_186(var10.field_1031);
                arg0.method_186(var10.field_1491);
                arg0.method_186(var10.field_1492);
                arg0.method_186(var10.field_1033);
            }
        } else {
            arg0.method_186(0);
        }
    }

    // 789 obf: bootstrap.wh._jjy
    method_1472(
        arg0: {
            // 789 obf: bootstrap._gfd
            method_187: (arg0: number) => void;

            // 789 obf: bootstrap._iuv
            method_196: (arg0: number) => void;

            // 789 obf: bootstrap._ivi
            method_289: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1?: Int32Array | Int16Array | Int8Array | Uint16Array | Float32Array | Uint8Array
    ): void {
        if (arg1 !== undefined) {
            arg0.method_187(1);
            arg0.method_196(arg1.buffer.byteLength);
            arg0.method_289(arg1.buffer as ArrayBuffer, 0, arg1.buffer.byteLength);
        } else {
            arg0.method_187(0);
        }
    }

    // 789 obf: bootstrap.wh._jka
    method_1473<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivt
            g4: () => number;

            // 789 obf: bootstrap._iwu
            method_308: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1: new (buffer: ArrayBuffer) => T
    ): T | undefined {
        const var1 = arg0.g1() === 1;
        if (var1) {
            const var2 = new arg1(new ArrayBuffer(arg0.g4()));
            arg0.method_308(var2.buffer, 0, var2.buffer.byteLength);
            return var2;
        } else {
            return undefined;
        }
    }

    // 789 obf: bootstrap.wh._jkb
    clone(): Model {
        let var1:
            | { field_1486: unknown; field_1487: number; vertexA: number; vertexB: number; vertexC: number; field_1488: number }[]
            | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_1486: unknown;
                field_1487: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_1488: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 789 obf: bootstrap._jey
                    field_1486: unknown;
                    // 789 obf: bootstrap._jez
                    field_1487: number;
                    // 789 obf: bootstrap._bpb
                    vertexA: number;
                    // 789 obf: bootstrap._bpd
                    vertexB: number;
                    // 789 obf: bootstrap._bpf
                    vertexC: number;
                    // 789 obf: bootstrap._jfa
                    field_1488: number;
                    // 789 obf: bootstrap._jfc
                    field_1489: unknown;
                    // 789 obf: bootstrap._jfe
                    field_1490: number;
                };
                var1[var2] = {
                    field_1486: var3.field_1486,
                    field_1487: var3.field_1487,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_1488: var3.field_1488
                };
            }
        }
        let var4: { field_1489: unknown; field_1490: number }[] | undefined;
        if (this.particleEffector !== undefined) {
            var4 = new Array<{ field_1489: unknown; field_1490: number }>(this.particleEffector.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.particleEffector[var5] as {
                    // 789 obf: bootstrap._jey
                    field_1486: unknown;
                    // 789 obf: bootstrap._jez
                    field_1487: number;
                    // 789 obf: bootstrap._bpb
                    vertexA: number;
                    // 789 obf: bootstrap._bpd
                    vertexB: number;
                    // 789 obf: bootstrap._bpf
                    vertexC: number;
                    // 789 obf: bootstrap._jfa
                    field_1488: number;
                    // 789 obf: bootstrap._jfc
                    field_1489: unknown;
                    // 789 obf: bootstrap._jfe
                    field_1490: number;
                };
                var4[var5] = {
                    field_1489: var6.field_1489,
                    field_1490: var6.field_1490
                };
            }
        }
        let var7: { field_1031: unknown; field_1491: number; field_1492: number | undefined; field_1033: unknown }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_1031: unknown; field_1491: number; field_1492: number | undefined; field_1033: unknown }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_1031: var9.field_1031,
                    field_1491: var9.field_1491,
                    field_1492: var9.field_1492,
                    field_1033: var9.field_1033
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
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_1484: this.field_1484 === undefined ? undefined : new Uint8Array(this.field_1484.buffer.slice(0)),
                field_1485: this.field_1485 === undefined ? undefined : new Uint8Array(this.field_1485.buffer.slice(0)),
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

    // 789 obf: bootstrap.wh._jkc
    method_401(arg0: {
        // 789 obf: bootstrap._bbp
        method_861: (arg0: unknown) => { method_735: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_5231) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_861(this.billboard[var6].field_1031);
                const var8 = var7.method_735();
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

    // 789 obf: bootstrap.wh.translate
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
        method_4517.call(this);
    }

    // 789 obf: bootstrap.wh.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.vertexX![var3] * var2 - this.vertexY![var3] * var1) >> Trig.field_1483;
                this.vertexY![var3] = (this.vertexY![var3] * var2 + this.vertexX![var3] * var1) >> Trig.field_1483;
                this.vertexX![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.vertexY![var7] * var6 + this.vertexZ![var7] * var5) >> Trig.field_1483;
                this.vertexZ![var7] = (this.vertexZ![var7] * var6 - this.vertexY![var7] * var5) >> Trig.field_1483;
                this.vertexY![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.vertexZ![var11] * var9 + this.vertexX![var11] * var10) >> Trig.field_1483;
                this.vertexZ![var11] = (this.vertexZ![var11] * var10 - this.vertexX![var11] * var9) >> Trig.field_1483;
                this.vertexX![var11] = var12;
            }
        }
    }

    // 789 obf: bootstrap.wh._jkd
    method_1474(arg0: number): undefined;
    method_1474(this: Model, arg0: number): undefined {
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
        method_4517.call(this);
    }

    // 789 obf: bootstrap.wh.scale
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
        method_4517.call(this);
    }

    // 789 obf: bootstrap.wh._jke
    method_1475(): void;
    method_1475(this: Model): void {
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
        method_4517.call(this);
    }

    // 789 obf: bootstrap.wh._jkg
    method_1476(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_1476(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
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
            method_4517.call(this);
        }
    }

    // 789 obf: bootstrap.wh._jkh
    method_1477(arg0: number, arg1: number): void;
    method_1477(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.faceColour![var2];
            if (var3 === arg0) {
                this.faceColour![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_4517.call(this);
        }
    }

    // 789 obf: bootstrap.wh._jki
    method_1478(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_1478(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_5231;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_4517.call(this);
        }
    }

    // 789 obf: bootstrap.wh._jkj
    method_1479(arg0: number): void;
    method_1479(this: Model, arg0: number): void {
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
        method_4517.call(this);
    }

    // 789 obf: bootstrap.wh._jkm
    method_1480(): undefined {
        if (this.vertexLabels === undefined || this.labelVertices !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.vertexNormalCount;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.vertexLabels[var4];
            if (var5 !== field_5228) {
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
            if (var8 !== field_5228) {
                this.labelVertices[var8][var1[var8]++] = var7;
            }
        }
    }

    // 789 obf: bootstrap.wh._jkn
    method_392(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.wh.t
method_4517 = function initializeModel(this: Model): void {
    this.field_1493 = field_5227++;
};

// 789 obf: bootstrap.wh.J
method_4518 = function initializeModel(this: Model, arg0: Packet | undefined): void {
    let var1: number | undefined;

    const var2 = new Packet(undefined, arg0!.getData());
    const var3 = new Packet(undefined, arg0!.getData());
    const var4 = new Packet(undefined, arg0!.getData());
    const var5 = new Packet(undefined, arg0!.getData());
    const var6 = new Packet(undefined, arg0!.getData());
    const var7 = new Packet(undefined, arg0!.getData());
    const var8 = new Packet(undefined, arg0!.getData());
    const var9 = var2.g1();
    if (var9 !== HillChange.field_565) {
        throw new Error('751 ' + var9);
    }
    this.field_1495 = var2.g1();
    this.modelVersion = var2.g1();
    var2.setPos(arg0!.getSize() - field_5249);
    this.vertexCount = var2.method_46();
    this.faceCount = var2.method_46();
    this.textureFaceCount = var2.method_46();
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
    const var22 = var2.method_46();
    const var23 = var2.method_46();
    const var24 = var2.method_46();
    const var25 = var2.method_46();
    const var26 = var2.method_46();
    let var27 = var2.method_46();
    let var28 = var2.method_46();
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
        var2.setPos(field_5248);
        for (let var32 = 0; var32 < this.textureFaceCount; var32++) {
            const var33 = (this.textureFaceType[var32] = var2.method_48());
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
    let var34 = field_5248 + this.textureFaceCount;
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
            var62 = var3.method_298();
        }
        let var63 = 0;
        if ((var61 & 2) !== 0) {
            var63 = -var4.method_298();
        }
        let var64 = 0;
        if ((var61 & 4) !== 0) {
            var64 = var5.method_298();
        }
        var57 = this.vertexX[var60] = var57 + var62;
        var58 = this.vertexY[var60] = var58 + var63;
        var59 = this.vertexZ[var60] = var59 + var64;
        if (var21 === 1) {
            if (var14) {
                this.vertexLabels![var60] = var6.method_299();
            } else {
                this.vertexLabels![var60] = var6.g1();
                if (this.vertexLabels![var60] === 255) {
                    this.vertexLabels![var60] = field_5228;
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
        this.faceColour[var65] = var2.method_46();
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
                this.faceLabels![var65] = var6.method_299();
            } else {
                this.faceLabels![var65] = var6.g1();
                if (this.faceLabels![var65] === 255) {
                    this.faceLabels![var65] = -1;
                }
            }
        }
        if (var20 === 1) {
            this.faceMaterials![var65] = var7.method_46() - 1;
        }
        if (this.faceMapping !== undefined) {
            if (this.faceMaterials![var65] !== field_5231) {
                if (this.modelVersion >= 16) {
                    this.faceMapping[var65] = var8.method_296() - 1;
                } else {
                    this.faceMapping[var65] = var8.g1() - 1;
                }
            } else {
                this.faceMapping[var65] = field_5232;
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
            var66 = var2.method_298() + var69;
            var69 = var66;
            var67 = var2.method_298() + var69;
            var69 = var67;
            var68 = var2.method_298() + var69;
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
            var68 = var2.method_298() + var69;
            var69 = var68;
            this.faceVertex1[var70] = var66;
            this.faceVertex2[var70] = var67;
            this.faceVertex3[var70] = var68;
            if (var68 > this.vertexNormalCount) {
                this.vertexNormalCount = var68;
            }
        } else if (var71 === 3) {
            var66 = var68;
            var68 = var2.method_298() + var69;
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
            var68 = var2.method_298() + var69;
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
            this.textureFaceVertex1![var73] = var2.method_292();
            this.textureFaceVertex2![var73] = var2.method_292();
            this.textureFaceVertex3![var73] = var2.method_292();
        } else {
            this.textureFaceVertex1![var73] = var3.method_292();
            this.textureFaceVertex2![var73] = var3.method_292();
            this.textureFaceVertex3![var73] = var3.method_292();
            if (this.modelVersion < 15) {
                this.textureFaceScaleX![var73] = var4.method_46();
                if (this.modelVersion < 14) {
                    this.textureFaceScaleY![var73] = var4.method_46();
                } else {
                    this.textureFaceScaleY![var73] = var4.g3();
                }
                this.textureFaceScaleZ![var73] = var4.method_46();
            } else {
                this.textureFaceScaleX![var73] = var4.g3();
                this.textureFaceScaleY![var73] = var4.g3();
                this.textureFaceScaleZ![var73] = var4.g3();
            }
            this.textureFaceRotation![var73] = var5.g1();
            this.textureFaceDirection![var73] = var6.method_48();
            this.textureFaceSpeed![var73] = var7.method_48();
            if (var74 === 2) {
                this.textureFaceTranslationU![var73] = var7.method_48();
                this.textureFaceTranslationV![var73] = var7.method_48();
            }
        }
    }
    var2.setPos(var56);
    if (var12) {
        const var75 = var2.g1();
        if (var75 > 0) {
            this.particleEmitter = new Array<{
                field_1486: unknown;
                field_1488: number;
                field_1487: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var75);
            for (let var76 = 0; var76 < var75; var76++) {
                const var77 = var2.method_46();
                const var78 = var2.method_46();
                let var79 = var17;
                if (var17 === 255) {
                    var79 = this.facePriority![var78];
                }
                this.particleEmitter[var76] = {
                    field_1486: var77,
                    field_1487: var78,
                    vertexA: this.faceVertex1[var78],
                    vertexB: this.faceVertex2[var78],
                    vertexC: this.faceVertex3[var78],
                    field_1488: var79
                };
            }
        }
        const var80 = var2.g1();
        if (var80 > 0) {
            this.particleEffector = new Array<{ field_1489: unknown; field_1490: number }>(var80);
            for (let var81 = 0; var81 < var80; var81++) {
                const var82 = var2.method_46();
                const var83 = var2.method_46();
                this.particleEffector[var81] = {
                    field_1489: var82,
                    field_1490: var83
                };
            }
        }
    }
    if (var13) {
        const var84 = var2.g1();
        if (var84 > 0) {
            this.billboard = new Array<{ field_1031: unknown; field_1491: number; field_1033: unknown; field_1492: number | undefined }>(
                var84
            );
            for (let var85 = 0; var85 < var84; var85++) {
                const var86 = var2.method_46();
                const var87 = var2.method_46();

                if (var16) {
                    var1 = var2.method_299();
                    if (var1 === -1) {
                        var1 = undefined;
                    }
                } else {
                    var1 = var2.g1();
                    if (var1 === 255) {
                        var1 = undefined;
                    }
                }
                const var88 = var2.method_48();
                this.billboard[var85] = {
                    field_1031: var86,
                    field_1491: var87,
                    field_1492: var1,
                    field_1033: var88
                };
            }
        }
    }
};

// 789 obf: bootstrap.wh.j
method_4519 = function initializeModel(
    this: Model,
    arg0:
        | {
              method_383: () => number;
              method_384: () => number;
              method_1444: () => number;
              method_410: () => number;
              method_1445: () => number;
              method_409: () => number;
              method_1446: () => boolean;
              method_407: () => boolean;
              method_1447: () => number;
              method_1448: () => boolean;
              method_1449: () => number | boolean;
              method_399: () => number | boolean;
              method_1450: () => number | boolean;
              method_992: (arg0: number) => unknown;
              method_993: (arg0: number) => number;
              method_996: (arg0: number) => number | undefined;
              method_998: (arg0: number) => unknown;
              method_1451: (arg0: number) => number;
              method_973: (arg0: number) => number;
              method_1452: (arg0: number) => number;
              method_400: (arg0: number) => number | undefined;
              method_408: (arg0: number) => number | undefined;
              method_396: (arg0: number, arg1: number) => number;
              method_1453: (arg0: number) => number;
              method_1454: (arg0: number, arg1: number) => number;
              method_999: (arg0: number) => unknown;
              method_1455: (arg0: number) => number;
              method_1456: (arg0: number) => number;
              method_1457: (arg0: number) => unknown;
              method_406: (arg0: number) => number | undefined;
              method_1458: (arg0: number) => number;
              method_1459: (arg0: number) => number;
              method_1460: (arg0: number) => number;
              method_1461: (arg0: number) => number;
              method_1462: (arg0: number) => number;
              method_1463: (arg0: number) => number;
              method_1464: (arg0: number) => number;
              method_1465: (arg0: number) => number;
              method_1466: (arg0: number) => number;
              method_1467: (arg0: number) => number;
              method_1468: (arg0: number) => number;
              method_1469: (arg0: number) => number;
              method_389: (arg0: number) => number;
              method_390: (arg0: number) => number;
              method_391: (arg0: number) => number;
              method_394: (arg0: number) => number;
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
            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jho
            method_1444: () => number;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jis
            method_1445: () => number;

            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jgf
            method_1446: () => unknown;

            // 789 obf: bootstrap._jgn
            method_407: () => unknown;

            // 789 obf: bootstrap._jgq
            method_1447: () => number;

            // 789 obf: bootstrap._jgw
            method_1448: () => unknown;

            // 789 obf: bootstrap._jgs
            method_1449: () => number | boolean;

            // 789 obf: bootstrap._jhe
            method_399: () => number | boolean;

            // 789 obf: bootstrap._jhi
            method_1450: () => number | boolean;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => unknown;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => number;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => unknown;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jgh
            method_1451: (arg0: number) => number;

            // 789 obf: bootstrap._jgp
            method_973: (arg0: number) => number;

            // 789 obf: bootstrap._jgy
            method_1452: (arg0: number) => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => unknown;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => unknown;

            // 789 obf: bootstrap._jgc
            method_396: (arg0: number, arg1: number) => number;

            // 789 obf: bootstrap._jgv
            method_1453: (arg0: number) => number;

            // 789 obf: bootstrap._jin
            method_1454: (arg0: number, arg1: number) => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => unknown;

            // 789 obf: bootstrap._jil
            method_1455: (arg0: number) => number;

            // 789 obf: bootstrap._jiv
            method_1456: (arg0: number) => number;

            // 789 obf: bootstrap._jiu
            method_1457: (arg0: number) => unknown;

            // 789 obf: bootstrap._jgu
            method_406: (arg0: number) => unknown;

            // 789 obf: bootstrap._jhp
            method_1458: (arg0: number) => number;

            // 789 obf: bootstrap._jhq
            method_1459: (arg0: number) => number;

            // 789 obf: bootstrap._jhr
            method_1460: (arg0: number) => number;

            // 789 obf: bootstrap._jht
            method_1461: (arg0: number) => number;

            // 789 obf: bootstrap._jhv
            method_1462: (arg0: number) => number;

            // 789 obf: bootstrap._jhx
            method_1463: (arg0: number) => number;

            // 789 obf: bootstrap._jhz
            method_1464: (arg0: number) => number;

            // 789 obf: bootstrap._jie
            method_1465: (arg0: number) => number;

            // 789 obf: bootstrap._jif
            method_1466: (arg0: number) => number;

            // 789 obf: bootstrap._jia
            method_1467: (arg0: number) => number;

            // 789 obf: bootstrap._jib
            method_1468: (arg0: number) => number;

            // 789 obf: bootstrap._jic
            method_1469: (arg0: number) => number;

            // 789 obf: bootstrap._jfq
            method_389: (arg0: number) => number;

            // 789 obf: bootstrap._jfs
            method_390: (arg0: number) => number;

            // 789 obf: bootstrap._jft
            method_391: (arg0: number) => number;

            // 789 obf: bootstrap._bbt
            method_394: (arg0: number) => number;
        } = arg0![var10];
        if (var11 !== null && var11 !== undefined) {
            this.vertexCount += var11.method_383();
            this.faceCount += var11.method_384();
            this.textureFaceCount += var11.method_1444();
            var7 += var11.method_410();
            var8 += var11.method_1445();
            var9 += var11.method_409();
            var1 = +var1 | +(var11.method_1446() as number);
            if (var11.method_407()) {
                var2 = true;
            } else {
                if (this.modelPriority === undefined) {
                    this.modelPriority = var11.method_1447();
                }
                if (this.modelPriority !== var11.method_1447()) {
                    var2 = true;
                }
            }
            var3 = +var3 | +(var11.method_1448() as number);
            var4 = +var4 | +var11.method_1449();
            var5 = +var5 | +var11.method_399();
            var6 = +var6 | +var11.method_1450();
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
        this.billboard = new Array<{ field_1031: unknown; field_1491: number; field_1033: unknown; field_1492: number | undefined }>(var9);
    }
    if (var7 > 0) {
        this.particleEmitter = new Array<{
            field_1486: unknown;
            field_1488: number;
            field_1487: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var7);
    }
    if (var8 > 0) {
        this.particleEffector = new Array<{ field_1489: unknown; field_1490: number }>(var8);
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
            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jho
            method_1444: () => number;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jis
            method_1445: () => number;

            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jgf
            method_1446: () => boolean;

            // 789 obf: bootstrap._jgn
            method_407: () => boolean;

            // 789 obf: bootstrap._jgq
            method_1447: () => number;

            // 789 obf: bootstrap._jgw
            method_1448: () => boolean;

            // 789 obf: bootstrap._jgs
            method_1449: () => number | boolean;

            // 789 obf: bootstrap._jhe
            method_399: () => number | boolean;

            // 789 obf: bootstrap._jhi
            method_1450: () => number | boolean;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => unknown;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => number;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jgh
            method_1451: (arg0: number) => number;

            // 789 obf: bootstrap._jgp
            method_973: (arg0: number) => number;

            // 789 obf: bootstrap._jgy
            method_1452: (arg0: number) => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._jgc
            method_396: (arg0: number, arg1: number) => number;

            // 789 obf: bootstrap._jgv
            method_1453: (arg0: number) => number;

            // 789 obf: bootstrap._jin
            method_1454: (arg0: number, arg1: number) => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => unknown;

            // 789 obf: bootstrap._jil
            method_1455: (arg0: number) => number;

            // 789 obf: bootstrap._jiv
            method_1456: (arg0: number) => number;

            // 789 obf: bootstrap._jiu
            method_1457: (arg0: number) => unknown;

            // 789 obf: bootstrap._jgu
            method_406: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._jhp
            method_1458: (arg0: number) => number;

            // 789 obf: bootstrap._jhq
            method_1459: (arg0: number) => number;

            // 789 obf: bootstrap._jhr
            method_1460: (arg0: number) => number;

            // 789 obf: bootstrap._jht
            method_1461: (arg0: number) => number;

            // 789 obf: bootstrap._jhv
            method_1462: (arg0: number) => number;

            // 789 obf: bootstrap._jhx
            method_1463: (arg0: number) => number;

            // 789 obf: bootstrap._jhz
            method_1464: (arg0: number) => number;

            // 789 obf: bootstrap._jie
            method_1465: (arg0: number) => number;

            // 789 obf: bootstrap._jif
            method_1466: (arg0: number) => number;

            // 789 obf: bootstrap._jia
            method_1467: (arg0: number) => number;

            // 789 obf: bootstrap._jib
            method_1468: (arg0: number) => number;

            // 789 obf: bootstrap._jic
            method_1469: (arg0: number) => number;

            // 789 obf: bootstrap._jfq
            method_389: (arg0: number) => number;

            // 789 obf: bootstrap._jfs
            method_390: (arg0: number) => number;

            // 789 obf: bootstrap._jft
            method_391: (arg0: number) => number;

            // 789 obf: bootstrap._bbt
            method_394: (arg0: number) => number;
        } = arg0![var12];
        if (var14 !== null && var14 !== undefined) {
            const var15 = var14.method_409();
            for (let var16 = 0; var16 < var15; var16++) {
                this.billboard![var9++] = {
                    field_1031: var14.method_992(var16),
                    field_1491: var14.method_993(var16) + this.faceCount,
                    field_1492: var14.method_996(var16),
                    field_1033: var14.method_998(var16)
                };
            }
            const var17 = var14.method_384();
            for (let var18 = 0; var18 < var17; var18++) {
                if (var1) {
                    if (var14.method_1446()) {
                        this.faceTypes![this.faceCount] = var14.method_1451(var18);
                    }
                }
                if (var2) {
                    if (var14.method_407()) {
                        this.facePriority![this.faceCount] = var14.method_973(var18);
                    } else {
                        this.facePriority![this.faceCount] = var14.method_1447();
                    }
                }
                if (var3) {
                    if (var14.method_1448()) {
                        this.faceTrans![this.faceCount] = var14.method_1452(var18);
                    } else {
                        this.faceTrans![this.faceCount] = 0;
                    }
                }
                if (var5) {
                    if (var14.method_399() && var14.method_400(var18) !== undefined) {
                        this.faceMaterials![this.faceCount] = var14.method_400(var18) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_5231;
                    }
                }
                if (var6) {
                    if (var14.method_1450() && var14.method_408(var18) !== undefined) {
                        this.faceLabels![this.faceCount] = var14.method_408(var18) as number;
                    } else {
                        this.faceLabels![this.faceCount] = field_5229;
                    }
                }
                let var19 = var14.method_396(var18, 0);
                if (var19 === undefined) {
                    var19 = field_5233;
                }
                this.faceVertex1[this.faceCount] = method_4522.call(this, var14, var19, var13);
                var19 = var14.method_396(var18, 1);
                if (var19 === undefined) {
                    var19 = field_5233;
                }
                this.faceVertex2[this.faceCount] = method_4522.call(this, var14, var19, var13);
                var19 = var14.method_396(var18, 2);
                if (var19 === undefined) {
                    var19 = field_5233;
                }
                this.faceVertex3[this.faceCount] = method_4522.call(this, var14, var19, var13);
                this.faceSourceModel[this.faceCount] = var13;
                this.faceColour[this.faceCount] = var14.method_1453(var18);
                this.faceCount++;
            }
            const var20 = var14.method_410();
            for (let var21 = 0; var21 < var20; var21++) {
                const var22 = method_4522.call(this, var14, var14.method_1454(var21, 0), var13);
                const var23 = method_4522.call(this, var14, var14.method_1454(var21, 1), var13);
                const var24 = method_4522.call(this, var14, var14.method_1454(var21, 2), var13);
                (this.particleEmitter![var7] as
                    | { field_1486: unknown; field_1488: number; field_1487: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_1486: unknown; vertexA: number; vertexB: number; vertexC: number; field_1488: number }) = {
                    field_1486: var14.method_999(var21),
                    vertexA: var22,
                    vertexB: var23,
                    vertexC: var24,
                    field_1488: var14.method_1455(var21)
                };
                var7++;
            }
            const var25 = var14.method_1445();
            for (let var26 = 0; var26 < var25; var26++) {
                const var27 = method_4522.call(this, var14, var14.method_1456(var26), var13);
                this.particleEffector![var8++] = {
                    field_1489: var14.method_1457(var26),
                    field_1490: var27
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
            // 789 obf: bootstrap._jfo
            method_383: () => number;

            // 789 obf: bootstrap._jga
            method_384: () => number;

            // 789 obf: bootstrap._jho
            method_1444: () => number;

            // 789 obf: bootstrap._jih
            method_410: () => number;

            // 789 obf: bootstrap._jis
            method_1445: () => number;

            // 789 obf: bootstrap._fxt
            method_409: () => number;

            // 789 obf: bootstrap._jgf
            method_1446: () => boolean;

            // 789 obf: bootstrap._jgn
            method_407: () => boolean;

            // 789 obf: bootstrap._jgq
            method_1447: () => number;

            // 789 obf: bootstrap._jgw
            method_1448: () => boolean;

            // 789 obf: bootstrap._jgs
            method_1449: () => number | boolean;

            // 789 obf: bootstrap._jhe
            method_399: () => number | boolean;

            // 789 obf: bootstrap._jhi
            method_1450: () => number | boolean;

            // 789 obf: bootstrap._jix
            method_992: (arg0: number) => unknown;

            // 789 obf: bootstrap._jiz
            method_993: (arg0: number) => number;

            // 789 obf: bootstrap._jjh
            method_996: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._jjc
            method_998: (arg0: number) => unknown;

            // 789 obf: bootstrap._jgh
            method_1451: (arg0: number) => number;

            // 789 obf: bootstrap._jgp
            method_973: (arg0: number) => number;

            // 789 obf: bootstrap._jgy
            method_1452: (arg0: number) => number;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._jgc
            method_396: (arg0: number, arg1: number) => number;

            // 789 obf: bootstrap._jgv
            method_1453: (arg0: number) => number;

            // 789 obf: bootstrap._jin
            method_1454: (arg0: number, arg1: number) => number;

            // 789 obf: bootstrap._jij
            method_999: (arg0: number) => unknown;

            // 789 obf: bootstrap._jil
            method_1455: (arg0: number) => number;

            // 789 obf: bootstrap._jiv
            method_1456: (arg0: number) => number;

            // 789 obf: bootstrap._jiu
            method_1457: (arg0: number) => unknown;

            // 789 obf: bootstrap._jgu
            method_406: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._jhp
            method_1458: (arg0: number) => number;

            // 789 obf: bootstrap._jhq
            method_1459: (arg0: number) => number;

            // 789 obf: bootstrap._jhr
            method_1460: (arg0: number) => number;

            // 789 obf: bootstrap._jht
            method_1461: (arg0: number) => number;

            // 789 obf: bootstrap._jhv
            method_1462: (arg0: number) => number;

            // 789 obf: bootstrap._jhx
            method_1463: (arg0: number) => number;

            // 789 obf: bootstrap._jhz
            method_1464: (arg0: number) => number;

            // 789 obf: bootstrap._jie
            method_1465: (arg0: number) => number;

            // 789 obf: bootstrap._jif
            method_1466: (arg0: number) => number;

            // 789 obf: bootstrap._jia
            method_1467: (arg0: number) => number;

            // 789 obf: bootstrap._jib
            method_1468: (arg0: number) => number;

            // 789 obf: bootstrap._jic
            method_1469: (arg0: number) => number;

            // 789 obf: bootstrap._jfq
            method_389: (arg0: number) => number;

            // 789 obf: bootstrap._jfs
            method_390: (arg0: number) => number;

            // 789 obf: bootstrap._jft
            method_391: (arg0: number) => number;

            // 789 obf: bootstrap._bbt
            method_394: (arg0: number) => number;
        } = arg0![var29];
        if (var31 !== null && var31 !== undefined) {
            if (var4) {
                const var32 = var31.method_384();
                for (let var33 = 0; var33 < var32; var33++) {
                    if (var31.method_1449() && var31.method_406(var33) !== undefined) {
                        this.faceMapping![var28++] = (var31.method_406(var33) as number) + this.textureFaceCount;
                    } else {
                        this.faceMapping![var28++] = field_5232;
                    }
                }
            }
            const var34 = var31.method_1444();
            for (let var35 = 0; var35 < var34; var35++) {
                const var36 = (this.textureFaceType![this.textureFaceCount] = var31.method_1458(var35));
                if (var36 === 0) {
                    this.textureFaceVertex1![this.textureFaceCount] = method_4522.call(this, var31, var31.method_1459(var35), var30);
                    this.textureFaceVertex2![this.textureFaceCount] = method_4522.call(this, var31, var31.method_1460(var35), var30);
                    this.textureFaceVertex3![this.textureFaceCount] = method_4522.call(this, var31, var31.method_1461(var35), var30);
                }
                if (var36 >= 1 && var36 <= 3) {
                    this.textureFaceVertex1![this.textureFaceCount] = var31.method_1459(var35);
                    this.textureFaceVertex2![this.textureFaceCount] = var31.method_1460(var35);
                    this.textureFaceVertex3![this.textureFaceCount] = var31.method_1461(var35);
                    this.textureFaceScaleX![this.textureFaceCount] = var31.method_1462(var35);
                    this.textureFaceScaleY![this.textureFaceCount] = var31.method_1463(var35);
                    this.textureFaceScaleZ![this.textureFaceCount] = var31.method_1464(var35);
                    this.textureFaceRotation![this.textureFaceCount] = var31.method_1465(var35);
                    this.textureFaceDirection![this.textureFaceCount] = var31.method_1466(var35);
                    this.textureFaceSpeed![this.textureFaceCount] = var31.method_1467(var35);
                }
                if (var36 === 2) {
                    this.textureFaceTranslationU![this.textureFaceCount] = var31.method_1468(var35);
                    this.textureFaceTranslationV![this.textureFaceCount] = var31.method_1469(var35);
                }
                this.textureFaceCount++;
            }
        }
    }
};

// 789 obf: bootstrap.wh.C
const method_4522 = function initializeModel(
    this: Model,
    arg0: {
        method_389: (arg0: number) => number;
        method_390: (arg0: number) => number;
        method_391: (arg0: number) => number;
        method_394: (arg0: number) => number;
    },
    arg1: number,
    arg2: number
): number {
    const var1 = arg0.method_389(arg1);
    const var2 = arg0.method_390(arg1);
    const var3 = arg0.method_391(arg1);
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
    let var5 = arg0.method_394(arg1);
    if (var5 === undefined) {
        var5 = field_5228;
    }
    this.vertexLabels![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 789 obf: bootstrap.wh.i
method_4520 = function initializeModel(this: Model): void {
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
            if (this.faceMapping[var9] !== field_5232) {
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
        this.field_1496 = new Array<Float32Array>(this.textureFaceCount);
        this.field_1497 = new Array<Float32Array>(this.textureFaceCount);
        for (let var15 = 0; var15 < this.textureFaceCount; var15++) {
            const var16 = this.textureFaceType![var15];
            if (var16 > 0) {
                this.field_1496[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.textureFaceScaleX![var15];
                    if (var17 === 0) {
                        field_5241[0] = 1;
                        field_5241[2] = 1;
                    } else if (var17 > 0) {
                        field_5241[0] = 1;
                        field_5241[2] = var17 / 1024;
                    } else {
                        field_5241[2] = 1;
                        field_5241[0] = -var17 / 1024;
                    }

                    field_5241[1] = 64 / this.textureFaceScaleY![var15];
                } else if (var16 === 2) {
                    field_5241[0] = 64 / this.textureFaceScaleX![var15];
                    field_5241[1] = 64 / this.textureFaceScaleY![var15];
                    field_5241[2] = 64 / this.textureFaceScaleZ![var15];
                } else {
                    field_5241[0] = this.textureFaceScaleX![var15] / 1024;
                    field_5241[1] = this.textureFaceScaleY![var15] / 1024;
                    field_5241[2] = this.textureFaceScaleZ![var15] / 1024;
                }

                const var18 = (this.textureFaceRotation![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_5245[0] = var19;
                field_5245[1] = 0;
                field_5245[2] = var20;
                field_5245[3] = 0;
                field_5245[4] = 1;
                field_5245[5] = 0;
                field_5245[6] = -var20;
                field_5245[7] = 0;
                field_5245[8] = var19;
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
                    mat3_.set(field_5245, field_5246);
                } else {
                    if (var24 != 0) {
                        var21 = -this.textureFaceVertex3![var15] / var24;
                        var22 = this.textureFaceVertex1![var15] / var24;
                    }
                    field_5244[0] = var19 + var21 * var21 * var23;
                    field_5244[1] = var22 * var20;
                    field_5244[2] = var22 * var21 * var23;
                    field_5244[3] = -var22 * var20;
                    field_5244[4] = var19;
                    field_5244[5] = var21 * var20;
                    field_5244[6] = var21 * var22 * var23;
                    field_5244[7] = -var21 * var20;
                    field_5244[8] = var19 + var22 * var22 * var23;
                    field_5246[0] = field_5245[0] * field_5244[0] + field_5245[1] * field_5244[3] + field_5245[2] * field_5244[6];
                    field_5246[1] = field_5245[0] * field_5244[1] + field_5245[1] * field_5244[4] + field_5245[2] * field_5244[7];
                    field_5246[2] = field_5245[0] * field_5244[2] + field_5245[1] * field_5244[5] + field_5245[2] * field_5244[8];
                    field_5246[3] = field_5245[3] * field_5244[0] + field_5245[4] * field_5244[3] + field_5245[5] * field_5244[6];
                    field_5246[4] = field_5245[3] * field_5244[1] + field_5245[4] * field_5244[4] + field_5245[5] * field_5244[7];
                    field_5246[5] = field_5245[3] * field_5244[2] + field_5245[4] * field_5244[5] + field_5245[5] * field_5244[8];
                    field_5246[6] = field_5245[6] * field_5244[0] + field_5245[7] * field_5244[3] + field_5245[8] * field_5244[6];
                    field_5246[7] = field_5245[6] * field_5244[1] + field_5245[7] * field_5244[4] + field_5245[8] * field_5244[7];
                    field_5246[8] = field_5245[6] * field_5244[2] + field_5245[7] * field_5244[5] + field_5245[8] * field_5244[8];
                }
                field_5246[0] *= field_5241[0];
                field_5246[1] *= field_5241[0];
                field_5246[2] *= field_5241[0];
                field_5246[3] *= field_5241[1];
                field_5246[4] *= field_5241[1];
                field_5246[5] *= field_5241[1];
                field_5246[6] *= field_5241[2];
                field_5246[7] *= field_5241[2];
                field_5246[8] *= field_5241[2];
                mat3_.method_412(field_5246);
                this.field_1497[var15] = mat3_.method_413(field_5246);
            }
        }
    }
};

// 789 obf: bootstrap.wh.D
method_4521 = function initializeModel(this: Model): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.faceUVs = new Float32Array(this.faceCount * 6);
    this.field_1484 = new Uint8Array(this.faceCount);
    this.field_1485 = new Uint8Array(this.faceCount);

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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_5231) {
            let var14 = field_5232;
            if (this.faceMapping !== undefined) {
                var14 = this.faceMapping[var4];
            }
            if (var14 === field_5232) {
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
                    var2 = this.faceVertex2![var4];
                    var3 = this.faceVertex3![var4];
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
                    var2 = this.faceVertex2![var4];
                    var3 = this.faceVertex3![var4];
                    field_5234[0] = this.vertexX![var1];
                    field_5234[1] = -this.vertexY![var1];
                    field_5234[2] = this.vertexZ![var1];
                    field_5235[0] = this.vertexX![var2];
                    field_5235[1] = -this.vertexY![var2];
                    field_5235[2] = this.vertexZ![var2];
                    field_5236[0] = this.vertexX![var3];
                    field_5236[1] = -this.vertexY![var3];
                    field_5236[2] = this.vertexZ![var3];
                    const var44 = this.field_1496![var14];
                    const var45 = this.field_1497![var14];
                    const var46 = this.textureFaceDirection![var14];
                    const var47 = this.textureFaceSpeed![var14] / 256;
                    if (var15 === 1) {
                        const var48 = this.textureFaceScaleZ![var14] / 1024;
                        let var49: {
                            // 789 obf: bootstrap.u
                            u: number;
                            // 789 obf: bootstrap._jjv
                            field_569: number;
                        } = method_4524(field_5234, var44, var45, var48, var46, var47);
                        var5 = var49.u;
                        var6 = var49.field_569;
                        var49 = method_4524(field_5235, var44, var45, var48, var46, var47);
                        var7 = var49.u;
                        var8 = var49.field_569;
                        var49 = method_4524(field_5236, var44, var45, var48, var46, var47);
                        var9 = var49.u;
                        var10 = var49.field_569;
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
                            vec3.method_370 as ((arg0: typeof field_5235, arg1: typeof field_5234, arg2: typeof field_5237) => number[]) &
                                typeof vec3.method_370
                        )(field_5235, field_5234, field_5237);
                        (
                            vec3.method_370 as ((arg0: typeof field_5236, arg1: typeof field_5234, arg2: typeof field_5238) => number[]) &
                                typeof vec3.method_370
                        )(field_5236, field_5234, field_5238);
                        (
                            vec3.method_373 as ((arg0: typeof field_5238, arg1: typeof field_5237, arg2: typeof field_5239) => number[]) &
                                typeof vec3.method_373
                        )(field_5238, field_5237, field_5239);
                        mat4.method_414(var45, field_5239, field_5240);
                        field_5241[0] = 1 / (64 / this.textureFaceScaleX![var14]);
                        field_5241[1] = 1 / (64 / this.textureFaceScaleY![var14]);
                        field_5241[2] = 1 / (64 / this.textureFaceScaleZ![var14]);
                        (vec3.method_371 as ((arg0: typeof field_5240, arg1: typeof field_5241) => number[]) & typeof vec3.method_371)(
                            field_5240,
                            field_5241
                        );
                        var13 = method_4525(field_5240);
                        let var53: {
                            // 789 obf: bootstrap.u
                            u: number;
                            // 789 obf: bootstrap._jjv
                            field_569: number;
                        } = method_4526(field_5234, var44, var13, var45, var46, var47, var51, var52);
                        var5 = var53.u;
                        var6 = var53.field_569;
                        var53 = method_4526(field_5235, var44, var13, var45, var46, var47, var51, var52);
                        var7 = var53.u;
                        var8 = var53.field_569;
                        var53 = method_4526(field_5236, var44, var13, var45, var46, var47, var51, var52);
                        var9 = var53.u;
                        var10 = var53.field_569;
                        var11 = 10 + var13;
                    } else if (var15 === 3) {
                        let var54: {
                            // 789 obf: bootstrap.u
                            u: number;
                            // 789 obf: bootstrap._jjv
                            field_569: number;
                        } = method_4523(field_5234, var44, var45, var46, var47);
                        var5 = var54.u;
                        var6 = var54.field_569;
                        var54 = method_4523(field_5235, var44, var45, var46, var47);
                        var7 = var54.u;
                        var8 = var54.field_569;
                        var54 = method_4523(field_5236, var44, var45, var46, var47);
                        var9 = var54.u;
                        var10 = var54.field_569;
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
        this.field_1484[var4] = var11;
        this.field_1485[var4] = var12;
    }
};

// 789 obf: bootstrap.wh.n
const method_4523 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
    (vec3.method_370 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(arg0, arg1);
    mat4.method_414(arg2, arg0);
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
        field_569: var2
    };
};

// 789 obf: bootstrap.wh.q
const method_4524 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
    (vec3.method_370 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(arg0, arg1);
    mat4.method_414(arg2, arg0);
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
        field_569: var2
    };
};

// 789 obf: bootstrap.wh.z
const method_4525 = (arg0: Float32Array) => {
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

// 789 obf: bootstrap.wh.k
const method_4526 = (
    arg0: Float32Array,
    arg1: Float32Array,
    arg2: number,
    arg3: Float32Array,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number
) => {
    (vec3.method_370 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(arg0, arg1);
    mat4.method_414(arg3, arg0);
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
        field_569: var2
    };
};

// 789 obf: bootstrap.wh
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: (Model | null)[],
        arg2?: {
            // 789 obf: bootstrap._jcm
            modelVersion: number;
            // 789 obf: bootstrap._jco
            vertexCount: number;
            // 789 obf: bootstrap._jcq
            vertexNormalCount: number;
            // 789 obf: bootstrap._jcr
            vertexX: Int32Array;
            // 789 obf: bootstrap._jcs
            vertexY: Int32Array;
            // 789 obf: bootstrap._jcu
            vertexZ: Int32Array;
            // 789 obf: bootstrap._jcv
            vertexLabels: Int32Array | undefined;
            // 789 obf: bootstrap._jcx
            labelVertices: Int32Array[];
            // 789 obf: bootstrap._jcy
            vertexSource: Int16Array | undefined;
            // 789 obf: bootstrap._bnk
            faceCount: number;
            // 789 obf: bootstrap._jcz
            faceVertex1: Int16Array | undefined;
            // 789 obf: bootstrap._jdb
            faceVertex2: Int16Array | undefined;
            // 789 obf: bootstrap._jdc
            faceVertex3: Int16Array | undefined;
            // 789 obf: bootstrap._jde
            faceTypes: Int8Array | undefined;
            // 789 obf: bootstrap._jdg
            facePriority: Int8Array | undefined;
            // 789 obf: bootstrap._jdi
            modelPriority: number | undefined;
            // 789 obf: bootstrap._jdj
            faceMapping: Uint16Array | undefined;
            // 789 obf: bootstrap._jdl
            faceColour: Uint16Array | undefined;
            // 789 obf: bootstrap._jdm
            faceTrans: Int8Array | undefined;
            // 789 obf: bootstrap._isy
            faceAmbient: number;
            // 789 obf: bootstrap._jdo
            faceMaterials: Uint16Array | undefined;
            // 789 obf: bootstrap._jdq
            faceLabels: Int32Array | undefined;
            // 789 obf: bootstrap._jdr
            faceSourceModel: Int16Array | undefined;
            // 789 obf: bootstrap._jdt
            faceUVs: Float32Array | undefined;
            // 789 obf: bootstrap._jdv
            field_1484: Uint8Array | undefined;
            // 789 obf: bootstrap._jdx
            field_1485: Uint8Array | undefined;
            // 789 obf: bootstrap._jdy
            textureFaceCount: number;
            // 789 obf: bootstrap._jdz
            textureFaceType: Int8Array | undefined;
            // 789 obf: bootstrap._jeb
            textureFaceVertex1: Int16Array | undefined;
            // 789 obf: bootstrap._jec
            textureFaceVertex2: Int16Array | undefined;
            // 789 obf: bootstrap._jee
            textureFaceVertex3: Int16Array | undefined;
            // 789 obf: bootstrap._jeg
            textureFaceScaleX: Int32Array | undefined;
            // 789 obf: bootstrap._jeh
            textureFaceScaleY: Int32Array | undefined;
            // 789 obf: bootstrap._jej
            textureFaceScaleZ: Int32Array | undefined;
            // 789 obf: bootstrap._jek
            textureFaceSpeed: Int8Array | undefined;
            // 789 obf: bootstrap._jel
            textureFaceTranslationU: Int8Array | undefined;
            // 789 obf: bootstrap._jem
            textureFaceTranslationV: Int8Array | undefined;
            // 789 obf: bootstrap._jeo
            textureFaceRotation: Int8Array | undefined;
            // 789 obf: bootstrap._jep
            textureFaceDirection: Int8Array | undefined;
            // 789 obf: bootstrap._jeu
            particleEmitter: {
                field_1486: unknown;
                field_1487: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_1488: number;
            }[];
            // 789 obf: bootstrap._jew
            particleEffector: { field_1489: unknown; field_1490: number }[];
            // 789 obf: bootstrap._jex
            billboard: { field_1031: unknown; field_1491: number; field_1492: number | undefined; field_1033: unknown }[];
        },
        arg3?: Packet
    ): Model;
    readonly prototype: Model;
};
