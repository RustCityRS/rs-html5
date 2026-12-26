import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 783 obf: g.fau
export type Model = ModelImpl;
// 783 obf: g.fau.v
let method_7042: (this: Model) => void;
// 783 obf: g.fau.K
let method_7043: (this: Model, arg0: Packet | undefined) => void;
// 783 obf: g.fau.k
let method_7044: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6706: () => number;
              field_8791: number;
              method_6649: () => number;
              method_6707: () => number;
              method_6557: () => number;
              method_6708: () => unknown;
              method_6571: () => unknown;
              method_6709: () => number;
              method_6710: () => unknown;
              method_6711: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6712: () => number | boolean;
              vertexCount: number;
              method_6642: (arg0: number) => number;
              method_6643: (arg0: number) => number;
              method_6646: (arg0: number) => number;
              method_6648: (arg0: number) => number;
              faceCount: number;
              field_8763: number[];
              field_8764: number[];
              field_8765: number[];
              field_8757: number[];
              field_8758: number[];
              field_8759: number[];
              field_8762: number[];
              field_8673: number[];
              v: number[];
              field_8760: number[];
              method_6713: (arg0: number) => number;
              method_6572: (arg0: number) => number;
              method_6714: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6565: (arg0: number) => unknown;
              field_8775: number[];
              field_8776: number[];
              field_8777: number[];
              method_6715: (arg0: number) => number;
              method_6650: (arg0: number) => number;
              method_6716: (arg0: number, arg1: number) => number;
              method_6717: (arg0: number) => number;
              method_6718: (arg0: number) => number;
              method_6719: (arg0: number) => number;
              field_8769: number[];
              method_6720: (arg0: number) => number;
              method_6721: (arg0: number) => unknown;
              method_6722: (arg0: number) => unknown;
              method_6723: (arg0: number) => unknown;
              method_6724: (arg0: number) => number;
              method_6725: (arg0: number) => number;
              method_6726: (arg0: number) => number;
              method_6727: (arg0: number) => number;
              method_6728: (arg0: number) => number;
              method_6729: (arg0: number) => number;
              method_6730: (arg0: number) => number;
              method_6731: (arg0: number) => number;
              method_6581: (arg0: unknown) => number;
              method_6582: (arg0: unknown) => number;
              method_6583: (arg0: unknown) => number;
              method_6564: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 783 obf: g.fau.j
let method_7045: (this: Model) => void;
// 783 obf: g.fau.E
let method_7046: (this: Model) => void;

// 783 obf: g.fau.m
let field_9421 = 0;
// 783 obf: g.fau.A
const field_9422 = -1;
// 783 obf: g.fau.G
const field_9423 = -1;
// 783 obf: g.fau.u
const field_9424 = 65535;
// 783 obf: g.fau.D
const field_9425 = 65535;
// 783 obf: g.fau.H
const field_9426 = 65535;
// 783 obf: g.fau.r
const field_9427 = 32766;
// 783 obf: g.fau.i
const field_9428 = 65535;
// 783 obf: g.fau.h
const field_9429 = new Float32Array(3);
// 783 obf: g.fau.e
const field_9430 = new Float32Array(3);
// 783 obf: g.fau.c
const field_9431 = new Float32Array(3);
// 783 obf: g.fau.y
const field_9432 = new Float32Array(3);
// 783 obf: g.fau.x
const field_9433 = new Float32Array(3);
// 783 obf: g.fau.q
const field_9434 = new Float32Array(3);
// 783 obf: g.fau.t
const field_9435 = new Float32Array(3);
// 783 obf: g.fau.a
const field_9436 = new Float32Array(3);
// 783 obf: g.fau.d
const field_9437 = new Float32Array(3);
// 783 obf: g.fau.g
const field_9438 = new Float32Array(3);
// 783 obf: g.fau.C
const field_9439 = mat3_.create();
// 783 obf: g.fau.z
const field_9440 = mat3_.create();
// 783 obf: g.fau.b
const field_9441 = mat3_.create();
// 783 obf: g.fau.p
const field_9442 = 1;
// 783 obf: g.fau.I
const field_9443 = 3;
// 783 obf: g.fau.F
const field_9444 = 26;
// 783 obf: g.fau
class ModelImpl {
    // 783 obf: g.fau._pex
    field_8800: number;
    // 783 obf: g.fau._pez
    private readonly field_8801: number;
    // 783 obf: g.fau._pfc
    field_8802: number | undefined;
    // 783 obf: g.fau._pfe
    field_8755: number;
    // 783 obf: g.fau._pff
    vertexCount: number;
    // 783 obf: g.fau._pfh
    field_8756: number;
    // 783 obf: g.fau._pfj
    field_8757: Int32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfl
    field_8758: Int32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfm
    field_8759: Int32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfn
    field_8760: Int32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfo
    field_8761: Int32Array<ArrayBuffer>[] | undefined;
    // 783 obf: g.fau._nkl
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfp
    field_8762: Uint16Array | undefined;
    // 783 obf: g.fau._cab
    faceCount: number;
    // 783 obf: g.fau._pfq
    field_8763: Int16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfr
    field_8764: Int16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfs
    field_8765: Int16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfu
    field_8766: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfw
    field_8767: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pfy
    field_8768: number | undefined;
    // 783 obf: g.fau._pga
    field_8769: Uint16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgc
    field_8770: Uint16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pge
    field_8771: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._cwn
    field_8772: number;
    // 783 obf: g.fau._pgg
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgh
    field_8773: Int32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgi
    field_8774: Int16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgj
    field_8775: Uint8Array | undefined;
    // 783 obf: g.fau._pgl
    field_8776: Uint8Array | undefined;
    // 783 obf: g.fau._pgn
    field_8777: Uint8Array | undefined;
    // 783 obf: g.fau._pgp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgr
    field_8778: number;
    // 783 obf: g.fau._pgs
    field_8779: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgt
    field_8780: Int16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgv
    field_8781: Int16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgw
    field_8782: Int16Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgy
    field_8783: Int32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pgz
    field_8784: Int32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._pha
    field_8785: Int32Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._phc
    field_8786: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._phe
    field_8787: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._phg
    field_8788: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._phi
    field_8789: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._phj
    field_8790: Int8Array<ArrayBuffer> | undefined;
    // 783 obf: g.fau._phk
    field_8803: Float32Array[] | undefined;
    // 783 obf: g.fau._phl
    field_8804: Float32Array[] | undefined;
    // 783 obf: g.fau._phm
    field_8791: number;
    // 783 obf: g.fau._gmc
    field_8673: Float32Array | undefined;
    // 783 obf: g.fau._gmd
    v: Float32Array | undefined;
    // 783 obf: g.fau._llk
    particleEmitter:
        { field_8792: number; field_8794: number; field_8793: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 783 obf: g.fau._phn
    field_8795: { field_8796: number; field_8797: number }[] | undefined;
    // 783 obf: g.fau._llh
    billboard: { field_8648: number; field_8798: number; field_8650: number; field_8799: number | undefined }[] | undefined;

    // 783 obf: g.fau.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_6706: () => number;
            field_8791: number;
            method_6649: () => number;
            method_6707: () => number;
            method_6557: () => number;
            method_6708: () => unknown;
            method_6571: () => unknown;
            method_6709: () => number;
            method_6710: () => unknown;
            method_6711: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_6712: () => number | boolean;
            vertexCount: number;
            method_6642: (arg0: number) => number;
            method_6643: (arg0: number) => number;
            method_6646: (arg0: number) => number;
            method_6648: (arg0: number) => number;
            faceCount: number;
            field_8763: number[];
            field_8764: number[];
            field_8765: number[];
            field_8757: number[];
            field_8758: number[];
            field_8759: number[];
            field_8762: number[];
            field_8673: number[];
            v: number[];
            field_8760: number[];
            method_6713: (arg0: number) => number;
            method_6572: (arg0: number) => number;
            method_6714: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_6565: (arg0: number) => unknown;
            field_8775: number[];
            field_8776: number[];
            field_8777: number[];
            method_6715: (arg0: number) => number;
            method_6650: (arg0: number) => number;
            method_6716: (arg0: number, arg1: number) => number;
            method_6717: (arg0: number) => number;
            method_6718: (arg0: number) => number;
            method_6719: (arg0: number) => number;
            field_8769: number[];
            method_6720: (arg0: number) => number;
            method_6721: (arg0: number) => unknown;
            method_6722: (arg0: number) => unknown;
            method_6723: (arg0: number) => unknown;
            method_6724: (arg0: number) => number;
            method_6725: (arg0: number) => number;
            method_6726: (arg0: number) => number;
            method_6727: (arg0: number) => number;
            method_6728: (arg0: number) => number;
            method_6729: (arg0: number) => number;
            method_6730: (arg0: number) => number;
            method_6731: (arg0: number) => number;
            method_6581: (arg0: unknown) => number;
            method_6582: (arg0: unknown) => number;
            method_6583: (arg0: unknown) => number;
            method_6564: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 783 obf: g._pfe
            field_8755: number;
            // 783 obf: g._pff
            vertexCount: number;
            // 783 obf: g._pfh
            field_8756: number;
            // 783 obf: g._pfj
            field_8757: Int32Array<ArrayBuffer>;
            // 783 obf: g._pfl
            field_8758: Int32Array<ArrayBuffer>;
            // 783 obf: g._pfm
            field_8759: Int32Array<ArrayBuffer>;
            // 783 obf: g._pfn
            field_8760: Int32Array<ArrayBuffer> | undefined;
            // 783 obf: g._pfo
            field_8761: Int32Array<ArrayBuffer>[];
            // 783 obf: g._nkl
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pfp
            field_8762: Uint16Array | undefined;
            // 783 obf: g._cab
            faceCount: number;
            // 783 obf: g._pfq
            field_8763: Int16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pfr
            field_8764: Int16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pfs
            field_8765: Int16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pfu
            field_8766: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._pfw
            field_8767: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._pfy
            field_8768: number | undefined;
            // 783 obf: g._pga
            field_8769: Uint16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgc
            field_8770: Uint16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pge
            field_8771: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._cwn
            field_8772: number;
            // 783 obf: g._pgg
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgh
            field_8773: Int32Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgi
            field_8774: Int16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgj
            field_8775: Uint8Array | undefined;
            // 783 obf: g._pgl
            field_8776: Uint8Array | undefined;
            // 783 obf: g._pgn
            field_8777: Uint8Array | undefined;
            // 783 obf: g._pgp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgr
            field_8778: number;
            // 783 obf: g._pgs
            field_8779: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgt
            field_8780: Int16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgv
            field_8781: Int16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgw
            field_8782: Int16Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgy
            field_8783: Int32Array<ArrayBuffer> | undefined;
            // 783 obf: g._pgz
            field_8784: Int32Array<ArrayBuffer> | undefined;
            // 783 obf: g._pha
            field_8785: Int32Array<ArrayBuffer> | undefined;
            // 783 obf: g._phc
            field_8786: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._phe
            field_8787: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._phg
            field_8788: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._phi
            field_8789: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._phj
            field_8790: Int8Array<ArrayBuffer> | undefined;
            // 783 obf: g._phm
            field_8791: number;
            // 783 obf: g._gmc
            field_8673: Float32Array | undefined;
            // 783 obf: g._gmd
            v: Float32Array | undefined;
            // 783 obf: g._llk
            particleEmitter: {
                field_8792: number;
                field_8793: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8794: number;
            }[];
            // 783 obf: g._phn
            field_8795: { field_8796: number; field_8797: number }[];
            // 783 obf: g._llh
            billboard: { field_8648: number; field_8798: number; field_8799: number | undefined; field_8650: number }[];
        },
        arg3?: {
            // 783 obf: g._lpi
            g1: () => number;

            // 783 obf: g._lpl
            g2: () => number;

            // 783 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 783 obf: g._lpp
            g4: () => number;

            // 783 obf: g._lpm
            g2s: () => number;
        }
    ) {
        this.field_8800 = -1;
        this.field_8801 = HillChange.field_8641;
        this.field_8802 = undefined;
        this.field_8755 = 12;
        this.vertexCount = 0;
        this.field_8756 = 0;
        this.field_8757 = undefined;
        this.field_8758 = undefined;
        this.field_8759 = undefined;
        this.field_8760 = undefined;
        this.field_8761 = undefined;
        this.vertexSource = undefined;
        this.field_8762 = undefined;
        this.faceCount = 0;
        this.field_8763 = undefined;
        this.field_8764 = undefined;
        this.field_8765 = undefined;
        this.field_8766 = undefined;
        this.field_8767 = undefined;
        this.field_8768 = 0;
        this.field_8769 = undefined;
        this.field_8770 = undefined;
        this.field_8771 = undefined;
        this.field_8772 = 127;
        this.faceMaterials = undefined;
        this.field_8773 = undefined;
        this.field_8774 = undefined;
        this.field_8775 = undefined;
        this.field_8776 = undefined;
        this.field_8777 = undefined;
        this.faceUVs = undefined;
        this.field_8778 = 0;
        this.field_8779 = undefined;
        this.field_8780 = undefined;
        this.field_8781 = undefined;
        this.field_8782 = undefined;
        this.field_8783 = undefined;
        this.field_8784 = undefined;
        this.field_8785 = undefined;
        this.field_8786 = undefined;
        this.field_8787 = undefined;
        this.field_8788 = undefined;
        this.field_8789 = undefined;
        this.field_8790 = undefined;
        this.field_8803 = undefined;
        this.field_8804 = undefined;
        this.field_8791 = 0;
        this.field_8673 = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.field_8795 = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_7043.call(this, arg0);
            method_7045.call(this);
            method_7046.call(this);
        } else if (arg2 !== undefined) {
            this.field_8755 = arg2.field_8755;
            this.vertexCount = arg2.vertexCount;
            this.field_8756 = arg2.field_8756;
            this.field_8757 = arg2.field_8757;
            this.field_8758 = arg2.field_8758;
            this.field_8759 = arg2.field_8759;
            this.field_8760 = arg2.field_8760;
            this.field_8761 = arg2.field_8761;
            this.vertexSource = arg2.vertexSource;
            this.field_8762 = arg2.field_8762;
            this.faceCount = arg2.faceCount;
            this.field_8763 = arg2.field_8763;
            this.field_8764 = arg2.field_8764;
            this.field_8765 = arg2.field_8765;
            this.field_8766 = arg2.field_8766;
            this.field_8767 = arg2.field_8767;
            this.field_8768 = arg2.field_8768;
            this.field_8769 = arg2.field_8769;
            this.field_8770 = arg2.field_8770;
            this.field_8771 = arg2.field_8771;
            this.field_8772 = arg2.field_8772;
            this.faceMaterials = arg2.faceMaterials;
            this.field_8773 = arg2.field_8773;
            this.field_8774 = arg2.field_8774;
            this.field_8775 = arg2.field_8775;
            this.field_8776 = arg2.field_8776;
            this.field_8777 = arg2.field_8777;
            this.faceUVs = arg2.faceUVs;
            this.field_8778 = arg2.field_8778;
            this.field_8779 = arg2.field_8779;
            this.field_8780 = arg2.field_8780;
            this.field_8781 = arg2.field_8781;
            this.field_8782 = arg2.field_8782;
            this.field_8783 = arg2.field_8783;
            this.field_8784 = arg2.field_8784;
            this.field_8785 = arg2.field_8785;
            this.field_8786 = arg2.field_8786;
            this.field_8787 = arg2.field_8787;
            this.field_8788 = arg2.field_8788;
            this.field_8789 = arg2.field_8789;
            this.field_8790 = arg2.field_8790;
            this.field_8791 = arg2.field_8791;
            this.field_8673 = arg2.field_8673;
            this.v = arg2.v;
            this.particleEmitter = arg2.particleEmitter;
            this.field_8795 = arg2.field_8795;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_8801 = arg3.g1();
            this.field_8755 = arg3.g1();
            this.vertexCount = arg3.g2();
            this.field_8756 = arg3.g2();
            this.field_8757 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8757.buffer, 0, this.field_8757.buffer.byteLength);
            this.field_8758 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8758.buffer, 0, this.field_8758.buffer.byteLength);
            this.field_8759 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_8759.buffer, 0, this.field_8759.buffer.byteLength);
            this.field_8760 = this.method_6739(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.field_8761 = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.field_8761[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.field_8761[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_6739(arg3, Int16Array);
            this.field_8762 = this.method_6739(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.field_8763 = this.method_6739(arg3, Int16Array);
            this.field_8764 = this.method_6739(arg3, Int16Array);
            this.field_8765 = this.method_6739(arg3, Int16Array);
            this.field_8766 = this.method_6739(arg3, Int8Array);
            this.field_8767 = this.method_6739(arg3, Int8Array);
            this.field_8768 = arg3.g2s();
            this.field_8769 = this.method_6739(arg3, Uint16Array);
            this.field_8770 = this.method_6739(arg3, Uint16Array);
            this.field_8771 = this.method_6739(arg3, Int8Array);
            this.field_8772 = arg3.g2();
            this.faceMaterials = this.method_6739(arg3, Uint16Array);
            this.field_8773 = this.method_6739(arg3, Int32Array);
            this.field_8774 = this.method_6739(arg3, Int16Array);
            this.field_8775 = this.method_6739(arg3, Uint8Array);
            this.field_8776 = this.method_6739(arg3, Uint8Array);
            this.field_8777 = this.method_6739(arg3, Uint8Array);
            this.faceUVs = this.method_6739(arg3, Float32Array);
            this.field_8778 = arg3.g2();
            this.field_8779 = this.method_6739(arg3, Int8Array);
            this.field_8780 = this.method_6739(arg3, Int16Array);
            this.field_8781 = this.method_6739(arg3, Int16Array);
            this.field_8782 = this.method_6739(arg3, Int16Array);
            this.field_8783 = this.method_6739(arg3, Int32Array);
            this.field_8784 = this.method_6739(arg3, Int32Array);
            this.field_8785 = this.method_6739(arg3, Int32Array);
            this.field_8786 = this.method_6739(arg3, Int8Array);
            this.field_8787 = this.method_6739(arg3, Int8Array);
            this.field_8788 = this.method_6739(arg3, Int8Array);
            this.field_8789 = this.method_6739(arg3, Int8Array);
            this.field_8790 = this.method_6739(arg3, Int8Array);
            this.field_8791 = arg3.g2();
            this.field_8673 = this.method_6739(arg3, Float32Array);
            this.v = this.method_6739(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_8792: number;
                    field_8794: number;
                    field_8793: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 783 obf: g._pho
                              field_8792: number;
                              // 783 obf: g._php
                              field_8793: number;
                              // 783 obf: g._cbl
                              vertexA: number;
                              // 783 obf: g._cbm
                              vertexB: number;
                              // 783 obf: g._cbn
                              vertexC: number;
                              // 783 obf: g._phq
                              field_8794: number;
                              // 783 obf: g._phs
                              field_8796: number;
                              // 783 obf: g._phu
                              field_8797: number;
                          }
                        | { field_8792: number; field_8794: number; field_8793: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_8796: number; field_8797: number } = (this.particleEmitter[var6] = {} as {
                        // 783 obf: g._pho
                        field_8792: number;
                        // 783 obf: g._php
                        field_8793: number;
                        // 783 obf: g._cbl
                        vertexA: number;
                        // 783 obf: g._cbm
                        vertexB: number;
                        // 783 obf: g._cbn
                        vertexC: number;
                        // 783 obf: g._phq
                        field_8794: number;
                        // 783 obf: g._phs
                        field_8796: number;
                        // 783 obf: g._phu
                        field_8797: number;
                    }) as {
                        field_8792: number;
                        field_8794: number;
                        field_8793: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_8792 = arg3.g2();
                    var7.field_8793 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_8794 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.field_8795 = new Array<{ field_8796: number; field_8797: number }>(var8);
                for (let var9 = 0; var9 < this.field_8795.length; var9++) {
                    const var10:
                        | {
                              // 783 obf: g._pho
                              field_8792: number;
                              // 783 obf: g._php
                              field_8793: number;
                              // 783 obf: g._cbl
                              vertexA: number;
                              // 783 obf: g._cbm
                              vertexB: number;
                              // 783 obf: g._cbn
                              vertexC: number;
                              // 783 obf: g._phq
                              field_8794: number;
                              // 783 obf: g._phs
                              field_8796: number;
                              // 783 obf: g._phu
                              field_8797: number;
                          }
                        | { field_8792: number; field_8794: number; field_8793: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_8796: number; field_8797: number } = (this.field_8795[var9] = {} as {
                        // 783 obf: g._pho
                        field_8792: number;
                        // 783 obf: g._php
                        field_8793: number;
                        // 783 obf: g._cbl
                        vertexA: number;
                        // 783 obf: g._cbm
                        vertexB: number;
                        // 783 obf: g._cbn
                        vertexC: number;
                        // 783 obf: g._phq
                        field_8794: number;
                        // 783 obf: g._phs
                        field_8796: number;
                        // 783 obf: g._phu
                        field_8797: number;
                    }) as {
                        field_8796: number;
                        field_8797: number;
                    };
                    var10.field_8796 = arg3.g2();
                    var10.field_8797 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_8648: number; field_8798: number; field_8650: number; field_8799: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_8648: number;
                        field_8798: number;
                        field_8650: number;
                        field_8799: number | undefined;
                    });
                    var13.field_8648 = arg3.g2();
                    var13.field_8798 = arg3.g2();
                    var13.field_8799 = arg3.g2();
                    var13.field_8650 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_7044.call(this, arg1);
            method_7045.call(this);
            method_7046.call(this);
        } else {
            throw new Error('2761 ');
        }

        method_7042.call(this);
    }

    // 783 obf: g.fau._gmm
    method_6732(): number {
        return HillChange.field_8641;
    }

    // 783 obf: g.fau._phy
    method_6733(): number {
        return this.field_8755;
    }

    // 783 obf: g.fau._pia
    method_6734(): number {
        return this.field_8800;
    }

    // 783 obf: g.fau._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 783 obf: g.fau._gll
    method_6581(arg0: number): number {
        return this.field_8757![arg0];
    }

    // 783 obf: g.fau._gln
    method_6582(arg0: number): number {
        return this.field_8758![arg0];
    }

    // 783 obf: g.fau._glp
    method_6583(arg0: number): number {
        return this.field_8759![arg0];
    }

    // 783 obf: g.fau._pib
    method_6735(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.field_8757![arg0];
        arg1[1] = this.field_8758![arg0];
        arg1[2] = this.field_8759![arg0];
        return arg1;
    }

    // 783 obf: g.fau._pic
    method_6736(): boolean {
        return this.field_8760 !== undefined;
    }

    // 783 obf: g.fau._bhz
    method_6564(arg0: number): number | undefined {
        if (this.field_8760 === undefined) {
            return undefined;
        } else if (this.field_8760[arg0] === field_9422) {
            return undefined;
        } else {
            return this.field_8760[arg0];
        }
    }

    // 783 obf: g.fau._glu
    method_6654(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.field_8760 === undefined) {
            return undefined;
        } else {
            arg1[0] = this.field_8760[this.field_8763![arg0]] === field_9422 ? undefined : this.field_8760[this.field_8763![arg0]];
            arg1[1] = this.field_8760[this.field_8764![arg0]] === field_9422 ? undefined : this.field_8760[this.field_8764![arg0]];
            arg1[2] = this.field_8760[this.field_8765![arg0]] === field_9422 ? undefined : this.field_8760[this.field_8765![arg0]];
            return arg1;
        }
    }

    // 783 obf: g.fau._pie
    method_6737(arg0: number): Int32Array {
        return this.field_8761![arg0];
    }

    // 783 obf: g.fau._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 783 obf: g.fau._glx
    method_6579(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.field_8763![arg0];
        } else if (arg1 === 1) {
            var1 = this.field_8764![arg0];
        } else if (arg1 === 2) {
            var1 = this.field_8765![arg0];
        }

        if (var1 === field_9428) {
            var1 = undefined;
        }
        return var1;
    }

    // 783 obf: g.fau._glz
    method_6577(arg0: number): Float32Array {
        const var1 = this.field_8763![arg0];
        const var2 = this.field_8765![arg0];
        const var3 = this.field_8764![arg0];
        const var4 = this.field_8757![var1];
        const var5 = this.field_8758![var1];
        const var6 = this.field_8759![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.field_8757![var2];
        var7[1] = var5 - this.field_8758![var2];
        var7[2] = var6 - this.field_8759![var2];
        field_9438[0] = var4 - this.field_8757![var3];
        field_9438[1] = var5 - this.field_8758![var3];
        field_9438[2] = var6 - this.field_8759![var3];
        const var8 = var7;
        vec3.cross(var8, field_9438);
        vec3.normalize(var8);
        return var8;
    }

    // 783 obf: g.fau._pig
    method_6708(): boolean {
        return this.field_8766 !== undefined;
    }

    // 783 obf: g.fau._pih
    method_6713(arg0: number): number {
        return this.field_8766![arg0];
    }

    // 783 obf: g.fau._gmq
    method_6574(arg0: number): boolean {
        if (this.field_8766 === undefined) {
            return false;
        } else if (this.field_8766[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: g.fau._gmp
    method_6576(arg0: number): boolean {
        if (this.field_8766 === undefined) {
            return false;
        } else if (this.field_8766[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: g.fau._gmu
    method_6571(): boolean {
        return this.field_8767 !== undefined;
    }

    // 783 obf: g.fau._pii
    method_6572(arg0: number): number | undefined {
        if (this.field_8767 === undefined) {
            return this.field_8768;
        } else {
            return this.field_8767[arg0];
        }
    }

    // 783 obf: g.fau._pik
    method_6709(): number | undefined {
        return this.field_8768;
    }

    // 783 obf: g.fau._pim
    method_6711(): boolean {
        return this.field_8769 !== undefined;
    }

    // 783 obf: g.fau._gms
    method_6573(arg0: number): number | undefined {
        if (this.field_8769 !== undefined) {
            if (this.field_8769[arg0] === field_9427 || this.field_8769[arg0] === field_9426) {
                return undefined;
            } else {
                return this.field_8769[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 783 obf: g.fau._pio
    method_6715(arg0: number): number {
        return this.field_8770![arg0];
    }

    // 783 obf: g.fau._piq
    method_6710(): boolean {
        return this.field_8771 !== undefined;
    }

    // 783 obf: g.fau._pir
    method_6714(arg0: number): number {
        return this.field_8771![arg0];
    }

    // 783 obf: g.fau._gmo
    method_6575(
        arg0: number,
        arg1?: {
            // 783 obf: g._dwl
            getSaturation: () => number;

            // 783 obf: g._internal_dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.field_8770![arg0];
        let var2 = ColourUtils.method_6469(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.field_8772, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.field_8771 !== undefined) {
            var3 |= 255 - this.field_8771[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 783 obf: g.fau._gls
    method_6655(arg0: number): boolean {
        if (this.field_8771 === undefined) {
            return false;
        } else {
            return this.field_8771[arg0] !== 0;
        }
    }

    // 783 obf: g.fau._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 783 obf: g.fau._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 783 obf: g.fau._pis
    method_6712(): boolean {
        return this.field_8773 !== undefined;
    }

    // 783 obf: g.fau._bib
    method_6565(arg0: number): number | undefined {
        if (this.field_8773 !== undefined) {
            if (this.field_8773[arg0] === field_9423) {
                return undefined;
            } else {
                return this.field_8773[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 783 obf: g.fau._gmb
    method_6578(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 783 obf: g.fau._pit
    method_6706(): number {
        return this.field_8778;
    }

    // 783 obf: g.fau._piv
    method_6720(arg0: number): number {
        return this.field_8779![arg0];
    }

    // 783 obf: g.fau._pix
    method_6721(arg0: number): number {
        return this.field_8780![arg0];
    }

    // 783 obf: g.fau._piy
    method_6722(arg0: number): number {
        return this.field_8781![arg0];
    }

    // 783 obf: g.fau._piz
    method_6723(arg0: number): number {
        return this.field_8782![arg0];
    }

    // 783 obf: g.fau._pja
    method_6724(arg0: number): number {
        return this.field_8783![arg0];
    }

    // 783 obf: g.fau._pjc
    method_6725(arg0: number): number {
        return this.field_8784![arg0];
    }

    // 783 obf: g.fau._pje
    method_6726(arg0: number): number {
        return this.field_8785![arg0];
    }

    // 783 obf: g.fau._pjg
    method_6729(arg0: number): number {
        return this.field_8786![arg0];
    }

    // 783 obf: g.fau._pji
    method_6730(arg0: number): number {
        return this.field_8787![arg0];
    }

    // 783 obf: g.fau._pjj
    method_6731(arg0: number): number {
        return this.field_8788![arg0];
    }

    // 783 obf: g.fau._pjk
    method_6727(arg0: number): number {
        return this.field_8789![arg0];
    }

    // 783 obf: g.fau._pjm
    method_6728(arg0: number): number {
        return this.field_8790![arg0];
    }

    // 783 obf: g.fau._dmh
    method_6649(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 783 obf: g.fau._pjo
    method_6650(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8792;
    }

    // 783 obf: g.fau._pjq
    method_6717(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8794;
    }

    // 783 obf: g.fau._pjr
    method_6651(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_8793;
    }

    // 783 obf: g.fau._pjs
    method_6716(arg0: number, arg1: number): number | undefined {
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

    // 783 obf: g.fau._pjt
    method_6652(arg0: number, arg1: number): Float32Array | undefined {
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

            return new Float32Array([this.field_8757![var1!], this.field_8758![var1!], this.field_8759![var1!]]);
        }
    }

    // 783 obf: g.fau._pju
    method_6653(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.field_8760 === undefined) {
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

            if (this.field_8760[var1!] === field_9422) {
                return undefined;
            }
            return this.field_8760[var1!];
        }
    }

    // 783 obf: g.fau._pjv
    method_6707(): number {
        if (this.field_8795 === undefined) {
            return 0;
        } else {
            return this.field_8795.length;
        }
    }

    // 783 obf: g.fau._pjx
    method_6718(arg0: number): number | undefined {
        return this.field_8795?.[arg0].field_8796;
    }

    // 783 obf: g.fau._pjz
    method_6719(arg0: number): number | undefined {
        return this.field_8795?.[arg0].field_8797;
    }

    // 783 obf: g.fau._gmv
    method_6557(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 783 obf: g.fau._pkb
    method_6642(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8648;
    }

    // 783 obf: g.fau._pkd
    method_6643(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8798;
    }

    // 783 obf: g.fau._pkf
    method_6647(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_8798;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.field_8763![var1];
            } else if (arg1 === 1) {
                var2 = this.field_8764![var1];
            } else if (arg1 === 2) {
                var2 = this.field_8765![var1];
            }

            return new Float32Array([this.field_8757![var2!], this.field_8758![var2!], this.field_8759![var2!]]);
        }
    }

    // 783 obf: g.fau._pkg
    method_6648(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8650;
    }

    // 783 obf: g.fau._pki
    method_6644(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_8760 === undefined) {
            return undefined;
        }
        const var1 = this.field_8760[this.field_8763![this.billboard[arg0].field_8798]];
        if (var1 === field_9422) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 783 obf: g.fau._pkk
    method_6645(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_8773 === undefined) {
            return undefined;
        } else {
            const var1 = this.field_8773[this.billboard[arg0].field_8798];
            if (var1 === field_9423) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 783 obf: g.fau._pkl
    method_6646(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8799;
    }

    // 783 obf: g.fau._rv
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_8755: number;
        vertexCount: number;
        field_8756: number;
        field_8757: Int32Array | undefined;
        field_8758: Int32Array | undefined;
        field_8759: Int32Array | undefined;
        field_8760: Int32Array | undefined;
        field_8761: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_8762: Uint16Array | undefined;
        faceCount: number;
        field_8763: Int16Array | undefined;
        field_8764: Int16Array | undefined;
        field_8765: Int16Array | undefined;
        field_8766: Int8Array | undefined;
        field_8767: Int8Array | undefined;
        field_8768: number | undefined;
        field_8769: Uint16Array | undefined;
        field_8770: Uint16Array | undefined;
        field_8771: Int8Array | undefined;
        field_8772: number;
        faceMaterials: Uint16Array | undefined;
        field_8773: Int32Array | undefined;
        field_8774: Int16Array | undefined;
        field_8775: Uint8Array | undefined;
        field_8776: Uint8Array | undefined;
        field_8777: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_8778: number;
        field_8779: Int8Array | undefined;
        field_8780: Int16Array | undefined;
        field_8781: Int16Array | undefined;
        field_8782: Int16Array | undefined;
        field_8783: Int32Array | undefined;
        field_8784: Int32Array | undefined;
        field_8785: Int32Array | undefined;
        field_8786: Int8Array | undefined;
        field_8787: Int8Array | undefined;
        field_8788: Int8Array | undefined;
        field_8789: Int8Array | undefined;
        field_8790: Int8Array | undefined;
        field_8791: number;
        field_8673: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_8792: number; field_8794: number; field_8793: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_8795: { field_8796: number; field_8797: number }[] | undefined;
        billboard: { field_8648: number; field_8798: number; field_8650: number; field_8799: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_8755: number;
        vertexCount: number;
        field_8756: number;
        field_8757: Int32Array | undefined;
        field_8758: Int32Array | undefined;
        field_8759: Int32Array | undefined;
        field_8760: Int32Array | undefined;
        field_8761: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_8762: Uint16Array | undefined;
        faceCount: number;
        field_8763: Int16Array | undefined;
        field_8764: Int16Array | undefined;
        field_8765: Int16Array | undefined;
        field_8766: Int8Array | undefined;
        field_8767: Int8Array | undefined;
        field_8768: number | undefined;
        field_8769: Uint16Array | undefined;
        field_8770: Uint16Array | undefined;
        field_8771: Int8Array | undefined;
        field_8772: number;
        faceMaterials: Uint16Array | undefined;
        field_8773: Int32Array | undefined;
        field_8774: Int16Array | undefined;
        field_8775: Uint8Array | undefined;
        field_8776: Uint8Array | undefined;
        field_8777: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_8778: number;
        field_8779: Int8Array | undefined;
        field_8780: Int16Array | undefined;
        field_8781: Int16Array | undefined;
        field_8782: Int16Array | undefined;
        field_8783: Int32Array | undefined;
        field_8784: Int32Array | undefined;
        field_8785: Int32Array | undefined;
        field_8786: Int8Array | undefined;
        field_8787: Int8Array | undefined;
        field_8788: Int8Array | undefined;
        field_8789: Int8Array | undefined;
        field_8790: Int8Array | undefined;
        field_8791: number;
        field_8673: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_8792: number; field_8794: number; field_8793: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_8795: { field_8796: number; field_8797: number }[] | undefined;
        billboard: { field_8648: number; field_8798: number; field_8650: number; field_8799: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            field_8755: var1.field_8755,
            vertexCount: var1.vertexCount,
            field_8756: var1.field_8756,
            field_8757: var1.field_8757,
            field_8758: var1.field_8758,
            field_8759: var1.field_8759,
            field_8760: var1.field_8760,
            field_8761: var1.field_8761,
            vertexSource: var1.vertexSource,
            field_8762: var1.field_8762,
            faceCount: var1.faceCount,
            field_8763: var1.field_8763,
            field_8764: var1.field_8764,
            field_8765: var1.field_8765,
            field_8766: var1.field_8766,
            field_8767: var1.field_8767,
            field_8768: var1.field_8768,
            field_8769: var1.field_8769,
            field_8770: var1.field_8770,
            field_8771: var1.field_8771,
            field_8772: var1.field_8772,
            faceMaterials: var1.faceMaterials,
            field_8773: var1.field_8773,
            field_8774: var1.field_8774,
            field_8775: var1.field_8775,
            field_8776: var1.field_8776,
            field_8777: var1.field_8777,
            faceUVs: var1.faceUVs,
            field_8778: var1.field_8778,
            field_8779: var1.field_8779,
            field_8780: var1.field_8780,
            field_8781: var1.field_8781,
            field_8782: var1.field_8782,
            field_8783: var1.field_8783,
            field_8784: var1.field_8784,
            field_8785: var1.field_8785,
            field_8786: var1.field_8786,
            field_8787: var1.field_8787,
            field_8788: var1.field_8788,
            field_8789: var1.field_8789,
            field_8790: var1.field_8790,
            field_8791: var1.field_8791,
            field_8673: var1.field_8673,
            v: var1.v,
            particleEmitter: var1.particleEmitter,
            field_8795: var1.field_8795,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.field_8757!.buffer);
            arg1.push(var1.field_8758!.buffer);
            arg1.push(var1.field_8759!.buffer);
            if (var1.field_8760 !== undefined) {
                arg1.push(var1.field_8760.buffer);
            }
            if (var1.field_8761 !== undefined) {
                for (let var3 = 0; var3 < var1.field_8761.length; var3++) {
                    if (var1.field_8761[var3] !== undefined) {
                        arg1.push(var1.field_8761[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
            }
            if (var1.field_8763 !== undefined) {
                arg1.push(var1.field_8763.buffer);
            }
            if (var1.field_8764 !== undefined) {
                arg1.push(var1.field_8764.buffer);
            }
            if (var1.field_8765 !== undefined) {
                arg1.push(var1.field_8765.buffer);
            }
            if (var1.field_8766 !== undefined) {
                arg1.push(var1.field_8766.buffer);
            }
            if (var1.field_8767 !== undefined) {
                arg1.push(var1.field_8767.buffer);
            }
            if (var1.field_8769 !== undefined) {
                arg1.push(var1.field_8769.buffer);
            }
            if (var1.field_8770 !== undefined) {
                arg1.push(var1.field_8770.buffer);
            }
            if (var1.field_8771 !== undefined) {
                arg1.push(var1.field_8771.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.field_8773 !== undefined) {
                arg1.push(var1.field_8773.buffer);
            }
            if (var1.field_8774 !== undefined) {
                arg1.push(var1.field_8774.buffer);
            }
            if (var1.field_8779 !== undefined) {
                arg1.push(var1.field_8779.buffer);
            }
            if (var1.field_8780 !== undefined) {
                arg1.push(var1.field_8780.buffer);
            }
            if (var1.field_8781 !== undefined) {
                arg1.push(var1.field_8781.buffer);
            }
            if (var1.field_8782 !== undefined) {
                arg1.push(var1.field_8782.buffer);
            }
            if (var1.field_8783 !== undefined) {
                arg1.push(var1.field_8783.buffer);
            }
            if (var1.field_8784 !== undefined) {
                arg1.push(var1.field_8784.buffer);
            }
            if (var1.field_8785 !== undefined) {
                arg1.push(var1.field_8785.buffer);
            }
            if (var1.field_8786 !== undefined) {
                arg1.push(var1.field_8786.buffer);
            }
            if (var1.field_8787 !== undefined) {
                arg1.push(var1.field_8787.buffer);
            }
            if (var1.field_8788 !== undefined) {
                arg1.push(var1.field_8788.buffer);
            }
            if (var1.field_8789 !== undefined) {
                arg1.push(var1.field_8789.buffer);
            }
            if (var1.field_8790 !== undefined) {
                arg1.push(var1.field_8790.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 783 obf: g.fau._dsf
    serializeToPacket(arg0: {
        // 783 obf: g._lhh
        p1: (arg0: number) => void;

        // 783 obf: g._lhi
        p2: (arg0: number | undefined) => void;

        // 783 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 783 obf: g._loi
        getPos: () => number;

        // 783 obf: g._loj
        setPos: (arg0: number) => void;

        // 783 obf: g._loz
        p4: (arg0: number) => void;

        // 783 obf: g.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_8801);
        arg0.p1(this.field_8755);
        arg0.p2(this.vertexCount);
        arg0.p2(this.field_8756);
        arg0.pArrayBuffer(this.field_8757!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_8758!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_8759!.buffer, 0, this.vertexCount * 4);
        this.method_6738(arg0, this.field_8760);
        if (this.field_8761 !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.field_8761.length; var3++) {
                if (this.field_8761[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.field_8761[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.field_8761[var3].buffer, 0, this.field_8761[var3].buffer.byteLength);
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
        this.method_6738(arg0, this.vertexSource);
        this.method_6738(arg0, this.field_8762);
        arg0.p2(this.faceCount);
        this.method_6738(arg0, this.field_8763);
        this.method_6738(arg0, this.field_8764);
        this.method_6738(arg0, this.field_8765);
        this.method_6738(arg0, this.field_8766);
        this.method_6738(arg0, this.field_8767);
        arg0.p2(this.field_8768);
        this.method_6738(arg0, this.field_8769);
        this.method_6738(arg0, this.field_8770);
        this.method_6738(arg0, this.field_8771);
        arg0.p2(this.field_8772);
        this.method_6738(arg0, this.faceMaterials);
        this.method_6738(arg0, this.field_8773);
        this.method_6738(arg0, this.field_8774);
        this.method_6738(arg0, this.field_8775);
        this.method_6738(arg0, this.field_8776);
        this.method_6738(arg0, this.field_8777);
        this.method_6738(arg0, this.faceUVs);
        arg0.p2(this.field_8778);
        this.method_6738(arg0, this.field_8779);
        this.method_6738(arg0, this.field_8780);
        this.method_6738(arg0, this.field_8781);
        this.method_6738(arg0, this.field_8782);
        this.method_6738(arg0, this.field_8783);
        this.method_6738(arg0, this.field_8784);
        this.method_6738(arg0, this.field_8785);
        this.method_6738(arg0, this.field_8786);
        this.method_6738(arg0, this.field_8787);
        this.method_6738(arg0, this.field_8788);
        this.method_6738(arg0, this.field_8789);
        this.method_6738(arg0, this.field_8790);
        arg0.p2(this.field_8791);
        this.method_6738(arg0, this.field_8673);
        this.method_6738(arg0, this.v);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 783 obf: g._pho
                    field_8792: number;
                    // 783 obf: g._php
                    field_8793: number;
                    // 783 obf: g._cbl
                    vertexA: number;
                    // 783 obf: g._cbm
                    vertexB: number;
                    // 783 obf: g._cbn
                    vertexC: number;
                    // 783 obf: g._phq
                    field_8794: number;
                    // 783 obf: g._phs
                    field_8796: number;
                    // 783 obf: g._phu
                    field_8797: number;
                };
                arg0.p2(var6.field_8792);
                arg0.p2(var6.field_8793);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_8794);
            }
        } else {
            arg0.p2(0);
        }
        if (this.field_8795 !== undefined) {
            arg0.p2(this.field_8795.length);
            for (let var7 = 0; var7 < this.field_8795.length; var7++) {
                const var8 = this.field_8795[var7] as {
                    // 783 obf: g._pho
                    field_8792: number;
                    // 783 obf: g._php
                    field_8793: number;
                    // 783 obf: g._cbl
                    vertexA: number;
                    // 783 obf: g._cbm
                    vertexB: number;
                    // 783 obf: g._cbn
                    vertexC: number;
                    // 783 obf: g._phq
                    field_8794: number;
                    // 783 obf: g._phs
                    field_8796: number;
                    // 783 obf: g._phu
                    field_8797: number;
                };
                arg0.p2(var8.field_8796);
                arg0.p2(var8.field_8797);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_8648);
                arg0.p2(var10.field_8798);
                arg0.p2(var10.field_8799);
                arg0.p2(var10.field_8650);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 783 obf: g.fau._pkx
    method_6738(
        arg0: {
            // 783 obf: g._lhh
            p1: (arg0: number) => void;

            // 783 obf: g._loz
            p4: (arg0: number) => void;

            // 783 obf: g._lpe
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

    // 783 obf: g.fau._pkz
    method_6739<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 783 obf: g._lpi
            g1: () => number;

            // 783 obf: g._lpp
            g4: () => number;

            // 783 obf: g._lpw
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

    // 783 obf: g.fau._pla
    clone(): Model {
        let var1:
            { field_8792: number; field_8793: number; vertexA: number; vertexB: number; vertexC: number; field_8794: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_8792: number;
                field_8793: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8794: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 783 obf: g._pho
                    field_8792: number;
                    // 783 obf: g._php
                    field_8793: number;
                    // 783 obf: g._cbl
                    vertexA: number;
                    // 783 obf: g._cbm
                    vertexB: number;
                    // 783 obf: g._cbn
                    vertexC: number;
                    // 783 obf: g._phq
                    field_8794: number;
                    // 783 obf: g._phs
                    field_8796: number;
                    // 783 obf: g._phu
                    field_8797: number;
                };
                var1[var2] = {
                    field_8792: var3.field_8792,
                    field_8793: var3.field_8793,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_8794: var3.field_8794
                };
            }
        }
        let var4: { field_8796: number; field_8797: number }[] | undefined;
        if (this.field_8795 !== undefined) {
            var4 = new Array<{ field_8796: number; field_8797: number }>(this.field_8795.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.field_8795[var5] as {
                    // 783 obf: g._pho
                    field_8792: number;
                    // 783 obf: g._php
                    field_8793: number;
                    // 783 obf: g._cbl
                    vertexA: number;
                    // 783 obf: g._cbm
                    vertexB: number;
                    // 783 obf: g._cbn
                    vertexC: number;
                    // 783 obf: g._phq
                    field_8794: number;
                    // 783 obf: g._phs
                    field_8796: number;
                    // 783 obf: g._phu
                    field_8797: number;
                };
                var4[var5] = {
                    field_8796: var6.field_8796,
                    field_8797: var6.field_8797
                };
            }
        }
        let var7: { field_8648: number; field_8798: number; field_8799: number | undefined; field_8650: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_8648: number; field_8798: number; field_8799: number | undefined; field_8650: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_8648: var9.field_8648,
                    field_8798: var9.field_8798,
                    field_8799: var9.field_8799,
                    field_8650: var9.field_8650
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.field_8761 !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.field_8761.length; var11++) {
                if (this.field_8761[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.field_8761[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                field_8755: this.field_8755,
                vertexCount: this.vertexCount,
                field_8756: this.field_8756,
                field_8757: new Int32Array(this.field_8757!.buffer.slice(0)),
                field_8758: new Int32Array(this.field_8758!.buffer.slice(0)),
                field_8759: new Int32Array(this.field_8759!.buffer.slice(0)),
                field_8760: this.field_8760 === undefined ? undefined : new Int32Array(this.field_8760.buffer.slice(0)),
                field_8761: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                field_8762: this.field_8762 === undefined ? undefined : new Uint16Array(this.field_8762.buffer.slice(0)),
                faceCount: this.faceCount,
                field_8763: this.field_8763 === undefined ? undefined : new Int16Array(this.field_8763.buffer.slice(0)),
                field_8764: this.field_8764 === undefined ? undefined : new Int16Array(this.field_8764.buffer.slice(0)),
                field_8765: this.field_8765 === undefined ? undefined : new Int16Array(this.field_8765.buffer.slice(0)),
                field_8766: this.field_8766 === undefined ? undefined : new Int8Array(this.field_8766.buffer.slice(0)),
                field_8767: this.field_8767 === undefined ? undefined : new Int8Array(this.field_8767.buffer.slice(0)),
                field_8768: this.field_8768,
                field_8769: this.field_8769 === undefined ? undefined : new Uint16Array(this.field_8769.buffer.slice(0)),
                field_8770: this.field_8770 === undefined ? undefined : new Uint16Array(this.field_8770.buffer.slice(0)),
                field_8771: this.field_8771 === undefined ? undefined : new Int8Array(this.field_8771.buffer.slice(0)),
                field_8772: this.field_8772,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                field_8773: this.field_8773 === undefined ? undefined : new Int32Array(this.field_8773.buffer.slice(0)),
                field_8774: this.field_8774 === undefined ? undefined : new Int16Array(this.field_8774.buffer.slice(0)),
                field_8775: this.field_8775 === undefined ? undefined : new Uint8Array(this.field_8775.buffer.slice(0)),
                field_8776: this.field_8776 === undefined ? undefined : new Uint8Array(this.field_8776.buffer.slice(0)),
                field_8777: this.field_8777 === undefined ? undefined : new Uint8Array(this.field_8777.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_8778: this.field_8778,
                field_8779: this.field_8779 === undefined ? undefined : new Int8Array(this.field_8779.buffer.slice(0)),
                field_8780: this.field_8780 === undefined ? undefined : new Int16Array(this.field_8780.buffer.slice(0)),
                field_8781: this.field_8781 === undefined ? undefined : new Int16Array(this.field_8781.buffer.slice(0)),
                field_8782: this.field_8782 === undefined ? undefined : new Int16Array(this.field_8782.buffer.slice(0)),
                field_8783: this.field_8783 === undefined ? undefined : new Int32Array(this.field_8783.buffer.slice(0)),
                field_8784: this.field_8784 === undefined ? undefined : new Int32Array(this.field_8784.buffer.slice(0)),
                field_8785: this.field_8785 === undefined ? undefined : new Int32Array(this.field_8785.buffer.slice(0)),
                field_8786: this.field_8786 === undefined ? undefined : new Int8Array(this.field_8786.buffer.slice(0)),
                field_8787: this.field_8787 === undefined ? undefined : new Int8Array(this.field_8787.buffer.slice(0)),
                field_8788: this.field_8788 === undefined ? undefined : new Int8Array(this.field_8788.buffer.slice(0)),
                field_8789: this.field_8789 === undefined ? undefined : new Int8Array(this.field_8789.buffer.slice(0)),
                field_8790: this.field_8790 === undefined ? undefined : new Int8Array(this.field_8790.buffer.slice(0)),
                field_8791: this.field_8791,
                field_8673: this.field_8673 === undefined ? undefined : new Float32Array(this.field_8673.buffer.slice(0)),
                v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
                particleEmitter: var1,
                field_8795: var4,
                billboard: var7
            }
        );
    }

    // 783 obf: g.fau._gmk
    method_6656(arg0: {
        // 783 obf: g._bhw
        method_6562: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_9425) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_6562(this.billboard[var6].field_8648);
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

    // 783 obf: g.fau.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8757![var1] += arg0[0];
            this.field_8758![var1] += arg0[1];
            this.field_8759![var1] += arg0[2];
        }
        method_7042.call(this);
    }

    // 783 obf: g.fau.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.field_8757![var3] * var2 - this.field_8758![var3] * var1) >> Trig.field_8399;
                this.field_8758![var3] = (this.field_8758![var3] * var2 + this.field_8757![var3] * var1) >> Trig.field_8399;
                this.field_8757![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.field_8758![var7] * var6 + this.field_8759![var7] * var5) >> Trig.field_8399;
                this.field_8759![var7] = (this.field_8759![var7] * var6 - this.field_8758![var7] * var5) >> Trig.field_8399;
                this.field_8758![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.field_8759![var11] * var9 + this.field_8757![var11] * var10) >> Trig.field_8399;
                this.field_8759![var11] = (this.field_8759![var11] * var10 - this.field_8757![var11] * var9) >> Trig.field_8399;
                this.field_8757![var11] = var12;
            }
        }
    }

    // 783 obf: g.fau._plb
    method_6740(arg0: number): undefined;
    method_6740(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8757![var1] <<= arg0;
            this.field_8758![var1] <<= arg0;
            this.field_8759![var1] <<= arg0;
        }
        if (this.field_8778 > 0) {
            if (this.field_8783 !== undefined) {
                for (let var2 = 0; var2 < this.field_8783.length; var2++) {
                    this.field_8783[var2] <<= arg0;
                    this.field_8784![var2] <<= arg0;
                    if (this.field_8779![var2] !== 1) {
                        this.field_8785![var2] <<= arg0;
                    }
                }
            }
        }
        method_7042.call(this);
    }

    // 783 obf: g.fau.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8757![var1] *= arg0;
            this.field_8758![var1] *= arg1;
            this.field_8759![var1] *= arg2;
        }
        if (this.field_8778 > 0) {
            if (this.field_8783 !== undefined) {
                for (let var2 = 0; var2 < this.field_8783.length; var2++) {
                    this.field_8783[var2] *= arg0;
                    this.field_8784![var2] *= arg1;
                    if (this.field_8779![var2] !== 1) {
                        this.field_8785![var2] *= arg2;
                    }
                }
            }
        }
        method_7042.call(this);
    }

    // 783 obf: g.fau._plc
    method_6741(): void;
    method_6741(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_8759![var1] = -this.field_8759![var1];
        }
        const var2 = this.field_8764;
        this.field_8764 = this.field_8765;
        this.field_8765 = var2;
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
        method_7042.call(this);
    }

    // 783 obf: g.fau._ple
    method_6742(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_6742(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_8770![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.field_8770![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7042.call(this);
        }
    }

    // 783 obf: g.fau._plg
    method_6743(arg0: number, arg1: number): void;
    method_6743(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_8770![var2];
            if (var3 === arg0) {
                this.field_8770![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_7042.call(this);
        }
    }

    // 783 obf: g.fau._pli
    method_6744(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_6744(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_9425;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7042.call(this);
        }
    }

    // 783 obf: g.fau._plk
    method_6745(arg0: number): void;
    method_6745(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.field_8770![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.field_8770![var1] = (var2 & -128) | var3;
        }
        this.field_8772 = arg0;
        method_7042.call(this);
    }

    // 783 obf: g.fau._pln
    method_6746(): undefined {
        if (this.field_8760 === undefined || this.field_8761 !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.field_8756;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.field_8760[var4];
            if (var5 !== field_9422) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.field_8761 = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.field_8761[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.field_8760[var7];
            if (var8 !== field_9422) {
                this.field_8761[var8][var1[var8]++] = var7;
            }
        }
    }

    // 783 obf: g.fau._glq
    method_6580(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: g.fau.v
method_7042 = function initializeModel(this: Model): void {
    this.field_8800 = field_9421++;
};

// 783 obf: g.fau.K
method_7043 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_8641) {
        throw new Error('2762 ' + var11);
    }
    this.field_8802 = var4.g1();
    this.field_8755 = var4.g1();
    var4.setPos(arg0!.getSize() - field_9444);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.field_8778 = var4.g2();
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
    if (this.field_8778 > 0) {
        this.field_8779 = new Int8Array(this.field_8778);
        var4.setPos(field_9443);
        for (let var35 = 0; var35 < this.field_8778; var35++) {
            const var36 = (this.field_8779[var35] = var4.g1s());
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
    let var37 = field_9443 + this.field_8778;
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
    if (this.field_8755 === 14) {
        var54 = 7;
    } else if (this.field_8755 >= 15) {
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
        var64.pos = arg0!.getSize() - field_9444 - 1;
        var64.pos -= var64.g1() - 1;
        this.field_8791 = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.field_8791 * 2;
    }
    this.field_8757 = new Int32Array(this.vertexCount);
    this.field_8758 = new Int32Array(this.vertexCount);
    this.field_8759 = new Int32Array(this.vertexCount);
    this.field_8763 = new Int16Array(this.faceCount);
    this.field_8764 = new Int16Array(this.faceCount);
    this.field_8765 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.field_8760 = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.field_8766 = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.field_8767 = new Int8Array(this.faceCount);
    } else {
        this.field_8768 = var20;
    }
    if (var21) {
        this.field_8771 = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.field_8773 = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.field_8778 > 0 || this.field_8791 > 0) {
            this.field_8769 = new Uint16Array(this.faceCount);
        }
    }
    this.field_8770 = new Uint16Array(this.faceCount);
    if (this.field_8778 > 0) {
        this.field_8780 = new Int16Array(this.field_8778);
        this.field_8781 = new Int16Array(this.field_8778);
        this.field_8782 = new Int16Array(this.field_8778);
        if (var33 > 0) {
            this.field_8783 = new Int32Array(this.field_8778);
            this.field_8784 = new Int32Array(this.field_8778);
            this.field_8785 = new Int32Array(this.field_8778);
            this.field_8789 = new Int8Array(this.field_8778);
            this.field_8790 = new Int8Array(this.field_8778);
            this.field_8786 = new Int8Array(this.field_8778);
        }
        if (var34 > 0) {
            this.field_8787 = new Int8Array(this.field_8778);
            this.field_8788 = new Int8Array(this.field_8778);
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
        var67 = this.field_8757[var70] = var67 + var72;
        var68 = this.field_8758[var70] = var68 + var73;
        var69 = this.field_8759[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.field_8760![var70] = var8.gSmart1or2null();
            } else {
                this.field_8760![var70] = var8.g1();
                if (this.field_8760![var70] === 255) {
                    this.field_8760![var70] = field_9422;
                }
            }
        }
    }
    if (this.field_8791 > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.field_8762 = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.field_8762[var2] = var3;
            var3 += var4.g1();
        }
        this.field_8775 = new Uint8Array(this.faceCount);
        this.field_8776 = new Uint8Array(this.faceCount);
        this.field_8777 = new Uint8Array(this.faceCount);
        this.field_8673 = new Float32Array(this.field_8791);
        this.v = new Float32Array(this.field_8791);
        for (var2 = 0; var2 < this.field_8791; ++var2) {
            this.field_8673[var2] = var5.g2s() / 4096;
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
        this.field_8770[var75] = var4.g2();
        if (var13) {
            this.field_8766![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.field_8767![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.field_8771![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.field_8773![var75] = var8.gSmart1or2null();
            } else {
                this.field_8773![var75] = var8.g1();
                if (this.field_8773![var75] === 255) {
                    this.field_8773![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.field_8769 !== undefined) {
            if (this.faceMaterials![var75] !== field_9425) {
                if (this.field_8755 >= 16) {
                    this.field_8769[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.field_8769[var75] = var10.g1() - 1;
                }
            } else {
                this.field_8769[var75] = field_9426;
            }
        }
    }
    this.field_8756 = -1;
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
            this.field_8763[var83] = var79;
            this.field_8764[var83] = var80;
            this.field_8765[var83] = var81;
            if (var79 > this.field_8756) {
                this.field_8756 = var79;
            }
            if (var80 > this.field_8756) {
                this.field_8756 = var80;
            }
            if (var81 > this.field_8756) {
                this.field_8756 = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8763[var83] = var79;
            this.field_8764[var83] = var80;
            this.field_8765[var83] = var81;
            if (var81 > this.field_8756) {
                this.field_8756 = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8763[var83] = var79;
            this.field_8764[var83] = var80;
            this.field_8765[var83] = var81;
            if (var81 > this.field_8756) {
                this.field_8756 = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_8763[var83] = var79;
            this.field_8764[var83] = var80;
            this.field_8765[var83] = var81;
            if (var81 > this.field_8756) {
                this.field_8756 = var81;
            }
        }

        if (this.field_8791 > 0) {
            if ((var84 & 8) !== 0) {
                this.field_8775![var83] = var6.g1();
                this.field_8776![var83] = var6.g1();
                this.field_8777![var83] = var6.g1();
            }
        }
    }
    this.field_8756++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.field_8778; var87++) {
        const var88 = this.field_8779![var87];
        if (var88 === 0) {
            this.field_8780![var87] = var4.g2s();
            this.field_8781![var87] = var4.g2s();
            this.field_8782![var87] = var4.g2s();
        } else {
            this.field_8780![var87] = var5.g2s();
            this.field_8781![var87] = var5.g2s();
            this.field_8782![var87] = var5.g2s();
            if (this.field_8755 < 15) {
                this.field_8783![var87] = var6.g2();
                if (this.field_8755 < 14) {
                    this.field_8784![var87] = var6.g2();
                } else {
                    this.field_8784![var87] = var6.g3();
                }
                this.field_8785![var87] = var6.g2();
            } else {
                this.field_8783![var87] = var6.g3();
                this.field_8784![var87] = var6.g3();
                this.field_8785![var87] = var6.g3();
            }
            this.field_8789![var87] = var7.g1();
            this.field_8790![var87] = var8.g1s();
            this.field_8786![var87] = var9.g1s();
            if (var88 === 2) {
                this.field_8787![var87] = var9.g1s();
                this.field_8788![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_8792: number;
                field_8794: number;
                field_8793: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.field_8767![var92];
                }
                this.particleEmitter[var90] = {
                    field_8792: var91,
                    field_8793: var92,
                    vertexA: this.field_8763[var92],
                    vertexB: this.field_8764[var92],
                    vertexC: this.field_8765[var92],
                    field_8794: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.field_8795 = new Array<{ field_8796: number; field_8797: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.field_8795[var95] = {
                    field_8796: var96,
                    field_8797: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_8648: number; field_8798: number; field_8650: number; field_8799: number | undefined }>(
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
                    field_8648: var100,
                    field_8798: var101,
                    field_8799: var1,
                    field_8650: var102
                };
            }
        }
    }
};

// 783 obf: g.fau.k
method_7044 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6706: () => number;
              field_8791: number;
              method_6649: () => number;
              method_6707: () => number;
              method_6557: () => number;
              method_6708: () => unknown;
              method_6571: () => unknown;
              method_6709: () => number;
              method_6710: () => unknown;
              method_6711: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6712: () => number | boolean;
              vertexCount: number;
              method_6642: (arg0: number) => number;
              method_6643: (arg0: number) => number;
              method_6646: (arg0: number) => number;
              method_6648: (arg0: number) => number;
              faceCount: number;
              field_8763: number[];
              field_8764: number[];
              field_8765: number[];
              field_8757: number[];
              field_8758: number[];
              field_8759: number[];
              field_8762: number[];
              field_8673: number[];
              v: number[];
              field_8760: number[];
              method_6713: (arg0: number) => number;
              method_6572: (arg0: number) => number;
              method_6714: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6565: (arg0: number) => unknown;
              field_8775: number[];
              field_8776: number[];
              field_8777: number[];
              method_6715: (arg0: number) => number;
              method_6650: (arg0: number) => number;
              method_6716: (arg0: number, arg1: number) => number;
              method_6717: (arg0: number) => number;
              method_6718: (arg0: number) => number;
              method_6719: (arg0: number) => number;
              field_8769: number[];
              method_6720: (arg0: number) => number;
              method_6721: (arg0: number) => unknown;
              method_6722: (arg0: number) => unknown;
              method_6723: (arg0: number) => unknown;
              method_6724: (arg0: number) => number;
              method_6725: (arg0: number) => number;
              method_6726: (arg0: number) => number;
              method_6727: (arg0: number) => number;
              method_6728: (arg0: number) => number;
              method_6729: (arg0: number) => number;
              method_6730: (arg0: number) => number;
              method_6731: (arg0: number) => number;
              method_6581: (arg0: unknown) => number;
              method_6582: (arg0: unknown) => number;
              method_6583: (arg0: unknown) => number;
              method_6564: (arg0: unknown) => number;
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
    this.field_8768 = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 783 obf: g._glj
            getVertexCount: () => number;

            // 783 obf: g._glw
            getFaceCount: () => number;

            // 783 obf: g._pit
            method_6706: () => number;
            // 783 obf: g._phm
            field_8791: number;

            // 783 obf: g._dmh
            method_6649: () => number;

            // 783 obf: g._pjv
            method_6707: () => number;

            // 783 obf: g._gmv
            method_6557: () => number;

            // 783 obf: g._pig
            method_6708: () => unknown;

            // 783 obf: g._gmu
            method_6571: () => unknown;

            // 783 obf: g._pik
            method_6709: () => number;

            // 783 obf: g._piq
            method_6710: () => unknown;

            // 783 obf: g._pim
            method_6711: () => unknown;

            // 783 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 783 obf: g._pis
            method_6712: () => number | boolean;
            // 783 obf: g._pff
            vertexCount: number;

            // 783 obf: g._pkb
            method_6642: (arg0: number) => number;

            // 783 obf: g._pkd
            method_6643: (arg0: number) => number;

            // 783 obf: g._pkl
            method_6646: (arg0: number) => number;

            // 783 obf: g._pkg
            method_6648: (arg0: number) => number;
            // 783 obf: g._cab
            faceCount: number;
            // 783 obf: g._pfq
            field_8763: number[];
            // 783 obf: g._pfr
            field_8764: number[];
            // 783 obf: g._pfs
            field_8765: number[];
            // 783 obf: g._pfj
            field_8757: number[];
            // 783 obf: g._pfl
            field_8758: number[];
            // 783 obf: g._pfm
            field_8759: number[];
            // 783 obf: g._pfp
            field_8762: number[];
            // 783 obf: g._gmc
            field_8673: number[];
            // 783 obf: g._gmd
            v: number[];
            // 783 obf: g._pfn
            field_8760: number[];

            // 783 obf: g._pih
            method_6713: (arg0: number) => number;

            // 783 obf: g._pii
            method_6572: (arg0: number) => number;

            // 783 obf: g._pir
            method_6714: (arg0: number) => number;

            // 783 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 783 obf: g._bib
            method_6565: (arg0: number) => unknown;
            // 783 obf: g._pgj
            field_8775: number[];
            // 783 obf: g._pgl
            field_8776: number[];
            // 783 obf: g._pgn
            field_8777: number[];

            // 783 obf: g._pio
            method_6715: (arg0: number) => number;

            // 783 obf: g._pjo
            method_6650: (arg0: number) => number;

            // 783 obf: g._pjs
            method_6716: (arg0: number, arg1: number) => number;

            // 783 obf: g._pjq
            method_6717: (arg0: number) => number;

            // 783 obf: g._pjx
            method_6718: (arg0: number) => number;

            // 783 obf: g._pjz
            method_6719: (arg0: number) => number;
            // 783 obf: g._pga
            field_8769: number[];

            // 783 obf: g._piv
            method_6720: (arg0: number) => number;

            // 783 obf: g._pix
            method_6721: (arg0: number) => unknown;

            // 783 obf: g._piy
            method_6722: (arg0: number) => unknown;

            // 783 obf: g._piz
            method_6723: (arg0: number) => unknown;

            // 783 obf: g._pja
            method_6724: (arg0: number) => number;

            // 783 obf: g._pjc
            method_6725: (arg0: number) => number;

            // 783 obf: g._pje
            method_6726: (arg0: number) => number;

            // 783 obf: g._pjk
            method_6727: (arg0: number) => number;

            // 783 obf: g._pjm
            method_6728: (arg0: number) => number;

            // 783 obf: g._pjg
            method_6729: (arg0: number) => number;

            // 783 obf: g._pji
            method_6730: (arg0: number) => number;

            // 783 obf: g._pjj
            method_6731: (arg0: number) => number;

            // 783 obf: g._gll
            method_6581: (arg0: unknown) => number;

            // 783 obf: g._gln
            method_6582: (arg0: unknown) => number;

            // 783 obf: g._glp
            method_6583: (arg0: unknown) => number;

            // 783 obf: g._bhz
            method_6564: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.field_8778 += var12.method_6706();
            this.field_8791 += var12.field_8791;
            var8 += var12.method_6649();
            var9 += var12.method_6707();
            var10 += var12.method_6557();
            var2 = +var2 | +(var12.method_6708() as number);
            if (var12.method_6571()) {
                var3 = true;
            } else {
                if (this.field_8768 === undefined) {
                    this.field_8768 = var12.method_6709();
                }
                if (this.field_8768 !== var12.method_6709()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_6710() as number);
            var5 = +var5 | +(var12.method_6711() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_6712();
        }
    }
    this.field_8757 = new Int32Array(this.vertexCount);
    this.field_8758 = new Int32Array(this.vertexCount);
    this.field_8759 = new Int32Array(this.vertexCount);
    this.field_8760 = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.field_8763 = new Int16Array(this.faceCount);
    this.field_8764 = new Int16Array(this.faceCount);
    this.field_8765 = new Int16Array(this.faceCount);
    if (var2) {
        this.field_8766 = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.field_8767 = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.field_8771 = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.field_8769 = new Uint16Array(this.faceCount);
    }
    this.field_8770 = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
        this.field_8773 = new Int32Array(this.faceCount);
    }
    this.field_8774 = new Int16Array(this.faceCount);
    if (this.field_8778 > 0) {
        this.field_8779 = new Int8Array(this.field_8778);
        this.field_8780 = new Int16Array(this.field_8778);
        this.field_8781 = new Int16Array(this.field_8778);
        this.field_8782 = new Int16Array(this.field_8778);
        this.field_8783 = new Int32Array(this.field_8778);
        this.field_8784 = new Int32Array(this.field_8778);
        this.field_8785 = new Int32Array(this.field_8778);
        this.field_8789 = new Int8Array(this.field_8778);
        this.field_8790 = new Int8Array(this.field_8778);
        this.field_8786 = new Int8Array(this.field_8778);
        this.field_8787 = new Int8Array(this.field_8778);
        this.field_8788 = new Int8Array(this.field_8778);
    }
    if (var10 > 0) {
        this.billboard = new Array<{ field_8648: number; field_8798: number; field_8650: number; field_8799: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_8792: number;
            field_8794: number;
            field_8793: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.field_8795 = new Array<{ field_8796: number; field_8797: number }>(var9);
    }
    if (this.field_8791 > 0) {
        this.field_8673 = new Float32Array(this.field_8791);
        this.v = new Float32Array(this.field_8791);
        this.field_8762 = new Uint16Array(this.vertexCount);
        this.field_8775 = new Uint8Array(this.faceCount);
        this.field_8776 = new Uint8Array(this.faceCount);
        this.field_8777 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.field_8791);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.field_8778 = 0;
    this.field_8791 = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 783 obf: g._glj
            getVertexCount: () => number;

            // 783 obf: g._glw
            getFaceCount: () => number;

            // 783 obf: g._pit
            method_6706: () => number;
            // 783 obf: g._phm
            field_8791: number;

            // 783 obf: g._dmh
            method_6649: () => number;

            // 783 obf: g._pjv
            method_6707: () => number;

            // 783 obf: g._gmv
            method_6557: () => number;

            // 783 obf: g._pig
            method_6708: () => unknown;

            // 783 obf: g._gmu
            method_6571: () => unknown;

            // 783 obf: g._pik
            method_6709: () => number;

            // 783 obf: g._piq
            method_6710: () => unknown;

            // 783 obf: g._pim
            method_6711: () => unknown;

            // 783 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 783 obf: g._pis
            method_6712: () => number | boolean;
            // 783 obf: g._pff
            vertexCount: number;

            // 783 obf: g._pkb
            method_6642: (arg0: number) => number;

            // 783 obf: g._pkd
            method_6643: (arg0: number) => number;

            // 783 obf: g._pkl
            method_6646: (arg0: number) => number;

            // 783 obf: g._pkg
            method_6648: (arg0: number) => number;
            // 783 obf: g._cab
            faceCount: number;
            // 783 obf: g._pfq
            field_8763: number[];
            // 783 obf: g._pfr
            field_8764: number[];
            // 783 obf: g._pfs
            field_8765: number[];
            // 783 obf: g._pfj
            field_8757: number[];
            // 783 obf: g._pfl
            field_8758: number[];
            // 783 obf: g._pfm
            field_8759: number[];
            // 783 obf: g._pfp
            field_8762: number[];
            // 783 obf: g._gmc
            field_8673: number[];
            // 783 obf: g._gmd
            v: number[];
            // 783 obf: g._pfn
            field_8760: number[];

            // 783 obf: g._pih
            method_6713: (arg0: number) => number;

            // 783 obf: g._pii
            method_6572: (arg0: number) => number;

            // 783 obf: g._pir
            method_6714: (arg0: number) => number;

            // 783 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 783 obf: g._bib
            method_6565: (arg0: number) => unknown;
            // 783 obf: g._pgj
            field_8775: number[];
            // 783 obf: g._pgl
            field_8776: number[];
            // 783 obf: g._pgn
            field_8777: number[];

            // 783 obf: g._pio
            method_6715: (arg0: number) => number;

            // 783 obf: g._pjo
            method_6650: (arg0: number) => number;

            // 783 obf: g._pjs
            method_6716: (arg0: number, arg1: number) => number;

            // 783 obf: g._pjq
            method_6717: (arg0: number) => number;

            // 783 obf: g._pjx
            method_6718: (arg0: number) => number;

            // 783 obf: g._pjz
            method_6719: (arg0: number) => number;
            // 783 obf: g._pga
            field_8769: number[];

            // 783 obf: g._piv
            method_6720: (arg0: number) => number;

            // 783 obf: g._pix
            method_6721: (arg0: number) => unknown;

            // 783 obf: g._piy
            method_6722: (arg0: number) => unknown;

            // 783 obf: g._piz
            method_6723: (arg0: number) => unknown;

            // 783 obf: g._pja
            method_6724: (arg0: number) => number;

            // 783 obf: g._pjc
            method_6725: (arg0: number) => number;

            // 783 obf: g._pje
            method_6726: (arg0: number) => number;

            // 783 obf: g._pjk
            method_6727: (arg0: number) => number;

            // 783 obf: g._pjm
            method_6728: (arg0: number) => number;

            // 783 obf: g._pjg
            method_6729: (arg0: number) => number;

            // 783 obf: g._pji
            method_6730: (arg0: number) => number;

            // 783 obf: g._pjj
            method_6731: (arg0: number) => number;

            // 783 obf: g._gll
            method_6581: (arg0: unknown) => number;

            // 783 obf: g._gln
            method_6582: (arg0: unknown) => number;

            // 783 obf: g._glp
            method_6583: (arg0: unknown) => number;

            // 783 obf: g._bhz
            method_6564: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_6557();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_8648: var20.method_6642(var23),
                    field_8798: var20.method_6643(var23) + this.faceCount,
                    field_8799: var20.method_6646(var23),
                    field_8650: var20.method_6648(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.field_8763[var24];
                var17[1] = var20.field_8764[var24];
                var17[2] = var20.field_8765[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.field_8757[var26];
                    const var28 = var20.field_8758[var26];
                    const var29 = var20.field_8759[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.field_8757[var1] && var28 == this.field_8758[var1] && var29 == this.field_8759[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.field_8791 > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.field_8762[var26 + 1] : var20.field_8791) - var20.field_8762[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.field_8673![this.field_8791] = var20.field_8673[var20.field_8762[var26] + var31];
                            this.v![this.field_8791] = var20.v[var20.field_8762[var26] + var31];
                            var14[this.field_8791] = (var1 << 16) | (var13[var1] + var31);
                            this.field_8791++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.field_8757[this.vertexCount] = var27;
                        this.field_8758[this.vertexCount] = var28;
                        this.field_8759[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.field_8760[this.vertexCount] = var20.field_8760 != null ? var20.field_8760[var26] : field_9422;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_6708()) {
                        this.field_8766![this.faceCount] = var20.method_6713(var33);
                    }
                }
                if (var3) {
                    if (var20.method_6571()) {
                        this.field_8767![this.faceCount] = var20.method_6572(var33);
                    } else {
                        this.field_8767![this.faceCount] = var20.method_6709();
                    }
                }
                if (var4) {
                    if (var20.method_6710()) {
                        this.field_8771![this.faceCount] = var20.method_6714(var33);
                    } else {
                        this.field_8771![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_9425;
                    }
                }
                if (var7) {
                    if (var20.method_6712() && var20.method_6565(var33) !== undefined) {
                        this.field_8773![this.faceCount] = var20.method_6565(var33) as number;
                    } else {
                        this.field_8773![this.faceCount] = field_9423;
                    }
                }
                if (var20.field_8791 > 0) {
                    this.field_8775![this.faceCount] = var20.field_8775[var33] + var16[var20.field_8763[var33]];
                    this.field_8776![this.faceCount] = var20.field_8776[var33] + var16[var20.field_8764[var33]];
                    this.field_8777![this.faceCount] = var20.field_8777[var33] + var16[var20.field_8765[var33]];
                }
                this.field_8763[this.faceCount] = var15[var20.field_8763[var33]];
                this.field_8764[this.faceCount] = var15[var20.field_8764[var33]];
                this.field_8765[this.faceCount] = var15[var20.field_8765[var33]];
                this.field_8774[this.faceCount] = var19;
                this.field_8770[this.faceCount] = var20.method_6715(var33);
                this.faceCount++;
            }
            const var34 = var20.method_6649();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_8792: number; field_8794: number; field_8793: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_8792: number; vertexA: number; vertexB: number; vertexC: number; field_8794: number }) = {
                    field_8792: var20.method_6650(var35),
                    vertexA: var15[var20.method_6716(var35, 0)],
                    vertexB: var15[var20.method_6716(var35, 1)],
                    vertexC: var15[var20.method_6716(var35, 2)],
                    field_8794: var20.method_6717(var35)
                };
                var8++;
            }
            const var36 = var20.method_6707();
            for (let var37 = 0; var37 < var36; var37++) {
                this.field_8795![var9] = {
                    field_8796: var20.method_6718(var37),
                    field_8797: var15[var20.method_6719(var37)]
                };
                var9++;
            }
        }
    }
    if (this.field_8791 > 0) {
        (
            SortUtils.method_6704 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_6704
        )(var14, this.field_8673, this.v, 0, this.field_8791 - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.field_8762![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.field_8756 = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 783 obf: g._glj
            getVertexCount: () => number;

            // 783 obf: g._glw
            getFaceCount: () => number;

            // 783 obf: g._pit
            method_6706: () => number;
            // 783 obf: g._phm
            field_8791: number;

            // 783 obf: g._dmh
            method_6649: () => number;

            // 783 obf: g._pjv
            method_6707: () => number;

            // 783 obf: g._gmv
            method_6557: () => number;

            // 783 obf: g._pig
            method_6708: () => unknown;

            // 783 obf: g._gmu
            method_6571: () => unknown;

            // 783 obf: g._pik
            method_6709: () => number;

            // 783 obf: g._piq
            method_6710: () => unknown;

            // 783 obf: g._pim
            method_6711: () => unknown;

            // 783 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 783 obf: g._pis
            method_6712: () => number | boolean;
            // 783 obf: g._pff
            vertexCount: number;

            // 783 obf: g._pkb
            method_6642: (arg0: number) => number;

            // 783 obf: g._pkd
            method_6643: (arg0: number) => number;

            // 783 obf: g._pkl
            method_6646: (arg0: number) => number;

            // 783 obf: g._pkg
            method_6648: (arg0: number) => number;
            // 783 obf: g._cab
            faceCount: number;
            // 783 obf: g._pfq
            field_8763: number[];
            // 783 obf: g._pfr
            field_8764: number[];
            // 783 obf: g._pfs
            field_8765: number[];
            // 783 obf: g._pfj
            field_8757: number[];
            // 783 obf: g._pfl
            field_8758: number[];
            // 783 obf: g._pfm
            field_8759: number[];
            // 783 obf: g._pfp
            field_8762: number[];
            // 783 obf: g._gmc
            field_8673: number[];
            // 783 obf: g._gmd
            v: number[];
            // 783 obf: g._pfn
            field_8760: number[];

            // 783 obf: g._pih
            method_6713: (arg0: number) => number;

            // 783 obf: g._pii
            method_6572: (arg0: number) => number;

            // 783 obf: g._pir
            method_6714: (arg0: number) => number;

            // 783 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 783 obf: g._bib
            method_6565: (arg0: number) => unknown;
            // 783 obf: g._pgj
            field_8775: number[];
            // 783 obf: g._pgl
            field_8776: number[];
            // 783 obf: g._pgn
            field_8777: number[];

            // 783 obf: g._pio
            method_6715: (arg0: number) => number;

            // 783 obf: g._pjo
            method_6650: (arg0: number) => number;

            // 783 obf: g._pjs
            method_6716: (arg0: number, arg1: number) => number;

            // 783 obf: g._pjq
            method_6717: (arg0: number) => number;

            // 783 obf: g._pjx
            method_6718: (arg0: number) => number;

            // 783 obf: g._pjz
            method_6719: (arg0: number) => number;
            // 783 obf: g._pga
            field_8769: number[];

            // 783 obf: g._piv
            method_6720: (arg0: number) => number;

            // 783 obf: g._pix
            method_6721: (arg0: number) => unknown;

            // 783 obf: g._piy
            method_6722: (arg0: number) => unknown;

            // 783 obf: g._piz
            method_6723: (arg0: number) => unknown;

            // 783 obf: g._pja
            method_6724: (arg0: number) => number;

            // 783 obf: g._pjc
            method_6725: (arg0: number) => number;

            // 783 obf: g._pje
            method_6726: (arg0: number) => number;

            // 783 obf: g._pjk
            method_6727: (arg0: number) => number;

            // 783 obf: g._pjm
            method_6728: (arg0: number) => number;

            // 783 obf: g._pjg
            method_6729: (arg0: number) => number;

            // 783 obf: g._pji
            method_6730: (arg0: number) => number;

            // 783 obf: g._pjj
            method_6731: (arg0: number) => number;

            // 783 obf: g._gll
            method_6581: (arg0: unknown) => number;

            // 783 obf: g._gln
            method_6582: (arg0: unknown) => number;

            // 783 obf: g._glp
            method_6583: (arg0: unknown) => number;

            // 783 obf: g._bhz
            method_6564: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_6711() ? var43.field_8769[var45] : field_9426;
                    this.field_8769![var40++] = var46 !== field_9427 && var46 !== field_9426 ? var46 + this.field_8778 : var46;
                }
            }
            const var47 = var43.method_6706();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.field_8779![this.field_8778] = var43.method_6720(var48));
                if (var49 === 0) {
                    this.field_8780![this.field_8778] = method_7047.call(this, var43, var43.method_6721(var48), var42);
                    this.field_8781![this.field_8778] = method_7047.call(this, var43, var43.method_6722(var48), var42);
                    this.field_8782![this.field_8778] = method_7047.call(this, var43, var43.method_6723(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.field_8780![this.field_8778] = var43.method_6721(var48) as number;
                    this.field_8781![this.field_8778] = var43.method_6722(var48) as number;
                    this.field_8782![this.field_8778] = var43.method_6723(var48) as number;
                    this.field_8783![this.field_8778] = var43.method_6724(var48);
                    this.field_8784![this.field_8778] = var43.method_6725(var48);
                    this.field_8785![this.field_8778] = var43.method_6726(var48);
                    this.field_8789![this.field_8778] = var43.method_6727(var48);
                    this.field_8790![this.field_8778] = var43.method_6728(var48);
                    this.field_8786![this.field_8778] = var43.method_6729(var48);
                }
                if (var49 === 2) {
                    this.field_8787![this.field_8778] = var43.method_6730(var48);
                    this.field_8788![this.field_8778] = var43.method_6731(var48);
                }
                this.field_8778++;
            }
        }
    }
};

// 783 obf: g.fau.n
const method_7047 = function initializeModel(
    this: Model,
    arg0: {
        method_6581: (arg0: unknown) => number;
        method_6582: (arg0: unknown) => number;
        method_6583: (arg0: unknown) => number;
        method_6564: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_6581(arg1);
    const var2 = arg0.method_6582(arg1);
    const var3 = arg0.method_6583(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.field_8757![var4] && var2 === this.field_8758![var4] && var3 === this.field_8759![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.field_8757![this.vertexCount] = var1;
    this.field_8758![this.vertexCount] = var2;
    this.field_8759![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_6564(arg1);
    if (var5 === undefined) {
        var5 = field_9422;
    }
    this.field_8760![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 783 obf: g.fau.j
method_7045 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.field_8769 !== undefined) {
        const var2 = new Array<number>(this.field_8778);
        const var3 = new Array<number>(this.field_8778);
        const var4 = new Array<number>(this.field_8778);
        const var5 = new Array<number>(this.field_8778);
        const var6 = new Array<number>(this.field_8778);
        const var7 = new Array<number>(this.field_8778);
        for (let var8 = 0; var8 < this.field_8778; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.field_8769[var9] !== field_9427 && this.field_8769[var9] !== field_9426) {
                const var10 = this.field_8769[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.field_8763![var9];
                    } else if (var11 === 1) {
                        var1 = this.field_8764![var9];
                    } else {
                        var1 = this.field_8765![var9];
                    }

                    const var12 = this.field_8757![var1];
                    const var13 = -this.field_8758![var1];
                    const var14 = this.field_8759![var1];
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
        this.field_8803 = new Array<Float32Array>(this.field_8778);
        this.field_8804 = new Array<Float32Array>(this.field_8778);
        for (let var15 = 0; var15 < this.field_8778; var15++) {
            const var16 = this.field_8779![var15];
            if (var16 > 0) {
                this.field_8803[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.field_8783![var15];
                    if (var17 === 0) {
                        field_9436[0] = 1;
                        field_9436[2] = 1;
                    } else if (var17 > 0) {
                        field_9436[0] = 1;
                        field_9436[2] = var17 / 1024;
                    } else {
                        field_9436[2] = 1;
                        field_9436[0] = -var17 / 1024;
                    }

                    field_9436[1] = 64 / this.field_8784![var15];
                } else if (var16 === 2) {
                    field_9436[0] = 64 / this.field_8783![var15];
                    field_9436[1] = 64 / this.field_8784![var15];
                    field_9436[2] = 64 / this.field_8785![var15];
                } else {
                    field_9436[0] = this.field_8783![var15] / 1024;
                    field_9436[1] = this.field_8784![var15] / 1024;
                    field_9436[2] = this.field_8785![var15] / 1024;
                }

                const var18 = (this.field_8789![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_9440[0] = var19;
                field_9440[1] = 0;
                field_9440[2] = var20;
                field_9440[3] = 0;
                field_9440[4] = 1;
                field_9440[5] = 0;
                field_9440[6] = -var20;
                field_9440[7] = 0;
                field_9440[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.field_8781![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.field_8780![var15] * this.field_8780![var15] + this.field_8782![var15] * this.field_8782![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_9440, field_9441);
                } else {
                    if (var24 != 0) {
                        var21 = -this.field_8782![var15] / var24;
                        var22 = this.field_8780![var15] / var24;
                    }
                    field_9439[0] = var19 + var21 * var21 * var23;
                    field_9439[1] = var22 * var20;
                    field_9439[2] = var22 * var21 * var23;
                    field_9439[3] = -var22 * var20;
                    field_9439[4] = var19;
                    field_9439[5] = var21 * var20;
                    field_9439[6] = var21 * var22 * var23;
                    field_9439[7] = -var21 * var20;
                    field_9439[8] = var19 + var22 * var22 * var23;
                    field_9441[0] = field_9440[0] * field_9439[0] + field_9440[1] * field_9439[3] + field_9440[2] * field_9439[6];
                    field_9441[1] = field_9440[0] * field_9439[1] + field_9440[1] * field_9439[4] + field_9440[2] * field_9439[7];
                    field_9441[2] = field_9440[0] * field_9439[2] + field_9440[1] * field_9439[5] + field_9440[2] * field_9439[8];
                    field_9441[3] = field_9440[3] * field_9439[0] + field_9440[4] * field_9439[3] + field_9440[5] * field_9439[6];
                    field_9441[4] = field_9440[3] * field_9439[1] + field_9440[4] * field_9439[4] + field_9440[5] * field_9439[7];
                    field_9441[5] = field_9440[3] * field_9439[2] + field_9440[4] * field_9439[5] + field_9440[5] * field_9439[8];
                    field_9441[6] = field_9440[6] * field_9439[0] + field_9440[7] * field_9439[3] + field_9440[8] * field_9439[6];
                    field_9441[7] = field_9440[6] * field_9439[1] + field_9440[7] * field_9439[4] + field_9440[8] * field_9439[7];
                    field_9441[8] = field_9440[6] * field_9439[2] + field_9440[7] * field_9439[5] + field_9440[8] * field_9439[8];
                }
                field_9441[0] *= field_9436[0];
                field_9441[1] *= field_9436[0];
                field_9441[2] *= field_9436[0];
                field_9441[3] *= field_9436[1];
                field_9441[4] *= field_9436[1];
                field_9441[5] *= field_9436[1];
                field_9441[6] *= field_9436[2];
                field_9441[7] *= field_9436[2];
                field_9441[8] *= field_9436[2];
                mat3_.transpose(field_9441);
                this.field_8804[var15] = mat3_.toMat4(field_9441);
            }
        }
    }
};

// 783 obf: g.fau.E
method_7046 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_9425) {
            let var11 = field_9426;
            if (this.field_8769 !== undefined) {
                var11 = this.field_8769[var4];
            }
            if (var11 === field_9426) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_9427) {
                const var12 = this.field_8762![this.field_8763![var4]] + this.field_8775![var4];
                const var13 = this.field_8762![this.field_8764![var4]] + this.field_8776![var4];
                const var14 = this.field_8762![this.field_8765![var4]] + this.field_8777![var4];
                var5 = this.field_8673![var12];
                var6 = this.v![var12];
                var7 = this.field_8673![var13];
                var8 = this.v![var13];
                var9 = this.field_8673![var14];
                var10 = this.v![var14];
            } else {
                const var15 = this.field_8779![var11];
                if (var15 === 0) {
                    var1 = this.field_8763![var4];
                    var2 = this.field_8764![var4];
                    var3 = this.field_8765![var4];
                    const var16 = this.field_8780![var11];
                    const var17 = this.field_8781![var11];
                    const var18 = this.field_8782![var11];
                    const var19 = this.field_8757![var16];
                    const var20 = this.field_8758![var16];
                    const var21 = this.field_8759![var16];
                    const var22 = this.field_8757![var17] - var19;
                    const var23 = this.field_8758![var17] - var20;
                    const var24 = this.field_8759![var17] - var21;
                    const var25 = this.field_8757![var18] - var19;
                    const var26 = this.field_8758![var18] - var20;
                    const var27 = this.field_8759![var18] - var21;
                    const var28 = this.field_8757![var1] - var19;
                    const var29 = this.field_8758![var1] - var20;
                    const var30 = this.field_8759![var1] - var21;
                    const var31 = this.field_8757![var2] - var19;
                    const var32 = this.field_8758![var2] - var20;
                    const var33 = this.field_8759![var2] - var21;
                    const var34 = this.field_8757![var3] - var19;
                    const var35 = this.field_8758![var3] - var20;
                    const var36 = this.field_8759![var3] - var21;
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
                    var1 = this.field_8763![var4];
                    var2 = this.field_8764![var4];
                    var3 = this.field_8765![var4];
                    field_9429[0] = this.field_8757![var1];
                    field_9429[1] = -this.field_8758![var1];
                    field_9429[2] = this.field_8759![var1];
                    field_9430[0] = this.field_8757![var2];
                    field_9430[1] = -this.field_8758![var2];
                    field_9430[2] = this.field_8759![var2];
                    field_9431[0] = this.field_8757![var3];
                    field_9431[1] = -this.field_8758![var3];
                    field_9431[2] = this.field_8759![var3];
                    const var44 = this.field_8803![var11];
                    const var45 = this.field_8804![var11];
                    const var46 = this.field_8790![var11];
                    const var47 = this.field_8786![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.field_8785![var11] / 1024;
                        let var49: {
                            // 783 obf: g._gmc
                            field_8673: number;
                            // 783 obf: g._gmd
                            v: number;
                        } = method_7049(field_9429, var44, var45, var48, var46, var47);
                        var5 = var49.field_8673;
                        var6 = var49.v;
                        var49 = method_7049(field_9430, var44, var45, var48, var46, var47);
                        var7 = var49.field_8673;
                        var8 = var49.v;
                        var49 = method_7049(field_9431, var44, var45, var48, var46, var47);
                        var9 = var49.field_8673;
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
                        const var51 = this.field_8787![var11] / 256;
                        const var52 = this.field_8788![var11] / 256;
                        vec3.subtract(field_9430, field_9429, field_9432);
                        vec3.subtract(field_9431, field_9429, field_9433);
                        vec3.cross(field_9433, field_9432, field_9434);
                        mat4_.multiplyVec3(var45, field_9434, field_9435);
                        field_9436[0] = 1 / (64 / this.field_8783![var11]);
                        field_9436[1] = 1 / (64 / this.field_8784![var11]);
                        field_9436[2] = 1 / (64 / this.field_8785![var11]);
                        vec3.multiply(field_9435, field_9436);
                        const var53 = method_7050(field_9435);
                        let var54: {
                            // 783 obf: g._gmc
                            field_8673: number;
                            // 783 obf: g._gmd
                            v: number;
                        } = method_7051(field_9429, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_8673;
                        var6 = var54.v;
                        var54 = method_7051(field_9430, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_8673;
                        var8 = var54.v;
                        var54 = method_7051(field_9431, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_8673;
                        var10 = var54.v;
                    } else if (var15 === 3) {
                        let var55: {
                            // 783 obf: g._gmc
                            field_8673: number;
                            // 783 obf: g._gmd
                            v: number;
                        } = method_7048(field_9429, var44, var45, var46, var47);
                        var5 = var55.field_8673;
                        var6 = var55.v;
                        var55 = method_7048(field_9430, var44, var45, var46, var47);
                        var7 = var55.field_8673;
                        var8 = var55.v;
                        var55 = method_7048(field_9431, var44, var45, var46, var47);
                        var9 = var55.field_8673;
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

// 783 obf: g.fau.o
const method_7048 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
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
        field_8673: var1,
        v: var2
    };
};

// 783 obf: g.fau.s
const method_7049 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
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
        field_8673: var1,
        v: var2
    };
};

// 783 obf: g.fau.B
const method_7050 = (arg0: Float32Array) => {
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

// 783 obf: g.fau.l
const method_7051 = (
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
        field_8673: var1,
        v: var2
    };
};

// 783 obf: g.fau
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: Model[],
        arg2?: {
            // 783 obf: g._pfe
            field_8755: number;
            // 783 obf: g._pff
            vertexCount: number;
            // 783 obf: g._pfh
            field_8756: number;
            // 783 obf: g._pfj
            field_8757: Int32Array;
            // 783 obf: g._pfl
            field_8758: Int32Array;
            // 783 obf: g._pfm
            field_8759: Int32Array;
            // 783 obf: g._pfn
            field_8760: Int32Array | undefined;
            // 783 obf: g._pfo
            field_8761: Int32Array[];
            // 783 obf: g._nkl
            vertexSource: Int16Array | undefined;
            // 783 obf: g._pfp
            field_8762: Uint16Array | undefined;
            // 783 obf: g._cab
            faceCount: number;
            // 783 obf: g._pfq
            field_8763: Int16Array | undefined;
            // 783 obf: g._pfr
            field_8764: Int16Array | undefined;
            // 783 obf: g._pfs
            field_8765: Int16Array | undefined;
            // 783 obf: g._pfu
            field_8766: Int8Array | undefined;
            // 783 obf: g._pfw
            field_8767: Int8Array | undefined;
            // 783 obf: g._pfy
            field_8768: number | undefined;
            // 783 obf: g._pga
            field_8769: Uint16Array | undefined;
            // 783 obf: g._pgc
            field_8770: Uint16Array | undefined;
            // 783 obf: g._pge
            field_8771: Int8Array | undefined;
            // 783 obf: g._cwn
            field_8772: number;
            // 783 obf: g._pgg
            faceMaterials: Uint16Array | undefined;
            // 783 obf: g._pgh
            field_8773: Int32Array | undefined;
            // 783 obf: g._pgi
            field_8774: Int16Array | undefined;
            // 783 obf: g._pgj
            field_8775: Uint8Array | undefined;
            // 783 obf: g._pgl
            field_8776: Uint8Array | undefined;
            // 783 obf: g._pgn
            field_8777: Uint8Array | undefined;
            // 783 obf: g._pgp
            faceUVs: Float32Array | undefined;
            // 783 obf: g._pgr
            field_8778: number;
            // 783 obf: g._pgs
            field_8779: Int8Array | undefined;
            // 783 obf: g._pgt
            field_8780: Int16Array | undefined;
            // 783 obf: g._pgv
            field_8781: Int16Array | undefined;
            // 783 obf: g._pgw
            field_8782: Int16Array | undefined;
            // 783 obf: g._pgy
            field_8783: Int32Array | undefined;
            // 783 obf: g._pgz
            field_8784: Int32Array | undefined;
            // 783 obf: g._pha
            field_8785: Int32Array | undefined;
            // 783 obf: g._phc
            field_8786: Int8Array | undefined;
            // 783 obf: g._phe
            field_8787: Int8Array | undefined;
            // 783 obf: g._phg
            field_8788: Int8Array | undefined;
            // 783 obf: g._phi
            field_8789: Int8Array | undefined;
            // 783 obf: g._phj
            field_8790: Int8Array | undefined;
            // 783 obf: g._phm
            field_8791: number;
            // 783 obf: g._gmc
            field_8673: Float32Array | undefined;
            // 783 obf: g._gmd
            v: Float32Array | undefined;
            // 783 obf: g._llk
            particleEmitter: {
                field_8792: number;
                field_8793: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_8794: number;
            }[];
            // 783 obf: g._phn
            field_8795: { field_8796: number; field_8797: number }[];
            // 783 obf: g._llh
            billboard: { field_8648: number; field_8798: number; field_8799: number | undefined; field_8650: number }[];
        },
        arg3?: {
            // 783 obf: g._lpi
            g1: () => number;

            // 783 obf: g._lpl
            g2: () => number;

            // 783 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 783 obf: g._lpp
            g4: () => number;

            // 783 obf: g._lpm
            g2s: () => number;
        }
    ): Model;
    readonly prototype: Model;
};
