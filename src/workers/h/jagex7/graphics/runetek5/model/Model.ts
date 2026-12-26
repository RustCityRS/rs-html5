import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 855 obf: h.fau
export type Model = ModelImpl;
// 855 obf: h.fau.v
let method_7268: (this: Model) => void;
// 855 obf: h.fau.K
let method_7269: (this: Model, arg0: Packet | undefined) => void;
// 855 obf: h.fau.k
let method_7270: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6932: () => number;
              field_9103: number;
              method_6877: () => number;
              method_6933: () => number;
              method_6785: () => number;
              method_6934: () => unknown;
              method_6799: () => unknown;
              method_6935: () => number;
              method_6936: () => unknown;
              method_6937: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6938: () => number | boolean;
              vertexCount: number;
              method_6870: (arg0: number) => number;
              method_6871: (arg0: number) => number;
              method_6874: (arg0: number) => number;
              method_6876: (arg0: number) => number;
              faceCount: number;
              field_9075: number[];
              field_9076: number[];
              field_9077: number[];
              field_9069: number[];
              field_9070: number[];
              field_9071: number[];
              field_9074: number[];
              field_8981: number[];
              v: number[];
              field_9072: number[];
              method_6939: (arg0: number) => number;
              method_6800: (arg0: number) => number;
              method_6940: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6793: (arg0: number) => unknown;
              field_9087: number[];
              field_9088: number[];
              field_9089: number[];
              method_6941: (arg0: number) => number;
              method_6878: (arg0: number) => number;
              method_6942: (arg0: number, arg1: number) => number;
              method_6943: (arg0: number) => number;
              method_6944: (arg0: number) => number;
              method_6945: (arg0: number) => number;
              field_9081: number[];
              method_6946: (arg0: number) => number;
              method_6947: (arg0: number) => unknown;
              method_6948: (arg0: number) => unknown;
              method_6949: (arg0: number) => unknown;
              method_6950: (arg0: number) => number;
              method_6951: (arg0: number) => number;
              method_6952: (arg0: number) => number;
              method_6953: (arg0: number) => number;
              method_6954: (arg0: number) => number;
              method_6955: (arg0: number) => number;
              method_6956: (arg0: number) => number;
              method_6957: (arg0: number) => number;
              method_6809: (arg0: unknown) => number;
              method_6810: (arg0: unknown) => number;
              method_6811: (arg0: unknown) => number;
              method_6792: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 855 obf: h.fau.j
let method_7271: (this: Model) => void;
// 855 obf: h.fau.E
let method_7272: (this: Model) => void;

// 855 obf: h.fau.m
let field_9734 = 0;
// 855 obf: h.fau.A
const field_9735 = -1;
// 855 obf: h.fau.G
const field_9736 = -1;
// 855 obf: h.fau.u
const field_9737 = 65535;
// 855 obf: h.fau.D
const field_9738 = 65535;
// 855 obf: h.fau.H
const field_9739 = 65535;
// 855 obf: h.fau.r
const field_9740 = 32766;
// 855 obf: h.fau.i
const field_9741 = 65535;
// 855 obf: h.fau.h
const field_9742 = new Float32Array(3);
// 855 obf: h.fau.e
const field_9743 = new Float32Array(3);
// 855 obf: h.fau.c
const field_9744 = new Float32Array(3);
// 855 obf: h.fau.y
const field_9745 = new Float32Array(3);
// 855 obf: h.fau.x
const field_9746 = new Float32Array(3);
// 855 obf: h.fau.q
const field_9747 = new Float32Array(3);
// 855 obf: h.fau.t
const field_9748 = new Float32Array(3);
// 855 obf: h.fau.a
const field_9749 = new Float32Array(3);
// 855 obf: h.fau.d
const field_9750 = new Float32Array(3);
// 855 obf: h.fau.g
const field_9751 = new Float32Array(3);
// 855 obf: h.fau.C
const field_9752 = mat3_.create();
// 855 obf: h.fau.z
const field_9753 = mat3_.create();
// 855 obf: h.fau.b
const field_9754 = mat3_.create();
// 855 obf: h.fau.p
const field_9755 = 1;
// 855 obf: h.fau.I
const field_9756 = 3;
// 855 obf: h.fau.F
const field_9757 = 26;
// 855 obf: h.fau
class ModelImpl {
    // 855 obf: h.fau._pex
    field_9112: number;
    // 855 obf: h.fau._pez
    private readonly field_9113: number;
    // 855 obf: h.fau._pfc
    field_9114: number | undefined;
    // 855 obf: h.fau._pfe
    field_9067: number;
    // 855 obf: h.fau._pff
    vertexCount: number;
    // 855 obf: h.fau._pfh
    field_9068: number;
    // 855 obf: h.fau._pfj
    field_9069: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfl
    field_9070: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfm
    field_9071: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfn
    field_9072: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfo
    field_9073: Int32Array<ArrayBuffer>[] | undefined;
    // 855 obf: h.fau._nkl
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfp
    field_9074: Uint16Array | undefined;
    // 855 obf: h.fau._cab
    faceCount: number;
    // 855 obf: h.fau._pfq
    field_9075: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfr
    field_9076: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfs
    field_9077: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfu
    field_9078: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfw
    field_9079: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pfy
    field_9080: number | undefined;
    // 855 obf: h.fau._pga
    field_9081: Uint16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgc
    field_9082: Uint16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pge
    field_9083: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._cwn
    field_9084: number;
    // 855 obf: h.fau._pgg
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgh
    field_9085: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgi
    field_9086: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgj
    field_9087: Uint8Array | undefined;
    // 855 obf: h.fau._pgl
    field_9088: Uint8Array | undefined;
    // 855 obf: h.fau._pgn
    field_9089: Uint8Array | undefined;
    // 855 obf: h.fau._pgp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgr
    field_9090: number;
    // 855 obf: h.fau._pgs
    field_9091: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgt
    field_9092: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgv
    field_9093: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgw
    field_9094: Int16Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgy
    field_9095: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pgz
    field_9096: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._pha
    field_9097: Int32Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._phc
    field_9098: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._phe
    field_9099: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._phg
    field_9100: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._phi
    field_9101: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._phj
    field_9102: Int8Array<ArrayBuffer> | undefined;
    // 855 obf: h.fau._phk
    field_9115: Float32Array[] | undefined;
    // 855 obf: h.fau._phl
    field_9116: Float32Array[] | undefined;
    // 855 obf: h.fau._phm
    field_9103: number;
    // 855 obf: h.fau._gmc
    field_8981: Float32Array | undefined;
    // 855 obf: h.fau._gmd
    v: Float32Array | undefined;
    // 855 obf: h.fau._llk
    particleEmitter:
        { field_9104: number; field_9106: number; field_9105: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 855 obf: h.fau._phn
    field_9107: { field_9108: number; field_9109: number }[] | undefined;
    // 855 obf: h.fau._llh
    billboard: { field_8956: number; field_9110: number; field_8958: number; field_9111: number | undefined }[] | undefined;

    // 855 obf: h.fau.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_6932: () => number;
            field_9103: number;
            method_6877: () => number;
            method_6933: () => number;
            method_6785: () => number;
            method_6934: () => unknown;
            method_6799: () => unknown;
            method_6935: () => number;
            method_6936: () => unknown;
            method_6937: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_6938: () => number | boolean;
            vertexCount: number;
            method_6870: (arg0: number) => number;
            method_6871: (arg0: number) => number;
            method_6874: (arg0: number) => number;
            method_6876: (arg0: number) => number;
            faceCount: number;
            field_9075: number[];
            field_9076: number[];
            field_9077: number[];
            field_9069: number[];
            field_9070: number[];
            field_9071: number[];
            field_9074: number[];
            field_8981: number[];
            v: number[];
            field_9072: number[];
            method_6939: (arg0: number) => number;
            method_6800: (arg0: number) => number;
            method_6940: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_6793: (arg0: number) => unknown;
            field_9087: number[];
            field_9088: number[];
            field_9089: number[];
            method_6941: (arg0: number) => number;
            method_6878: (arg0: number) => number;
            method_6942: (arg0: number, arg1: number) => number;
            method_6943: (arg0: number) => number;
            method_6944: (arg0: number) => number;
            method_6945: (arg0: number) => number;
            field_9081: number[];
            method_6946: (arg0: number) => number;
            method_6947: (arg0: number) => unknown;
            method_6948: (arg0: number) => unknown;
            method_6949: (arg0: number) => unknown;
            method_6950: (arg0: number) => number;
            method_6951: (arg0: number) => number;
            method_6952: (arg0: number) => number;
            method_6953: (arg0: number) => number;
            method_6954: (arg0: number) => number;
            method_6955: (arg0: number) => number;
            method_6956: (arg0: number) => number;
            method_6957: (arg0: number) => number;
            method_6809: (arg0: unknown) => number;
            method_6810: (arg0: unknown) => number;
            method_6811: (arg0: unknown) => number;
            method_6792: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 855 obf: h._pfe
            field_9067: number;
            // 855 obf: h._pff
            vertexCount: number;
            // 855 obf: h._pfh
            field_9068: number;
            // 855 obf: h._pfj
            field_9069: Int32Array<ArrayBuffer>;
            // 855 obf: h._pfl
            field_9070: Int32Array<ArrayBuffer>;
            // 855 obf: h._pfm
            field_9071: Int32Array<ArrayBuffer>;
            // 855 obf: h._pfn
            field_9072: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: h._pfo
            field_9073: Int32Array<ArrayBuffer>[];
            // 855 obf: h._nkl
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pfp
            field_9074: Uint16Array | undefined;
            // 855 obf: h._cab
            faceCount: number;
            // 855 obf: h._pfq
            field_9075: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pfr
            field_9076: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pfs
            field_9077: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pfu
            field_9078: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._pfw
            field_9079: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._pfy
            field_9080: number | undefined;
            // 855 obf: h._pga
            field_9081: Uint16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgc
            field_9082: Uint16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pge
            field_9083: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._cwn
            field_9084: number;
            // 855 obf: h._pgg
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgh
            field_9085: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgi
            field_9086: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgj
            field_9087: Uint8Array | undefined;
            // 855 obf: h._pgl
            field_9088: Uint8Array | undefined;
            // 855 obf: h._pgn
            field_9089: Uint8Array | undefined;
            // 855 obf: h._pgp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgr
            field_9090: number;
            // 855 obf: h._pgs
            field_9091: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgt
            field_9092: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgv
            field_9093: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgw
            field_9094: Int16Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgy
            field_9095: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: h._pgz
            field_9096: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: h._pha
            field_9097: Int32Array<ArrayBuffer> | undefined;
            // 855 obf: h._phc
            field_9098: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._phe
            field_9099: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._phg
            field_9100: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._phi
            field_9101: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._phj
            field_9102: Int8Array<ArrayBuffer> | undefined;
            // 855 obf: h._phm
            field_9103: number;
            // 855 obf: h._gmc
            field_8981: Float32Array | undefined;
            // 855 obf: h._gmd
            v: Float32Array | undefined;
            // 855 obf: h._llk
            particleEmitter: {
                field_9104: number;
                field_9105: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9106: number;
            }[];
            // 855 obf: h._phn
            field_9107: { field_9108: number; field_9109: number }[];
            // 855 obf: h._llh
            billboard: { field_8956: number; field_9110: number; field_9111: number | undefined; field_8958: number }[];
        },
        arg3?: {
            // 855 obf: h._lpi
            g1: () => number;

            // 855 obf: h._lpl
            g2: () => number;

            // 855 obf: h._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 855 obf: h._lpp
            g4: () => number;

            // 855 obf: h._lpm
            g2s: () => number;
        }
    ) {
        this.field_9112 = -1;
        this.field_9113 = HillChange.field_8949;
        this.field_9114 = undefined;
        this.field_9067 = 12;
        this.vertexCount = 0;
        this.field_9068 = 0;
        this.field_9069 = undefined;
        this.field_9070 = undefined;
        this.field_9071 = undefined;
        this.field_9072 = undefined;
        this.field_9073 = undefined;
        this.vertexSource = undefined;
        this.field_9074 = undefined;
        this.faceCount = 0;
        this.field_9075 = undefined;
        this.field_9076 = undefined;
        this.field_9077 = undefined;
        this.field_9078 = undefined;
        this.field_9079 = undefined;
        this.field_9080 = 0;
        this.field_9081 = undefined;
        this.field_9082 = undefined;
        this.field_9083 = undefined;
        this.field_9084 = 127;
        this.faceMaterials = undefined;
        this.field_9085 = undefined;
        this.field_9086 = undefined;
        this.field_9087 = undefined;
        this.field_9088 = undefined;
        this.field_9089 = undefined;
        this.faceUVs = undefined;
        this.field_9090 = 0;
        this.field_9091 = undefined;
        this.field_9092 = undefined;
        this.field_9093 = undefined;
        this.field_9094 = undefined;
        this.field_9095 = undefined;
        this.field_9096 = undefined;
        this.field_9097 = undefined;
        this.field_9098 = undefined;
        this.field_9099 = undefined;
        this.field_9100 = undefined;
        this.field_9101 = undefined;
        this.field_9102 = undefined;
        this.field_9115 = undefined;
        this.field_9116 = undefined;
        this.field_9103 = 0;
        this.field_8981 = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.field_9107 = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_7269.call(this, arg0);
            method_7271.call(this);
            method_7272.call(this);
        } else if (arg2 !== undefined) {
            this.field_9067 = arg2.field_9067;
            this.vertexCount = arg2.vertexCount;
            this.field_9068 = arg2.field_9068;
            this.field_9069 = arg2.field_9069;
            this.field_9070 = arg2.field_9070;
            this.field_9071 = arg2.field_9071;
            this.field_9072 = arg2.field_9072;
            this.field_9073 = arg2.field_9073;
            this.vertexSource = arg2.vertexSource;
            this.field_9074 = arg2.field_9074;
            this.faceCount = arg2.faceCount;
            this.field_9075 = arg2.field_9075;
            this.field_9076 = arg2.field_9076;
            this.field_9077 = arg2.field_9077;
            this.field_9078 = arg2.field_9078;
            this.field_9079 = arg2.field_9079;
            this.field_9080 = arg2.field_9080;
            this.field_9081 = arg2.field_9081;
            this.field_9082 = arg2.field_9082;
            this.field_9083 = arg2.field_9083;
            this.field_9084 = arg2.field_9084;
            this.faceMaterials = arg2.faceMaterials;
            this.field_9085 = arg2.field_9085;
            this.field_9086 = arg2.field_9086;
            this.field_9087 = arg2.field_9087;
            this.field_9088 = arg2.field_9088;
            this.field_9089 = arg2.field_9089;
            this.faceUVs = arg2.faceUVs;
            this.field_9090 = arg2.field_9090;
            this.field_9091 = arg2.field_9091;
            this.field_9092 = arg2.field_9092;
            this.field_9093 = arg2.field_9093;
            this.field_9094 = arg2.field_9094;
            this.field_9095 = arg2.field_9095;
            this.field_9096 = arg2.field_9096;
            this.field_9097 = arg2.field_9097;
            this.field_9098 = arg2.field_9098;
            this.field_9099 = arg2.field_9099;
            this.field_9100 = arg2.field_9100;
            this.field_9101 = arg2.field_9101;
            this.field_9102 = arg2.field_9102;
            this.field_9103 = arg2.field_9103;
            this.field_8981 = arg2.field_8981;
            this.v = arg2.v;
            this.particleEmitter = arg2.particleEmitter;
            this.field_9107 = arg2.field_9107;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_9113 = arg3.g1();
            this.field_9067 = arg3.g1();
            this.vertexCount = arg3.g2();
            this.field_9068 = arg3.g2();
            this.field_9069 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9069.buffer, 0, this.field_9069.buffer.byteLength);
            this.field_9070 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9070.buffer, 0, this.field_9070.buffer.byteLength);
            this.field_9071 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9071.buffer, 0, this.field_9071.buffer.byteLength);
            this.field_9072 = this.method_6965(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.field_9073 = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.field_9073[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.field_9073[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_6965(arg3, Int16Array);
            this.field_9074 = this.method_6965(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.field_9075 = this.method_6965(arg3, Int16Array);
            this.field_9076 = this.method_6965(arg3, Int16Array);
            this.field_9077 = this.method_6965(arg3, Int16Array);
            this.field_9078 = this.method_6965(arg3, Int8Array);
            this.field_9079 = this.method_6965(arg3, Int8Array);
            this.field_9080 = arg3.g2s();
            this.field_9081 = this.method_6965(arg3, Uint16Array);
            this.field_9082 = this.method_6965(arg3, Uint16Array);
            this.field_9083 = this.method_6965(arg3, Int8Array);
            this.field_9084 = arg3.g2();
            this.faceMaterials = this.method_6965(arg3, Uint16Array);
            this.field_9085 = this.method_6965(arg3, Int32Array);
            this.field_9086 = this.method_6965(arg3, Int16Array);
            this.field_9087 = this.method_6965(arg3, Uint8Array);
            this.field_9088 = this.method_6965(arg3, Uint8Array);
            this.field_9089 = this.method_6965(arg3, Uint8Array);
            this.faceUVs = this.method_6965(arg3, Float32Array);
            this.field_9090 = arg3.g2();
            this.field_9091 = this.method_6965(arg3, Int8Array);
            this.field_9092 = this.method_6965(arg3, Int16Array);
            this.field_9093 = this.method_6965(arg3, Int16Array);
            this.field_9094 = this.method_6965(arg3, Int16Array);
            this.field_9095 = this.method_6965(arg3, Int32Array);
            this.field_9096 = this.method_6965(arg3, Int32Array);
            this.field_9097 = this.method_6965(arg3, Int32Array);
            this.field_9098 = this.method_6965(arg3, Int8Array);
            this.field_9099 = this.method_6965(arg3, Int8Array);
            this.field_9100 = this.method_6965(arg3, Int8Array);
            this.field_9101 = this.method_6965(arg3, Int8Array);
            this.field_9102 = this.method_6965(arg3, Int8Array);
            this.field_9103 = arg3.g2();
            this.field_8981 = this.method_6965(arg3, Float32Array);
            this.v = this.method_6965(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_9104: number;
                    field_9106: number;
                    field_9105: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 855 obf: h._pho
                              field_9104: number;
                              // 855 obf: h._php
                              field_9105: number;
                              // 855 obf: h._cbl
                              vertexA: number;
                              // 855 obf: h._cbm
                              vertexB: number;
                              // 855 obf: h._cbn
                              vertexC: number;
                              // 855 obf: h._phq
                              field_9106: number;
                              // 855 obf: h._phs
                              field_9108: number;
                              // 855 obf: h._phu
                              field_9109: number;
                          }
                        | { field_9104: number; field_9106: number; field_9105: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_9108: number; field_9109: number } = (this.particleEmitter[var6] = {} as {
                        // 855 obf: h._pho
                        field_9104: number;
                        // 855 obf: h._php
                        field_9105: number;
                        // 855 obf: h._cbl
                        vertexA: number;
                        // 855 obf: h._cbm
                        vertexB: number;
                        // 855 obf: h._cbn
                        vertexC: number;
                        // 855 obf: h._phq
                        field_9106: number;
                        // 855 obf: h._phs
                        field_9108: number;
                        // 855 obf: h._phu
                        field_9109: number;
                    }) as {
                        field_9104: number;
                        field_9106: number;
                        field_9105: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_9104 = arg3.g2();
                    var7.field_9105 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_9106 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.field_9107 = new Array<{ field_9108: number; field_9109: number }>(var8);
                for (let var9 = 0; var9 < this.field_9107.length; var9++) {
                    const var10:
                        | {
                              // 855 obf: h._pho
                              field_9104: number;
                              // 855 obf: h._php
                              field_9105: number;
                              // 855 obf: h._cbl
                              vertexA: number;
                              // 855 obf: h._cbm
                              vertexB: number;
                              // 855 obf: h._cbn
                              vertexC: number;
                              // 855 obf: h._phq
                              field_9106: number;
                              // 855 obf: h._phs
                              field_9108: number;
                              // 855 obf: h._phu
                              field_9109: number;
                          }
                        | { field_9104: number; field_9106: number; field_9105: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_9108: number; field_9109: number } = (this.field_9107[var9] = {} as {
                        // 855 obf: h._pho
                        field_9104: number;
                        // 855 obf: h._php
                        field_9105: number;
                        // 855 obf: h._cbl
                        vertexA: number;
                        // 855 obf: h._cbm
                        vertexB: number;
                        // 855 obf: h._cbn
                        vertexC: number;
                        // 855 obf: h._phq
                        field_9106: number;
                        // 855 obf: h._phs
                        field_9108: number;
                        // 855 obf: h._phu
                        field_9109: number;
                    }) as {
                        field_9108: number;
                        field_9109: number;
                    };
                    var10.field_9108 = arg3.g2();
                    var10.field_9109 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_8956: number; field_9110: number; field_8958: number; field_9111: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_8956: number;
                        field_9110: number;
                        field_8958: number;
                        field_9111: number | undefined;
                    });
                    var13.field_8956 = arg3.g2();
                    var13.field_9110 = arg3.g2();
                    var13.field_9111 = arg3.g2();
                    var13.field_8958 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_7270.call(this, arg1);
            method_7271.call(this);
            method_7272.call(this);
        } else {
            throw new Error('2761 ');
        }

        method_7268.call(this);
    }

    // 855 obf: h.fau._gmm
    method_6958(): number {
        return HillChange.field_8949;
    }

    // 855 obf: h.fau._phy
    method_6959(): number {
        return this.field_9067;
    }

    // 855 obf: h.fau._pia
    method_6960(): number {
        return this.field_9112;
    }

    // 855 obf: h.fau._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 855 obf: h.fau._gll
    method_6809(arg0: number): number {
        return this.field_9069![arg0];
    }

    // 855 obf: h.fau._gln
    method_6810(arg0: number): number {
        return this.field_9070![arg0];
    }

    // 855 obf: h.fau._glp
    method_6811(arg0: number): number {
        return this.field_9071![arg0];
    }

    // 855 obf: h.fau._pib
    method_6961(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.field_9069![arg0];
        arg1[1] = this.field_9070![arg0];
        arg1[2] = this.field_9071![arg0];
        return arg1;
    }

    // 855 obf: h.fau._pic
    method_6962(): boolean {
        return this.field_9072 !== undefined;
    }

    // 855 obf: h.fau._bhz
    method_6792(arg0: number): number | undefined {
        if (this.field_9072 === undefined) {
            return undefined;
        } else if (this.field_9072[arg0] === field_9735) {
            return undefined;
        } else {
            return this.field_9072[arg0];
        }
    }

    // 855 obf: h.fau._glu
    method_6882(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.field_9072 === undefined) {
            return undefined;
        } else {
            arg1[0] = this.field_9072[this.field_9075![arg0]] === field_9735 ? undefined : this.field_9072[this.field_9075![arg0]];
            arg1[1] = this.field_9072[this.field_9076![arg0]] === field_9735 ? undefined : this.field_9072[this.field_9076![arg0]];
            arg1[2] = this.field_9072[this.field_9077![arg0]] === field_9735 ? undefined : this.field_9072[this.field_9077![arg0]];
            return arg1;
        }
    }

    // 855 obf: h.fau._pie
    method_6963(arg0: number): Int32Array {
        return this.field_9073![arg0];
    }

    // 855 obf: h.fau._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 855 obf: h.fau._glx
    method_6807(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.field_9075![arg0];
        } else if (arg1 === 1) {
            var1 = this.field_9076![arg0];
        } else if (arg1 === 2) {
            var1 = this.field_9077![arg0];
        }

        if (var1 === field_9741) {
            var1 = undefined;
        }
        return var1;
    }

    // 855 obf: h.fau._glz
    method_6805(arg0: number): Float32Array {
        const var1 = this.field_9075![arg0];
        const var2 = this.field_9077![arg0];
        const var3 = this.field_9076![arg0];
        const var4 = this.field_9069![var1];
        const var5 = this.field_9070![var1];
        const var6 = this.field_9071![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.field_9069![var2];
        var7[1] = var5 - this.field_9070![var2];
        var7[2] = var6 - this.field_9071![var2];
        field_9751[0] = var4 - this.field_9069![var3];
        field_9751[1] = var5 - this.field_9070![var3];
        field_9751[2] = var6 - this.field_9071![var3];
        const var8 = var7;
        vec3.cross(var8, field_9751);
        vec3.normalize(var8);
        return var8;
    }

    // 855 obf: h.fau._pig
    method_6934(): boolean {
        return this.field_9078 !== undefined;
    }

    // 855 obf: h.fau._pih
    method_6939(arg0: number): number {
        return this.field_9078![arg0];
    }

    // 855 obf: h.fau._gmq
    method_6802(arg0: number): boolean {
        if (this.field_9078 === undefined) {
            return false;
        } else if (this.field_9078[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: h.fau._gmp
    method_6804(arg0: number): boolean {
        if (this.field_9078 === undefined) {
            return false;
        } else if (this.field_9078[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: h.fau._gmu
    method_6799(): boolean {
        return this.field_9079 !== undefined;
    }

    // 855 obf: h.fau._pii
    method_6800(arg0: number): number | undefined {
        if (this.field_9079 === undefined) {
            return this.field_9080;
        } else {
            return this.field_9079[arg0];
        }
    }

    // 855 obf: h.fau._pik
    method_6935(): number | undefined {
        return this.field_9080;
    }

    // 855 obf: h.fau._pim
    method_6937(): boolean {
        return this.field_9081 !== undefined;
    }

    // 855 obf: h.fau._gms
    method_6801(arg0: number): number | undefined {
        if (this.field_9081 !== undefined) {
            if (this.field_9081[arg0] === field_9740 || this.field_9081[arg0] === field_9739) {
                return undefined;
            } else {
                return this.field_9081[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 855 obf: h.fau._pio
    method_6941(arg0: number): number {
        return this.field_9082![arg0];
    }

    // 855 obf: h.fau._piq
    method_6936(): boolean {
        return this.field_9083 !== undefined;
    }

    // 855 obf: h.fau._pir
    method_6940(arg0: number): number {
        return this.field_9083![arg0];
    }

    // 855 obf: h.fau._gmo
    method_6803(
        arg0: number,
        arg1?: {
            // 855 obf: h._dwl
            getSaturation: () => number;

            // 855 obf: h._dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.field_9082![arg0];
        let var2 = ColourUtils.method_6697(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.field_9084, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.field_9083 !== undefined) {
            var3 |= 255 - this.field_9083[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 855 obf: h.fau._gls
    method_6883(arg0: number): boolean {
        if (this.field_9083 === undefined) {
            return false;
        } else {
            return this.field_9083[arg0] !== 0;
        }
    }

    // 855 obf: h.fau._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 855 obf: h.fau._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 855 obf: h.fau._pis
    method_6938(): boolean {
        return this.field_9085 !== undefined;
    }

    // 855 obf: h.fau._bib
    method_6793(arg0: number): number | undefined {
        if (this.field_9085 !== undefined) {
            if (this.field_9085[arg0] === field_9736) {
                return undefined;
            } else {
                return this.field_9085[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 855 obf: h.fau._gmb
    method_6806(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 855 obf: h.fau._pit
    method_6932(): number {
        return this.field_9090;
    }

    // 855 obf: h.fau._piv
    method_6946(arg0: number): number {
        return this.field_9091![arg0];
    }

    // 855 obf: h.fau._pix
    method_6947(arg0: number): number {
        return this.field_9092![arg0];
    }

    // 855 obf: h.fau._piy
    method_6948(arg0: number): number {
        return this.field_9093![arg0];
    }

    // 855 obf: h.fau._piz
    method_6949(arg0: number): number {
        return this.field_9094![arg0];
    }

    // 855 obf: h.fau._pja
    method_6950(arg0: number): number {
        return this.field_9095![arg0];
    }

    // 855 obf: h.fau._pjc
    method_6951(arg0: number): number {
        return this.field_9096![arg0];
    }

    // 855 obf: h.fau._pje
    method_6952(arg0: number): number {
        return this.field_9097![arg0];
    }

    // 855 obf: h.fau._pjg
    method_6955(arg0: number): number {
        return this.field_9098![arg0];
    }

    // 855 obf: h.fau._pji
    method_6956(arg0: number): number {
        return this.field_9099![arg0];
    }

    // 855 obf: h.fau._pjj
    method_6957(arg0: number): number {
        return this.field_9100![arg0];
    }

    // 855 obf: h.fau._pjk
    method_6953(arg0: number): number {
        return this.field_9101![arg0];
    }

    // 855 obf: h.fau._pjm
    method_6954(arg0: number): number {
        return this.field_9102![arg0];
    }

    // 855 obf: h.fau._dmh
    method_6877(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 855 obf: h.fau._pjo
    method_6878(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9104;
    }

    // 855 obf: h.fau._pjq
    method_6943(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9106;
    }

    // 855 obf: h.fau._pjr
    method_6879(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9105;
    }

    // 855 obf: h.fau._pjs
    method_6942(arg0: number, arg1: number): number | undefined {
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

    // 855 obf: h.fau._pjt
    method_6880(arg0: number, arg1: number): Float32Array | undefined {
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

            return new Float32Array([this.field_9069![var1!], this.field_9070![var1!], this.field_9071![var1!]]);
        }
    }

    // 855 obf: h.fau._pju
    method_6881(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.field_9072 === undefined) {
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

            if (this.field_9072[var1!] === field_9735) {
                return undefined;
            }
            return this.field_9072[var1!];
        }
    }

    // 855 obf: h.fau._pjv
    method_6933(): number {
        if (this.field_9107 === undefined) {
            return 0;
        } else {
            return this.field_9107.length;
        }
    }

    // 855 obf: h.fau._pjx
    method_6944(arg0: number): number | undefined {
        return this.field_9107?.[arg0].field_9108;
    }

    // 855 obf: h.fau._pjz
    method_6945(arg0: number): number | undefined {
        return this.field_9107?.[arg0].field_9109;
    }

    // 855 obf: h.fau._gmv
    method_6785(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 855 obf: h.fau._pkb
    method_6870(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8956;
    }

    // 855 obf: h.fau._pkd
    method_6871(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9110;
    }

    // 855 obf: h.fau._pkf
    method_6875(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_9110;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.field_9075![var1];
            } else if (arg1 === 1) {
                var2 = this.field_9076![var1];
            } else if (arg1 === 2) {
                var2 = this.field_9077![var1];
            }

            return new Float32Array([this.field_9069![var2!], this.field_9070![var2!], this.field_9071![var2!]]);
        }
    }

    // 855 obf: h.fau._pkg
    method_6876(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8958;
    }

    // 855 obf: h.fau._pki
    method_6872(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_9072 === undefined) {
            return undefined;
        }
        const var1 = this.field_9072[this.field_9075![this.billboard[arg0].field_9110]];
        if (var1 === field_9735) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 855 obf: h.fau._pkk
    method_6873(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_9085 === undefined) {
            return undefined;
        } else {
            const var1 = this.field_9085[this.billboard[arg0].field_9110];
            if (var1 === field_9736) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 855 obf: h.fau._pkl
    method_6874(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9111;
    }

    // 855 obf: h.fau._rv
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_9067: number;
        vertexCount: number;
        field_9068: number;
        field_9069: Int32Array | undefined;
        field_9070: Int32Array | undefined;
        field_9071: Int32Array | undefined;
        field_9072: Int32Array | undefined;
        field_9073: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_9074: Uint16Array | undefined;
        faceCount: number;
        field_9075: Int16Array | undefined;
        field_9076: Int16Array | undefined;
        field_9077: Int16Array | undefined;
        field_9078: Int8Array | undefined;
        field_9079: Int8Array | undefined;
        field_9080: number | undefined;
        field_9081: Uint16Array | undefined;
        field_9082: Uint16Array | undefined;
        field_9083: Int8Array | undefined;
        field_9084: number;
        faceMaterials: Uint16Array | undefined;
        field_9085: Int32Array | undefined;
        field_9086: Int16Array | undefined;
        field_9087: Uint8Array | undefined;
        field_9088: Uint8Array | undefined;
        field_9089: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_9090: number;
        field_9091: Int8Array | undefined;
        field_9092: Int16Array | undefined;
        field_9093: Int16Array | undefined;
        field_9094: Int16Array | undefined;
        field_9095: Int32Array | undefined;
        field_9096: Int32Array | undefined;
        field_9097: Int32Array | undefined;
        field_9098: Int8Array | undefined;
        field_9099: Int8Array | undefined;
        field_9100: Int8Array | undefined;
        field_9101: Int8Array | undefined;
        field_9102: Int8Array | undefined;
        field_9103: number;
        field_8981: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_9104: number; field_9106: number; field_9105: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_9107: { field_9108: number; field_9109: number }[] | undefined;
        billboard: { field_8956: number; field_9110: number; field_8958: number; field_9111: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_9067: number;
        vertexCount: number;
        field_9068: number;
        field_9069: Int32Array | undefined;
        field_9070: Int32Array | undefined;
        field_9071: Int32Array | undefined;
        field_9072: Int32Array | undefined;
        field_9073: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_9074: Uint16Array | undefined;
        faceCount: number;
        field_9075: Int16Array | undefined;
        field_9076: Int16Array | undefined;
        field_9077: Int16Array | undefined;
        field_9078: Int8Array | undefined;
        field_9079: Int8Array | undefined;
        field_9080: number | undefined;
        field_9081: Uint16Array | undefined;
        field_9082: Uint16Array | undefined;
        field_9083: Int8Array | undefined;
        field_9084: number;
        faceMaterials: Uint16Array | undefined;
        field_9085: Int32Array | undefined;
        field_9086: Int16Array | undefined;
        field_9087: Uint8Array | undefined;
        field_9088: Uint8Array | undefined;
        field_9089: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_9090: number;
        field_9091: Int8Array | undefined;
        field_9092: Int16Array | undefined;
        field_9093: Int16Array | undefined;
        field_9094: Int16Array | undefined;
        field_9095: Int32Array | undefined;
        field_9096: Int32Array | undefined;
        field_9097: Int32Array | undefined;
        field_9098: Int8Array | undefined;
        field_9099: Int8Array | undefined;
        field_9100: Int8Array | undefined;
        field_9101: Int8Array | undefined;
        field_9102: Int8Array | undefined;
        field_9103: number;
        field_8981: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_9104: number; field_9106: number; field_9105: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_9107: { field_9108: number; field_9109: number }[] | undefined;
        billboard: { field_8956: number; field_9110: number; field_8958: number; field_9111: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            field_9067: var1.field_9067,
            vertexCount: var1.vertexCount,
            field_9068: var1.field_9068,
            field_9069: var1.field_9069,
            field_9070: var1.field_9070,
            field_9071: var1.field_9071,
            field_9072: var1.field_9072,
            field_9073: var1.field_9073,
            vertexSource: var1.vertexSource,
            field_9074: var1.field_9074,
            faceCount: var1.faceCount,
            field_9075: var1.field_9075,
            field_9076: var1.field_9076,
            field_9077: var1.field_9077,
            field_9078: var1.field_9078,
            field_9079: var1.field_9079,
            field_9080: var1.field_9080,
            field_9081: var1.field_9081,
            field_9082: var1.field_9082,
            field_9083: var1.field_9083,
            field_9084: var1.field_9084,
            faceMaterials: var1.faceMaterials,
            field_9085: var1.field_9085,
            field_9086: var1.field_9086,
            field_9087: var1.field_9087,
            field_9088: var1.field_9088,
            field_9089: var1.field_9089,
            faceUVs: var1.faceUVs,
            field_9090: var1.field_9090,
            field_9091: var1.field_9091,
            field_9092: var1.field_9092,
            field_9093: var1.field_9093,
            field_9094: var1.field_9094,
            field_9095: var1.field_9095,
            field_9096: var1.field_9096,
            field_9097: var1.field_9097,
            field_9098: var1.field_9098,
            field_9099: var1.field_9099,
            field_9100: var1.field_9100,
            field_9101: var1.field_9101,
            field_9102: var1.field_9102,
            field_9103: var1.field_9103,
            field_8981: var1.field_8981,
            v: var1.v,
            particleEmitter: var1.particleEmitter,
            field_9107: var1.field_9107,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.field_9069!.buffer);
            arg1.push(var1.field_9070!.buffer);
            arg1.push(var1.field_9071!.buffer);
            if (var1.field_9072 !== undefined) {
                arg1.push(var1.field_9072.buffer);
            }
            if (var1.field_9073 !== undefined) {
                for (let var3 = 0; var3 < var1.field_9073.length; var3++) {
                    if (var1.field_9073[var3] !== undefined) {
                        arg1.push(var1.field_9073[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
            }
            if (var1.field_9075 !== undefined) {
                arg1.push(var1.field_9075.buffer);
            }
            if (var1.field_9076 !== undefined) {
                arg1.push(var1.field_9076.buffer);
            }
            if (var1.field_9077 !== undefined) {
                arg1.push(var1.field_9077.buffer);
            }
            if (var1.field_9078 !== undefined) {
                arg1.push(var1.field_9078.buffer);
            }
            if (var1.field_9079 !== undefined) {
                arg1.push(var1.field_9079.buffer);
            }
            if (var1.field_9081 !== undefined) {
                arg1.push(var1.field_9081.buffer);
            }
            if (var1.field_9082 !== undefined) {
                arg1.push(var1.field_9082.buffer);
            }
            if (var1.field_9083 !== undefined) {
                arg1.push(var1.field_9083.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.field_9085 !== undefined) {
                arg1.push(var1.field_9085.buffer);
            }
            if (var1.field_9086 !== undefined) {
                arg1.push(var1.field_9086.buffer);
            }
            if (var1.field_9091 !== undefined) {
                arg1.push(var1.field_9091.buffer);
            }
            if (var1.field_9092 !== undefined) {
                arg1.push(var1.field_9092.buffer);
            }
            if (var1.field_9093 !== undefined) {
                arg1.push(var1.field_9093.buffer);
            }
            if (var1.field_9094 !== undefined) {
                arg1.push(var1.field_9094.buffer);
            }
            if (var1.field_9095 !== undefined) {
                arg1.push(var1.field_9095.buffer);
            }
            if (var1.field_9096 !== undefined) {
                arg1.push(var1.field_9096.buffer);
            }
            if (var1.field_9097 !== undefined) {
                arg1.push(var1.field_9097.buffer);
            }
            if (var1.field_9098 !== undefined) {
                arg1.push(var1.field_9098.buffer);
            }
            if (var1.field_9099 !== undefined) {
                arg1.push(var1.field_9099.buffer);
            }
            if (var1.field_9100 !== undefined) {
                arg1.push(var1.field_9100.buffer);
            }
            if (var1.field_9101 !== undefined) {
                arg1.push(var1.field_9101.buffer);
            }
            if (var1.field_9102 !== undefined) {
                arg1.push(var1.field_9102.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 855 obf: h.fau._dsf
    serializeToPacket(arg0: {
        // 855 obf: h._lhh
        p1: (arg0: number) => void;

        // 855 obf: h._lhi
        p2: (arg0: number | undefined) => void;

        // 855 obf: h._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 855 obf: h._loi
        getPos: () => number;

        // 855 obf: h._loj
        setPos: (arg0: number) => void;

        // 855 obf: h._loz
        p4: (arg0: number) => void;

        // 855 obf: h.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_9113);
        arg0.p1(this.field_9067);
        arg0.p2(this.vertexCount);
        arg0.p2(this.field_9068);
        arg0.pArrayBuffer(this.field_9069!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_9070!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_9071!.buffer, 0, this.vertexCount * 4);
        this.method_6964(arg0, this.field_9072);
        if (this.field_9073 !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.field_9073.length; var3++) {
                if (this.field_9073[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.field_9073[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.field_9073[var3].buffer, 0, this.field_9073[var3].buffer.byteLength);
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
        this.method_6964(arg0, this.vertexSource);
        this.method_6964(arg0, this.field_9074);
        arg0.p2(this.faceCount);
        this.method_6964(arg0, this.field_9075);
        this.method_6964(arg0, this.field_9076);
        this.method_6964(arg0, this.field_9077);
        this.method_6964(arg0, this.field_9078);
        this.method_6964(arg0, this.field_9079);
        arg0.p2(this.field_9080);
        this.method_6964(arg0, this.field_9081);
        this.method_6964(arg0, this.field_9082);
        this.method_6964(arg0, this.field_9083);
        arg0.p2(this.field_9084);
        this.method_6964(arg0, this.faceMaterials);
        this.method_6964(arg0, this.field_9085);
        this.method_6964(arg0, this.field_9086);
        this.method_6964(arg0, this.field_9087);
        this.method_6964(arg0, this.field_9088);
        this.method_6964(arg0, this.field_9089);
        this.method_6964(arg0, this.faceUVs);
        arg0.p2(this.field_9090);
        this.method_6964(arg0, this.field_9091);
        this.method_6964(arg0, this.field_9092);
        this.method_6964(arg0, this.field_9093);
        this.method_6964(arg0, this.field_9094);
        this.method_6964(arg0, this.field_9095);
        this.method_6964(arg0, this.field_9096);
        this.method_6964(arg0, this.field_9097);
        this.method_6964(arg0, this.field_9098);
        this.method_6964(arg0, this.field_9099);
        this.method_6964(arg0, this.field_9100);
        this.method_6964(arg0, this.field_9101);
        this.method_6964(arg0, this.field_9102);
        arg0.p2(this.field_9103);
        this.method_6964(arg0, this.field_8981);
        this.method_6964(arg0, this.v);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 855 obf: h._pho
                    field_9104: number;
                    // 855 obf: h._php
                    field_9105: number;
                    // 855 obf: h._cbl
                    vertexA: number;
                    // 855 obf: h._cbm
                    vertexB: number;
                    // 855 obf: h._cbn
                    vertexC: number;
                    // 855 obf: h._phq
                    field_9106: number;
                    // 855 obf: h._phs
                    field_9108: number;
                    // 855 obf: h._phu
                    field_9109: number;
                };
                arg0.p2(var6.field_9104);
                arg0.p2(var6.field_9105);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_9106);
            }
        } else {
            arg0.p2(0);
        }
        if (this.field_9107 !== undefined) {
            arg0.p2(this.field_9107.length);
            for (let var7 = 0; var7 < this.field_9107.length; var7++) {
                const var8 = this.field_9107[var7] as {
                    // 855 obf: h._pho
                    field_9104: number;
                    // 855 obf: h._php
                    field_9105: number;
                    // 855 obf: h._cbl
                    vertexA: number;
                    // 855 obf: h._cbm
                    vertexB: number;
                    // 855 obf: h._cbn
                    vertexC: number;
                    // 855 obf: h._phq
                    field_9106: number;
                    // 855 obf: h._phs
                    field_9108: number;
                    // 855 obf: h._phu
                    field_9109: number;
                };
                arg0.p2(var8.field_9108);
                arg0.p2(var8.field_9109);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_8956);
                arg0.p2(var10.field_9110);
                arg0.p2(var10.field_9111);
                arg0.p2(var10.field_8958);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 855 obf: h.fau._pkx
    method_6964(
        arg0: {
            // 855 obf: h._lhh
            p1: (arg0: number) => void;

            // 855 obf: h._loz
            p4: (arg0: number) => void;

            // 855 obf: h._lpe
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

    // 855 obf: h.fau._pkz
    method_6965<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 855 obf: h._lpi
            g1: () => number;

            // 855 obf: h._lpp
            g4: () => number;

            // 855 obf: h._lpw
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

    // 855 obf: h.fau._pla
    clone(): Model {
        let var1:
            { field_9104: number; field_9105: number; vertexA: number; vertexB: number; vertexC: number; field_9106: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_9104: number;
                field_9105: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9106: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 855 obf: h._pho
                    field_9104: number;
                    // 855 obf: h._php
                    field_9105: number;
                    // 855 obf: h._cbl
                    vertexA: number;
                    // 855 obf: h._cbm
                    vertexB: number;
                    // 855 obf: h._cbn
                    vertexC: number;
                    // 855 obf: h._phq
                    field_9106: number;
                    // 855 obf: h._phs
                    field_9108: number;
                    // 855 obf: h._phu
                    field_9109: number;
                };
                var1[var2] = {
                    field_9104: var3.field_9104,
                    field_9105: var3.field_9105,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_9106: var3.field_9106
                };
            }
        }
        let var4: { field_9108: number; field_9109: number }[] | undefined;
        if (this.field_9107 !== undefined) {
            var4 = new Array<{ field_9108: number; field_9109: number }>(this.field_9107.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.field_9107[var5] as {
                    // 855 obf: h._pho
                    field_9104: number;
                    // 855 obf: h._php
                    field_9105: number;
                    // 855 obf: h._cbl
                    vertexA: number;
                    // 855 obf: h._cbm
                    vertexB: number;
                    // 855 obf: h._cbn
                    vertexC: number;
                    // 855 obf: h._phq
                    field_9106: number;
                    // 855 obf: h._phs
                    field_9108: number;
                    // 855 obf: h._phu
                    field_9109: number;
                };
                var4[var5] = {
                    field_9108: var6.field_9108,
                    field_9109: var6.field_9109
                };
            }
        }
        let var7: { field_8956: number; field_9110: number; field_9111: number | undefined; field_8958: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_8956: number; field_9110: number; field_9111: number | undefined; field_8958: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_8956: var9.field_8956,
                    field_9110: var9.field_9110,
                    field_9111: var9.field_9111,
                    field_8958: var9.field_8958
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.field_9073 !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.field_9073.length; var11++) {
                if (this.field_9073[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.field_9073[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                field_9067: this.field_9067,
                vertexCount: this.vertexCount,
                field_9068: this.field_9068,
                field_9069: new Int32Array(this.field_9069!.buffer.slice(0)),
                field_9070: new Int32Array(this.field_9070!.buffer.slice(0)),
                field_9071: new Int32Array(this.field_9071!.buffer.slice(0)),
                field_9072: this.field_9072 === undefined ? undefined : new Int32Array(this.field_9072.buffer.slice(0)),
                field_9073: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                field_9074: this.field_9074 === undefined ? undefined : new Uint16Array(this.field_9074.buffer.slice(0)),
                faceCount: this.faceCount,
                field_9075: this.field_9075 === undefined ? undefined : new Int16Array(this.field_9075.buffer.slice(0)),
                field_9076: this.field_9076 === undefined ? undefined : new Int16Array(this.field_9076.buffer.slice(0)),
                field_9077: this.field_9077 === undefined ? undefined : new Int16Array(this.field_9077.buffer.slice(0)),
                field_9078: this.field_9078 === undefined ? undefined : new Int8Array(this.field_9078.buffer.slice(0)),
                field_9079: this.field_9079 === undefined ? undefined : new Int8Array(this.field_9079.buffer.slice(0)),
                field_9080: this.field_9080,
                field_9081: this.field_9081 === undefined ? undefined : new Uint16Array(this.field_9081.buffer.slice(0)),
                field_9082: this.field_9082 === undefined ? undefined : new Uint16Array(this.field_9082.buffer.slice(0)),
                field_9083: this.field_9083 === undefined ? undefined : new Int8Array(this.field_9083.buffer.slice(0)),
                field_9084: this.field_9084,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                field_9085: this.field_9085 === undefined ? undefined : new Int32Array(this.field_9085.buffer.slice(0)),
                field_9086: this.field_9086 === undefined ? undefined : new Int16Array(this.field_9086.buffer.slice(0)),
                field_9087: this.field_9087 === undefined ? undefined : new Uint8Array(this.field_9087.buffer.slice(0)),
                field_9088: this.field_9088 === undefined ? undefined : new Uint8Array(this.field_9088.buffer.slice(0)),
                field_9089: this.field_9089 === undefined ? undefined : new Uint8Array(this.field_9089.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_9090: this.field_9090,
                field_9091: this.field_9091 === undefined ? undefined : new Int8Array(this.field_9091.buffer.slice(0)),
                field_9092: this.field_9092 === undefined ? undefined : new Int16Array(this.field_9092.buffer.slice(0)),
                field_9093: this.field_9093 === undefined ? undefined : new Int16Array(this.field_9093.buffer.slice(0)),
                field_9094: this.field_9094 === undefined ? undefined : new Int16Array(this.field_9094.buffer.slice(0)),
                field_9095: this.field_9095 === undefined ? undefined : new Int32Array(this.field_9095.buffer.slice(0)),
                field_9096: this.field_9096 === undefined ? undefined : new Int32Array(this.field_9096.buffer.slice(0)),
                field_9097: this.field_9097 === undefined ? undefined : new Int32Array(this.field_9097.buffer.slice(0)),
                field_9098: this.field_9098 === undefined ? undefined : new Int8Array(this.field_9098.buffer.slice(0)),
                field_9099: this.field_9099 === undefined ? undefined : new Int8Array(this.field_9099.buffer.slice(0)),
                field_9100: this.field_9100 === undefined ? undefined : new Int8Array(this.field_9100.buffer.slice(0)),
                field_9101: this.field_9101 === undefined ? undefined : new Int8Array(this.field_9101.buffer.slice(0)),
                field_9102: this.field_9102 === undefined ? undefined : new Int8Array(this.field_9102.buffer.slice(0)),
                field_9103: this.field_9103,
                field_8981: this.field_8981 === undefined ? undefined : new Float32Array(this.field_8981.buffer.slice(0)),
                v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
                particleEmitter: var1,
                field_9107: var4,
                billboard: var7
            }
        );
    }

    // 855 obf: h.fau._gmk
    method_6884(arg0: {
        // 855 obf: h._bhw
        method_6790: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_9738) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_6790(this.billboard[var6].field_8956);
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

    // 855 obf: h.fau.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9069![var1] += arg0[0];
            this.field_9070![var1] += arg0[1];
            this.field_9071![var1] += arg0[2];
        }
        method_7268.call(this);
    }

    // 855 obf: h.fau.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.field_9069![var3] * var2 - this.field_9070![var3] * var1) >> Trig.field_8707;
                this.field_9070![var3] = (this.field_9070![var3] * var2 + this.field_9069![var3] * var1) >> Trig.field_8707;
                this.field_9069![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.field_9070![var7] * var6 + this.field_9071![var7] * var5) >> Trig.field_8707;
                this.field_9071![var7] = (this.field_9071![var7] * var6 - this.field_9070![var7] * var5) >> Trig.field_8707;
                this.field_9070![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.field_9071![var11] * var9 + this.field_9069![var11] * var10) >> Trig.field_8707;
                this.field_9071![var11] = (this.field_9071![var11] * var10 - this.field_9069![var11] * var9) >> Trig.field_8707;
                this.field_9069![var11] = var12;
            }
        }
    }

    // 855 obf: h.fau._plb
    method_6966(arg0: number): undefined;
    method_6966(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9069![var1] <<= arg0;
            this.field_9070![var1] <<= arg0;
            this.field_9071![var1] <<= arg0;
        }
        if (this.field_9090 > 0) {
            if (this.field_9095 !== undefined) {
                for (let var2 = 0; var2 < this.field_9095.length; var2++) {
                    this.field_9095[var2] <<= arg0;
                    this.field_9096![var2] <<= arg0;
                    if (this.field_9091![var2] !== 1) {
                        this.field_9097![var2] <<= arg0;
                    }
                }
            }
        }
        method_7268.call(this);
    }

    // 855 obf: h.fau.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9069![var1] *= arg0;
            this.field_9070![var1] *= arg1;
            this.field_9071![var1] *= arg2;
        }
        if (this.field_9090 > 0) {
            if (this.field_9095 !== undefined) {
                for (let var2 = 0; var2 < this.field_9095.length; var2++) {
                    this.field_9095[var2] *= arg0;
                    this.field_9096![var2] *= arg1;
                    if (this.field_9091![var2] !== 1) {
                        this.field_9097![var2] *= arg2;
                    }
                }
            }
        }
        method_7268.call(this);
    }

    // 855 obf: h.fau._plc
    method_6967(): void;
    method_6967(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9071![var1] = -this.field_9071![var1];
        }
        const var2 = this.field_9076;
        this.field_9076 = this.field_9077;
        this.field_9077 = var2;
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
        method_7268.call(this);
    }

    // 855 obf: h.fau._ple
    method_6968(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_6968(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_9082![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.field_9082![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7268.call(this);
        }
    }

    // 855 obf: h.fau._plg
    method_6969(arg0: number, arg1: number): void;
    method_6969(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_9082![var2];
            if (var3 === arg0) {
                this.field_9082![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_7268.call(this);
        }
    }

    // 855 obf: h.fau._pli
    method_6970(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_6970(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_9738;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7268.call(this);
        }
    }

    // 855 obf: h.fau._plk
    method_6971(arg0: number): void;
    method_6971(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.field_9082![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.field_9082![var1] = (var2 & -128) | var3;
        }
        this.field_9084 = arg0;
        method_7268.call(this);
    }

    // 855 obf: h.fau._pln
    method_6972(): undefined {
        if (this.field_9072 === undefined || this.field_9073 !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.field_9068;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.field_9072[var4];
            if (var5 !== field_9735) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.field_9073 = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.field_9073[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.field_9072[var7];
            if (var8 !== field_9735) {
                this.field_9073[var8][var1[var8]++] = var7;
            }
        }
    }

    // 855 obf: h.fau._glq
    method_6808(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.fau.v
method_7268 = function initializeModel(this: Model): void {
    this.field_9112 = field_9734++;
};

// 855 obf: h.fau.K
method_7269 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_8949) {
        throw new Error('2762 ' + var11);
    }
    this.field_9114 = var4.g1();
    this.field_9067 = var4.g1();
    var4.setPos(arg0!.getSize() - field_9757);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.field_9090 = var4.g2();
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
    if (this.field_9090 > 0) {
        this.field_9091 = new Int8Array(this.field_9090);
        var4.setPos(field_9756);
        for (let var35 = 0; var35 < this.field_9090; var35++) {
            const var36 = (this.field_9091[var35] = var4.g1s());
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
    let var37 = field_9756 + this.field_9090;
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
    if (this.field_9067 === 14) {
        var54 = 7;
    } else if (this.field_9067 >= 15) {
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
        var64.pos = arg0!.getSize() - field_9757 - 1;
        var64.pos -= var64.g1() - 1;
        this.field_9103 = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.field_9103 * 2;
    }
    this.field_9069 = new Int32Array(this.vertexCount);
    this.field_9070 = new Int32Array(this.vertexCount);
    this.field_9071 = new Int32Array(this.vertexCount);
    this.field_9075 = new Int16Array(this.faceCount);
    this.field_9076 = new Int16Array(this.faceCount);
    this.field_9077 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.field_9072 = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.field_9078 = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.field_9079 = new Int8Array(this.faceCount);
    } else {
        this.field_9080 = var20;
    }
    if (var21) {
        this.field_9083 = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.field_9085 = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.field_9090 > 0 || this.field_9103 > 0) {
            this.field_9081 = new Uint16Array(this.faceCount);
        }
    }
    this.field_9082 = new Uint16Array(this.faceCount);
    if (this.field_9090 > 0) {
        this.field_9092 = new Int16Array(this.field_9090);
        this.field_9093 = new Int16Array(this.field_9090);
        this.field_9094 = new Int16Array(this.field_9090);
        if (var33 > 0) {
            this.field_9095 = new Int32Array(this.field_9090);
            this.field_9096 = new Int32Array(this.field_9090);
            this.field_9097 = new Int32Array(this.field_9090);
            this.field_9101 = new Int8Array(this.field_9090);
            this.field_9102 = new Int8Array(this.field_9090);
            this.field_9098 = new Int8Array(this.field_9090);
        }
        if (var34 > 0) {
            this.field_9099 = new Int8Array(this.field_9090);
            this.field_9100 = new Int8Array(this.field_9090);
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
        var67 = this.field_9069[var70] = var67 + var72;
        var68 = this.field_9070[var70] = var68 + var73;
        var69 = this.field_9071[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.field_9072![var70] = var8.gSmart1or2null();
            } else {
                this.field_9072![var70] = var8.g1();
                if (this.field_9072![var70] === 255) {
                    this.field_9072![var70] = field_9735;
                }
            }
        }
    }
    if (this.field_9103 > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.field_9074 = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.field_9074[var2] = var3;
            var3 += var4.g1();
        }
        this.field_9087 = new Uint8Array(this.faceCount);
        this.field_9088 = new Uint8Array(this.faceCount);
        this.field_9089 = new Uint8Array(this.faceCount);
        this.field_8981 = new Float32Array(this.field_9103);
        this.v = new Float32Array(this.field_9103);
        for (var2 = 0; var2 < this.field_9103; ++var2) {
            this.field_8981[var2] = var5.g2s() / 4096;
            this.v[var2] = var6.g2s() / 4096;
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
        this.field_9082[var75] = var4.g2();
        if (var13) {
            this.field_9078![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.field_9079![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.field_9083![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.field_9085![var75] = var8.gSmart1or2null();
            } else {
                this.field_9085![var75] = var8.g1();
                if (this.field_9085![var75] === 255) {
                    this.field_9085![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.field_9081 !== undefined) {
            if (this.faceMaterials![var75] !== field_9738) {
                if (this.field_9067 >= 16) {
                    this.field_9081[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.field_9081[var75] = var10.g1() - 1;
                }
            } else {
                this.field_9081[var75] = field_9739;
            }
        }
    }
    this.field_9068 = -1;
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
            this.field_9075[var83] = var79;
            this.field_9076[var83] = var80;
            this.field_9077[var83] = var81;
            if (var79 > this.field_9068) {
                this.field_9068 = var79;
            }
            if (var80 > this.field_9068) {
                this.field_9068 = var80;
            }
            if (var81 > this.field_9068) {
                this.field_9068 = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9075[var83] = var79;
            this.field_9076[var83] = var80;
            this.field_9077[var83] = var81;
            if (var81 > this.field_9068) {
                this.field_9068 = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9075[var83] = var79;
            this.field_9076[var83] = var80;
            this.field_9077[var83] = var81;
            if (var81 > this.field_9068) {
                this.field_9068 = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9075[var83] = var79;
            this.field_9076[var83] = var80;
            this.field_9077[var83] = var81;
            if (var81 > this.field_9068) {
                this.field_9068 = var81;
            }
        }

        if (this.field_9103 > 0) {
            if ((var84 & 8) !== 0) {
                this.field_9087![var83] = var6.g1();
                this.field_9088![var83] = var6.g1();
                this.field_9089![var83] = var6.g1();
            }
        }
    }
    this.field_9068++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.field_9090; var87++) {
        const var88 = this.field_9091![var87];
        if (var88 === 0) {
            this.field_9092![var87] = var4.g2s();
            this.field_9093![var87] = var4.g2s();
            this.field_9094![var87] = var4.g2s();
        } else {
            this.field_9092![var87] = var5.g2s();
            this.field_9093![var87] = var5.g2s();
            this.field_9094![var87] = var5.g2s();
            if (this.field_9067 < 15) {
                this.field_9095![var87] = var6.g2();
                if (this.field_9067 < 14) {
                    this.field_9096![var87] = var6.g2();
                } else {
                    this.field_9096![var87] = var6.g3();
                }
                this.field_9097![var87] = var6.g2();
            } else {
                this.field_9095![var87] = var6.g3();
                this.field_9096![var87] = var6.g3();
                this.field_9097![var87] = var6.g3();
            }
            this.field_9101![var87] = var7.g1();
            this.field_9102![var87] = var8.g1s();
            this.field_9098![var87] = var9.g1s();
            if (var88 === 2) {
                this.field_9099![var87] = var9.g1s();
                this.field_9100![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_9104: number;
                field_9106: number;
                field_9105: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.field_9079![var92];
                }
                this.particleEmitter[var90] = {
                    field_9104: var91,
                    field_9105: var92,
                    vertexA: this.field_9075[var92],
                    vertexB: this.field_9076[var92],
                    vertexC: this.field_9077[var92],
                    field_9106: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.field_9107 = new Array<{ field_9108: number; field_9109: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.field_9107[var95] = {
                    field_9108: var96,
                    field_9109: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_8956: number; field_9110: number; field_8958: number; field_9111: number | undefined }>(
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
                    field_8956: var100,
                    field_9110: var101,
                    field_9111: var1,
                    field_8958: var102
                };
            }
        }
    }
};

// 855 obf: h.fau.k
method_7270 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6932: () => number;
              field_9103: number;
              method_6877: () => number;
              method_6933: () => number;
              method_6785: () => number;
              method_6934: () => unknown;
              method_6799: () => unknown;
              method_6935: () => number;
              method_6936: () => unknown;
              method_6937: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6938: () => number | boolean;
              vertexCount: number;
              method_6870: (arg0: number) => number;
              method_6871: (arg0: number) => number;
              method_6874: (arg0: number) => number;
              method_6876: (arg0: number) => number;
              faceCount: number;
              field_9075: number[];
              field_9076: number[];
              field_9077: number[];
              field_9069: number[];
              field_9070: number[];
              field_9071: number[];
              field_9074: number[];
              field_8981: number[];
              v: number[];
              field_9072: number[];
              method_6939: (arg0: number) => number;
              method_6800: (arg0: number) => number;
              method_6940: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6793: (arg0: number) => unknown;
              field_9087: number[];
              field_9088: number[];
              field_9089: number[];
              method_6941: (arg0: number) => number;
              method_6878: (arg0: number) => number;
              method_6942: (arg0: number, arg1: number) => number;
              method_6943: (arg0: number) => number;
              method_6944: (arg0: number) => number;
              method_6945: (arg0: number) => number;
              field_9081: number[];
              method_6946: (arg0: number) => number;
              method_6947: (arg0: number) => unknown;
              method_6948: (arg0: number) => unknown;
              method_6949: (arg0: number) => unknown;
              method_6950: (arg0: number) => number;
              method_6951: (arg0: number) => number;
              method_6952: (arg0: number) => number;
              method_6953: (arg0: number) => number;
              method_6954: (arg0: number) => number;
              method_6955: (arg0: number) => number;
              method_6956: (arg0: number) => number;
              method_6957: (arg0: number) => number;
              method_6809: (arg0: unknown) => number;
              method_6810: (arg0: unknown) => number;
              method_6811: (arg0: unknown) => number;
              method_6792: (arg0: unknown) => number;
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
    this.field_9080 = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 855 obf: h._glj
            getVertexCount: () => number;

            // 855 obf: h._glw
            getFaceCount: () => number;

            // 855 obf: h._pit
            method_6932: () => number;
            // 855 obf: h._phm
            field_9103: number;

            // 855 obf: h._dmh
            method_6877: () => number;

            // 855 obf: h._pjv
            method_6933: () => number;

            // 855 obf: h._gmv
            method_6785: () => number;

            // 855 obf: h._pig
            method_6934: () => unknown;

            // 855 obf: h._gmu
            method_6799: () => unknown;

            // 855 obf: h._pik
            method_6935: () => number;

            // 855 obf: h._piq
            method_6936: () => unknown;

            // 855 obf: h._pim
            method_6937: () => unknown;

            // 855 obf: h._gmf
            hasFaceMaterials: () => number | boolean;

            // 855 obf: h._pis
            method_6938: () => number | boolean;
            // 855 obf: h._pff
            vertexCount: number;

            // 855 obf: h._pkb
            method_6870: (arg0: number) => number;

            // 855 obf: h._pkd
            method_6871: (arg0: number) => number;

            // 855 obf: h._pkl
            method_6874: (arg0: number) => number;

            // 855 obf: h._pkg
            method_6876: (arg0: number) => number;
            // 855 obf: h._cab
            faceCount: number;
            // 855 obf: h._pfq
            field_9075: number[];
            // 855 obf: h._pfr
            field_9076: number[];
            // 855 obf: h._pfs
            field_9077: number[];
            // 855 obf: h._pfj
            field_9069: number[];
            // 855 obf: h._pfl
            field_9070: number[];
            // 855 obf: h._pfm
            field_9071: number[];
            // 855 obf: h._pfp
            field_9074: number[];
            // 855 obf: h._gmc
            field_8981: number[];
            // 855 obf: h._gmd
            v: number[];
            // 855 obf: h._pfn
            field_9072: number[];

            // 855 obf: h._pih
            method_6939: (arg0: number) => number;

            // 855 obf: h._pii
            method_6800: (arg0: number) => number;

            // 855 obf: h._pir
            method_6940: (arg0: number) => number;

            // 855 obf: h._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 855 obf: h._bib
            method_6793: (arg0: number) => unknown;
            // 855 obf: h._pgj
            field_9087: number[];
            // 855 obf: h._pgl
            field_9088: number[];
            // 855 obf: h._pgn
            field_9089: number[];

            // 855 obf: h._pio
            method_6941: (arg0: number) => number;

            // 855 obf: h._pjo
            method_6878: (arg0: number) => number;

            // 855 obf: h._pjs
            method_6942: (arg0: number, arg1: number) => number;

            // 855 obf: h._pjq
            method_6943: (arg0: number) => number;

            // 855 obf: h._pjx
            method_6944: (arg0: number) => number;

            // 855 obf: h._pjz
            method_6945: (arg0: number) => number;
            // 855 obf: h._pga
            field_9081: number[];

            // 855 obf: h._piv
            method_6946: (arg0: number) => number;

            // 855 obf: h._pix
            method_6947: (arg0: number) => unknown;

            // 855 obf: h._piy
            method_6948: (arg0: number) => unknown;

            // 855 obf: h._piz
            method_6949: (arg0: number) => unknown;

            // 855 obf: h._pja
            method_6950: (arg0: number) => number;

            // 855 obf: h._pjc
            method_6951: (arg0: number) => number;

            // 855 obf: h._pje
            method_6952: (arg0: number) => number;

            // 855 obf: h._pjk
            method_6953: (arg0: number) => number;

            // 855 obf: h._pjm
            method_6954: (arg0: number) => number;

            // 855 obf: h._pjg
            method_6955: (arg0: number) => number;

            // 855 obf: h._pji
            method_6956: (arg0: number) => number;

            // 855 obf: h._pjj
            method_6957: (arg0: number) => number;

            // 855 obf: h._gll
            method_6809: (arg0: unknown) => number;

            // 855 obf: h._gln
            method_6810: (arg0: unknown) => number;

            // 855 obf: h._glp
            method_6811: (arg0: unknown) => number;

            // 855 obf: h._bhz
            method_6792: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.field_9090 += var12.method_6932();
            this.field_9103 += var12.field_9103;
            var8 += var12.method_6877();
            var9 += var12.method_6933();
            var10 += var12.method_6785();
            var2 = +var2 | +(var12.method_6934() as number);
            if (var12.method_6799()) {
                var3 = true;
            } else {
                if (this.field_9080 === undefined) {
                    this.field_9080 = var12.method_6935();
                }
                if (this.field_9080 !== var12.method_6935()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_6936() as number);
            var5 = +var5 | +(var12.method_6937() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_6938();
        }
    }
    this.field_9069 = new Int32Array(this.vertexCount);
    this.field_9070 = new Int32Array(this.vertexCount);
    this.field_9071 = new Int32Array(this.vertexCount);
    this.field_9072 = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.field_9075 = new Int16Array(this.faceCount);
    this.field_9076 = new Int16Array(this.faceCount);
    this.field_9077 = new Int16Array(this.faceCount);
    if (var2) {
        this.field_9078 = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.field_9079 = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.field_9083 = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.field_9081 = new Uint16Array(this.faceCount);
    }
    this.field_9082 = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
        this.field_9085 = new Int32Array(this.faceCount);
    }
    this.field_9086 = new Int16Array(this.faceCount);
    if (this.field_9090 > 0) {
        this.field_9091 = new Int8Array(this.field_9090);
        this.field_9092 = new Int16Array(this.field_9090);
        this.field_9093 = new Int16Array(this.field_9090);
        this.field_9094 = new Int16Array(this.field_9090);
        this.field_9095 = new Int32Array(this.field_9090);
        this.field_9096 = new Int32Array(this.field_9090);
        this.field_9097 = new Int32Array(this.field_9090);
        this.field_9101 = new Int8Array(this.field_9090);
        this.field_9102 = new Int8Array(this.field_9090);
        this.field_9098 = new Int8Array(this.field_9090);
        this.field_9099 = new Int8Array(this.field_9090);
        this.field_9100 = new Int8Array(this.field_9090);
    }
    if (var10 > 0) {
        this.billboard = new Array<{ field_8956: number; field_9110: number; field_8958: number; field_9111: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_9104: number;
            field_9106: number;
            field_9105: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.field_9107 = new Array<{ field_9108: number; field_9109: number }>(var9);
    }
    if (this.field_9103 > 0) {
        this.field_8981 = new Float32Array(this.field_9103);
        this.v = new Float32Array(this.field_9103);
        this.field_9074 = new Uint16Array(this.vertexCount);
        this.field_9087 = new Uint8Array(this.faceCount);
        this.field_9088 = new Uint8Array(this.faceCount);
        this.field_9089 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.field_9103);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.field_9090 = 0;
    this.field_9103 = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 855 obf: h._glj
            getVertexCount: () => number;

            // 855 obf: h._glw
            getFaceCount: () => number;

            // 855 obf: h._pit
            method_6932: () => number;
            // 855 obf: h._phm
            field_9103: number;

            // 855 obf: h._dmh
            method_6877: () => number;

            // 855 obf: h._pjv
            method_6933: () => number;

            // 855 obf: h._gmv
            method_6785: () => number;

            // 855 obf: h._pig
            method_6934: () => unknown;

            // 855 obf: h._gmu
            method_6799: () => unknown;

            // 855 obf: h._pik
            method_6935: () => number;

            // 855 obf: h._piq
            method_6936: () => unknown;

            // 855 obf: h._pim
            method_6937: () => unknown;

            // 855 obf: h._gmf
            hasFaceMaterials: () => number | boolean;

            // 855 obf: h._pis
            method_6938: () => number | boolean;
            // 855 obf: h._pff
            vertexCount: number;

            // 855 obf: h._pkb
            method_6870: (arg0: number) => number;

            // 855 obf: h._pkd
            method_6871: (arg0: number) => number;

            // 855 obf: h._pkl
            method_6874: (arg0: number) => number;

            // 855 obf: h._pkg
            method_6876: (arg0: number) => number;
            // 855 obf: h._cab
            faceCount: number;
            // 855 obf: h._pfq
            field_9075: number[];
            // 855 obf: h._pfr
            field_9076: number[];
            // 855 obf: h._pfs
            field_9077: number[];
            // 855 obf: h._pfj
            field_9069: number[];
            // 855 obf: h._pfl
            field_9070: number[];
            // 855 obf: h._pfm
            field_9071: number[];
            // 855 obf: h._pfp
            field_9074: number[];
            // 855 obf: h._gmc
            field_8981: number[];
            // 855 obf: h._gmd
            v: number[];
            // 855 obf: h._pfn
            field_9072: number[];

            // 855 obf: h._pih
            method_6939: (arg0: number) => number;

            // 855 obf: h._pii
            method_6800: (arg0: number) => number;

            // 855 obf: h._pir
            method_6940: (arg0: number) => number;

            // 855 obf: h._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 855 obf: h._bib
            method_6793: (arg0: number) => unknown;
            // 855 obf: h._pgj
            field_9087: number[];
            // 855 obf: h._pgl
            field_9088: number[];
            // 855 obf: h._pgn
            field_9089: number[];

            // 855 obf: h._pio
            method_6941: (arg0: number) => number;

            // 855 obf: h._pjo
            method_6878: (arg0: number) => number;

            // 855 obf: h._pjs
            method_6942: (arg0: number, arg1: number) => number;

            // 855 obf: h._pjq
            method_6943: (arg0: number) => number;

            // 855 obf: h._pjx
            method_6944: (arg0: number) => number;

            // 855 obf: h._pjz
            method_6945: (arg0: number) => number;
            // 855 obf: h._pga
            field_9081: number[];

            // 855 obf: h._piv
            method_6946: (arg0: number) => number;

            // 855 obf: h._pix
            method_6947: (arg0: number) => unknown;

            // 855 obf: h._piy
            method_6948: (arg0: number) => unknown;

            // 855 obf: h._piz
            method_6949: (arg0: number) => unknown;

            // 855 obf: h._pja
            method_6950: (arg0: number) => number;

            // 855 obf: h._pjc
            method_6951: (arg0: number) => number;

            // 855 obf: h._pje
            method_6952: (arg0: number) => number;

            // 855 obf: h._pjk
            method_6953: (arg0: number) => number;

            // 855 obf: h._pjm
            method_6954: (arg0: number) => number;

            // 855 obf: h._pjg
            method_6955: (arg0: number) => number;

            // 855 obf: h._pji
            method_6956: (arg0: number) => number;

            // 855 obf: h._pjj
            method_6957: (arg0: number) => number;

            // 855 obf: h._gll
            method_6809: (arg0: unknown) => number;

            // 855 obf: h._gln
            method_6810: (arg0: unknown) => number;

            // 855 obf: h._glp
            method_6811: (arg0: unknown) => number;

            // 855 obf: h._bhz
            method_6792: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_6785();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_8956: var20.method_6870(var23),
                    field_9110: var20.method_6871(var23) + this.faceCount,
                    field_9111: var20.method_6874(var23),
                    field_8958: var20.method_6876(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.field_9075[var24];
                var17[1] = var20.field_9076[var24];
                var17[2] = var20.field_9077[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.field_9069[var26];
                    const var28 = var20.field_9070[var26];
                    const var29 = var20.field_9071[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.field_9069[var1] && var28 == this.field_9070[var1] && var29 == this.field_9071[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.field_9103 > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.field_9074[var26 + 1] : var20.field_9103) - var20.field_9074[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.field_8981![this.field_9103] = var20.field_8981[var20.field_9074[var26] + var31];
                            this.v![this.field_9103] = var20.v[var20.field_9074[var26] + var31];
                            var14[this.field_9103] = (var1 << 16) | (var13[var1] + var31);
                            this.field_9103++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.field_9069[this.vertexCount] = var27;
                        this.field_9070[this.vertexCount] = var28;
                        this.field_9071[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.field_9072[this.vertexCount] = var20.field_9072 != null ? var20.field_9072[var26] : field_9735;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_6934()) {
                        this.field_9078![this.faceCount] = var20.method_6939(var33);
                    }
                }
                if (var3) {
                    if (var20.method_6799()) {
                        this.field_9079![this.faceCount] = var20.method_6800(var33);
                    } else {
                        this.field_9079![this.faceCount] = var20.method_6935();
                    }
                }
                if (var4) {
                    if (var20.method_6936()) {
                        this.field_9083![this.faceCount] = var20.method_6940(var33);
                    } else {
                        this.field_9083![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_9738;
                    }
                }
                if (var7) {
                    if (var20.method_6938() && var20.method_6793(var33) !== undefined) {
                        this.field_9085![this.faceCount] = var20.method_6793(var33) as number;
                    } else {
                        this.field_9085![this.faceCount] = field_9736;
                    }
                }
                if (var20.field_9103 > 0) {
                    this.field_9087![this.faceCount] = var20.field_9087[var33] + var16[var20.field_9075[var33]];
                    this.field_9088![this.faceCount] = var20.field_9088[var33] + var16[var20.field_9076[var33]];
                    this.field_9089![this.faceCount] = var20.field_9089[var33] + var16[var20.field_9077[var33]];
                }
                this.field_9075[this.faceCount] = var15[var20.field_9075[var33]];
                this.field_9076[this.faceCount] = var15[var20.field_9076[var33]];
                this.field_9077[this.faceCount] = var15[var20.field_9077[var33]];
                this.field_9086[this.faceCount] = var19;
                this.field_9082[this.faceCount] = var20.method_6941(var33);
                this.faceCount++;
            }
            const var34 = var20.method_6877();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_9104: number; field_9106: number; field_9105: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_9104: number; vertexA: number; vertexB: number; vertexC: number; field_9106: number }) = {
                    field_9104: var20.method_6878(var35),
                    vertexA: var15[var20.method_6942(var35, 0)],
                    vertexB: var15[var20.method_6942(var35, 1)],
                    vertexC: var15[var20.method_6942(var35, 2)],
                    field_9106: var20.method_6943(var35)
                };
                var8++;
            }
            const var36 = var20.method_6933();
            for (let var37 = 0; var37 < var36; var37++) {
                this.field_9107![var9] = {
                    field_9108: var20.method_6944(var37),
                    field_9109: var15[var20.method_6945(var37)]
                };
                var9++;
            }
        }
    }
    if (this.field_9103 > 0) {
        (
            SortUtils._internal_hca as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils._internal_hca
        )(var14, this.field_8981, this.v, 0, this.field_9103 - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.field_9074![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.field_9068 = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 855 obf: h._glj
            getVertexCount: () => number;

            // 855 obf: h._glw
            getFaceCount: () => number;

            // 855 obf: h._pit
            method_6932: () => number;
            // 855 obf: h._phm
            field_9103: number;

            // 855 obf: h._dmh
            method_6877: () => number;

            // 855 obf: h._pjv
            method_6933: () => number;

            // 855 obf: h._gmv
            method_6785: () => number;

            // 855 obf: h._pig
            method_6934: () => unknown;

            // 855 obf: h._gmu
            method_6799: () => unknown;

            // 855 obf: h._pik
            method_6935: () => number;

            // 855 obf: h._piq
            method_6936: () => unknown;

            // 855 obf: h._pim
            method_6937: () => unknown;

            // 855 obf: h._gmf
            hasFaceMaterials: () => number | boolean;

            // 855 obf: h._pis
            method_6938: () => number | boolean;
            // 855 obf: h._pff
            vertexCount: number;

            // 855 obf: h._pkb
            method_6870: (arg0: number) => number;

            // 855 obf: h._pkd
            method_6871: (arg0: number) => number;

            // 855 obf: h._pkl
            method_6874: (arg0: number) => number;

            // 855 obf: h._pkg
            method_6876: (arg0: number) => number;
            // 855 obf: h._cab
            faceCount: number;
            // 855 obf: h._pfq
            field_9075: number[];
            // 855 obf: h._pfr
            field_9076: number[];
            // 855 obf: h._pfs
            field_9077: number[];
            // 855 obf: h._pfj
            field_9069: number[];
            // 855 obf: h._pfl
            field_9070: number[];
            // 855 obf: h._pfm
            field_9071: number[];
            // 855 obf: h._pfp
            field_9074: number[];
            // 855 obf: h._gmc
            field_8981: number[];
            // 855 obf: h._gmd
            v: number[];
            // 855 obf: h._pfn
            field_9072: number[];

            // 855 obf: h._pih
            method_6939: (arg0: number) => number;

            // 855 obf: h._pii
            method_6800: (arg0: number) => number;

            // 855 obf: h._pir
            method_6940: (arg0: number) => number;

            // 855 obf: h._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 855 obf: h._bib
            method_6793: (arg0: number) => unknown;
            // 855 obf: h._pgj
            field_9087: number[];
            // 855 obf: h._pgl
            field_9088: number[];
            // 855 obf: h._pgn
            field_9089: number[];

            // 855 obf: h._pio
            method_6941: (arg0: number) => number;

            // 855 obf: h._pjo
            method_6878: (arg0: number) => number;

            // 855 obf: h._pjs
            method_6942: (arg0: number, arg1: number) => number;

            // 855 obf: h._pjq
            method_6943: (arg0: number) => number;

            // 855 obf: h._pjx
            method_6944: (arg0: number) => number;

            // 855 obf: h._pjz
            method_6945: (arg0: number) => number;
            // 855 obf: h._pga
            field_9081: number[];

            // 855 obf: h._piv
            method_6946: (arg0: number) => number;

            // 855 obf: h._pix
            method_6947: (arg0: number) => unknown;

            // 855 obf: h._piy
            method_6948: (arg0: number) => unknown;

            // 855 obf: h._piz
            method_6949: (arg0: number) => unknown;

            // 855 obf: h._pja
            method_6950: (arg0: number) => number;

            // 855 obf: h._pjc
            method_6951: (arg0: number) => number;

            // 855 obf: h._pje
            method_6952: (arg0: number) => number;

            // 855 obf: h._pjk
            method_6953: (arg0: number) => number;

            // 855 obf: h._pjm
            method_6954: (arg0: number) => number;

            // 855 obf: h._pjg
            method_6955: (arg0: number) => number;

            // 855 obf: h._pji
            method_6956: (arg0: number) => number;

            // 855 obf: h._pjj
            method_6957: (arg0: number) => number;

            // 855 obf: h._gll
            method_6809: (arg0: unknown) => number;

            // 855 obf: h._gln
            method_6810: (arg0: unknown) => number;

            // 855 obf: h._glp
            method_6811: (arg0: unknown) => number;

            // 855 obf: h._bhz
            method_6792: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_6937() ? var43.field_9081[var45] : field_9739;
                    this.field_9081![var40++] = var46 !== field_9740 && var46 !== field_9739 ? var46 + this.field_9090 : var46;
                }
            }
            const var47 = var43.method_6932();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.field_9091![this.field_9090] = var43.method_6946(var48));
                if (var49 === 0) {
                    this.field_9092![this.field_9090] = method_7273.call(this, var43, var43.method_6947(var48), var42);
                    this.field_9093![this.field_9090] = method_7273.call(this, var43, var43.method_6948(var48), var42);
                    this.field_9094![this.field_9090] = method_7273.call(this, var43, var43.method_6949(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.field_9092![this.field_9090] = var43.method_6947(var48) as number;
                    this.field_9093![this.field_9090] = var43.method_6948(var48) as number;
                    this.field_9094![this.field_9090] = var43.method_6949(var48) as number;
                    this.field_9095![this.field_9090] = var43.method_6950(var48);
                    this.field_9096![this.field_9090] = var43.method_6951(var48);
                    this.field_9097![this.field_9090] = var43.method_6952(var48);
                    this.field_9101![this.field_9090] = var43.method_6953(var48);
                    this.field_9102![this.field_9090] = var43.method_6954(var48);
                    this.field_9098![this.field_9090] = var43.method_6955(var48);
                }
                if (var49 === 2) {
                    this.field_9099![this.field_9090] = var43.method_6956(var48);
                    this.field_9100![this.field_9090] = var43.method_6957(var48);
                }
                this.field_9090++;
            }
        }
    }
};

// 855 obf: h.fau.n
const method_7273 = function initializeModel(
    this: Model,
    arg0: {
        method_6809: (arg0: unknown) => number;
        method_6810: (arg0: unknown) => number;
        method_6811: (arg0: unknown) => number;
        method_6792: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_6809(arg1);
    const var2 = arg0.method_6810(arg1);
    const var3 = arg0.method_6811(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.field_9069![var4] && var2 === this.field_9070![var4] && var3 === this.field_9071![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.field_9069![this.vertexCount] = var1;
    this.field_9070![this.vertexCount] = var2;
    this.field_9071![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_6792(arg1);
    if (var5 === undefined) {
        var5 = field_9735;
    }
    this.field_9072![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 855 obf: h.fau.j
method_7271 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.field_9081 !== undefined) {
        const var2 = new Array<number>(this.field_9090);
        const var3 = new Array<number>(this.field_9090);
        const var4 = new Array<number>(this.field_9090);
        const var5 = new Array<number>(this.field_9090);
        const var6 = new Array<number>(this.field_9090);
        const var7 = new Array<number>(this.field_9090);
        for (let var8 = 0; var8 < this.field_9090; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.field_9081[var9] !== field_9740 && this.field_9081[var9] !== field_9739) {
                const var10 = this.field_9081[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.field_9075![var9];
                    } else if (var11 === 1) {
                        var1 = this.field_9076![var9];
                    } else {
                        var1 = this.field_9077![var9];
                    }

                    const var12 = this.field_9069![var1];
                    const var13 = -this.field_9070![var1];
                    const var14 = this.field_9071![var1];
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
        this.field_9115 = new Array<Float32Array>(this.field_9090);
        this.field_9116 = new Array<Float32Array>(this.field_9090);
        for (let var15 = 0; var15 < this.field_9090; var15++) {
            const var16 = this.field_9091![var15];
            if (var16 > 0) {
                this.field_9115[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.field_9095![var15];
                    if (var17 === 0) {
                        field_9749[0] = 1;
                        field_9749[2] = 1;
                    } else if (var17 > 0) {
                        field_9749[0] = 1;
                        field_9749[2] = var17 / 1024;
                    } else {
                        field_9749[2] = 1;
                        field_9749[0] = -var17 / 1024;
                    }

                    field_9749[1] = 64 / this.field_9096![var15];
                } else if (var16 === 2) {
                    field_9749[0] = 64 / this.field_9095![var15];
                    field_9749[1] = 64 / this.field_9096![var15];
                    field_9749[2] = 64 / this.field_9097![var15];
                } else {
                    field_9749[0] = this.field_9095![var15] / 1024;
                    field_9749[1] = this.field_9096![var15] / 1024;
                    field_9749[2] = this.field_9097![var15] / 1024;
                }

                const var18 = (this.field_9101![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_9753[0] = var19;
                field_9753[1] = 0;
                field_9753[2] = var20;
                field_9753[3] = 0;
                field_9753[4] = 1;
                field_9753[5] = 0;
                field_9753[6] = -var20;
                field_9753[7] = 0;
                field_9753[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.field_9093![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.field_9092![var15] * this.field_9092![var15] + this.field_9094![var15] * this.field_9094![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_9753, field_9754);
                } else {
                    if (var24 != 0) {
                        var21 = -this.field_9094![var15] / var24;
                        var22 = this.field_9092![var15] / var24;
                    }
                    field_9752[0] = var19 + var21 * var21 * var23;
                    field_9752[1] = var22 * var20;
                    field_9752[2] = var22 * var21 * var23;
                    field_9752[3] = -var22 * var20;
                    field_9752[4] = var19;
                    field_9752[5] = var21 * var20;
                    field_9752[6] = var21 * var22 * var23;
                    field_9752[7] = -var21 * var20;
                    field_9752[8] = var19 + var22 * var22 * var23;
                    field_9754[0] = field_9753[0] * field_9752[0] + field_9753[1] * field_9752[3] + field_9753[2] * field_9752[6];
                    field_9754[1] = field_9753[0] * field_9752[1] + field_9753[1] * field_9752[4] + field_9753[2] * field_9752[7];
                    field_9754[2] = field_9753[0] * field_9752[2] + field_9753[1] * field_9752[5] + field_9753[2] * field_9752[8];
                    field_9754[3] = field_9753[3] * field_9752[0] + field_9753[4] * field_9752[3] + field_9753[5] * field_9752[6];
                    field_9754[4] = field_9753[3] * field_9752[1] + field_9753[4] * field_9752[4] + field_9753[5] * field_9752[7];
                    field_9754[5] = field_9753[3] * field_9752[2] + field_9753[4] * field_9752[5] + field_9753[5] * field_9752[8];
                    field_9754[6] = field_9753[6] * field_9752[0] + field_9753[7] * field_9752[3] + field_9753[8] * field_9752[6];
                    field_9754[7] = field_9753[6] * field_9752[1] + field_9753[7] * field_9752[4] + field_9753[8] * field_9752[7];
                    field_9754[8] = field_9753[6] * field_9752[2] + field_9753[7] * field_9752[5] + field_9753[8] * field_9752[8];
                }
                field_9754[0] *= field_9749[0];
                field_9754[1] *= field_9749[0];
                field_9754[2] *= field_9749[0];
                field_9754[3] *= field_9749[1];
                field_9754[4] *= field_9749[1];
                field_9754[5] *= field_9749[1];
                field_9754[6] *= field_9749[2];
                field_9754[7] *= field_9749[2];
                field_9754[8] *= field_9749[2];
                mat3_.transpose(field_9754);
                this.field_9116[var15] = mat3_.toMat4(field_9754);
            }
        }
    }
};

// 855 obf: h.fau.E
method_7272 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_9738) {
            let var11 = field_9739;
            if (this.field_9081 !== undefined) {
                var11 = this.field_9081[var4];
            }
            if (var11 === field_9739) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_9740) {
                const var12 = this.field_9074![this.field_9075![var4]] + this.field_9087![var4];
                const var13 = this.field_9074![this.field_9076![var4]] + this.field_9088![var4];
                const var14 = this.field_9074![this.field_9077![var4]] + this.field_9089![var4];
                var5 = this.field_8981![var12];
                var6 = this.v![var12];
                var7 = this.field_8981![var13];
                var8 = this.v![var13];
                var9 = this.field_8981![var14];
                var10 = this.v![var14];
            } else {
                const var15 = this.field_9091![var11];
                if (var15 === 0) {
                    var1 = this.field_9075![var4];
                    var2 = this.field_9076![var4];
                    var3 = this.field_9077![var4];
                    const var16 = this.field_9092![var11];
                    const var17 = this.field_9093![var11];
                    const var18 = this.field_9094![var11];
                    const var19 = this.field_9069![var16];
                    const var20 = this.field_9070![var16];
                    const var21 = this.field_9071![var16];
                    const var22 = this.field_9069![var17] - var19;
                    const var23 = this.field_9070![var17] - var20;
                    const var24 = this.field_9071![var17] - var21;
                    const var25 = this.field_9069![var18] - var19;
                    const var26 = this.field_9070![var18] - var20;
                    const var27 = this.field_9071![var18] - var21;
                    const var28 = this.field_9069![var1] - var19;
                    const var29 = this.field_9070![var1] - var20;
                    const var30 = this.field_9071![var1] - var21;
                    const var31 = this.field_9069![var2] - var19;
                    const var32 = this.field_9070![var2] - var20;
                    const var33 = this.field_9071![var2] - var21;
                    const var34 = this.field_9069![var3] - var19;
                    const var35 = this.field_9070![var3] - var20;
                    const var36 = this.field_9071![var3] - var21;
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
                    var1 = this.field_9075![var4];
                    var2 = this.field_9076![var4];
                    var3 = this.field_9077![var4];
                    field_9742[0] = this.field_9069![var1];
                    field_9742[1] = -this.field_9070![var1];
                    field_9742[2] = this.field_9071![var1];
                    field_9743[0] = this.field_9069![var2];
                    field_9743[1] = -this.field_9070![var2];
                    field_9743[2] = this.field_9071![var2];
                    field_9744[0] = this.field_9069![var3];
                    field_9744[1] = -this.field_9070![var3];
                    field_9744[2] = this.field_9071![var3];
                    const var44 = this.field_9115![var11];
                    const var45 = this.field_9116![var11];
                    const var46 = this.field_9102![var11];
                    const var47 = this.field_9098![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.field_9097![var11] / 1024;
                        let var49: {
                            // 855 obf: h._gmc
                            field_8981: number;
                            // 855 obf: h._gmd
                            v: number;
                        } = method_7275(field_9742, var44, var45, var48, var46, var47);
                        var5 = var49.field_8981;
                        var6 = var49.v;
                        var49 = method_7275(field_9743, var44, var45, var48, var46, var47);
                        var7 = var49.field_8981;
                        var8 = var49.v;
                        var49 = method_7275(field_9744, var44, var45, var48, var46, var47);
                        var9 = var49.field_8981;
                        var10 = var49.v;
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
                        const var51 = this.field_9099![var11] / 256;
                        const var52 = this.field_9100![var11] / 256;
                        vec3.subtract(field_9743, field_9742, field_9745);
                        vec3.subtract(field_9744, field_9742, field_9746);
                        vec3.cross(field_9746, field_9745, field_9747);
                        mat4_.multiplyVec3(var45, field_9747, field_9748);
                        field_9749[0] = 1 / (64 / this.field_9095![var11]);
                        field_9749[1] = 1 / (64 / this.field_9096![var11]);
                        field_9749[2] = 1 / (64 / this.field_9097![var11]);
                        vec3.multiply(field_9748, field_9749);
                        const var53 = method_7276(field_9748);
                        let var54: {
                            // 855 obf: h._gmc
                            field_8981: number;
                            // 855 obf: h._gmd
                            v: number;
                        } = method_7277(field_9742, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_8981;
                        var6 = var54.v;
                        var54 = method_7277(field_9743, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_8981;
                        var8 = var54.v;
                        var54 = method_7277(field_9744, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_8981;
                        var10 = var54.v;
                    } else if (var15 === 3) {
                        let var55: {
                            // 855 obf: h._gmc
                            field_8981: number;
                            // 855 obf: h._gmd
                            v: number;
                        } = method_7274(field_9742, var44, var45, var46, var47);
                        var5 = var55.field_8981;
                        var6 = var55.v;
                        var55 = method_7274(field_9743, var44, var45, var46, var47);
                        var7 = var55.field_8981;
                        var8 = var55.v;
                        var55 = method_7274(field_9744, var44, var45, var46, var47);
                        var9 = var55.field_8981;
                        var10 = var55.v;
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

// 855 obf: h.fau.o
const method_7274 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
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
        field_8981: var1,
        v: var2
    };
};

// 855 obf: h.fau.s
const method_7275 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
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
        field_8981: var1,
        v: var2
    };
};

// 855 obf: h.fau.B
const method_7276 = (arg0: Float32Array) => {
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

// 855 obf: h.fau.l
const method_7277 = (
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
        field_8981: var1,
        v: var2
    };
};

// 855 obf: h.fau
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: Model[],
        arg2?: {
            // 855 obf: h._pfe
            field_9067: number;
            // 855 obf: h._pff
            vertexCount: number;
            // 855 obf: h._pfh
            field_9068: number;
            // 855 obf: h._pfj
            field_9069: Int32Array;
            // 855 obf: h._pfl
            field_9070: Int32Array;
            // 855 obf: h._pfm
            field_9071: Int32Array;
            // 855 obf: h._pfn
            field_9072: Int32Array | undefined;
            // 855 obf: h._pfo
            field_9073: Int32Array[];
            // 855 obf: h._nkl
            vertexSource: Int16Array | undefined;
            // 855 obf: h._pfp
            field_9074: Uint16Array | undefined;
            // 855 obf: h._cab
            faceCount: number;
            // 855 obf: h._pfq
            field_9075: Int16Array | undefined;
            // 855 obf: h._pfr
            field_9076: Int16Array | undefined;
            // 855 obf: h._pfs
            field_9077: Int16Array | undefined;
            // 855 obf: h._pfu
            field_9078: Int8Array | undefined;
            // 855 obf: h._pfw
            field_9079: Int8Array | undefined;
            // 855 obf: h._pfy
            field_9080: number | undefined;
            // 855 obf: h._pga
            field_9081: Uint16Array | undefined;
            // 855 obf: h._pgc
            field_9082: Uint16Array | undefined;
            // 855 obf: h._pge
            field_9083: Int8Array | undefined;
            // 855 obf: h._cwn
            field_9084: number;
            // 855 obf: h._pgg
            faceMaterials: Uint16Array | undefined;
            // 855 obf: h._pgh
            field_9085: Int32Array | undefined;
            // 855 obf: h._pgi
            field_9086: Int16Array | undefined;
            // 855 obf: h._pgj
            field_9087: Uint8Array | undefined;
            // 855 obf: h._pgl
            field_9088: Uint8Array | undefined;
            // 855 obf: h._pgn
            field_9089: Uint8Array | undefined;
            // 855 obf: h._pgp
            faceUVs: Float32Array | undefined;
            // 855 obf: h._pgr
            field_9090: number;
            // 855 obf: h._pgs
            field_9091: Int8Array | undefined;
            // 855 obf: h._pgt
            field_9092: Int16Array | undefined;
            // 855 obf: h._pgv
            field_9093: Int16Array | undefined;
            // 855 obf: h._pgw
            field_9094: Int16Array | undefined;
            // 855 obf: h._pgy
            field_9095: Int32Array | undefined;
            // 855 obf: h._pgz
            field_9096: Int32Array | undefined;
            // 855 obf: h._pha
            field_9097: Int32Array | undefined;
            // 855 obf: h._phc
            field_9098: Int8Array | undefined;
            // 855 obf: h._phe
            field_9099: Int8Array | undefined;
            // 855 obf: h._phg
            field_9100: Int8Array | undefined;
            // 855 obf: h._phi
            field_9101: Int8Array | undefined;
            // 855 obf: h._phj
            field_9102: Int8Array | undefined;
            // 855 obf: h._phm
            field_9103: number;
            // 855 obf: h._gmc
            field_8981: Float32Array | undefined;
            // 855 obf: h._gmd
            v: Float32Array | undefined;
            // 855 obf: h._llk
            particleEmitter: {
                field_9104: number;
                field_9105: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9106: number;
            }[];
            // 855 obf: h._phn
            field_9107: { field_9108: number; field_9109: number }[];
            // 855 obf: h._llh
            billboard: { field_8956: number; field_9110: number; field_9111: number | undefined; field_8958: number }[];
        },
        arg3?: {
            // 855 obf: h._lpi
            g1: () => number;

            // 855 obf: h._lpl
            g2: () => number;

            // 855 obf: h._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 855 obf: h._lpp
            g4: () => number;

            // 855 obf: h._lpm
            g2s: () => number;
        }
    ): Model;
    readonly prototype: Model;
};
