import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 789 obf: f.fau
export type Model = ModelImpl;
// 789 obf: f.fau.v
let method_7126: (this: Model) => void;
// 789 obf: f.fau.K
let method_7127: (this: Model, arg0: Packet | undefined) => void;
// 789 obf: f.fau.k
let method_7128: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6790: () => number;
              field_8901: number;
              method_6733: () => number;
              method_6791: () => number;
              method_6641: () => number;
              method_6792: () => unknown;
              method_6655: () => unknown;
              method_6793: () => number;
              method_6794: () => unknown;
              method_6795: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6796: () => number | boolean;
              vertexCount: number;
              method_6726: (arg0: number) => number;
              method_6727: (arg0: number) => number;
              method_6730: (arg0: number) => number;
              method_6732: (arg0: number) => number;
              faceCount: number;
              field_8873: number[];
              field_8874: number[];
              field_8875: number[];
              field_8867: number[];
              field_8868: number[];
              field_8869: number[];
              field_8872: number[];
              field_8779: number[];
              v: number[];
              field_8870: number[];
              method_6797: (arg0: number) => number;
              method_6656: (arg0: number) => number;
              method_6798: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6649: (arg0: number) => unknown;
              field_8885: number[];
              field_8886: number[];
              field_8887: number[];
              method_6799: (arg0: number) => number;
              method_6734: (arg0: number) => number;
              method_6800: (arg0: number, arg1: number) => number;
              method_6801: (arg0: number) => number;
              method_6802: (arg0: number) => number;
              method_6803: (arg0: number) => number;
              field_8879: number[];
              method_6804: (arg0: number) => number;
              method_6805: (arg0: number) => unknown;
              method_6806: (arg0: number) => unknown;
              method_6807: (arg0: number) => unknown;
              method_6808: (arg0: number) => number;
              method_6809: (arg0: number) => number;
              method_6810: (arg0: number) => number;
              method_6811: (arg0: number) => number;
              method_6812: (arg0: number) => number;
              method_6813: (arg0: number) => number;
              method_6814: (arg0: number) => number;
              method_6815: (arg0: number) => number;
              method_6665: (arg0: unknown) => number;
              method_6666: (arg0: unknown) => number;
              method_6667: (arg0: unknown) => number;
              method_6648: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 789 obf: f.fau.j
let method_7129: (this: Model) => void;
// 789 obf: f.fau.E
let method_7130: (this: Model) => void;

// 789 obf: f.fau.m
let field_9532 = 0;
// 789 obf: f.fau.A
const field_9533 = -1;
// 789 obf: f.fau.G
const field_9534 = -1;
// 789 obf: f.fau.u
const field_9535 = 65535;
// 789 obf: f.fau.D
const field_9536 = 65535;
// 789 obf: f.fau.H
const field_9537 = 65535;
// 789 obf: f.fau.r
const field_9538 = 32766;
// 789 obf: f.fau.i
const field_9539 = 65535;
// 789 obf: f.fau.h
const field_9540 = new Float32Array(3);
// 789 obf: f.fau.e
const field_9541 = new Float32Array(3);
// 789 obf: f.fau.c
const field_9542 = new Float32Array(3);
// 789 obf: f.fau.y
const field_9543 = new Float32Array(3);
// 789 obf: f.fau.x
const field_9544 = new Float32Array(3);
// 789 obf: f.fau.q
const field_9545 = new Float32Array(3);
// 789 obf: f.fau.t
const field_9546 = new Float32Array(3);
// 789 obf: f.fau.a
const field_9547 = new Float32Array(3);
// 789 obf: f.fau.d
const field_9548 = new Float32Array(3);
// 789 obf: f.fau.g
const field_9549 = new Float32Array(3);
// 789 obf: f.fau.C
const field_9550 = mat3_.create();
// 789 obf: f.fau.z
const field_9551 = mat3_.create();
// 789 obf: f.fau.b
const field_9552 = mat3_.create();
// 789 obf: f.fau.p
const field_9553 = 1;
// 789 obf: f.fau.I
const field_9554 = 3;
// 789 obf: f.fau.F
const field_9555 = 26;
// 789 obf: f.fau
class ModelImpl {
    // 789 obf: f.fau._pex
    field_8910: number;
    // 789 obf: f.fau._pez
    private readonly field_8911: number;
    // 789 obf: f.fau._pfc
    field_8912: number | undefined;
    // 789 obf: f.fau._pfe
    field_8865: number;
    // 789 obf: f.fau._pff
    vertexCount: number;
    // 789 obf: f.fau._pfh
    field_8866: number;
    // 789 obf: f.fau._pfj
    field_8867: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfl
    field_8868: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfm
    field_8869: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfn
    field_8870: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfo
    field_8871: Int32Array<ArrayBuffer>[] | undefined;
    // 789 obf: f.fau._nkl
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfp
    field_8872: Uint16Array | undefined;
    // 789 obf: f.fau._cab
    faceCount: number;
    // 789 obf: f.fau._pfq
    field_8873: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfr
    field_8874: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfs
    field_8875: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfu
    field_8876: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfw
    field_8877: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pfy
    field_8878: number | undefined;
    // 789 obf: f.fau._pga
    field_8879: Uint16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgc
    field_8880: Uint16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pge
    field_8881: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._cwn
    field_8882: number;
    // 789 obf: f.fau._pgg
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgh
    field_8883: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgi
    field_8884: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgj
    field_8885: Uint8Array | undefined;
    // 789 obf: f.fau._pgl
    field_8886: Uint8Array | undefined;
    // 789 obf: f.fau._pgn
    field_8887: Uint8Array | undefined;
    // 789 obf: f.fau._pgp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgr
    field_8888: number;
    // 789 obf: f.fau._pgs
    field_8889: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgt
    field_8890: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgv
    field_8891: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgw
    field_8892: Int16Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgy
    field_8893: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pgz
    field_8894: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._pha
    field_8895: Int32Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._phc
    field_8896: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._phe
    field_8897: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._phg
    field_8898: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._phi
    field_8899: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._phj
    field_8900: Int8Array<ArrayBuffer> | undefined;
    // 789 obf: f.fau._phk
    field_8913: Float32Array[] | undefined;
    // 789 obf: f.fau._phl
    field_8914: Float32Array[] | undefined;
    // 789 obf: f.fau._phm
    field_8901: number;
    // 789 obf: f.fau._gmc
    field_8779: Float32Array | undefined;
    // 789 obf: f.fau._gmd
    v: Float32Array | undefined;
    // 789 obf: f.fau._llk
    particleEmitter:
        { field_8902: number; field_8904: number; field_8903: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 789 obf: f.fau._phn
    field_8905: { field_8906: number; field_8907: number }[] | undefined;
    // 789 obf: f.fau._llh
    billboard: { field_8754: number; field_8908: number; field_8756: number; field_8909: number | undefined }[] | undefined;

    // 789 obf: f.fau.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_6790: () => number;
            field_8901: number;
            method_6733: () => number;
            method_6791: () => number;
            method_6641: () => number;
            method_6792: () => unknown;
            method_6655: () => unknown;
            method_6793: () => number;
            method_6794: () => unknown;
            method_6795: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_6796: () => number | boolean;
            vertexCount: number;
            method_6726: (arg0: number) => number;
            method_6727: (arg0: number) => number;
            method_6730: (arg0: number) => number;
            method_6732: (arg0: number) => number;
            faceCount: number;
            field_8873: number[];
            field_8874: number[];
            field_8875: number[];
            field_8867: number[];
            field_8868: number[];
            field_8869: number[];
            field_8872: number[];
            field_8779: number[];
            v: number[];
            field_8870: number[];
            method_6797: (arg0: number) => number;
            method_6656: (arg0: number) => number;
            method_6798: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_6649: (arg0: number) => unknown;
            field_8885: number[];
            field_8886: number[];
            field_8887: number[];
            method_6799: (arg0: number) => number;
            method_6734: (arg0: number) => number;
            method_6800: (arg0: number, arg1: number) => number;
            method_6801: (arg0: number) => number;
            method_6802: (arg0: number) => number;
            method_6803: (arg0: number) => number;
            field_8879: number[];
            method_6804: (arg0: number) => number;
            method_6805: (arg0: number) => unknown;
            method_6806: (arg0: number) => unknown;
            method_6807: (arg0: number) => unknown;
            method_6808: (arg0: number) => number;
            method_6809: (arg0: number) => number;
            method_6810: (arg0: number) => number;
            method_6811: (arg0: number) => number;
            method_6812: (arg0: number) => number;
            method_6813: (arg0: number) => number;
            method_6814: (arg0: number) => number;
            method_6815: (arg0: number) => number;
            method_6665: (arg0: unknown) => number;
            method_6666: (arg0: unknown) => number;
            method_6667: (arg0: unknown) => number;
            method_6648: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 789 obf: f._pfe
            field_8865: number;
            // 789 obf: f._pff
            vertexCount: number;
            // 789 obf: f._pfh
            field_8866: number;
            // 789 obf: f._pfj
            field_8867: Int32Array<ArrayBuffer>;
            // 789 obf: f._pfl
            field_8868: Int32Array<ArrayBuffer>;
            // 789 obf: f._pfm
            field_8869: Int32Array<ArrayBuffer>;
            // 789 obf: f._pfn
            field_8870: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: f._pfo
            field_8871: Int32Array<ArrayBuffer>[];
            // 789 obf: f._nkl
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pfp
            field_8872: Uint16Array | undefined;
            // 789 obf: f._cab
            faceCount: number;
            // 789 obf: f._pfq
            field_8873: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pfr
            field_8874: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pfs
            field_8875: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pfu
            field_8876: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._pfw
            field_8877: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._pfy
            field_8878: number | undefined;
            // 789 obf: f._pga
            field_8879: Uint16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgc
            field_8880: Uint16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pge
            field_8881: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._cwn
            field_8882: number;
            // 789 obf: f._pgg
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgh
            field_8883: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgi
            field_8884: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgj
            field_8885: Uint8Array | undefined;
            // 789 obf: f._pgl
            field_8886: Uint8Array | undefined;
            // 789 obf: f._pgn
            field_8887: Uint8Array | undefined;
            // 789 obf: f._pgp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgr
            field_8888: number;
            // 789 obf: f._pgs
            field_8889: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgt
            field_8890: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgv
            field_8891: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgw
            field_8892: Int16Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgy
            field_8893: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: f._pgz
            field_8894: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: f._pha
            field_8895: Int32Array<ArrayBuffer> | undefined;
            // 789 obf: f._phc
            field_8896: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._phe
            field_8897: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._phg
            field_8898: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._phi
            field_8899: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._phj
            field_8900: Int8Array<ArrayBuffer> | undefined;
            // 789 obf: f._phm
            field_8901: number;
            // 789 obf: f._gmc
            field_8779: Float32Array | undefined;
            // 789 obf: f._gmd
            v: Float32Array | undefined;
            // 789 obf: f._llk
            particleEmitter: {
                field_8902: number;
                field_8903: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8904: number;
            }[];
            // 789 obf: f._phn
            field_8905: { field_8906: number; field_8907: number }[];
            // 789 obf: f._llh
            billboard: { field_8754: number; field_8908: number; field_8909: number | undefined; field_8756: number }[];
        },
        arg3?: {
            // 789 obf: f._lpi
            g1: () => number;

            // 789 obf: f._lpl
            g2: () => number;

            // 789 obf: f._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 789 obf: f._lpp
            g4: () => number;

            // 789 obf: f._lpm
            g2s: () => number;
        }
    ) {
        this.field_8910 = -1;
        this.field_8911 = HillChange.field_8747;
        this.field_8912 = undefined;
        this.field_8865 = 12;
        this.vertexCount = 0;
        this.field_8866 = 0;
        this.field_8867 = undefined;
        this.field_8868 = undefined;
        this.field_8869 = undefined;
        this.field_8870 = undefined;
        this.field_8871 = undefined;
        this.vertexSource = undefined;
        this.field_8872 = undefined;
        this.faceCount = 0;
        this.field_8873 = undefined;
        this.field_8874 = undefined;
        this.field_8875 = undefined;
        this.field_8876 = undefined;
        this.field_8877 = undefined;
        this.field_8878 = 0;
        this.field_8879 = undefined;
        this.field_8880 = undefined;
        this.field_8881 = undefined;
        this.field_8882 = 127;
        this.faceMaterials = undefined;
        this.field_8883 = undefined;
        this.field_8884 = undefined;
        this.field_8885 = undefined;
        this.field_8886 = undefined;
        this.field_8887 = undefined;
        this.faceUVs = undefined;
        this.field_8888 = 0;
        this.field_8889 = undefined;
        this.field_8890 = undefined;
        this.field_8891 = undefined;
        this.field_8892 = undefined;
        this.field_8893 = undefined;
        this.field_8894 = undefined;
        this.field_8895 = undefined;
        this.field_8896 = undefined;
        this.field_8897 = undefined;
        this.field_8898 = undefined;
        this.field_8899 = undefined;
        this.field_8900 = undefined;
        this.field_8913 = undefined;
        this.field_8914 = undefined;
        this.field_8901 = 0;
        this.field_8779 = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.field_8905 = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_7127.call(this, arg0);
            method_7129.call(this);
            method_7130.call(this);
        } else if (arg2 !== undefined) {
            this.field_8865 = arg2.field_8865;
            this.vertexCount = arg2.vertexCount;
            this.field_8866 = arg2.field_8866;
            this.field_8867 = arg2.field_8867;
            this.field_8868 = arg2.field_8868;
            this.field_8869 = arg2.field_8869;
            this.field_8870 = arg2.field_8870;
            this.field_8871 = arg2.field_8871;
            this.vertexSource = arg2.vertexSource;
            this.field_8872 = arg2.field_8872;
            this.faceCount = arg2.faceCount;
            this.field_8873 = arg2.field_8873;
            this.field_8874 = arg2.field_8874;
            this.field_8875 = arg2.field_8875;
            this.field_8876 = arg2.field_8876;
            this.field_8877 = arg2.field_8877;
            this.field_8878 = arg2.field_8878;
            this.field_8879 = arg2.field_8879;
            this.field_8880 = arg2.field_8880;
            this.field_8881 = arg2.field_8881;
            this.field_8882 = arg2.field_8882;
            this.faceMaterials = arg2.faceMaterials;
            this.field_8883 = arg2.field_8883;
            this.field_8884 = arg2.field_8884;
            this.field_8885 = arg2.field_8885;
            this.field_8886 = arg2.field_8886;
            this.field_8887 = arg2.field_8887;
            this.faceUVs = arg2.faceUVs;
            this.field_8888 = arg2.field_8888;
            this.field_8889 = arg2.field_8889;
            this.field_8890 = arg2.field_8890;
            this.field_8891 = arg2.field_8891;
            this.field_8892 = arg2.field_8892;
            this.field_8893 = arg2.field_8893;
            this.field_8894 = arg2.field_8894;
            this.field_8895 = arg2.field_8895;
            this.field_8896 = arg2.field_8896;
            this.field_8897 = arg2.field_8897;
            this.field_8898 = arg2.field_8898;
            this.field_8899 = arg2.field_8899;
            this.field_8900 = arg2.field_8900;
            this.field_8901 = arg2.field_8901;
            this.field_8779 = arg2.field_8779;
            this.v = arg2.v;
            this.particleEmitter = arg2.particleEmitter;
            this.field_8905 = arg2.field_8905;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_8911 = arg3.g1();
            this.field_8865 = arg3.g1();
            this.vertexCount = arg3.g2();
            this.field_8866 = arg3.g2();
            this.field_8867 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8867.buffer, 0, this.field_8867.buffer.byteLength);
            this.field_8868 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8868.buffer, 0, this.field_8868.buffer.byteLength);
            this.field_8869 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8869.buffer, 0, this.field_8869.buffer.byteLength);
            this.field_8870 = this.method_6823(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.field_8871 = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.field_8871[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.field_8871[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_6823(arg3, Int16Array);
            this.field_8872 = this.method_6823(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.field_8873 = this.method_6823(arg3, Int16Array);
            this.field_8874 = this.method_6823(arg3, Int16Array);
            this.field_8875 = this.method_6823(arg3, Int16Array);
            this.field_8876 = this.method_6823(arg3, Int8Array);
            this.field_8877 = this.method_6823(arg3, Int8Array);
            this.field_8878 = arg3.g2s();
            this.field_8879 = this.method_6823(arg3, Uint16Array);
            this.field_8880 = this.method_6823(arg3, Uint16Array);
            this.field_8881 = this.method_6823(arg3, Int8Array);
            this.field_8882 = arg3.g2();
            this.faceMaterials = this.method_6823(arg3, Uint16Array);
            this.field_8883 = this.method_6823(arg3, Int32Array);
            this.field_8884 = this.method_6823(arg3, Int16Array);
            this.field_8885 = this.method_6823(arg3, Uint8Array);
            this.field_8886 = this.method_6823(arg3, Uint8Array);
            this.field_8887 = this.method_6823(arg3, Uint8Array);
            this.faceUVs = this.method_6823(arg3, Float32Array);
            this.field_8888 = arg3.g2();
            this.field_8889 = this.method_6823(arg3, Int8Array);
            this.field_8890 = this.method_6823(arg3, Int16Array);
            this.field_8891 = this.method_6823(arg3, Int16Array);
            this.field_8892 = this.method_6823(arg3, Int16Array);
            this.field_8893 = this.method_6823(arg3, Int32Array);
            this.field_8894 = this.method_6823(arg3, Int32Array);
            this.field_8895 = this.method_6823(arg3, Int32Array);
            this.field_8896 = this.method_6823(arg3, Int8Array);
            this.field_8897 = this.method_6823(arg3, Int8Array);
            this.field_8898 = this.method_6823(arg3, Int8Array);
            this.field_8899 = this.method_6823(arg3, Int8Array);
            this.field_8900 = this.method_6823(arg3, Int8Array);
            this.field_8901 = arg3.g2();
            this.field_8779 = this.method_6823(arg3, Float32Array);
            this.v = this.method_6823(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_8902: number;
                    field_8904: number;
                    field_8903: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 789 obf: f._pho
                              field_8902: number;
                              // 789 obf: f._php
                              field_8903: number;
                              // 789 obf: f._cbl
                              vertexA: number;
                              // 789 obf: f._cbm
                              vertexB: number;
                              // 789 obf: f._cbn
                              vertexC: number;
                              // 789 obf: f._phq
                              field_8904: number;
                              // 789 obf: f._phs
                              field_8906: number;
                              // 789 obf: f._phu
                              field_8907: number;
                          }
                        | { field_8902: number; field_8904: number; field_8903: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_8906: number; field_8907: number } = (this.particleEmitter[var6] = {} as {
                        // 789 obf: f._pho
                        field_8902: number;
                        // 789 obf: f._php
                        field_8903: number;
                        // 789 obf: f._cbl
                        vertexA: number;
                        // 789 obf: f._cbm
                        vertexB: number;
                        // 789 obf: f._cbn
                        vertexC: number;
                        // 789 obf: f._phq
                        field_8904: number;
                        // 789 obf: f._phs
                        field_8906: number;
                        // 789 obf: f._phu
                        field_8907: number;
                    }) as {
                        field_8902: number;
                        field_8904: number;
                        field_8903: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_8902 = arg3.g2();
                    var7.field_8903 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_8904 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.field_8905 = new Array<{ field_8906: number; field_8907: number }>(var8);
                for (let var9 = 0; var9 < this.field_8905.length; var9++) {
                    const var10:
                        | {
                              // 789 obf: f._pho
                              field_8902: number;
                              // 789 obf: f._php
                              field_8903: number;
                              // 789 obf: f._cbl
                              vertexA: number;
                              // 789 obf: f._cbm
                              vertexB: number;
                              // 789 obf: f._cbn
                              vertexC: number;
                              // 789 obf: f._phq
                              field_8904: number;
                              // 789 obf: f._phs
                              field_8906: number;
                              // 789 obf: f._phu
                              field_8907: number;
                          }
                        | { field_8902: number; field_8904: number; field_8903: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_8906: number; field_8907: number } = (this.field_8905[var9] = {} as {
                        // 789 obf: f._pho
                        field_8902: number;
                        // 789 obf: f._php
                        field_8903: number;
                        // 789 obf: f._cbl
                        vertexA: number;
                        // 789 obf: f._cbm
                        vertexB: number;
                        // 789 obf: f._cbn
                        vertexC: number;
                        // 789 obf: f._phq
                        field_8904: number;
                        // 789 obf: f._phs
                        field_8906: number;
                        // 789 obf: f._phu
                        field_8907: number;
                    }) as {
                        field_8906: number;
                        field_8907: number;
                    };
                    var10.field_8906 = arg3.g2();
                    var10.field_8907 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_8754: number; field_8908: number; field_8756: number; field_8909: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_8754: number;
                        field_8908: number;
                        field_8756: number;
                        field_8909: number | undefined;
                    });
                    var13.field_8754 = arg3.g2();
                    var13.field_8908 = arg3.g2();
                    var13.field_8909 = arg3.g2();
                    var13.field_8756 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_7128.call(this, arg1);
            method_7129.call(this);
            method_7130.call(this);
        } else {
            throw new Error('2761 ');
        }

        method_7126.call(this);
    }

    // 789 obf: f.fau._gmm
    method_6816(): number {
        return HillChange.field_8747;
    }

    // 789 obf: f.fau._phy
    method_6817(): number {
        return this.field_8865;
    }

    // 789 obf: f.fau._pia
    method_6818(): number {
        return this.field_8910;
    }

    // 789 obf: f.fau._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 789 obf: f.fau._gll
    method_6665(arg0: number): number {
        return this.field_8867![arg0];
    }

    // 789 obf: f.fau._gln
    method_6666(arg0: number): number {
        return this.field_8868![arg0];
    }

    // 789 obf: f.fau._glp
    method_6667(arg0: number): number {
        return this.field_8869![arg0];
    }

    // 789 obf: f.fau._pib
    method_6819(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.field_8867![arg0];
        arg1[1] = this.field_8868![arg0];
        arg1[2] = this.field_8869![arg0];
        return arg1;
    }

    // 789 obf: f.fau._pic
    method_6820(): boolean {
        return this.field_8870 !== undefined;
    }

    // 789 obf: f.fau._bhz
    method_6648(arg0: number): number | undefined {
        if (this.field_8870 === undefined) {
            return undefined;
        } else if (this.field_8870[arg0] === field_9533) {
            return undefined;
        } else {
            return this.field_8870[arg0];
        }
    }

    // 789 obf: f.fau._glu
    method_6738(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.field_8870 === undefined) {
            return undefined;
        } else {
            arg1[0] = this.field_8870[this.field_8873![arg0]] === field_9533 ? undefined : this.field_8870[this.field_8873![arg0]];
            arg1[1] = this.field_8870[this.field_8874![arg0]] === field_9533 ? undefined : this.field_8870[this.field_8874![arg0]];
            arg1[2] = this.field_8870[this.field_8875![arg0]] === field_9533 ? undefined : this.field_8870[this.field_8875![arg0]];
            return arg1;
        }
    }

    // 789 obf: f.fau._pie
    method_6821(arg0: number): Int32Array {
        return this.field_8871![arg0];
    }

    // 789 obf: f.fau._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 789 obf: f.fau._glx
    method_6663(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.field_8873![arg0];
        } else if (arg1 === 1) {
            var1 = this.field_8874![arg0];
        } else if (arg1 === 2) {
            var1 = this.field_8875![arg0];
        }

        if (var1 === field_9539) {
            var1 = undefined;
        }
        return var1;
    }

    // 789 obf: f.fau._glz
    method_6661(arg0: number): Float32Array {
        const var1 = this.field_8873![arg0];
        const var2 = this.field_8875![arg0];
        const var3 = this.field_8874![arg0];
        const var4 = this.field_8867![var1];
        const var5 = this.field_8868![var1];
        const var6 = this.field_8869![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.field_8867![var2];
        var7[1] = var5 - this.field_8868![var2];
        var7[2] = var6 - this.field_8869![var2];
        field_9549[0] = var4 - this.field_8867![var3];
        field_9549[1] = var5 - this.field_8868![var3];
        field_9549[2] = var6 - this.field_8869![var3];
        const var8 = var7;
        vec3.cross(var8, field_9549);
        vec3.normalize(var8);
        return var8;
    }

    // 789 obf: f.fau._pig
    method_6792(): boolean {
        return this.field_8876 !== undefined;
    }

    // 789 obf: f.fau._pih
    method_6797(arg0: number): number {
        return this.field_8876![arg0];
    }

    // 789 obf: f.fau._gmq
    method_6658(arg0: number): boolean {
        if (this.field_8876 === undefined) {
            return false;
        } else if (this.field_8876[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: f.fau._gmp
    method_6660(arg0: number): boolean {
        if (this.field_8876 === undefined) {
            return false;
        } else if (this.field_8876[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: f.fau._gmu
    method_6655(): boolean {
        return this.field_8877 !== undefined;
    }

    // 789 obf: f.fau._pii
    method_6656(arg0: number): number | undefined {
        if (this.field_8877 === undefined) {
            return this.field_8878;
        } else {
            return this.field_8877[arg0];
        }
    }

    // 789 obf: f.fau._pik
    method_6793(): number | undefined {
        return this.field_8878;
    }

    // 789 obf: f.fau._pim
    method_6795(): boolean {
        return this.field_8879 !== undefined;
    }

    // 789 obf: f.fau._gms
    method_6657(arg0: number): number | undefined {
        if (this.field_8879 !== undefined) {
            if (this.field_8879[arg0] === field_9538 || this.field_8879[arg0] === field_9537) {
                return undefined;
            } else {
                return this.field_8879[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 789 obf: f.fau._pio
    method_6799(arg0: number): number {
        return this.field_8880![arg0];
    }

    // 789 obf: f.fau._piq
    method_6794(): boolean {
        return this.field_8881 !== undefined;
    }

    // 789 obf: f.fau._pir
    method_6798(arg0: number): number {
        return this.field_8881![arg0];
    }

    // 789 obf: f.fau._gmo
    method_6659(
        arg0: number,
        arg1?: {
            // 789 obf: f._dwl
            getSaturation: () => number;

            // 789 obf: f._dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.field_8880![arg0];
        let var2 = ColourUtils.method_6553(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.field_8882, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.field_8881 !== undefined) {
            var3 |= 255 - this.field_8881[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 789 obf: f.fau._gls
    method_6739(arg0: number): boolean {
        if (this.field_8881 === undefined) {
            return false;
        } else {
            return this.field_8881[arg0] !== 0;
        }
    }

    // 789 obf: f.fau._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 789 obf: f.fau._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 789 obf: f.fau._pis
    method_6796(): boolean {
        return this.field_8883 !== undefined;
    }

    // 789 obf: f.fau._bib
    method_6649(arg0: number): number | undefined {
        if (this.field_8883 !== undefined) {
            if (this.field_8883[arg0] === field_9534) {
                return undefined;
            } else {
                return this.field_8883[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 789 obf: f.fau._gmb
    method_6662(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 789 obf: f.fau._pit
    method_6790(): number {
        return this.field_8888;
    }

    // 789 obf: f.fau._piv
    method_6804(arg0: number): number {
        return this.field_8889![arg0];
    }

    // 789 obf: f.fau._pix
    method_6805(arg0: number): number {
        return this.field_8890![arg0];
    }

    // 789 obf: f.fau._piy
    method_6806(arg0: number): number {
        return this.field_8891![arg0];
    }

    // 789 obf: f.fau._piz
    method_6807(arg0: number): number {
        return this.field_8892![arg0];
    }

    // 789 obf: f.fau._pja
    method_6808(arg0: number): number {
        return this.field_8893![arg0];
    }

    // 789 obf: f.fau._pjc
    method_6809(arg0: number): number {
        return this.field_8894![arg0];
    }

    // 789 obf: f.fau._pje
    method_6810(arg0: number): number {
        return this.field_8895![arg0];
    }

    // 789 obf: f.fau._pjg
    method_6813(arg0: number): number {
        return this.field_8896![arg0];
    }

    // 789 obf: f.fau._pji
    method_6814(arg0: number): number {
        return this.field_8897![arg0];
    }

    // 789 obf: f.fau._pjj
    method_6815(arg0: number): number {
        return this.field_8898![arg0];
    }

    // 789 obf: f.fau._pjk
    method_6811(arg0: number): number {
        return this.field_8899![arg0];
    }

    // 789 obf: f.fau._pjm
    method_6812(arg0: number): number {
        return this.field_8900![arg0];
    }

    // 789 obf: f.fau._dmh
    method_6733(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 789 obf: f.fau._pjo
    method_6734(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8902;
    }

    // 789 obf: f.fau._pjq
    method_6801(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8904;
    }

    // 789 obf: f.fau._pjr
    method_6735(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8903;
    }

    // 789 obf: f.fau._pjs
    method_6800(arg0: number, arg1: number): number | undefined {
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

    // 789 obf: f.fau._pjt
    method_6736(arg0: number, arg1: number): Float32Array | undefined {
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

            return new Float32Array([this.field_8867![var1!], this.field_8868![var1!], this.field_8869![var1!]]);
        }
    }

    // 789 obf: f.fau._pju
    method_6737(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.field_8870 === undefined) {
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

            if (this.field_8870[var1!] === field_9533) {
                return undefined;
            }
            return this.field_8870[var1!];
        }
    }

    // 789 obf: f.fau._pjv
    method_6791(): number {
        if (this.field_8905 === undefined) {
            return 0;
        } else {
            return this.field_8905.length;
        }
    }

    // 789 obf: f.fau._pjx
    method_6802(arg0: number): number | undefined {
        return this.field_8905?.[arg0].field_8906;
    }

    // 789 obf: f.fau._pjz
    method_6803(arg0: number): number | undefined {
        return this.field_8905?.[arg0].field_8907;
    }

    // 789 obf: f.fau._gmv
    method_6641(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 789 obf: f.fau._pkb
    method_6726(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8754;
    }

    // 789 obf: f.fau._pkd
    method_6727(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8908;
    }

    // 789 obf: f.fau._pkf
    method_6731(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_8908;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.field_8873![var1];
            } else if (arg1 === 1) {
                var2 = this.field_8874![var1];
            } else if (arg1 === 2) {
                var2 = this.field_8875![var1];
            }

            return new Float32Array([this.field_8867![var2!], this.field_8868![var2!], this.field_8869![var2!]]);
        }
    }

    // 789 obf: f.fau._pkg
    method_6732(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8756;
    }

    // 789 obf: f.fau._pki
    method_6728(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_8870 === undefined) {
            return undefined;
        }
        const var1 = this.field_8870[this.field_8873![this.billboard[arg0].field_8908]];
        if (var1 === field_9533) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 789 obf: f.fau._pkk
    method_6729(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_8883 === undefined) {
            return undefined;
        } else {
            const var1 = this.field_8883[this.billboard[arg0].field_8908];
            if (var1 === field_9534) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 789 obf: f.fau._pkl
    method_6730(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8909;
    }

    // 789 obf: f.fau._rv
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_8865: number;
        vertexCount: number;
        field_8866: number;
        field_8867: Int32Array | undefined;
        field_8868: Int32Array | undefined;
        field_8869: Int32Array | undefined;
        field_8870: Int32Array | undefined;
        field_8871: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_8872: Uint16Array | undefined;
        faceCount: number;
        field_8873: Int16Array | undefined;
        field_8874: Int16Array | undefined;
        field_8875: Int16Array | undefined;
        field_8876: Int8Array | undefined;
        field_8877: Int8Array | undefined;
        field_8878: number | undefined;
        field_8879: Uint16Array | undefined;
        field_8880: Uint16Array | undefined;
        field_8881: Int8Array | undefined;
        field_8882: number;
        faceMaterials: Uint16Array | undefined;
        field_8883: Int32Array | undefined;
        field_8884: Int16Array | undefined;
        field_8885: Uint8Array | undefined;
        field_8886: Uint8Array | undefined;
        field_8887: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_8888: number;
        field_8889: Int8Array | undefined;
        field_8890: Int16Array | undefined;
        field_8891: Int16Array | undefined;
        field_8892: Int16Array | undefined;
        field_8893: Int32Array | undefined;
        field_8894: Int32Array | undefined;
        field_8895: Int32Array | undefined;
        field_8896: Int8Array | undefined;
        field_8897: Int8Array | undefined;
        field_8898: Int8Array | undefined;
        field_8899: Int8Array | undefined;
        field_8900: Int8Array | undefined;
        field_8901: number;
        field_8779: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_8902: number; field_8904: number; field_8903: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_8905: { field_8906: number; field_8907: number }[] | undefined;
        billboard: { field_8754: number; field_8908: number; field_8756: number; field_8909: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_8865: number;
        vertexCount: number;
        field_8866: number;
        field_8867: Int32Array | undefined;
        field_8868: Int32Array | undefined;
        field_8869: Int32Array | undefined;
        field_8870: Int32Array | undefined;
        field_8871: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_8872: Uint16Array | undefined;
        faceCount: number;
        field_8873: Int16Array | undefined;
        field_8874: Int16Array | undefined;
        field_8875: Int16Array | undefined;
        field_8876: Int8Array | undefined;
        field_8877: Int8Array | undefined;
        field_8878: number | undefined;
        field_8879: Uint16Array | undefined;
        field_8880: Uint16Array | undefined;
        field_8881: Int8Array | undefined;
        field_8882: number;
        faceMaterials: Uint16Array | undefined;
        field_8883: Int32Array | undefined;
        field_8884: Int16Array | undefined;
        field_8885: Uint8Array | undefined;
        field_8886: Uint8Array | undefined;
        field_8887: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_8888: number;
        field_8889: Int8Array | undefined;
        field_8890: Int16Array | undefined;
        field_8891: Int16Array | undefined;
        field_8892: Int16Array | undefined;
        field_8893: Int32Array | undefined;
        field_8894: Int32Array | undefined;
        field_8895: Int32Array | undefined;
        field_8896: Int8Array | undefined;
        field_8897: Int8Array | undefined;
        field_8898: Int8Array | undefined;
        field_8899: Int8Array | undefined;
        field_8900: Int8Array | undefined;
        field_8901: number;
        field_8779: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_8902: number; field_8904: number; field_8903: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_8905: { field_8906: number; field_8907: number }[] | undefined;
        billboard: { field_8754: number; field_8908: number; field_8756: number; field_8909: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            field_8865: var1.field_8865,
            vertexCount: var1.vertexCount,
            field_8866: var1.field_8866,
            field_8867: var1.field_8867,
            field_8868: var1.field_8868,
            field_8869: var1.field_8869,
            field_8870: var1.field_8870,
            field_8871: var1.field_8871,
            vertexSource: var1.vertexSource,
            field_8872: var1.field_8872,
            faceCount: var1.faceCount,
            field_8873: var1.field_8873,
            field_8874: var1.field_8874,
            field_8875: var1.field_8875,
            field_8876: var1.field_8876,
            field_8877: var1.field_8877,
            field_8878: var1.field_8878,
            field_8879: var1.field_8879,
            field_8880: var1.field_8880,
            field_8881: var1.field_8881,
            field_8882: var1.field_8882,
            faceMaterials: var1.faceMaterials,
            field_8883: var1.field_8883,
            field_8884: var1.field_8884,
            field_8885: var1.field_8885,
            field_8886: var1.field_8886,
            field_8887: var1.field_8887,
            faceUVs: var1.faceUVs,
            field_8888: var1.field_8888,
            field_8889: var1.field_8889,
            field_8890: var1.field_8890,
            field_8891: var1.field_8891,
            field_8892: var1.field_8892,
            field_8893: var1.field_8893,
            field_8894: var1.field_8894,
            field_8895: var1.field_8895,
            field_8896: var1.field_8896,
            field_8897: var1.field_8897,
            field_8898: var1.field_8898,
            field_8899: var1.field_8899,
            field_8900: var1.field_8900,
            field_8901: var1.field_8901,
            field_8779: var1.field_8779,
            v: var1.v,
            particleEmitter: var1.particleEmitter,
            field_8905: var1.field_8905,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.field_8867!.buffer);
            arg1.push(var1.field_8868!.buffer);
            arg1.push(var1.field_8869!.buffer);
            if (var1.field_8870 !== undefined) {
                arg1.push(var1.field_8870.buffer);
            }
            if (var1.field_8871 !== undefined) {
                for (let var3 = 0; var3 < var1.field_8871.length; var3++) {
                    if (var1.field_8871[var3] !== undefined) {
                        arg1.push(var1.field_8871[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
            }
            if (var1.field_8873 !== undefined) {
                arg1.push(var1.field_8873.buffer);
            }
            if (var1.field_8874 !== undefined) {
                arg1.push(var1.field_8874.buffer);
            }
            if (var1.field_8875 !== undefined) {
                arg1.push(var1.field_8875.buffer);
            }
            if (var1.field_8876 !== undefined) {
                arg1.push(var1.field_8876.buffer);
            }
            if (var1.field_8877 !== undefined) {
                arg1.push(var1.field_8877.buffer);
            }
            if (var1.field_8879 !== undefined) {
                arg1.push(var1.field_8879.buffer);
            }
            if (var1.field_8880 !== undefined) {
                arg1.push(var1.field_8880.buffer);
            }
            if (var1.field_8881 !== undefined) {
                arg1.push(var1.field_8881.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.field_8883 !== undefined) {
                arg1.push(var1.field_8883.buffer);
            }
            if (var1.field_8884 !== undefined) {
                arg1.push(var1.field_8884.buffer);
            }
            if (var1.field_8889 !== undefined) {
                arg1.push(var1.field_8889.buffer);
            }
            if (var1.field_8890 !== undefined) {
                arg1.push(var1.field_8890.buffer);
            }
            if (var1.field_8891 !== undefined) {
                arg1.push(var1.field_8891.buffer);
            }
            if (var1.field_8892 !== undefined) {
                arg1.push(var1.field_8892.buffer);
            }
            if (var1.field_8893 !== undefined) {
                arg1.push(var1.field_8893.buffer);
            }
            if (var1.field_8894 !== undefined) {
                arg1.push(var1.field_8894.buffer);
            }
            if (var1.field_8895 !== undefined) {
                arg1.push(var1.field_8895.buffer);
            }
            if (var1.field_8896 !== undefined) {
                arg1.push(var1.field_8896.buffer);
            }
            if (var1.field_8897 !== undefined) {
                arg1.push(var1.field_8897.buffer);
            }
            if (var1.field_8898 !== undefined) {
                arg1.push(var1.field_8898.buffer);
            }
            if (var1.field_8899 !== undefined) {
                arg1.push(var1.field_8899.buffer);
            }
            if (var1.field_8900 !== undefined) {
                arg1.push(var1.field_8900.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 789 obf: f.fau._dsf
    serializeToPacket(arg0: {
        // 789 obf: f._lhh
        p1: (arg0: number) => void;

        // 789 obf: f._lhi
        p2: (arg0: number | undefined) => void;

        // 789 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 789 obf: f._loi
        getPos: () => number;

        // 789 obf: f._loj
        setPos: (arg0: number) => void;

        // 789 obf: f._loz
        p4: (arg0: number) => void;

        // 789 obf: f.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_8911);
        arg0.p1(this.field_8865);
        arg0.p2(this.vertexCount);
        arg0.p2(this.field_8866);
        arg0.pArrayBuffer(this.field_8867!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_8868!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_8869!.buffer, 0, this.vertexCount * 4);
        this.method_6822(arg0, this.field_8870);
        if (this.field_8871 !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.field_8871.length; var3++) {
                if (this.field_8871[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.field_8871[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.field_8871[var3].buffer, 0, this.field_8871[var3].buffer.byteLength);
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
        this.method_6822(arg0, this.vertexSource);
        this.method_6822(arg0, this.field_8872);
        arg0.p2(this.faceCount);
        this.method_6822(arg0, this.field_8873);
        this.method_6822(arg0, this.field_8874);
        this.method_6822(arg0, this.field_8875);
        this.method_6822(arg0, this.field_8876);
        this.method_6822(arg0, this.field_8877);
        arg0.p2(this.field_8878);
        this.method_6822(arg0, this.field_8879);
        this.method_6822(arg0, this.field_8880);
        this.method_6822(arg0, this.field_8881);
        arg0.p2(this.field_8882);
        this.method_6822(arg0, this.faceMaterials);
        this.method_6822(arg0, this.field_8883);
        this.method_6822(arg0, this.field_8884);
        this.method_6822(arg0, this.field_8885);
        this.method_6822(arg0, this.field_8886);
        this.method_6822(arg0, this.field_8887);
        this.method_6822(arg0, this.faceUVs);
        arg0.p2(this.field_8888);
        this.method_6822(arg0, this.field_8889);
        this.method_6822(arg0, this.field_8890);
        this.method_6822(arg0, this.field_8891);
        this.method_6822(arg0, this.field_8892);
        this.method_6822(arg0, this.field_8893);
        this.method_6822(arg0, this.field_8894);
        this.method_6822(arg0, this.field_8895);
        this.method_6822(arg0, this.field_8896);
        this.method_6822(arg0, this.field_8897);
        this.method_6822(arg0, this.field_8898);
        this.method_6822(arg0, this.field_8899);
        this.method_6822(arg0, this.field_8900);
        arg0.p2(this.field_8901);
        this.method_6822(arg0, this.field_8779);
        this.method_6822(arg0, this.v);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 789 obf: f._pho
                    field_8902: number;
                    // 789 obf: f._php
                    field_8903: number;
                    // 789 obf: f._cbl
                    vertexA: number;
                    // 789 obf: f._cbm
                    vertexB: number;
                    // 789 obf: f._cbn
                    vertexC: number;
                    // 789 obf: f._phq
                    field_8904: number;
                    // 789 obf: f._phs
                    field_8906: number;
                    // 789 obf: f._phu
                    field_8907: number;
                };
                arg0.p2(var6.field_8902);
                arg0.p2(var6.field_8903);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_8904);
            }
        } else {
            arg0.p2(0);
        }
        if (this.field_8905 !== undefined) {
            arg0.p2(this.field_8905.length);
            for (let var7 = 0; var7 < this.field_8905.length; var7++) {
                const var8 = this.field_8905[var7] as {
                    // 789 obf: f._pho
                    field_8902: number;
                    // 789 obf: f._php
                    field_8903: number;
                    // 789 obf: f._cbl
                    vertexA: number;
                    // 789 obf: f._cbm
                    vertexB: number;
                    // 789 obf: f._cbn
                    vertexC: number;
                    // 789 obf: f._phq
                    field_8904: number;
                    // 789 obf: f._phs
                    field_8906: number;
                    // 789 obf: f._phu
                    field_8907: number;
                };
                arg0.p2(var8.field_8906);
                arg0.p2(var8.field_8907);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_8754);
                arg0.p2(var10.field_8908);
                arg0.p2(var10.field_8909);
                arg0.p2(var10.field_8756);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 789 obf: f.fau._pkx
    method_6822(
        arg0: {
            // 789 obf: f._lhh
            p1: (arg0: number) => void;

            // 789 obf: f._loz
            p4: (arg0: number) => void;

            // 789 obf: f._lpe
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

    // 789 obf: f.fau._pkz
    method_6823<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 789 obf: f._lpi
            g1: () => number;

            // 789 obf: f._lpp
            g4: () => number;

            // 789 obf: f._lpw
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

    // 789 obf: f.fau._pla
    clone(): Model {
        let var1:
            { field_8902: number; field_8903: number; vertexA: number; vertexB: number; vertexC: number; field_8904: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_8902: number;
                field_8903: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8904: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 789 obf: f._pho
                    field_8902: number;
                    // 789 obf: f._php
                    field_8903: number;
                    // 789 obf: f._cbl
                    vertexA: number;
                    // 789 obf: f._cbm
                    vertexB: number;
                    // 789 obf: f._cbn
                    vertexC: number;
                    // 789 obf: f._phq
                    field_8904: number;
                    // 789 obf: f._phs
                    field_8906: number;
                    // 789 obf: f._phu
                    field_8907: number;
                };
                var1[var2] = {
                    field_8902: var3.field_8902,
                    field_8903: var3.field_8903,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_8904: var3.field_8904
                };
            }
        }
        let var4: { field_8906: number; field_8907: number }[] | undefined;
        if (this.field_8905 !== undefined) {
            var4 = new Array<{ field_8906: number; field_8907: number }>(this.field_8905.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.field_8905[var5] as {
                    // 789 obf: f._pho
                    field_8902: number;
                    // 789 obf: f._php
                    field_8903: number;
                    // 789 obf: f._cbl
                    vertexA: number;
                    // 789 obf: f._cbm
                    vertexB: number;
                    // 789 obf: f._cbn
                    vertexC: number;
                    // 789 obf: f._phq
                    field_8904: number;
                    // 789 obf: f._phs
                    field_8906: number;
                    // 789 obf: f._phu
                    field_8907: number;
                };
                var4[var5] = {
                    field_8906: var6.field_8906,
                    field_8907: var6.field_8907
                };
            }
        }
        let var7: { field_8754: number; field_8908: number; field_8909: number | undefined; field_8756: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_8754: number; field_8908: number; field_8909: number | undefined; field_8756: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_8754: var9.field_8754,
                    field_8908: var9.field_8908,
                    field_8909: var9.field_8909,
                    field_8756: var9.field_8756
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.field_8871 !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.field_8871.length; var11++) {
                if (this.field_8871[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.field_8871[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                field_8865: this.field_8865,
                vertexCount: this.vertexCount,
                field_8866: this.field_8866,
                field_8867: new Int32Array(this.field_8867!.buffer.slice(0)),
                field_8868: new Int32Array(this.field_8868!.buffer.slice(0)),
                field_8869: new Int32Array(this.field_8869!.buffer.slice(0)),
                field_8870: this.field_8870 === undefined ? undefined : new Int32Array(this.field_8870.buffer.slice(0)),
                field_8871: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                field_8872: this.field_8872 === undefined ? undefined : new Uint16Array(this.field_8872.buffer.slice(0)),
                faceCount: this.faceCount,
                field_8873: this.field_8873 === undefined ? undefined : new Int16Array(this.field_8873.buffer.slice(0)),
                field_8874: this.field_8874 === undefined ? undefined : new Int16Array(this.field_8874.buffer.slice(0)),
                field_8875: this.field_8875 === undefined ? undefined : new Int16Array(this.field_8875.buffer.slice(0)),
                field_8876: this.field_8876 === undefined ? undefined : new Int8Array(this.field_8876.buffer.slice(0)),
                field_8877: this.field_8877 === undefined ? undefined : new Int8Array(this.field_8877.buffer.slice(0)),
                field_8878: this.field_8878,
                field_8879: this.field_8879 === undefined ? undefined : new Uint16Array(this.field_8879.buffer.slice(0)),
                field_8880: this.field_8880 === undefined ? undefined : new Uint16Array(this.field_8880.buffer.slice(0)),
                field_8881: this.field_8881 === undefined ? undefined : new Int8Array(this.field_8881.buffer.slice(0)),
                field_8882: this.field_8882,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                field_8883: this.field_8883 === undefined ? undefined : new Int32Array(this.field_8883.buffer.slice(0)),
                field_8884: this.field_8884 === undefined ? undefined : new Int16Array(this.field_8884.buffer.slice(0)),
                field_8885: this.field_8885 === undefined ? undefined : new Uint8Array(this.field_8885.buffer.slice(0)),
                field_8886: this.field_8886 === undefined ? undefined : new Uint8Array(this.field_8886.buffer.slice(0)),
                field_8887: this.field_8887 === undefined ? undefined : new Uint8Array(this.field_8887.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_8888: this.field_8888,
                field_8889: this.field_8889 === undefined ? undefined : new Int8Array(this.field_8889.buffer.slice(0)),
                field_8890: this.field_8890 === undefined ? undefined : new Int16Array(this.field_8890.buffer.slice(0)),
                field_8891: this.field_8891 === undefined ? undefined : new Int16Array(this.field_8891.buffer.slice(0)),
                field_8892: this.field_8892 === undefined ? undefined : new Int16Array(this.field_8892.buffer.slice(0)),
                field_8893: this.field_8893 === undefined ? undefined : new Int32Array(this.field_8893.buffer.slice(0)),
                field_8894: this.field_8894 === undefined ? undefined : new Int32Array(this.field_8894.buffer.slice(0)),
                field_8895: this.field_8895 === undefined ? undefined : new Int32Array(this.field_8895.buffer.slice(0)),
                field_8896: this.field_8896 === undefined ? undefined : new Int8Array(this.field_8896.buffer.slice(0)),
                field_8897: this.field_8897 === undefined ? undefined : new Int8Array(this.field_8897.buffer.slice(0)),
                field_8898: this.field_8898 === undefined ? undefined : new Int8Array(this.field_8898.buffer.slice(0)),
                field_8899: this.field_8899 === undefined ? undefined : new Int8Array(this.field_8899.buffer.slice(0)),
                field_8900: this.field_8900 === undefined ? undefined : new Int8Array(this.field_8900.buffer.slice(0)),
                field_8901: this.field_8901,
                field_8779: this.field_8779 === undefined ? undefined : new Float32Array(this.field_8779.buffer.slice(0)),
                v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
                particleEmitter: var1,
                field_8905: var4,
                billboard: var7
            }
        );
    }

    // 789 obf: f.fau._gmk
    method_6740(arg0: {
        // 789 obf: f._bhw
        method_6646: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_9536) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_6646(this.billboard[var6].field_8754);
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

    // 789 obf: f.fau.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8867![var1] += arg0[0];
            this.field_8868![var1] += arg0[1];
            this.field_8869![var1] += arg0[2];
        }
        method_7126.call(this);
    }

    // 789 obf: f.fau.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.field_8867![var3] * var2 - this.field_8868![var3] * var1) >> Trig.field_8507;
                this.field_8868![var3] = (this.field_8868![var3] * var2 + this.field_8867![var3] * var1) >> Trig.field_8507;
                this.field_8867![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.field_8868![var7] * var6 + this.field_8869![var7] * var5) >> Trig.field_8507;
                this.field_8869![var7] = (this.field_8869![var7] * var6 - this.field_8868![var7] * var5) >> Trig.field_8507;
                this.field_8868![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.field_8869![var11] * var9 + this.field_8867![var11] * var10) >> Trig.field_8507;
                this.field_8869![var11] = (this.field_8869![var11] * var10 - this.field_8867![var11] * var9) >> Trig.field_8507;
                this.field_8867![var11] = var12;
            }
        }
    }

    // 789 obf: f.fau._plb
    method_6824(arg0: number): undefined;
    method_6824(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8867![var1] <<= arg0;
            this.field_8868![var1] <<= arg0;
            this.field_8869![var1] <<= arg0;
        }
        if (this.field_8888 > 0) {
            if (this.field_8893 !== undefined) {
                for (let var2 = 0; var2 < this.field_8893.length; var2++) {
                    this.field_8893[var2] <<= arg0;
                    this.field_8894![var2] <<= arg0;
                    if (this.field_8889![var2] !== 1) {
                        this.field_8895![var2] <<= arg0;
                    }
                }
            }
        }
        method_7126.call(this);
    }

    // 789 obf: f.fau.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8867![var1] *= arg0;
            this.field_8868![var1] *= arg1;
            this.field_8869![var1] *= arg2;
        }
        if (this.field_8888 > 0) {
            if (this.field_8893 !== undefined) {
                for (let var2 = 0; var2 < this.field_8893.length; var2++) {
                    this.field_8893[var2] *= arg0;
                    this.field_8894![var2] *= arg1;
                    if (this.field_8889![var2] !== 1) {
                        this.field_8895![var2] *= arg2;
                    }
                }
            }
        }
        method_7126.call(this);
    }

    // 789 obf: f.fau._plc
    method_6825(): void;
    method_6825(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8869![var1] = -this.field_8869![var1];
        }
        const var2 = this.field_8874;
        this.field_8874 = this.field_8875;
        this.field_8875 = var2;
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
        method_7126.call(this);
    }

    // 789 obf: f.fau._ple
    method_6826(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_6826(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_8880![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.field_8880![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7126.call(this);
        }
    }

    // 789 obf: f.fau._plg
    method_6827(arg0: number, arg1: number): void;
    method_6827(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_8880![var2];
            if (var3 === arg0) {
                this.field_8880![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_7126.call(this);
        }
    }

    // 789 obf: f.fau._pli
    method_6828(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_6828(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_9536;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7126.call(this);
        }
    }

    // 789 obf: f.fau._plk
    method_6829(arg0: number): void;
    method_6829(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.field_8880![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.field_8880![var1] = (var2 & -128) | var3;
        }
        this.field_8882 = arg0;
        method_7126.call(this);
    }

    // 789 obf: f.fau._pln
    method_6830(): undefined {
        if (this.field_8870 === undefined || this.field_8871 !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.field_8866;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.field_8870[var4];
            if (var5 !== field_9533) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.field_8871 = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.field_8871[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.field_8870[var7];
            if (var8 !== field_9533) {
                this.field_8871[var8][var1[var8]++] = var7;
            }
        }
    }

    // 789 obf: f.fau._glq
    method_6664(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.fau.v
method_7126 = function initializeModel(this: Model): void {
    this.field_8910 = field_9532++;
};

// 789 obf: f.fau.K
method_7127 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_8747) {
        throw new Error('2762 ' + var11);
    }
    this.field_8912 = var4.g1();
    this.field_8865 = var4.g1();
    var4.setPos(arg0!.getSize() - field_9555);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.field_8888 = var4.g2();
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
    if (this.field_8888 > 0) {
        this.field_8889 = new Int8Array(this.field_8888);
        var4.setPos(field_9554);
        for (let var35 = 0; var35 < this.field_8888; var35++) {
            const var36 = (this.field_8889[var35] = var4.g1s());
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
    let var37 = field_9554 + this.field_8888;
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
    if (this.field_8865 === 14) {
        var54 = 7;
    } else if (this.field_8865 >= 15) {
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
        var64.pos = arg0!.getSize() - field_9555 - 1;
        var64.pos -= var64.g1() - 1;
        this.field_8901 = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.field_8901 * 2;
    }
    this.field_8867 = new Int32Array(this.vertexCount);
    this.field_8868 = new Int32Array(this.vertexCount);
    this.field_8869 = new Int32Array(this.vertexCount);
    this.field_8873 = new Int16Array(this.faceCount);
    this.field_8874 = new Int16Array(this.faceCount);
    this.field_8875 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.field_8870 = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.field_8876 = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.field_8877 = new Int8Array(this.faceCount);
    } else {
        this.field_8878 = var20;
    }
    if (var21) {
        this.field_8881 = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.field_8883 = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.field_8888 > 0 || this.field_8901 > 0) {
            this.field_8879 = new Uint16Array(this.faceCount);
        }
    }
    this.field_8880 = new Uint16Array(this.faceCount);
    if (this.field_8888 > 0) {
        this.field_8890 = new Int16Array(this.field_8888);
        this.field_8891 = new Int16Array(this.field_8888);
        this.field_8892 = new Int16Array(this.field_8888);
        if (var33 > 0) {
            this.field_8893 = new Int32Array(this.field_8888);
            this.field_8894 = new Int32Array(this.field_8888);
            this.field_8895 = new Int32Array(this.field_8888);
            this.field_8899 = new Int8Array(this.field_8888);
            this.field_8900 = new Int8Array(this.field_8888);
            this.field_8896 = new Int8Array(this.field_8888);
        }
        if (var34 > 0) {
            this.field_8897 = new Int8Array(this.field_8888);
            this.field_8898 = new Int8Array(this.field_8888);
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
        var67 = this.field_8867[var70] = var67 + var72;
        var68 = this.field_8868[var70] = var68 + var73;
        var69 = this.field_8869[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.field_8870![var70] = var8.gSmart1or2null();
            } else {
                this.field_8870![var70] = var8.g1();
                if (this.field_8870![var70] === 255) {
                    this.field_8870![var70] = field_9533;
                }
            }
        }
    }
    if (this.field_8901 > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.field_8872 = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.field_8872[var2] = var3;
            var3 += var4.g1();
        }
        this.field_8885 = new Uint8Array(this.faceCount);
        this.field_8886 = new Uint8Array(this.faceCount);
        this.field_8887 = new Uint8Array(this.faceCount);
        this.field_8779 = new Float32Array(this.field_8901);
        this.v = new Float32Array(this.field_8901);
        for (var2 = 0; var2 < this.field_8901; ++var2) {
            this.field_8779[var2] = var5.g2s() / 4096;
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
        this.field_8880[var75] = var4.g2();
        if (var13) {
            this.field_8876![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.field_8877![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.field_8881![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.field_8883![var75] = var8.gSmart1or2null();
            } else {
                this.field_8883![var75] = var8.g1();
                if (this.field_8883![var75] === 255) {
                    this.field_8883![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.field_8879 !== undefined) {
            if (this.faceMaterials![var75] !== field_9536) {
                if (this.field_8865 >= 16) {
                    this.field_8879[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.field_8879[var75] = var10.g1() - 1;
                }
            } else {
                this.field_8879[var75] = field_9537;
            }
        }
    }
    this.field_8866 = -1;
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
            this.field_8873[var83] = var79;
            this.field_8874[var83] = var80;
            this.field_8875[var83] = var81;
            if (var79 > this.field_8866) {
                this.field_8866 = var79;
            }
            if (var80 > this.field_8866) {
                this.field_8866 = var80;
            }
            if (var81 > this.field_8866) {
                this.field_8866 = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8873[var83] = var79;
            this.field_8874[var83] = var80;
            this.field_8875[var83] = var81;
            if (var81 > this.field_8866) {
                this.field_8866 = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8873[var83] = var79;
            this.field_8874[var83] = var80;
            this.field_8875[var83] = var81;
            if (var81 > this.field_8866) {
                this.field_8866 = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8873[var83] = var79;
            this.field_8874[var83] = var80;
            this.field_8875[var83] = var81;
            if (var81 > this.field_8866) {
                this.field_8866 = var81;
            }
        }

        if (this.field_8901 > 0) {
            if ((var84 & 8) !== 0) {
                this.field_8885![var83] = var6.g1();
                this.field_8886![var83] = var6.g1();
                this.field_8887![var83] = var6.g1();
            }
        }
    }
    this.field_8866++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.field_8888; var87++) {
        const var88 = this.field_8889![var87];
        if (var88 === 0) {
            this.field_8890![var87] = var4.g2s();
            this.field_8891![var87] = var4.g2s();
            this.field_8892![var87] = var4.g2s();
        } else {
            this.field_8890![var87] = var5.g2s();
            this.field_8891![var87] = var5.g2s();
            this.field_8892![var87] = var5.g2s();
            if (this.field_8865 < 15) {
                this.field_8893![var87] = var6.g2();
                if (this.field_8865 < 14) {
                    this.field_8894![var87] = var6.g2();
                } else {
                    this.field_8894![var87] = var6.g3();
                }
                this.field_8895![var87] = var6.g2();
            } else {
                this.field_8893![var87] = var6.g3();
                this.field_8894![var87] = var6.g3();
                this.field_8895![var87] = var6.g3();
            }
            this.field_8899![var87] = var7.g1();
            this.field_8900![var87] = var8.g1s();
            this.field_8896![var87] = var9.g1s();
            if (var88 === 2) {
                this.field_8897![var87] = var9.g1s();
                this.field_8898![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_8902: number;
                field_8904: number;
                field_8903: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.field_8877![var92];
                }
                this.particleEmitter[var90] = {
                    field_8902: var91,
                    field_8903: var92,
                    vertexA: this.field_8873[var92],
                    vertexB: this.field_8874[var92],
                    vertexC: this.field_8875[var92],
                    field_8904: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.field_8905 = new Array<{ field_8906: number; field_8907: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.field_8905[var95] = {
                    field_8906: var96,
                    field_8907: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_8754: number; field_8908: number; field_8756: number; field_8909: number | undefined }>(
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
                    field_8754: var100,
                    field_8908: var101,
                    field_8909: var1,
                    field_8756: var102
                };
            }
        }
    }
};

// 789 obf: f.fau.k
method_7128 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6790: () => number;
              field_8901: number;
              method_6733: () => number;
              method_6791: () => number;
              method_6641: () => number;
              method_6792: () => unknown;
              method_6655: () => unknown;
              method_6793: () => number;
              method_6794: () => unknown;
              method_6795: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6796: () => number | boolean;
              vertexCount: number;
              method_6726: (arg0: number) => number;
              method_6727: (arg0: number) => number;
              method_6730: (arg0: number) => number;
              method_6732: (arg0: number) => number;
              faceCount: number;
              field_8873: number[];
              field_8874: number[];
              field_8875: number[];
              field_8867: number[];
              field_8868: number[];
              field_8869: number[];
              field_8872: number[];
              field_8779: number[];
              v: number[];
              field_8870: number[];
              method_6797: (arg0: number) => number;
              method_6656: (arg0: number) => number;
              method_6798: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6649: (arg0: number) => unknown;
              field_8885: number[];
              field_8886: number[];
              field_8887: number[];
              method_6799: (arg0: number) => number;
              method_6734: (arg0: number) => number;
              method_6800: (arg0: number, arg1: number) => number;
              method_6801: (arg0: number) => number;
              method_6802: (arg0: number) => number;
              method_6803: (arg0: number) => number;
              field_8879: number[];
              method_6804: (arg0: number) => number;
              method_6805: (arg0: number) => unknown;
              method_6806: (arg0: number) => unknown;
              method_6807: (arg0: number) => unknown;
              method_6808: (arg0: number) => number;
              method_6809: (arg0: number) => number;
              method_6810: (arg0: number) => number;
              method_6811: (arg0: number) => number;
              method_6812: (arg0: number) => number;
              method_6813: (arg0: number) => number;
              method_6814: (arg0: number) => number;
              method_6815: (arg0: number) => number;
              method_6665: (arg0: unknown) => number;
              method_6666: (arg0: unknown) => number;
              method_6667: (arg0: unknown) => number;
              method_6648: (arg0: unknown) => number;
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
    this.field_8878 = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 789 obf: f._glj
            getVertexCount: () => number;

            // 789 obf: f._glw
            getFaceCount: () => number;

            // 789 obf: f._pit
            method_6790: () => number;
            // 789 obf: f._phm
            field_8901: number;

            // 789 obf: f._dmh
            method_6733: () => number;

            // 789 obf: f._pjv
            method_6791: () => number;

            // 789 obf: f._gmv
            method_6641: () => number;

            // 789 obf: f._pig
            method_6792: () => unknown;

            // 789 obf: f._gmu
            method_6655: () => unknown;

            // 789 obf: f._pik
            method_6793: () => number;

            // 789 obf: f._piq
            method_6794: () => unknown;

            // 789 obf: f._pim
            method_6795: () => unknown;

            // 789 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 789 obf: f._pis
            method_6796: () => number | boolean;
            // 789 obf: f._pff
            vertexCount: number;

            // 789 obf: f._pkb
            method_6726: (arg0: number) => number;

            // 789 obf: f._pkd
            method_6727: (arg0: number) => number;

            // 789 obf: f._pkl
            method_6730: (arg0: number) => number;

            // 789 obf: f._pkg
            method_6732: (arg0: number) => number;
            // 789 obf: f._cab
            faceCount: number;
            // 789 obf: f._pfq
            field_8873: number[];
            // 789 obf: f._pfr
            field_8874: number[];
            // 789 obf: f._pfs
            field_8875: number[];
            // 789 obf: f._pfj
            field_8867: number[];
            // 789 obf: f._pfl
            field_8868: number[];
            // 789 obf: f._pfm
            field_8869: number[];
            // 789 obf: f._pfp
            field_8872: number[];
            // 789 obf: f._gmc
            field_8779: number[];
            // 789 obf: f._gmd
            v: number[];
            // 789 obf: f._pfn
            field_8870: number[];

            // 789 obf: f._pih
            method_6797: (arg0: number) => number;

            // 789 obf: f._pii
            method_6656: (arg0: number) => number;

            // 789 obf: f._pir
            method_6798: (arg0: number) => number;

            // 789 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 789 obf: f._bib
            method_6649: (arg0: number) => unknown;
            // 789 obf: f._pgj
            field_8885: number[];
            // 789 obf: f._pgl
            field_8886: number[];
            // 789 obf: f._pgn
            field_8887: number[];

            // 789 obf: f._pio
            method_6799: (arg0: number) => number;

            // 789 obf: f._pjo
            method_6734: (arg0: number) => number;

            // 789 obf: f._pjs
            method_6800: (arg0: number, arg1: number) => number;

            // 789 obf: f._pjq
            method_6801: (arg0: number) => number;

            // 789 obf: f._pjx
            method_6802: (arg0: number) => number;

            // 789 obf: f._pjz
            method_6803: (arg0: number) => number;
            // 789 obf: f._pga
            field_8879: number[];

            // 789 obf: f._piv
            method_6804: (arg0: number) => number;

            // 789 obf: f._pix
            method_6805: (arg0: number) => unknown;

            // 789 obf: f._piy
            method_6806: (arg0: number) => unknown;

            // 789 obf: f._piz
            method_6807: (arg0: number) => unknown;

            // 789 obf: f._pja
            method_6808: (arg0: number) => number;

            // 789 obf: f._pjc
            method_6809: (arg0: number) => number;

            // 789 obf: f._pje
            method_6810: (arg0: number) => number;

            // 789 obf: f._pjk
            method_6811: (arg0: number) => number;

            // 789 obf: f._pjm
            method_6812: (arg0: number) => number;

            // 789 obf: f._pjg
            method_6813: (arg0: number) => number;

            // 789 obf: f._pji
            method_6814: (arg0: number) => number;

            // 789 obf: f._pjj
            method_6815: (arg0: number) => number;

            // 789 obf: f._gll
            method_6665: (arg0: unknown) => number;

            // 789 obf: f._gln
            method_6666: (arg0: unknown) => number;

            // 789 obf: f._glp
            method_6667: (arg0: unknown) => number;

            // 789 obf: f._bhz
            method_6648: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.field_8888 += var12.method_6790();
            this.field_8901 += var12.field_8901;
            var8 += var12.method_6733();
            var9 += var12.method_6791();
            var10 += var12.method_6641();
            var2 = +var2 | +(var12.method_6792() as number);
            if (var12.method_6655()) {
                var3 = true;
            } else {
                if (this.field_8878 === undefined) {
                    this.field_8878 = var12.method_6793();
                }
                if (this.field_8878 !== var12.method_6793()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_6794() as number);
            var5 = +var5 | +(var12.method_6795() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_6796();
        }
    }
    this.field_8867 = new Int32Array(this.vertexCount);
    this.field_8868 = new Int32Array(this.vertexCount);
    this.field_8869 = new Int32Array(this.vertexCount);
    this.field_8870 = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.field_8873 = new Int16Array(this.faceCount);
    this.field_8874 = new Int16Array(this.faceCount);
    this.field_8875 = new Int16Array(this.faceCount);
    if (var2) {
        this.field_8876 = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.field_8877 = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.field_8881 = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.field_8879 = new Uint16Array(this.faceCount);
    }
    this.field_8880 = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
        this.field_8883 = new Int32Array(this.faceCount);
    }
    this.field_8884 = new Int16Array(this.faceCount);
    if (this.field_8888 > 0) {
        this.field_8889 = new Int8Array(this.field_8888);
        this.field_8890 = new Int16Array(this.field_8888);
        this.field_8891 = new Int16Array(this.field_8888);
        this.field_8892 = new Int16Array(this.field_8888);
        this.field_8893 = new Int32Array(this.field_8888);
        this.field_8894 = new Int32Array(this.field_8888);
        this.field_8895 = new Int32Array(this.field_8888);
        this.field_8899 = new Int8Array(this.field_8888);
        this.field_8900 = new Int8Array(this.field_8888);
        this.field_8896 = new Int8Array(this.field_8888);
        this.field_8897 = new Int8Array(this.field_8888);
        this.field_8898 = new Int8Array(this.field_8888);
    }
    if (var10 > 0) {
        this.billboard = new Array<{ field_8754: number; field_8908: number; field_8756: number; field_8909: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_8902: number;
            field_8904: number;
            field_8903: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.field_8905 = new Array<{ field_8906: number; field_8907: number }>(var9);
    }
    if (this.field_8901 > 0) {
        this.field_8779 = new Float32Array(this.field_8901);
        this.v = new Float32Array(this.field_8901);
        this.field_8872 = new Uint16Array(this.vertexCount);
        this.field_8885 = new Uint8Array(this.faceCount);
        this.field_8886 = new Uint8Array(this.faceCount);
        this.field_8887 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.field_8901);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.field_8888 = 0;
    this.field_8901 = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 789 obf: f._glj
            getVertexCount: () => number;

            // 789 obf: f._glw
            getFaceCount: () => number;

            // 789 obf: f._pit
            method_6790: () => number;
            // 789 obf: f._phm
            field_8901: number;

            // 789 obf: f._dmh
            method_6733: () => number;

            // 789 obf: f._pjv
            method_6791: () => number;

            // 789 obf: f._gmv
            method_6641: () => number;

            // 789 obf: f._pig
            method_6792: () => unknown;

            // 789 obf: f._gmu
            method_6655: () => unknown;

            // 789 obf: f._pik
            method_6793: () => number;

            // 789 obf: f._piq
            method_6794: () => unknown;

            // 789 obf: f._pim
            method_6795: () => unknown;

            // 789 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 789 obf: f._pis
            method_6796: () => number | boolean;
            // 789 obf: f._pff
            vertexCount: number;

            // 789 obf: f._pkb
            method_6726: (arg0: number) => number;

            // 789 obf: f._pkd
            method_6727: (arg0: number) => number;

            // 789 obf: f._pkl
            method_6730: (arg0: number) => number;

            // 789 obf: f._pkg
            method_6732: (arg0: number) => number;
            // 789 obf: f._cab
            faceCount: number;
            // 789 obf: f._pfq
            field_8873: number[];
            // 789 obf: f._pfr
            field_8874: number[];
            // 789 obf: f._pfs
            field_8875: number[];
            // 789 obf: f._pfj
            field_8867: number[];
            // 789 obf: f._pfl
            field_8868: number[];
            // 789 obf: f._pfm
            field_8869: number[];
            // 789 obf: f._pfp
            field_8872: number[];
            // 789 obf: f._gmc
            field_8779: number[];
            // 789 obf: f._gmd
            v: number[];
            // 789 obf: f._pfn
            field_8870: number[];

            // 789 obf: f._pih
            method_6797: (arg0: number) => number;

            // 789 obf: f._pii
            method_6656: (arg0: number) => number;

            // 789 obf: f._pir
            method_6798: (arg0: number) => number;

            // 789 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 789 obf: f._bib
            method_6649: (arg0: number) => unknown;
            // 789 obf: f._pgj
            field_8885: number[];
            // 789 obf: f._pgl
            field_8886: number[];
            // 789 obf: f._pgn
            field_8887: number[];

            // 789 obf: f._pio
            method_6799: (arg0: number) => number;

            // 789 obf: f._pjo
            method_6734: (arg0: number) => number;

            // 789 obf: f._pjs
            method_6800: (arg0: number, arg1: number) => number;

            // 789 obf: f._pjq
            method_6801: (arg0: number) => number;

            // 789 obf: f._pjx
            method_6802: (arg0: number) => number;

            // 789 obf: f._pjz
            method_6803: (arg0: number) => number;
            // 789 obf: f._pga
            field_8879: number[];

            // 789 obf: f._piv
            method_6804: (arg0: number) => number;

            // 789 obf: f._pix
            method_6805: (arg0: number) => unknown;

            // 789 obf: f._piy
            method_6806: (arg0: number) => unknown;

            // 789 obf: f._piz
            method_6807: (arg0: number) => unknown;

            // 789 obf: f._pja
            method_6808: (arg0: number) => number;

            // 789 obf: f._pjc
            method_6809: (arg0: number) => number;

            // 789 obf: f._pje
            method_6810: (arg0: number) => number;

            // 789 obf: f._pjk
            method_6811: (arg0: number) => number;

            // 789 obf: f._pjm
            method_6812: (arg0: number) => number;

            // 789 obf: f._pjg
            method_6813: (arg0: number) => number;

            // 789 obf: f._pji
            method_6814: (arg0: number) => number;

            // 789 obf: f._pjj
            method_6815: (arg0: number) => number;

            // 789 obf: f._gll
            method_6665: (arg0: unknown) => number;

            // 789 obf: f._gln
            method_6666: (arg0: unknown) => number;

            // 789 obf: f._glp
            method_6667: (arg0: unknown) => number;

            // 789 obf: f._bhz
            method_6648: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_6641();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_8754: var20.method_6726(var23),
                    field_8908: var20.method_6727(var23) + this.faceCount,
                    field_8909: var20.method_6730(var23),
                    field_8756: var20.method_6732(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.field_8873[var24];
                var17[1] = var20.field_8874[var24];
                var17[2] = var20.field_8875[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.field_8867[var26];
                    const var28 = var20.field_8868[var26];
                    const var29 = var20.field_8869[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.field_8867[var1] && var28 == this.field_8868[var1] && var29 == this.field_8869[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.field_8901 > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.field_8872[var26 + 1] : var20.field_8901) - var20.field_8872[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.field_8779![this.field_8901] = var20.field_8779[var20.field_8872[var26] + var31];
                            this.v![this.field_8901] = var20.v[var20.field_8872[var26] + var31];
                            var14[this.field_8901] = (var1 << 16) | (var13[var1] + var31);
                            this.field_8901++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.field_8867[this.vertexCount] = var27;
                        this.field_8868[this.vertexCount] = var28;
                        this.field_8869[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.field_8870[this.vertexCount] = var20.field_8870 != null ? var20.field_8870[var26] : field_9533;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_6792()) {
                        this.field_8876![this.faceCount] = var20.method_6797(var33);
                    }
                }
                if (var3) {
                    if (var20.method_6655()) {
                        this.field_8877![this.faceCount] = var20.method_6656(var33);
                    } else {
                        this.field_8877![this.faceCount] = var20.method_6793();
                    }
                }
                if (var4) {
                    if (var20.method_6794()) {
                        this.field_8881![this.faceCount] = var20.method_6798(var33);
                    } else {
                        this.field_8881![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_9536;
                    }
                }
                if (var7) {
                    if (var20.method_6796() && var20.method_6649(var33) !== undefined) {
                        this.field_8883![this.faceCount] = var20.method_6649(var33) as number;
                    } else {
                        this.field_8883![this.faceCount] = field_9534;
                    }
                }
                if (var20.field_8901 > 0) {
                    this.field_8885![this.faceCount] = var20.field_8885[var33] + var16[var20.field_8873[var33]];
                    this.field_8886![this.faceCount] = var20.field_8886[var33] + var16[var20.field_8874[var33]];
                    this.field_8887![this.faceCount] = var20.field_8887[var33] + var16[var20.field_8875[var33]];
                }
                this.field_8873[this.faceCount] = var15[var20.field_8873[var33]];
                this.field_8874[this.faceCount] = var15[var20.field_8874[var33]];
                this.field_8875[this.faceCount] = var15[var20.field_8875[var33]];
                this.field_8884[this.faceCount] = var19;
                this.field_8880[this.faceCount] = var20.method_6799(var33);
                this.faceCount++;
            }
            const var34 = var20.method_6733();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_8902: number; field_8904: number; field_8903: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_8902: number; vertexA: number; vertexB: number; vertexC: number; field_8904: number }) = {
                    field_8902: var20.method_6734(var35),
                    vertexA: var15[var20.method_6800(var35, 0)],
                    vertexB: var15[var20.method_6800(var35, 1)],
                    vertexC: var15[var20.method_6800(var35, 2)],
                    field_8904: var20.method_6801(var35)
                };
                var8++;
            }
            const var36 = var20.method_6791();
            for (let var37 = 0; var37 < var36; var37++) {
                this.field_8905![var9] = {
                    field_8906: var20.method_6802(var37),
                    field_8907: var15[var20.method_6803(var37)]
                };
                var9++;
            }
        }
    }
    if (this.field_8901 > 0) {
        (
            SortUtils.method_6788 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_6788
        )(var14, this.field_8779, this.v, 0, this.field_8901 - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.field_8872![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.field_8866 = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 789 obf: f._glj
            getVertexCount: () => number;

            // 789 obf: f._glw
            getFaceCount: () => number;

            // 789 obf: f._pit
            method_6790: () => number;
            // 789 obf: f._phm
            field_8901: number;

            // 789 obf: f._dmh
            method_6733: () => number;

            // 789 obf: f._pjv
            method_6791: () => number;

            // 789 obf: f._gmv
            method_6641: () => number;

            // 789 obf: f._pig
            method_6792: () => unknown;

            // 789 obf: f._gmu
            method_6655: () => unknown;

            // 789 obf: f._pik
            method_6793: () => number;

            // 789 obf: f._piq
            method_6794: () => unknown;

            // 789 obf: f._pim
            method_6795: () => unknown;

            // 789 obf: f._gmf
            hasFaceMaterials: () => number | boolean;

            // 789 obf: f._pis
            method_6796: () => number | boolean;
            // 789 obf: f._pff
            vertexCount: number;

            // 789 obf: f._pkb
            method_6726: (arg0: number) => number;

            // 789 obf: f._pkd
            method_6727: (arg0: number) => number;

            // 789 obf: f._pkl
            method_6730: (arg0: number) => number;

            // 789 obf: f._pkg
            method_6732: (arg0: number) => number;
            // 789 obf: f._cab
            faceCount: number;
            // 789 obf: f._pfq
            field_8873: number[];
            // 789 obf: f._pfr
            field_8874: number[];
            // 789 obf: f._pfs
            field_8875: number[];
            // 789 obf: f._pfj
            field_8867: number[];
            // 789 obf: f._pfl
            field_8868: number[];
            // 789 obf: f._pfm
            field_8869: number[];
            // 789 obf: f._pfp
            field_8872: number[];
            // 789 obf: f._gmc
            field_8779: number[];
            // 789 obf: f._gmd
            v: number[];
            // 789 obf: f._pfn
            field_8870: number[];

            // 789 obf: f._pih
            method_6797: (arg0: number) => number;

            // 789 obf: f._pii
            method_6656: (arg0: number) => number;

            // 789 obf: f._pir
            method_6798: (arg0: number) => number;

            // 789 obf: f._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 789 obf: f._bib
            method_6649: (arg0: number) => unknown;
            // 789 obf: f._pgj
            field_8885: number[];
            // 789 obf: f._pgl
            field_8886: number[];
            // 789 obf: f._pgn
            field_8887: number[];

            // 789 obf: f._pio
            method_6799: (arg0: number) => number;

            // 789 obf: f._pjo
            method_6734: (arg0: number) => number;

            // 789 obf: f._pjs
            method_6800: (arg0: number, arg1: number) => number;

            // 789 obf: f._pjq
            method_6801: (arg0: number) => number;

            // 789 obf: f._pjx
            method_6802: (arg0: number) => number;

            // 789 obf: f._pjz
            method_6803: (arg0: number) => number;
            // 789 obf: f._pga
            field_8879: number[];

            // 789 obf: f._piv
            method_6804: (arg0: number) => number;

            // 789 obf: f._pix
            method_6805: (arg0: number) => unknown;

            // 789 obf: f._piy
            method_6806: (arg0: number) => unknown;

            // 789 obf: f._piz
            method_6807: (arg0: number) => unknown;

            // 789 obf: f._pja
            method_6808: (arg0: number) => number;

            // 789 obf: f._pjc
            method_6809: (arg0: number) => number;

            // 789 obf: f._pje
            method_6810: (arg0: number) => number;

            // 789 obf: f._pjk
            method_6811: (arg0: number) => number;

            // 789 obf: f._pjm
            method_6812: (arg0: number) => number;

            // 789 obf: f._pjg
            method_6813: (arg0: number) => number;

            // 789 obf: f._pji
            method_6814: (arg0: number) => number;

            // 789 obf: f._pjj
            method_6815: (arg0: number) => number;

            // 789 obf: f._gll
            method_6665: (arg0: unknown) => number;

            // 789 obf: f._gln
            method_6666: (arg0: unknown) => number;

            // 789 obf: f._glp
            method_6667: (arg0: unknown) => number;

            // 789 obf: f._bhz
            method_6648: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_6795() ? var43.field_8879[var45] : field_9537;
                    this.field_8879![var40++] = var46 !== field_9538 && var46 !== field_9537 ? var46 + this.field_8888 : var46;
                }
            }
            const var47 = var43.method_6790();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.field_8889![this.field_8888] = var43.method_6804(var48));
                if (var49 === 0) {
                    this.field_8890![this.field_8888] = method_7131.call(this, var43, var43.method_6805(var48), var42);
                    this.field_8891![this.field_8888] = method_7131.call(this, var43, var43.method_6806(var48), var42);
                    this.field_8892![this.field_8888] = method_7131.call(this, var43, var43.method_6807(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.field_8890![this.field_8888] = var43.method_6805(var48) as number;
                    this.field_8891![this.field_8888] = var43.method_6806(var48) as number;
                    this.field_8892![this.field_8888] = var43.method_6807(var48) as number;
                    this.field_8893![this.field_8888] = var43.method_6808(var48);
                    this.field_8894![this.field_8888] = var43.method_6809(var48);
                    this.field_8895![this.field_8888] = var43.method_6810(var48);
                    this.field_8899![this.field_8888] = var43.method_6811(var48);
                    this.field_8900![this.field_8888] = var43.method_6812(var48);
                    this.field_8896![this.field_8888] = var43.method_6813(var48);
                }
                if (var49 === 2) {
                    this.field_8897![this.field_8888] = var43.method_6814(var48);
                    this.field_8898![this.field_8888] = var43.method_6815(var48);
                }
                this.field_8888++;
            }
        }
    }
};

// 789 obf: f.fau.n
const method_7131 = function initializeModel(
    this: Model,
    arg0: {
        method_6665: (arg0: unknown) => number;
        method_6666: (arg0: unknown) => number;
        method_6667: (arg0: unknown) => number;
        method_6648: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_6665(arg1);
    const var2 = arg0.method_6666(arg1);
    const var3 = arg0.method_6667(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.field_8867![var4] && var2 === this.field_8868![var4] && var3 === this.field_8869![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.field_8867![this.vertexCount] = var1;
    this.field_8868![this.vertexCount] = var2;
    this.field_8869![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_6648(arg1);
    if (var5 === undefined) {
        var5 = field_9533;
    }
    this.field_8870![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 789 obf: f.fau.j
method_7129 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.field_8879 !== undefined) {
        const var2 = new Array<number>(this.field_8888);
        const var3 = new Array<number>(this.field_8888);
        const var4 = new Array<number>(this.field_8888);
        const var5 = new Array<number>(this.field_8888);
        const var6 = new Array<number>(this.field_8888);
        const var7 = new Array<number>(this.field_8888);
        for (let var8 = 0; var8 < this.field_8888; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.field_8879[var9] !== field_9538 && this.field_8879[var9] !== field_9537) {
                const var10 = this.field_8879[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.field_8873![var9];
                    } else if (var11 === 1) {
                        var1 = this.field_8874![var9];
                    } else {
                        var1 = this.field_8875![var9];
                    }

                    const var12 = this.field_8867![var1];
                    const var13 = -this.field_8868![var1];
                    const var14 = this.field_8869![var1];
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
        this.field_8913 = new Array<Float32Array>(this.field_8888);
        this.field_8914 = new Array<Float32Array>(this.field_8888);
        for (let var15 = 0; var15 < this.field_8888; var15++) {
            const var16 = this.field_8889![var15];
            if (var16 > 0) {
                this.field_8913[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.field_8893![var15];
                    if (var17 === 0) {
                        field_9547[0] = 1;
                        field_9547[2] = 1;
                    } else if (var17 > 0) {
                        field_9547[0] = 1;
                        field_9547[2] = var17 / 1024;
                    } else {
                        field_9547[2] = 1;
                        field_9547[0] = -var17 / 1024;
                    }

                    field_9547[1] = 64 / this.field_8894![var15];
                } else if (var16 === 2) {
                    field_9547[0] = 64 / this.field_8893![var15];
                    field_9547[1] = 64 / this.field_8894![var15];
                    field_9547[2] = 64 / this.field_8895![var15];
                } else {
                    field_9547[0] = this.field_8893![var15] / 1024;
                    field_9547[1] = this.field_8894![var15] / 1024;
                    field_9547[2] = this.field_8895![var15] / 1024;
                }

                const var18 = (this.field_8899![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_9551[0] = var19;
                field_9551[1] = 0;
                field_9551[2] = var20;
                field_9551[3] = 0;
                field_9551[4] = 1;
                field_9551[5] = 0;
                field_9551[6] = -var20;
                field_9551[7] = 0;
                field_9551[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.field_8891![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.field_8890![var15] * this.field_8890![var15] + this.field_8892![var15] * this.field_8892![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_9551, field_9552);
                } else {
                    if (var24 != 0) {
                        var21 = -this.field_8892![var15] / var24;
                        var22 = this.field_8890![var15] / var24;
                    }
                    field_9550[0] = var19 + var21 * var21 * var23;
                    field_9550[1] = var22 * var20;
                    field_9550[2] = var22 * var21 * var23;
                    field_9550[3] = -var22 * var20;
                    field_9550[4] = var19;
                    field_9550[5] = var21 * var20;
                    field_9550[6] = var21 * var22 * var23;
                    field_9550[7] = -var21 * var20;
                    field_9550[8] = var19 + var22 * var22 * var23;
                    field_9552[0] = field_9551[0] * field_9550[0] + field_9551[1] * field_9550[3] + field_9551[2] * field_9550[6];
                    field_9552[1] = field_9551[0] * field_9550[1] + field_9551[1] * field_9550[4] + field_9551[2] * field_9550[7];
                    field_9552[2] = field_9551[0] * field_9550[2] + field_9551[1] * field_9550[5] + field_9551[2] * field_9550[8];
                    field_9552[3] = field_9551[3] * field_9550[0] + field_9551[4] * field_9550[3] + field_9551[5] * field_9550[6];
                    field_9552[4] = field_9551[3] * field_9550[1] + field_9551[4] * field_9550[4] + field_9551[5] * field_9550[7];
                    field_9552[5] = field_9551[3] * field_9550[2] + field_9551[4] * field_9550[5] + field_9551[5] * field_9550[8];
                    field_9552[6] = field_9551[6] * field_9550[0] + field_9551[7] * field_9550[3] + field_9551[8] * field_9550[6];
                    field_9552[7] = field_9551[6] * field_9550[1] + field_9551[7] * field_9550[4] + field_9551[8] * field_9550[7];
                    field_9552[8] = field_9551[6] * field_9550[2] + field_9551[7] * field_9550[5] + field_9551[8] * field_9550[8];
                }
                field_9552[0] *= field_9547[0];
                field_9552[1] *= field_9547[0];
                field_9552[2] *= field_9547[0];
                field_9552[3] *= field_9547[1];
                field_9552[4] *= field_9547[1];
                field_9552[5] *= field_9547[1];
                field_9552[6] *= field_9547[2];
                field_9552[7] *= field_9547[2];
                field_9552[8] *= field_9547[2];
                mat3_.transpose(field_9552);
                this.field_8914[var15] = mat3_.toMat4(field_9552);
            }
        }
    }
};

// 789 obf: f.fau.E
method_7130 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_9536) {
            let var11 = field_9537;
            if (this.field_8879 !== undefined) {
                var11 = this.field_8879[var4];
            }
            if (var11 === field_9537) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_9538) {
                const var12 = this.field_8872![this.field_8873![var4]] + this.field_8885![var4];
                const var13 = this.field_8872![this.field_8874![var4]] + this.field_8886![var4];
                const var14 = this.field_8872![this.field_8875![var4]] + this.field_8887![var4];
                var5 = this.field_8779![var12];
                var6 = this.v![var12];
                var7 = this.field_8779![var13];
                var8 = this.v![var13];
                var9 = this.field_8779![var14];
                var10 = this.v![var14];
            } else {
                const var15 = this.field_8889![var11];
                if (var15 === 0) {
                    var1 = this.field_8873![var4];
                    var2 = this.field_8874![var4];
                    var3 = this.field_8875![var4];
                    const var16 = this.field_8890![var11];
                    const var17 = this.field_8891![var11];
                    const var18 = this.field_8892![var11];
                    const var19 = this.field_8867![var16];
                    const var20 = this.field_8868![var16];
                    const var21 = this.field_8869![var16];
                    const var22 = this.field_8867![var17] - var19;
                    const var23 = this.field_8868![var17] - var20;
                    const var24 = this.field_8869![var17] - var21;
                    const var25 = this.field_8867![var18] - var19;
                    const var26 = this.field_8868![var18] - var20;
                    const var27 = this.field_8869![var18] - var21;
                    const var28 = this.field_8867![var1] - var19;
                    const var29 = this.field_8868![var1] - var20;
                    const var30 = this.field_8869![var1] - var21;
                    const var31 = this.field_8867![var2] - var19;
                    const var32 = this.field_8868![var2] - var20;
                    const var33 = this.field_8869![var2] - var21;
                    const var34 = this.field_8867![var3] - var19;
                    const var35 = this.field_8868![var3] - var20;
                    const var36 = this.field_8869![var3] - var21;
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
                    var1 = this.field_8873![var4];
                    var2 = this.field_8874![var4];
                    var3 = this.field_8875![var4];
                    field_9540[0] = this.field_8867![var1];
                    field_9540[1] = -this.field_8868![var1];
                    field_9540[2] = this.field_8869![var1];
                    field_9541[0] = this.field_8867![var2];
                    field_9541[1] = -this.field_8868![var2];
                    field_9541[2] = this.field_8869![var2];
                    field_9542[0] = this.field_8867![var3];
                    field_9542[1] = -this.field_8868![var3];
                    field_9542[2] = this.field_8869![var3];
                    const var44 = this.field_8913![var11];
                    const var45 = this.field_8914![var11];
                    const var46 = this.field_8900![var11];
                    const var47 = this.field_8896![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.field_8895![var11] / 1024;
                        let var49: {
                            // 789 obf: f._gmc
                            field_8779: number;
                            // 789 obf: f._gmd
                            v: number;
                        } = method_7133(field_9540, var44, var45, var48, var46, var47);
                        var5 = var49.field_8779;
                        var6 = var49.v;
                        var49 = method_7133(field_9541, var44, var45, var48, var46, var47);
                        var7 = var49.field_8779;
                        var8 = var49.v;
                        var49 = method_7133(field_9542, var44, var45, var48, var46, var47);
                        var9 = var49.field_8779;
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
                        const var51 = this.field_8897![var11] / 256;
                        const var52 = this.field_8898![var11] / 256;
                        vec3.subtract(field_9541, field_9540, field_9543);
                        vec3.subtract(field_9542, field_9540, field_9544);
                        vec3.cross(field_9544, field_9543, field_9545);
                        mat4_.multiplyVec3(var45, field_9545, field_9546);
                        field_9547[0] = 1 / (64 / this.field_8893![var11]);
                        field_9547[1] = 1 / (64 / this.field_8894![var11]);
                        field_9547[2] = 1 / (64 / this.field_8895![var11]);
                        vec3.multiply(field_9546, field_9547);
                        const var53 = method_7134(field_9546);
                        let var54: {
                            // 789 obf: f._gmc
                            field_8779: number;
                            // 789 obf: f._gmd
                            v: number;
                        } = method_7135(field_9540, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_8779;
                        var6 = var54.v;
                        var54 = method_7135(field_9541, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_8779;
                        var8 = var54.v;
                        var54 = method_7135(field_9542, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_8779;
                        var10 = var54.v;
                    } else if (var15 === 3) {
                        let var55: {
                            // 789 obf: f._gmc
                            field_8779: number;
                            // 789 obf: f._gmd
                            v: number;
                        } = method_7132(field_9540, var44, var45, var46, var47);
                        var5 = var55.field_8779;
                        var6 = var55.v;
                        var55 = method_7132(field_9541, var44, var45, var46, var47);
                        var7 = var55.field_8779;
                        var8 = var55.v;
                        var55 = method_7132(field_9542, var44, var45, var46, var47);
                        var9 = var55.field_8779;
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

// 789 obf: f.fau.o
const method_7132 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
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
        field_8779: var1,
        v: var2
    };
};

// 789 obf: f.fau.s
const method_7133 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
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
        field_8779: var1,
        v: var2
    };
};

// 789 obf: f.fau.B
const method_7134 = (arg0: Float32Array) => {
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

// 789 obf: f.fau.l
const method_7135 = (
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
        field_8779: var1,
        v: var2
    };
};

// 789 obf: f.fau
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: Model[],
        arg2?: {
            // 789 obf: f._pfe
            field_8865: number;
            // 789 obf: f._pff
            vertexCount: number;
            // 789 obf: f._pfh
            field_8866: number;
            // 789 obf: f._pfj
            field_8867: Int32Array;
            // 789 obf: f._pfl
            field_8868: Int32Array;
            // 789 obf: f._pfm
            field_8869: Int32Array;
            // 789 obf: f._pfn
            field_8870: Int32Array | undefined;
            // 789 obf: f._pfo
            field_8871: Int32Array[];
            // 789 obf: f._nkl
            vertexSource: Int16Array | undefined;
            // 789 obf: f._pfp
            field_8872: Uint16Array | undefined;
            // 789 obf: f._cab
            faceCount: number;
            // 789 obf: f._pfq
            field_8873: Int16Array | undefined;
            // 789 obf: f._pfr
            field_8874: Int16Array | undefined;
            // 789 obf: f._pfs
            field_8875: Int16Array | undefined;
            // 789 obf: f._pfu
            field_8876: Int8Array | undefined;
            // 789 obf: f._pfw
            field_8877: Int8Array | undefined;
            // 789 obf: f._pfy
            field_8878: number | undefined;
            // 789 obf: f._pga
            field_8879: Uint16Array | undefined;
            // 789 obf: f._pgc
            field_8880: Uint16Array | undefined;
            // 789 obf: f._pge
            field_8881: Int8Array | undefined;
            // 789 obf: f._cwn
            field_8882: number;
            // 789 obf: f._pgg
            faceMaterials: Uint16Array | undefined;
            // 789 obf: f._pgh
            field_8883: Int32Array | undefined;
            // 789 obf: f._pgi
            field_8884: Int16Array | undefined;
            // 789 obf: f._pgj
            field_8885: Uint8Array | undefined;
            // 789 obf: f._pgl
            field_8886: Uint8Array | undefined;
            // 789 obf: f._pgn
            field_8887: Uint8Array | undefined;
            // 789 obf: f._pgp
            faceUVs: Float32Array | undefined;
            // 789 obf: f._pgr
            field_8888: number;
            // 789 obf: f._pgs
            field_8889: Int8Array | undefined;
            // 789 obf: f._pgt
            field_8890: Int16Array | undefined;
            // 789 obf: f._pgv
            field_8891: Int16Array | undefined;
            // 789 obf: f._pgw
            field_8892: Int16Array | undefined;
            // 789 obf: f._pgy
            field_8893: Int32Array | undefined;
            // 789 obf: f._pgz
            field_8894: Int32Array | undefined;
            // 789 obf: f._pha
            field_8895: Int32Array | undefined;
            // 789 obf: f._phc
            field_8896: Int8Array | undefined;
            // 789 obf: f._phe
            field_8897: Int8Array | undefined;
            // 789 obf: f._phg
            field_8898: Int8Array | undefined;
            // 789 obf: f._phi
            field_8899: Int8Array | undefined;
            // 789 obf: f._phj
            field_8900: Int8Array | undefined;
            // 789 obf: f._phm
            field_8901: number;
            // 789 obf: f._gmc
            field_8779: Float32Array | undefined;
            // 789 obf: f._gmd
            v: Float32Array | undefined;
            // 789 obf: f._llk
            particleEmitter: {
                field_8902: number;
                field_8903: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8904: number;
            }[];
            // 789 obf: f._phn
            field_8905: { field_8906: number; field_8907: number }[];
            // 789 obf: f._llh
            billboard: { field_8754: number; field_8908: number; field_8909: number | undefined; field_8756: number }[];
        },
        arg3?: {
            // 789 obf: f._lpi
            g1: () => number;

            // 789 obf: f._lpl
            g2: () => number;

            // 789 obf: f._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 789 obf: f._lpp
            g4: () => number;

            // 789 obf: f._lpm
            g2s: () => number;
        }
    ): Model;
    readonly prototype: Model;
};
