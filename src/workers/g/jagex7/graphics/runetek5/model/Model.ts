import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 780 obf: g.fau
export type Model = ModelImpl;
// 780 obf: g.fau.v
let method_7015: (this: Model) => void;
// 780 obf: g.fau.K
let method_7016: (this: Model, arg0: Packet | undefined) => void;
// 780 obf: g.fau.k
let method_7017: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6679: () => number;
              field_8762: number;
              method_6622: () => number;
              method_6680: () => number;
              method_6530: () => number;
              method_6681: () => unknown;
              method_6544: () => unknown;
              method_6682: () => number;
              method_6683: () => unknown;
              method_6684: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6685: () => number | boolean;
              vertexCount: number;
              method_6615: (arg0: number) => number;
              method_6616: (arg0: number) => number;
              method_6619: (arg0: number) => number;
              method_6621: (arg0: number) => number;
              faceCount: number;
              field_8734: number[];
              field_8735: number[];
              field_8736: number[];
              field_8728: number[];
              field_8729: number[];
              field_8730: number[];
              field_8733: number[];
              field_8644: number[];
              v: number[];
              field_8731: number[];
              method_6686: (arg0: number) => number;
              method_6545: (arg0: number) => number;
              method_6687: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6538: (arg0: number) => unknown;
              field_8746: number[];
              field_8747: number[];
              field_8748: number[];
              method_6688: (arg0: number) => number;
              method_6623: (arg0: number) => number;
              method_6689: (arg0: number, arg1: number) => number;
              method_6690: (arg0: number) => number;
              method_6691: (arg0: number) => number;
              method_6692: (arg0: number) => number;
              field_8740: number[];
              method_6693: (arg0: number) => number;
              method_6694: (arg0: number) => unknown;
              method_6695: (arg0: number) => unknown;
              method_6696: (arg0: number) => unknown;
              method_6697: (arg0: number) => number;
              method_6698: (arg0: number) => number;
              method_6699: (arg0: number) => number;
              method_6700: (arg0: number) => number;
              method_6701: (arg0: number) => number;
              method_6702: (arg0: number) => number;
              method_6703: (arg0: number) => number;
              method_6704: (arg0: number) => number;
              method_6554: (arg0: unknown) => number;
              method_6555: (arg0: unknown) => number;
              method_6556: (arg0: unknown) => number;
              method_6537: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 780 obf: g.fau.j
let method_7018: (this: Model) => void;
// 780 obf: g.fau.E
let method_7019: (this: Model) => void;

// 780 obf: g.fau.m
let field_9392 = 0;
// 780 obf: g.fau.A
const field_9393 = -1;
// 780 obf: g.fau.G
const field_9394 = -1;
// 780 obf: g.fau.u
const field_9395 = 65535;
// 780 obf: g.fau.D
const field_9396 = 65535;
// 780 obf: g.fau.H
const field_9397 = 65535;
// 780 obf: g.fau.r
const field_9398 = 32766;
// 780 obf: g.fau.i
const field_9399 = 65535;
// 780 obf: g.fau.h
const field_9400 = new Float32Array(3);
// 780 obf: g.fau.e
const field_9401 = new Float32Array(3);
// 780 obf: g.fau.c
const field_9402 = new Float32Array(3);
// 780 obf: g.fau.y
const field_9403 = new Float32Array(3);
// 780 obf: g.fau.x
const field_9404 = new Float32Array(3);
// 780 obf: g.fau.q
const field_9405 = new Float32Array(3);
// 780 obf: g.fau.t
const field_9406 = new Float32Array(3);
// 780 obf: g.fau.a
const field_9407 = new Float32Array(3);
// 780 obf: g.fau.d
const field_9408 = new Float32Array(3);
// 780 obf: g.fau.g
const field_9409 = new Float32Array(3);
// 780 obf: g.fau.C
const field_9410 = mat3_.create();
// 780 obf: g.fau.z
const field_9411 = mat3_.create();
// 780 obf: g.fau.b
const field_9412 = mat3_.create();
// 780 obf: g.fau.p
const field_9413 = 1;
// 780 obf: g.fau.I
const field_9414 = 3;
// 780 obf: g.fau.F
const field_9415 = 26;
// 780 obf: g.fau
class ModelImpl {
    // 780 obf: g.fau._pex
    field_8771: number;
    // 780 obf: g.fau._pez
    private readonly field_8772: number;
    // 780 obf: g.fau._pfc
    field_8773: number | undefined;
    // 780 obf: g.fau._pfe
    field_8726: number;
    // 780 obf: g.fau._pff
    vertexCount: number;
    // 780 obf: g.fau._pfh
    field_8727: number;
    // 780 obf: g.fau._pfj
    field_8728: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfl
    field_8729: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfm
    field_8730: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfn
    field_8731: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfo
    field_8732: Int32Array<ArrayBuffer>[] | undefined;
    // 780 obf: g.fau._nkl
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfp
    field_8733: Uint16Array | undefined;
    // 780 obf: g.fau._cab
    faceCount: number;
    // 780 obf: g.fau._pfq
    field_8734: Int16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfr
    field_8735: Int16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfs
    field_8736: Int16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfu
    field_8737: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfw
    field_8738: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pfy
    field_8739: number | undefined;
    // 780 obf: g.fau._pga
    field_8740: Uint16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgc
    field_8741: Uint16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pge
    field_8742: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._cwn
    field_8743: number;
    // 780 obf: g.fau._pgg
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgh
    field_8744: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgi
    field_8745: Int16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgj
    field_8746: Uint8Array | undefined;
    // 780 obf: g.fau._pgl
    field_8747: Uint8Array | undefined;
    // 780 obf: g.fau._pgn
    field_8748: Uint8Array | undefined;
    // 780 obf: g.fau._pgp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgr
    field_8749: number;
    // 780 obf: g.fau._pgs
    field_8750: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgt
    field_8751: Int16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgv
    field_8752: Int16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgw
    field_8753: Int16Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgy
    field_8754: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pgz
    field_8755: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._pha
    field_8756: Int32Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._phc
    field_8757: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._phe
    field_8758: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._phg
    field_8759: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._phi
    field_8760: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._phj
    field_8761: Int8Array<ArrayBuffer> | undefined;
    // 780 obf: g.fau._phk
    field_8774: Float32Array[] | undefined;
    // 780 obf: g.fau._phl
    field_8775: Float32Array[] | undefined;
    // 780 obf: g.fau._phm
    field_8762: number;
    // 780 obf: g.fau._gmc
    field_8644: Float32Array | undefined;
    // 780 obf: g.fau._gmd
    v: Float32Array | undefined;
    // 780 obf: g.fau._llk
    particleEmitter:
        { field_8763: number; field_8765: number; field_8764: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 780 obf: g.fau._phn
    field_8766: { field_8767: number; field_8768: number }[] | undefined;
    // 780 obf: g.fau._llh
    billboard: { field_8619: number; field_8769: number; field_8621: number; field_8770: number | undefined }[] | undefined;

    // 780 obf: g.fau.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_6679: () => number;
            field_8762: number;
            method_6622: () => number;
            method_6680: () => number;
            method_6530: () => number;
            method_6681: () => unknown;
            method_6544: () => unknown;
            method_6682: () => number;
            method_6683: () => unknown;
            method_6684: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_6685: () => number | boolean;
            vertexCount: number;
            method_6615: (arg0: number) => number;
            method_6616: (arg0: number) => number;
            method_6619: (arg0: number) => number;
            method_6621: (arg0: number) => number;
            faceCount: number;
            field_8734: number[];
            field_8735: number[];
            field_8736: number[];
            field_8728: number[];
            field_8729: number[];
            field_8730: number[];
            field_8733: number[];
            field_8644: number[];
            v: number[];
            field_8731: number[];
            method_6686: (arg0: number) => number;
            method_6545: (arg0: number) => number;
            method_6687: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_6538: (arg0: number) => unknown;
            field_8746: number[];
            field_8747: number[];
            field_8748: number[];
            method_6688: (arg0: number) => number;
            method_6623: (arg0: number) => number;
            method_6689: (arg0: number, arg1: number) => number;
            method_6690: (arg0: number) => number;
            method_6691: (arg0: number) => number;
            method_6692: (arg0: number) => number;
            field_8740: number[];
            method_6693: (arg0: number) => number;
            method_6694: (arg0: number) => unknown;
            method_6695: (arg0: number) => unknown;
            method_6696: (arg0: number) => unknown;
            method_6697: (arg0: number) => number;
            method_6698: (arg0: number) => number;
            method_6699: (arg0: number) => number;
            method_6700: (arg0: number) => number;
            method_6701: (arg0: number) => number;
            method_6702: (arg0: number) => number;
            method_6703: (arg0: number) => number;
            method_6704: (arg0: number) => number;
            method_6554: (arg0: unknown) => number;
            method_6555: (arg0: unknown) => number;
            method_6556: (arg0: unknown) => number;
            method_6537: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 780 obf: g._pfe
            field_8726: number;
            // 780 obf: g._pff
            vertexCount: number;
            // 780 obf: g._pfh
            field_8727: number;
            // 780 obf: g._pfj
            field_8728: Int32Array<ArrayBuffer>;
            // 780 obf: g._pfl
            field_8729: Int32Array<ArrayBuffer>;
            // 780 obf: g._pfm
            field_8730: Int32Array<ArrayBuffer>;
            // 780 obf: g._pfn
            field_8731: Int32Array<ArrayBuffer> | undefined;
            // 780 obf: g._pfo
            field_8732: Int32Array<ArrayBuffer>[];
            // 780 obf: g._nkl
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pfp
            field_8733: Uint16Array | undefined;
            // 780 obf: g._cab
            faceCount: number;
            // 780 obf: g._pfq
            field_8734: Int16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pfr
            field_8735: Int16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pfs
            field_8736: Int16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pfu
            field_8737: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._pfw
            field_8738: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._pfy
            field_8739: number | undefined;
            // 780 obf: g._pga
            field_8740: Uint16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgc
            field_8741: Uint16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pge
            field_8742: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._cwn
            field_8743: number;
            // 780 obf: g._pgg
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgh
            field_8744: Int32Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgi
            field_8745: Int16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgj
            field_8746: Uint8Array | undefined;
            // 780 obf: g._pgl
            field_8747: Uint8Array | undefined;
            // 780 obf: g._pgn
            field_8748: Uint8Array | undefined;
            // 780 obf: g._pgp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgr
            field_8749: number;
            // 780 obf: g._pgs
            field_8750: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgt
            field_8751: Int16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgv
            field_8752: Int16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgw
            field_8753: Int16Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgy
            field_8754: Int32Array<ArrayBuffer> | undefined;
            // 780 obf: g._pgz
            field_8755: Int32Array<ArrayBuffer> | undefined;
            // 780 obf: g._pha
            field_8756: Int32Array<ArrayBuffer> | undefined;
            // 780 obf: g._phc
            field_8757: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._phe
            field_8758: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._phg
            field_8759: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._phi
            field_8760: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._phj
            field_8761: Int8Array<ArrayBuffer> | undefined;
            // 780 obf: g._phm
            field_8762: number;
            // 780 obf: g._gmc
            field_8644: Float32Array | undefined;
            // 780 obf: g._gmd
            v: Float32Array | undefined;
            // 780 obf: g._llk
            particleEmitter: {
                field_8763: number;
                field_8764: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8765: number;
            }[];
            // 780 obf: g._phn
            field_8766: { field_8767: number; field_8768: number }[];
            // 780 obf: g._llh
            billboard: { field_8619: number; field_8769: number; field_8770: number | undefined; field_8621: number }[];
        },
        arg3?: {
            // 780 obf: g._lpi
            g1: () => number;

            // 780 obf: g._lpl
            g2: () => number;

            // 780 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 780 obf: g._lpp
            g4: () => number;

            // 780 obf: g._lpm
            g2s: () => number;
        }
    ) {
        this.field_8771 = -1;
        this.field_8772 = HillChange.field_8612;
        this.field_8773 = undefined;
        this.field_8726 = 12;
        this.vertexCount = 0;
        this.field_8727 = 0;
        this.field_8728 = undefined;
        this.field_8729 = undefined;
        this.field_8730 = undefined;
        this.field_8731 = undefined;
        this.field_8732 = undefined;
        this.vertexSource = undefined;
        this.field_8733 = undefined;
        this.faceCount = 0;
        this.field_8734 = undefined;
        this.field_8735 = undefined;
        this.field_8736 = undefined;
        this.field_8737 = undefined;
        this.field_8738 = undefined;
        this.field_8739 = 0;
        this.field_8740 = undefined;
        this.field_8741 = undefined;
        this.field_8742 = undefined;
        this.field_8743 = 127;
        this.faceMaterials = undefined;
        this.field_8744 = undefined;
        this.field_8745 = undefined;
        this.field_8746 = undefined;
        this.field_8747 = undefined;
        this.field_8748 = undefined;
        this.faceUVs = undefined;
        this.field_8749 = 0;
        this.field_8750 = undefined;
        this.field_8751 = undefined;
        this.field_8752 = undefined;
        this.field_8753 = undefined;
        this.field_8754 = undefined;
        this.field_8755 = undefined;
        this.field_8756 = undefined;
        this.field_8757 = undefined;
        this.field_8758 = undefined;
        this.field_8759 = undefined;
        this.field_8760 = undefined;
        this.field_8761 = undefined;
        this.field_8774 = undefined;
        this.field_8775 = undefined;
        this.field_8762 = 0;
        this.field_8644 = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.field_8766 = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_7016.call(this, arg0);
            method_7018.call(this);
            method_7019.call(this);
        } else if (arg2 !== undefined) {
            this.field_8726 = arg2.field_8726;
            this.vertexCount = arg2.vertexCount;
            this.field_8727 = arg2.field_8727;
            this.field_8728 = arg2.field_8728;
            this.field_8729 = arg2.field_8729;
            this.field_8730 = arg2.field_8730;
            this.field_8731 = arg2.field_8731;
            this.field_8732 = arg2.field_8732;
            this.vertexSource = arg2.vertexSource;
            this.field_8733 = arg2.field_8733;
            this.faceCount = arg2.faceCount;
            this.field_8734 = arg2.field_8734;
            this.field_8735 = arg2.field_8735;
            this.field_8736 = arg2.field_8736;
            this.field_8737 = arg2.field_8737;
            this.field_8738 = arg2.field_8738;
            this.field_8739 = arg2.field_8739;
            this.field_8740 = arg2.field_8740;
            this.field_8741 = arg2.field_8741;
            this.field_8742 = arg2.field_8742;
            this.field_8743 = arg2.field_8743;
            this.faceMaterials = arg2.faceMaterials;
            this.field_8744 = arg2.field_8744;
            this.field_8745 = arg2.field_8745;
            this.field_8746 = arg2.field_8746;
            this.field_8747 = arg2.field_8747;
            this.field_8748 = arg2.field_8748;
            this.faceUVs = arg2.faceUVs;
            this.field_8749 = arg2.field_8749;
            this.field_8750 = arg2.field_8750;
            this.field_8751 = arg2.field_8751;
            this.field_8752 = arg2.field_8752;
            this.field_8753 = arg2.field_8753;
            this.field_8754 = arg2.field_8754;
            this.field_8755 = arg2.field_8755;
            this.field_8756 = arg2.field_8756;
            this.field_8757 = arg2.field_8757;
            this.field_8758 = arg2.field_8758;
            this.field_8759 = arg2.field_8759;
            this.field_8760 = arg2.field_8760;
            this.field_8761 = arg2.field_8761;
            this.field_8762 = arg2.field_8762;
            this.field_8644 = arg2.field_8644;
            this.v = arg2.v;
            this.particleEmitter = arg2.particleEmitter;
            this.field_8766 = arg2.field_8766;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_8772 = arg3.g1();
            this.field_8726 = arg3.g1();
            this.vertexCount = arg3.g2();
            this.field_8727 = arg3.g2();
            this.field_8728 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8728.buffer, 0, this.field_8728.buffer.byteLength);
            this.field_8729 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8729.buffer, 0, this.field_8729.buffer.byteLength);
            this.field_8730 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8730.buffer, 0, this.field_8730.buffer.byteLength);
            this.field_8731 = this.method_6712(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.field_8732 = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.field_8732[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.field_8732[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_6712(arg3, Int16Array);
            this.field_8733 = this.method_6712(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.field_8734 = this.method_6712(arg3, Int16Array);
            this.field_8735 = this.method_6712(arg3, Int16Array);
            this.field_8736 = this.method_6712(arg3, Int16Array);
            this.field_8737 = this.method_6712(arg3, Int8Array);
            this.field_8738 = this.method_6712(arg3, Int8Array);
            this.field_8739 = arg3.g2s();
            this.field_8740 = this.method_6712(arg3, Uint16Array);
            this.field_8741 = this.method_6712(arg3, Uint16Array);
            this.field_8742 = this.method_6712(arg3, Int8Array);
            this.field_8743 = arg3.g2();
            this.faceMaterials = this.method_6712(arg3, Uint16Array);
            this.field_8744 = this.method_6712(arg3, Int32Array);
            this.field_8745 = this.method_6712(arg3, Int16Array);
            this.field_8746 = this.method_6712(arg3, Uint8Array);
            this.field_8747 = this.method_6712(arg3, Uint8Array);
            this.field_8748 = this.method_6712(arg3, Uint8Array);
            this.faceUVs = this.method_6712(arg3, Float32Array);
            this.field_8749 = arg3.g2();
            this.field_8750 = this.method_6712(arg3, Int8Array);
            this.field_8751 = this.method_6712(arg3, Int16Array);
            this.field_8752 = this.method_6712(arg3, Int16Array);
            this.field_8753 = this.method_6712(arg3, Int16Array);
            this.field_8754 = this.method_6712(arg3, Int32Array);
            this.field_8755 = this.method_6712(arg3, Int32Array);
            this.field_8756 = this.method_6712(arg3, Int32Array);
            this.field_8757 = this.method_6712(arg3, Int8Array);
            this.field_8758 = this.method_6712(arg3, Int8Array);
            this.field_8759 = this.method_6712(arg3, Int8Array);
            this.field_8760 = this.method_6712(arg3, Int8Array);
            this.field_8761 = this.method_6712(arg3, Int8Array);
            this.field_8762 = arg3.g2();
            this.field_8644 = this.method_6712(arg3, Float32Array);
            this.v = this.method_6712(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_8763: number;
                    field_8765: number;
                    field_8764: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 780 obf: g._pho
                              field_8763: number;
                              // 780 obf: g._php
                              field_8764: number;
                              // 780 obf: g._cbl
                              vertexA: number;
                              // 780 obf: g._cbm
                              vertexB: number;
                              // 780 obf: g._cbn
                              vertexC: number;
                              // 780 obf: g._phq
                              field_8765: number;
                              // 780 obf: g._phs
                              field_8767: number;
                              // 780 obf: g._phu
                              field_8768: number;
                          }
                        | { field_8763: number; field_8765: number; field_8764: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_8767: number; field_8768: number } = (this.particleEmitter[var6] = {} as {
                        // 780 obf: g._pho
                        field_8763: number;
                        // 780 obf: g._php
                        field_8764: number;
                        // 780 obf: g._cbl
                        vertexA: number;
                        // 780 obf: g._cbm
                        vertexB: number;
                        // 780 obf: g._cbn
                        vertexC: number;
                        // 780 obf: g._phq
                        field_8765: number;
                        // 780 obf: g._phs
                        field_8767: number;
                        // 780 obf: g._phu
                        field_8768: number;
                    }) as {
                        field_8763: number;
                        field_8765: number;
                        field_8764: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_8763 = arg3.g2();
                    var7.field_8764 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_8765 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.field_8766 = new Array<{ field_8767: number; field_8768: number }>(var8);
                for (let var9 = 0; var9 < this.field_8766.length; var9++) {
                    const var10:
                        | {
                              // 780 obf: g._pho
                              field_8763: number;
                              // 780 obf: g._php
                              field_8764: number;
                              // 780 obf: g._cbl
                              vertexA: number;
                              // 780 obf: g._cbm
                              vertexB: number;
                              // 780 obf: g._cbn
                              vertexC: number;
                              // 780 obf: g._phq
                              field_8765: number;
                              // 780 obf: g._phs
                              field_8767: number;
                              // 780 obf: g._phu
                              field_8768: number;
                          }
                        | { field_8763: number; field_8765: number; field_8764: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_8767: number; field_8768: number } = (this.field_8766[var9] = {} as {
                        // 780 obf: g._pho
                        field_8763: number;
                        // 780 obf: g._php
                        field_8764: number;
                        // 780 obf: g._cbl
                        vertexA: number;
                        // 780 obf: g._cbm
                        vertexB: number;
                        // 780 obf: g._cbn
                        vertexC: number;
                        // 780 obf: g._phq
                        field_8765: number;
                        // 780 obf: g._phs
                        field_8767: number;
                        // 780 obf: g._phu
                        field_8768: number;
                    }) as {
                        field_8767: number;
                        field_8768: number;
                    };
                    var10.field_8767 = arg3.g2();
                    var10.field_8768 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_8619: number; field_8769: number; field_8621: number; field_8770: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_8619: number;
                        field_8769: number;
                        field_8621: number;
                        field_8770: number | undefined;
                    });
                    var13.field_8619 = arg3.g2();
                    var13.field_8769 = arg3.g2();
                    var13.field_8770 = arg3.g2();
                    var13.field_8621 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_7017.call(this, arg1);
            method_7018.call(this);
            method_7019.call(this);
        } else {
            throw new Error('2761 ');
        }

        method_7015.call(this);
    }

    // 780 obf: g.fau._gmm
    method_6705(): number {
        return HillChange.field_8612;
    }

    // 780 obf: g.fau._phy
    method_6706(): number {
        return this.field_8726;
    }

    // 780 obf: g.fau._pia
    method_6707(): number {
        return this.field_8771;
    }

    // 780 obf: g.fau._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 780 obf: g.fau._gll
    method_6554(arg0: number): number {
        return this.field_8728![arg0];
    }

    // 780 obf: g.fau._gln
    method_6555(arg0: number): number {
        return this.field_8729![arg0];
    }

    // 780 obf: g.fau._glp
    method_6556(arg0: number): number {
        return this.field_8730![arg0];
    }

    // 780 obf: g.fau._pib
    method_6708(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.field_8728![arg0];
        arg1[1] = this.field_8729![arg0];
        arg1[2] = this.field_8730![arg0];
        return arg1;
    }

    // 780 obf: g.fau._pic
    method_6709(): boolean {
        return this.field_8731 !== undefined;
    }

    // 780 obf: g.fau._bhz
    method_6537(arg0: number): number | undefined {
        if (this.field_8731 === undefined) {
            return undefined;
        } else if (this.field_8731[arg0] === field_9393) {
            return undefined;
        } else {
            return this.field_8731[arg0];
        }
    }

    // 780 obf: g.fau._glu
    method_6627(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.field_8731 === undefined) {
            return undefined;
        } else {
            arg1[0] = this.field_8731[this.field_8734![arg0]] === field_9393 ? undefined : this.field_8731[this.field_8734![arg0]];
            arg1[1] = this.field_8731[this.field_8735![arg0]] === field_9393 ? undefined : this.field_8731[this.field_8735![arg0]];
            arg1[2] = this.field_8731[this.field_8736![arg0]] === field_9393 ? undefined : this.field_8731[this.field_8736![arg0]];
            return arg1;
        }
    }

    // 780 obf: g.fau._pie
    method_6710(arg0: number): Int32Array {
        return this.field_8732![arg0];
    }

    // 780 obf: g.fau._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 780 obf: g.fau._glx
    method_6552(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.field_8734![arg0];
        } else if (arg1 === 1) {
            var1 = this.field_8735![arg0];
        } else if (arg1 === 2) {
            var1 = this.field_8736![arg0];
        }

        if (var1 === field_9399) {
            var1 = undefined;
        }
        return var1;
    }

    // 780 obf: g.fau._glz
    method_6550(arg0: number): Float32Array {
        const var1 = this.field_8734![arg0];
        const var2 = this.field_8736![arg0];
        const var3 = this.field_8735![arg0];
        const var4 = this.field_8728![var1];
        const var5 = this.field_8729![var1];
        const var6 = this.field_8730![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.field_8728![var2];
        var7[1] = var5 - this.field_8729![var2];
        var7[2] = var6 - this.field_8730![var2];
        field_9409[0] = var4 - this.field_8728![var3];
        field_9409[1] = var5 - this.field_8729![var3];
        field_9409[2] = var6 - this.field_8730![var3];
        const var8 = var7;
        vec3.cross(var8, field_9409);
        vec3.normalize(var8);
        return var8;
    }

    // 780 obf: g.fau._pig
    method_6681(): boolean {
        return this.field_8737 !== undefined;
    }

    // 780 obf: g.fau._pih
    method_6686(arg0: number): number {
        return this.field_8737![arg0];
    }

    // 780 obf: g.fau._gmq
    method_6547(arg0: number): boolean {
        if (this.field_8737 === undefined) {
            return false;
        } else if (this.field_8737[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: g.fau._gmp
    method_6549(arg0: number): boolean {
        if (this.field_8737 === undefined) {
            return false;
        } else if (this.field_8737[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: g.fau._gmu
    method_6544(): boolean {
        return this.field_8738 !== undefined;
    }

    // 780 obf: g.fau._pii
    method_6545(arg0: number): number | undefined {
        if (this.field_8738 === undefined) {
            return this.field_8739;
        } else {
            return this.field_8738[arg0];
        }
    }

    // 780 obf: g.fau._pik
    method_6682(): number | undefined {
        return this.field_8739;
    }

    // 780 obf: g.fau._pim
    method_6684(): boolean {
        return this.field_8740 !== undefined;
    }

    // 780 obf: g.fau._gms
    method_6546(arg0: number): number | undefined {
        if (this.field_8740 !== undefined) {
            if (this.field_8740[arg0] === field_9398 || this.field_8740[arg0] === field_9397) {
                return undefined;
            } else {
                return this.field_8740[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 780 obf: g.fau._pio
    method_6688(arg0: number): number {
        return this.field_8741![arg0];
    }

    // 780 obf: g.fau._piq
    method_6683(): boolean {
        return this.field_8742 !== undefined;
    }

    // 780 obf: g.fau._pir
    method_6687(arg0: number): number {
        return this.field_8742![arg0];
    }

    // 780 obf: g.fau._gmo
    method_6548(
        arg0: number,
        arg1?: {
            // 780 obf: g._dwl
            getSaturation: () => number;

            // 780 obf: g._dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.field_8741![arg0];
        let var2 = ColourUtils.method_6442(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.field_8743, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.field_8742 !== undefined) {
            var3 |= 255 - this.field_8742[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 780 obf: g.fau._gls
    method_6628(arg0: number): boolean {
        if (this.field_8742 === undefined) {
            return false;
        } else {
            return this.field_8742[arg0] !== 0;
        }
    }

    // 780 obf: g.fau._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 780 obf: g.fau._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 780 obf: g.fau._pis
    method_6685(): boolean {
        return this.field_8744 !== undefined;
    }

    // 780 obf: g.fau._bib
    method_6538(arg0: number): number | undefined {
        if (this.field_8744 !== undefined) {
            if (this.field_8744[arg0] === field_9394) {
                return undefined;
            } else {
                return this.field_8744[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 780 obf: g.fau._gmb
    method_6551(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 780 obf: g.fau._pit
    method_6679(): number {
        return this.field_8749;
    }

    // 780 obf: g.fau._piv
    method_6693(arg0: number): number {
        return this.field_8750![arg0];
    }

    // 780 obf: g.fau._pix
    method_6694(arg0: number): number {
        return this.field_8751![arg0];
    }

    // 780 obf: g.fau._piy
    method_6695(arg0: number): number {
        return this.field_8752![arg0];
    }

    // 780 obf: g.fau._piz
    method_6696(arg0: number): number {
        return this.field_8753![arg0];
    }

    // 780 obf: g.fau._pja
    method_6697(arg0: number): number {
        return this.field_8754![arg0];
    }

    // 780 obf: g.fau._pjc
    method_6698(arg0: number): number {
        return this.field_8755![arg0];
    }

    // 780 obf: g.fau._pje
    method_6699(arg0: number): number {
        return this.field_8756![arg0];
    }

    // 780 obf: g.fau._pjg
    method_6702(arg0: number): number {
        return this.field_8757![arg0];
    }

    // 780 obf: g.fau._pji
    method_6703(arg0: number): number {
        return this.field_8758![arg0];
    }

    // 780 obf: g.fau._pjj
    method_6704(arg0: number): number {
        return this.field_8759![arg0];
    }

    // 780 obf: g.fau._pjk
    method_6700(arg0: number): number {
        return this.field_8760![arg0];
    }

    // 780 obf: g.fau._pjm
    method_6701(arg0: number): number {
        return this.field_8761![arg0];
    }

    // 780 obf: g.fau._dmh
    method_6622(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 780 obf: g.fau._pjo
    method_6623(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8763;
    }

    // 780 obf: g.fau._pjq
    method_6690(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8765;
    }

    // 780 obf: g.fau._pjr
    method_6624(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8764;
    }

    // 780 obf: g.fau._pjs
    method_6689(arg0: number, arg1: number): number | undefined {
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

    // 780 obf: g.fau._pjt
    method_6625(arg0: number, arg1: number): Float32Array | undefined {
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

            return new Float32Array([this.field_8728![var1!], this.field_8729![var1!], this.field_8730![var1!]]);
        }
    }

    // 780 obf: g.fau._pju
    method_6626(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.field_8731 === undefined) {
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

            if (this.field_8731[var1!] === field_9393) {
                return undefined;
            }
            return this.field_8731[var1!];
        }
    }

    // 780 obf: g.fau._pjv
    method_6680(): number {
        if (this.field_8766 === undefined) {
            return 0;
        } else {
            return this.field_8766.length;
        }
    }

    // 780 obf: g.fau._pjx
    method_6691(arg0: number): number | undefined {
        return this.field_8766?.[arg0].field_8767;
    }

    // 780 obf: g.fau._pjz
    method_6692(arg0: number): number | undefined {
        return this.field_8766?.[arg0].field_8768;
    }

    // 780 obf: g.fau._gmv
    method_6530(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 780 obf: g.fau._pkb
    method_6615(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8619;
    }

    // 780 obf: g.fau._pkd
    method_6616(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8769;
    }

    // 780 obf: g.fau._pkf
    method_6620(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_8769;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.field_8734![var1];
            } else if (arg1 === 1) {
                var2 = this.field_8735![var1];
            } else if (arg1 === 2) {
                var2 = this.field_8736![var1];
            }

            return new Float32Array([this.field_8728![var2!], this.field_8729![var2!], this.field_8730![var2!]]);
        }
    }

    // 780 obf: g.fau._pkg
    method_6621(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8621;
    }

    // 780 obf: g.fau._pki
    method_6617(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_8731 === undefined) {
            return undefined;
        }
        const var1 = this.field_8731[this.field_8734![this.billboard[arg0].field_8769]];
        if (var1 === field_9393) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 780 obf: g.fau._pkk
    method_6618(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_8744 === undefined) {
            return undefined;
        } else {
            const var1 = this.field_8744[this.billboard[arg0].field_8769];
            if (var1 === field_9394) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 780 obf: g.fau._pkl
    method_6619(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8770;
    }

    // 780 obf: g.fau._rv
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_8726: number;
        vertexCount: number;
        field_8727: number;
        field_8728: Int32Array | undefined;
        field_8729: Int32Array | undefined;
        field_8730: Int32Array | undefined;
        field_8731: Int32Array | undefined;
        field_8732: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_8733: Uint16Array | undefined;
        faceCount: number;
        field_8734: Int16Array | undefined;
        field_8735: Int16Array | undefined;
        field_8736: Int16Array | undefined;
        field_8737: Int8Array | undefined;
        field_8738: Int8Array | undefined;
        field_8739: number | undefined;
        field_8740: Uint16Array | undefined;
        field_8741: Uint16Array | undefined;
        field_8742: Int8Array | undefined;
        field_8743: number;
        faceMaterials: Uint16Array | undefined;
        field_8744: Int32Array | undefined;
        field_8745: Int16Array | undefined;
        field_8746: Uint8Array | undefined;
        field_8747: Uint8Array | undefined;
        field_8748: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_8749: number;
        field_8750: Int8Array | undefined;
        field_8751: Int16Array | undefined;
        field_8752: Int16Array | undefined;
        field_8753: Int16Array | undefined;
        field_8754: Int32Array | undefined;
        field_8755: Int32Array | undefined;
        field_8756: Int32Array | undefined;
        field_8757: Int8Array | undefined;
        field_8758: Int8Array | undefined;
        field_8759: Int8Array | undefined;
        field_8760: Int8Array | undefined;
        field_8761: Int8Array | undefined;
        field_8762: number;
        field_8644: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_8763: number; field_8765: number; field_8764: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_8766: { field_8767: number; field_8768: number }[] | undefined;
        billboard: { field_8619: number; field_8769: number; field_8621: number; field_8770: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_8726: number;
        vertexCount: number;
        field_8727: number;
        field_8728: Int32Array | undefined;
        field_8729: Int32Array | undefined;
        field_8730: Int32Array | undefined;
        field_8731: Int32Array | undefined;
        field_8732: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_8733: Uint16Array | undefined;
        faceCount: number;
        field_8734: Int16Array | undefined;
        field_8735: Int16Array | undefined;
        field_8736: Int16Array | undefined;
        field_8737: Int8Array | undefined;
        field_8738: Int8Array | undefined;
        field_8739: number | undefined;
        field_8740: Uint16Array | undefined;
        field_8741: Uint16Array | undefined;
        field_8742: Int8Array | undefined;
        field_8743: number;
        faceMaterials: Uint16Array | undefined;
        field_8744: Int32Array | undefined;
        field_8745: Int16Array | undefined;
        field_8746: Uint8Array | undefined;
        field_8747: Uint8Array | undefined;
        field_8748: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_8749: number;
        field_8750: Int8Array | undefined;
        field_8751: Int16Array | undefined;
        field_8752: Int16Array | undefined;
        field_8753: Int16Array | undefined;
        field_8754: Int32Array | undefined;
        field_8755: Int32Array | undefined;
        field_8756: Int32Array | undefined;
        field_8757: Int8Array | undefined;
        field_8758: Int8Array | undefined;
        field_8759: Int8Array | undefined;
        field_8760: Int8Array | undefined;
        field_8761: Int8Array | undefined;
        field_8762: number;
        field_8644: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_8763: number; field_8765: number; field_8764: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_8766: { field_8767: number; field_8768: number }[] | undefined;
        billboard: { field_8619: number; field_8769: number; field_8621: number; field_8770: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            field_8726: var1.field_8726,
            vertexCount: var1.vertexCount,
            field_8727: var1.field_8727,
            field_8728: var1.field_8728,
            field_8729: var1.field_8729,
            field_8730: var1.field_8730,
            field_8731: var1.field_8731,
            field_8732: var1.field_8732,
            vertexSource: var1.vertexSource,
            field_8733: var1.field_8733,
            faceCount: var1.faceCount,
            field_8734: var1.field_8734,
            field_8735: var1.field_8735,
            field_8736: var1.field_8736,
            field_8737: var1.field_8737,
            field_8738: var1.field_8738,
            field_8739: var1.field_8739,
            field_8740: var1.field_8740,
            field_8741: var1.field_8741,
            field_8742: var1.field_8742,
            field_8743: var1.field_8743,
            faceMaterials: var1.faceMaterials,
            field_8744: var1.field_8744,
            field_8745: var1.field_8745,
            field_8746: var1.field_8746,
            field_8747: var1.field_8747,
            field_8748: var1.field_8748,
            faceUVs: var1.faceUVs,
            field_8749: var1.field_8749,
            field_8750: var1.field_8750,
            field_8751: var1.field_8751,
            field_8752: var1.field_8752,
            field_8753: var1.field_8753,
            field_8754: var1.field_8754,
            field_8755: var1.field_8755,
            field_8756: var1.field_8756,
            field_8757: var1.field_8757,
            field_8758: var1.field_8758,
            field_8759: var1.field_8759,
            field_8760: var1.field_8760,
            field_8761: var1.field_8761,
            field_8762: var1.field_8762,
            field_8644: var1.field_8644,
            v: var1.v,
            particleEmitter: var1.particleEmitter,
            field_8766: var1.field_8766,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.field_8728!.buffer);
            arg1.push(var1.field_8729!.buffer);
            arg1.push(var1.field_8730!.buffer);
            if (var1.field_8731 !== undefined) {
                arg1.push(var1.field_8731.buffer);
            }
            if (var1.field_8732 !== undefined) {
                for (let var3 = 0; var3 < var1.field_8732.length; var3++) {
                    if (var1.field_8732[var3] !== undefined) {
                        arg1.push(var1.field_8732[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
            }
            if (var1.field_8734 !== undefined) {
                arg1.push(var1.field_8734.buffer);
            }
            if (var1.field_8735 !== undefined) {
                arg1.push(var1.field_8735.buffer);
            }
            if (var1.field_8736 !== undefined) {
                arg1.push(var1.field_8736.buffer);
            }
            if (var1.field_8737 !== undefined) {
                arg1.push(var1.field_8737.buffer);
            }
            if (var1.field_8738 !== undefined) {
                arg1.push(var1.field_8738.buffer);
            }
            if (var1.field_8740 !== undefined) {
                arg1.push(var1.field_8740.buffer);
            }
            if (var1.field_8741 !== undefined) {
                arg1.push(var1.field_8741.buffer);
            }
            if (var1.field_8742 !== undefined) {
                arg1.push(var1.field_8742.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.field_8744 !== undefined) {
                arg1.push(var1.field_8744.buffer);
            }
            if (var1.field_8745 !== undefined) {
                arg1.push(var1.field_8745.buffer);
            }
            if (var1.field_8750 !== undefined) {
                arg1.push(var1.field_8750.buffer);
            }
            if (var1.field_8751 !== undefined) {
                arg1.push(var1.field_8751.buffer);
            }
            if (var1.field_8752 !== undefined) {
                arg1.push(var1.field_8752.buffer);
            }
            if (var1.field_8753 !== undefined) {
                arg1.push(var1.field_8753.buffer);
            }
            if (var1.field_8754 !== undefined) {
                arg1.push(var1.field_8754.buffer);
            }
            if (var1.field_8755 !== undefined) {
                arg1.push(var1.field_8755.buffer);
            }
            if (var1.field_8756 !== undefined) {
                arg1.push(var1.field_8756.buffer);
            }
            if (var1.field_8757 !== undefined) {
                arg1.push(var1.field_8757.buffer);
            }
            if (var1.field_8758 !== undefined) {
                arg1.push(var1.field_8758.buffer);
            }
            if (var1.field_8759 !== undefined) {
                arg1.push(var1.field_8759.buffer);
            }
            if (var1.field_8760 !== undefined) {
                arg1.push(var1.field_8760.buffer);
            }
            if (var1.field_8761 !== undefined) {
                arg1.push(var1.field_8761.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 780 obf: g.fau._dsf
    serializeToPacket(arg0: {
        // 780 obf: g._lhh
        p1: (arg0: number) => void;

        // 780 obf: g._lhi
        p2: (arg0: number | undefined) => void;

        // 780 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 780 obf: g._loi
        getPos: () => number;

        // 780 obf: g._loj
        setPos: (arg0: number) => void;

        // 780 obf: g._loz
        p4: (arg0: number) => void;

        // 780 obf: g.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_8772);
        arg0.p1(this.field_8726);
        arg0.p2(this.vertexCount);
        arg0.p2(this.field_8727);
        arg0.pArrayBuffer(this.field_8728!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_8729!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_8730!.buffer, 0, this.vertexCount * 4);
        this.method_6711(arg0, this.field_8731);
        if (this.field_8732 !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.field_8732.length; var3++) {
                if (this.field_8732[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.field_8732[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.field_8732[var3].buffer, 0, this.field_8732[var3].buffer.byteLength);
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
        this.method_6711(arg0, this.vertexSource);
        this.method_6711(arg0, this.field_8733);
        arg0.p2(this.faceCount);
        this.method_6711(arg0, this.field_8734);
        this.method_6711(arg0, this.field_8735);
        this.method_6711(arg0, this.field_8736);
        this.method_6711(arg0, this.field_8737);
        this.method_6711(arg0, this.field_8738);
        arg0.p2(this.field_8739);
        this.method_6711(arg0, this.field_8740);
        this.method_6711(arg0, this.field_8741);
        this.method_6711(arg0, this.field_8742);
        arg0.p2(this.field_8743);
        this.method_6711(arg0, this.faceMaterials);
        this.method_6711(arg0, this.field_8744);
        this.method_6711(arg0, this.field_8745);
        this.method_6711(arg0, this.field_8746);
        this.method_6711(arg0, this.field_8747);
        this.method_6711(arg0, this.field_8748);
        this.method_6711(arg0, this.faceUVs);
        arg0.p2(this.field_8749);
        this.method_6711(arg0, this.field_8750);
        this.method_6711(arg0, this.field_8751);
        this.method_6711(arg0, this.field_8752);
        this.method_6711(arg0, this.field_8753);
        this.method_6711(arg0, this.field_8754);
        this.method_6711(arg0, this.field_8755);
        this.method_6711(arg0, this.field_8756);
        this.method_6711(arg0, this.field_8757);
        this.method_6711(arg0, this.field_8758);
        this.method_6711(arg0, this.field_8759);
        this.method_6711(arg0, this.field_8760);
        this.method_6711(arg0, this.field_8761);
        arg0.p2(this.field_8762);
        this.method_6711(arg0, this.field_8644);
        this.method_6711(arg0, this.v);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 780 obf: g._pho
                    field_8763: number;
                    // 780 obf: g._php
                    field_8764: number;
                    // 780 obf: g._cbl
                    vertexA: number;
                    // 780 obf: g._cbm
                    vertexB: number;
                    // 780 obf: g._cbn
                    vertexC: number;
                    // 780 obf: g._phq
                    field_8765: number;
                    // 780 obf: g._phs
                    field_8767: number;
                    // 780 obf: g._phu
                    field_8768: number;
                };
                arg0.p2(var6.field_8763);
                arg0.p2(var6.field_8764);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_8765);
            }
        } else {
            arg0.p2(0);
        }
        if (this.field_8766 !== undefined) {
            arg0.p2(this.field_8766.length);
            for (let var7 = 0; var7 < this.field_8766.length; var7++) {
                const var8 = this.field_8766[var7] as {
                    // 780 obf: g._pho
                    field_8763: number;
                    // 780 obf: g._php
                    field_8764: number;
                    // 780 obf: g._cbl
                    vertexA: number;
                    // 780 obf: g._cbm
                    vertexB: number;
                    // 780 obf: g._cbn
                    vertexC: number;
                    // 780 obf: g._phq
                    field_8765: number;
                    // 780 obf: g._phs
                    field_8767: number;
                    // 780 obf: g._phu
                    field_8768: number;
                };
                arg0.p2(var8.field_8767);
                arg0.p2(var8.field_8768);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_8619);
                arg0.p2(var10.field_8769);
                arg0.p2(var10.field_8770);
                arg0.p2(var10.field_8621);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 780 obf: g.fau._pkx
    method_6711(
        arg0: {
            // 780 obf: g._lhh
            p1: (arg0: number) => void;

            // 780 obf: g._loz
            p4: (arg0: number) => void;

            // 780 obf: g._lpe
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

    // 780 obf: g.fau._pkz
    method_6712<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 780 obf: g._lpi
            g1: () => number;

            // 780 obf: g._lpp
            g4: () => number;

            // 780 obf: g._lpw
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

    // 780 obf: g.fau._pla
    clone(): Model {
        let var1:
            { field_8763: number; field_8764: number; vertexA: number; vertexB: number; vertexC: number; field_8765: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_8763: number;
                field_8764: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8765: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 780 obf: g._pho
                    field_8763: number;
                    // 780 obf: g._php
                    field_8764: number;
                    // 780 obf: g._cbl
                    vertexA: number;
                    // 780 obf: g._cbm
                    vertexB: number;
                    // 780 obf: g._cbn
                    vertexC: number;
                    // 780 obf: g._phq
                    field_8765: number;
                    // 780 obf: g._phs
                    field_8767: number;
                    // 780 obf: g._phu
                    field_8768: number;
                };
                var1[var2] = {
                    field_8763: var3.field_8763,
                    field_8764: var3.field_8764,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_8765: var3.field_8765
                };
            }
        }
        let var4: { field_8767: number; field_8768: number }[] | undefined;
        if (this.field_8766 !== undefined) {
            var4 = new Array<{ field_8767: number; field_8768: number }>(this.field_8766.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.field_8766[var5] as {
                    // 780 obf: g._pho
                    field_8763: number;
                    // 780 obf: g._php
                    field_8764: number;
                    // 780 obf: g._cbl
                    vertexA: number;
                    // 780 obf: g._cbm
                    vertexB: number;
                    // 780 obf: g._cbn
                    vertexC: number;
                    // 780 obf: g._phq
                    field_8765: number;
                    // 780 obf: g._phs
                    field_8767: number;
                    // 780 obf: g._phu
                    field_8768: number;
                };
                var4[var5] = {
                    field_8767: var6.field_8767,
                    field_8768: var6.field_8768
                };
            }
        }
        let var7: { field_8619: number; field_8769: number; field_8770: number | undefined; field_8621: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_8619: number; field_8769: number; field_8770: number | undefined; field_8621: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_8619: var9.field_8619,
                    field_8769: var9.field_8769,
                    field_8770: var9.field_8770,
                    field_8621: var9.field_8621
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.field_8732 !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.field_8732.length; var11++) {
                if (this.field_8732[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.field_8732[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                field_8726: this.field_8726,
                vertexCount: this.vertexCount,
                field_8727: this.field_8727,
                field_8728: new Int32Array(this.field_8728!.buffer.slice(0)),
                field_8729: new Int32Array(this.field_8729!.buffer.slice(0)),
                field_8730: new Int32Array(this.field_8730!.buffer.slice(0)),
                field_8731: this.field_8731 === undefined ? undefined : new Int32Array(this.field_8731.buffer.slice(0)),
                field_8732: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                field_8733: this.field_8733 === undefined ? undefined : new Uint16Array(this.field_8733.buffer.slice(0)),
                faceCount: this.faceCount,
                field_8734: this.field_8734 === undefined ? undefined : new Int16Array(this.field_8734.buffer.slice(0)),
                field_8735: this.field_8735 === undefined ? undefined : new Int16Array(this.field_8735.buffer.slice(0)),
                field_8736: this.field_8736 === undefined ? undefined : new Int16Array(this.field_8736.buffer.slice(0)),
                field_8737: this.field_8737 === undefined ? undefined : new Int8Array(this.field_8737.buffer.slice(0)),
                field_8738: this.field_8738 === undefined ? undefined : new Int8Array(this.field_8738.buffer.slice(0)),
                field_8739: this.field_8739,
                field_8740: this.field_8740 === undefined ? undefined : new Uint16Array(this.field_8740.buffer.slice(0)),
                field_8741: this.field_8741 === undefined ? undefined : new Uint16Array(this.field_8741.buffer.slice(0)),
                field_8742: this.field_8742 === undefined ? undefined : new Int8Array(this.field_8742.buffer.slice(0)),
                field_8743: this.field_8743,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                field_8744: this.field_8744 === undefined ? undefined : new Int32Array(this.field_8744.buffer.slice(0)),
                field_8745: this.field_8745 === undefined ? undefined : new Int16Array(this.field_8745.buffer.slice(0)),
                field_8746: this.field_8746 === undefined ? undefined : new Uint8Array(this.field_8746.buffer.slice(0)),
                field_8747: this.field_8747 === undefined ? undefined : new Uint8Array(this.field_8747.buffer.slice(0)),
                field_8748: this.field_8748 === undefined ? undefined : new Uint8Array(this.field_8748.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_8749: this.field_8749,
                field_8750: this.field_8750 === undefined ? undefined : new Int8Array(this.field_8750.buffer.slice(0)),
                field_8751: this.field_8751 === undefined ? undefined : new Int16Array(this.field_8751.buffer.slice(0)),
                field_8752: this.field_8752 === undefined ? undefined : new Int16Array(this.field_8752.buffer.slice(0)),
                field_8753: this.field_8753 === undefined ? undefined : new Int16Array(this.field_8753.buffer.slice(0)),
                field_8754: this.field_8754 === undefined ? undefined : new Int32Array(this.field_8754.buffer.slice(0)),
                field_8755: this.field_8755 === undefined ? undefined : new Int32Array(this.field_8755.buffer.slice(0)),
                field_8756: this.field_8756 === undefined ? undefined : new Int32Array(this.field_8756.buffer.slice(0)),
                field_8757: this.field_8757 === undefined ? undefined : new Int8Array(this.field_8757.buffer.slice(0)),
                field_8758: this.field_8758 === undefined ? undefined : new Int8Array(this.field_8758.buffer.slice(0)),
                field_8759: this.field_8759 === undefined ? undefined : new Int8Array(this.field_8759.buffer.slice(0)),
                field_8760: this.field_8760 === undefined ? undefined : new Int8Array(this.field_8760.buffer.slice(0)),
                field_8761: this.field_8761 === undefined ? undefined : new Int8Array(this.field_8761.buffer.slice(0)),
                field_8762: this.field_8762,
                field_8644: this.field_8644 === undefined ? undefined : new Float32Array(this.field_8644.buffer.slice(0)),
                v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
                particleEmitter: var1,
                field_8766: var4,
                billboard: var7
            }
        );
    }

    // 780 obf: g.fau._gmk
    method_6629(arg0: {
        // 780 obf: g._bhw
        method_6535: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_9396) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_6535(this.billboard[var6].field_8619);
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

    // 780 obf: g.fau.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8728![var1] += arg0[0];
            this.field_8729![var1] += arg0[1];
            this.field_8730![var1] += arg0[2];
        }
        method_7015.call(this);
    }

    // 780 obf: g.fau.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.field_8728![var3] * var2 - this.field_8729![var3] * var1) >> Trig.field_8371;
                this.field_8729![var3] = (this.field_8729![var3] * var2 + this.field_8728![var3] * var1) >> Trig.field_8371;
                this.field_8728![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.field_8729![var7] * var6 + this.field_8730![var7] * var5) >> Trig.field_8371;
                this.field_8730![var7] = (this.field_8730![var7] * var6 - this.field_8729![var7] * var5) >> Trig.field_8371;
                this.field_8729![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.field_8730![var11] * var9 + this.field_8728![var11] * var10) >> Trig.field_8371;
                this.field_8730![var11] = (this.field_8730![var11] * var10 - this.field_8728![var11] * var9) >> Trig.field_8371;
                this.field_8728![var11] = var12;
            }
        }
    }

    // 780 obf: g.fau._plb
    method_6713(arg0: number): undefined;
    method_6713(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8728![var1] <<= arg0;
            this.field_8729![var1] <<= arg0;
            this.field_8730![var1] <<= arg0;
        }
        if (this.field_8749 > 0) {
            if (this.field_8754 !== undefined) {
                for (let var2 = 0; var2 < this.field_8754.length; var2++) {
                    this.field_8754[var2] <<= arg0;
                    this.field_8755![var2] <<= arg0;
                    if (this.field_8750![var2] !== 1) {
                        this.field_8756![var2] <<= arg0;
                    }
                }
            }
        }
        method_7015.call(this);
    }

    // 780 obf: g.fau.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8728![var1] *= arg0;
            this.field_8729![var1] *= arg1;
            this.field_8730![var1] *= arg2;
        }
        if (this.field_8749 > 0) {
            if (this.field_8754 !== undefined) {
                for (let var2 = 0; var2 < this.field_8754.length; var2++) {
                    this.field_8754[var2] *= arg0;
                    this.field_8755![var2] *= arg1;
                    if (this.field_8750![var2] !== 1) {
                        this.field_8756![var2] *= arg2;
                    }
                }
            }
        }
        method_7015.call(this);
    }

    // 780 obf: g.fau._plc
    method_6714(): void;
    method_6714(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8730![var1] = -this.field_8730![var1];
        }
        const var2 = this.field_8735;
        this.field_8735 = this.field_8736;
        this.field_8736 = var2;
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
        method_7015.call(this);
    }

    // 780 obf: g.fau._ple
    method_6715(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_6715(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_8741![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.field_8741![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7015.call(this);
        }
    }

    // 780 obf: g.fau._plg
    method_6716(arg0: number, arg1: number): void;
    method_6716(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_8741![var2];
            if (var3 === arg0) {
                this.field_8741![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_7015.call(this);
        }
    }

    // 780 obf: g.fau._pli
    method_6717(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_6717(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_9396;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7015.call(this);
        }
    }

    // 780 obf: g.fau._plk
    method_6718(arg0: number): void;
    method_6718(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.field_8741![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.field_8741![var1] = (var2 & -128) | var3;
        }
        this.field_8743 = arg0;
        method_7015.call(this);
    }

    // 780 obf: g.fau._pln
    method_6719(): undefined {
        if (this.field_8731 === undefined || this.field_8732 !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.field_8727;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.field_8731[var4];
            if (var5 !== field_9393) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.field_8732 = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.field_8732[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.field_8731[var7];
            if (var8 !== field_9393) {
                this.field_8732[var8][var1[var8]++] = var7;
            }
        }
    }

    // 780 obf: g.fau._glq
    method_6553(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.fau.v
method_7015 = function initializeModel(this: Model): void {
    this.field_8771 = field_9392++;
};

// 780 obf: g.fau.K
method_7016 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_8612) {
        throw new Error('2762 ' + var11);
    }
    this.field_8773 = var4.g1();
    this.field_8726 = var4.g1();
    var4.setPos(arg0!.getSize() - field_9415);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.field_8749 = var4.g2();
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
    if (this.field_8749 > 0) {
        this.field_8750 = new Int8Array(this.field_8749);
        var4.setPos(field_9414);
        for (let var35 = 0; var35 < this.field_8749; var35++) {
            const var36 = (this.field_8750[var35] = var4.g1s());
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
    let var37 = field_9414 + this.field_8749;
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
    if (this.field_8726 === 14) {
        var54 = 7;
    } else if (this.field_8726 >= 15) {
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
        var64.pos = arg0!.getSize() - field_9415 - 1;
        var64.pos -= var64.g1() - 1;
        this.field_8762 = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.field_8762 * 2;
    }
    this.field_8728 = new Int32Array(this.vertexCount);
    this.field_8729 = new Int32Array(this.vertexCount);
    this.field_8730 = new Int32Array(this.vertexCount);
    this.field_8734 = new Int16Array(this.faceCount);
    this.field_8735 = new Int16Array(this.faceCount);
    this.field_8736 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.field_8731 = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.field_8737 = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.field_8738 = new Int8Array(this.faceCount);
    } else {
        this.field_8739 = var20;
    }
    if (var21) {
        this.field_8742 = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.field_8744 = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.field_8749 > 0 || this.field_8762 > 0) {
            this.field_8740 = new Uint16Array(this.faceCount);
        }
    }
    this.field_8741 = new Uint16Array(this.faceCount);
    if (this.field_8749 > 0) {
        this.field_8751 = new Int16Array(this.field_8749);
        this.field_8752 = new Int16Array(this.field_8749);
        this.field_8753 = new Int16Array(this.field_8749);
        if (var33 > 0) {
            this.field_8754 = new Int32Array(this.field_8749);
            this.field_8755 = new Int32Array(this.field_8749);
            this.field_8756 = new Int32Array(this.field_8749);
            this.field_8760 = new Int8Array(this.field_8749);
            this.field_8761 = new Int8Array(this.field_8749);
            this.field_8757 = new Int8Array(this.field_8749);
        }
        if (var34 > 0) {
            this.field_8758 = new Int8Array(this.field_8749);
            this.field_8759 = new Int8Array(this.field_8749);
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
        var67 = this.field_8728[var70] = var67 + var72;
        var68 = this.field_8729[var70] = var68 + var73;
        var69 = this.field_8730[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.field_8731![var70] = var8.gSmart1or2null();
            } else {
                this.field_8731![var70] = var8.g1();
                if (this.field_8731![var70] === 255) {
                    this.field_8731![var70] = field_9393;
                }
            }
        }
    }
    if (this.field_8762 > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.field_8733 = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.field_8733[var2] = var3;
            var3 += var4.g1();
        }
        this.field_8746 = new Uint8Array(this.faceCount);
        this.field_8747 = new Uint8Array(this.faceCount);
        this.field_8748 = new Uint8Array(this.faceCount);
        this.field_8644 = new Float32Array(this.field_8762);
        this.v = new Float32Array(this.field_8762);
        for (var2 = 0; var2 < this.field_8762; ++var2) {
            this.field_8644[var2] = var5.g2s() / 4096;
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
        this.field_8741[var75] = var4.g2();
        if (var13) {
            this.field_8737![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.field_8738![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.field_8742![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.field_8744![var75] = var8.gSmart1or2null();
            } else {
                this.field_8744![var75] = var8.g1();
                if (this.field_8744![var75] === 255) {
                    this.field_8744![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.field_8740 !== undefined) {
            if (this.faceMaterials![var75] !== field_9396) {
                if (this.field_8726 >= 16) {
                    this.field_8740[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.field_8740[var75] = var10.g1() - 1;
                }
            } else {
                this.field_8740[var75] = field_9397;
            }
        }
    }
    this.field_8727 = -1;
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
            this.field_8734[var83] = var79;
            this.field_8735[var83] = var80;
            this.field_8736[var83] = var81;
            if (var79 > this.field_8727) {
                this.field_8727 = var79;
            }
            if (var80 > this.field_8727) {
                this.field_8727 = var80;
            }
            if (var81 > this.field_8727) {
                this.field_8727 = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8734[var83] = var79;
            this.field_8735[var83] = var80;
            this.field_8736[var83] = var81;
            if (var81 > this.field_8727) {
                this.field_8727 = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8734[var83] = var79;
            this.field_8735[var83] = var80;
            this.field_8736[var83] = var81;
            if (var81 > this.field_8727) {
                this.field_8727 = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8734[var83] = var79;
            this.field_8735[var83] = var80;
            this.field_8736[var83] = var81;
            if (var81 > this.field_8727) {
                this.field_8727 = var81;
            }
        }

        if (this.field_8762 > 0) {
            if ((var84 & 8) !== 0) {
                this.field_8746![var83] = var6.g1();
                this.field_8747![var83] = var6.g1();
                this.field_8748![var83] = var6.g1();
            }
        }
    }
    this.field_8727++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.field_8749; var87++) {
        const var88 = this.field_8750![var87];
        if (var88 === 0) {
            this.field_8751![var87] = var4.g2s();
            this.field_8752![var87] = var4.g2s();
            this.field_8753![var87] = var4.g2s();
        } else {
            this.field_8751![var87] = var5.g2s();
            this.field_8752![var87] = var5.g2s();
            this.field_8753![var87] = var5.g2s();
            if (this.field_8726 < 15) {
                this.field_8754![var87] = var6.g2();
                if (this.field_8726 < 14) {
                    this.field_8755![var87] = var6.g2();
                } else {
                    this.field_8755![var87] = var6.g3();
                }
                this.field_8756![var87] = var6.g2();
            } else {
                this.field_8754![var87] = var6.g3();
                this.field_8755![var87] = var6.g3();
                this.field_8756![var87] = var6.g3();
            }
            this.field_8760![var87] = var7.g1();
            this.field_8761![var87] = var8.g1s();
            this.field_8757![var87] = var9.g1s();
            if (var88 === 2) {
                this.field_8758![var87] = var9.g1s();
                this.field_8759![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_8763: number;
                field_8765: number;
                field_8764: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.field_8738![var92];
                }
                this.particleEmitter[var90] = {
                    field_8763: var91,
                    field_8764: var92,
                    vertexA: this.field_8734[var92],
                    vertexB: this.field_8735[var92],
                    vertexC: this.field_8736[var92],
                    field_8765: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.field_8766 = new Array<{ field_8767: number; field_8768: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.field_8766[var95] = {
                    field_8767: var96,
                    field_8768: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_8619: number; field_8769: number; field_8621: number; field_8770: number | undefined }>(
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
                    field_8619: var100,
                    field_8769: var101,
                    field_8770: var1,
                    field_8621: var102
                };
            }
        }
    }
};

// 780 obf: g.fau.k
method_7017 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6679: () => number;
              field_8762: number;
              method_6622: () => number;
              method_6680: () => number;
              method_6530: () => number;
              method_6681: () => unknown;
              method_6544: () => unknown;
              method_6682: () => number;
              method_6683: () => unknown;
              method_6684: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6685: () => number | boolean;
              vertexCount: number;
              method_6615: (arg0: number) => number;
              method_6616: (arg0: number) => number;
              method_6619: (arg0: number) => number;
              method_6621: (arg0: number) => number;
              faceCount: number;
              field_8734: number[];
              field_8735: number[];
              field_8736: number[];
              field_8728: number[];
              field_8729: number[];
              field_8730: number[];
              field_8733: number[];
              field_8644: number[];
              v: number[];
              field_8731: number[];
              method_6686: (arg0: number) => number;
              method_6545: (arg0: number) => number;
              method_6687: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6538: (arg0: number) => unknown;
              field_8746: number[];
              field_8747: number[];
              field_8748: number[];
              method_6688: (arg0: number) => number;
              method_6623: (arg0: number) => number;
              method_6689: (arg0: number, arg1: number) => number;
              method_6690: (arg0: number) => number;
              method_6691: (arg0: number) => number;
              method_6692: (arg0: number) => number;
              field_8740: number[];
              method_6693: (arg0: number) => number;
              method_6694: (arg0: number) => unknown;
              method_6695: (arg0: number) => unknown;
              method_6696: (arg0: number) => unknown;
              method_6697: (arg0: number) => number;
              method_6698: (arg0: number) => number;
              method_6699: (arg0: number) => number;
              method_6700: (arg0: number) => number;
              method_6701: (arg0: number) => number;
              method_6702: (arg0: number) => number;
              method_6703: (arg0: number) => number;
              method_6704: (arg0: number) => number;
              method_6554: (arg0: unknown) => number;
              method_6555: (arg0: unknown) => number;
              method_6556: (arg0: unknown) => number;
              method_6537: (arg0: unknown) => number;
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
    this.field_8739 = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._pit
            method_6679: () => number;
            // 780 obf: g._phm
            field_8762: number;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjv
            method_6680: () => number;

            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pig
            method_6681: () => unknown;

            // 780 obf: g._gmu
            method_6544: () => unknown;

            // 780 obf: g._pik
            method_6682: () => number;

            // 780 obf: g._piq
            method_6683: () => unknown;

            // 780 obf: g._pim
            method_6684: () => unknown;

            // 780 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 780 obf: g._pis
            method_6685: () => number | boolean;
            // 780 obf: g._pff
            vertexCount: number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number;
            // 780 obf: g._cab
            faceCount: number;
            // 780 obf: g._pfq
            field_8734: number[];
            // 780 obf: g._pfr
            field_8735: number[];
            // 780 obf: g._pfs
            field_8736: number[];
            // 780 obf: g._pfj
            field_8728: number[];
            // 780 obf: g._pfl
            field_8729: number[];
            // 780 obf: g._pfm
            field_8730: number[];
            // 780 obf: g._pfp
            field_8733: number[];
            // 780 obf: g._gmc
            field_8644: number[];
            // 780 obf: g._gmd
            v: number[];
            // 780 obf: g._pfn
            field_8731: number[];

            // 780 obf: g._pih
            method_6686: (arg0: number) => number;

            // 780 obf: g._pii
            method_6545: (arg0: number) => number;

            // 780 obf: g._pir
            method_6687: (arg0: number) => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => unknown;
            // 780 obf: g._pgj
            field_8746: number[];
            // 780 obf: g._pgl
            field_8747: number[];
            // 780 obf: g._pgn
            field_8748: number[];

            // 780 obf: g._pio
            method_6688: (arg0: number) => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjs
            method_6689: (arg0: number, arg1: number) => number;

            // 780 obf: g._pjq
            method_6690: (arg0: number) => number;

            // 780 obf: g._pjx
            method_6691: (arg0: number) => number;

            // 780 obf: g._pjz
            method_6692: (arg0: number) => number;
            // 780 obf: g._pga
            field_8740: number[];

            // 780 obf: g._piv
            method_6693: (arg0: number) => number;

            // 780 obf: g._pix
            method_6694: (arg0: number) => unknown;

            // 780 obf: g._piy
            method_6695: (arg0: number) => unknown;

            // 780 obf: g._piz
            method_6696: (arg0: number) => unknown;

            // 780 obf: g._pja
            method_6697: (arg0: number) => number;

            // 780 obf: g._pjc
            method_6698: (arg0: number) => number;

            // 780 obf: g._pje
            method_6699: (arg0: number) => number;

            // 780 obf: g._pjk
            method_6700: (arg0: number) => number;

            // 780 obf: g._pjm
            method_6701: (arg0: number) => number;

            // 780 obf: g._pjg
            method_6702: (arg0: number) => number;

            // 780 obf: g._pji
            method_6703: (arg0: number) => number;

            // 780 obf: g._pjj
            method_6704: (arg0: number) => number;

            // 780 obf: g._gll
            method_6554: (arg0: unknown) => number;

            // 780 obf: g._gln
            method_6555: (arg0: unknown) => number;

            // 780 obf: g._glp
            method_6556: (arg0: unknown) => number;

            // 780 obf: g._bhz
            method_6537: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.field_8749 += var12.method_6679();
            this.field_8762 += var12.field_8762;
            var8 += var12.method_6622();
            var9 += var12.method_6680();
            var10 += var12.method_6530();
            var2 = +var2 | +(var12.method_6681() as number);
            if (var12.method_6544()) {
                var3 = true;
            } else {
                if (this.field_8739 === undefined) {
                    this.field_8739 = var12.method_6682();
                }
                if (this.field_8739 !== var12.method_6682()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_6683() as number);
            var5 = +var5 | +(var12.method_6684() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_6685();
        }
    }
    this.field_8728 = new Int32Array(this.vertexCount);
    this.field_8729 = new Int32Array(this.vertexCount);
    this.field_8730 = new Int32Array(this.vertexCount);
    this.field_8731 = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.field_8734 = new Int16Array(this.faceCount);
    this.field_8735 = new Int16Array(this.faceCount);
    this.field_8736 = new Int16Array(this.faceCount);
    if (var2) {
        this.field_8737 = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.field_8738 = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.field_8742 = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.field_8740 = new Uint16Array(this.faceCount);
    }
    this.field_8741 = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
        this.field_8744 = new Int32Array(this.faceCount);
    }
    this.field_8745 = new Int16Array(this.faceCount);
    if (this.field_8749 > 0) {
        this.field_8750 = new Int8Array(this.field_8749);
        this.field_8751 = new Int16Array(this.field_8749);
        this.field_8752 = new Int16Array(this.field_8749);
        this.field_8753 = new Int16Array(this.field_8749);
        this.field_8754 = new Int32Array(this.field_8749);
        this.field_8755 = new Int32Array(this.field_8749);
        this.field_8756 = new Int32Array(this.field_8749);
        this.field_8760 = new Int8Array(this.field_8749);
        this.field_8761 = new Int8Array(this.field_8749);
        this.field_8757 = new Int8Array(this.field_8749);
        this.field_8758 = new Int8Array(this.field_8749);
        this.field_8759 = new Int8Array(this.field_8749);
    }
    if (var10 > 0) {
        this.billboard = new Array<{ field_8619: number; field_8769: number; field_8621: number; field_8770: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_8763: number;
            field_8765: number;
            field_8764: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.field_8766 = new Array<{ field_8767: number; field_8768: number }>(var9);
    }
    if (this.field_8762 > 0) {
        this.field_8644 = new Float32Array(this.field_8762);
        this.v = new Float32Array(this.field_8762);
        this.field_8733 = new Uint16Array(this.vertexCount);
        this.field_8746 = new Uint8Array(this.faceCount);
        this.field_8747 = new Uint8Array(this.faceCount);
        this.field_8748 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.field_8762);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.field_8749 = 0;
    this.field_8762 = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._pit
            method_6679: () => number;
            // 780 obf: g._phm
            field_8762: number;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjv
            method_6680: () => number;

            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pig
            method_6681: () => unknown;

            // 780 obf: g._gmu
            method_6544: () => unknown;

            // 780 obf: g._pik
            method_6682: () => number;

            // 780 obf: g._piq
            method_6683: () => unknown;

            // 780 obf: g._pim
            method_6684: () => unknown;

            // 780 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 780 obf: g._pis
            method_6685: () => number | boolean;
            // 780 obf: g._pff
            vertexCount: number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number;
            // 780 obf: g._cab
            faceCount: number;
            // 780 obf: g._pfq
            field_8734: number[];
            // 780 obf: g._pfr
            field_8735: number[];
            // 780 obf: g._pfs
            field_8736: number[];
            // 780 obf: g._pfj
            field_8728: number[];
            // 780 obf: g._pfl
            field_8729: number[];
            // 780 obf: g._pfm
            field_8730: number[];
            // 780 obf: g._pfp
            field_8733: number[];
            // 780 obf: g._gmc
            field_8644: number[];
            // 780 obf: g._gmd
            v: number[];
            // 780 obf: g._pfn
            field_8731: number[];

            // 780 obf: g._pih
            method_6686: (arg0: number) => number;

            // 780 obf: g._pii
            method_6545: (arg0: number) => number;

            // 780 obf: g._pir
            method_6687: (arg0: number) => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => unknown;
            // 780 obf: g._pgj
            field_8746: number[];
            // 780 obf: g._pgl
            field_8747: number[];
            // 780 obf: g._pgn
            field_8748: number[];

            // 780 obf: g._pio
            method_6688: (arg0: number) => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjs
            method_6689: (arg0: number, arg1: number) => number;

            // 780 obf: g._pjq
            method_6690: (arg0: number) => number;

            // 780 obf: g._pjx
            method_6691: (arg0: number) => number;

            // 780 obf: g._pjz
            method_6692: (arg0: number) => number;
            // 780 obf: g._pga
            field_8740: number[];

            // 780 obf: g._piv
            method_6693: (arg0: number) => number;

            // 780 obf: g._pix
            method_6694: (arg0: number) => unknown;

            // 780 obf: g._piy
            method_6695: (arg0: number) => unknown;

            // 780 obf: g._piz
            method_6696: (arg0: number) => unknown;

            // 780 obf: g._pja
            method_6697: (arg0: number) => number;

            // 780 obf: g._pjc
            method_6698: (arg0: number) => number;

            // 780 obf: g._pje
            method_6699: (arg0: number) => number;

            // 780 obf: g._pjk
            method_6700: (arg0: number) => number;

            // 780 obf: g._pjm
            method_6701: (arg0: number) => number;

            // 780 obf: g._pjg
            method_6702: (arg0: number) => number;

            // 780 obf: g._pji
            method_6703: (arg0: number) => number;

            // 780 obf: g._pjj
            method_6704: (arg0: number) => number;

            // 780 obf: g._gll
            method_6554: (arg0: unknown) => number;

            // 780 obf: g._gln
            method_6555: (arg0: unknown) => number;

            // 780 obf: g._glp
            method_6556: (arg0: unknown) => number;

            // 780 obf: g._bhz
            method_6537: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_6530();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_8619: var20.method_6615(var23),
                    field_8769: var20.method_6616(var23) + this.faceCount,
                    field_8770: var20.method_6619(var23),
                    field_8621: var20.method_6621(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.field_8734[var24];
                var17[1] = var20.field_8735[var24];
                var17[2] = var20.field_8736[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.field_8728[var26];
                    const var28 = var20.field_8729[var26];
                    const var29 = var20.field_8730[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.field_8728[var1] && var28 == this.field_8729[var1] && var29 == this.field_8730[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.field_8762 > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.field_8733[var26 + 1] : var20.field_8762) - var20.field_8733[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.field_8644![this.field_8762] = var20.field_8644[var20.field_8733[var26] + var31];
                            this.v![this.field_8762] = var20.v[var20.field_8733[var26] + var31];
                            var14[this.field_8762] = (var1 << 16) | (var13[var1] + var31);
                            this.field_8762++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.field_8728[this.vertexCount] = var27;
                        this.field_8729[this.vertexCount] = var28;
                        this.field_8730[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.field_8731[this.vertexCount] = var20.field_8731 != null ? var20.field_8731[var26] : field_9393;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_6681()) {
                        this.field_8737![this.faceCount] = var20.method_6686(var33);
                    }
                }
                if (var3) {
                    if (var20.method_6544()) {
                        this.field_8738![this.faceCount] = var20.method_6545(var33);
                    } else {
                        this.field_8738![this.faceCount] = var20.method_6682();
                    }
                }
                if (var4) {
                    if (var20.method_6683()) {
                        this.field_8742![this.faceCount] = var20.method_6687(var33);
                    } else {
                        this.field_8742![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_9396;
                    }
                }
                if (var7) {
                    if (var20.method_6685() && var20.method_6538(var33) !== undefined) {
                        this.field_8744![this.faceCount] = var20.method_6538(var33) as number;
                    } else {
                        this.field_8744![this.faceCount] = field_9394;
                    }
                }
                if (var20.field_8762 > 0) {
                    this.field_8746![this.faceCount] = var20.field_8746[var33] + var16[var20.field_8734[var33]];
                    this.field_8747![this.faceCount] = var20.field_8747[var33] + var16[var20.field_8735[var33]];
                    this.field_8748![this.faceCount] = var20.field_8748[var33] + var16[var20.field_8736[var33]];
                }
                this.field_8734[this.faceCount] = var15[var20.field_8734[var33]];
                this.field_8735[this.faceCount] = var15[var20.field_8735[var33]];
                this.field_8736[this.faceCount] = var15[var20.field_8736[var33]];
                this.field_8745[this.faceCount] = var19;
                this.field_8741[this.faceCount] = var20.method_6688(var33);
                this.faceCount++;
            }
            const var34 = var20.method_6622();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_8763: number; field_8765: number; field_8764: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_8763: number; vertexA: number; vertexB: number; vertexC: number; field_8765: number }) = {
                    field_8763: var20.method_6623(var35),
                    vertexA: var15[var20.method_6689(var35, 0)],
                    vertexB: var15[var20.method_6689(var35, 1)],
                    vertexC: var15[var20.method_6689(var35, 2)],
                    field_8765: var20.method_6690(var35)
                };
                var8++;
            }
            const var36 = var20.method_6680();
            for (let var37 = 0; var37 < var36; var37++) {
                this.field_8766![var9] = {
                    field_8767: var20.method_6691(var37),
                    field_8768: var15[var20.method_6692(var37)]
                };
                var9++;
            }
        }
    }
    if (this.field_8762 > 0) {
        (
            SortUtils.method_6677 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_6677
        )(var14, this.field_8644, this.v, 0, this.field_8762 - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.field_8733![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.field_8727 = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 780 obf: g._glj
            getVertexCount: () => number;

            // 780 obf: g._glw
            getFaceCount: () => number;

            // 780 obf: g._pit
            method_6679: () => number;
            // 780 obf: g._phm
            field_8762: number;

            // 780 obf: g._dmh
            method_6622: () => number;

            // 780 obf: g._pjv
            method_6680: () => number;

            // 780 obf: g._gmv
            method_6530: () => number;

            // 780 obf: g._pig
            method_6681: () => unknown;

            // 780 obf: g._gmu
            method_6544: () => unknown;

            // 780 obf: g._pik
            method_6682: () => number;

            // 780 obf: g._piq
            method_6683: () => unknown;

            // 780 obf: g._pim
            method_6684: () => unknown;

            // 780 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 780 obf: g._pis
            method_6685: () => number | boolean;
            // 780 obf: g._pff
            vertexCount: number;

            // 780 obf: g._pkb
            method_6615: (arg0: number) => number;

            // 780 obf: g._pkd
            method_6616: (arg0: number) => number;

            // 780 obf: g._pkl
            method_6619: (arg0: number) => number;

            // 780 obf: g._pkg
            method_6621: (arg0: number) => number;
            // 780 obf: g._cab
            faceCount: number;
            // 780 obf: g._pfq
            field_8734: number[];
            // 780 obf: g._pfr
            field_8735: number[];
            // 780 obf: g._pfs
            field_8736: number[];
            // 780 obf: g._pfj
            field_8728: number[];
            // 780 obf: g._pfl
            field_8729: number[];
            // 780 obf: g._pfm
            field_8730: number[];
            // 780 obf: g._pfp
            field_8733: number[];
            // 780 obf: g._gmc
            field_8644: number[];
            // 780 obf: g._gmd
            v: number[];
            // 780 obf: g._pfn
            field_8731: number[];

            // 780 obf: g._pih
            method_6686: (arg0: number) => number;

            // 780 obf: g._pii
            method_6545: (arg0: number) => number;

            // 780 obf: g._pir
            method_6687: (arg0: number) => number;

            // 780 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 780 obf: g._bib
            method_6538: (arg0: number) => unknown;
            // 780 obf: g._pgj
            field_8746: number[];
            // 780 obf: g._pgl
            field_8747: number[];
            // 780 obf: g._pgn
            field_8748: number[];

            // 780 obf: g._pio
            method_6688: (arg0: number) => number;

            // 780 obf: g._pjo
            method_6623: (arg0: number) => number;

            // 780 obf: g._pjs
            method_6689: (arg0: number, arg1: number) => number;

            // 780 obf: g._pjq
            method_6690: (arg0: number) => number;

            // 780 obf: g._pjx
            method_6691: (arg0: number) => number;

            // 780 obf: g._pjz
            method_6692: (arg0: number) => number;
            // 780 obf: g._pga
            field_8740: number[];

            // 780 obf: g._piv
            method_6693: (arg0: number) => number;

            // 780 obf: g._pix
            method_6694: (arg0: number) => unknown;

            // 780 obf: g._piy
            method_6695: (arg0: number) => unknown;

            // 780 obf: g._piz
            method_6696: (arg0: number) => unknown;

            // 780 obf: g._pja
            method_6697: (arg0: number) => number;

            // 780 obf: g._pjc
            method_6698: (arg0: number) => number;

            // 780 obf: g._pje
            method_6699: (arg0: number) => number;

            // 780 obf: g._pjk
            method_6700: (arg0: number) => number;

            // 780 obf: g._pjm
            method_6701: (arg0: number) => number;

            // 780 obf: g._pjg
            method_6702: (arg0: number) => number;

            // 780 obf: g._pji
            method_6703: (arg0: number) => number;

            // 780 obf: g._pjj
            method_6704: (arg0: number) => number;

            // 780 obf: g._gll
            method_6554: (arg0: unknown) => number;

            // 780 obf: g._gln
            method_6555: (arg0: unknown) => number;

            // 780 obf: g._glp
            method_6556: (arg0: unknown) => number;

            // 780 obf: g._bhz
            method_6537: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_6684() ? var43.field_8740[var45] : field_9397;
                    this.field_8740![var40++] = var46 !== field_9398 && var46 !== field_9397 ? var46 + this.field_8749 : var46;
                }
            }
            const var47 = var43.method_6679();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.field_8750![this.field_8749] = var43.method_6693(var48));
                if (var49 === 0) {
                    this.field_8751![this.field_8749] = method_7020.call(this, var43, var43.method_6694(var48), var42);
                    this.field_8752![this.field_8749] = method_7020.call(this, var43, var43.method_6695(var48), var42);
                    this.field_8753![this.field_8749] = method_7020.call(this, var43, var43.method_6696(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.field_8751![this.field_8749] = var43.method_6694(var48) as number;
                    this.field_8752![this.field_8749] = var43.method_6695(var48) as number;
                    this.field_8753![this.field_8749] = var43.method_6696(var48) as number;
                    this.field_8754![this.field_8749] = var43.method_6697(var48);
                    this.field_8755![this.field_8749] = var43.method_6698(var48);
                    this.field_8756![this.field_8749] = var43.method_6699(var48);
                    this.field_8760![this.field_8749] = var43.method_6700(var48);
                    this.field_8761![this.field_8749] = var43.method_6701(var48);
                    this.field_8757![this.field_8749] = var43.method_6702(var48);
                }
                if (var49 === 2) {
                    this.field_8758![this.field_8749] = var43.method_6703(var48);
                    this.field_8759![this.field_8749] = var43.method_6704(var48);
                }
                this.field_8749++;
            }
        }
    }
};

// 780 obf: g.fau.n
const method_7020 = function initializeModel(
    this: Model,
    arg0: {
        method_6554: (arg0: unknown) => number;
        method_6555: (arg0: unknown) => number;
        method_6556: (arg0: unknown) => number;
        method_6537: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_6554(arg1);
    const var2 = arg0.method_6555(arg1);
    const var3 = arg0.method_6556(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.field_8728![var4] && var2 === this.field_8729![var4] && var3 === this.field_8730![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.field_8728![this.vertexCount] = var1;
    this.field_8729![this.vertexCount] = var2;
    this.field_8730![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_6537(arg1);
    if (var5 === undefined) {
        var5 = field_9393;
    }
    this.field_8731![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 780 obf: g.fau.j
method_7018 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.field_8740 !== undefined) {
        const var2 = new Array<number>(this.field_8749);
        const var3 = new Array<number>(this.field_8749);
        const var4 = new Array<number>(this.field_8749);
        const var5 = new Array<number>(this.field_8749);
        const var6 = new Array<number>(this.field_8749);
        const var7 = new Array<number>(this.field_8749);
        for (let var8 = 0; var8 < this.field_8749; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.field_8740[var9] !== field_9398 && this.field_8740[var9] !== field_9397) {
                const var10 = this.field_8740[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.field_8734![var9];
                    } else if (var11 === 1) {
                        var1 = this.field_8735![var9];
                    } else {
                        var1 = this.field_8736![var9];
                    }

                    const var12 = this.field_8728![var1];
                    const var13 = -this.field_8729![var1];
                    const var14 = this.field_8730![var1];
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
        this.field_8774 = new Array<Float32Array>(this.field_8749);
        this.field_8775 = new Array<Float32Array>(this.field_8749);
        for (let var15 = 0; var15 < this.field_8749; var15++) {
            const var16 = this.field_8750![var15];
            if (var16 > 0) {
                this.field_8774[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.field_8754![var15];
                    if (var17 === 0) {
                        field_9407[0] = 1;
                        field_9407[2] = 1;
                    } else if (var17 > 0) {
                        field_9407[0] = 1;
                        field_9407[2] = var17 / 1024;
                    } else {
                        field_9407[2] = 1;
                        field_9407[0] = -var17 / 1024;
                    }

                    field_9407[1] = 64 / this.field_8755![var15];
                } else if (var16 === 2) {
                    field_9407[0] = 64 / this.field_8754![var15];
                    field_9407[1] = 64 / this.field_8755![var15];
                    field_9407[2] = 64 / this.field_8756![var15];
                } else {
                    field_9407[0] = this.field_8754![var15] / 1024;
                    field_9407[1] = this.field_8755![var15] / 1024;
                    field_9407[2] = this.field_8756![var15] / 1024;
                }

                const var18 = (this.field_8760![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_9411[0] = var19;
                field_9411[1] = 0;
                field_9411[2] = var20;
                field_9411[3] = 0;
                field_9411[4] = 1;
                field_9411[5] = 0;
                field_9411[6] = -var20;
                field_9411[7] = 0;
                field_9411[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.field_8752![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.field_8751![var15] * this.field_8751![var15] + this.field_8753![var15] * this.field_8753![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_9411, field_9412);
                } else {
                    if (var24 != 0) {
                        var21 = -this.field_8753![var15] / var24;
                        var22 = this.field_8751![var15] / var24;
                    }
                    field_9410[0] = var19 + var21 * var21 * var23;
                    field_9410[1] = var22 * var20;
                    field_9410[2] = var22 * var21 * var23;
                    field_9410[3] = -var22 * var20;
                    field_9410[4] = var19;
                    field_9410[5] = var21 * var20;
                    field_9410[6] = var21 * var22 * var23;
                    field_9410[7] = -var21 * var20;
                    field_9410[8] = var19 + var22 * var22 * var23;
                    field_9412[0] = field_9411[0] * field_9410[0] + field_9411[1] * field_9410[3] + field_9411[2] * field_9410[6];
                    field_9412[1] = field_9411[0] * field_9410[1] + field_9411[1] * field_9410[4] + field_9411[2] * field_9410[7];
                    field_9412[2] = field_9411[0] * field_9410[2] + field_9411[1] * field_9410[5] + field_9411[2] * field_9410[8];
                    field_9412[3] = field_9411[3] * field_9410[0] + field_9411[4] * field_9410[3] + field_9411[5] * field_9410[6];
                    field_9412[4] = field_9411[3] * field_9410[1] + field_9411[4] * field_9410[4] + field_9411[5] * field_9410[7];
                    field_9412[5] = field_9411[3] * field_9410[2] + field_9411[4] * field_9410[5] + field_9411[5] * field_9410[8];
                    field_9412[6] = field_9411[6] * field_9410[0] + field_9411[7] * field_9410[3] + field_9411[8] * field_9410[6];
                    field_9412[7] = field_9411[6] * field_9410[1] + field_9411[7] * field_9410[4] + field_9411[8] * field_9410[7];
                    field_9412[8] = field_9411[6] * field_9410[2] + field_9411[7] * field_9410[5] + field_9411[8] * field_9410[8];
                }
                field_9412[0] *= field_9407[0];
                field_9412[1] *= field_9407[0];
                field_9412[2] *= field_9407[0];
                field_9412[3] *= field_9407[1];
                field_9412[4] *= field_9407[1];
                field_9412[5] *= field_9407[1];
                field_9412[6] *= field_9407[2];
                field_9412[7] *= field_9407[2];
                field_9412[8] *= field_9407[2];
                mat3_.transpose(field_9412);
                this.field_8775[var15] = mat3_.toMat4(field_9412);
            }
        }
    }
};

// 780 obf: g.fau.E
method_7019 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_9396) {
            let var11 = field_9397;
            if (this.field_8740 !== undefined) {
                var11 = this.field_8740[var4];
            }
            if (var11 === field_9397) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_9398) {
                const var12 = this.field_8733![this.field_8734![var4]] + this.field_8746![var4];
                const var13 = this.field_8733![this.field_8735![var4]] + this.field_8747![var4];
                const var14 = this.field_8733![this.field_8736![var4]] + this.field_8748![var4];
                var5 = this.field_8644![var12];
                var6 = this.v![var12];
                var7 = this.field_8644![var13];
                var8 = this.v![var13];
                var9 = this.field_8644![var14];
                var10 = this.v![var14];
            } else {
                const var15 = this.field_8750![var11];
                if (var15 === 0) {
                    var1 = this.field_8734![var4];
                    var2 = this.field_8735![var4];
                    var3 = this.field_8736![var4];
                    const var16 = this.field_8751![var11];
                    const var17 = this.field_8752![var11];
                    const var18 = this.field_8753![var11];
                    const var19 = this.field_8728![var16];
                    const var20 = this.field_8729![var16];
                    const var21 = this.field_8730![var16];
                    const var22 = this.field_8728![var17] - var19;
                    const var23 = this.field_8729![var17] - var20;
                    const var24 = this.field_8730![var17] - var21;
                    const var25 = this.field_8728![var18] - var19;
                    const var26 = this.field_8729![var18] - var20;
                    const var27 = this.field_8730![var18] - var21;
                    const var28 = this.field_8728![var1] - var19;
                    const var29 = this.field_8729![var1] - var20;
                    const var30 = this.field_8730![var1] - var21;
                    const var31 = this.field_8728![var2] - var19;
                    const var32 = this.field_8729![var2] - var20;
                    const var33 = this.field_8730![var2] - var21;
                    const var34 = this.field_8728![var3] - var19;
                    const var35 = this.field_8729![var3] - var20;
                    const var36 = this.field_8730![var3] - var21;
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
                    var1 = this.field_8734![var4];
                    var2 = this.field_8735![var4];
                    var3 = this.field_8736![var4];
                    field_9400[0] = this.field_8728![var1];
                    field_9400[1] = -this.field_8729![var1];
                    field_9400[2] = this.field_8730![var1];
                    field_9401[0] = this.field_8728![var2];
                    field_9401[1] = -this.field_8729![var2];
                    field_9401[2] = this.field_8730![var2];
                    field_9402[0] = this.field_8728![var3];
                    field_9402[1] = -this.field_8729![var3];
                    field_9402[2] = this.field_8730![var3];
                    const var44 = this.field_8774![var11];
                    const var45 = this.field_8775![var11];
                    const var46 = this.field_8761![var11];
                    const var47 = this.field_8757![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.field_8756![var11] / 1024;
                        let var49: {
                            // 780 obf: g._gmc
                            field_8644: number;
                            // 780 obf: g._gmd
                            v: number;
                        } = method_7022(field_9400, var44, var45, var48, var46, var47);
                        var5 = var49.field_8644;
                        var6 = var49.v;
                        var49 = method_7022(field_9401, var44, var45, var48, var46, var47);
                        var7 = var49.field_8644;
                        var8 = var49.v;
                        var49 = method_7022(field_9402, var44, var45, var48, var46, var47);
                        var9 = var49.field_8644;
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
                        const var51 = this.field_8758![var11] / 256;
                        const var52 = this.field_8759![var11] / 256;
                        vec3.subtract(field_9401, field_9400, field_9403);
                        vec3.subtract(field_9402, field_9400, field_9404);
                        vec3.cross(field_9404, field_9403, field_9405);
                        mat4_.multiplyVec3(var45, field_9405, field_9406);
                        field_9407[0] = 1 / (64 / this.field_8754![var11]);
                        field_9407[1] = 1 / (64 / this.field_8755![var11]);
                        field_9407[2] = 1 / (64 / this.field_8756![var11]);
                        vec3.multiply(field_9406, field_9407);
                        const var53 = method_7023(field_9406);
                        let var54: {
                            // 780 obf: g._gmc
                            field_8644: number;
                            // 780 obf: g._gmd
                            v: number;
                        } = method_7024(field_9400, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_8644;
                        var6 = var54.v;
                        var54 = method_7024(field_9401, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_8644;
                        var8 = var54.v;
                        var54 = method_7024(field_9402, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_8644;
                        var10 = var54.v;
                    } else if (var15 === 3) {
                        let var55: {
                            // 780 obf: g._gmc
                            field_8644: number;
                            // 780 obf: g._gmd
                            v: number;
                        } = method_7021(field_9400, var44, var45, var46, var47);
                        var5 = var55.field_8644;
                        var6 = var55.v;
                        var55 = method_7021(field_9401, var44, var45, var46, var47);
                        var7 = var55.field_8644;
                        var8 = var55.v;
                        var55 = method_7021(field_9402, var44, var45, var46, var47);
                        var9 = var55.field_8644;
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

// 780 obf: g.fau.o
const method_7021 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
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
        field_8644: var1,
        v: var2
    };
};

// 780 obf: g.fau.s
const method_7022 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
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
        field_8644: var1,
        v: var2
    };
};

// 780 obf: g.fau.B
const method_7023 = (arg0: Float32Array) => {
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

// 780 obf: g.fau.l
const method_7024 = (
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
        field_8644: var1,
        v: var2
    };
};

// 780 obf: g.fau
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: Model[],
        arg2?: {
            // 780 obf: g._pfe
            field_8726: number;
            // 780 obf: g._pff
            vertexCount: number;
            // 780 obf: g._pfh
            field_8727: number;
            // 780 obf: g._pfj
            field_8728: Int32Array;
            // 780 obf: g._pfl
            field_8729: Int32Array;
            // 780 obf: g._pfm
            field_8730: Int32Array;
            // 780 obf: g._pfn
            field_8731: Int32Array | undefined;
            // 780 obf: g._pfo
            field_8732: Int32Array[];
            // 780 obf: g._nkl
            vertexSource: Int16Array | undefined;
            // 780 obf: g._pfp
            field_8733: Uint16Array | undefined;
            // 780 obf: g._cab
            faceCount: number;
            // 780 obf: g._pfq
            field_8734: Int16Array | undefined;
            // 780 obf: g._pfr
            field_8735: Int16Array | undefined;
            // 780 obf: g._pfs
            field_8736: Int16Array | undefined;
            // 780 obf: g._pfu
            field_8737: Int8Array | undefined;
            // 780 obf: g._pfw
            field_8738: Int8Array | undefined;
            // 780 obf: g._pfy
            field_8739: number | undefined;
            // 780 obf: g._pga
            field_8740: Uint16Array | undefined;
            // 780 obf: g._pgc
            field_8741: Uint16Array | undefined;
            // 780 obf: g._pge
            field_8742: Int8Array | undefined;
            // 780 obf: g._cwn
            field_8743: number;
            // 780 obf: g._pgg
            faceMaterials: Uint16Array | undefined;
            // 780 obf: g._pgh
            field_8744: Int32Array | undefined;
            // 780 obf: g._pgi
            field_8745: Int16Array | undefined;
            // 780 obf: g._pgj
            field_8746: Uint8Array | undefined;
            // 780 obf: g._pgl
            field_8747: Uint8Array | undefined;
            // 780 obf: g._pgn
            field_8748: Uint8Array | undefined;
            // 780 obf: g._pgp
            faceUVs: Float32Array | undefined;
            // 780 obf: g._pgr
            field_8749: number;
            // 780 obf: g._pgs
            field_8750: Int8Array | undefined;
            // 780 obf: g._pgt
            field_8751: Int16Array | undefined;
            // 780 obf: g._pgv
            field_8752: Int16Array | undefined;
            // 780 obf: g._pgw
            field_8753: Int16Array | undefined;
            // 780 obf: g._pgy
            field_8754: Int32Array | undefined;
            // 780 obf: g._pgz
            field_8755: Int32Array | undefined;
            // 780 obf: g._pha
            field_8756: Int32Array | undefined;
            // 780 obf: g._phc
            field_8757: Int8Array | undefined;
            // 780 obf: g._phe
            field_8758: Int8Array | undefined;
            // 780 obf: g._phg
            field_8759: Int8Array | undefined;
            // 780 obf: g._phi
            field_8760: Int8Array | undefined;
            // 780 obf: g._phj
            field_8761: Int8Array | undefined;
            // 780 obf: g._phm
            field_8762: number;
            // 780 obf: g._gmc
            field_8644: Float32Array | undefined;
            // 780 obf: g._gmd
            v: Float32Array | undefined;
            // 780 obf: g._llk
            particleEmitter: {
                field_8763: number;
                field_8764: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8765: number;
            }[];
            // 780 obf: g._phn
            field_8766: { field_8767: number; field_8768: number }[];
            // 780 obf: g._llh
            billboard: { field_8619: number; field_8769: number; field_8770: number | undefined; field_8621: number }[];
        },
        arg3?: {
            // 780 obf: g._lpi
            g1: () => number;

            // 780 obf: g._lpl
            g2: () => number;

            // 780 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 780 obf: g._lpp
            g4: () => number;

            // 780 obf: g._lpm
            g2s: () => number;
        }
    ): Model;
    readonly prototype: Model;
};
