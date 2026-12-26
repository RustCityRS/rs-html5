import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 854 obf: g.fau
export type Model = ModelImpl;
// 854 obf: g.fau.v
let method_7265: (this: Model) => void;
// 854 obf: g.fau.K
let method_7266: (this: Model, arg0: Packet | undefined) => void;
// 854 obf: g.fau.k
let method_7267: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6929: () => number;
              field_9109: number;
              method_6872: () => number;
              method_6930: () => number;
              method_6780: () => number;
              method_6931: () => unknown;
              method_6794: () => unknown;
              method_6932: () => number;
              method_6933: () => unknown;
              method_6934: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6935: () => number | boolean;
              vertexCount: number;
              method_6865: (arg0: number) => number;
              method_6866: (arg0: number) => number;
              method_6869: (arg0: number) => number;
              method_6871: (arg0: number) => number;
              faceCount: number;
              field_9081: number[];
              field_9082: number[];
              field_9083: number[];
              field_9075: number[];
              field_9076: number[];
              field_9077: number[];
              field_9080: number[];
              field_8987: number[];
              v: number[];
              field_9078: number[];
              method_6936: (arg0: number) => number;
              method_6795: (arg0: number) => number;
              method_6937: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6788: (arg0: number) => unknown;
              field_9093: number[];
              field_9094: number[];
              field_9095: number[];
              method_6938: (arg0: number) => number;
              method_6873: (arg0: number) => number;
              method_6939: (arg0: number, arg1: number) => number;
              method_6940: (arg0: number) => number;
              method_6941: (arg0: number) => number;
              method_6942: (arg0: number) => number;
              field_9087: number[];
              method_6943: (arg0: number) => number;
              method_6944: (arg0: number) => unknown;
              method_6945: (arg0: number) => unknown;
              method_6946: (arg0: number) => unknown;
              method_6947: (arg0: number) => number;
              method_6948: (arg0: number) => number;
              method_6949: (arg0: number) => number;
              method_6950: (arg0: number) => number;
              method_6951: (arg0: number) => number;
              method_6952: (arg0: number) => number;
              method_6953: (arg0: number) => number;
              method_6954: (arg0: number) => number;
              method_6804: (arg0: unknown) => number;
              method_6805: (arg0: unknown) => number;
              method_6806: (arg0: unknown) => number;
              method_6787: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 854 obf: g.fau.j
let method_7268: (this: Model) => void;
// 854 obf: g.fau.E
let method_7269: (this: Model) => void;

// 854 obf: g.fau.m
let field_9740 = 0;
// 854 obf: g.fau.A
const field_9741 = -1;
// 854 obf: g.fau.G
const field_9742 = -1;
// 854 obf: g.fau.u
const field_9743 = 65535;
// 854 obf: g.fau.D
const field_9744 = 65535;
// 854 obf: g.fau.H
const field_9745 = 65535;
// 854 obf: g.fau.r
const field_9746 = 32766;
// 854 obf: g.fau.i
const field_9747 = 65535;
// 854 obf: g.fau.h
const field_9748 = new Float32Array(3);
// 854 obf: g.fau.e
const field_9749 = new Float32Array(3);
// 854 obf: g.fau.c
const field_9750 = new Float32Array(3);
// 854 obf: g.fau.y
const field_9751 = new Float32Array(3);
// 854 obf: g.fau.x
const field_9752 = new Float32Array(3);
// 854 obf: g.fau.q
const field_9753 = new Float32Array(3);
// 854 obf: g.fau.t
const field_9754 = new Float32Array(3);
// 854 obf: g.fau.a
const field_9755 = new Float32Array(3);
// 854 obf: g.fau.d
const field_9756 = new Float32Array(3);
// 854 obf: g.fau.g
const field_9757 = new Float32Array(3);
// 854 obf: g.fau.C
const field_9758 = mat3_.create();
// 854 obf: g.fau.z
const field_9759 = mat3_.create();
// 854 obf: g.fau.b
const field_9760 = mat3_.create();
// 854 obf: g.fau.p
const field_9761 = 1;
// 854 obf: g.fau.I
const field_9762 = 3;
// 854 obf: g.fau.F
const field_9763 = 26;
// 854 obf: g.fau
class ModelImpl {
    // 854 obf: g.fau._pex
    field_9118: number;
    // 854 obf: g.fau._pez
    private readonly field_9119: number;
    // 854 obf: g.fau._pfc
    field_9120: number | undefined;
    // 854 obf: g.fau._pfe
    field_9073: number;
    // 854 obf: g.fau._pff
    vertexCount: number;
    // 854 obf: g.fau._pfh
    field_9074: number;
    // 854 obf: g.fau._pfj
    field_9075: Int32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfl
    field_9076: Int32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfm
    field_9077: Int32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfn
    field_9078: Int32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfo
    field_9079: Int32Array<ArrayBuffer>[] | undefined;
    // 854 obf: g.fau._nkl
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfp
    field_9080: Uint16Array | undefined;
    // 854 obf: g.fau._cab
    faceCount: number;
    // 854 obf: g.fau._pfq
    field_9081: Int16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfr
    field_9082: Int16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfs
    field_9083: Int16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfu
    field_9084: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfw
    field_9085: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pfy
    field_9086: number | undefined;
    // 854 obf: g.fau._pga
    field_9087: Uint16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgc
    field_9088: Uint16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pge
    field_9089: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._cwn
    field_9090: number;
    // 854 obf: g.fau._pgg
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgh
    field_9091: Int32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgi
    field_9092: Int16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgj
    field_9093: Uint8Array | undefined;
    // 854 obf: g.fau._pgl
    field_9094: Uint8Array | undefined;
    // 854 obf: g.fau._pgn
    field_9095: Uint8Array | undefined;
    // 854 obf: g.fau._pgp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgr
    field_9096: number;
    // 854 obf: g.fau._pgs
    field_9097: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgt
    field_9098: Int16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgv
    field_9099: Int16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgw
    field_9100: Int16Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgy
    field_9101: Int32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pgz
    field_9102: Int32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._pha
    field_9103: Int32Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._phc
    field_9104: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._phe
    field_9105: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._phg
    field_9106: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._phi
    field_9107: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._phj
    field_9108: Int8Array<ArrayBuffer> | undefined;
    // 854 obf: g.fau._phk
    field_9121: Float32Array[] | undefined;
    // 854 obf: g.fau._phl
    field_9122: Float32Array[] | undefined;
    // 854 obf: g.fau._phm
    field_9109: number;
    // 854 obf: g.fau._gmc
    field_8987: Float32Array | undefined;
    // 854 obf: g.fau._gmd
    v: Float32Array | undefined;
    // 854 obf: g.fau._llk
    particleEmitter:
        { field_9110: number; field_9112: number; field_9111: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 854 obf: g.fau._phn
    field_9113: { field_9114: number; field_9115: number }[] | undefined;
    // 854 obf: g.fau._llh
    billboard: { field_8962: number; field_9116: number; field_8964: number; field_9117: number | undefined }[] | undefined;

    // 854 obf: g.fau.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_6929: () => number;
            field_9109: number;
            method_6872: () => number;
            method_6930: () => number;
            method_6780: () => number;
            method_6931: () => unknown;
            method_6794: () => unknown;
            method_6932: () => number;
            method_6933: () => unknown;
            method_6934: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_6935: () => number | boolean;
            vertexCount: number;
            method_6865: (arg0: number) => number;
            method_6866: (arg0: number) => number;
            method_6869: (arg0: number) => number;
            method_6871: (arg0: number) => number;
            faceCount: number;
            field_9081: number[];
            field_9082: number[];
            field_9083: number[];
            field_9075: number[];
            field_9076: number[];
            field_9077: number[];
            field_9080: number[];
            field_8987: number[];
            v: number[];
            field_9078: number[];
            method_6936: (arg0: number) => number;
            method_6795: (arg0: number) => number;
            method_6937: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_6788: (arg0: number) => unknown;
            field_9093: number[];
            field_9094: number[];
            field_9095: number[];
            method_6938: (arg0: number) => number;
            method_6873: (arg0: number) => number;
            method_6939: (arg0: number, arg1: number) => number;
            method_6940: (arg0: number) => number;
            method_6941: (arg0: number) => number;
            method_6942: (arg0: number) => number;
            field_9087: number[];
            method_6943: (arg0: number) => number;
            method_6944: (arg0: number) => unknown;
            method_6945: (arg0: number) => unknown;
            method_6946: (arg0: number) => unknown;
            method_6947: (arg0: number) => number;
            method_6948: (arg0: number) => number;
            method_6949: (arg0: number) => number;
            method_6950: (arg0: number) => number;
            method_6951: (arg0: number) => number;
            method_6952: (arg0: number) => number;
            method_6953: (arg0: number) => number;
            method_6954: (arg0: number) => number;
            method_6804: (arg0: unknown) => number;
            method_6805: (arg0: unknown) => number;
            method_6806: (arg0: unknown) => number;
            method_6787: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 854 obf: g._pfe
            field_9073: number;
            // 854 obf: g._pff
            vertexCount: number;
            // 854 obf: g._pfh
            field_9074: number;
            // 854 obf: g._pfj
            field_9075: Int32Array<ArrayBuffer>;
            // 854 obf: g._pfl
            field_9076: Int32Array<ArrayBuffer>;
            // 854 obf: g._pfm
            field_9077: Int32Array<ArrayBuffer>;
            // 854 obf: g._pfn
            field_9078: Int32Array<ArrayBuffer> | undefined;
            // 854 obf: g._pfo
            field_9079: Int32Array<ArrayBuffer>[];
            // 854 obf: g._nkl
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pfp
            field_9080: Uint16Array | undefined;
            // 854 obf: g._cab
            faceCount: number;
            // 854 obf: g._pfq
            field_9081: Int16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pfr
            field_9082: Int16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pfs
            field_9083: Int16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pfu
            field_9084: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._pfw
            field_9085: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._pfy
            field_9086: number | undefined;
            // 854 obf: g._pga
            field_9087: Uint16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgc
            field_9088: Uint16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pge
            field_9089: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._cwn
            field_9090: number;
            // 854 obf: g._pgg
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgh
            field_9091: Int32Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgi
            field_9092: Int16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgj
            field_9093: Uint8Array | undefined;
            // 854 obf: g._pgl
            field_9094: Uint8Array | undefined;
            // 854 obf: g._pgn
            field_9095: Uint8Array | undefined;
            // 854 obf: g._pgp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgr
            field_9096: number;
            // 854 obf: g._pgs
            field_9097: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgt
            field_9098: Int16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgv
            field_9099: Int16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgw
            field_9100: Int16Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgy
            field_9101: Int32Array<ArrayBuffer> | undefined;
            // 854 obf: g._pgz
            field_9102: Int32Array<ArrayBuffer> | undefined;
            // 854 obf: g._pha
            field_9103: Int32Array<ArrayBuffer> | undefined;
            // 854 obf: g._phc
            field_9104: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._phe
            field_9105: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._phg
            field_9106: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._phi
            field_9107: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._phj
            field_9108: Int8Array<ArrayBuffer> | undefined;
            // 854 obf: g._phm
            field_9109: number;
            // 854 obf: g._gmc
            field_8987: Float32Array | undefined;
            // 854 obf: g._gmd
            v: Float32Array | undefined;
            // 854 obf: g._llk
            particleEmitter: {
                field_9110: number;
                field_9111: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9112: number;
            }[];
            // 854 obf: g._phn
            field_9113: { field_9114: number; field_9115: number }[];
            // 854 obf: g._llh
            billboard: { field_8962: number; field_9116: number; field_9117: number | undefined; field_8964: number }[];
        },
        arg3?: {
            // 854 obf: g._lpi
            g1: () => number;

            // 854 obf: g._lpl
            g2: () => number;

            // 854 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 854 obf: g._lpp
            g4: () => number;

            // 854 obf: g._lpm
            g2s: () => number;
        }
    ) {
        this.field_9118 = -1;
        this.field_9119 = HillChange.field_8955;
        this.field_9120 = undefined;
        this.field_9073 = 12;
        this.vertexCount = 0;
        this.field_9074 = 0;
        this.field_9075 = undefined;
        this.field_9076 = undefined;
        this.field_9077 = undefined;
        this.field_9078 = undefined;
        this.field_9079 = undefined;
        this.vertexSource = undefined;
        this.field_9080 = undefined;
        this.faceCount = 0;
        this.field_9081 = undefined;
        this.field_9082 = undefined;
        this.field_9083 = undefined;
        this.field_9084 = undefined;
        this.field_9085 = undefined;
        this.field_9086 = 0;
        this.field_9087 = undefined;
        this.field_9088 = undefined;
        this.field_9089 = undefined;
        this.field_9090 = 127;
        this.faceMaterials = undefined;
        this.field_9091 = undefined;
        this.field_9092 = undefined;
        this.field_9093 = undefined;
        this.field_9094 = undefined;
        this.field_9095 = undefined;
        this.faceUVs = undefined;
        this.field_9096 = 0;
        this.field_9097 = undefined;
        this.field_9098 = undefined;
        this.field_9099 = undefined;
        this.field_9100 = undefined;
        this.field_9101 = undefined;
        this.field_9102 = undefined;
        this.field_9103 = undefined;
        this.field_9104 = undefined;
        this.field_9105 = undefined;
        this.field_9106 = undefined;
        this.field_9107 = undefined;
        this.field_9108 = undefined;
        this.field_9121 = undefined;
        this.field_9122 = undefined;
        this.field_9109 = 0;
        this.field_8987 = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.field_9113 = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_7266.call(this, arg0);
            method_7268.call(this);
            method_7269.call(this);
        } else if (arg2 !== undefined) {
            this.field_9073 = arg2.field_9073;
            this.vertexCount = arg2.vertexCount;
            this.field_9074 = arg2.field_9074;
            this.field_9075 = arg2.field_9075;
            this.field_9076 = arg2.field_9076;
            this.field_9077 = arg2.field_9077;
            this.field_9078 = arg2.field_9078;
            this.field_9079 = arg2.field_9079;
            this.vertexSource = arg2.vertexSource;
            this.field_9080 = arg2.field_9080;
            this.faceCount = arg2.faceCount;
            this.field_9081 = arg2.field_9081;
            this.field_9082 = arg2.field_9082;
            this.field_9083 = arg2.field_9083;
            this.field_9084 = arg2.field_9084;
            this.field_9085 = arg2.field_9085;
            this.field_9086 = arg2.field_9086;
            this.field_9087 = arg2.field_9087;
            this.field_9088 = arg2.field_9088;
            this.field_9089 = arg2.field_9089;
            this.field_9090 = arg2.field_9090;
            this.faceMaterials = arg2.faceMaterials;
            this.field_9091 = arg2.field_9091;
            this.field_9092 = arg2.field_9092;
            this.field_9093 = arg2.field_9093;
            this.field_9094 = arg2.field_9094;
            this.field_9095 = arg2.field_9095;
            this.faceUVs = arg2.faceUVs;
            this.field_9096 = arg2.field_9096;
            this.field_9097 = arg2.field_9097;
            this.field_9098 = arg2.field_9098;
            this.field_9099 = arg2.field_9099;
            this.field_9100 = arg2.field_9100;
            this.field_9101 = arg2.field_9101;
            this.field_9102 = arg2.field_9102;
            this.field_9103 = arg2.field_9103;
            this.field_9104 = arg2.field_9104;
            this.field_9105 = arg2.field_9105;
            this.field_9106 = arg2.field_9106;
            this.field_9107 = arg2.field_9107;
            this.field_9108 = arg2.field_9108;
            this.field_9109 = arg2.field_9109;
            this.field_8987 = arg2.field_8987;
            this.v = arg2.v;
            this.particleEmitter = arg2.particleEmitter;
            this.field_9113 = arg2.field_9113;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_9119 = arg3.g1();
            this.field_9073 = arg3.g1();
            this.vertexCount = arg3.g2();
            this.field_9074 = arg3.g2();
            this.field_9075 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9075.buffer, 0, this.field_9075.buffer.byteLength);
            this.field_9076 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9076.buffer, 0, this.field_9076.buffer.byteLength);
            this.field_9077 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9077.buffer, 0, this.field_9077.buffer.byteLength);
            this.field_9078 = this.method_6962(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.field_9079 = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.field_9079[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.field_9079[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_6962(arg3, Int16Array);
            this.field_9080 = this.method_6962(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.field_9081 = this.method_6962(arg3, Int16Array);
            this.field_9082 = this.method_6962(arg3, Int16Array);
            this.field_9083 = this.method_6962(arg3, Int16Array);
            this.field_9084 = this.method_6962(arg3, Int8Array);
            this.field_9085 = this.method_6962(arg3, Int8Array);
            this.field_9086 = arg3.g2s();
            this.field_9087 = this.method_6962(arg3, Uint16Array);
            this.field_9088 = this.method_6962(arg3, Uint16Array);
            this.field_9089 = this.method_6962(arg3, Int8Array);
            this.field_9090 = arg3.g2();
            this.faceMaterials = this.method_6962(arg3, Uint16Array);
            this.field_9091 = this.method_6962(arg3, Int32Array);
            this.field_9092 = this.method_6962(arg3, Int16Array);
            this.field_9093 = this.method_6962(arg3, Uint8Array);
            this.field_9094 = this.method_6962(arg3, Uint8Array);
            this.field_9095 = this.method_6962(arg3, Uint8Array);
            this.faceUVs = this.method_6962(arg3, Float32Array);
            this.field_9096 = arg3.g2();
            this.field_9097 = this.method_6962(arg3, Int8Array);
            this.field_9098 = this.method_6962(arg3, Int16Array);
            this.field_9099 = this.method_6962(arg3, Int16Array);
            this.field_9100 = this.method_6962(arg3, Int16Array);
            this.field_9101 = this.method_6962(arg3, Int32Array);
            this.field_9102 = this.method_6962(arg3, Int32Array);
            this.field_9103 = this.method_6962(arg3, Int32Array);
            this.field_9104 = this.method_6962(arg3, Int8Array);
            this.field_9105 = this.method_6962(arg3, Int8Array);
            this.field_9106 = this.method_6962(arg3, Int8Array);
            this.field_9107 = this.method_6962(arg3, Int8Array);
            this.field_9108 = this.method_6962(arg3, Int8Array);
            this.field_9109 = arg3.g2();
            this.field_8987 = this.method_6962(arg3, Float32Array);
            this.v = this.method_6962(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_9110: number;
                    field_9112: number;
                    field_9111: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 854 obf: g._pho
                              field_9110: number;
                              // 854 obf: g._php
                              field_9111: number;
                              // 854 obf: g._cbl
                              vertexA: number;
                              // 854 obf: g._cbm
                              vertexB: number;
                              // 854 obf: g._cbn
                              vertexC: number;
                              // 854 obf: g._phq
                              field_9112: number;
                              // 854 obf: g._phs
                              field_9114: number;
                              // 854 obf: g._phu
                              field_9115: number;
                          }
                        | { field_9110: number; field_9112: number; field_9111: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_9114: number; field_9115: number } = (this.particleEmitter[var6] = {} as {
                        // 854 obf: g._pho
                        field_9110: number;
                        // 854 obf: g._php
                        field_9111: number;
                        // 854 obf: g._cbl
                        vertexA: number;
                        // 854 obf: g._cbm
                        vertexB: number;
                        // 854 obf: g._cbn
                        vertexC: number;
                        // 854 obf: g._phq
                        field_9112: number;
                        // 854 obf: g._phs
                        field_9114: number;
                        // 854 obf: g._phu
                        field_9115: number;
                    }) as {
                        field_9110: number;
                        field_9112: number;
                        field_9111: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_9110 = arg3.g2();
                    var7.field_9111 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_9112 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.field_9113 = new Array<{ field_9114: number; field_9115: number }>(var8);
                for (let var9 = 0; var9 < this.field_9113.length; var9++) {
                    const var10:
                        | {
                              // 854 obf: g._pho
                              field_9110: number;
                              // 854 obf: g._php
                              field_9111: number;
                              // 854 obf: g._cbl
                              vertexA: number;
                              // 854 obf: g._cbm
                              vertexB: number;
                              // 854 obf: g._cbn
                              vertexC: number;
                              // 854 obf: g._phq
                              field_9112: number;
                              // 854 obf: g._phs
                              field_9114: number;
                              // 854 obf: g._phu
                              field_9115: number;
                          }
                        | { field_9110: number; field_9112: number; field_9111: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_9114: number; field_9115: number } = (this.field_9113[var9] = {} as {
                        // 854 obf: g._pho
                        field_9110: number;
                        // 854 obf: g._php
                        field_9111: number;
                        // 854 obf: g._cbl
                        vertexA: number;
                        // 854 obf: g._cbm
                        vertexB: number;
                        // 854 obf: g._cbn
                        vertexC: number;
                        // 854 obf: g._phq
                        field_9112: number;
                        // 854 obf: g._phs
                        field_9114: number;
                        // 854 obf: g._phu
                        field_9115: number;
                    }) as {
                        field_9114: number;
                        field_9115: number;
                    };
                    var10.field_9114 = arg3.g2();
                    var10.field_9115 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_8962: number; field_9116: number; field_8964: number; field_9117: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_8962: number;
                        field_9116: number;
                        field_8964: number;
                        field_9117: number | undefined;
                    });
                    var13.field_8962 = arg3.g2();
                    var13.field_9116 = arg3.g2();
                    var13.field_9117 = arg3.g2();
                    var13.field_8964 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_7267.call(this, arg1);
            method_7268.call(this);
            method_7269.call(this);
        } else {
            throw new Error('2761 ');
        }

        method_7265.call(this);
    }

    // 854 obf: g.fau._gmm
    method_6955(): number {
        return HillChange.field_8955;
    }

    // 854 obf: g.fau._phy
    method_6956(): number {
        return this.field_9073;
    }

    // 854 obf: g.fau._pia
    method_6957(): number {
        return this.field_9118;
    }

    // 854 obf: g.fau._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 854 obf: g.fau._gll
    method_6804(arg0: number): number {
        return this.field_9075![arg0];
    }

    // 854 obf: g.fau._gln
    method_6805(arg0: number): number {
        return this.field_9076![arg0];
    }

    // 854 obf: g.fau._glp
    method_6806(arg0: number): number {
        return this.field_9077![arg0];
    }

    // 854 obf: g.fau._pib
    method_6958(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.field_9075![arg0];
        arg1[1] = this.field_9076![arg0];
        arg1[2] = this.field_9077![arg0];
        return arg1;
    }

    // 854 obf: g.fau._pic
    method_6959(): boolean {
        return this.field_9078 !== undefined;
    }

    // 854 obf: g.fau._bhz
    method_6787(arg0: number): number | undefined {
        if (this.field_9078 === undefined) {
            return undefined;
        } else if (this.field_9078[arg0] === field_9741) {
            return undefined;
        } else {
            return this.field_9078[arg0];
        }
    }

    // 854 obf: g.fau._glu
    method_6877(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.field_9078 === undefined) {
            return undefined;
        } else {
            arg1[0] = this.field_9078[this.field_9081![arg0]] === field_9741 ? undefined : this.field_9078[this.field_9081![arg0]];
            arg1[1] = this.field_9078[this.field_9082![arg0]] === field_9741 ? undefined : this.field_9078[this.field_9082![arg0]];
            arg1[2] = this.field_9078[this.field_9083![arg0]] === field_9741 ? undefined : this.field_9078[this.field_9083![arg0]];
            return arg1;
        }
    }

    // 854 obf: g.fau._pie
    method_6960(arg0: number): Int32Array {
        return this.field_9079![arg0];
    }

    // 854 obf: g.fau._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 854 obf: g.fau._glx
    method_6802(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.field_9081![arg0];
        } else if (arg1 === 1) {
            var1 = this.field_9082![arg0];
        } else if (arg1 === 2) {
            var1 = this.field_9083![arg0];
        }

        if (var1 === field_9747) {
            var1 = undefined;
        }
        return var1;
    }

    // 854 obf: g.fau._glz
    method_6800(arg0: number): Float32Array {
        const var1 = this.field_9081![arg0];
        const var2 = this.field_9083![arg0];
        const var3 = this.field_9082![arg0];
        const var4 = this.field_9075![var1];
        const var5 = this.field_9076![var1];
        const var6 = this.field_9077![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.field_9075![var2];
        var7[1] = var5 - this.field_9076![var2];
        var7[2] = var6 - this.field_9077![var2];
        field_9757[0] = var4 - this.field_9075![var3];
        field_9757[1] = var5 - this.field_9076![var3];
        field_9757[2] = var6 - this.field_9077![var3];
        const var8 = var7;
        vec3.cross(var8, field_9757);
        vec3.normalize(var8);
        return var8;
    }

    // 854 obf: g.fau._pig
    method_6931(): boolean {
        return this.field_9084 !== undefined;
    }

    // 854 obf: g.fau._pih
    method_6936(arg0: number): number {
        return this.field_9084![arg0];
    }

    // 854 obf: g.fau._gmq
    method_6797(arg0: number): boolean {
        if (this.field_9084 === undefined) {
            return false;
        } else if (this.field_9084[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: g.fau._gmp
    method_6799(arg0: number): boolean {
        if (this.field_9084 === undefined) {
            return false;
        } else if (this.field_9084[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: g.fau._gmu
    method_6794(): boolean {
        return this.field_9085 !== undefined;
    }

    // 854 obf: g.fau._pii
    method_6795(arg0: number): number | undefined {
        if (this.field_9085 === undefined) {
            return this.field_9086;
        } else {
            return this.field_9085[arg0];
        }
    }

    // 854 obf: g.fau._pik
    method_6932(): number | undefined {
        return this.field_9086;
    }

    // 854 obf: g.fau._pim
    method_6934(): boolean {
        return this.field_9087 !== undefined;
    }

    // 854 obf: g.fau._gms
    method_6796(arg0: number): number | undefined {
        if (this.field_9087 !== undefined) {
            if (this.field_9087[arg0] === field_9746 || this.field_9087[arg0] === field_9745) {
                return undefined;
            } else {
                return this.field_9087[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 854 obf: g.fau._pio
    method_6938(arg0: number): number {
        return this.field_9088![arg0];
    }

    // 854 obf: g.fau._piq
    method_6933(): boolean {
        return this.field_9089 !== undefined;
    }

    // 854 obf: g.fau._pir
    method_6937(arg0: number): number {
        return this.field_9089![arg0];
    }

    // 854 obf: g.fau._gmo
    method_6798(
        arg0: number,
        arg1?: {
            // 854 obf: g._dwl
            getSaturation: () => number;

            // 854 obf: g._dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.field_9088![arg0];
        let var2 = ColourUtils.method_6692(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.field_9090, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.field_9089 !== undefined) {
            var3 |= 255 - this.field_9089[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 854 obf: g.fau._gls
    method_6878(arg0: number): boolean {
        if (this.field_9089 === undefined) {
            return false;
        } else {
            return this.field_9089[arg0] !== 0;
        }
    }

    // 854 obf: g.fau._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 854 obf: g.fau._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 854 obf: g.fau._pis
    method_6935(): boolean {
        return this.field_9091 !== undefined;
    }

    // 854 obf: g.fau._bib
    method_6788(arg0: number): number | undefined {
        if (this.field_9091 !== undefined) {
            if (this.field_9091[arg0] === field_9742) {
                return undefined;
            } else {
                return this.field_9091[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 854 obf: g.fau._gmb
    method_6801(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 854 obf: g.fau._pit
    method_6929(): number {
        return this.field_9096;
    }

    // 854 obf: g.fau._piv
    method_6943(arg0: number): number {
        return this.field_9097![arg0];
    }

    // 854 obf: g.fau._pix
    method_6944(arg0: number): number {
        return this.field_9098![arg0];
    }

    // 854 obf: g.fau._piy
    method_6945(arg0: number): number {
        return this.field_9099![arg0];
    }

    // 854 obf: g.fau._piz
    method_6946(arg0: number): number {
        return this.field_9100![arg0];
    }

    // 854 obf: g.fau._pja
    method_6947(arg0: number): number {
        return this.field_9101![arg0];
    }

    // 854 obf: g.fau._pjc
    method_6948(arg0: number): number {
        return this.field_9102![arg0];
    }

    // 854 obf: g.fau._pje
    method_6949(arg0: number): number {
        return this.field_9103![arg0];
    }

    // 854 obf: g.fau._pjg
    method_6952(arg0: number): number {
        return this.field_9104![arg0];
    }

    // 854 obf: g.fau._pji
    method_6953(arg0: number): number {
        return this.field_9105![arg0];
    }

    // 854 obf: g.fau._pjj
    method_6954(arg0: number): number {
        return this.field_9106![arg0];
    }

    // 854 obf: g.fau._pjk
    method_6950(arg0: number): number {
        return this.field_9107![arg0];
    }

    // 854 obf: g.fau._pjm
    method_6951(arg0: number): number {
        return this.field_9108![arg0];
    }

    // 854 obf: g.fau._dmh
    method_6872(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 854 obf: g.fau._pjo
    method_6873(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9110;
    }

    // 854 obf: g.fau._pjq
    method_6940(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9112;
    }

    // 854 obf: g.fau._pjr
    method_6874(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9111;
    }

    // 854 obf: g.fau._pjs
    method_6939(arg0: number, arg1: number): number | undefined {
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

    // 854 obf: g.fau._pjt
    method_6875(arg0: number, arg1: number): Float32Array | undefined {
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

            return new Float32Array([this.field_9075![var1!], this.field_9076![var1!], this.field_9077![var1!]]);
        }
    }

    // 854 obf: g.fau._pju
    method_6876(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.field_9078 === undefined) {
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

            if (this.field_9078[var1!] === field_9741) {
                return undefined;
            }
            return this.field_9078[var1!];
        }
    }

    // 854 obf: g.fau._pjv
    method_6930(): number {
        if (this.field_9113 === undefined) {
            return 0;
        } else {
            return this.field_9113.length;
        }
    }

    // 854 obf: g.fau._pjx
    method_6941(arg0: number): number | undefined {
        return this.field_9113?.[arg0].field_9114;
    }

    // 854 obf: g.fau._pjz
    method_6942(arg0: number): number | undefined {
        return this.field_9113?.[arg0].field_9115;
    }

    // 854 obf: g.fau._gmv
    method_6780(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 854 obf: g.fau._pkb
    method_6865(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8962;
    }

    // 854 obf: g.fau._pkd
    method_6866(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9116;
    }

    // 854 obf: g.fau._pkf
    method_6870(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_9116;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.field_9081![var1];
            } else if (arg1 === 1) {
                var2 = this.field_9082![var1];
            } else if (arg1 === 2) {
                var2 = this.field_9083![var1];
            }

            return new Float32Array([this.field_9075![var2!], this.field_9076![var2!], this.field_9077![var2!]]);
        }
    }

    // 854 obf: g.fau._pkg
    method_6871(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8964;
    }

    // 854 obf: g.fau._pki
    method_6867(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_9078 === undefined) {
            return undefined;
        }
        const var1 = this.field_9078[this.field_9081![this.billboard[arg0].field_9116]];
        if (var1 === field_9741) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 854 obf: g.fau._pkk
    method_6868(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_9091 === undefined) {
            return undefined;
        } else {
            const var1 = this.field_9091[this.billboard[arg0].field_9116];
            if (var1 === field_9742) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 854 obf: g.fau._pkl
    method_6869(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9117;
    }

    // 854 obf: g.fau._rv
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_9073: number;
        vertexCount: number;
        field_9074: number;
        field_9075: Int32Array | undefined;
        field_9076: Int32Array | undefined;
        field_9077: Int32Array | undefined;
        field_9078: Int32Array | undefined;
        field_9079: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_9080: Uint16Array | undefined;
        faceCount: number;
        field_9081: Int16Array | undefined;
        field_9082: Int16Array | undefined;
        field_9083: Int16Array | undefined;
        field_9084: Int8Array | undefined;
        field_9085: Int8Array | undefined;
        field_9086: number | undefined;
        field_9087: Uint16Array | undefined;
        field_9088: Uint16Array | undefined;
        field_9089: Int8Array | undefined;
        field_9090: number;
        faceMaterials: Uint16Array | undefined;
        field_9091: Int32Array | undefined;
        field_9092: Int16Array | undefined;
        field_9093: Uint8Array | undefined;
        field_9094: Uint8Array | undefined;
        field_9095: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_9096: number;
        field_9097: Int8Array | undefined;
        field_9098: Int16Array | undefined;
        field_9099: Int16Array | undefined;
        field_9100: Int16Array | undefined;
        field_9101: Int32Array | undefined;
        field_9102: Int32Array | undefined;
        field_9103: Int32Array | undefined;
        field_9104: Int8Array | undefined;
        field_9105: Int8Array | undefined;
        field_9106: Int8Array | undefined;
        field_9107: Int8Array | undefined;
        field_9108: Int8Array | undefined;
        field_9109: number;
        field_8987: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_9110: number; field_9112: number; field_9111: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_9113: { field_9114: number; field_9115: number }[] | undefined;
        billboard: { field_8962: number; field_9116: number; field_8964: number; field_9117: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_9073: number;
        vertexCount: number;
        field_9074: number;
        field_9075: Int32Array | undefined;
        field_9076: Int32Array | undefined;
        field_9077: Int32Array | undefined;
        field_9078: Int32Array | undefined;
        field_9079: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_9080: Uint16Array | undefined;
        faceCount: number;
        field_9081: Int16Array | undefined;
        field_9082: Int16Array | undefined;
        field_9083: Int16Array | undefined;
        field_9084: Int8Array | undefined;
        field_9085: Int8Array | undefined;
        field_9086: number | undefined;
        field_9087: Uint16Array | undefined;
        field_9088: Uint16Array | undefined;
        field_9089: Int8Array | undefined;
        field_9090: number;
        faceMaterials: Uint16Array | undefined;
        field_9091: Int32Array | undefined;
        field_9092: Int16Array | undefined;
        field_9093: Uint8Array | undefined;
        field_9094: Uint8Array | undefined;
        field_9095: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_9096: number;
        field_9097: Int8Array | undefined;
        field_9098: Int16Array | undefined;
        field_9099: Int16Array | undefined;
        field_9100: Int16Array | undefined;
        field_9101: Int32Array | undefined;
        field_9102: Int32Array | undefined;
        field_9103: Int32Array | undefined;
        field_9104: Int8Array | undefined;
        field_9105: Int8Array | undefined;
        field_9106: Int8Array | undefined;
        field_9107: Int8Array | undefined;
        field_9108: Int8Array | undefined;
        field_9109: number;
        field_8987: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_9110: number; field_9112: number; field_9111: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_9113: { field_9114: number; field_9115: number }[] | undefined;
        billboard: { field_8962: number; field_9116: number; field_8964: number; field_9117: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            field_9073: var1.field_9073,
            vertexCount: var1.vertexCount,
            field_9074: var1.field_9074,
            field_9075: var1.field_9075,
            field_9076: var1.field_9076,
            field_9077: var1.field_9077,
            field_9078: var1.field_9078,
            field_9079: var1.field_9079,
            vertexSource: var1.vertexSource,
            field_9080: var1.field_9080,
            faceCount: var1.faceCount,
            field_9081: var1.field_9081,
            field_9082: var1.field_9082,
            field_9083: var1.field_9083,
            field_9084: var1.field_9084,
            field_9085: var1.field_9085,
            field_9086: var1.field_9086,
            field_9087: var1.field_9087,
            field_9088: var1.field_9088,
            field_9089: var1.field_9089,
            field_9090: var1.field_9090,
            faceMaterials: var1.faceMaterials,
            field_9091: var1.field_9091,
            field_9092: var1.field_9092,
            field_9093: var1.field_9093,
            field_9094: var1.field_9094,
            field_9095: var1.field_9095,
            faceUVs: var1.faceUVs,
            field_9096: var1.field_9096,
            field_9097: var1.field_9097,
            field_9098: var1.field_9098,
            field_9099: var1.field_9099,
            field_9100: var1.field_9100,
            field_9101: var1.field_9101,
            field_9102: var1.field_9102,
            field_9103: var1.field_9103,
            field_9104: var1.field_9104,
            field_9105: var1.field_9105,
            field_9106: var1.field_9106,
            field_9107: var1.field_9107,
            field_9108: var1.field_9108,
            field_9109: var1.field_9109,
            field_8987: var1.field_8987,
            v: var1.v,
            particleEmitter: var1.particleEmitter,
            field_9113: var1.field_9113,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.field_9075!.buffer);
            arg1.push(var1.field_9076!.buffer);
            arg1.push(var1.field_9077!.buffer);
            if (var1.field_9078 !== undefined) {
                arg1.push(var1.field_9078.buffer);
            }
            if (var1.field_9079 !== undefined) {
                for (let var3 = 0; var3 < var1.field_9079.length; var3++) {
                    if (var1.field_9079[var3] !== undefined) {
                        arg1.push(var1.field_9079[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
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
            if (var1.field_9084 !== undefined) {
                arg1.push(var1.field_9084.buffer);
            }
            if (var1.field_9085 !== undefined) {
                arg1.push(var1.field_9085.buffer);
            }
            if (var1.field_9087 !== undefined) {
                arg1.push(var1.field_9087.buffer);
            }
            if (var1.field_9088 !== undefined) {
                arg1.push(var1.field_9088.buffer);
            }
            if (var1.field_9089 !== undefined) {
                arg1.push(var1.field_9089.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.field_9091 !== undefined) {
                arg1.push(var1.field_9091.buffer);
            }
            if (var1.field_9092 !== undefined) {
                arg1.push(var1.field_9092.buffer);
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
            if (var1.field_9103 !== undefined) {
                arg1.push(var1.field_9103.buffer);
            }
            if (var1.field_9104 !== undefined) {
                arg1.push(var1.field_9104.buffer);
            }
            if (var1.field_9105 !== undefined) {
                arg1.push(var1.field_9105.buffer);
            }
            if (var1.field_9106 !== undefined) {
                arg1.push(var1.field_9106.buffer);
            }
            if (var1.field_9107 !== undefined) {
                arg1.push(var1.field_9107.buffer);
            }
            if (var1.field_9108 !== undefined) {
                arg1.push(var1.field_9108.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 854 obf: g.fau._dsf
    serializeToPacket(arg0: {
        // 854 obf: g._lhh
        p1: (arg0: number) => void;

        // 854 obf: g._lhi
        p2: (arg0: number | undefined) => void;

        // 854 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 854 obf: g._loi
        getPos: () => number;

        // 854 obf: g._loj
        setPos: (arg0: number) => void;

        // 854 obf: g._loz
        p4: (arg0: number) => void;

        // 854 obf: g.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_9119);
        arg0.p1(this.field_9073);
        arg0.p2(this.vertexCount);
        arg0.p2(this.field_9074);
        arg0.pArrayBuffer(this.field_9075!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_9076!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_9077!.buffer, 0, this.vertexCount * 4);
        this.method_6961(arg0, this.field_9078);
        if (this.field_9079 !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.field_9079.length; var3++) {
                if (this.field_9079[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.field_9079[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.field_9079[var3].buffer, 0, this.field_9079[var3].buffer.byteLength);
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
        this.method_6961(arg0, this.vertexSource);
        this.method_6961(arg0, this.field_9080);
        arg0.p2(this.faceCount);
        this.method_6961(arg0, this.field_9081);
        this.method_6961(arg0, this.field_9082);
        this.method_6961(arg0, this.field_9083);
        this.method_6961(arg0, this.field_9084);
        this.method_6961(arg0, this.field_9085);
        arg0.p2(this.field_9086);
        this.method_6961(arg0, this.field_9087);
        this.method_6961(arg0, this.field_9088);
        this.method_6961(arg0, this.field_9089);
        arg0.p2(this.field_9090);
        this.method_6961(arg0, this.faceMaterials);
        this.method_6961(arg0, this.field_9091);
        this.method_6961(arg0, this.field_9092);
        this.method_6961(arg0, this.field_9093);
        this.method_6961(arg0, this.field_9094);
        this.method_6961(arg0, this.field_9095);
        this.method_6961(arg0, this.faceUVs);
        arg0.p2(this.field_9096);
        this.method_6961(arg0, this.field_9097);
        this.method_6961(arg0, this.field_9098);
        this.method_6961(arg0, this.field_9099);
        this.method_6961(arg0, this.field_9100);
        this.method_6961(arg0, this.field_9101);
        this.method_6961(arg0, this.field_9102);
        this.method_6961(arg0, this.field_9103);
        this.method_6961(arg0, this.field_9104);
        this.method_6961(arg0, this.field_9105);
        this.method_6961(arg0, this.field_9106);
        this.method_6961(arg0, this.field_9107);
        this.method_6961(arg0, this.field_9108);
        arg0.p2(this.field_9109);
        this.method_6961(arg0, this.field_8987);
        this.method_6961(arg0, this.v);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 854 obf: g._pho
                    field_9110: number;
                    // 854 obf: g._php
                    field_9111: number;
                    // 854 obf: g._cbl
                    vertexA: number;
                    // 854 obf: g._cbm
                    vertexB: number;
                    // 854 obf: g._cbn
                    vertexC: number;
                    // 854 obf: g._phq
                    field_9112: number;
                    // 854 obf: g._phs
                    field_9114: number;
                    // 854 obf: g._phu
                    field_9115: number;
                };
                arg0.p2(var6.field_9110);
                arg0.p2(var6.field_9111);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_9112);
            }
        } else {
            arg0.p2(0);
        }
        if (this.field_9113 !== undefined) {
            arg0.p2(this.field_9113.length);
            for (let var7 = 0; var7 < this.field_9113.length; var7++) {
                const var8 = this.field_9113[var7] as {
                    // 854 obf: g._pho
                    field_9110: number;
                    // 854 obf: g._php
                    field_9111: number;
                    // 854 obf: g._cbl
                    vertexA: number;
                    // 854 obf: g._cbm
                    vertexB: number;
                    // 854 obf: g._cbn
                    vertexC: number;
                    // 854 obf: g._phq
                    field_9112: number;
                    // 854 obf: g._phs
                    field_9114: number;
                    // 854 obf: g._phu
                    field_9115: number;
                };
                arg0.p2(var8.field_9114);
                arg0.p2(var8.field_9115);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_8962);
                arg0.p2(var10.field_9116);
                arg0.p2(var10.field_9117);
                arg0.p2(var10.field_8964);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 854 obf: g.fau._pkx
    method_6961(
        arg0: {
            // 854 obf: g._lhh
            p1: (arg0: number) => void;

            // 854 obf: g._loz
            p4: (arg0: number) => void;

            // 854 obf: g._lpe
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

    // 854 obf: g.fau._pkz
    method_6962<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 854 obf: g._lpi
            g1: () => number;

            // 854 obf: g._lpp
            g4: () => number;

            // 854 obf: g._lpw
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

    // 854 obf: g.fau._pla
    clone(): Model {
        let var1:
            { field_9110: number; field_9111: number; vertexA: number; vertexB: number; vertexC: number; field_9112: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_9110: number;
                field_9111: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9112: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 854 obf: g._pho
                    field_9110: number;
                    // 854 obf: g._php
                    field_9111: number;
                    // 854 obf: g._cbl
                    vertexA: number;
                    // 854 obf: g._cbm
                    vertexB: number;
                    // 854 obf: g._cbn
                    vertexC: number;
                    // 854 obf: g._phq
                    field_9112: number;
                    // 854 obf: g._phs
                    field_9114: number;
                    // 854 obf: g._phu
                    field_9115: number;
                };
                var1[var2] = {
                    field_9110: var3.field_9110,
                    field_9111: var3.field_9111,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_9112: var3.field_9112
                };
            }
        }
        let var4: { field_9114: number; field_9115: number }[] | undefined;
        if (this.field_9113 !== undefined) {
            var4 = new Array<{ field_9114: number; field_9115: number }>(this.field_9113.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.field_9113[var5] as {
                    // 854 obf: g._pho
                    field_9110: number;
                    // 854 obf: g._php
                    field_9111: number;
                    // 854 obf: g._cbl
                    vertexA: number;
                    // 854 obf: g._cbm
                    vertexB: number;
                    // 854 obf: g._cbn
                    vertexC: number;
                    // 854 obf: g._phq
                    field_9112: number;
                    // 854 obf: g._phs
                    field_9114: number;
                    // 854 obf: g._phu
                    field_9115: number;
                };
                var4[var5] = {
                    field_9114: var6.field_9114,
                    field_9115: var6.field_9115
                };
            }
        }
        let var7: { field_8962: number; field_9116: number; field_9117: number | undefined; field_8964: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_8962: number; field_9116: number; field_9117: number | undefined; field_8964: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_8962: var9.field_8962,
                    field_9116: var9.field_9116,
                    field_9117: var9.field_9117,
                    field_8964: var9.field_8964
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.field_9079 !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.field_9079.length; var11++) {
                if (this.field_9079[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.field_9079[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                field_9073: this.field_9073,
                vertexCount: this.vertexCount,
                field_9074: this.field_9074,
                field_9075: new Int32Array(this.field_9075!.buffer.slice(0)),
                field_9076: new Int32Array(this.field_9076!.buffer.slice(0)),
                field_9077: new Int32Array(this.field_9077!.buffer.slice(0)),
                field_9078: this.field_9078 === undefined ? undefined : new Int32Array(this.field_9078.buffer.slice(0)),
                field_9079: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                field_9080: this.field_9080 === undefined ? undefined : new Uint16Array(this.field_9080.buffer.slice(0)),
                faceCount: this.faceCount,
                field_9081: this.field_9081 === undefined ? undefined : new Int16Array(this.field_9081.buffer.slice(0)),
                field_9082: this.field_9082 === undefined ? undefined : new Int16Array(this.field_9082.buffer.slice(0)),
                field_9083: this.field_9083 === undefined ? undefined : new Int16Array(this.field_9083.buffer.slice(0)),
                field_9084: this.field_9084 === undefined ? undefined : new Int8Array(this.field_9084.buffer.slice(0)),
                field_9085: this.field_9085 === undefined ? undefined : new Int8Array(this.field_9085.buffer.slice(0)),
                field_9086: this.field_9086,
                field_9087: this.field_9087 === undefined ? undefined : new Uint16Array(this.field_9087.buffer.slice(0)),
                field_9088: this.field_9088 === undefined ? undefined : new Uint16Array(this.field_9088.buffer.slice(0)),
                field_9089: this.field_9089 === undefined ? undefined : new Int8Array(this.field_9089.buffer.slice(0)),
                field_9090: this.field_9090,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                field_9091: this.field_9091 === undefined ? undefined : new Int32Array(this.field_9091.buffer.slice(0)),
                field_9092: this.field_9092 === undefined ? undefined : new Int16Array(this.field_9092.buffer.slice(0)),
                field_9093: this.field_9093 === undefined ? undefined : new Uint8Array(this.field_9093.buffer.slice(0)),
                field_9094: this.field_9094 === undefined ? undefined : new Uint8Array(this.field_9094.buffer.slice(0)),
                field_9095: this.field_9095 === undefined ? undefined : new Uint8Array(this.field_9095.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_9096: this.field_9096,
                field_9097: this.field_9097 === undefined ? undefined : new Int8Array(this.field_9097.buffer.slice(0)),
                field_9098: this.field_9098 === undefined ? undefined : new Int16Array(this.field_9098.buffer.slice(0)),
                field_9099: this.field_9099 === undefined ? undefined : new Int16Array(this.field_9099.buffer.slice(0)),
                field_9100: this.field_9100 === undefined ? undefined : new Int16Array(this.field_9100.buffer.slice(0)),
                field_9101: this.field_9101 === undefined ? undefined : new Int32Array(this.field_9101.buffer.slice(0)),
                field_9102: this.field_9102 === undefined ? undefined : new Int32Array(this.field_9102.buffer.slice(0)),
                field_9103: this.field_9103 === undefined ? undefined : new Int32Array(this.field_9103.buffer.slice(0)),
                field_9104: this.field_9104 === undefined ? undefined : new Int8Array(this.field_9104.buffer.slice(0)),
                field_9105: this.field_9105 === undefined ? undefined : new Int8Array(this.field_9105.buffer.slice(0)),
                field_9106: this.field_9106 === undefined ? undefined : new Int8Array(this.field_9106.buffer.slice(0)),
                field_9107: this.field_9107 === undefined ? undefined : new Int8Array(this.field_9107.buffer.slice(0)),
                field_9108: this.field_9108 === undefined ? undefined : new Int8Array(this.field_9108.buffer.slice(0)),
                field_9109: this.field_9109,
                field_8987: this.field_8987 === undefined ? undefined : new Float32Array(this.field_8987.buffer.slice(0)),
                v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
                particleEmitter: var1,
                field_9113: var4,
                billboard: var7
            }
        );
    }

    // 854 obf: g.fau._gmk
    method_6879(arg0: {
        // 854 obf: g._bhw
        method_6785: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_9744) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_6785(this.billboard[var6].field_8962);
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

    // 854 obf: g.fau.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9075![var1] += arg0[0];
            this.field_9076![var1] += arg0[1];
            this.field_9077![var1] += arg0[2];
        }
        method_7265.call(this);
    }

    // 854 obf: g.fau.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.field_9075![var3] * var2 - this.field_9076![var3] * var1) >> Trig.field_8713;
                this.field_9076![var3] = (this.field_9076![var3] * var2 + this.field_9075![var3] * var1) >> Trig.field_8713;
                this.field_9075![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.field_9076![var7] * var6 + this.field_9077![var7] * var5) >> Trig.field_8713;
                this.field_9077![var7] = (this.field_9077![var7] * var6 - this.field_9076![var7] * var5) >> Trig.field_8713;
                this.field_9076![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.field_9077![var11] * var9 + this.field_9075![var11] * var10) >> Trig.field_8713;
                this.field_9077![var11] = (this.field_9077![var11] * var10 - this.field_9075![var11] * var9) >> Trig.field_8713;
                this.field_9075![var11] = var12;
            }
        }
    }

    // 854 obf: g.fau._plb
    method_6963(arg0: number): undefined;
    method_6963(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9075![var1] <<= arg0;
            this.field_9076![var1] <<= arg0;
            this.field_9077![var1] <<= arg0;
        }
        if (this.field_9096 > 0) {
            if (this.field_9101 !== undefined) {
                for (let var2 = 0; var2 < this.field_9101.length; var2++) {
                    this.field_9101[var2] <<= arg0;
                    this.field_9102![var2] <<= arg0;
                    if (this.field_9097![var2] !== 1) {
                        this.field_9103![var2] <<= arg0;
                    }
                }
            }
        }
        method_7265.call(this);
    }

    // 854 obf: g.fau.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9075![var1] *= arg0;
            this.field_9076![var1] *= arg1;
            this.field_9077![var1] *= arg2;
        }
        if (this.field_9096 > 0) {
            if (this.field_9101 !== undefined) {
                for (let var2 = 0; var2 < this.field_9101.length; var2++) {
                    this.field_9101[var2] *= arg0;
                    this.field_9102![var2] *= arg1;
                    if (this.field_9097![var2] !== 1) {
                        this.field_9103![var2] *= arg2;
                    }
                }
            }
        }
        method_7265.call(this);
    }

    // 854 obf: g.fau._plc
    method_6964(): void;
    method_6964(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9077![var1] = -this.field_9077![var1];
        }
        const var2 = this.field_9082;
        this.field_9082 = this.field_9083;
        this.field_9083 = var2;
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
        method_7265.call(this);
    }

    // 854 obf: g.fau._ple
    method_6965(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_6965(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_9088![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.field_9088![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7265.call(this);
        }
    }

    // 854 obf: g.fau._plg
    method_6966(arg0: number, arg1: number): void;
    method_6966(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_9088![var2];
            if (var3 === arg0) {
                this.field_9088![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_7265.call(this);
        }
    }

    // 854 obf: g.fau._pli
    method_6967(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_6967(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_9744;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7265.call(this);
        }
    }

    // 854 obf: g.fau._plk
    method_6968(arg0: number): void;
    method_6968(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.field_9088![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.field_9088![var1] = (var2 & -128) | var3;
        }
        this.field_9090 = arg0;
        method_7265.call(this);
    }

    // 854 obf: g.fau._pln
    method_6969(): undefined {
        if (this.field_9078 === undefined || this.field_9079 !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.field_9074;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.field_9078[var4];
            if (var5 !== field_9741) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.field_9079 = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.field_9079[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.field_9078[var7];
            if (var8 !== field_9741) {
                this.field_9079[var8][var1[var8]++] = var7;
            }
        }
    }

    // 854 obf: g.fau._glq
    method_6803(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.fau.v
method_7265 = function initializeModel(this: Model): void {
    this.field_9118 = field_9740++;
};

// 854 obf: g.fau.K
method_7266 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_8955) {
        throw new Error('2762 ' + var11);
    }
    this.field_9120 = var4.g1();
    this.field_9073 = var4.g1();
    var4.setPos(arg0!.getSize() - field_9763);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.field_9096 = var4.g2();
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
    if (this.field_9096 > 0) {
        this.field_9097 = new Int8Array(this.field_9096);
        var4.setPos(field_9762);
        for (let var35 = 0; var35 < this.field_9096; var35++) {
            const var36 = (this.field_9097[var35] = var4.g1s());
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
    let var37 = field_9762 + this.field_9096;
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
    if (this.field_9073 === 14) {
        var54 = 7;
    } else if (this.field_9073 >= 15) {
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
        var64.pos = arg0!.getSize() - field_9763 - 1;
        var64.pos -= var64.g1() - 1;
        this.field_9109 = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.field_9109 * 2;
    }
    this.field_9075 = new Int32Array(this.vertexCount);
    this.field_9076 = new Int32Array(this.vertexCount);
    this.field_9077 = new Int32Array(this.vertexCount);
    this.field_9081 = new Int16Array(this.faceCount);
    this.field_9082 = new Int16Array(this.faceCount);
    this.field_9083 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.field_9078 = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.field_9084 = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.field_9085 = new Int8Array(this.faceCount);
    } else {
        this.field_9086 = var20;
    }
    if (var21) {
        this.field_9089 = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.field_9091 = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.field_9096 > 0 || this.field_9109 > 0) {
            this.field_9087 = new Uint16Array(this.faceCount);
        }
    }
    this.field_9088 = new Uint16Array(this.faceCount);
    if (this.field_9096 > 0) {
        this.field_9098 = new Int16Array(this.field_9096);
        this.field_9099 = new Int16Array(this.field_9096);
        this.field_9100 = new Int16Array(this.field_9096);
        if (var33 > 0) {
            this.field_9101 = new Int32Array(this.field_9096);
            this.field_9102 = new Int32Array(this.field_9096);
            this.field_9103 = new Int32Array(this.field_9096);
            this.field_9107 = new Int8Array(this.field_9096);
            this.field_9108 = new Int8Array(this.field_9096);
            this.field_9104 = new Int8Array(this.field_9096);
        }
        if (var34 > 0) {
            this.field_9105 = new Int8Array(this.field_9096);
            this.field_9106 = new Int8Array(this.field_9096);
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
        var67 = this.field_9075[var70] = var67 + var72;
        var68 = this.field_9076[var70] = var68 + var73;
        var69 = this.field_9077[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.field_9078![var70] = var8.gSmart1or2null();
            } else {
                this.field_9078![var70] = var8.g1();
                if (this.field_9078![var70] === 255) {
                    this.field_9078![var70] = field_9741;
                }
            }
        }
    }
    if (this.field_9109 > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.field_9080 = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.field_9080[var2] = var3;
            var3 += var4.g1();
        }
        this.field_9093 = new Uint8Array(this.faceCount);
        this.field_9094 = new Uint8Array(this.faceCount);
        this.field_9095 = new Uint8Array(this.faceCount);
        this.field_8987 = new Float32Array(this.field_9109);
        this.v = new Float32Array(this.field_9109);
        for (var2 = 0; var2 < this.field_9109; ++var2) {
            this.field_8987[var2] = var5.g2s() / 4096;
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
        this.field_9088[var75] = var4.g2();
        if (var13) {
            this.field_9084![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.field_9085![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.field_9089![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.field_9091![var75] = var8.gSmart1or2null();
            } else {
                this.field_9091![var75] = var8.g1();
                if (this.field_9091![var75] === 255) {
                    this.field_9091![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.field_9087 !== undefined) {
            if (this.faceMaterials![var75] !== field_9744) {
                if (this.field_9073 >= 16) {
                    this.field_9087[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.field_9087[var75] = var10.g1() - 1;
                }
            } else {
                this.field_9087[var75] = field_9745;
            }
        }
    }
    this.field_9074 = -1;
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
            this.field_9081[var83] = var79;
            this.field_9082[var83] = var80;
            this.field_9083[var83] = var81;
            if (var79 > this.field_9074) {
                this.field_9074 = var79;
            }
            if (var80 > this.field_9074) {
                this.field_9074 = var80;
            }
            if (var81 > this.field_9074) {
                this.field_9074 = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9081[var83] = var79;
            this.field_9082[var83] = var80;
            this.field_9083[var83] = var81;
            if (var81 > this.field_9074) {
                this.field_9074 = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9081[var83] = var79;
            this.field_9082[var83] = var80;
            this.field_9083[var83] = var81;
            if (var81 > this.field_9074) {
                this.field_9074 = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9081[var83] = var79;
            this.field_9082[var83] = var80;
            this.field_9083[var83] = var81;
            if (var81 > this.field_9074) {
                this.field_9074 = var81;
            }
        }

        if (this.field_9109 > 0) {
            if ((var84 & 8) !== 0) {
                this.field_9093![var83] = var6.g1();
                this.field_9094![var83] = var6.g1();
                this.field_9095![var83] = var6.g1();
            }
        }
    }
    this.field_9074++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.field_9096; var87++) {
        const var88 = this.field_9097![var87];
        if (var88 === 0) {
            this.field_9098![var87] = var4.g2s();
            this.field_9099![var87] = var4.g2s();
            this.field_9100![var87] = var4.g2s();
        } else {
            this.field_9098![var87] = var5.g2s();
            this.field_9099![var87] = var5.g2s();
            this.field_9100![var87] = var5.g2s();
            if (this.field_9073 < 15) {
                this.field_9101![var87] = var6.g2();
                if (this.field_9073 < 14) {
                    this.field_9102![var87] = var6.g2();
                } else {
                    this.field_9102![var87] = var6.g3();
                }
                this.field_9103![var87] = var6.g2();
            } else {
                this.field_9101![var87] = var6.g3();
                this.field_9102![var87] = var6.g3();
                this.field_9103![var87] = var6.g3();
            }
            this.field_9107![var87] = var7.g1();
            this.field_9108![var87] = var8.g1s();
            this.field_9104![var87] = var9.g1s();
            if (var88 === 2) {
                this.field_9105![var87] = var9.g1s();
                this.field_9106![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_9110: number;
                field_9112: number;
                field_9111: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.field_9085![var92];
                }
                this.particleEmitter[var90] = {
                    field_9110: var91,
                    field_9111: var92,
                    vertexA: this.field_9081[var92],
                    vertexB: this.field_9082[var92],
                    vertexC: this.field_9083[var92],
                    field_9112: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.field_9113 = new Array<{ field_9114: number; field_9115: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.field_9113[var95] = {
                    field_9114: var96,
                    field_9115: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_8962: number; field_9116: number; field_8964: number; field_9117: number | undefined }>(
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
                    field_8962: var100,
                    field_9116: var101,
                    field_9117: var1,
                    field_8964: var102
                };
            }
        }
    }
};

// 854 obf: g.fau.k
method_7267 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6929: () => number;
              field_9109: number;
              method_6872: () => number;
              method_6930: () => number;
              method_6780: () => number;
              method_6931: () => unknown;
              method_6794: () => unknown;
              method_6932: () => number;
              method_6933: () => unknown;
              method_6934: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6935: () => number | boolean;
              vertexCount: number;
              method_6865: (arg0: number) => number;
              method_6866: (arg0: number) => number;
              method_6869: (arg0: number) => number;
              method_6871: (arg0: number) => number;
              faceCount: number;
              field_9081: number[];
              field_9082: number[];
              field_9083: number[];
              field_9075: number[];
              field_9076: number[];
              field_9077: number[];
              field_9080: number[];
              field_8987: number[];
              v: number[];
              field_9078: number[];
              method_6936: (arg0: number) => number;
              method_6795: (arg0: number) => number;
              method_6937: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6788: (arg0: number) => unknown;
              field_9093: number[];
              field_9094: number[];
              field_9095: number[];
              method_6938: (arg0: number) => number;
              method_6873: (arg0: number) => number;
              method_6939: (arg0: number, arg1: number) => number;
              method_6940: (arg0: number) => number;
              method_6941: (arg0: number) => number;
              method_6942: (arg0: number) => number;
              field_9087: number[];
              method_6943: (arg0: number) => number;
              method_6944: (arg0: number) => unknown;
              method_6945: (arg0: number) => unknown;
              method_6946: (arg0: number) => unknown;
              method_6947: (arg0: number) => number;
              method_6948: (arg0: number) => number;
              method_6949: (arg0: number) => number;
              method_6950: (arg0: number) => number;
              method_6951: (arg0: number) => number;
              method_6952: (arg0: number) => number;
              method_6953: (arg0: number) => number;
              method_6954: (arg0: number) => number;
              method_6804: (arg0: unknown) => number;
              method_6805: (arg0: unknown) => number;
              method_6806: (arg0: unknown) => number;
              method_6787: (arg0: unknown) => number;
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
    this.field_9086 = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._pit
            method_6929: () => number;
            // 854 obf: g._phm
            field_9109: number;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjv
            method_6930: () => number;

            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pig
            method_6931: () => unknown;

            // 854 obf: g._gmu
            method_6794: () => unknown;

            // 854 obf: g._pik
            method_6932: () => number;

            // 854 obf: g._piq
            method_6933: () => unknown;

            // 854 obf: g._pim
            method_6934: () => unknown;

            // 854 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 854 obf: g._pis
            method_6935: () => number | boolean;
            // 854 obf: g._pff
            vertexCount: number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number;
            // 854 obf: g._cab
            faceCount: number;
            // 854 obf: g._pfq
            field_9081: number[];
            // 854 obf: g._pfr
            field_9082: number[];
            // 854 obf: g._pfs
            field_9083: number[];
            // 854 obf: g._pfj
            field_9075: number[];
            // 854 obf: g._pfl
            field_9076: number[];
            // 854 obf: g._pfm
            field_9077: number[];
            // 854 obf: g._pfp
            field_9080: number[];
            // 854 obf: g._gmc
            field_8987: number[];
            // 854 obf: g._gmd
            v: number[];
            // 854 obf: g._pfn
            field_9078: number[];

            // 854 obf: g._pih
            method_6936: (arg0: number) => number;

            // 854 obf: g._pii
            method_6795: (arg0: number) => number;

            // 854 obf: g._pir
            method_6937: (arg0: number) => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => unknown;
            // 854 obf: g._pgj
            field_9093: number[];
            // 854 obf: g._pgl
            field_9094: number[];
            // 854 obf: g._pgn
            field_9095: number[];

            // 854 obf: g._pio
            method_6938: (arg0: number) => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjs
            method_6939: (arg0: number, arg1: number) => number;

            // 854 obf: g._pjq
            method_6940: (arg0: number) => number;

            // 854 obf: g._pjx
            method_6941: (arg0: number) => number;

            // 854 obf: g._pjz
            method_6942: (arg0: number) => number;
            // 854 obf: g._pga
            field_9087: number[];

            // 854 obf: g._piv
            method_6943: (arg0: number) => number;

            // 854 obf: g._pix
            method_6944: (arg0: number) => unknown;

            // 854 obf: g._piy
            method_6945: (arg0: number) => unknown;

            // 854 obf: g._piz
            method_6946: (arg0: number) => unknown;

            // 854 obf: g._pja
            method_6947: (arg0: number) => number;

            // 854 obf: g._pjc
            method_6948: (arg0: number) => number;

            // 854 obf: g._pje
            method_6949: (arg0: number) => number;

            // 854 obf: g._pjk
            method_6950: (arg0: number) => number;

            // 854 obf: g._pjm
            method_6951: (arg0: number) => number;

            // 854 obf: g._pjg
            method_6952: (arg0: number) => number;

            // 854 obf: g._pji
            method_6953: (arg0: number) => number;

            // 854 obf: g._pjj
            method_6954: (arg0: number) => number;

            // 854 obf: g._gll
            method_6804: (arg0: unknown) => number;

            // 854 obf: g._gln
            method_6805: (arg0: unknown) => number;

            // 854 obf: g._glp
            method_6806: (arg0: unknown) => number;

            // 854 obf: g._bhz
            method_6787: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.field_9096 += var12.method_6929();
            this.field_9109 += var12.field_9109;
            var8 += var12.method_6872();
            var9 += var12.method_6930();
            var10 += var12.method_6780();
            var2 = +var2 | +(var12.method_6931() as number);
            if (var12.method_6794()) {
                var3 = true;
            } else {
                if (this.field_9086 === undefined) {
                    this.field_9086 = var12.method_6932();
                }
                if (this.field_9086 !== var12.method_6932()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_6933() as number);
            var5 = +var5 | +(var12.method_6934() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_6935();
        }
    }
    this.field_9075 = new Int32Array(this.vertexCount);
    this.field_9076 = new Int32Array(this.vertexCount);
    this.field_9077 = new Int32Array(this.vertexCount);
    this.field_9078 = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.field_9081 = new Int16Array(this.faceCount);
    this.field_9082 = new Int16Array(this.faceCount);
    this.field_9083 = new Int16Array(this.faceCount);
    if (var2) {
        this.field_9084 = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.field_9085 = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.field_9089 = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.field_9087 = new Uint16Array(this.faceCount);
    }
    this.field_9088 = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
        this.field_9091 = new Int32Array(this.faceCount);
    }
    this.field_9092 = new Int16Array(this.faceCount);
    if (this.field_9096 > 0) {
        this.field_9097 = new Int8Array(this.field_9096);
        this.field_9098 = new Int16Array(this.field_9096);
        this.field_9099 = new Int16Array(this.field_9096);
        this.field_9100 = new Int16Array(this.field_9096);
        this.field_9101 = new Int32Array(this.field_9096);
        this.field_9102 = new Int32Array(this.field_9096);
        this.field_9103 = new Int32Array(this.field_9096);
        this.field_9107 = new Int8Array(this.field_9096);
        this.field_9108 = new Int8Array(this.field_9096);
        this.field_9104 = new Int8Array(this.field_9096);
        this.field_9105 = new Int8Array(this.field_9096);
        this.field_9106 = new Int8Array(this.field_9096);
    }
    if (var10 > 0) {
        this.billboard = new Array<{ field_8962: number; field_9116: number; field_8964: number; field_9117: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_9110: number;
            field_9112: number;
            field_9111: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.field_9113 = new Array<{ field_9114: number; field_9115: number }>(var9);
    }
    if (this.field_9109 > 0) {
        this.field_8987 = new Float32Array(this.field_9109);
        this.v = new Float32Array(this.field_9109);
        this.field_9080 = new Uint16Array(this.vertexCount);
        this.field_9093 = new Uint8Array(this.faceCount);
        this.field_9094 = new Uint8Array(this.faceCount);
        this.field_9095 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.field_9109);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.field_9096 = 0;
    this.field_9109 = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._pit
            method_6929: () => number;
            // 854 obf: g._phm
            field_9109: number;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjv
            method_6930: () => number;

            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pig
            method_6931: () => unknown;

            // 854 obf: g._gmu
            method_6794: () => unknown;

            // 854 obf: g._pik
            method_6932: () => number;

            // 854 obf: g._piq
            method_6933: () => unknown;

            // 854 obf: g._pim
            method_6934: () => unknown;

            // 854 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 854 obf: g._pis
            method_6935: () => number | boolean;
            // 854 obf: g._pff
            vertexCount: number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number;
            // 854 obf: g._cab
            faceCount: number;
            // 854 obf: g._pfq
            field_9081: number[];
            // 854 obf: g._pfr
            field_9082: number[];
            // 854 obf: g._pfs
            field_9083: number[];
            // 854 obf: g._pfj
            field_9075: number[];
            // 854 obf: g._pfl
            field_9076: number[];
            // 854 obf: g._pfm
            field_9077: number[];
            // 854 obf: g._pfp
            field_9080: number[];
            // 854 obf: g._gmc
            field_8987: number[];
            // 854 obf: g._gmd
            v: number[];
            // 854 obf: g._pfn
            field_9078: number[];

            // 854 obf: g._pih
            method_6936: (arg0: number) => number;

            // 854 obf: g._pii
            method_6795: (arg0: number) => number;

            // 854 obf: g._pir
            method_6937: (arg0: number) => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => unknown;
            // 854 obf: g._pgj
            field_9093: number[];
            // 854 obf: g._pgl
            field_9094: number[];
            // 854 obf: g._pgn
            field_9095: number[];

            // 854 obf: g._pio
            method_6938: (arg0: number) => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjs
            method_6939: (arg0: number, arg1: number) => number;

            // 854 obf: g._pjq
            method_6940: (arg0: number) => number;

            // 854 obf: g._pjx
            method_6941: (arg0: number) => number;

            // 854 obf: g._pjz
            method_6942: (arg0: number) => number;
            // 854 obf: g._pga
            field_9087: number[];

            // 854 obf: g._piv
            method_6943: (arg0: number) => number;

            // 854 obf: g._pix
            method_6944: (arg0: number) => unknown;

            // 854 obf: g._piy
            method_6945: (arg0: number) => unknown;

            // 854 obf: g._piz
            method_6946: (arg0: number) => unknown;

            // 854 obf: g._pja
            method_6947: (arg0: number) => number;

            // 854 obf: g._pjc
            method_6948: (arg0: number) => number;

            // 854 obf: g._pje
            method_6949: (arg0: number) => number;

            // 854 obf: g._pjk
            method_6950: (arg0: number) => number;

            // 854 obf: g._pjm
            method_6951: (arg0: number) => number;

            // 854 obf: g._pjg
            method_6952: (arg0: number) => number;

            // 854 obf: g._pji
            method_6953: (arg0: number) => number;

            // 854 obf: g._pjj
            method_6954: (arg0: number) => number;

            // 854 obf: g._gll
            method_6804: (arg0: unknown) => number;

            // 854 obf: g._gln
            method_6805: (arg0: unknown) => number;

            // 854 obf: g._glp
            method_6806: (arg0: unknown) => number;

            // 854 obf: g._bhz
            method_6787: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_6780();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_8962: var20.method_6865(var23),
                    field_9116: var20.method_6866(var23) + this.faceCount,
                    field_9117: var20.method_6869(var23),
                    field_8964: var20.method_6871(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.field_9081[var24];
                var17[1] = var20.field_9082[var24];
                var17[2] = var20.field_9083[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.field_9075[var26];
                    const var28 = var20.field_9076[var26];
                    const var29 = var20.field_9077[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.field_9075[var1] && var28 == this.field_9076[var1] && var29 == this.field_9077[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.field_9109 > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.field_9080[var26 + 1] : var20.field_9109) - var20.field_9080[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.field_8987![this.field_9109] = var20.field_8987[var20.field_9080[var26] + var31];
                            this.v![this.field_9109] = var20.v[var20.field_9080[var26] + var31];
                            var14[this.field_9109] = (var1 << 16) | (var13[var1] + var31);
                            this.field_9109++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.field_9075[this.vertexCount] = var27;
                        this.field_9076[this.vertexCount] = var28;
                        this.field_9077[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.field_9078[this.vertexCount] = var20.field_9078 != null ? var20.field_9078[var26] : field_9741;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_6931()) {
                        this.field_9084![this.faceCount] = var20.method_6936(var33);
                    }
                }
                if (var3) {
                    if (var20.method_6794()) {
                        this.field_9085![this.faceCount] = var20.method_6795(var33);
                    } else {
                        this.field_9085![this.faceCount] = var20.method_6932();
                    }
                }
                if (var4) {
                    if (var20.method_6933()) {
                        this.field_9089![this.faceCount] = var20.method_6937(var33);
                    } else {
                        this.field_9089![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_9744;
                    }
                }
                if (var7) {
                    if (var20.method_6935() && var20.method_6788(var33) !== undefined) {
                        this.field_9091![this.faceCount] = var20.method_6788(var33) as number;
                    } else {
                        this.field_9091![this.faceCount] = field_9742;
                    }
                }
                if (var20.field_9109 > 0) {
                    this.field_9093![this.faceCount] = var20.field_9093[var33] + var16[var20.field_9081[var33]];
                    this.field_9094![this.faceCount] = var20.field_9094[var33] + var16[var20.field_9082[var33]];
                    this.field_9095![this.faceCount] = var20.field_9095[var33] + var16[var20.field_9083[var33]];
                }
                this.field_9081[this.faceCount] = var15[var20.field_9081[var33]];
                this.field_9082[this.faceCount] = var15[var20.field_9082[var33]];
                this.field_9083[this.faceCount] = var15[var20.field_9083[var33]];
                this.field_9092[this.faceCount] = var19;
                this.field_9088[this.faceCount] = var20.method_6938(var33);
                this.faceCount++;
            }
            const var34 = var20.method_6872();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_9110: number; field_9112: number; field_9111: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_9110: number; vertexA: number; vertexB: number; vertexC: number; field_9112: number }) = {
                    field_9110: var20.method_6873(var35),
                    vertexA: var15[var20.method_6939(var35, 0)],
                    vertexB: var15[var20.method_6939(var35, 1)],
                    vertexC: var15[var20.method_6939(var35, 2)],
                    field_9112: var20.method_6940(var35)
                };
                var8++;
            }
            const var36 = var20.method_6930();
            for (let var37 = 0; var37 < var36; var37++) {
                this.field_9113![var9] = {
                    field_9114: var20.method_6941(var37),
                    field_9115: var15[var20.method_6942(var37)]
                };
                var9++;
            }
        }
    }
    if (this.field_9109 > 0) {
        (
            SortUtils.method_6927 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_6927
        )(var14, this.field_8987, this.v, 0, this.field_9109 - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.field_9080![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.field_9074 = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 854 obf: g._glj
            getVertexCount: () => number;

            // 854 obf: g._glw
            getFaceCount: () => number;

            // 854 obf: g._pit
            method_6929: () => number;
            // 854 obf: g._phm
            field_9109: number;

            // 854 obf: g._dmh
            method_6872: () => number;

            // 854 obf: g._pjv
            method_6930: () => number;

            // 854 obf: g._gmv
            method_6780: () => number;

            // 854 obf: g._pig
            method_6931: () => unknown;

            // 854 obf: g._gmu
            method_6794: () => unknown;

            // 854 obf: g._pik
            method_6932: () => number;

            // 854 obf: g._piq
            method_6933: () => unknown;

            // 854 obf: g._pim
            method_6934: () => unknown;

            // 854 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 854 obf: g._pis
            method_6935: () => number | boolean;
            // 854 obf: g._pff
            vertexCount: number;

            // 854 obf: g._pkb
            method_6865: (arg0: number) => number;

            // 854 obf: g._pkd
            method_6866: (arg0: number) => number;

            // 854 obf: g._pkl
            method_6869: (arg0: number) => number;

            // 854 obf: g._pkg
            method_6871: (arg0: number) => number;
            // 854 obf: g._cab
            faceCount: number;
            // 854 obf: g._pfq
            field_9081: number[];
            // 854 obf: g._pfr
            field_9082: number[];
            // 854 obf: g._pfs
            field_9083: number[];
            // 854 obf: g._pfj
            field_9075: number[];
            // 854 obf: g._pfl
            field_9076: number[];
            // 854 obf: g._pfm
            field_9077: number[];
            // 854 obf: g._pfp
            field_9080: number[];
            // 854 obf: g._gmc
            field_8987: number[];
            // 854 obf: g._gmd
            v: number[];
            // 854 obf: g._pfn
            field_9078: number[];

            // 854 obf: g._pih
            method_6936: (arg0: number) => number;

            // 854 obf: g._pii
            method_6795: (arg0: number) => number;

            // 854 obf: g._pir
            method_6937: (arg0: number) => number;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 854 obf: g._bib
            method_6788: (arg0: number) => unknown;
            // 854 obf: g._pgj
            field_9093: number[];
            // 854 obf: g._pgl
            field_9094: number[];
            // 854 obf: g._pgn
            field_9095: number[];

            // 854 obf: g._pio
            method_6938: (arg0: number) => number;

            // 854 obf: g._pjo
            method_6873: (arg0: number) => number;

            // 854 obf: g._pjs
            method_6939: (arg0: number, arg1: number) => number;

            // 854 obf: g._pjq
            method_6940: (arg0: number) => number;

            // 854 obf: g._pjx
            method_6941: (arg0: number) => number;

            // 854 obf: g._pjz
            method_6942: (arg0: number) => number;
            // 854 obf: g._pga
            field_9087: number[];

            // 854 obf: g._piv
            method_6943: (arg0: number) => number;

            // 854 obf: g._pix
            method_6944: (arg0: number) => unknown;

            // 854 obf: g._piy
            method_6945: (arg0: number) => unknown;

            // 854 obf: g._piz
            method_6946: (arg0: number) => unknown;

            // 854 obf: g._pja
            method_6947: (arg0: number) => number;

            // 854 obf: g._pjc
            method_6948: (arg0: number) => number;

            // 854 obf: g._pje
            method_6949: (arg0: number) => number;

            // 854 obf: g._pjk
            method_6950: (arg0: number) => number;

            // 854 obf: g._pjm
            method_6951: (arg0: number) => number;

            // 854 obf: g._pjg
            method_6952: (arg0: number) => number;

            // 854 obf: g._pji
            method_6953: (arg0: number) => number;

            // 854 obf: g._pjj
            method_6954: (arg0: number) => number;

            // 854 obf: g._gll
            method_6804: (arg0: unknown) => number;

            // 854 obf: g._gln
            method_6805: (arg0: unknown) => number;

            // 854 obf: g._glp
            method_6806: (arg0: unknown) => number;

            // 854 obf: g._bhz
            method_6787: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_6934() ? var43.field_9087[var45] : field_9745;
                    this.field_9087![var40++] = var46 !== field_9746 && var46 !== field_9745 ? var46 + this.field_9096 : var46;
                }
            }
            const var47 = var43.method_6929();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.field_9097![this.field_9096] = var43.method_6943(var48));
                if (var49 === 0) {
                    this.field_9098![this.field_9096] = method_7270.call(this, var43, var43.method_6944(var48), var42);
                    this.field_9099![this.field_9096] = method_7270.call(this, var43, var43.method_6945(var48), var42);
                    this.field_9100![this.field_9096] = method_7270.call(this, var43, var43.method_6946(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.field_9098![this.field_9096] = var43.method_6944(var48) as number;
                    this.field_9099![this.field_9096] = var43.method_6945(var48) as number;
                    this.field_9100![this.field_9096] = var43.method_6946(var48) as number;
                    this.field_9101![this.field_9096] = var43.method_6947(var48);
                    this.field_9102![this.field_9096] = var43.method_6948(var48);
                    this.field_9103![this.field_9096] = var43.method_6949(var48);
                    this.field_9107![this.field_9096] = var43.method_6950(var48);
                    this.field_9108![this.field_9096] = var43.method_6951(var48);
                    this.field_9104![this.field_9096] = var43.method_6952(var48);
                }
                if (var49 === 2) {
                    this.field_9105![this.field_9096] = var43.method_6953(var48);
                    this.field_9106![this.field_9096] = var43.method_6954(var48);
                }
                this.field_9096++;
            }
        }
    }
};

// 854 obf: g.fau.n
const method_7270 = function initializeModel(
    this: Model,
    arg0: {
        method_6804: (arg0: unknown) => number;
        method_6805: (arg0: unknown) => number;
        method_6806: (arg0: unknown) => number;
        method_6787: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_6804(arg1);
    const var2 = arg0.method_6805(arg1);
    const var3 = arg0.method_6806(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.field_9075![var4] && var2 === this.field_9076![var4] && var3 === this.field_9077![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.field_9075![this.vertexCount] = var1;
    this.field_9076![this.vertexCount] = var2;
    this.field_9077![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_6787(arg1);
    if (var5 === undefined) {
        var5 = field_9741;
    }
    this.field_9078![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 854 obf: g.fau.j
method_7268 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.field_9087 !== undefined) {
        const var2 = new Array<number>(this.field_9096);
        const var3 = new Array<number>(this.field_9096);
        const var4 = new Array<number>(this.field_9096);
        const var5 = new Array<number>(this.field_9096);
        const var6 = new Array<number>(this.field_9096);
        const var7 = new Array<number>(this.field_9096);
        for (let var8 = 0; var8 < this.field_9096; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.field_9087[var9] !== field_9746 && this.field_9087[var9] !== field_9745) {
                const var10 = this.field_9087[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.field_9081![var9];
                    } else if (var11 === 1) {
                        var1 = this.field_9082![var9];
                    } else {
                        var1 = this.field_9083![var9];
                    }

                    const var12 = this.field_9075![var1];
                    const var13 = -this.field_9076![var1];
                    const var14 = this.field_9077![var1];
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
        this.field_9121 = new Array<Float32Array>(this.field_9096);
        this.field_9122 = new Array<Float32Array>(this.field_9096);
        for (let var15 = 0; var15 < this.field_9096; var15++) {
            const var16 = this.field_9097![var15];
            if (var16 > 0) {
                this.field_9121[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.field_9101![var15];
                    if (var17 === 0) {
                        field_9755[0] = 1;
                        field_9755[2] = 1;
                    } else if (var17 > 0) {
                        field_9755[0] = 1;
                        field_9755[2] = var17 / 1024;
                    } else {
                        field_9755[2] = 1;
                        field_9755[0] = -var17 / 1024;
                    }

                    field_9755[1] = 64 / this.field_9102![var15];
                } else if (var16 === 2) {
                    field_9755[0] = 64 / this.field_9101![var15];
                    field_9755[1] = 64 / this.field_9102![var15];
                    field_9755[2] = 64 / this.field_9103![var15];
                } else {
                    field_9755[0] = this.field_9101![var15] / 1024;
                    field_9755[1] = this.field_9102![var15] / 1024;
                    field_9755[2] = this.field_9103![var15] / 1024;
                }

                const var18 = (this.field_9107![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_9759[0] = var19;
                field_9759[1] = 0;
                field_9759[2] = var20;
                field_9759[3] = 0;
                field_9759[4] = 1;
                field_9759[5] = 0;
                field_9759[6] = -var20;
                field_9759[7] = 0;
                field_9759[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.field_9099![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.field_9098![var15] * this.field_9098![var15] + this.field_9100![var15] * this.field_9100![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_9759, field_9760);
                } else {
                    if (var24 != 0) {
                        var21 = -this.field_9100![var15] / var24;
                        var22 = this.field_9098![var15] / var24;
                    }
                    field_9758[0] = var19 + var21 * var21 * var23;
                    field_9758[1] = var22 * var20;
                    field_9758[2] = var22 * var21 * var23;
                    field_9758[3] = -var22 * var20;
                    field_9758[4] = var19;
                    field_9758[5] = var21 * var20;
                    field_9758[6] = var21 * var22 * var23;
                    field_9758[7] = -var21 * var20;
                    field_9758[8] = var19 + var22 * var22 * var23;
                    field_9760[0] = field_9759[0] * field_9758[0] + field_9759[1] * field_9758[3] + field_9759[2] * field_9758[6];
                    field_9760[1] = field_9759[0] * field_9758[1] + field_9759[1] * field_9758[4] + field_9759[2] * field_9758[7];
                    field_9760[2] = field_9759[0] * field_9758[2] + field_9759[1] * field_9758[5] + field_9759[2] * field_9758[8];
                    field_9760[3] = field_9759[3] * field_9758[0] + field_9759[4] * field_9758[3] + field_9759[5] * field_9758[6];
                    field_9760[4] = field_9759[3] * field_9758[1] + field_9759[4] * field_9758[4] + field_9759[5] * field_9758[7];
                    field_9760[5] = field_9759[3] * field_9758[2] + field_9759[4] * field_9758[5] + field_9759[5] * field_9758[8];
                    field_9760[6] = field_9759[6] * field_9758[0] + field_9759[7] * field_9758[3] + field_9759[8] * field_9758[6];
                    field_9760[7] = field_9759[6] * field_9758[1] + field_9759[7] * field_9758[4] + field_9759[8] * field_9758[7];
                    field_9760[8] = field_9759[6] * field_9758[2] + field_9759[7] * field_9758[5] + field_9759[8] * field_9758[8];
                }
                field_9760[0] *= field_9755[0];
                field_9760[1] *= field_9755[0];
                field_9760[2] *= field_9755[0];
                field_9760[3] *= field_9755[1];
                field_9760[4] *= field_9755[1];
                field_9760[5] *= field_9755[1];
                field_9760[6] *= field_9755[2];
                field_9760[7] *= field_9755[2];
                field_9760[8] *= field_9755[2];
                mat3_.transpose(field_9760);
                this.field_9122[var15] = mat3_.toMat4(field_9760);
            }
        }
    }
};

// 854 obf: g.fau.E
method_7269 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_9744) {
            let var11 = field_9745;
            if (this.field_9087 !== undefined) {
                var11 = this.field_9087[var4];
            }
            if (var11 === field_9745) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_9746) {
                const var12 = this.field_9080![this.field_9081![var4]] + this.field_9093![var4];
                const var13 = this.field_9080![this.field_9082![var4]] + this.field_9094![var4];
                const var14 = this.field_9080![this.field_9083![var4]] + this.field_9095![var4];
                var5 = this.field_8987![var12];
                var6 = this.v![var12];
                var7 = this.field_8987![var13];
                var8 = this.v![var13];
                var9 = this.field_8987![var14];
                var10 = this.v![var14];
            } else {
                const var15 = this.field_9097![var11];
                if (var15 === 0) {
                    var1 = this.field_9081![var4];
                    var2 = this.field_9082![var4];
                    var3 = this.field_9083![var4];
                    const var16 = this.field_9098![var11];
                    const var17 = this.field_9099![var11];
                    const var18 = this.field_9100![var11];
                    const var19 = this.field_9075![var16];
                    const var20 = this.field_9076![var16];
                    const var21 = this.field_9077![var16];
                    const var22 = this.field_9075![var17] - var19;
                    const var23 = this.field_9076![var17] - var20;
                    const var24 = this.field_9077![var17] - var21;
                    const var25 = this.field_9075![var18] - var19;
                    const var26 = this.field_9076![var18] - var20;
                    const var27 = this.field_9077![var18] - var21;
                    const var28 = this.field_9075![var1] - var19;
                    const var29 = this.field_9076![var1] - var20;
                    const var30 = this.field_9077![var1] - var21;
                    const var31 = this.field_9075![var2] - var19;
                    const var32 = this.field_9076![var2] - var20;
                    const var33 = this.field_9077![var2] - var21;
                    const var34 = this.field_9075![var3] - var19;
                    const var35 = this.field_9076![var3] - var20;
                    const var36 = this.field_9077![var3] - var21;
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
                    var1 = this.field_9081![var4];
                    var2 = this.field_9082![var4];
                    var3 = this.field_9083![var4];
                    field_9748[0] = this.field_9075![var1];
                    field_9748[1] = -this.field_9076![var1];
                    field_9748[2] = this.field_9077![var1];
                    field_9749[0] = this.field_9075![var2];
                    field_9749[1] = -this.field_9076![var2];
                    field_9749[2] = this.field_9077![var2];
                    field_9750[0] = this.field_9075![var3];
                    field_9750[1] = -this.field_9076![var3];
                    field_9750[2] = this.field_9077![var3];
                    const var44 = this.field_9121![var11];
                    const var45 = this.field_9122![var11];
                    const var46 = this.field_9108![var11];
                    const var47 = this.field_9104![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.field_9103![var11] / 1024;
                        let var49: {
                            // 854 obf: g._gmc
                            field_8987: number;
                            // 854 obf: g._gmd
                            v: number;
                        } = method_7272(field_9748, var44, var45, var48, var46, var47);
                        var5 = var49.field_8987;
                        var6 = var49.v;
                        var49 = method_7272(field_9749, var44, var45, var48, var46, var47);
                        var7 = var49.field_8987;
                        var8 = var49.v;
                        var49 = method_7272(field_9750, var44, var45, var48, var46, var47);
                        var9 = var49.field_8987;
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
                        const var51 = this.field_9105![var11] / 256;
                        const var52 = this.field_9106![var11] / 256;
                        vec3.subtract(field_9749, field_9748, field_9751);
                        vec3.subtract(field_9750, field_9748, field_9752);
                        vec3.cross(field_9752, field_9751, field_9753);
                        mat4_.multiplyVec3(var45, field_9753, field_9754);
                        field_9755[0] = 1 / (64 / this.field_9101![var11]);
                        field_9755[1] = 1 / (64 / this.field_9102![var11]);
                        field_9755[2] = 1 / (64 / this.field_9103![var11]);
                        vec3.multiply(field_9754, field_9755);
                        const var53 = method_7273(field_9754);
                        let var54: {
                            // 854 obf: g._gmc
                            field_8987: number;
                            // 854 obf: g._gmd
                            v: number;
                        } = method_7274(field_9748, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_8987;
                        var6 = var54.v;
                        var54 = method_7274(field_9749, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_8987;
                        var8 = var54.v;
                        var54 = method_7274(field_9750, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_8987;
                        var10 = var54.v;
                    } else if (var15 === 3) {
                        let var55: {
                            // 854 obf: g._gmc
                            field_8987: number;
                            // 854 obf: g._gmd
                            v: number;
                        } = method_7271(field_9748, var44, var45, var46, var47);
                        var5 = var55.field_8987;
                        var6 = var55.v;
                        var55 = method_7271(field_9749, var44, var45, var46, var47);
                        var7 = var55.field_8987;
                        var8 = var55.v;
                        var55 = method_7271(field_9750, var44, var45, var46, var47);
                        var9 = var55.field_8987;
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

// 854 obf: g.fau.o
const method_7271 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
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
        field_8987: var1,
        v: var2
    };
};

// 854 obf: g.fau.s
const method_7272 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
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
        field_8987: var1,
        v: var2
    };
};

// 854 obf: g.fau.B
const method_7273 = (arg0: Float32Array) => {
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

// 854 obf: g.fau.l
const method_7274 = (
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
        field_8987: var1,
        v: var2
    };
};

// 854 obf: g.fau
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: Model[],
        arg2?: {
            // 854 obf: g._pfe
            field_9073: number;
            // 854 obf: g._pff
            vertexCount: number;
            // 854 obf: g._pfh
            field_9074: number;
            // 854 obf: g._pfj
            field_9075: Int32Array;
            // 854 obf: g._pfl
            field_9076: Int32Array;
            // 854 obf: g._pfm
            field_9077: Int32Array;
            // 854 obf: g._pfn
            field_9078: Int32Array | undefined;
            // 854 obf: g._pfo
            field_9079: Int32Array[];
            // 854 obf: g._nkl
            vertexSource: Int16Array | undefined;
            // 854 obf: g._pfp
            field_9080: Uint16Array | undefined;
            // 854 obf: g._cab
            faceCount: number;
            // 854 obf: g._pfq
            field_9081: Int16Array | undefined;
            // 854 obf: g._pfr
            field_9082: Int16Array | undefined;
            // 854 obf: g._pfs
            field_9083: Int16Array | undefined;
            // 854 obf: g._pfu
            field_9084: Int8Array | undefined;
            // 854 obf: g._pfw
            field_9085: Int8Array | undefined;
            // 854 obf: g._pfy
            field_9086: number | undefined;
            // 854 obf: g._pga
            field_9087: Uint16Array | undefined;
            // 854 obf: g._pgc
            field_9088: Uint16Array | undefined;
            // 854 obf: g._pge
            field_9089: Int8Array | undefined;
            // 854 obf: g._cwn
            field_9090: number;
            // 854 obf: g._pgg
            faceMaterials: Uint16Array | undefined;
            // 854 obf: g._pgh
            field_9091: Int32Array | undefined;
            // 854 obf: g._pgi
            field_9092: Int16Array | undefined;
            // 854 obf: g._pgj
            field_9093: Uint8Array | undefined;
            // 854 obf: g._pgl
            field_9094: Uint8Array | undefined;
            // 854 obf: g._pgn
            field_9095: Uint8Array | undefined;
            // 854 obf: g._pgp
            faceUVs: Float32Array | undefined;
            // 854 obf: g._pgr
            field_9096: number;
            // 854 obf: g._pgs
            field_9097: Int8Array | undefined;
            // 854 obf: g._pgt
            field_9098: Int16Array | undefined;
            // 854 obf: g._pgv
            field_9099: Int16Array | undefined;
            // 854 obf: g._pgw
            field_9100: Int16Array | undefined;
            // 854 obf: g._pgy
            field_9101: Int32Array | undefined;
            // 854 obf: g._pgz
            field_9102: Int32Array | undefined;
            // 854 obf: g._pha
            field_9103: Int32Array | undefined;
            // 854 obf: g._phc
            field_9104: Int8Array | undefined;
            // 854 obf: g._phe
            field_9105: Int8Array | undefined;
            // 854 obf: g._phg
            field_9106: Int8Array | undefined;
            // 854 obf: g._phi
            field_9107: Int8Array | undefined;
            // 854 obf: g._phj
            field_9108: Int8Array | undefined;
            // 854 obf: g._phm
            field_9109: number;
            // 854 obf: g._gmc
            field_8987: Float32Array | undefined;
            // 854 obf: g._gmd
            v: Float32Array | undefined;
            // 854 obf: g._llk
            particleEmitter: {
                field_9110: number;
                field_9111: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9112: number;
            }[];
            // 854 obf: g._phn
            field_9113: { field_9114: number; field_9115: number }[];
            // 854 obf: g._llh
            billboard: { field_8962: number; field_9116: number; field_9117: number | undefined; field_8964: number }[];
        },
        arg3?: {
            // 854 obf: g._lpi
            g1: () => number;

            // 854 obf: g._lpl
            g2: () => number;

            // 854 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 854 obf: g._lpp
            g4: () => number;

            // 854 obf: g._lpm
            g2s: () => number;
        }
    ): Model;
    readonly prototype: Model;
};
