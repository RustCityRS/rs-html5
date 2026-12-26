import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 831 obf: f.fau
export type Model = ModelImpl;
// 831 obf: f.fau.v
let method_7257: (this: Model) => void;
// 831 obf: f.fau.K
let method_7258: (this: Model, arg0: Packet | undefined) => void;
// 831 obf: f.fau.k
let method_7259: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6921: () => number;
              field_9173: number;
              method_6864: () => number;
              method_6922: () => number;
              method_6772: () => number;
              method_6923: () => unknown;
              method_6786: () => unknown;
              method_6924: () => number;
              method_6925: () => unknown;
              method_6926: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6927: () => number | boolean;
              vertexCount: number;
              method_6857: (arg0: number) => number;
              method_6858: (arg0: number) => number;
              method_6861: (arg0: number) => number;
              method_6863: (arg0: number) => number;
              faceCount: number;
              field_9145: number[];
              field_9146: number[];
              field_9147: number[];
              field_9139: number[];
              field_9140: number[];
              field_9141: number[];
              field_9144: number[];
              field_9051: number[];
              v: number[];
              field_9142: number[];
              method_6928: (arg0: number) => number;
              method_6787: (arg0: number) => number;
              method_6929: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6780: (arg0: number) => unknown;
              field_9157: number[];
              field_9158: number[];
              field_9159: number[];
              method_6930: (arg0: number) => number;
              method_6865: (arg0: number) => number;
              method_6931: (arg0: number, arg1: number) => number;
              method_6932: (arg0: number) => number;
              method_6933: (arg0: number) => number;
              method_6934: (arg0: number) => number;
              field_9151: number[];
              method_6935: (arg0: number) => number;
              method_6936: (arg0: number) => unknown;
              method_6937: (arg0: number) => unknown;
              method_6938: (arg0: number) => unknown;
              method_6939: (arg0: number) => number;
              method_6940: (arg0: number) => number;
              method_6941: (arg0: number) => number;
              method_6942: (arg0: number) => number;
              method_6943: (arg0: number) => number;
              method_6944: (arg0: number) => number;
              method_6945: (arg0: number) => number;
              method_6946: (arg0: number) => number;
              method_6796: (arg0: unknown) => number;
              method_6797: (arg0: unknown) => number;
              method_6798: (arg0: unknown) => number;
              method_6779: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 831 obf: f.fau.j
let method_7260: (this: Model) => void;
// 831 obf: f.fau.E
let method_7261: (this: Model) => void;

// 831 obf: f.fau.m
let field_9804 = 0;
// 831 obf: f.fau.A
const field_9805 = -1;
// 831 obf: f.fau.G
const field_9806 = -1;
// 831 obf: f.fau.u
const field_9807 = 65535;
// 831 obf: f.fau.D
const field_9808 = 65535;
// 831 obf: f.fau.H
const field_9809 = 65535;
// 831 obf: f.fau.r
const field_9810 = 32766;
// 831 obf: f.fau.i
const field_9811 = 65535;
// 831 obf: f.fau.h
const field_9812 = new Float32Array(3);
// 831 obf: f.fau.e
const field_9813 = new Float32Array(3);
// 831 obf: f.fau.c
const field_9814 = new Float32Array(3);
// 831 obf: f.fau.y
const field_9815 = new Float32Array(3);
// 831 obf: f.fau.x
const field_9816 = new Float32Array(3);
// 831 obf: f.fau.q
const field_9817 = new Float32Array(3);
// 831 obf: f.fau.t
const field_9818 = new Float32Array(3);
// 831 obf: f.fau.a
const field_9819 = new Float32Array(3);
// 831 obf: f.fau.d
const field_9820 = new Float32Array(3);
// 831 obf: f.fau.g
const field_9821 = new Float32Array(3);
// 831 obf: f.fau.C
const field_9822 = mat3_.create();
// 831 obf: f.fau.z
const field_9823 = mat3_.create();
// 831 obf: f.fau.b
const field_9824 = mat3_.create();
// 831 obf: f.fau.p
const field_9825 = 1;
// 831 obf: f.fau.I
const field_9826 = 3;
// 831 obf: f.fau.F
const field_9827 = 26;
// 831 obf: f.fau
class ModelImpl {
    // 831 obf: f.fau._pex
    field_9182: number;
    // 831 obf: f.fau._pez
    private readonly field_9183: number;
    // 831 obf: f.fau._pfc
    field_9184: number | undefined;
    // 831 obf: f.fau._pfe
    field_9137: number;
    // 831 obf: f.fau._pff
    vertexCount: number;
    // 831 obf: f.fau._pfh
    field_9138: number;
    // 831 obf: f.fau._pfj
    field_9139: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfl
    field_9140: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfm
    field_9141: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfn
    field_9142: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfo
    field_9143: Int32Array<ArrayBuffer>[] | undefined;
    // 831 obf: f.fau._nkl
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfp
    field_9144: Uint16Array | undefined;
    // 831 obf: f.fau._cab
    faceCount: number;
    // 831 obf: f.fau._pfq
    field_9145: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfr
    field_9146: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfs
    field_9147: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfu
    field_9148: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfw
    field_9149: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pfy
    field_9150: number | undefined;
    // 831 obf: f.fau._pga
    field_9151: Uint16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgc
    field_9152: Uint16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pge
    field_9153: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._cwn
    field_9154: number;
    // 831 obf: f.fau._pgg
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgh
    field_9155: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgi
    field_9156: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgj
    field_9157: Uint8Array | undefined;
    // 831 obf: f.fau._pgl
    field_9158: Uint8Array | undefined;
    // 831 obf: f.fau._pgn
    field_9159: Uint8Array | undefined;
    // 831 obf: f.fau._pgp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgr
    field_9160: number;
    // 831 obf: f.fau._pgs
    field_9161: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgt
    field_9162: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgv
    field_9163: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgw
    field_9164: Int16Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgy
    field_9165: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pgz
    field_9166: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._pha
    field_9167: Int32Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._phc
    field_9168: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._phe
    field_9169: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._phg
    field_9170: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._phi
    field_9171: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._phj
    field_9172: Int8Array<ArrayBuffer> | undefined;
    // 831 obf: f.fau._phk
    field_9185: Float32Array[] | undefined;
    // 831 obf: f.fau._phl
    field_9186: Float32Array[] | undefined;
    // 831 obf: f.fau._phm
    field_9173: number;
    // 831 obf: f.fau._gmc
    field_9051: Float32Array | undefined;
    // 831 obf: f.fau._gmd
    v: Float32Array | undefined;
    // 831 obf: f.fau._llk
    particleEmitter:
        { field_9174: number; field_9176: number; field_9175: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 831 obf: f.fau._phn
    field_9177: { field_9178: number; field_9179: number }[] | undefined;
    // 831 obf: f.fau._llh
    billboard: { field_9026: number; field_9180: number; field_9028: number; field_9181: number | undefined }[] | undefined;

    // 831 obf: f.fau.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_6921: () => number;
            field_9173: number;
            method_6864: () => number;
            method_6922: () => number;
            method_6772: () => number;
            method_6923: () => unknown;
            method_6786: () => unknown;
            method_6924: () => number;
            method_6925: () => unknown;
            method_6926: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_6927: () => number | boolean;
            vertexCount: number;
            method_6857: (arg0: number) => number;
            method_6858: (arg0: number) => number;
            method_6861: (arg0: number) => number;
            method_6863: (arg0: number) => number;
            faceCount: number;
            field_9145: number[];
            field_9146: number[];
            field_9147: number[];
            field_9139: number[];
            field_9140: number[];
            field_9141: number[];
            field_9144: number[];
            field_9051: number[];
            v: number[];
            field_9142: number[];
            method_6928: (arg0: number) => number;
            method_6787: (arg0: number) => number;
            method_6929: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_6780: (arg0: number) => unknown;
            field_9157: number[];
            field_9158: number[];
            field_9159: number[];
            method_6930: (arg0: number) => number;
            method_6865: (arg0: number) => number;
            method_6931: (arg0: number, arg1: number) => number;
            method_6932: (arg0: number) => number;
            method_6933: (arg0: number) => number;
            method_6934: (arg0: number) => number;
            field_9151: number[];
            method_6935: (arg0: number) => number;
            method_6936: (arg0: number) => unknown;
            method_6937: (arg0: number) => unknown;
            method_6938: (arg0: number) => unknown;
            method_6939: (arg0: number) => number;
            method_6940: (arg0: number) => number;
            method_6941: (arg0: number) => number;
            method_6942: (arg0: number) => number;
            method_6943: (arg0: number) => number;
            method_6944: (arg0: number) => number;
            method_6945: (arg0: number) => number;
            method_6946: (arg0: number) => number;
            method_6796: (arg0: unknown) => number;
            method_6797: (arg0: unknown) => number;
            method_6798: (arg0: unknown) => number;
            method_6779: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 831 obf: f._pfe
            field_9137: number;
            // 831 obf: f._pff
            vertexCount: number;
            // 831 obf: f._pfh
            field_9138: number;
            // 831 obf: f._pfj
            field_9139: Int32Array<ArrayBuffer>;
            // 831 obf: f._pfl
            field_9140: Int32Array<ArrayBuffer>;
            // 831 obf: f._pfm
            field_9141: Int32Array<ArrayBuffer>;
            // 831 obf: f._pfn
            field_9142: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: f._pfo
            field_9143: Int32Array<ArrayBuffer>[];
            // 831 obf: f._nkl
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pfp
            field_9144: Uint16Array | undefined;
            // 831 obf: f._cab
            faceCount: number;
            // 831 obf: f._pfq
            field_9145: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pfr
            field_9146: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pfs
            field_9147: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pfu
            field_9148: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._pfw
            field_9149: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._pfy
            field_9150: number | undefined;
            // 831 obf: f._pga
            field_9151: Uint16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgc
            field_9152: Uint16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pge
            field_9153: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._cwn
            field_9154: number;
            // 831 obf: f._pgg
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgh
            field_9155: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgi
            field_9156: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgj
            field_9157: Uint8Array | undefined;
            // 831 obf: f._pgl
            field_9158: Uint8Array | undefined;
            // 831 obf: f._pgn
            field_9159: Uint8Array | undefined;
            // 831 obf: f._pgp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgr
            field_9160: number;
            // 831 obf: f._pgs
            field_9161: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgt
            field_9162: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgv
            field_9163: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgw
            field_9164: Int16Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgy
            field_9165: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: f._pgz
            field_9166: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: f._pha
            field_9167: Int32Array<ArrayBuffer> | undefined;
            // 831 obf: f._phc
            field_9168: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._phe
            field_9169: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._phg
            field_9170: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._phi
            field_9171: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._phj
            field_9172: Int8Array<ArrayBuffer> | undefined;
            // 831 obf: f._phm
            field_9173: number;
            // 831 obf: f._gmc
            field_9051: Float32Array | undefined;
            // 831 obf: f._gmd
            v: Float32Array | undefined;
            // 831 obf: f._llk
            particleEmitter: {
                field_9174: number;
                field_9175: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9176: number;
            }[];
            // 831 obf: f._phn
            field_9177: { field_9178: number; field_9179: number }[];
            // 831 obf: f._llh
            billboard: { field_9026: number; field_9180: number; field_9181: number | undefined; field_9028: number }[];
        },
        arg3?: {
            // 831 obf: f._lpi
            g1: () => number;

            // 831 obf: f._lpl
            g2: () => number;

            // 831 obf: f._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 831 obf: f._lpp
            g4: () => number;

            // 831 obf: f._lpm
            g2s: () => number;
        }
    ) {
        this.field_9182 = -1;
        this.field_9183 = HillChange.field_9019;
        this.field_9184 = undefined;
        this.field_9137 = 12;
        this.vertexCount = 0;
        this.field_9138 = 0;
        this.field_9139 = undefined;
        this.field_9140 = undefined;
        this.field_9141 = undefined;
        this.field_9142 = undefined;
        this.field_9143 = undefined;
        this.vertexSource = undefined;
        this.field_9144 = undefined;
        this.faceCount = 0;
        this.field_9145 = undefined;
        this.field_9146 = undefined;
        this.field_9147 = undefined;
        this.field_9148 = undefined;
        this.field_9149 = undefined;
        this.field_9150 = 0;
        this.field_9151 = undefined;
        this.field_9152 = undefined;
        this.field_9153 = undefined;
        this.field_9154 = 127;
        this.faceMaterials = undefined;
        this.field_9155 = undefined;
        this.field_9156 = undefined;
        this.field_9157 = undefined;
        this.field_9158 = undefined;
        this.field_9159 = undefined;
        this.faceUVs = undefined;
        this.field_9160 = 0;
        this.field_9161 = undefined;
        this.field_9162 = undefined;
        this.field_9163 = undefined;
        this.field_9164 = undefined;
        this.field_9165 = undefined;
        this.field_9166 = undefined;
        this.field_9167 = undefined;
        this.field_9168 = undefined;
        this.field_9169 = undefined;
        this.field_9170 = undefined;
        this.field_9171 = undefined;
        this.field_9172 = undefined;
        this.field_9185 = undefined;
        this.field_9186 = undefined;
        this.field_9173 = 0;
        this.field_9051 = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.field_9177 = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_7258.call(this, arg0);
            method_7260.call(this);
            method_7261.call(this);
        } else if (arg2 !== undefined) {
            this.field_9137 = arg2.field_9137;
            this.vertexCount = arg2.vertexCount;
            this.field_9138 = arg2.field_9138;
            this.field_9139 = arg2.field_9139;
            this.field_9140 = arg2.field_9140;
            this.field_9141 = arg2.field_9141;
            this.field_9142 = arg2.field_9142;
            this.field_9143 = arg2.field_9143;
            this.vertexSource = arg2.vertexSource;
            this.field_9144 = arg2.field_9144;
            this.faceCount = arg2.faceCount;
            this.field_9145 = arg2.field_9145;
            this.field_9146 = arg2.field_9146;
            this.field_9147 = arg2.field_9147;
            this.field_9148 = arg2.field_9148;
            this.field_9149 = arg2.field_9149;
            this.field_9150 = arg2.field_9150;
            this.field_9151 = arg2.field_9151;
            this.field_9152 = arg2.field_9152;
            this.field_9153 = arg2.field_9153;
            this.field_9154 = arg2.field_9154;
            this.faceMaterials = arg2.faceMaterials;
            this.field_9155 = arg2.field_9155;
            this.field_9156 = arg2.field_9156;
            this.field_9157 = arg2.field_9157;
            this.field_9158 = arg2.field_9158;
            this.field_9159 = arg2.field_9159;
            this.faceUVs = arg2.faceUVs;
            this.field_9160 = arg2.field_9160;
            this.field_9161 = arg2.field_9161;
            this.field_9162 = arg2.field_9162;
            this.field_9163 = arg2.field_9163;
            this.field_9164 = arg2.field_9164;
            this.field_9165 = arg2.field_9165;
            this.field_9166 = arg2.field_9166;
            this.field_9167 = arg2.field_9167;
            this.field_9168 = arg2.field_9168;
            this.field_9169 = arg2.field_9169;
            this.field_9170 = arg2.field_9170;
            this.field_9171 = arg2.field_9171;
            this.field_9172 = arg2.field_9172;
            this.field_9173 = arg2.field_9173;
            this.field_9051 = arg2.field_9051;
            this.v = arg2.v;
            this.particleEmitter = arg2.particleEmitter;
            this.field_9177 = arg2.field_9177;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_9183 = arg3.g1();
            this.field_9137 = arg3.g1();
            this.vertexCount = arg3.g2();
            this.field_9138 = arg3.g2();
            this.field_9139 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9139.buffer, 0, this.field_9139.buffer.byteLength);
            this.field_9140 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9140.buffer, 0, this.field_9140.buffer.byteLength);
            this.field_9141 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9141.buffer, 0, this.field_9141.buffer.byteLength);
            this.field_9142 = this.method_6954(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.field_9143 = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.field_9143[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.field_9143[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_6954(arg3, Int16Array);
            this.field_9144 = this.method_6954(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.field_9145 = this.method_6954(arg3, Int16Array);
            this.field_9146 = this.method_6954(arg3, Int16Array);
            this.field_9147 = this.method_6954(arg3, Int16Array);
            this.field_9148 = this.method_6954(arg3, Int8Array);
            this.field_9149 = this.method_6954(arg3, Int8Array);
            this.field_9150 = arg3.g2s();
            this.field_9151 = this.method_6954(arg3, Uint16Array);
            this.field_9152 = this.method_6954(arg3, Uint16Array);
            this.field_9153 = this.method_6954(arg3, Int8Array);
            this.field_9154 = arg3.g2();
            this.faceMaterials = this.method_6954(arg3, Uint16Array);
            this.field_9155 = this.method_6954(arg3, Int32Array);
            this.field_9156 = this.method_6954(arg3, Int16Array);
            this.field_9157 = this.method_6954(arg3, Uint8Array);
            this.field_9158 = this.method_6954(arg3, Uint8Array);
            this.field_9159 = this.method_6954(arg3, Uint8Array);
            this.faceUVs = this.method_6954(arg3, Float32Array);
            this.field_9160 = arg3.g2();
            this.field_9161 = this.method_6954(arg3, Int8Array);
            this.field_9162 = this.method_6954(arg3, Int16Array);
            this.field_9163 = this.method_6954(arg3, Int16Array);
            this.field_9164 = this.method_6954(arg3, Int16Array);
            this.field_9165 = this.method_6954(arg3, Int32Array);
            this.field_9166 = this.method_6954(arg3, Int32Array);
            this.field_9167 = this.method_6954(arg3, Int32Array);
            this.field_9168 = this.method_6954(arg3, Int8Array);
            this.field_9169 = this.method_6954(arg3, Int8Array);
            this.field_9170 = this.method_6954(arg3, Int8Array);
            this.field_9171 = this.method_6954(arg3, Int8Array);
            this.field_9172 = this.method_6954(arg3, Int8Array);
            this.field_9173 = arg3.g2();
            this.field_9051 = this.method_6954(arg3, Float32Array);
            this.v = this.method_6954(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_9174: number;
                    field_9176: number;
                    field_9175: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 831 obf: f._pho
                              field_9174: number;
                              // 831 obf: f._php
                              field_9175: number;
                              // 831 obf: f._cbl
                              vertexA: number;
                              // 831 obf: f._cbm
                              vertexB: number;
                              // 831 obf: f._cbn
                              vertexC: number;
                              // 831 obf: f._phq
                              field_9176: number;
                              // 831 obf: f._phs
                              field_9178: number;
                              // 831 obf: f._phu
                              field_9179: number;
                          }
                        | { field_9174: number; field_9176: number; field_9175: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_9178: number; field_9179: number } = (this.particleEmitter[var6] = {} as {
                        // 831 obf: f._pho
                        field_9174: number;
                        // 831 obf: f._php
                        field_9175: number;
                        // 831 obf: f._cbl
                        vertexA: number;
                        // 831 obf: f._cbm
                        vertexB: number;
                        // 831 obf: f._cbn
                        vertexC: number;
                        // 831 obf: f._phq
                        field_9176: number;
                        // 831 obf: f._phs
                        field_9178: number;
                        // 831 obf: f._phu
                        field_9179: number;
                    }) as {
                        field_9174: number;
                        field_9176: number;
                        field_9175: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_9174 = arg3.g2();
                    var7.field_9175 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_9176 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.field_9177 = new Array<{ field_9178: number; field_9179: number }>(var8);
                for (let var9 = 0; var9 < this.field_9177.length; var9++) {
                    const var10:
                        | {
                              // 831 obf: f._pho
                              field_9174: number;
                              // 831 obf: f._php
                              field_9175: number;
                              // 831 obf: f._cbl
                              vertexA: number;
                              // 831 obf: f._cbm
                              vertexB: number;
                              // 831 obf: f._cbn
                              vertexC: number;
                              // 831 obf: f._phq
                              field_9176: number;
                              // 831 obf: f._phs
                              field_9178: number;
                              // 831 obf: f._phu
                              field_9179: number;
                          }
                        | { field_9174: number; field_9176: number; field_9175: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_9178: number; field_9179: number } = (this.field_9177[var9] = {} as {
                        // 831 obf: f._pho
                        field_9174: number;
                        // 831 obf: f._php
                        field_9175: number;
                        // 831 obf: f._cbl
                        vertexA: number;
                        // 831 obf: f._cbm
                        vertexB: number;
                        // 831 obf: f._cbn
                        vertexC: number;
                        // 831 obf: f._phq
                        field_9176: number;
                        // 831 obf: f._phs
                        field_9178: number;
                        // 831 obf: f._phu
                        field_9179: number;
                    }) as {
                        field_9178: number;
                        field_9179: number;
                    };
                    var10.field_9178 = arg3.g2();
                    var10.field_9179 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_9026: number; field_9180: number; field_9028: number; field_9181: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_9026: number;
                        field_9180: number;
                        field_9028: number;
                        field_9181: number | undefined;
                    });
                    var13.field_9026 = arg3.g2();
                    var13.field_9180 = arg3.g2();
                    var13.field_9181 = arg3.g2();
                    var13.field_9028 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_7259.call(this, arg1);
            method_7260.call(this);
            method_7261.call(this);
        } else {
            throw new Error('2761 ');
        }

        method_7257.call(this);
    }

    // 831 obf: f.fau._gmm
    method_6947(): number {
        return HillChange.field_9019;
    }

    // 831 obf: f.fau._phy
    method_6948(): number {
        return this.field_9137;
    }

    // 831 obf: f.fau._pia
    method_6949(): number {
        return this.field_9182;
    }

    // 831 obf: f.fau._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 831 obf: f.fau._gll
    method_6796(arg0: number): number {
        return this.field_9139![arg0];
    }

    // 831 obf: f.fau._gln
    method_6797(arg0: number): number {
        return this.field_9140![arg0];
    }

    // 831 obf: f.fau._glp
    method_6798(arg0: number): number {
        return this.field_9141![arg0];
    }

    // 831 obf: f.fau._pib
    method_6950(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.field_9139![arg0];
        arg1[1] = this.field_9140![arg0];
        arg1[2] = this.field_9141![arg0];
        return arg1;
    }

    // 831 obf: f.fau._pic
    method_6951(): boolean {
        return this.field_9142 !== undefined;
    }

    // 831 obf: f.fau._bhz
    method_6779(arg0: number): number | undefined {
        if (this.field_9142 === undefined) {
            return undefined;
        } else if (this.field_9142[arg0] === field_9805) {
            return undefined;
        } else {
            return this.field_9142[arg0];
        }
    }

    // 831 obf: f.fau._glu
    method_6869(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.field_9142 === undefined) {
            return undefined;
        } else {
            arg1[0] = this.field_9142[this.field_9145![arg0]] === field_9805 ? undefined : this.field_9142[this.field_9145![arg0]];
            arg1[1] = this.field_9142[this.field_9146![arg0]] === field_9805 ? undefined : this.field_9142[this.field_9146![arg0]];
            arg1[2] = this.field_9142[this.field_9147![arg0]] === field_9805 ? undefined : this.field_9142[this.field_9147![arg0]];
            return arg1;
        }
    }

    // 831 obf: f.fau._pie
    method_6952(arg0: number): Int32Array {
        return this.field_9143![arg0];
    }

    // 831 obf: f.fau._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 831 obf: f.fau._glx
    method_6794(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.field_9145![arg0];
        } else if (arg1 === 1) {
            var1 = this.field_9146![arg0];
        } else if (arg1 === 2) {
            var1 = this.field_9147![arg0];
        }

        if (var1 === field_9811) {
            var1 = undefined;
        }
        return var1;
    }

    // 831 obf: f.fau._glz
    method_6792(arg0: number): Float32Array {
        const var1 = this.field_9145![arg0];
        const var2 = this.field_9147![arg0];
        const var3 = this.field_9146![arg0];
        const var4 = this.field_9139![var1];
        const var5 = this.field_9140![var1];
        const var6 = this.field_9141![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.field_9139![var2];
        var7[1] = var5 - this.field_9140![var2];
        var7[2] = var6 - this.field_9141![var2];
        field_9821[0] = var4 - this.field_9139![var3];
        field_9821[1] = var5 - this.field_9140![var3];
        field_9821[2] = var6 - this.field_9141![var3];
        const var8 = var7;
        vec3.cross(var8, field_9821);
        vec3.normalize(var8);
        return var8;
    }

    // 831 obf: f.fau._pig
    method_6923(): boolean {
        return this.field_9148 !== undefined;
    }

    // 831 obf: f.fau._pih
    method_6928(arg0: number): number {
        return this.field_9148![arg0];
    }

    // 831 obf: f.fau._gmq
    method_6789(arg0: number): boolean {
        if (this.field_9148 === undefined) {
            return false;
        } else if (this.field_9148[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: f.fau._gmp
    method_6791(arg0: number): boolean {
        if (this.field_9148 === undefined) {
            return false;
        } else if (this.field_9148[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: f.fau._gmu
    method_6786(): boolean {
        return this.field_9149 !== undefined;
    }

    // 831 obf: f.fau._pii
    method_6787(arg0: number): number | undefined {
        if (this.field_9149 === undefined) {
            return this.field_9150;
        } else {
            return this.field_9149[arg0];
        }
    }

    // 831 obf: f.fau._pik
    method_6924(): number | undefined {
        return this.field_9150;
    }

    // 831 obf: f.fau._pim
    method_6926(): boolean {
        return this.field_9151 !== undefined;
    }

    // 831 obf: f.fau._gms
    method_6788(arg0: number): number | undefined {
        if (this.field_9151 !== undefined) {
            if (this.field_9151[arg0] === field_9810 || this.field_9151[arg0] === field_9809) {
                return undefined;
            } else {
                return this.field_9151[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 831 obf: f.fau._pio
    method_6930(arg0: number): number {
        return this.field_9152![arg0];
    }

    // 831 obf: f.fau._piq
    method_6925(): boolean {
        return this.field_9153 !== undefined;
    }

    // 831 obf: f.fau._pir
    method_6929(arg0: number): number {
        return this.field_9153![arg0];
    }

    // 831 obf: f.fau._gmo
    method_6790(
        arg0: number,
        arg1?: {
            // 831 obf: f._dwl
            getSaturation: () => number;

            // 831 obf: f._dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.field_9152![arg0];
        let var2 = ColourUtils.method_6684(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.field_9154, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.field_9153 !== undefined) {
            var3 |= 255 - this.field_9153[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 831 obf: f.fau._gls
    method_6870(arg0: number): boolean {
        if (this.field_9153 === undefined) {
            return false;
        } else {
            return this.field_9153[arg0] !== 0;
        }
    }

    // 831 obf: f.fau._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 831 obf: f.fau._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 831 obf: f.fau._pis
    method_6927(): boolean {
        return this.field_9155 !== undefined;
    }

    // 831 obf: f.fau._bib
    method_6780(arg0: number): number | undefined {
        if (this.field_9155 !== undefined) {
            if (this.field_9155[arg0] === field_9806) {
                return undefined;
            } else {
                return this.field_9155[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 831 obf: f.fau._gmb
    method_6793(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 831 obf: f.fau._pit
    method_6921(): number {
        return this.field_9160;
    }

    // 831 obf: f.fau._piv
    method_6935(arg0: number): number {
        return this.field_9161![arg0];
    }

    // 831 obf: f.fau._pix
    method_6936(arg0: number): number {
        return this.field_9162![arg0];
    }

    // 831 obf: f.fau._piy
    method_6937(arg0: number): number {
        return this.field_9163![arg0];
    }

    // 831 obf: f.fau._piz
    method_6938(arg0: number): number {
        return this.field_9164![arg0];
    }

    // 831 obf: f.fau._pja
    method_6939(arg0: number): number {
        return this.field_9165![arg0];
    }

    // 831 obf: f.fau._pjc
    method_6940(arg0: number): number {
        return this.field_9166![arg0];
    }

    // 831 obf: f.fau._pje
    method_6941(arg0: number): number {
        return this.field_9167![arg0];
    }

    // 831 obf: f.fau._pjg
    method_6944(arg0: number): number {
        return this.field_9168![arg0];
    }

    // 831 obf: f.fau._pji
    method_6945(arg0: number): number {
        return this.field_9169![arg0];
    }

    // 831 obf: f.fau._pjj
    method_6946(arg0: number): number {
        return this.field_9170![arg0];
    }

    // 831 obf: f.fau._pjk
    method_6942(arg0: number): number {
        return this.field_9171![arg0];
    }

    // 831 obf: f.fau._pjm
    method_6943(arg0: number): number {
        return this.field_9172![arg0];
    }

    // 831 obf: f.fau._dmh
    method_6864(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 831 obf: f.fau._pjo
    method_6865(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9174;
    }

    // 831 obf: f.fau._pjq
    method_6932(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9176;
    }

    // 831 obf: f.fau._pjr
    method_6866(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9175;
    }

    // 831 obf: f.fau._pjs
    method_6931(arg0: number, arg1: number): number | undefined {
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

    // 831 obf: f.fau._pjt
    method_6867(arg0: number, arg1: number): Float32Array | undefined {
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

            return new Float32Array([this.field_9139![var1!], this.field_9140![var1!], this.field_9141![var1!]]);
        }
    }

    // 831 obf: f.fau._pju
    method_6868(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.field_9142 === undefined) {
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

            if (this.field_9142[var1!] === field_9805) {
                return undefined;
            }
            return this.field_9142[var1!];
        }
    }

    // 831 obf: f.fau._pjv
    method_6922(): number {
        if (this.field_9177 === undefined) {
            return 0;
        } else {
            return this.field_9177.length;
        }
    }

    // 831 obf: f.fau._pjx
    method_6933(arg0: number): number | undefined {
        return this.field_9177?.[arg0].field_9178;
    }

    // 831 obf: f.fau._pjz
    method_6934(arg0: number): number | undefined {
        return this.field_9177?.[arg0].field_9179;
    }

    // 831 obf: f.fau._gmv
    method_6772(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 831 obf: f.fau._pkb
    method_6857(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9026;
    }

    // 831 obf: f.fau._pkd
    method_6858(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9180;
    }

    // 831 obf: f.fau._pkf
    method_6862(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_9180;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.field_9145![var1];
            } else if (arg1 === 1) {
                var2 = this.field_9146![var1];
            } else if (arg1 === 2) {
                var2 = this.field_9147![var1];
            }

            return new Float32Array([this.field_9139![var2!], this.field_9140![var2!], this.field_9141![var2!]]);
        }
    }

    // 831 obf: f.fau._pkg
    method_6863(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9028;
    }

    // 831 obf: f.fau._pki
    method_6859(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_9142 === undefined) {
            return undefined;
        }
        const var1 = this.field_9142[this.field_9145![this.billboard[arg0].field_9180]];
        if (var1 === field_9805) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 831 obf: f.fau._pkk
    method_6860(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_9155 === undefined) {
            return undefined;
        } else {
            const var1 = this.field_9155[this.billboard[arg0].field_9180];
            if (var1 === field_9806) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 831 obf: f.fau._pkl
    method_6861(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9181;
    }

    // 831 obf: f.fau._rv
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_9137: number;
        vertexCount: number;
        field_9138: number;
        field_9139: Int32Array | undefined;
        field_9140: Int32Array | undefined;
        field_9141: Int32Array | undefined;
        field_9142: Int32Array | undefined;
        field_9143: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_9144: Uint16Array | undefined;
        faceCount: number;
        field_9145: Int16Array | undefined;
        field_9146: Int16Array | undefined;
        field_9147: Int16Array | undefined;
        field_9148: Int8Array | undefined;
        field_9149: Int8Array | undefined;
        field_9150: number | undefined;
        field_9151: Uint16Array | undefined;
        field_9152: Uint16Array | undefined;
        field_9153: Int8Array | undefined;
        field_9154: number;
        faceMaterials: Uint16Array | undefined;
        field_9155: Int32Array | undefined;
        field_9156: Int16Array | undefined;
        field_9157: Uint8Array | undefined;
        field_9158: Uint8Array | undefined;
        field_9159: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_9160: number;
        field_9161: Int8Array | undefined;
        field_9162: Int16Array | undefined;
        field_9163: Int16Array | undefined;
        field_9164: Int16Array | undefined;
        field_9165: Int32Array | undefined;
        field_9166: Int32Array | undefined;
        field_9167: Int32Array | undefined;
        field_9168: Int8Array | undefined;
        field_9169: Int8Array | undefined;
        field_9170: Int8Array | undefined;
        field_9171: Int8Array | undefined;
        field_9172: Int8Array | undefined;
        field_9173: number;
        field_9051: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_9174: number; field_9176: number; field_9175: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_9177: { field_9178: number; field_9179: number }[] | undefined;
        billboard: { field_9026: number; field_9180: number; field_9028: number; field_9181: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_9137: number;
        vertexCount: number;
        field_9138: number;
        field_9139: Int32Array | undefined;
        field_9140: Int32Array | undefined;
        field_9141: Int32Array | undefined;
        field_9142: Int32Array | undefined;
        field_9143: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_9144: Uint16Array | undefined;
        faceCount: number;
        field_9145: Int16Array | undefined;
        field_9146: Int16Array | undefined;
        field_9147: Int16Array | undefined;
        field_9148: Int8Array | undefined;
        field_9149: Int8Array | undefined;
        field_9150: number | undefined;
        field_9151: Uint16Array | undefined;
        field_9152: Uint16Array | undefined;
        field_9153: Int8Array | undefined;
        field_9154: number;
        faceMaterials: Uint16Array | undefined;
        field_9155: Int32Array | undefined;
        field_9156: Int16Array | undefined;
        field_9157: Uint8Array | undefined;
        field_9158: Uint8Array | undefined;
        field_9159: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_9160: number;
        field_9161: Int8Array | undefined;
        field_9162: Int16Array | undefined;
        field_9163: Int16Array | undefined;
        field_9164: Int16Array | undefined;
        field_9165: Int32Array | undefined;
        field_9166: Int32Array | undefined;
        field_9167: Int32Array | undefined;
        field_9168: Int8Array | undefined;
        field_9169: Int8Array | undefined;
        field_9170: Int8Array | undefined;
        field_9171: Int8Array | undefined;
        field_9172: Int8Array | undefined;
        field_9173: number;
        field_9051: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_9174: number; field_9176: number; field_9175: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_9177: { field_9178: number; field_9179: number }[] | undefined;
        billboard: { field_9026: number; field_9180: number; field_9028: number; field_9181: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            field_9137: var1.field_9137,
            vertexCount: var1.vertexCount,
            field_9138: var1.field_9138,
            field_9139: var1.field_9139,
            field_9140: var1.field_9140,
            field_9141: var1.field_9141,
            field_9142: var1.field_9142,
            field_9143: var1.field_9143,
            vertexSource: var1.vertexSource,
            field_9144: var1.field_9144,
            faceCount: var1.faceCount,
            field_9145: var1.field_9145,
            field_9146: var1.field_9146,
            field_9147: var1.field_9147,
            field_9148: var1.field_9148,
            field_9149: var1.field_9149,
            field_9150: var1.field_9150,
            field_9151: var1.field_9151,
            field_9152: var1.field_9152,
            field_9153: var1.field_9153,
            field_9154: var1.field_9154,
            faceMaterials: var1.faceMaterials,
            field_9155: var1.field_9155,
            field_9156: var1.field_9156,
            field_9157: var1.field_9157,
            field_9158: var1.field_9158,
            field_9159: var1.field_9159,
            faceUVs: var1.faceUVs,
            field_9160: var1.field_9160,
            field_9161: var1.field_9161,
            field_9162: var1.field_9162,
            field_9163: var1.field_9163,
            field_9164: var1.field_9164,
            field_9165: var1.field_9165,
            field_9166: var1.field_9166,
            field_9167: var1.field_9167,
            field_9168: var1.field_9168,
            field_9169: var1.field_9169,
            field_9170: var1.field_9170,
            field_9171: var1.field_9171,
            field_9172: var1.field_9172,
            field_9173: var1.field_9173,
            field_9051: var1.field_9051,
            v: var1.v,
            particleEmitter: var1.particleEmitter,
            field_9177: var1.field_9177,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.field_9139!.buffer);
            arg1.push(var1.field_9140!.buffer);
            arg1.push(var1.field_9141!.buffer);
            if (var1.field_9142 !== undefined) {
                arg1.push(var1.field_9142.buffer);
            }
            if (var1.field_9143 !== undefined) {
                for (let var3 = 0; var3 < var1.field_9143.length; var3++) {
                    if (var1.field_9143[var3] !== undefined) {
                        arg1.push(var1.field_9143[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
            }
            if (var1.field_9145 !== undefined) {
                arg1.push(var1.field_9145.buffer);
            }
            if (var1.field_9146 !== undefined) {
                arg1.push(var1.field_9146.buffer);
            }
            if (var1.field_9147 !== undefined) {
                arg1.push(var1.field_9147.buffer);
            }
            if (var1.field_9148 !== undefined) {
                arg1.push(var1.field_9148.buffer);
            }
            if (var1.field_9149 !== undefined) {
                arg1.push(var1.field_9149.buffer);
            }
            if (var1.field_9151 !== undefined) {
                arg1.push(var1.field_9151.buffer);
            }
            if (var1.field_9152 !== undefined) {
                arg1.push(var1.field_9152.buffer);
            }
            if (var1.field_9153 !== undefined) {
                arg1.push(var1.field_9153.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.field_9155 !== undefined) {
                arg1.push(var1.field_9155.buffer);
            }
            if (var1.field_9156 !== undefined) {
                arg1.push(var1.field_9156.buffer);
            }
            if (var1.field_9161 !== undefined) {
                arg1.push(var1.field_9161.buffer);
            }
            if (var1.field_9162 !== undefined) {
                arg1.push(var1.field_9162.buffer);
            }
            if (var1.field_9163 !== undefined) {
                arg1.push(var1.field_9163.buffer);
            }
            if (var1.field_9164 !== undefined) {
                arg1.push(var1.field_9164.buffer);
            }
            if (var1.field_9165 !== undefined) {
                arg1.push(var1.field_9165.buffer);
            }
            if (var1.field_9166 !== undefined) {
                arg1.push(var1.field_9166.buffer);
            }
            if (var1.field_9167 !== undefined) {
                arg1.push(var1.field_9167.buffer);
            }
            if (var1.field_9168 !== undefined) {
                arg1.push(var1.field_9168.buffer);
            }
            if (var1.field_9169 !== undefined) {
                arg1.push(var1.field_9169.buffer);
            }
            if (var1.field_9170 !== undefined) {
                arg1.push(var1.field_9170.buffer);
            }
            if (var1.field_9171 !== undefined) {
                arg1.push(var1.field_9171.buffer);
            }
            if (var1.field_9172 !== undefined) {
                arg1.push(var1.field_9172.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 831 obf: f.fau._dsf
    serializeToPacket(arg0: {
        // 831 obf: f._lhh
        p1: (arg0: number) => void;

        // 831 obf: f._lhi
        p2: (arg0: number | undefined) => void;

        // 831 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 831 obf: f._loi
        getPos: () => number;

        // 831 obf: f._loj
        setPos: (arg0: number) => void;

        // 831 obf: f._loz
        p4: (arg0: number) => void;

        // 831 obf: f.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_9183);
        arg0.p1(this.field_9137);
        arg0.p2(this.vertexCount);
        arg0.p2(this.field_9138);
        arg0.pArrayBuffer(this.field_9139!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_9140!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_9141!.buffer, 0, this.vertexCount * 4);
        this.method_6953(arg0, this.field_9142);
        if (this.field_9143 !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.field_9143.length; var3++) {
                if (this.field_9143[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.field_9143[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.field_9143[var3].buffer, 0, this.field_9143[var3].buffer.byteLength);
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
        this.method_6953(arg0, this.vertexSource);
        this.method_6953(arg0, this.field_9144);
        arg0.p2(this.faceCount);
        this.method_6953(arg0, this.field_9145);
        this.method_6953(arg0, this.field_9146);
        this.method_6953(arg0, this.field_9147);
        this.method_6953(arg0, this.field_9148);
        this.method_6953(arg0, this.field_9149);
        arg0.p2(this.field_9150);
        this.method_6953(arg0, this.field_9151);
        this.method_6953(arg0, this.field_9152);
        this.method_6953(arg0, this.field_9153);
        arg0.p2(this.field_9154);
        this.method_6953(arg0, this.faceMaterials);
        this.method_6953(arg0, this.field_9155);
        this.method_6953(arg0, this.field_9156);
        this.method_6953(arg0, this.field_9157);
        this.method_6953(arg0, this.field_9158);
        this.method_6953(arg0, this.field_9159);
        this.method_6953(arg0, this.faceUVs);
        arg0.p2(this.field_9160);
        this.method_6953(arg0, this.field_9161);
        this.method_6953(arg0, this.field_9162);
        this.method_6953(arg0, this.field_9163);
        this.method_6953(arg0, this.field_9164);
        this.method_6953(arg0, this.field_9165);
        this.method_6953(arg0, this.field_9166);
        this.method_6953(arg0, this.field_9167);
        this.method_6953(arg0, this.field_9168);
        this.method_6953(arg0, this.field_9169);
        this.method_6953(arg0, this.field_9170);
        this.method_6953(arg0, this.field_9171);
        this.method_6953(arg0, this.field_9172);
        arg0.p2(this.field_9173);
        this.method_6953(arg0, this.field_9051);
        this.method_6953(arg0, this.v);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 831 obf: f._pho
                    field_9174: number;
                    // 831 obf: f._php
                    field_9175: number;
                    // 831 obf: f._cbl
                    vertexA: number;
                    // 831 obf: f._cbm
                    vertexB: number;
                    // 831 obf: f._cbn
                    vertexC: number;
                    // 831 obf: f._phq
                    field_9176: number;
                    // 831 obf: f._phs
                    field_9178: number;
                    // 831 obf: f._phu
                    field_9179: number;
                };
                arg0.p2(var6.field_9174);
                arg0.p2(var6.field_9175);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_9176);
            }
        } else {
            arg0.p2(0);
        }
        if (this.field_9177 !== undefined) {
            arg0.p2(this.field_9177.length);
            for (let var7 = 0; var7 < this.field_9177.length; var7++) {
                const var8 = this.field_9177[var7] as {
                    // 831 obf: f._pho
                    field_9174: number;
                    // 831 obf: f._php
                    field_9175: number;
                    // 831 obf: f._cbl
                    vertexA: number;
                    // 831 obf: f._cbm
                    vertexB: number;
                    // 831 obf: f._cbn
                    vertexC: number;
                    // 831 obf: f._phq
                    field_9176: number;
                    // 831 obf: f._phs
                    field_9178: number;
                    // 831 obf: f._phu
                    field_9179: number;
                };
                arg0.p2(var8.field_9178);
                arg0.p2(var8.field_9179);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_9026);
                arg0.p2(var10.field_9180);
                arg0.p2(var10.field_9181);
                arg0.p2(var10.field_9028);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 831 obf: f.fau._pkx
    method_6953(
        arg0: {
            // 831 obf: f._lhh
            p1: (arg0: number) => void;

            // 831 obf: f._loz
            p4: (arg0: number) => void;

            // 831 obf: f._lpe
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

    // 831 obf: f.fau._pkz
    method_6954<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 831 obf: f._lpi
            g1: () => number;

            // 831 obf: f._lpp
            g4: () => number;

            // 831 obf: f._lpw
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

    // 831 obf: f.fau._pla
    clone(): Model {
        let var1:
            { field_9174: number; field_9175: number; vertexA: number; vertexB: number; vertexC: number; field_9176: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_9174: number;
                field_9175: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9176: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 831 obf: f._pho
                    field_9174: number;
                    // 831 obf: f._php
                    field_9175: number;
                    // 831 obf: f._cbl
                    vertexA: number;
                    // 831 obf: f._cbm
                    vertexB: number;
                    // 831 obf: f._cbn
                    vertexC: number;
                    // 831 obf: f._phq
                    field_9176: number;
                    // 831 obf: f._phs
                    field_9178: number;
                    // 831 obf: f._phu
                    field_9179: number;
                };
                var1[var2] = {
                    field_9174: var3.field_9174,
                    field_9175: var3.field_9175,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_9176: var3.field_9176
                };
            }
        }
        let var4: { field_9178: number; field_9179: number }[] | undefined;
        if (this.field_9177 !== undefined) {
            var4 = new Array<{ field_9178: number; field_9179: number }>(this.field_9177.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.field_9177[var5] as {
                    // 831 obf: f._pho
                    field_9174: number;
                    // 831 obf: f._php
                    field_9175: number;
                    // 831 obf: f._cbl
                    vertexA: number;
                    // 831 obf: f._cbm
                    vertexB: number;
                    // 831 obf: f._cbn
                    vertexC: number;
                    // 831 obf: f._phq
                    field_9176: number;
                    // 831 obf: f._phs
                    field_9178: number;
                    // 831 obf: f._phu
                    field_9179: number;
                };
                var4[var5] = {
                    field_9178: var6.field_9178,
                    field_9179: var6.field_9179
                };
            }
        }
        let var7: { field_9026: number; field_9180: number; field_9181: number | undefined; field_9028: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_9026: number; field_9180: number; field_9181: number | undefined; field_9028: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_9026: var9.field_9026,
                    field_9180: var9.field_9180,
                    field_9181: var9.field_9181,
                    field_9028: var9.field_9028
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.field_9143 !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.field_9143.length; var11++) {
                if (this.field_9143[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.field_9143[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                field_9137: this.field_9137,
                vertexCount: this.vertexCount,
                field_9138: this.field_9138,
                field_9139: new Int32Array(this.field_9139!.buffer.slice(0)),
                field_9140: new Int32Array(this.field_9140!.buffer.slice(0)),
                field_9141: new Int32Array(this.field_9141!.buffer.slice(0)),
                field_9142: this.field_9142 === undefined ? undefined : new Int32Array(this.field_9142.buffer.slice(0)),
                field_9143: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                field_9144: this.field_9144 === undefined ? undefined : new Uint16Array(this.field_9144.buffer.slice(0)),
                faceCount: this.faceCount,
                field_9145: this.field_9145 === undefined ? undefined : new Int16Array(this.field_9145.buffer.slice(0)),
                field_9146: this.field_9146 === undefined ? undefined : new Int16Array(this.field_9146.buffer.slice(0)),
                field_9147: this.field_9147 === undefined ? undefined : new Int16Array(this.field_9147.buffer.slice(0)),
                field_9148: this.field_9148 === undefined ? undefined : new Int8Array(this.field_9148.buffer.slice(0)),
                field_9149: this.field_9149 === undefined ? undefined : new Int8Array(this.field_9149.buffer.slice(0)),
                field_9150: this.field_9150,
                field_9151: this.field_9151 === undefined ? undefined : new Uint16Array(this.field_9151.buffer.slice(0)),
                field_9152: this.field_9152 === undefined ? undefined : new Uint16Array(this.field_9152.buffer.slice(0)),
                field_9153: this.field_9153 === undefined ? undefined : new Int8Array(this.field_9153.buffer.slice(0)),
                field_9154: this.field_9154,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                field_9155: this.field_9155 === undefined ? undefined : new Int32Array(this.field_9155.buffer.slice(0)),
                field_9156: this.field_9156 === undefined ? undefined : new Int16Array(this.field_9156.buffer.slice(0)),
                field_9157: this.field_9157 === undefined ? undefined : new Uint8Array(this.field_9157.buffer.slice(0)),
                field_9158: this.field_9158 === undefined ? undefined : new Uint8Array(this.field_9158.buffer.slice(0)),
                field_9159: this.field_9159 === undefined ? undefined : new Uint8Array(this.field_9159.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_9160: this.field_9160,
                field_9161: this.field_9161 === undefined ? undefined : new Int8Array(this.field_9161.buffer.slice(0)),
                field_9162: this.field_9162 === undefined ? undefined : new Int16Array(this.field_9162.buffer.slice(0)),
                field_9163: this.field_9163 === undefined ? undefined : new Int16Array(this.field_9163.buffer.slice(0)),
                field_9164: this.field_9164 === undefined ? undefined : new Int16Array(this.field_9164.buffer.slice(0)),
                field_9165: this.field_9165 === undefined ? undefined : new Int32Array(this.field_9165.buffer.slice(0)),
                field_9166: this.field_9166 === undefined ? undefined : new Int32Array(this.field_9166.buffer.slice(0)),
                field_9167: this.field_9167 === undefined ? undefined : new Int32Array(this.field_9167.buffer.slice(0)),
                field_9168: this.field_9168 === undefined ? undefined : new Int8Array(this.field_9168.buffer.slice(0)),
                field_9169: this.field_9169 === undefined ? undefined : new Int8Array(this.field_9169.buffer.slice(0)),
                field_9170: this.field_9170 === undefined ? undefined : new Int8Array(this.field_9170.buffer.slice(0)),
                field_9171: this.field_9171 === undefined ? undefined : new Int8Array(this.field_9171.buffer.slice(0)),
                field_9172: this.field_9172 === undefined ? undefined : new Int8Array(this.field_9172.buffer.slice(0)),
                field_9173: this.field_9173,
                field_9051: this.field_9051 === undefined ? undefined : new Float32Array(this.field_9051.buffer.slice(0)),
                v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
                particleEmitter: var1,
                field_9177: var4,
                billboard: var7
            }
        );
    }

    // 831 obf: f.fau._gmk
    method_6871(arg0: {
        // 831 obf: f._bhw
        method_6777: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_9808) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_6777(this.billboard[var6].field_9026);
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

    // 831 obf: f.fau.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9139![var1] += arg0[0];
            this.field_9140![var1] += arg0[1];
            this.field_9141![var1] += arg0[2];
        }
        method_7257.call(this);
    }

    // 831 obf: f.fau.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.field_9139![var3] * var2 - this.field_9140![var3] * var1) >> Trig.field_8777;
                this.field_9140![var3] = (this.field_9140![var3] * var2 + this.field_9139![var3] * var1) >> Trig.field_8777;
                this.field_9139![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.field_9140![var7] * var6 + this.field_9141![var7] * var5) >> Trig.field_8777;
                this.field_9141![var7] = (this.field_9141![var7] * var6 - this.field_9140![var7] * var5) >> Trig.field_8777;
                this.field_9140![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.field_9141![var11] * var9 + this.field_9139![var11] * var10) >> Trig.field_8777;
                this.field_9141![var11] = (this.field_9141![var11] * var10 - this.field_9139![var11] * var9) >> Trig.field_8777;
                this.field_9139![var11] = var12;
            }
        }
    }

    // 831 obf: f.fau._plb
    method_6955(arg0: number): undefined;
    method_6955(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9139![var1] <<= arg0;
            this.field_9140![var1] <<= arg0;
            this.field_9141![var1] <<= arg0;
        }
        if (this.field_9160 > 0) {
            if (this.field_9165 !== undefined) {
                for (let var2 = 0; var2 < this.field_9165.length; var2++) {
                    this.field_9165[var2] <<= arg0;
                    this.field_9166![var2] <<= arg0;
                    if (this.field_9161![var2] !== 1) {
                        this.field_9167![var2] <<= arg0;
                    }
                }
            }
        }
        method_7257.call(this);
    }

    // 831 obf: f.fau.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9139![var1] *= arg0;
            this.field_9140![var1] *= arg1;
            this.field_9141![var1] *= arg2;
        }
        if (this.field_9160 > 0) {
            if (this.field_9165 !== undefined) {
                for (let var2 = 0; var2 < this.field_9165.length; var2++) {
                    this.field_9165[var2] *= arg0;
                    this.field_9166![var2] *= arg1;
                    if (this.field_9161![var2] !== 1) {
                        this.field_9167![var2] *= arg2;
                    }
                }
            }
        }
        method_7257.call(this);
    }

    // 831 obf: f.fau._plc
    method_6956(): void;
    method_6956(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9141![var1] = -this.field_9141![var1];
        }
        const var2 = this.field_9146;
        this.field_9146 = this.field_9147;
        this.field_9147 = var2;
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
        method_7257.call(this);
    }

    // 831 obf: f.fau._ple
    method_6957(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_6957(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_9152![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.field_9152![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7257.call(this);
        }
    }

    // 831 obf: f.fau._plg
    method_6958(arg0: number, arg1: number): void;
    method_6958(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_9152![var2];
            if (var3 === arg0) {
                this.field_9152![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_7257.call(this);
        }
    }

    // 831 obf: f.fau._pli
    method_6959(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_6959(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_9808;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7257.call(this);
        }
    }

    // 831 obf: f.fau._plk
    method_6960(arg0: number): void;
    method_6960(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.field_9152![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.field_9152![var1] = (var2 & -128) | var3;
        }
        this.field_9154 = arg0;
        method_7257.call(this);
    }

    // 831 obf: f.fau._pln
    method_6961(): undefined {
        if (this.field_9142 === undefined || this.field_9143 !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.field_9138;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.field_9142[var4];
            if (var5 !== field_9805) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.field_9143 = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.field_9143[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.field_9142[var7];
            if (var8 !== field_9805) {
                this.field_9143[var8][var1[var8]++] = var7;
            }
        }
    }

    // 831 obf: f.fau._glq
    method_6795(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: f.fau.v
method_7257 = function initializeModel(this: Model): void {
    this.field_9182 = field_9804++;
};

// 831 obf: f.fau.K
method_7258 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_9019) {
        throw new Error('2762 ' + var11);
    }
    this.field_9184 = var4.g1();
    this.field_9137 = var4.g1();
    var4.setPos(arg0!.getSize() - field_9827);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.field_9160 = var4.g2();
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
    if (this.field_9160 > 0) {
        this.field_9161 = new Int8Array(this.field_9160);
        var4.setPos(field_9826);
        for (let var35 = 0; var35 < this.field_9160; var35++) {
            const var36 = (this.field_9161[var35] = var4.g1s());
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
    let var37 = field_9826 + this.field_9160;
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
    if (this.field_9137 === 14) {
        var54 = 7;
    } else if (this.field_9137 >= 15) {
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
        var64.pos = arg0!.getSize() - field_9827 - 1;
        var64.pos -= var64.g1() - 1;
        this.field_9173 = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.field_9173 * 2;
    }
    this.field_9139 = new Int32Array(this.vertexCount);
    this.field_9140 = new Int32Array(this.vertexCount);
    this.field_9141 = new Int32Array(this.vertexCount);
    this.field_9145 = new Int16Array(this.faceCount);
    this.field_9146 = new Int16Array(this.faceCount);
    this.field_9147 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.field_9142 = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.field_9148 = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.field_9149 = new Int8Array(this.faceCount);
    } else {
        this.field_9150 = var20;
    }
    if (var21) {
        this.field_9153 = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.field_9155 = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.field_9160 > 0 || this.field_9173 > 0) {
            this.field_9151 = new Uint16Array(this.faceCount);
        }
    }
    this.field_9152 = new Uint16Array(this.faceCount);
    if (this.field_9160 > 0) {
        this.field_9162 = new Int16Array(this.field_9160);
        this.field_9163 = new Int16Array(this.field_9160);
        this.field_9164 = new Int16Array(this.field_9160);
        if (var33 > 0) {
            this.field_9165 = new Int32Array(this.field_9160);
            this.field_9166 = new Int32Array(this.field_9160);
            this.field_9167 = new Int32Array(this.field_9160);
            this.field_9171 = new Int8Array(this.field_9160);
            this.field_9172 = new Int8Array(this.field_9160);
            this.field_9168 = new Int8Array(this.field_9160);
        }
        if (var34 > 0) {
            this.field_9169 = new Int8Array(this.field_9160);
            this.field_9170 = new Int8Array(this.field_9160);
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
        var67 = this.field_9139[var70] = var67 + var72;
        var68 = this.field_9140[var70] = var68 + var73;
        var69 = this.field_9141[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.field_9142![var70] = var8.gSmart1or2null();
            } else {
                this.field_9142![var70] = var8.g1();
                if (this.field_9142![var70] === 255) {
                    this.field_9142![var70] = field_9805;
                }
            }
        }
    }
    if (this.field_9173 > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.field_9144 = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.field_9144[var2] = var3;
            var3 += var4.g1();
        }
        this.field_9157 = new Uint8Array(this.faceCount);
        this.field_9158 = new Uint8Array(this.faceCount);
        this.field_9159 = new Uint8Array(this.faceCount);
        this.field_9051 = new Float32Array(this.field_9173);
        this.v = new Float32Array(this.field_9173);
        for (var2 = 0; var2 < this.field_9173; ++var2) {
            this.field_9051[var2] = var5.g2s() / 4096;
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
        this.field_9152[var75] = var4.g2();
        if (var13) {
            this.field_9148![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.field_9149![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.field_9153![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.field_9155![var75] = var8.gSmart1or2null();
            } else {
                this.field_9155![var75] = var8.g1();
                if (this.field_9155![var75] === 255) {
                    this.field_9155![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.field_9151 !== undefined) {
            if (this.faceMaterials![var75] !== field_9808) {
                if (this.field_9137 >= 16) {
                    this.field_9151[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.field_9151[var75] = var10.g1() - 1;
                }
            } else {
                this.field_9151[var75] = field_9809;
            }
        }
    }
    this.field_9138 = -1;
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
            this.field_9145[var83] = var79;
            this.field_9146[var83] = var80;
            this.field_9147[var83] = var81;
            if (var79 > this.field_9138) {
                this.field_9138 = var79;
            }
            if (var80 > this.field_9138) {
                this.field_9138 = var80;
            }
            if (var81 > this.field_9138) {
                this.field_9138 = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9145[var83] = var79;
            this.field_9146[var83] = var80;
            this.field_9147[var83] = var81;
            if (var81 > this.field_9138) {
                this.field_9138 = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9145[var83] = var79;
            this.field_9146[var83] = var80;
            this.field_9147[var83] = var81;
            if (var81 > this.field_9138) {
                this.field_9138 = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9145[var83] = var79;
            this.field_9146[var83] = var80;
            this.field_9147[var83] = var81;
            if (var81 > this.field_9138) {
                this.field_9138 = var81;
            }
        }

        if (this.field_9173 > 0) {
            if ((var84 & 8) !== 0) {
                this.field_9157![var83] = var6.g1();
                this.field_9158![var83] = var6.g1();
                this.field_9159![var83] = var6.g1();
            }
        }
    }
    this.field_9138++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.field_9160; var87++) {
        const var88 = this.field_9161![var87];
        if (var88 === 0) {
            this.field_9162![var87] = var4.g2s();
            this.field_9163![var87] = var4.g2s();
            this.field_9164![var87] = var4.g2s();
        } else {
            this.field_9162![var87] = var5.g2s();
            this.field_9163![var87] = var5.g2s();
            this.field_9164![var87] = var5.g2s();
            if (this.field_9137 < 15) {
                this.field_9165![var87] = var6.g2();
                if (this.field_9137 < 14) {
                    this.field_9166![var87] = var6.g2();
                } else {
                    this.field_9166![var87] = var6.g3();
                }
                this.field_9167![var87] = var6.g2();
            } else {
                this.field_9165![var87] = var6.g3();
                this.field_9166![var87] = var6.g3();
                this.field_9167![var87] = var6.g3();
            }
            this.field_9171![var87] = var7.g1();
            this.field_9172![var87] = var8.g1s();
            this.field_9168![var87] = var9.g1s();
            if (var88 === 2) {
                this.field_9169![var87] = var9.g1s();
                this.field_9170![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_9174: number;
                field_9176: number;
                field_9175: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.field_9149![var92];
                }
                this.particleEmitter[var90] = {
                    field_9174: var91,
                    field_9175: var92,
                    vertexA: this.field_9145[var92],
                    vertexB: this.field_9146[var92],
                    vertexC: this.field_9147[var92],
                    field_9176: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.field_9177 = new Array<{ field_9178: number; field_9179: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.field_9177[var95] = {
                    field_9178: var96,
                    field_9179: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_9026: number; field_9180: number; field_9028: number; field_9181: number | undefined }>(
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
                    field_9026: var100,
                    field_9180: var101,
                    field_9181: var1,
                    field_9028: var102
                };
            }
        }
    }
};

// 831 obf: f.fau.k
method_7259 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6921: () => number;
              field_9173: number;
              method_6864: () => number;
              method_6922: () => number;
              method_6772: () => number;
              method_6923: () => unknown;
              method_6786: () => unknown;
              method_6924: () => number;
              method_6925: () => unknown;
              method_6926: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6927: () => number | boolean;
              vertexCount: number;
              method_6857: (arg0: number) => number;
              method_6858: (arg0: number) => number;
              method_6861: (arg0: number) => number;
              method_6863: (arg0: number) => number;
              faceCount: number;
              field_9145: number[];
              field_9146: number[];
              field_9147: number[];
              field_9139: number[];
              field_9140: number[];
              field_9141: number[];
              field_9144: number[];
              field_9051: number[];
              v: number[];
              field_9142: number[];
              method_6928: (arg0: number) => number;
              method_6787: (arg0: number) => number;
              method_6929: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6780: (arg0: number) => unknown;
              field_9157: number[];
              field_9158: number[];
              field_9159: number[];
              method_6930: (arg0: number) => number;
              method_6865: (arg0: number) => number;
              method_6931: (arg0: number, arg1: number) => number;
              method_6932: (arg0: number) => number;
              method_6933: (arg0: number) => number;
              method_6934: (arg0: number) => number;
              field_9151: number[];
              method_6935: (arg0: number) => number;
              method_6936: (arg0: number) => unknown;
              method_6937: (arg0: number) => unknown;
              method_6938: (arg0: number) => unknown;
              method_6939: (arg0: number) => number;
              method_6940: (arg0: number) => number;
              method_6941: (arg0: number) => number;
              method_6942: (arg0: number) => number;
              method_6943: (arg0: number) => number;
              method_6944: (arg0: number) => number;
              method_6945: (arg0: number) => number;
              method_6946: (arg0: number) => number;
              method_6796: (arg0: unknown) => number;
              method_6797: (arg0: unknown) => number;
              method_6798: (arg0: unknown) => number;
              method_6779: (arg0: unknown) => number;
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
    this.field_9150 = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 831 obf: f._glj
            getVertexCount: () => number;

            // 831 obf: f._glw
            getFaceCount: () => number;

            // 831 obf: f._pit
            method_6921: () => number;
            // 831 obf: f._phm
            field_9173: number;

            // 831 obf: f._dmh
            method_6864: () => number;

            // 831 obf: f._pjv
            method_6922: () => number;

            // 831 obf: f._gmv
            method_6772: () => number;

            // 831 obf: f._pig
            method_6923: () => unknown;

            // 831 obf: f._gmu
            method_6786: () => unknown;

            // 831 obf: f._pik
            method_6924: () => number;

            // 831 obf: f._piq
            method_6925: () => unknown;

            // 831 obf: f._pim
            method_6926: () => unknown;

            // 831 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 831 obf: f._pis
            method_6927: () => number | boolean;
            // 831 obf: f._pff
            vertexCount: number;

            // 831 obf: f._pkb
            method_6857: (arg0: number) => number;

            // 831 obf: f._pkd
            method_6858: (arg0: number) => number;

            // 831 obf: f._pkl
            method_6861: (arg0: number) => number;

            // 831 obf: f._pkg
            method_6863: (arg0: number) => number;
            // 831 obf: f._cab
            faceCount: number;
            // 831 obf: f._pfq
            field_9145: number[];
            // 831 obf: f._pfr
            field_9146: number[];
            // 831 obf: f._pfs
            field_9147: number[];
            // 831 obf: f._pfj
            field_9139: number[];
            // 831 obf: f._pfl
            field_9140: number[];
            // 831 obf: f._pfm
            field_9141: number[];
            // 831 obf: f._pfp
            field_9144: number[];
            // 831 obf: f._gmc
            field_9051: number[];
            // 831 obf: f._gmd
            v: number[];
            // 831 obf: f._pfn
            field_9142: number[];

            // 831 obf: f._pih
            method_6928: (arg0: number) => number;

            // 831 obf: f._pii
            method_6787: (arg0: number) => number;

            // 831 obf: f._pir
            method_6929: (arg0: number) => number;

            // 831 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 831 obf: f._bib
            method_6780: (arg0: number) => unknown;
            // 831 obf: f._pgj
            field_9157: number[];
            // 831 obf: f._pgl
            field_9158: number[];
            // 831 obf: f._pgn
            field_9159: number[];

            // 831 obf: f._pio
            method_6930: (arg0: number) => number;

            // 831 obf: f._pjo
            method_6865: (arg0: number) => number;

            // 831 obf: f._pjs
            method_6931: (arg0: number, arg1: number) => number;

            // 831 obf: f._pjq
            method_6932: (arg0: number) => number;

            // 831 obf: f._pjx
            method_6933: (arg0: number) => number;

            // 831 obf: f._pjz
            method_6934: (arg0: number) => number;
            // 831 obf: f._pga
            field_9151: number[];

            // 831 obf: f._piv
            method_6935: (arg0: number) => number;

            // 831 obf: f._pix
            method_6936: (arg0: number) => unknown;

            // 831 obf: f._piy
            method_6937: (arg0: number) => unknown;

            // 831 obf: f._piz
            method_6938: (arg0: number) => unknown;

            // 831 obf: f._pja
            method_6939: (arg0: number) => number;

            // 831 obf: f._pjc
            method_6940: (arg0: number) => number;

            // 831 obf: f._pje
            method_6941: (arg0: number) => number;

            // 831 obf: f._pjk
            method_6942: (arg0: number) => number;

            // 831 obf: f._pjm
            method_6943: (arg0: number) => number;

            // 831 obf: f._pjg
            method_6944: (arg0: number) => number;

            // 831 obf: f._pji
            method_6945: (arg0: number) => number;

            // 831 obf: f._pjj
            method_6946: (arg0: number) => number;

            // 831 obf: f._gll
            method_6796: (arg0: unknown) => number;

            // 831 obf: f._gln
            method_6797: (arg0: unknown) => number;

            // 831 obf: f._glp
            method_6798: (arg0: unknown) => number;

            // 831 obf: f._bhz
            method_6779: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.field_9160 += var12.method_6921();
            this.field_9173 += var12.field_9173;
            var8 += var12.method_6864();
            var9 += var12.method_6922();
            var10 += var12.method_6772();
            var2 = +var2 | +(var12.method_6923() as number);
            if (var12.method_6786()) {
                var3 = true;
            } else {
                if (this.field_9150 === undefined) {
                    this.field_9150 = var12.method_6924();
                }
                if (this.field_9150 !== var12.method_6924()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_6925() as number);
            var5 = +var5 | +(var12.method_6926() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_6927();
        }
    }
    this.field_9139 = new Int32Array(this.vertexCount);
    this.field_9140 = new Int32Array(this.vertexCount);
    this.field_9141 = new Int32Array(this.vertexCount);
    this.field_9142 = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.field_9145 = new Int16Array(this.faceCount);
    this.field_9146 = new Int16Array(this.faceCount);
    this.field_9147 = new Int16Array(this.faceCount);
    if (var2) {
        this.field_9148 = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.field_9149 = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.field_9153 = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.field_9151 = new Uint16Array(this.faceCount);
    }
    this.field_9152 = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
        this.field_9155 = new Int32Array(this.faceCount);
    }
    this.field_9156 = new Int16Array(this.faceCount);
    if (this.field_9160 > 0) {
        this.field_9161 = new Int8Array(this.field_9160);
        this.field_9162 = new Int16Array(this.field_9160);
        this.field_9163 = new Int16Array(this.field_9160);
        this.field_9164 = new Int16Array(this.field_9160);
        this.field_9165 = new Int32Array(this.field_9160);
        this.field_9166 = new Int32Array(this.field_9160);
        this.field_9167 = new Int32Array(this.field_9160);
        this.field_9171 = new Int8Array(this.field_9160);
        this.field_9172 = new Int8Array(this.field_9160);
        this.field_9168 = new Int8Array(this.field_9160);
        this.field_9169 = new Int8Array(this.field_9160);
        this.field_9170 = new Int8Array(this.field_9160);
    }
    if (var10 > 0) {
        this.billboard = new Array<{ field_9026: number; field_9180: number; field_9028: number; field_9181: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_9174: number;
            field_9176: number;
            field_9175: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.field_9177 = new Array<{ field_9178: number; field_9179: number }>(var9);
    }
    if (this.field_9173 > 0) {
        this.field_9051 = new Float32Array(this.field_9173);
        this.v = new Float32Array(this.field_9173);
        this.field_9144 = new Uint16Array(this.vertexCount);
        this.field_9157 = new Uint8Array(this.faceCount);
        this.field_9158 = new Uint8Array(this.faceCount);
        this.field_9159 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.field_9173);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.field_9160 = 0;
    this.field_9173 = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 831 obf: f._glj
            getVertexCount: () => number;

            // 831 obf: f._glw
            getFaceCount: () => number;

            // 831 obf: f._pit
            method_6921: () => number;
            // 831 obf: f._phm
            field_9173: number;

            // 831 obf: f._dmh
            method_6864: () => number;

            // 831 obf: f._pjv
            method_6922: () => number;

            // 831 obf: f._gmv
            method_6772: () => number;

            // 831 obf: f._pig
            method_6923: () => unknown;

            // 831 obf: f._gmu
            method_6786: () => unknown;

            // 831 obf: f._pik
            method_6924: () => number;

            // 831 obf: f._piq
            method_6925: () => unknown;

            // 831 obf: f._pim
            method_6926: () => unknown;

            // 831 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 831 obf: f._pis
            method_6927: () => number | boolean;
            // 831 obf: f._pff
            vertexCount: number;

            // 831 obf: f._pkb
            method_6857: (arg0: number) => number;

            // 831 obf: f._pkd
            method_6858: (arg0: number) => number;

            // 831 obf: f._pkl
            method_6861: (arg0: number) => number;

            // 831 obf: f._pkg
            method_6863: (arg0: number) => number;
            // 831 obf: f._cab
            faceCount: number;
            // 831 obf: f._pfq
            field_9145: number[];
            // 831 obf: f._pfr
            field_9146: number[];
            // 831 obf: f._pfs
            field_9147: number[];
            // 831 obf: f._pfj
            field_9139: number[];
            // 831 obf: f._pfl
            field_9140: number[];
            // 831 obf: f._pfm
            field_9141: number[];
            // 831 obf: f._pfp
            field_9144: number[];
            // 831 obf: f._gmc
            field_9051: number[];
            // 831 obf: f._gmd
            v: number[];
            // 831 obf: f._pfn
            field_9142: number[];

            // 831 obf: f._pih
            method_6928: (arg0: number) => number;

            // 831 obf: f._pii
            method_6787: (arg0: number) => number;

            // 831 obf: f._pir
            method_6929: (arg0: number) => number;

            // 831 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 831 obf: f._bib
            method_6780: (arg0: number) => unknown;
            // 831 obf: f._pgj
            field_9157: number[];
            // 831 obf: f._pgl
            field_9158: number[];
            // 831 obf: f._pgn
            field_9159: number[];

            // 831 obf: f._pio
            method_6930: (arg0: number) => number;

            // 831 obf: f._pjo
            method_6865: (arg0: number) => number;

            // 831 obf: f._pjs
            method_6931: (arg0: number, arg1: number) => number;

            // 831 obf: f._pjq
            method_6932: (arg0: number) => number;

            // 831 obf: f._pjx
            method_6933: (arg0: number) => number;

            // 831 obf: f._pjz
            method_6934: (arg0: number) => number;
            // 831 obf: f._pga
            field_9151: number[];

            // 831 obf: f._piv
            method_6935: (arg0: number) => number;

            // 831 obf: f._pix
            method_6936: (arg0: number) => unknown;

            // 831 obf: f._piy
            method_6937: (arg0: number) => unknown;

            // 831 obf: f._piz
            method_6938: (arg0: number) => unknown;

            // 831 obf: f._pja
            method_6939: (arg0: number) => number;

            // 831 obf: f._pjc
            method_6940: (arg0: number) => number;

            // 831 obf: f._pje
            method_6941: (arg0: number) => number;

            // 831 obf: f._pjk
            method_6942: (arg0: number) => number;

            // 831 obf: f._pjm
            method_6943: (arg0: number) => number;

            // 831 obf: f._pjg
            method_6944: (arg0: number) => number;

            // 831 obf: f._pji
            method_6945: (arg0: number) => number;

            // 831 obf: f._pjj
            method_6946: (arg0: number) => number;

            // 831 obf: f._gll
            method_6796: (arg0: unknown) => number;

            // 831 obf: f._gln
            method_6797: (arg0: unknown) => number;

            // 831 obf: f._glp
            method_6798: (arg0: unknown) => number;

            // 831 obf: f._bhz
            method_6779: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_6772();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_9026: var20.method_6857(var23),
                    field_9180: var20.method_6858(var23) + this.faceCount,
                    field_9181: var20.method_6861(var23),
                    field_9028: var20.method_6863(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.field_9145[var24];
                var17[1] = var20.field_9146[var24];
                var17[2] = var20.field_9147[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.field_9139[var26];
                    const var28 = var20.field_9140[var26];
                    const var29 = var20.field_9141[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.field_9139[var1] && var28 == this.field_9140[var1] && var29 == this.field_9141[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.field_9173 > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.field_9144[var26 + 1] : var20.field_9173) - var20.field_9144[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.field_9051![this.field_9173] = var20.field_9051[var20.field_9144[var26] + var31];
                            this.v![this.field_9173] = var20.v[var20.field_9144[var26] + var31];
                            var14[this.field_9173] = (var1 << 16) | (var13[var1] + var31);
                            this.field_9173++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.field_9139[this.vertexCount] = var27;
                        this.field_9140[this.vertexCount] = var28;
                        this.field_9141[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.field_9142[this.vertexCount] = var20.field_9142 != null ? var20.field_9142[var26] : field_9805;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_6923()) {
                        this.field_9148![this.faceCount] = var20.method_6928(var33);
                    }
                }
                if (var3) {
                    if (var20.method_6786()) {
                        this.field_9149![this.faceCount] = var20.method_6787(var33);
                    } else {
                        this.field_9149![this.faceCount] = var20.method_6924();
                    }
                }
                if (var4) {
                    if (var20.method_6925()) {
                        this.field_9153![this.faceCount] = var20.method_6929(var33);
                    } else {
                        this.field_9153![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_9808;
                    }
                }
                if (var7) {
                    if (var20.method_6927() && var20.method_6780(var33) !== undefined) {
                        this.field_9155![this.faceCount] = var20.method_6780(var33) as number;
                    } else {
                        this.field_9155![this.faceCount] = field_9806;
                    }
                }
                if (var20.field_9173 > 0) {
                    this.field_9157![this.faceCount] = var20.field_9157[var33] + var16[var20.field_9145[var33]];
                    this.field_9158![this.faceCount] = var20.field_9158[var33] + var16[var20.field_9146[var33]];
                    this.field_9159![this.faceCount] = var20.field_9159[var33] + var16[var20.field_9147[var33]];
                }
                this.field_9145[this.faceCount] = var15[var20.field_9145[var33]];
                this.field_9146[this.faceCount] = var15[var20.field_9146[var33]];
                this.field_9147[this.faceCount] = var15[var20.field_9147[var33]];
                this.field_9156[this.faceCount] = var19;
                this.field_9152[this.faceCount] = var20.method_6930(var33);
                this.faceCount++;
            }
            const var34 = var20.method_6864();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_9174: number; field_9176: number; field_9175: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_9174: number; vertexA: number; vertexB: number; vertexC: number; field_9176: number }) = {
                    field_9174: var20.method_6865(var35),
                    vertexA: var15[var20.method_6931(var35, 0)],
                    vertexB: var15[var20.method_6931(var35, 1)],
                    vertexC: var15[var20.method_6931(var35, 2)],
                    field_9176: var20.method_6932(var35)
                };
                var8++;
            }
            const var36 = var20.method_6922();
            for (let var37 = 0; var37 < var36; var37++) {
                this.field_9177![var9] = {
                    field_9178: var20.method_6933(var37),
                    field_9179: var15[var20.method_6934(var37)]
                };
                var9++;
            }
        }
    }
    if (this.field_9173 > 0) {
        (
            SortUtils.method_6919 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_6919
        )(var14, this.field_9051, this.v, 0, this.field_9173 - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.field_9144![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.field_9138 = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 831 obf: f._glj
            getVertexCount: () => number;

            // 831 obf: f._glw
            getFaceCount: () => number;

            // 831 obf: f._pit
            method_6921: () => number;
            // 831 obf: f._phm
            field_9173: number;

            // 831 obf: f._dmh
            method_6864: () => number;

            // 831 obf: f._pjv
            method_6922: () => number;

            // 831 obf: f._gmv
            method_6772: () => number;

            // 831 obf: f._pig
            method_6923: () => unknown;

            // 831 obf: f._gmu
            method_6786: () => unknown;

            // 831 obf: f._pik
            method_6924: () => number;

            // 831 obf: f._piq
            method_6925: () => unknown;

            // 831 obf: f._pim
            method_6926: () => unknown;

            // 831 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 831 obf: f._pis
            method_6927: () => number | boolean;
            // 831 obf: f._pff
            vertexCount: number;

            // 831 obf: f._pkb
            method_6857: (arg0: number) => number;

            // 831 obf: f._pkd
            method_6858: (arg0: number) => number;

            // 831 obf: f._pkl
            method_6861: (arg0: number) => number;

            // 831 obf: f._pkg
            method_6863: (arg0: number) => number;
            // 831 obf: f._cab
            faceCount: number;
            // 831 obf: f._pfq
            field_9145: number[];
            // 831 obf: f._pfr
            field_9146: number[];
            // 831 obf: f._pfs
            field_9147: number[];
            // 831 obf: f._pfj
            field_9139: number[];
            // 831 obf: f._pfl
            field_9140: number[];
            // 831 obf: f._pfm
            field_9141: number[];
            // 831 obf: f._pfp
            field_9144: number[];
            // 831 obf: f._gmc
            field_9051: number[];
            // 831 obf: f._gmd
            v: number[];
            // 831 obf: f._pfn
            field_9142: number[];

            // 831 obf: f._pih
            method_6928: (arg0: number) => number;

            // 831 obf: f._pii
            method_6787: (arg0: number) => number;

            // 831 obf: f._pir
            method_6929: (arg0: number) => number;

            // 831 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 831 obf: f._bib
            method_6780: (arg0: number) => unknown;
            // 831 obf: f._pgj
            field_9157: number[];
            // 831 obf: f._pgl
            field_9158: number[];
            // 831 obf: f._pgn
            field_9159: number[];

            // 831 obf: f._pio
            method_6930: (arg0: number) => number;

            // 831 obf: f._pjo
            method_6865: (arg0: number) => number;

            // 831 obf: f._pjs
            method_6931: (arg0: number, arg1: number) => number;

            // 831 obf: f._pjq
            method_6932: (arg0: number) => number;

            // 831 obf: f._pjx
            method_6933: (arg0: number) => number;

            // 831 obf: f._pjz
            method_6934: (arg0: number) => number;
            // 831 obf: f._pga
            field_9151: number[];

            // 831 obf: f._piv
            method_6935: (arg0: number) => number;

            // 831 obf: f._pix
            method_6936: (arg0: number) => unknown;

            // 831 obf: f._piy
            method_6937: (arg0: number) => unknown;

            // 831 obf: f._piz
            method_6938: (arg0: number) => unknown;

            // 831 obf: f._pja
            method_6939: (arg0: number) => number;

            // 831 obf: f._pjc
            method_6940: (arg0: number) => number;

            // 831 obf: f._pje
            method_6941: (arg0: number) => number;

            // 831 obf: f._pjk
            method_6942: (arg0: number) => number;

            // 831 obf: f._pjm
            method_6943: (arg0: number) => number;

            // 831 obf: f._pjg
            method_6944: (arg0: number) => number;

            // 831 obf: f._pji
            method_6945: (arg0: number) => number;

            // 831 obf: f._pjj
            method_6946: (arg0: number) => number;

            // 831 obf: f._gll
            method_6796: (arg0: unknown) => number;

            // 831 obf: f._gln
            method_6797: (arg0: unknown) => number;

            // 831 obf: f._glp
            method_6798: (arg0: unknown) => number;

            // 831 obf: f._bhz
            method_6779: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_6926() ? var43.field_9151[var45] : field_9809;
                    this.field_9151![var40++] = var46 !== field_9810 && var46 !== field_9809 ? var46 + this.field_9160 : var46;
                }
            }
            const var47 = var43.method_6921();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.field_9161![this.field_9160] = var43.method_6935(var48));
                if (var49 === 0) {
                    this.field_9162![this.field_9160] = method_7262.call(this, var43, var43.method_6936(var48), var42);
                    this.field_9163![this.field_9160] = method_7262.call(this, var43, var43.method_6937(var48), var42);
                    this.field_9164![this.field_9160] = method_7262.call(this, var43, var43.method_6938(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.field_9162![this.field_9160] = var43.method_6936(var48) as number;
                    this.field_9163![this.field_9160] = var43.method_6937(var48) as number;
                    this.field_9164![this.field_9160] = var43.method_6938(var48) as number;
                    this.field_9165![this.field_9160] = var43.method_6939(var48);
                    this.field_9166![this.field_9160] = var43.method_6940(var48);
                    this.field_9167![this.field_9160] = var43.method_6941(var48);
                    this.field_9171![this.field_9160] = var43.method_6942(var48);
                    this.field_9172![this.field_9160] = var43.method_6943(var48);
                    this.field_9168![this.field_9160] = var43.method_6944(var48);
                }
                if (var49 === 2) {
                    this.field_9169![this.field_9160] = var43.method_6945(var48);
                    this.field_9170![this.field_9160] = var43.method_6946(var48);
                }
                this.field_9160++;
            }
        }
    }
};

// 831 obf: f.fau.n
const method_7262 = function initializeModel(
    this: Model,
    arg0: {
        method_6796: (arg0: unknown) => number;
        method_6797: (arg0: unknown) => number;
        method_6798: (arg0: unknown) => number;
        method_6779: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_6796(arg1);
    const var2 = arg0.method_6797(arg1);
    const var3 = arg0.method_6798(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.field_9139![var4] && var2 === this.field_9140![var4] && var3 === this.field_9141![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.field_9139![this.vertexCount] = var1;
    this.field_9140![this.vertexCount] = var2;
    this.field_9141![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_6779(arg1);
    if (var5 === undefined) {
        var5 = field_9805;
    }
    this.field_9142![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 831 obf: f.fau.j
method_7260 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.field_9151 !== undefined) {
        const var2 = new Array<number>(this.field_9160);
        const var3 = new Array<number>(this.field_9160);
        const var4 = new Array<number>(this.field_9160);
        const var5 = new Array<number>(this.field_9160);
        const var6 = new Array<number>(this.field_9160);
        const var7 = new Array<number>(this.field_9160);
        for (let var8 = 0; var8 < this.field_9160; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.field_9151[var9] !== field_9810 && this.field_9151[var9] !== field_9809) {
                const var10 = this.field_9151[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.field_9145![var9];
                    } else if (var11 === 1) {
                        var1 = this.field_9146![var9];
                    } else {
                        var1 = this.field_9147![var9];
                    }

                    const var12 = this.field_9139![var1];
                    const var13 = -this.field_9140![var1];
                    const var14 = this.field_9141![var1];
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
        this.field_9185 = new Array<Float32Array>(this.field_9160);
        this.field_9186 = new Array<Float32Array>(this.field_9160);
        for (let var15 = 0; var15 < this.field_9160; var15++) {
            const var16 = this.field_9161![var15];
            if (var16 > 0) {
                this.field_9185[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.field_9165![var15];
                    if (var17 === 0) {
                        field_9819[0] = 1;
                        field_9819[2] = 1;
                    } else if (var17 > 0) {
                        field_9819[0] = 1;
                        field_9819[2] = var17 / 1024;
                    } else {
                        field_9819[2] = 1;
                        field_9819[0] = -var17 / 1024;
                    }

                    field_9819[1] = 64 / this.field_9166![var15];
                } else if (var16 === 2) {
                    field_9819[0] = 64 / this.field_9165![var15];
                    field_9819[1] = 64 / this.field_9166![var15];
                    field_9819[2] = 64 / this.field_9167![var15];
                } else {
                    field_9819[0] = this.field_9165![var15] / 1024;
                    field_9819[1] = this.field_9166![var15] / 1024;
                    field_9819[2] = this.field_9167![var15] / 1024;
                }

                const var18 = (this.field_9171![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_9823[0] = var19;
                field_9823[1] = 0;
                field_9823[2] = var20;
                field_9823[3] = 0;
                field_9823[4] = 1;
                field_9823[5] = 0;
                field_9823[6] = -var20;
                field_9823[7] = 0;
                field_9823[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.field_9163![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.field_9162![var15] * this.field_9162![var15] + this.field_9164![var15] * this.field_9164![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_9823, field_9824);
                } else {
                    if (var24 != 0) {
                        var21 = -this.field_9164![var15] / var24;
                        var22 = this.field_9162![var15] / var24;
                    }
                    field_9822[0] = var19 + var21 * var21 * var23;
                    field_9822[1] = var22 * var20;
                    field_9822[2] = var22 * var21 * var23;
                    field_9822[3] = -var22 * var20;
                    field_9822[4] = var19;
                    field_9822[5] = var21 * var20;
                    field_9822[6] = var21 * var22 * var23;
                    field_9822[7] = -var21 * var20;
                    field_9822[8] = var19 + var22 * var22 * var23;
                    field_9824[0] = field_9823[0] * field_9822[0] + field_9823[1] * field_9822[3] + field_9823[2] * field_9822[6];
                    field_9824[1] = field_9823[0] * field_9822[1] + field_9823[1] * field_9822[4] + field_9823[2] * field_9822[7];
                    field_9824[2] = field_9823[0] * field_9822[2] + field_9823[1] * field_9822[5] + field_9823[2] * field_9822[8];
                    field_9824[3] = field_9823[3] * field_9822[0] + field_9823[4] * field_9822[3] + field_9823[5] * field_9822[6];
                    field_9824[4] = field_9823[3] * field_9822[1] + field_9823[4] * field_9822[4] + field_9823[5] * field_9822[7];
                    field_9824[5] = field_9823[3] * field_9822[2] + field_9823[4] * field_9822[5] + field_9823[5] * field_9822[8];
                    field_9824[6] = field_9823[6] * field_9822[0] + field_9823[7] * field_9822[3] + field_9823[8] * field_9822[6];
                    field_9824[7] = field_9823[6] * field_9822[1] + field_9823[7] * field_9822[4] + field_9823[8] * field_9822[7];
                    field_9824[8] = field_9823[6] * field_9822[2] + field_9823[7] * field_9822[5] + field_9823[8] * field_9822[8];
                }
                field_9824[0] *= field_9819[0];
                field_9824[1] *= field_9819[0];
                field_9824[2] *= field_9819[0];
                field_9824[3] *= field_9819[1];
                field_9824[4] *= field_9819[1];
                field_9824[5] *= field_9819[1];
                field_9824[6] *= field_9819[2];
                field_9824[7] *= field_9819[2];
                field_9824[8] *= field_9819[2];
                mat3_.transpose(field_9824);
                this.field_9186[var15] = mat3_.toMat4(field_9824);
            }
        }
    }
};

// 831 obf: f.fau.E
method_7261 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_9808) {
            let var11 = field_9809;
            if (this.field_9151 !== undefined) {
                var11 = this.field_9151[var4];
            }
            if (var11 === field_9809) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_9810) {
                const var12 = this.field_9144![this.field_9145![var4]] + this.field_9157![var4];
                const var13 = this.field_9144![this.field_9146![var4]] + this.field_9158![var4];
                const var14 = this.field_9144![this.field_9147![var4]] + this.field_9159![var4];
                var5 = this.field_9051![var12];
                var6 = this.v![var12];
                var7 = this.field_9051![var13];
                var8 = this.v![var13];
                var9 = this.field_9051![var14];
                var10 = this.v![var14];
            } else {
                const var15 = this.field_9161![var11];
                if (var15 === 0) {
                    var1 = this.field_9145![var4];
                    var2 = this.field_9146![var4];
                    var3 = this.field_9147![var4];
                    const var16 = this.field_9162![var11];
                    const var17 = this.field_9163![var11];
                    const var18 = this.field_9164![var11];
                    const var19 = this.field_9139![var16];
                    const var20 = this.field_9140![var16];
                    const var21 = this.field_9141![var16];
                    const var22 = this.field_9139![var17] - var19;
                    const var23 = this.field_9140![var17] - var20;
                    const var24 = this.field_9141![var17] - var21;
                    const var25 = this.field_9139![var18] - var19;
                    const var26 = this.field_9140![var18] - var20;
                    const var27 = this.field_9141![var18] - var21;
                    const var28 = this.field_9139![var1] - var19;
                    const var29 = this.field_9140![var1] - var20;
                    const var30 = this.field_9141![var1] - var21;
                    const var31 = this.field_9139![var2] - var19;
                    const var32 = this.field_9140![var2] - var20;
                    const var33 = this.field_9141![var2] - var21;
                    const var34 = this.field_9139![var3] - var19;
                    const var35 = this.field_9140![var3] - var20;
                    const var36 = this.field_9141![var3] - var21;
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
                    var1 = this.field_9145![var4];
                    var2 = this.field_9146![var4];
                    var3 = this.field_9147![var4];
                    field_9812[0] = this.field_9139![var1];
                    field_9812[1] = -this.field_9140![var1];
                    field_9812[2] = this.field_9141![var1];
                    field_9813[0] = this.field_9139![var2];
                    field_9813[1] = -this.field_9140![var2];
                    field_9813[2] = this.field_9141![var2];
                    field_9814[0] = this.field_9139![var3];
                    field_9814[1] = -this.field_9140![var3];
                    field_9814[2] = this.field_9141![var3];
                    const var44 = this.field_9185![var11];
                    const var45 = this.field_9186![var11];
                    const var46 = this.field_9172![var11];
                    const var47 = this.field_9168![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.field_9167![var11] / 1024;
                        let var49: {
                            // 831 obf: f._gmc
                            field_9051: number;
                            // 831 obf: f._gmd
                            v: number;
                        } = method_7264(field_9812, var44, var45, var48, var46, var47);
                        var5 = var49.field_9051;
                        var6 = var49.v;
                        var49 = method_7264(field_9813, var44, var45, var48, var46, var47);
                        var7 = var49.field_9051;
                        var8 = var49.v;
                        var49 = method_7264(field_9814, var44, var45, var48, var46, var47);
                        var9 = var49.field_9051;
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
                        const var51 = this.field_9169![var11] / 256;
                        const var52 = this.field_9170![var11] / 256;
                        vec3.subtract(field_9813, field_9812, field_9815);
                        vec3.subtract(field_9814, field_9812, field_9816);
                        vec3.cross(field_9816, field_9815, field_9817);
                        mat4_.multiplyVec3(var45, field_9817, field_9818);
                        field_9819[0] = 1 / (64 / this.field_9165![var11]);
                        field_9819[1] = 1 / (64 / this.field_9166![var11]);
                        field_9819[2] = 1 / (64 / this.field_9167![var11]);
                        vec3.multiply(field_9818, field_9819);
                        const var53 = method_7265(field_9818);
                        let var54: {
                            // 831 obf: f._gmc
                            field_9051: number;
                            // 831 obf: f._gmd
                            v: number;
                        } = method_7266(field_9812, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_9051;
                        var6 = var54.v;
                        var54 = method_7266(field_9813, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_9051;
                        var8 = var54.v;
                        var54 = method_7266(field_9814, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_9051;
                        var10 = var54.v;
                    } else if (var15 === 3) {
                        let var55: {
                            // 831 obf: f._gmc
                            field_9051: number;
                            // 831 obf: f._gmd
                            v: number;
                        } = method_7263(field_9812, var44, var45, var46, var47);
                        var5 = var55.field_9051;
                        var6 = var55.v;
                        var55 = method_7263(field_9813, var44, var45, var46, var47);
                        var7 = var55.field_9051;
                        var8 = var55.v;
                        var55 = method_7263(field_9814, var44, var45, var46, var47);
                        var9 = var55.field_9051;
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

// 831 obf: f.fau.o
const method_7263 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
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
        field_9051: var1,
        v: var2
    };
};

// 831 obf: f.fau.s
const method_7264 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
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
        field_9051: var1,
        v: var2
    };
};

// 831 obf: f.fau.B
const method_7265 = (arg0: Float32Array) => {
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

// 831 obf: f.fau.l
const method_7266 = (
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
        field_9051: var1,
        v: var2
    };
};

// 831 obf: f.fau
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: Model[],
        arg2?: {
            // 831 obf: f._pfe
            field_9137: number;
            // 831 obf: f._pff
            vertexCount: number;
            // 831 obf: f._pfh
            field_9138: number;
            // 831 obf: f._pfj
            field_9139: Int32Array;
            // 831 obf: f._pfl
            field_9140: Int32Array;
            // 831 obf: f._pfm
            field_9141: Int32Array;
            // 831 obf: f._pfn
            field_9142: Int32Array | undefined;
            // 831 obf: f._pfo
            field_9143: Int32Array[];
            // 831 obf: f._nkl
            vertexSource: Int16Array | undefined;
            // 831 obf: f._pfp
            field_9144: Uint16Array | undefined;
            // 831 obf: f._cab
            faceCount: number;
            // 831 obf: f._pfq
            field_9145: Int16Array | undefined;
            // 831 obf: f._pfr
            field_9146: Int16Array | undefined;
            // 831 obf: f._pfs
            field_9147: Int16Array | undefined;
            // 831 obf: f._pfu
            field_9148: Int8Array | undefined;
            // 831 obf: f._pfw
            field_9149: Int8Array | undefined;
            // 831 obf: f._pfy
            field_9150: number | undefined;
            // 831 obf: f._pga
            field_9151: Uint16Array | undefined;
            // 831 obf: f._pgc
            field_9152: Uint16Array | undefined;
            // 831 obf: f._pge
            field_9153: Int8Array | undefined;
            // 831 obf: f._cwn
            field_9154: number;
            // 831 obf: f._pgg
            faceMaterials: Uint16Array | undefined;
            // 831 obf: f._pgh
            field_9155: Int32Array | undefined;
            // 831 obf: f._pgi
            field_9156: Int16Array | undefined;
            // 831 obf: f._pgj
            field_9157: Uint8Array | undefined;
            // 831 obf: f._pgl
            field_9158: Uint8Array | undefined;
            // 831 obf: f._pgn
            field_9159: Uint8Array | undefined;
            // 831 obf: f._pgp
            faceUVs: Float32Array | undefined;
            // 831 obf: f._pgr
            field_9160: number;
            // 831 obf: f._pgs
            field_9161: Int8Array | undefined;
            // 831 obf: f._pgt
            field_9162: Int16Array | undefined;
            // 831 obf: f._pgv
            field_9163: Int16Array | undefined;
            // 831 obf: f._pgw
            field_9164: Int16Array | undefined;
            // 831 obf: f._pgy
            field_9165: Int32Array | undefined;
            // 831 obf: f._pgz
            field_9166: Int32Array | undefined;
            // 831 obf: f._pha
            field_9167: Int32Array | undefined;
            // 831 obf: f._phc
            field_9168: Int8Array | undefined;
            // 831 obf: f._phe
            field_9169: Int8Array | undefined;
            // 831 obf: f._phg
            field_9170: Int8Array | undefined;
            // 831 obf: f._phi
            field_9171: Int8Array | undefined;
            // 831 obf: f._phj
            field_9172: Int8Array | undefined;
            // 831 obf: f._phm
            field_9173: number;
            // 831 obf: f._gmc
            field_9051: Float32Array | undefined;
            // 831 obf: f._gmd
            v: Float32Array | undefined;
            // 831 obf: f._llk
            particleEmitter: {
                field_9174: number;
                field_9175: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9176: number;
            }[];
            // 831 obf: f._phn
            field_9177: { field_9178: number; field_9179: number }[];
            // 831 obf: f._llh
            billboard: { field_9026: number; field_9180: number; field_9181: number | undefined; field_9028: number }[];
        },
        arg3?: {
            // 831 obf: f._lpi
            g1: () => number;

            // 831 obf: f._lpl
            g2: () => number;

            // 831 obf: f._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 831 obf: f._lpp
            g4: () => number;

            // 831 obf: f._lpm
            g2s: () => number;
        }
    ): Model;
    readonly prototype: Model;
};
