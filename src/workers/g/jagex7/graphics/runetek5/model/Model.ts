import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 822 obf: g.fau
export type Model = ModelImpl;
// 822 obf: g.fau.v
let method_7281: (this: Model) => void;
// 822 obf: g.fau.K
let method_7282: (this: Model, arg0: Packet | undefined) => void;
// 822 obf: g.fau.k
let method_7283: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6945: () => number;
              field_9130: number;
              method_6888: () => number;
              method_6946: () => number;
              method_6796: () => number;
              method_6947: () => unknown;
              method_6810: () => unknown;
              method_6948: () => number;
              method_6949: () => unknown;
              method_6950: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6951: () => number | boolean;
              vertexCount: number;
              method_6881: (arg0: number) => number;
              method_6882: (arg0: number) => number;
              method_6885: (arg0: number) => number;
              method_6887: (arg0: number) => number;
              faceCount: number;
              field_9102: number[];
              field_9103: number[];
              field_9104: number[];
              field_9096: number[];
              field_9097: number[];
              field_9098: number[];
              field_9101: number[];
              field_9008: number[];
              v: number[];
              field_9099: number[];
              method_6952: (arg0: number) => number;
              method_6811: (arg0: number) => number;
              method_6953: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6804: (arg0: number) => unknown;
              field_9114: number[];
              field_9115: number[];
              field_9116: number[];
              method_6954: (arg0: number) => number;
              method_6889: (arg0: number) => number;
              method_6955: (arg0: number, arg1: number) => number;
              method_6956: (arg0: number) => number;
              method_6957: (arg0: number) => number;
              method_6958: (arg0: number) => number;
              field_9108: number[];
              method_6959: (arg0: number) => number;
              method_6960: (arg0: number) => unknown;
              method_6961: (arg0: number) => unknown;
              method_6962: (arg0: number) => unknown;
              method_6963: (arg0: number) => number;
              method_6964: (arg0: number) => number;
              method_6965: (arg0: number) => number;
              method_6966: (arg0: number) => number;
              method_6967: (arg0: number) => number;
              method_6968: (arg0: number) => number;
              method_6969: (arg0: number) => number;
              method_6970: (arg0: number) => number;
              method_6820: (arg0: unknown) => number;
              method_6821: (arg0: unknown) => number;
              method_6822: (arg0: unknown) => number;
              method_6803: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 822 obf: g.fau.j
let method_7284: (this: Model) => void;
// 822 obf: g.fau.E
let method_7285: (this: Model) => void;

// 822 obf: g.fau.m
let field_9761 = 0;
// 822 obf: g.fau.A
const field_9762 = -1;
// 822 obf: g.fau.G
const field_9763 = -1;
// 822 obf: g.fau.u
const field_9764 = 65535;
// 822 obf: g.fau.D
const field_9765 = 65535;
// 822 obf: g.fau.H
const field_9766 = 65535;
// 822 obf: g.fau.r
const field_9767 = 32766;
// 822 obf: g.fau.i
const field_9768 = 65535;
// 822 obf: g.fau.h
const field_9769 = new Float32Array(3);
// 822 obf: g.fau.e
const field_9770 = new Float32Array(3);
// 822 obf: g.fau.c
const field_9771 = new Float32Array(3);
// 822 obf: g.fau.y
const field_9772 = new Float32Array(3);
// 822 obf: g.fau.x
const field_9773 = new Float32Array(3);
// 822 obf: g.fau.q
const field_9774 = new Float32Array(3);
// 822 obf: g.fau.t
const field_9775 = new Float32Array(3);
// 822 obf: g.fau.a
const field_9776 = new Float32Array(3);
// 822 obf: g.fau.d
const field_9777 = new Float32Array(3);
// 822 obf: g.fau.g
const field_9778 = new Float32Array(3);
// 822 obf: g.fau.C
const field_9779 = mat3_.create();
// 822 obf: g.fau.z
const field_9780 = mat3_.create();
// 822 obf: g.fau.b
const field_9781 = mat3_.create();
// 822 obf: g.fau.p
const field_9782 = 1;
// 822 obf: g.fau.I
const field_9783 = 3;
// 822 obf: g.fau.F
const field_9784 = 26;
// 822 obf: g.fau
class ModelImpl {
    // 822 obf: g.fau._pex
    field_9139: number;
    // 822 obf: g.fau._pez
    private readonly field_9140: number;
    // 822 obf: g.fau._pfc
    field_9141: number | undefined;
    // 822 obf: g.fau._pfe
    field_9094: number;
    // 822 obf: g.fau._pff
    vertexCount: number;
    // 822 obf: g.fau._pfh
    field_9095: number;
    // 822 obf: g.fau._pfj
    field_9096: Int32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfl
    field_9097: Int32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfm
    field_9098: Int32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfn
    field_9099: Int32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfo
    field_9100: Int32Array<ArrayBuffer>[] | undefined;
    // 822 obf: g.fau._nkl
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfp
    field_9101: Uint16Array | undefined;
    // 822 obf: g.fau._cab
    faceCount: number;
    // 822 obf: g.fau._pfq
    field_9102: Int16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfr
    field_9103: Int16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfs
    field_9104: Int16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfu
    field_9105: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfw
    field_9106: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pfy
    field_9107: number | undefined;
    // 822 obf: g.fau._pga
    field_9108: Uint16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgc
    field_9109: Uint16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pge
    field_9110: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._cwn
    field_9111: number;
    // 822 obf: g.fau._pgg
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgh
    field_9112: Int32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgi
    field_9113: Int16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgj
    field_9114: Uint8Array | undefined;
    // 822 obf: g.fau._pgl
    field_9115: Uint8Array | undefined;
    // 822 obf: g.fau._pgn
    field_9116: Uint8Array | undefined;
    // 822 obf: g.fau._pgp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgr
    field_9117: number;
    // 822 obf: g.fau._pgs
    field_9118: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgt
    field_9119: Int16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgv
    field_9120: Int16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgw
    field_9121: Int16Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgy
    field_9122: Int32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pgz
    field_9123: Int32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._pha
    field_9124: Int32Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._phc
    field_9125: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._phe
    field_9126: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._phg
    field_9127: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._phi
    field_9128: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._phj
    field_9129: Int8Array<ArrayBuffer> | undefined;
    // 822 obf: g.fau._phk
    field_9142: Float32Array[] | undefined;
    // 822 obf: g.fau._phl
    field_9143: Float32Array[] | undefined;
    // 822 obf: g.fau._phm
    field_9130: number;
    // 822 obf: g.fau._gmc
    field_9008: Float32Array | undefined;
    // 822 obf: g.fau._gmd
    v: Float32Array | undefined;
    // 822 obf: g.fau._llk
    particleEmitter:
        { field_9131: number; field_9133: number; field_9132: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 822 obf: g.fau._phn
    field_9134: { field_9135: number; field_9136: number }[] | undefined;
    // 822 obf: g.fau._llh
    billboard: { field_8983: number; field_9137: number; field_8985: number; field_9138: number | undefined }[] | undefined;

    // 822 obf: g.fau.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_6945: () => number;
            field_9130: number;
            method_6888: () => number;
            method_6946: () => number;
            method_6796: () => number;
            method_6947: () => unknown;
            method_6810: () => unknown;
            method_6948: () => number;
            method_6949: () => unknown;
            method_6950: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_6951: () => number | boolean;
            vertexCount: number;
            method_6881: (arg0: number) => number;
            method_6882: (arg0: number) => number;
            method_6885: (arg0: number) => number;
            method_6887: (arg0: number) => number;
            faceCount: number;
            field_9102: number[];
            field_9103: number[];
            field_9104: number[];
            field_9096: number[];
            field_9097: number[];
            field_9098: number[];
            field_9101: number[];
            field_9008: number[];
            v: number[];
            field_9099: number[];
            method_6952: (arg0: number) => number;
            method_6811: (arg0: number) => number;
            method_6953: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_6804: (arg0: number) => unknown;
            field_9114: number[];
            field_9115: number[];
            field_9116: number[];
            method_6954: (arg0: number) => number;
            method_6889: (arg0: number) => number;
            method_6955: (arg0: number, arg1: number) => number;
            method_6956: (arg0: number) => number;
            method_6957: (arg0: number) => number;
            method_6958: (arg0: number) => number;
            field_9108: number[];
            method_6959: (arg0: number) => number;
            method_6960: (arg0: number) => unknown;
            method_6961: (arg0: number) => unknown;
            method_6962: (arg0: number) => unknown;
            method_6963: (arg0: number) => number;
            method_6964: (arg0: number) => number;
            method_6965: (arg0: number) => number;
            method_6966: (arg0: number) => number;
            method_6967: (arg0: number) => number;
            method_6968: (arg0: number) => number;
            method_6969: (arg0: number) => number;
            method_6970: (arg0: number) => number;
            method_6820: (arg0: unknown) => number;
            method_6821: (arg0: unknown) => number;
            method_6822: (arg0: unknown) => number;
            method_6803: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 822 obf: g._pfe
            field_9094: number;
            // 822 obf: g._pff
            vertexCount: number;
            // 822 obf: g._pfh
            field_9095: number;
            // 822 obf: g._pfj
            field_9096: Int32Array<ArrayBuffer>;
            // 822 obf: g._pfl
            field_9097: Int32Array<ArrayBuffer>;
            // 822 obf: g._pfm
            field_9098: Int32Array<ArrayBuffer>;
            // 822 obf: g._pfn
            field_9099: Int32Array<ArrayBuffer> | undefined;
            // 822 obf: g._pfo
            field_9100: Int32Array<ArrayBuffer>[];
            // 822 obf: g._nkl
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pfp
            field_9101: Uint16Array | undefined;
            // 822 obf: g._cab
            faceCount: number;
            // 822 obf: g._pfq
            field_9102: Int16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pfr
            field_9103: Int16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pfs
            field_9104: Int16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pfu
            field_9105: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._pfw
            field_9106: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._pfy
            field_9107: number | undefined;
            // 822 obf: g._pga
            field_9108: Uint16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgc
            field_9109: Uint16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pge
            field_9110: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._cwn
            field_9111: number;
            // 822 obf: g._pgg
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgh
            field_9112: Int32Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgi
            field_9113: Int16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgj
            field_9114: Uint8Array | undefined;
            // 822 obf: g._pgl
            field_9115: Uint8Array | undefined;
            // 822 obf: g._pgn
            field_9116: Uint8Array | undefined;
            // 822 obf: g._pgp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgr
            field_9117: number;
            // 822 obf: g._pgs
            field_9118: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgt
            field_9119: Int16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgv
            field_9120: Int16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgw
            field_9121: Int16Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgy
            field_9122: Int32Array<ArrayBuffer> | undefined;
            // 822 obf: g._pgz
            field_9123: Int32Array<ArrayBuffer> | undefined;
            // 822 obf: g._pha
            field_9124: Int32Array<ArrayBuffer> | undefined;
            // 822 obf: g._phc
            field_9125: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._phe
            field_9126: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._phg
            field_9127: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._phi
            field_9128: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._phj
            field_9129: Int8Array<ArrayBuffer> | undefined;
            // 822 obf: g._phm
            field_9130: number;
            // 822 obf: g._gmc
            field_9008: Float32Array | undefined;
            // 822 obf: g._gmd
            v: Float32Array | undefined;
            // 822 obf: g._llk
            particleEmitter: {
                field_9131: number;
                field_9132: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9133: number;
            }[];
            // 822 obf: g._phn
            field_9134: { field_9135: number; field_9136: number }[];
            // 822 obf: g._llh
            billboard: { field_8983: number; field_9137: number; field_9138: number | undefined; field_8985: number }[];
        },
        arg3?: {
            // 822 obf: g._lpi
            g1: () => number;

            // 822 obf: g._lpl
            g2: () => number;

            // 822 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 822 obf: g._lpp
            g4: () => number;

            // 822 obf: g._lpm
            g2s: () => number;
        }
    ) {
        this.field_9139 = -1;
        this.field_9140 = HillChange.field_8976;
        this.field_9141 = undefined;
        this.field_9094 = 12;
        this.vertexCount = 0;
        this.field_9095 = 0;
        this.field_9096 = undefined;
        this.field_9097 = undefined;
        this.field_9098 = undefined;
        this.field_9099 = undefined;
        this.field_9100 = undefined;
        this.vertexSource = undefined;
        this.field_9101 = undefined;
        this.faceCount = 0;
        this.field_9102 = undefined;
        this.field_9103 = undefined;
        this.field_9104 = undefined;
        this.field_9105 = undefined;
        this.field_9106 = undefined;
        this.field_9107 = 0;
        this.field_9108 = undefined;
        this.field_9109 = undefined;
        this.field_9110 = undefined;
        this.field_9111 = 127;
        this.faceMaterials = undefined;
        this.field_9112 = undefined;
        this.field_9113 = undefined;
        this.field_9114 = undefined;
        this.field_9115 = undefined;
        this.field_9116 = undefined;
        this.faceUVs = undefined;
        this.field_9117 = 0;
        this.field_9118 = undefined;
        this.field_9119 = undefined;
        this.field_9120 = undefined;
        this.field_9121 = undefined;
        this.field_9122 = undefined;
        this.field_9123 = undefined;
        this.field_9124 = undefined;
        this.field_9125 = undefined;
        this.field_9126 = undefined;
        this.field_9127 = undefined;
        this.field_9128 = undefined;
        this.field_9129 = undefined;
        this.field_9142 = undefined;
        this.field_9143 = undefined;
        this.field_9130 = 0;
        this.field_9008 = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.field_9134 = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_7282.call(this, arg0);
            method_7284.call(this);
            method_7285.call(this);
        } else if (arg2 !== undefined) {
            this.field_9094 = arg2.field_9094;
            this.vertexCount = arg2.vertexCount;
            this.field_9095 = arg2.field_9095;
            this.field_9096 = arg2.field_9096;
            this.field_9097 = arg2.field_9097;
            this.field_9098 = arg2.field_9098;
            this.field_9099 = arg2.field_9099;
            this.field_9100 = arg2.field_9100;
            this.vertexSource = arg2.vertexSource;
            this.field_9101 = arg2.field_9101;
            this.faceCount = arg2.faceCount;
            this.field_9102 = arg2.field_9102;
            this.field_9103 = arg2.field_9103;
            this.field_9104 = arg2.field_9104;
            this.field_9105 = arg2.field_9105;
            this.field_9106 = arg2.field_9106;
            this.field_9107 = arg2.field_9107;
            this.field_9108 = arg2.field_9108;
            this.field_9109 = arg2.field_9109;
            this.field_9110 = arg2.field_9110;
            this.field_9111 = arg2.field_9111;
            this.faceMaterials = arg2.faceMaterials;
            this.field_9112 = arg2.field_9112;
            this.field_9113 = arg2.field_9113;
            this.field_9114 = arg2.field_9114;
            this.field_9115 = arg2.field_9115;
            this.field_9116 = arg2.field_9116;
            this.faceUVs = arg2.faceUVs;
            this.field_9117 = arg2.field_9117;
            this.field_9118 = arg2.field_9118;
            this.field_9119 = arg2.field_9119;
            this.field_9120 = arg2.field_9120;
            this.field_9121 = arg2.field_9121;
            this.field_9122 = arg2.field_9122;
            this.field_9123 = arg2.field_9123;
            this.field_9124 = arg2.field_9124;
            this.field_9125 = arg2.field_9125;
            this.field_9126 = arg2.field_9126;
            this.field_9127 = arg2.field_9127;
            this.field_9128 = arg2.field_9128;
            this.field_9129 = arg2.field_9129;
            this.field_9130 = arg2.field_9130;
            this.field_9008 = arg2.field_9008;
            this.v = arg2.v;
            this.particleEmitter = arg2.particleEmitter;
            this.field_9134 = arg2.field_9134;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_9140 = arg3.g1();
            this.field_9094 = arg3.g1();
            this.vertexCount = arg3.g2();
            this.field_9095 = arg3.g2();
            this.field_9096 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9096.buffer, 0, this.field_9096.buffer.byteLength);
            this.field_9097 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9097.buffer, 0, this.field_9097.buffer.byteLength);
            this.field_9098 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_9098.buffer, 0, this.field_9098.buffer.byteLength);
            this.field_9099 = this.method_6978(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.field_9100 = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.field_9100[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.field_9100[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_6978(arg3, Int16Array);
            this.field_9101 = this.method_6978(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.field_9102 = this.method_6978(arg3, Int16Array);
            this.field_9103 = this.method_6978(arg3, Int16Array);
            this.field_9104 = this.method_6978(arg3, Int16Array);
            this.field_9105 = this.method_6978(arg3, Int8Array);
            this.field_9106 = this.method_6978(arg3, Int8Array);
            this.field_9107 = arg3.g2s();
            this.field_9108 = this.method_6978(arg3, Uint16Array);
            this.field_9109 = this.method_6978(arg3, Uint16Array);
            this.field_9110 = this.method_6978(arg3, Int8Array);
            this.field_9111 = arg3.g2();
            this.faceMaterials = this.method_6978(arg3, Uint16Array);
            this.field_9112 = this.method_6978(arg3, Int32Array);
            this.field_9113 = this.method_6978(arg3, Int16Array);
            this.field_9114 = this.method_6978(arg3, Uint8Array);
            this.field_9115 = this.method_6978(arg3, Uint8Array);
            this.field_9116 = this.method_6978(arg3, Uint8Array);
            this.faceUVs = this.method_6978(arg3, Float32Array);
            this.field_9117 = arg3.g2();
            this.field_9118 = this.method_6978(arg3, Int8Array);
            this.field_9119 = this.method_6978(arg3, Int16Array);
            this.field_9120 = this.method_6978(arg3, Int16Array);
            this.field_9121 = this.method_6978(arg3, Int16Array);
            this.field_9122 = this.method_6978(arg3, Int32Array);
            this.field_9123 = this.method_6978(arg3, Int32Array);
            this.field_9124 = this.method_6978(arg3, Int32Array);
            this.field_9125 = this.method_6978(arg3, Int8Array);
            this.field_9126 = this.method_6978(arg3, Int8Array);
            this.field_9127 = this.method_6978(arg3, Int8Array);
            this.field_9128 = this.method_6978(arg3, Int8Array);
            this.field_9129 = this.method_6978(arg3, Int8Array);
            this.field_9130 = arg3.g2();
            this.field_9008 = this.method_6978(arg3, Float32Array);
            this.v = this.method_6978(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_9131: number;
                    field_9133: number;
                    field_9132: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 822 obf: g._pho
                              field_9131: number;
                              // 822 obf: g._php
                              field_9132: number;
                              // 822 obf: g._cbl
                              vertexA: number;
                              // 822 obf: g._cbm
                              vertexB: number;
                              // 822 obf: g._cbn
                              vertexC: number;
                              // 822 obf: g._phq
                              field_9133: number;
                              // 822 obf: g._phs
                              field_9135: number;
                              // 822 obf: g._phu
                              field_9136: number;
                          }
                        | { field_9131: number; field_9133: number; field_9132: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_9135: number; field_9136: number } = (this.particleEmitter[var6] = {} as {
                        // 822 obf: g._pho
                        field_9131: number;
                        // 822 obf: g._php
                        field_9132: number;
                        // 822 obf: g._cbl
                        vertexA: number;
                        // 822 obf: g._cbm
                        vertexB: number;
                        // 822 obf: g._cbn
                        vertexC: number;
                        // 822 obf: g._phq
                        field_9133: number;
                        // 822 obf: g._phs
                        field_9135: number;
                        // 822 obf: g._phu
                        field_9136: number;
                    }) as {
                        field_9131: number;
                        field_9133: number;
                        field_9132: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_9131 = arg3.g2();
                    var7.field_9132 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_9133 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.field_9134 = new Array<{ field_9135: number; field_9136: number }>(var8);
                for (let var9 = 0; var9 < this.field_9134.length; var9++) {
                    const var10:
                        | {
                              // 822 obf: g._pho
                              field_9131: number;
                              // 822 obf: g._php
                              field_9132: number;
                              // 822 obf: g._cbl
                              vertexA: number;
                              // 822 obf: g._cbm
                              vertexB: number;
                              // 822 obf: g._cbn
                              vertexC: number;
                              // 822 obf: g._phq
                              field_9133: number;
                              // 822 obf: g._phs
                              field_9135: number;
                              // 822 obf: g._phu
                              field_9136: number;
                          }
                        | { field_9131: number; field_9133: number; field_9132: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_9135: number; field_9136: number } = (this.field_9134[var9] = {} as {
                        // 822 obf: g._pho
                        field_9131: number;
                        // 822 obf: g._php
                        field_9132: number;
                        // 822 obf: g._cbl
                        vertexA: number;
                        // 822 obf: g._cbm
                        vertexB: number;
                        // 822 obf: g._cbn
                        vertexC: number;
                        // 822 obf: g._phq
                        field_9133: number;
                        // 822 obf: g._phs
                        field_9135: number;
                        // 822 obf: g._phu
                        field_9136: number;
                    }) as {
                        field_9135: number;
                        field_9136: number;
                    };
                    var10.field_9135 = arg3.g2();
                    var10.field_9136 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_8983: number; field_9137: number; field_8985: number; field_9138: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_8983: number;
                        field_9137: number;
                        field_8985: number;
                        field_9138: number | undefined;
                    });
                    var13.field_8983 = arg3.g2();
                    var13.field_9137 = arg3.g2();
                    var13.field_9138 = arg3.g2();
                    var13.field_8985 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_7283.call(this, arg1);
            method_7284.call(this);
            method_7285.call(this);
        } else {
            throw new Error('2761 ');
        }

        method_7281.call(this);
    }

    // 822 obf: g.fau._gmm
    method_6971(): number {
        return HillChange.field_8976;
    }

    // 822 obf: g.fau._phy
    method_6972(): number {
        return this.field_9094;
    }

    // 822 obf: g.fau._pia
    method_6973(): number {
        return this.field_9139;
    }

    // 822 obf: g.fau._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 822 obf: g.fau._gll
    method_6820(arg0: number): number {
        return this.field_9096![arg0];
    }

    // 822 obf: g.fau._gln
    method_6821(arg0: number): number {
        return this.field_9097![arg0];
    }

    // 822 obf: g.fau._glp
    method_6822(arg0: number): number {
        return this.field_9098![arg0];
    }

    // 822 obf: g.fau._pib
    method_6974(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.field_9096![arg0];
        arg1[1] = this.field_9097![arg0];
        arg1[2] = this.field_9098![arg0];
        return arg1;
    }

    // 822 obf: g.fau._pic
    method_6975(): boolean {
        return this.field_9099 !== undefined;
    }

    // 822 obf: g.fau._bhz
    method_6803(arg0: number): number | undefined {
        if (this.field_9099 === undefined) {
            return undefined;
        } else if (this.field_9099[arg0] === field_9762) {
            return undefined;
        } else {
            return this.field_9099[arg0];
        }
    }

    // 822 obf: g.fau._glu
    method_6893(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.field_9099 === undefined) {
            return undefined;
        } else {
            arg1[0] = this.field_9099[this.field_9102![arg0]] === field_9762 ? undefined : this.field_9099[this.field_9102![arg0]];
            arg1[1] = this.field_9099[this.field_9103![arg0]] === field_9762 ? undefined : this.field_9099[this.field_9103![arg0]];
            arg1[2] = this.field_9099[this.field_9104![arg0]] === field_9762 ? undefined : this.field_9099[this.field_9104![arg0]];
            return arg1;
        }
    }

    // 822 obf: g.fau._pie
    method_6976(arg0: number): Int32Array {
        return this.field_9100![arg0];
    }

    // 822 obf: g.fau._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 822 obf: g.fau._glx
    method_6818(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.field_9102![arg0];
        } else if (arg1 === 1) {
            var1 = this.field_9103![arg0];
        } else if (arg1 === 2) {
            var1 = this.field_9104![arg0];
        }

        if (var1 === field_9768) {
            var1 = undefined;
        }
        return var1;
    }

    // 822 obf: g.fau._glz
    method_6816(arg0: number): Float32Array {
        const var1 = this.field_9102![arg0];
        const var2 = this.field_9104![arg0];
        const var3 = this.field_9103![arg0];
        const var4 = this.field_9096![var1];
        const var5 = this.field_9097![var1];
        const var6 = this.field_9098![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.field_9096![var2];
        var7[1] = var5 - this.field_9097![var2];
        var7[2] = var6 - this.field_9098![var2];
        field_9778[0] = var4 - this.field_9096![var3];
        field_9778[1] = var5 - this.field_9097![var3];
        field_9778[2] = var6 - this.field_9098![var3];
        const var8 = var7;
        vec3.cross(var8, field_9778);
        vec3.normalize(var8);
        return var8;
    }

    // 822 obf: g.fau._pig
    method_6947(): boolean {
        return this.field_9105 !== undefined;
    }

    // 822 obf: g.fau._pih
    method_6952(arg0: number): number {
        return this.field_9105![arg0];
    }

    // 822 obf: g.fau._gmq
    method_6813(arg0: number): boolean {
        if (this.field_9105 === undefined) {
            return false;
        } else if (this.field_9105[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: g.fau._gmp
    method_6815(arg0: number): boolean {
        if (this.field_9105 === undefined) {
            return false;
        } else if (this.field_9105[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: g.fau._gmu
    method_6810(): boolean {
        return this.field_9106 !== undefined;
    }

    // 822 obf: g.fau._pii
    method_6811(arg0: number): number | undefined {
        if (this.field_9106 === undefined) {
            return this.field_9107;
        } else {
            return this.field_9106[arg0];
        }
    }

    // 822 obf: g.fau._pik
    method_6948(): number | undefined {
        return this.field_9107;
    }

    // 822 obf: g.fau._pim
    method_6950(): boolean {
        return this.field_9108 !== undefined;
    }

    // 822 obf: g.fau._gms
    method_6812(arg0: number): number | undefined {
        if (this.field_9108 !== undefined) {
            if (this.field_9108[arg0] === field_9767 || this.field_9108[arg0] === field_9766) {
                return undefined;
            } else {
                return this.field_9108[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 822 obf: g.fau._pio
    method_6954(arg0: number): number {
        return this.field_9109![arg0];
    }

    // 822 obf: g.fau._piq
    method_6949(): boolean {
        return this.field_9110 !== undefined;
    }

    // 822 obf: g.fau._pir
    method_6953(arg0: number): number {
        return this.field_9110![arg0];
    }

    // 822 obf: g.fau._gmo
    method_6814(
        arg0: number,
        arg1?: {
            // 822 obf: g._dwl
            getSaturation: () => number;

            // 822 obf: g._dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.field_9109![arg0];
        let var2 = ColourUtils.method_6708(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.field_9111, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.field_9110 !== undefined) {
            var3 |= 255 - this.field_9110[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 822 obf: g.fau._gls
    method_6894(arg0: number): boolean {
        if (this.field_9110 === undefined) {
            return false;
        } else {
            return this.field_9110[arg0] !== 0;
        }
    }

    // 822 obf: g.fau._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 822 obf: g.fau._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 822 obf: g.fau._pis
    method_6951(): boolean {
        return this.field_9112 !== undefined;
    }

    // 822 obf: g.fau._bib
    method_6804(arg0: number): number | undefined {
        if (this.field_9112 !== undefined) {
            if (this.field_9112[arg0] === field_9763) {
                return undefined;
            } else {
                return this.field_9112[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 822 obf: g.fau._gmb
    method_6817(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 822 obf: g.fau._pit
    method_6945(): number {
        return this.field_9117;
    }

    // 822 obf: g.fau._piv
    method_6959(arg0: number): number {
        return this.field_9118![arg0];
    }

    // 822 obf: g.fau._pix
    method_6960(arg0: number): number {
        return this.field_9119![arg0];
    }

    // 822 obf: g.fau._piy
    method_6961(arg0: number): number {
        return this.field_9120![arg0];
    }

    // 822 obf: g.fau._piz
    method_6962(arg0: number): number {
        return this.field_9121![arg0];
    }

    // 822 obf: g.fau._pja
    method_6963(arg0: number): number {
        return this.field_9122![arg0];
    }

    // 822 obf: g.fau._pjc
    method_6964(arg0: number): number {
        return this.field_9123![arg0];
    }

    // 822 obf: g.fau._pje
    method_6965(arg0: number): number {
        return this.field_9124![arg0];
    }

    // 822 obf: g.fau._pjg
    method_6968(arg0: number): number {
        return this.field_9125![arg0];
    }

    // 822 obf: g.fau._pji
    method_6969(arg0: number): number {
        return this.field_9126![arg0];
    }

    // 822 obf: g.fau._pjj
    method_6970(arg0: number): number {
        return this.field_9127![arg0];
    }

    // 822 obf: g.fau._pjk
    method_6966(arg0: number): number {
        return this.field_9128![arg0];
    }

    // 822 obf: g.fau._pjm
    method_6967(arg0: number): number {
        return this.field_9129![arg0];
    }

    // 822 obf: g.fau._dmh
    method_6888(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 822 obf: g.fau._pjo
    method_6889(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9131;
    }

    // 822 obf: g.fau._pjq
    method_6956(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9133;
    }

    // 822 obf: g.fau._pjr
    method_6890(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_9132;
    }

    // 822 obf: g.fau._pjs
    method_6955(arg0: number, arg1: number): number | undefined {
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

    // 822 obf: g.fau._pjt
    method_6891(arg0: number, arg1: number): Float32Array | undefined {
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

            return new Float32Array([this.field_9096![var1!], this.field_9097![var1!], this.field_9098![var1!]]);
        }
    }

    // 822 obf: g.fau._pju
    method_6892(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.field_9099 === undefined) {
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

            if (this.field_9099[var1!] === field_9762) {
                return undefined;
            }
            return this.field_9099[var1!];
        }
    }

    // 822 obf: g.fau._pjv
    method_6946(): number {
        if (this.field_9134 === undefined) {
            return 0;
        } else {
            return this.field_9134.length;
        }
    }

    // 822 obf: g.fau._pjx
    method_6957(arg0: number): number | undefined {
        return this.field_9134?.[arg0].field_9135;
    }

    // 822 obf: g.fau._pjz
    method_6958(arg0: number): number | undefined {
        return this.field_9134?.[arg0].field_9136;
    }

    // 822 obf: g.fau._gmv
    method_6796(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 822 obf: g.fau._pkb
    method_6881(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8983;
    }

    // 822 obf: g.fau._pkd
    method_6882(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9137;
    }

    // 822 obf: g.fau._pkf
    method_6886(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_9137;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.field_9102![var1];
            } else if (arg1 === 1) {
                var2 = this.field_9103![var1];
            } else if (arg1 === 2) {
                var2 = this.field_9104![var1];
            }

            return new Float32Array([this.field_9096![var2!], this.field_9097![var2!], this.field_9098![var2!]]);
        }
    }

    // 822 obf: g.fau._pkg
    method_6887(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_8985;
    }

    // 822 obf: g.fau._pki
    method_6883(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_9099 === undefined) {
            return undefined;
        }
        const var1 = this.field_9099[this.field_9102![this.billboard[arg0].field_9137]];
        if (var1 === field_9762) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 822 obf: g.fau._pkk
    method_6884(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_9112 === undefined) {
            return undefined;
        } else {
            const var1 = this.field_9112[this.billboard[arg0].field_9137];
            if (var1 === field_9763) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 822 obf: g.fau._pkl
    method_6885(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_9138;
    }

    // 822 obf: g.fau._rv
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_9094: number;
        vertexCount: number;
        field_9095: number;
        field_9096: Int32Array | undefined;
        field_9097: Int32Array | undefined;
        field_9098: Int32Array | undefined;
        field_9099: Int32Array | undefined;
        field_9100: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_9101: Uint16Array | undefined;
        faceCount: number;
        field_9102: Int16Array | undefined;
        field_9103: Int16Array | undefined;
        field_9104: Int16Array | undefined;
        field_9105: Int8Array | undefined;
        field_9106: Int8Array | undefined;
        field_9107: number | undefined;
        field_9108: Uint16Array | undefined;
        field_9109: Uint16Array | undefined;
        field_9110: Int8Array | undefined;
        field_9111: number;
        faceMaterials: Uint16Array | undefined;
        field_9112: Int32Array | undefined;
        field_9113: Int16Array | undefined;
        field_9114: Uint8Array | undefined;
        field_9115: Uint8Array | undefined;
        field_9116: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_9117: number;
        field_9118: Int8Array | undefined;
        field_9119: Int16Array | undefined;
        field_9120: Int16Array | undefined;
        field_9121: Int16Array | undefined;
        field_9122: Int32Array | undefined;
        field_9123: Int32Array | undefined;
        field_9124: Int32Array | undefined;
        field_9125: Int8Array | undefined;
        field_9126: Int8Array | undefined;
        field_9127: Int8Array | undefined;
        field_9128: Int8Array | undefined;
        field_9129: Int8Array | undefined;
        field_9130: number;
        field_9008: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_9131: number; field_9133: number; field_9132: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_9134: { field_9135: number; field_9136: number }[] | undefined;
        billboard: { field_8983: number; field_9137: number; field_8985: number; field_9138: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_9094: number;
        vertexCount: number;
        field_9095: number;
        field_9096: Int32Array | undefined;
        field_9097: Int32Array | undefined;
        field_9098: Int32Array | undefined;
        field_9099: Int32Array | undefined;
        field_9100: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_9101: Uint16Array | undefined;
        faceCount: number;
        field_9102: Int16Array | undefined;
        field_9103: Int16Array | undefined;
        field_9104: Int16Array | undefined;
        field_9105: Int8Array | undefined;
        field_9106: Int8Array | undefined;
        field_9107: number | undefined;
        field_9108: Uint16Array | undefined;
        field_9109: Uint16Array | undefined;
        field_9110: Int8Array | undefined;
        field_9111: number;
        faceMaterials: Uint16Array | undefined;
        field_9112: Int32Array | undefined;
        field_9113: Int16Array | undefined;
        field_9114: Uint8Array | undefined;
        field_9115: Uint8Array | undefined;
        field_9116: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_9117: number;
        field_9118: Int8Array | undefined;
        field_9119: Int16Array | undefined;
        field_9120: Int16Array | undefined;
        field_9121: Int16Array | undefined;
        field_9122: Int32Array | undefined;
        field_9123: Int32Array | undefined;
        field_9124: Int32Array | undefined;
        field_9125: Int8Array | undefined;
        field_9126: Int8Array | undefined;
        field_9127: Int8Array | undefined;
        field_9128: Int8Array | undefined;
        field_9129: Int8Array | undefined;
        field_9130: number;
        field_9008: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_9131: number; field_9133: number; field_9132: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_9134: { field_9135: number; field_9136: number }[] | undefined;
        billboard: { field_8983: number; field_9137: number; field_8985: number; field_9138: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            field_9094: var1.field_9094,
            vertexCount: var1.vertexCount,
            field_9095: var1.field_9095,
            field_9096: var1.field_9096,
            field_9097: var1.field_9097,
            field_9098: var1.field_9098,
            field_9099: var1.field_9099,
            field_9100: var1.field_9100,
            vertexSource: var1.vertexSource,
            field_9101: var1.field_9101,
            faceCount: var1.faceCount,
            field_9102: var1.field_9102,
            field_9103: var1.field_9103,
            field_9104: var1.field_9104,
            field_9105: var1.field_9105,
            field_9106: var1.field_9106,
            field_9107: var1.field_9107,
            field_9108: var1.field_9108,
            field_9109: var1.field_9109,
            field_9110: var1.field_9110,
            field_9111: var1.field_9111,
            faceMaterials: var1.faceMaterials,
            field_9112: var1.field_9112,
            field_9113: var1.field_9113,
            field_9114: var1.field_9114,
            field_9115: var1.field_9115,
            field_9116: var1.field_9116,
            faceUVs: var1.faceUVs,
            field_9117: var1.field_9117,
            field_9118: var1.field_9118,
            field_9119: var1.field_9119,
            field_9120: var1.field_9120,
            field_9121: var1.field_9121,
            field_9122: var1.field_9122,
            field_9123: var1.field_9123,
            field_9124: var1.field_9124,
            field_9125: var1.field_9125,
            field_9126: var1.field_9126,
            field_9127: var1.field_9127,
            field_9128: var1.field_9128,
            field_9129: var1.field_9129,
            field_9130: var1.field_9130,
            field_9008: var1.field_9008,
            v: var1.v,
            particleEmitter: var1.particleEmitter,
            field_9134: var1.field_9134,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.field_9096!.buffer);
            arg1.push(var1.field_9097!.buffer);
            arg1.push(var1.field_9098!.buffer);
            if (var1.field_9099 !== undefined) {
                arg1.push(var1.field_9099.buffer);
            }
            if (var1.field_9100 !== undefined) {
                for (let var3 = 0; var3 < var1.field_9100.length; var3++) {
                    if (var1.field_9100[var3] !== undefined) {
                        arg1.push(var1.field_9100[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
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
            if (var1.field_9108 !== undefined) {
                arg1.push(var1.field_9108.buffer);
            }
            if (var1.field_9109 !== undefined) {
                arg1.push(var1.field_9109.buffer);
            }
            if (var1.field_9110 !== undefined) {
                arg1.push(var1.field_9110.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.field_9112 !== undefined) {
                arg1.push(var1.field_9112.buffer);
            }
            if (var1.field_9113 !== undefined) {
                arg1.push(var1.field_9113.buffer);
            }
            if (var1.field_9118 !== undefined) {
                arg1.push(var1.field_9118.buffer);
            }
            if (var1.field_9119 !== undefined) {
                arg1.push(var1.field_9119.buffer);
            }
            if (var1.field_9120 !== undefined) {
                arg1.push(var1.field_9120.buffer);
            }
            if (var1.field_9121 !== undefined) {
                arg1.push(var1.field_9121.buffer);
            }
            if (var1.field_9122 !== undefined) {
                arg1.push(var1.field_9122.buffer);
            }
            if (var1.field_9123 !== undefined) {
                arg1.push(var1.field_9123.buffer);
            }
            if (var1.field_9124 !== undefined) {
                arg1.push(var1.field_9124.buffer);
            }
            if (var1.field_9125 !== undefined) {
                arg1.push(var1.field_9125.buffer);
            }
            if (var1.field_9126 !== undefined) {
                arg1.push(var1.field_9126.buffer);
            }
            if (var1.field_9127 !== undefined) {
                arg1.push(var1.field_9127.buffer);
            }
            if (var1.field_9128 !== undefined) {
                arg1.push(var1.field_9128.buffer);
            }
            if (var1.field_9129 !== undefined) {
                arg1.push(var1.field_9129.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 822 obf: g.fau._dsf
    serializeToPacket(arg0: {
        // 822 obf: g._lhh
        p1: (arg0: number) => void;

        // 822 obf: g._lhi
        p2: (arg0: number | undefined) => void;

        // 822 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 822 obf: g._loi
        getPos: () => number;

        // 822 obf: g._loj
        setPos: (arg0: number) => void;

        // 822 obf: g._loz
        p4: (arg0: number) => void;

        // 822 obf: g.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_9140);
        arg0.p1(this.field_9094);
        arg0.p2(this.vertexCount);
        arg0.p2(this.field_9095);
        arg0.pArrayBuffer(this.field_9096!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_9097!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_9098!.buffer, 0, this.vertexCount * 4);
        this.method_6977(arg0, this.field_9099);
        if (this.field_9100 !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.field_9100.length; var3++) {
                if (this.field_9100[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.field_9100[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.field_9100[var3].buffer, 0, this.field_9100[var3].buffer.byteLength);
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
        this.method_6977(arg0, this.vertexSource);
        this.method_6977(arg0, this.field_9101);
        arg0.p2(this.faceCount);
        this.method_6977(arg0, this.field_9102);
        this.method_6977(arg0, this.field_9103);
        this.method_6977(arg0, this.field_9104);
        this.method_6977(arg0, this.field_9105);
        this.method_6977(arg0, this.field_9106);
        arg0.p2(this.field_9107);
        this.method_6977(arg0, this.field_9108);
        this.method_6977(arg0, this.field_9109);
        this.method_6977(arg0, this.field_9110);
        arg0.p2(this.field_9111);
        this.method_6977(arg0, this.faceMaterials);
        this.method_6977(arg0, this.field_9112);
        this.method_6977(arg0, this.field_9113);
        this.method_6977(arg0, this.field_9114);
        this.method_6977(arg0, this.field_9115);
        this.method_6977(arg0, this.field_9116);
        this.method_6977(arg0, this.faceUVs);
        arg0.p2(this.field_9117);
        this.method_6977(arg0, this.field_9118);
        this.method_6977(arg0, this.field_9119);
        this.method_6977(arg0, this.field_9120);
        this.method_6977(arg0, this.field_9121);
        this.method_6977(arg0, this.field_9122);
        this.method_6977(arg0, this.field_9123);
        this.method_6977(arg0, this.field_9124);
        this.method_6977(arg0, this.field_9125);
        this.method_6977(arg0, this.field_9126);
        this.method_6977(arg0, this.field_9127);
        this.method_6977(arg0, this.field_9128);
        this.method_6977(arg0, this.field_9129);
        arg0.p2(this.field_9130);
        this.method_6977(arg0, this.field_9008);
        this.method_6977(arg0, this.v);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 822 obf: g._pho
                    field_9131: number;
                    // 822 obf: g._php
                    field_9132: number;
                    // 822 obf: g._cbl
                    vertexA: number;
                    // 822 obf: g._cbm
                    vertexB: number;
                    // 822 obf: g._cbn
                    vertexC: number;
                    // 822 obf: g._phq
                    field_9133: number;
                    // 822 obf: g._phs
                    field_9135: number;
                    // 822 obf: g._phu
                    field_9136: number;
                };
                arg0.p2(var6.field_9131);
                arg0.p2(var6.field_9132);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_9133);
            }
        } else {
            arg0.p2(0);
        }
        if (this.field_9134 !== undefined) {
            arg0.p2(this.field_9134.length);
            for (let var7 = 0; var7 < this.field_9134.length; var7++) {
                const var8 = this.field_9134[var7] as {
                    // 822 obf: g._pho
                    field_9131: number;
                    // 822 obf: g._php
                    field_9132: number;
                    // 822 obf: g._cbl
                    vertexA: number;
                    // 822 obf: g._cbm
                    vertexB: number;
                    // 822 obf: g._cbn
                    vertexC: number;
                    // 822 obf: g._phq
                    field_9133: number;
                    // 822 obf: g._phs
                    field_9135: number;
                    // 822 obf: g._phu
                    field_9136: number;
                };
                arg0.p2(var8.field_9135);
                arg0.p2(var8.field_9136);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_8983);
                arg0.p2(var10.field_9137);
                arg0.p2(var10.field_9138);
                arg0.p2(var10.field_8985);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 822 obf: g.fau._pkx
    method_6977(
        arg0: {
            // 822 obf: g._lhh
            p1: (arg0: number) => void;

            // 822 obf: g._loz
            p4: (arg0: number) => void;

            // 822 obf: g._lpe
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

    // 822 obf: g.fau._pkz
    method_6978<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 822 obf: g._lpi
            g1: () => number;

            // 822 obf: g._lpp
            g4: () => number;

            // 822 obf: g._lpw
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

    // 822 obf: g.fau._pla
    clone(): Model {
        let var1:
            { field_9131: number; field_9132: number; vertexA: number; vertexB: number; vertexC: number; field_9133: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_9131: number;
                field_9132: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9133: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 822 obf: g._pho
                    field_9131: number;
                    // 822 obf: g._php
                    field_9132: number;
                    // 822 obf: g._cbl
                    vertexA: number;
                    // 822 obf: g._cbm
                    vertexB: number;
                    // 822 obf: g._cbn
                    vertexC: number;
                    // 822 obf: g._phq
                    field_9133: number;
                    // 822 obf: g._phs
                    field_9135: number;
                    // 822 obf: g._phu
                    field_9136: number;
                };
                var1[var2] = {
                    field_9131: var3.field_9131,
                    field_9132: var3.field_9132,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_9133: var3.field_9133
                };
            }
        }
        let var4: { field_9135: number; field_9136: number }[] | undefined;
        if (this.field_9134 !== undefined) {
            var4 = new Array<{ field_9135: number; field_9136: number }>(this.field_9134.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.field_9134[var5] as {
                    // 822 obf: g._pho
                    field_9131: number;
                    // 822 obf: g._php
                    field_9132: number;
                    // 822 obf: g._cbl
                    vertexA: number;
                    // 822 obf: g._cbm
                    vertexB: number;
                    // 822 obf: g._cbn
                    vertexC: number;
                    // 822 obf: g._phq
                    field_9133: number;
                    // 822 obf: g._phs
                    field_9135: number;
                    // 822 obf: g._phu
                    field_9136: number;
                };
                var4[var5] = {
                    field_9135: var6.field_9135,
                    field_9136: var6.field_9136
                };
            }
        }
        let var7: { field_8983: number; field_9137: number; field_9138: number | undefined; field_8985: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_8983: number; field_9137: number; field_9138: number | undefined; field_8985: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_8983: var9.field_8983,
                    field_9137: var9.field_9137,
                    field_9138: var9.field_9138,
                    field_8985: var9.field_8985
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.field_9100 !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.field_9100.length; var11++) {
                if (this.field_9100[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.field_9100[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                field_9094: this.field_9094,
                vertexCount: this.vertexCount,
                field_9095: this.field_9095,
                field_9096: new Int32Array(this.field_9096!.buffer.slice(0)),
                field_9097: new Int32Array(this.field_9097!.buffer.slice(0)),
                field_9098: new Int32Array(this.field_9098!.buffer.slice(0)),
                field_9099: this.field_9099 === undefined ? undefined : new Int32Array(this.field_9099.buffer.slice(0)),
                field_9100: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                field_9101: this.field_9101 === undefined ? undefined : new Uint16Array(this.field_9101.buffer.slice(0)),
                faceCount: this.faceCount,
                field_9102: this.field_9102 === undefined ? undefined : new Int16Array(this.field_9102.buffer.slice(0)),
                field_9103: this.field_9103 === undefined ? undefined : new Int16Array(this.field_9103.buffer.slice(0)),
                field_9104: this.field_9104 === undefined ? undefined : new Int16Array(this.field_9104.buffer.slice(0)),
                field_9105: this.field_9105 === undefined ? undefined : new Int8Array(this.field_9105.buffer.slice(0)),
                field_9106: this.field_9106 === undefined ? undefined : new Int8Array(this.field_9106.buffer.slice(0)),
                field_9107: this.field_9107,
                field_9108: this.field_9108 === undefined ? undefined : new Uint16Array(this.field_9108.buffer.slice(0)),
                field_9109: this.field_9109 === undefined ? undefined : new Uint16Array(this.field_9109.buffer.slice(0)),
                field_9110: this.field_9110 === undefined ? undefined : new Int8Array(this.field_9110.buffer.slice(0)),
                field_9111: this.field_9111,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                field_9112: this.field_9112 === undefined ? undefined : new Int32Array(this.field_9112.buffer.slice(0)),
                field_9113: this.field_9113 === undefined ? undefined : new Int16Array(this.field_9113.buffer.slice(0)),
                field_9114: this.field_9114 === undefined ? undefined : new Uint8Array(this.field_9114.buffer.slice(0)),
                field_9115: this.field_9115 === undefined ? undefined : new Uint8Array(this.field_9115.buffer.slice(0)),
                field_9116: this.field_9116 === undefined ? undefined : new Uint8Array(this.field_9116.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_9117: this.field_9117,
                field_9118: this.field_9118 === undefined ? undefined : new Int8Array(this.field_9118.buffer.slice(0)),
                field_9119: this.field_9119 === undefined ? undefined : new Int16Array(this.field_9119.buffer.slice(0)),
                field_9120: this.field_9120 === undefined ? undefined : new Int16Array(this.field_9120.buffer.slice(0)),
                field_9121: this.field_9121 === undefined ? undefined : new Int16Array(this.field_9121.buffer.slice(0)),
                field_9122: this.field_9122 === undefined ? undefined : new Int32Array(this.field_9122.buffer.slice(0)),
                field_9123: this.field_9123 === undefined ? undefined : new Int32Array(this.field_9123.buffer.slice(0)),
                field_9124: this.field_9124 === undefined ? undefined : new Int32Array(this.field_9124.buffer.slice(0)),
                field_9125: this.field_9125 === undefined ? undefined : new Int8Array(this.field_9125.buffer.slice(0)),
                field_9126: this.field_9126 === undefined ? undefined : new Int8Array(this.field_9126.buffer.slice(0)),
                field_9127: this.field_9127 === undefined ? undefined : new Int8Array(this.field_9127.buffer.slice(0)),
                field_9128: this.field_9128 === undefined ? undefined : new Int8Array(this.field_9128.buffer.slice(0)),
                field_9129: this.field_9129 === undefined ? undefined : new Int8Array(this.field_9129.buffer.slice(0)),
                field_9130: this.field_9130,
                field_9008: this.field_9008 === undefined ? undefined : new Float32Array(this.field_9008.buffer.slice(0)),
                v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
                particleEmitter: var1,
                field_9134: var4,
                billboard: var7
            }
        );
    }

    // 822 obf: g.fau._gmk
    method_6895(arg0: {
        // 822 obf: g._bhw
        method_6801: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_9765) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_6801(this.billboard[var6].field_8983);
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

    // 822 obf: g.fau.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9096![var1] += arg0[0];
            this.field_9097![var1] += arg0[1];
            this.field_9098![var1] += arg0[2];
        }
        method_7281.call(this);
    }

    // 822 obf: g.fau.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.field_9096![var3] * var2 - this.field_9097![var3] * var1) >> Trig.field_8734;
                this.field_9097![var3] = (this.field_9097![var3] * var2 + this.field_9096![var3] * var1) >> Trig.field_8734;
                this.field_9096![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.field_9097![var7] * var6 + this.field_9098![var7] * var5) >> Trig.field_8734;
                this.field_9098![var7] = (this.field_9098![var7] * var6 - this.field_9097![var7] * var5) >> Trig.field_8734;
                this.field_9097![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.field_9098![var11] * var9 + this.field_9096![var11] * var10) >> Trig.field_8734;
                this.field_9098![var11] = (this.field_9098![var11] * var10 - this.field_9096![var11] * var9) >> Trig.field_8734;
                this.field_9096![var11] = var12;
            }
        }
    }

    // 822 obf: g.fau._plb
    method_6979(arg0: number): undefined;
    method_6979(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9096![var1] <<= arg0;
            this.field_9097![var1] <<= arg0;
            this.field_9098![var1] <<= arg0;
        }
        if (this.field_9117 > 0) {
            if (this.field_9122 !== undefined) {
                for (let var2 = 0; var2 < this.field_9122.length; var2++) {
                    this.field_9122[var2] <<= arg0;
                    this.field_9123![var2] <<= arg0;
                    if (this.field_9118![var2] !== 1) {
                        this.field_9124![var2] <<= arg0;
                    }
                }
            }
        }
        method_7281.call(this);
    }

    // 822 obf: g.fau.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9096![var1] *= arg0;
            this.field_9097![var1] *= arg1;
            this.field_9098![var1] *= arg2;
        }
        if (this.field_9117 > 0) {
            if (this.field_9122 !== undefined) {
                for (let var2 = 0; var2 < this.field_9122.length; var2++) {
                    this.field_9122[var2] *= arg0;
                    this.field_9123![var2] *= arg1;
                    if (this.field_9118![var2] !== 1) {
                        this.field_9124![var2] *= arg2;
                    }
                }
            }
        }
        method_7281.call(this);
    }

    // 822 obf: g.fau._plc
    method_6980(): void;
    method_6980(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_9098![var1] = -this.field_9098![var1];
        }
        const var2 = this.field_9103;
        this.field_9103 = this.field_9104;
        this.field_9104 = var2;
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
        method_7281.call(this);
    }

    // 822 obf: g.fau._ple
    method_6981(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_6981(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_9109![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.field_9109![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7281.call(this);
        }
    }

    // 822 obf: g.fau._plg
    method_6982(arg0: number, arg1: number): void;
    method_6982(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_9109![var2];
            if (var3 === arg0) {
                this.field_9109![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_7281.call(this);
        }
    }

    // 822 obf: g.fau._pli
    method_6983(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_6983(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_9765;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_7281.call(this);
        }
    }

    // 822 obf: g.fau._plk
    method_6984(arg0: number): void;
    method_6984(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.field_9109![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.field_9109![var1] = (var2 & -128) | var3;
        }
        this.field_9111 = arg0;
        method_7281.call(this);
    }

    // 822 obf: g.fau._pln
    method_6985(): undefined {
        if (this.field_9099 === undefined || this.field_9100 !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.field_9095;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.field_9099[var4];
            if (var5 !== field_9762) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.field_9100 = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.field_9100[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.field_9099[var7];
            if (var8 !== field_9762) {
                this.field_9100[var8][var1[var8]++] = var7;
            }
        }
    }

    // 822 obf: g.fau._glq
    method_6819(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.fau.v
method_7281 = function initializeModel(this: Model): void {
    this.field_9139 = field_9761++;
};

// 822 obf: g.fau.K
method_7282 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_8976) {
        throw new Error('2762 ' + var11);
    }
    this.field_9141 = var4.g1();
    this.field_9094 = var4.g1();
    var4.setPos(arg0!.getSize() - field_9784);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.field_9117 = var4.g2();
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
    if (this.field_9117 > 0) {
        this.field_9118 = new Int8Array(this.field_9117);
        var4.setPos(field_9783);
        for (let var35 = 0; var35 < this.field_9117; var35++) {
            const var36 = (this.field_9118[var35] = var4.g1s());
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
    let var37 = field_9783 + this.field_9117;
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
    if (this.field_9094 === 14) {
        var54 = 7;
    } else if (this.field_9094 >= 15) {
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
        var64.pos = arg0!.getSize() - field_9784 - 1;
        var64.pos -= var64.g1() - 1;
        this.field_9130 = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.field_9130 * 2;
    }
    this.field_9096 = new Int32Array(this.vertexCount);
    this.field_9097 = new Int32Array(this.vertexCount);
    this.field_9098 = new Int32Array(this.vertexCount);
    this.field_9102 = new Int16Array(this.faceCount);
    this.field_9103 = new Int16Array(this.faceCount);
    this.field_9104 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.field_9099 = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.field_9105 = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.field_9106 = new Int8Array(this.faceCount);
    } else {
        this.field_9107 = var20;
    }
    if (var21) {
        this.field_9110 = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.field_9112 = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.field_9117 > 0 || this.field_9130 > 0) {
            this.field_9108 = new Uint16Array(this.faceCount);
        }
    }
    this.field_9109 = new Uint16Array(this.faceCount);
    if (this.field_9117 > 0) {
        this.field_9119 = new Int16Array(this.field_9117);
        this.field_9120 = new Int16Array(this.field_9117);
        this.field_9121 = new Int16Array(this.field_9117);
        if (var33 > 0) {
            this.field_9122 = new Int32Array(this.field_9117);
            this.field_9123 = new Int32Array(this.field_9117);
            this.field_9124 = new Int32Array(this.field_9117);
            this.field_9128 = new Int8Array(this.field_9117);
            this.field_9129 = new Int8Array(this.field_9117);
            this.field_9125 = new Int8Array(this.field_9117);
        }
        if (var34 > 0) {
            this.field_9126 = new Int8Array(this.field_9117);
            this.field_9127 = new Int8Array(this.field_9117);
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
        var67 = this.field_9096[var70] = var67 + var72;
        var68 = this.field_9097[var70] = var68 + var73;
        var69 = this.field_9098[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.field_9099![var70] = var8.gSmart1or2null();
            } else {
                this.field_9099![var70] = var8.g1();
                if (this.field_9099![var70] === 255) {
                    this.field_9099![var70] = field_9762;
                }
            }
        }
    }
    if (this.field_9130 > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.field_9101 = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.field_9101[var2] = var3;
            var3 += var4.g1();
        }
        this.field_9114 = new Uint8Array(this.faceCount);
        this.field_9115 = new Uint8Array(this.faceCount);
        this.field_9116 = new Uint8Array(this.faceCount);
        this.field_9008 = new Float32Array(this.field_9130);
        this.v = new Float32Array(this.field_9130);
        for (var2 = 0; var2 < this.field_9130; ++var2) {
            this.field_9008[var2] = var5.g2s() / 4096;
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
        this.field_9109[var75] = var4.g2();
        if (var13) {
            this.field_9105![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.field_9106![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.field_9110![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.field_9112![var75] = var8.gSmart1or2null();
            } else {
                this.field_9112![var75] = var8.g1();
                if (this.field_9112![var75] === 255) {
                    this.field_9112![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.field_9108 !== undefined) {
            if (this.faceMaterials![var75] !== field_9765) {
                if (this.field_9094 >= 16) {
                    this.field_9108[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.field_9108[var75] = var10.g1() - 1;
                }
            } else {
                this.field_9108[var75] = field_9766;
            }
        }
    }
    this.field_9095 = -1;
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
            this.field_9102[var83] = var79;
            this.field_9103[var83] = var80;
            this.field_9104[var83] = var81;
            if (var79 > this.field_9095) {
                this.field_9095 = var79;
            }
            if (var80 > this.field_9095) {
                this.field_9095 = var80;
            }
            if (var81 > this.field_9095) {
                this.field_9095 = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9102[var83] = var79;
            this.field_9103[var83] = var80;
            this.field_9104[var83] = var81;
            if (var81 > this.field_9095) {
                this.field_9095 = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9102[var83] = var79;
            this.field_9103[var83] = var80;
            this.field_9104[var83] = var81;
            if (var81 > this.field_9095) {
                this.field_9095 = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_9102[var83] = var79;
            this.field_9103[var83] = var80;
            this.field_9104[var83] = var81;
            if (var81 > this.field_9095) {
                this.field_9095 = var81;
            }
        }

        if (this.field_9130 > 0) {
            if ((var84 & 8) !== 0) {
                this.field_9114![var83] = var6.g1();
                this.field_9115![var83] = var6.g1();
                this.field_9116![var83] = var6.g1();
            }
        }
    }
    this.field_9095++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.field_9117; var87++) {
        const var88 = this.field_9118![var87];
        if (var88 === 0) {
            this.field_9119![var87] = var4.g2s();
            this.field_9120![var87] = var4.g2s();
            this.field_9121![var87] = var4.g2s();
        } else {
            this.field_9119![var87] = var5.g2s();
            this.field_9120![var87] = var5.g2s();
            this.field_9121![var87] = var5.g2s();
            if (this.field_9094 < 15) {
                this.field_9122![var87] = var6.g2();
                if (this.field_9094 < 14) {
                    this.field_9123![var87] = var6.g2();
                } else {
                    this.field_9123![var87] = var6.g3();
                }
                this.field_9124![var87] = var6.g2();
            } else {
                this.field_9122![var87] = var6.g3();
                this.field_9123![var87] = var6.g3();
                this.field_9124![var87] = var6.g3();
            }
            this.field_9128![var87] = var7.g1();
            this.field_9129![var87] = var8.g1s();
            this.field_9125![var87] = var9.g1s();
            if (var88 === 2) {
                this.field_9126![var87] = var9.g1s();
                this.field_9127![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_9131: number;
                field_9133: number;
                field_9132: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.field_9106![var92];
                }
                this.particleEmitter[var90] = {
                    field_9131: var91,
                    field_9132: var92,
                    vertexA: this.field_9102[var92],
                    vertexB: this.field_9103[var92],
                    vertexC: this.field_9104[var92],
                    field_9133: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.field_9134 = new Array<{ field_9135: number; field_9136: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.field_9134[var95] = {
                    field_9135: var96,
                    field_9136: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_8983: number; field_9137: number; field_8985: number; field_9138: number | undefined }>(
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
                    field_8983: var100,
                    field_9137: var101,
                    field_9138: var1,
                    field_8985: var102
                };
            }
        }
    }
};

// 822 obf: g.fau.k
method_7283 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_6945: () => number;
              field_9130: number;
              method_6888: () => number;
              method_6946: () => number;
              method_6796: () => number;
              method_6947: () => unknown;
              method_6810: () => unknown;
              method_6948: () => number;
              method_6949: () => unknown;
              method_6950: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_6951: () => number | boolean;
              vertexCount: number;
              method_6881: (arg0: number) => number;
              method_6882: (arg0: number) => number;
              method_6885: (arg0: number) => number;
              method_6887: (arg0: number) => number;
              faceCount: number;
              field_9102: number[];
              field_9103: number[];
              field_9104: number[];
              field_9096: number[];
              field_9097: number[];
              field_9098: number[];
              field_9101: number[];
              field_9008: number[];
              v: number[];
              field_9099: number[];
              method_6952: (arg0: number) => number;
              method_6811: (arg0: number) => number;
              method_6953: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_6804: (arg0: number) => unknown;
              field_9114: number[];
              field_9115: number[];
              field_9116: number[];
              method_6954: (arg0: number) => number;
              method_6889: (arg0: number) => number;
              method_6955: (arg0: number, arg1: number) => number;
              method_6956: (arg0: number) => number;
              method_6957: (arg0: number) => number;
              method_6958: (arg0: number) => number;
              field_9108: number[];
              method_6959: (arg0: number) => number;
              method_6960: (arg0: number) => unknown;
              method_6961: (arg0: number) => unknown;
              method_6962: (arg0: number) => unknown;
              method_6963: (arg0: number) => number;
              method_6964: (arg0: number) => number;
              method_6965: (arg0: number) => number;
              method_6966: (arg0: number) => number;
              method_6967: (arg0: number) => number;
              method_6968: (arg0: number) => number;
              method_6969: (arg0: number) => number;
              method_6970: (arg0: number) => number;
              method_6820: (arg0: unknown) => number;
              method_6821: (arg0: unknown) => number;
              method_6822: (arg0: unknown) => number;
              method_6803: (arg0: unknown) => number;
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
    this.field_9107 = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._pit
            method_6945: () => number;
            // 822 obf: g._phm
            field_9130: number;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjv
            method_6946: () => number;

            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pig
            method_6947: () => unknown;

            // 822 obf: g._gmu
            method_6810: () => unknown;

            // 822 obf: g._pik
            method_6948: () => number;

            // 822 obf: g._piq
            method_6949: () => unknown;

            // 822 obf: g._pim
            method_6950: () => unknown;

            // 822 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 822 obf: g._pis
            method_6951: () => number | boolean;
            // 822 obf: g._pff
            vertexCount: number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number;
            // 822 obf: g._cab
            faceCount: number;
            // 822 obf: g._pfq
            field_9102: number[];
            // 822 obf: g._pfr
            field_9103: number[];
            // 822 obf: g._pfs
            field_9104: number[];
            // 822 obf: g._pfj
            field_9096: number[];
            // 822 obf: g._pfl
            field_9097: number[];
            // 822 obf: g._pfm
            field_9098: number[];
            // 822 obf: g._pfp
            field_9101: number[];
            // 822 obf: g._gmc
            field_9008: number[];
            // 822 obf: g._gmd
            v: number[];
            // 822 obf: g._pfn
            field_9099: number[];

            // 822 obf: g._pih
            method_6952: (arg0: number) => number;

            // 822 obf: g._pii
            method_6811: (arg0: number) => number;

            // 822 obf: g._pir
            method_6953: (arg0: number) => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => unknown;
            // 822 obf: g._pgj
            field_9114: number[];
            // 822 obf: g._pgl
            field_9115: number[];
            // 822 obf: g._pgn
            field_9116: number[];

            // 822 obf: g._pio
            method_6954: (arg0: number) => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjs
            method_6955: (arg0: number, arg1: number) => number;

            // 822 obf: g._pjq
            method_6956: (arg0: number) => number;

            // 822 obf: g._pjx
            method_6957: (arg0: number) => number;

            // 822 obf: g._pjz
            method_6958: (arg0: number) => number;
            // 822 obf: g._pga
            field_9108: number[];

            // 822 obf: g._piv
            method_6959: (arg0: number) => number;

            // 822 obf: g._pix
            method_6960: (arg0: number) => unknown;

            // 822 obf: g._piy
            method_6961: (arg0: number) => unknown;

            // 822 obf: g._piz
            method_6962: (arg0: number) => unknown;

            // 822 obf: g._pja
            method_6963: (arg0: number) => number;

            // 822 obf: g._pjc
            method_6964: (arg0: number) => number;

            // 822 obf: g._pje
            method_6965: (arg0: number) => number;

            // 822 obf: g._pjk
            method_6966: (arg0: number) => number;

            // 822 obf: g._pjm
            method_6967: (arg0: number) => number;

            // 822 obf: g._pjg
            method_6968: (arg0: number) => number;

            // 822 obf: g._pji
            method_6969: (arg0: number) => number;

            // 822 obf: g._pjj
            method_6970: (arg0: number) => number;

            // 822 obf: g._gll
            method_6820: (arg0: unknown) => number;

            // 822 obf: g._gln
            method_6821: (arg0: unknown) => number;

            // 822 obf: g._glp
            method_6822: (arg0: unknown) => number;

            // 822 obf: g._bhz
            method_6803: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.field_9117 += var12.method_6945();
            this.field_9130 += var12.field_9130;
            var8 += var12.method_6888();
            var9 += var12.method_6946();
            var10 += var12.method_6796();
            var2 = +var2 | +(var12.method_6947() as number);
            if (var12.method_6810()) {
                var3 = true;
            } else {
                if (this.field_9107 === undefined) {
                    this.field_9107 = var12.method_6948();
                }
                if (this.field_9107 !== var12.method_6948()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_6949() as number);
            var5 = +var5 | +(var12.method_6950() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_6951();
        }
    }
    this.field_9096 = new Int32Array(this.vertexCount);
    this.field_9097 = new Int32Array(this.vertexCount);
    this.field_9098 = new Int32Array(this.vertexCount);
    this.field_9099 = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.field_9102 = new Int16Array(this.faceCount);
    this.field_9103 = new Int16Array(this.faceCount);
    this.field_9104 = new Int16Array(this.faceCount);
    if (var2) {
        this.field_9105 = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.field_9106 = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.field_9110 = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.field_9108 = new Uint16Array(this.faceCount);
    }
    this.field_9109 = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
        this.field_9112 = new Int32Array(this.faceCount);
    }
    this.field_9113 = new Int16Array(this.faceCount);
    if (this.field_9117 > 0) {
        this.field_9118 = new Int8Array(this.field_9117);
        this.field_9119 = new Int16Array(this.field_9117);
        this.field_9120 = new Int16Array(this.field_9117);
        this.field_9121 = new Int16Array(this.field_9117);
        this.field_9122 = new Int32Array(this.field_9117);
        this.field_9123 = new Int32Array(this.field_9117);
        this.field_9124 = new Int32Array(this.field_9117);
        this.field_9128 = new Int8Array(this.field_9117);
        this.field_9129 = new Int8Array(this.field_9117);
        this.field_9125 = new Int8Array(this.field_9117);
        this.field_9126 = new Int8Array(this.field_9117);
        this.field_9127 = new Int8Array(this.field_9117);
    }
    if (var10 > 0) {
        this.billboard = new Array<{ field_8983: number; field_9137: number; field_8985: number; field_9138: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_9131: number;
            field_9133: number;
            field_9132: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.field_9134 = new Array<{ field_9135: number; field_9136: number }>(var9);
    }
    if (this.field_9130 > 0) {
        this.field_9008 = new Float32Array(this.field_9130);
        this.v = new Float32Array(this.field_9130);
        this.field_9101 = new Uint16Array(this.vertexCount);
        this.field_9114 = new Uint8Array(this.faceCount);
        this.field_9115 = new Uint8Array(this.faceCount);
        this.field_9116 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.field_9130);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.field_9117 = 0;
    this.field_9130 = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._pit
            method_6945: () => number;
            // 822 obf: g._phm
            field_9130: number;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjv
            method_6946: () => number;

            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pig
            method_6947: () => unknown;

            // 822 obf: g._gmu
            method_6810: () => unknown;

            // 822 obf: g._pik
            method_6948: () => number;

            // 822 obf: g._piq
            method_6949: () => unknown;

            // 822 obf: g._pim
            method_6950: () => unknown;

            // 822 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 822 obf: g._pis
            method_6951: () => number | boolean;
            // 822 obf: g._pff
            vertexCount: number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number;
            // 822 obf: g._cab
            faceCount: number;
            // 822 obf: g._pfq
            field_9102: number[];
            // 822 obf: g._pfr
            field_9103: number[];
            // 822 obf: g._pfs
            field_9104: number[];
            // 822 obf: g._pfj
            field_9096: number[];
            // 822 obf: g._pfl
            field_9097: number[];
            // 822 obf: g._pfm
            field_9098: number[];
            // 822 obf: g._pfp
            field_9101: number[];
            // 822 obf: g._gmc
            field_9008: number[];
            // 822 obf: g._gmd
            v: number[];
            // 822 obf: g._pfn
            field_9099: number[];

            // 822 obf: g._pih
            method_6952: (arg0: number) => number;

            // 822 obf: g._pii
            method_6811: (arg0: number) => number;

            // 822 obf: g._pir
            method_6953: (arg0: number) => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => unknown;
            // 822 obf: g._pgj
            field_9114: number[];
            // 822 obf: g._pgl
            field_9115: number[];
            // 822 obf: g._pgn
            field_9116: number[];

            // 822 obf: g._pio
            method_6954: (arg0: number) => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjs
            method_6955: (arg0: number, arg1: number) => number;

            // 822 obf: g._pjq
            method_6956: (arg0: number) => number;

            // 822 obf: g._pjx
            method_6957: (arg0: number) => number;

            // 822 obf: g._pjz
            method_6958: (arg0: number) => number;
            // 822 obf: g._pga
            field_9108: number[];

            // 822 obf: g._piv
            method_6959: (arg0: number) => number;

            // 822 obf: g._pix
            method_6960: (arg0: number) => unknown;

            // 822 obf: g._piy
            method_6961: (arg0: number) => unknown;

            // 822 obf: g._piz
            method_6962: (arg0: number) => unknown;

            // 822 obf: g._pja
            method_6963: (arg0: number) => number;

            // 822 obf: g._pjc
            method_6964: (arg0: number) => number;

            // 822 obf: g._pje
            method_6965: (arg0: number) => number;

            // 822 obf: g._pjk
            method_6966: (arg0: number) => number;

            // 822 obf: g._pjm
            method_6967: (arg0: number) => number;

            // 822 obf: g._pjg
            method_6968: (arg0: number) => number;

            // 822 obf: g._pji
            method_6969: (arg0: number) => number;

            // 822 obf: g._pjj
            method_6970: (arg0: number) => number;

            // 822 obf: g._gll
            method_6820: (arg0: unknown) => number;

            // 822 obf: g._gln
            method_6821: (arg0: unknown) => number;

            // 822 obf: g._glp
            method_6822: (arg0: unknown) => number;

            // 822 obf: g._bhz
            method_6803: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_6796();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_8983: var20.method_6881(var23),
                    field_9137: var20.method_6882(var23) + this.faceCount,
                    field_9138: var20.method_6885(var23),
                    field_8985: var20.method_6887(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.field_9102[var24];
                var17[1] = var20.field_9103[var24];
                var17[2] = var20.field_9104[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.field_9096[var26];
                    const var28 = var20.field_9097[var26];
                    const var29 = var20.field_9098[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.field_9096[var1] && var28 == this.field_9097[var1] && var29 == this.field_9098[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.field_9130 > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.field_9101[var26 + 1] : var20.field_9130) - var20.field_9101[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.field_9008![this.field_9130] = var20.field_9008[var20.field_9101[var26] + var31];
                            this.v![this.field_9130] = var20.v[var20.field_9101[var26] + var31];
                            var14[this.field_9130] = (var1 << 16) | (var13[var1] + var31);
                            this.field_9130++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.field_9096[this.vertexCount] = var27;
                        this.field_9097[this.vertexCount] = var28;
                        this.field_9098[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.field_9099[this.vertexCount] = var20.field_9099 != null ? var20.field_9099[var26] : field_9762;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_6947()) {
                        this.field_9105![this.faceCount] = var20.method_6952(var33);
                    }
                }
                if (var3) {
                    if (var20.method_6810()) {
                        this.field_9106![this.faceCount] = var20.method_6811(var33);
                    } else {
                        this.field_9106![this.faceCount] = var20.method_6948();
                    }
                }
                if (var4) {
                    if (var20.method_6949()) {
                        this.field_9110![this.faceCount] = var20.method_6953(var33);
                    } else {
                        this.field_9110![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_9765;
                    }
                }
                if (var7) {
                    if (var20.method_6951() && var20.method_6804(var33) !== undefined) {
                        this.field_9112![this.faceCount] = var20.method_6804(var33) as number;
                    } else {
                        this.field_9112![this.faceCount] = field_9763;
                    }
                }
                if (var20.field_9130 > 0) {
                    this.field_9114![this.faceCount] = var20.field_9114[var33] + var16[var20.field_9102[var33]];
                    this.field_9115![this.faceCount] = var20.field_9115[var33] + var16[var20.field_9103[var33]];
                    this.field_9116![this.faceCount] = var20.field_9116[var33] + var16[var20.field_9104[var33]];
                }
                this.field_9102[this.faceCount] = var15[var20.field_9102[var33]];
                this.field_9103[this.faceCount] = var15[var20.field_9103[var33]];
                this.field_9104[this.faceCount] = var15[var20.field_9104[var33]];
                this.field_9113[this.faceCount] = var19;
                this.field_9109[this.faceCount] = var20.method_6954(var33);
                this.faceCount++;
            }
            const var34 = var20.method_6888();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_9131: number; field_9133: number; field_9132: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_9131: number; vertexA: number; vertexB: number; vertexC: number; field_9133: number }) = {
                    field_9131: var20.method_6889(var35),
                    vertexA: var15[var20.method_6955(var35, 0)],
                    vertexB: var15[var20.method_6955(var35, 1)],
                    vertexC: var15[var20.method_6955(var35, 2)],
                    field_9133: var20.method_6956(var35)
                };
                var8++;
            }
            const var36 = var20.method_6946();
            for (let var37 = 0; var37 < var36; var37++) {
                this.field_9134![var9] = {
                    field_9135: var20.method_6957(var37),
                    field_9136: var15[var20.method_6958(var37)]
                };
                var9++;
            }
        }
    }
    if (this.field_9130 > 0) {
        (
            SortUtils.method_6943 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_6943
        )(var14, this.field_9008, this.v, 0, this.field_9130 - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.field_9101![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.field_9095 = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 822 obf: g._glj
            getVertexCount: () => number;

            // 822 obf: g._glw
            getFaceCount: () => number;

            // 822 obf: g._pit
            method_6945: () => number;
            // 822 obf: g._phm
            field_9130: number;

            // 822 obf: g._dmh
            method_6888: () => number;

            // 822 obf: g._pjv
            method_6946: () => number;

            // 822 obf: g._gmv
            method_6796: () => number;

            // 822 obf: g._pig
            method_6947: () => unknown;

            // 822 obf: g._gmu
            method_6810: () => unknown;

            // 822 obf: g._pik
            method_6948: () => number;

            // 822 obf: g._piq
            method_6949: () => unknown;

            // 822 obf: g._pim
            method_6950: () => unknown;

            // 822 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 822 obf: g._pis
            method_6951: () => number | boolean;
            // 822 obf: g._pff
            vertexCount: number;

            // 822 obf: g._pkb
            method_6881: (arg0: number) => number;

            // 822 obf: g._pkd
            method_6882: (arg0: number) => number;

            // 822 obf: g._pkl
            method_6885: (arg0: number) => number;

            // 822 obf: g._pkg
            method_6887: (arg0: number) => number;
            // 822 obf: g._cab
            faceCount: number;
            // 822 obf: g._pfq
            field_9102: number[];
            // 822 obf: g._pfr
            field_9103: number[];
            // 822 obf: g._pfs
            field_9104: number[];
            // 822 obf: g._pfj
            field_9096: number[];
            // 822 obf: g._pfl
            field_9097: number[];
            // 822 obf: g._pfm
            field_9098: number[];
            // 822 obf: g._pfp
            field_9101: number[];
            // 822 obf: g._gmc
            field_9008: number[];
            // 822 obf: g._gmd
            v: number[];
            // 822 obf: g._pfn
            field_9099: number[];

            // 822 obf: g._pih
            method_6952: (arg0: number) => number;

            // 822 obf: g._pii
            method_6811: (arg0: number) => number;

            // 822 obf: g._pir
            method_6953: (arg0: number) => number;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 822 obf: g._bib
            method_6804: (arg0: number) => unknown;
            // 822 obf: g._pgj
            field_9114: number[];
            // 822 obf: g._pgl
            field_9115: number[];
            // 822 obf: g._pgn
            field_9116: number[];

            // 822 obf: g._pio
            method_6954: (arg0: number) => number;

            // 822 obf: g._pjo
            method_6889: (arg0: number) => number;

            // 822 obf: g._pjs
            method_6955: (arg0: number, arg1: number) => number;

            // 822 obf: g._pjq
            method_6956: (arg0: number) => number;

            // 822 obf: g._pjx
            method_6957: (arg0: number) => number;

            // 822 obf: g._pjz
            method_6958: (arg0: number) => number;
            // 822 obf: g._pga
            field_9108: number[];

            // 822 obf: g._piv
            method_6959: (arg0: number) => number;

            // 822 obf: g._pix
            method_6960: (arg0: number) => unknown;

            // 822 obf: g._piy
            method_6961: (arg0: number) => unknown;

            // 822 obf: g._piz
            method_6962: (arg0: number) => unknown;

            // 822 obf: g._pja
            method_6963: (arg0: number) => number;

            // 822 obf: g._pjc
            method_6964: (arg0: number) => number;

            // 822 obf: g._pje
            method_6965: (arg0: number) => number;

            // 822 obf: g._pjk
            method_6966: (arg0: number) => number;

            // 822 obf: g._pjm
            method_6967: (arg0: number) => number;

            // 822 obf: g._pjg
            method_6968: (arg0: number) => number;

            // 822 obf: g._pji
            method_6969: (arg0: number) => number;

            // 822 obf: g._pjj
            method_6970: (arg0: number) => number;

            // 822 obf: g._gll
            method_6820: (arg0: unknown) => number;

            // 822 obf: g._gln
            method_6821: (arg0: unknown) => number;

            // 822 obf: g._glp
            method_6822: (arg0: unknown) => number;

            // 822 obf: g._bhz
            method_6803: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_6950() ? var43.field_9108[var45] : field_9766;
                    this.field_9108![var40++] = var46 !== field_9767 && var46 !== field_9766 ? var46 + this.field_9117 : var46;
                }
            }
            const var47 = var43.method_6945();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.field_9118![this.field_9117] = var43.method_6959(var48));
                if (var49 === 0) {
                    this.field_9119![this.field_9117] = method_7286.call(this, var43, var43.method_6960(var48), var42);
                    this.field_9120![this.field_9117] = method_7286.call(this, var43, var43.method_6961(var48), var42);
                    this.field_9121![this.field_9117] = method_7286.call(this, var43, var43.method_6962(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.field_9119![this.field_9117] = var43.method_6960(var48) as number;
                    this.field_9120![this.field_9117] = var43.method_6961(var48) as number;
                    this.field_9121![this.field_9117] = var43.method_6962(var48) as number;
                    this.field_9122![this.field_9117] = var43.method_6963(var48);
                    this.field_9123![this.field_9117] = var43.method_6964(var48);
                    this.field_9124![this.field_9117] = var43.method_6965(var48);
                    this.field_9128![this.field_9117] = var43.method_6966(var48);
                    this.field_9129![this.field_9117] = var43.method_6967(var48);
                    this.field_9125![this.field_9117] = var43.method_6968(var48);
                }
                if (var49 === 2) {
                    this.field_9126![this.field_9117] = var43.method_6969(var48);
                    this.field_9127![this.field_9117] = var43.method_6970(var48);
                }
                this.field_9117++;
            }
        }
    }
};

// 822 obf: g.fau.n
const method_7286 = function initializeModel(
    this: Model,
    arg0: {
        method_6820: (arg0: unknown) => number;
        method_6821: (arg0: unknown) => number;
        method_6822: (arg0: unknown) => number;
        method_6803: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_6820(arg1);
    const var2 = arg0.method_6821(arg1);
    const var3 = arg0.method_6822(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.field_9096![var4] && var2 === this.field_9097![var4] && var3 === this.field_9098![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.field_9096![this.vertexCount] = var1;
    this.field_9097![this.vertexCount] = var2;
    this.field_9098![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_6803(arg1);
    if (var5 === undefined) {
        var5 = field_9762;
    }
    this.field_9099![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 822 obf: g.fau.j
method_7284 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.field_9108 !== undefined) {
        const var2 = new Array<number>(this.field_9117);
        const var3 = new Array<number>(this.field_9117);
        const var4 = new Array<number>(this.field_9117);
        const var5 = new Array<number>(this.field_9117);
        const var6 = new Array<number>(this.field_9117);
        const var7 = new Array<number>(this.field_9117);
        for (let var8 = 0; var8 < this.field_9117; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.field_9108[var9] !== field_9767 && this.field_9108[var9] !== field_9766) {
                const var10 = this.field_9108[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.field_9102![var9];
                    } else if (var11 === 1) {
                        var1 = this.field_9103![var9];
                    } else {
                        var1 = this.field_9104![var9];
                    }

                    const var12 = this.field_9096![var1];
                    const var13 = -this.field_9097![var1];
                    const var14 = this.field_9098![var1];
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
        this.field_9142 = new Array<Float32Array>(this.field_9117);
        this.field_9143 = new Array<Float32Array>(this.field_9117);
        for (let var15 = 0; var15 < this.field_9117; var15++) {
            const var16 = this.field_9118![var15];
            if (var16 > 0) {
                this.field_9142[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.field_9122![var15];
                    if (var17 === 0) {
                        field_9776[0] = 1;
                        field_9776[2] = 1;
                    } else if (var17 > 0) {
                        field_9776[0] = 1;
                        field_9776[2] = var17 / 1024;
                    } else {
                        field_9776[2] = 1;
                        field_9776[0] = -var17 / 1024;
                    }

                    field_9776[1] = 64 / this.field_9123![var15];
                } else if (var16 === 2) {
                    field_9776[0] = 64 / this.field_9122![var15];
                    field_9776[1] = 64 / this.field_9123![var15];
                    field_9776[2] = 64 / this.field_9124![var15];
                } else {
                    field_9776[0] = this.field_9122![var15] / 1024;
                    field_9776[1] = this.field_9123![var15] / 1024;
                    field_9776[2] = this.field_9124![var15] / 1024;
                }

                const var18 = (this.field_9128![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_9780[0] = var19;
                field_9780[1] = 0;
                field_9780[2] = var20;
                field_9780[3] = 0;
                field_9780[4] = 1;
                field_9780[5] = 0;
                field_9780[6] = -var20;
                field_9780[7] = 0;
                field_9780[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.field_9120![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.field_9119![var15] * this.field_9119![var15] + this.field_9121![var15] * this.field_9121![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_9780, field_9781);
                } else {
                    if (var24 != 0) {
                        var21 = -this.field_9121![var15] / var24;
                        var22 = this.field_9119![var15] / var24;
                    }
                    field_9779[0] = var19 + var21 * var21 * var23;
                    field_9779[1] = var22 * var20;
                    field_9779[2] = var22 * var21 * var23;
                    field_9779[3] = -var22 * var20;
                    field_9779[4] = var19;
                    field_9779[5] = var21 * var20;
                    field_9779[6] = var21 * var22 * var23;
                    field_9779[7] = -var21 * var20;
                    field_9779[8] = var19 + var22 * var22 * var23;
                    field_9781[0] = field_9780[0] * field_9779[0] + field_9780[1] * field_9779[3] + field_9780[2] * field_9779[6];
                    field_9781[1] = field_9780[0] * field_9779[1] + field_9780[1] * field_9779[4] + field_9780[2] * field_9779[7];
                    field_9781[2] = field_9780[0] * field_9779[2] + field_9780[1] * field_9779[5] + field_9780[2] * field_9779[8];
                    field_9781[3] = field_9780[3] * field_9779[0] + field_9780[4] * field_9779[3] + field_9780[5] * field_9779[6];
                    field_9781[4] = field_9780[3] * field_9779[1] + field_9780[4] * field_9779[4] + field_9780[5] * field_9779[7];
                    field_9781[5] = field_9780[3] * field_9779[2] + field_9780[4] * field_9779[5] + field_9780[5] * field_9779[8];
                    field_9781[6] = field_9780[6] * field_9779[0] + field_9780[7] * field_9779[3] + field_9780[8] * field_9779[6];
                    field_9781[7] = field_9780[6] * field_9779[1] + field_9780[7] * field_9779[4] + field_9780[8] * field_9779[7];
                    field_9781[8] = field_9780[6] * field_9779[2] + field_9780[7] * field_9779[5] + field_9780[8] * field_9779[8];
                }
                field_9781[0] *= field_9776[0];
                field_9781[1] *= field_9776[0];
                field_9781[2] *= field_9776[0];
                field_9781[3] *= field_9776[1];
                field_9781[4] *= field_9776[1];
                field_9781[5] *= field_9776[1];
                field_9781[6] *= field_9776[2];
                field_9781[7] *= field_9776[2];
                field_9781[8] *= field_9776[2];
                mat3_.transpose(field_9781);
                this.field_9143[var15] = mat3_.toMat4(field_9781);
            }
        }
    }
};

// 822 obf: g.fau.E
method_7285 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_9765) {
            let var11 = field_9766;
            if (this.field_9108 !== undefined) {
                var11 = this.field_9108[var4];
            }
            if (var11 === field_9766) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_9767) {
                const var12 = this.field_9101![this.field_9102![var4]] + this.field_9114![var4];
                const var13 = this.field_9101![this.field_9103![var4]] + this.field_9115![var4];
                const var14 = this.field_9101![this.field_9104![var4]] + this.field_9116![var4];
                var5 = this.field_9008![var12];
                var6 = this.v![var12];
                var7 = this.field_9008![var13];
                var8 = this.v![var13];
                var9 = this.field_9008![var14];
                var10 = this.v![var14];
            } else {
                const var15 = this.field_9118![var11];
                if (var15 === 0) {
                    var1 = this.field_9102![var4];
                    var2 = this.field_9103![var4];
                    var3 = this.field_9104![var4];
                    const var16 = this.field_9119![var11];
                    const var17 = this.field_9120![var11];
                    const var18 = this.field_9121![var11];
                    const var19 = this.field_9096![var16];
                    const var20 = this.field_9097![var16];
                    const var21 = this.field_9098![var16];
                    const var22 = this.field_9096![var17] - var19;
                    const var23 = this.field_9097![var17] - var20;
                    const var24 = this.field_9098![var17] - var21;
                    const var25 = this.field_9096![var18] - var19;
                    const var26 = this.field_9097![var18] - var20;
                    const var27 = this.field_9098![var18] - var21;
                    const var28 = this.field_9096![var1] - var19;
                    const var29 = this.field_9097![var1] - var20;
                    const var30 = this.field_9098![var1] - var21;
                    const var31 = this.field_9096![var2] - var19;
                    const var32 = this.field_9097![var2] - var20;
                    const var33 = this.field_9098![var2] - var21;
                    const var34 = this.field_9096![var3] - var19;
                    const var35 = this.field_9097![var3] - var20;
                    const var36 = this.field_9098![var3] - var21;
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
                    var1 = this.field_9102![var4];
                    var2 = this.field_9103![var4];
                    var3 = this.field_9104![var4];
                    field_9769[0] = this.field_9096![var1];
                    field_9769[1] = -this.field_9097![var1];
                    field_9769[2] = this.field_9098![var1];
                    field_9770[0] = this.field_9096![var2];
                    field_9770[1] = -this.field_9097![var2];
                    field_9770[2] = this.field_9098![var2];
                    field_9771[0] = this.field_9096![var3];
                    field_9771[1] = -this.field_9097![var3];
                    field_9771[2] = this.field_9098![var3];
                    const var44 = this.field_9142![var11];
                    const var45 = this.field_9143![var11];
                    const var46 = this.field_9129![var11];
                    const var47 = this.field_9125![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.field_9124![var11] / 1024;
                        let var49: {
                            // 822 obf: g._gmc
                            field_9008: number;
                            // 822 obf: g._gmd
                            v: number;
                        } = method_7288(field_9769, var44, var45, var48, var46, var47);
                        var5 = var49.field_9008;
                        var6 = var49.v;
                        var49 = method_7288(field_9770, var44, var45, var48, var46, var47);
                        var7 = var49.field_9008;
                        var8 = var49.v;
                        var49 = method_7288(field_9771, var44, var45, var48, var46, var47);
                        var9 = var49.field_9008;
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
                        const var51 = this.field_9126![var11] / 256;
                        const var52 = this.field_9127![var11] / 256;
                        vec3.subtract(field_9770, field_9769, field_9772);
                        vec3.subtract(field_9771, field_9769, field_9773);
                        vec3.cross(field_9773, field_9772, field_9774);
                        mat4_.multiplyVec3(var45, field_9774, field_9775);
                        field_9776[0] = 1 / (64 / this.field_9122![var11]);
                        field_9776[1] = 1 / (64 / this.field_9123![var11]);
                        field_9776[2] = 1 / (64 / this.field_9124![var11]);
                        vec3.multiply(field_9775, field_9776);
                        const var53 = method_7289(field_9775);
                        let var54: {
                            // 822 obf: g._gmc
                            field_9008: number;
                            // 822 obf: g._gmd
                            v: number;
                        } = method_7290(field_9769, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_9008;
                        var6 = var54.v;
                        var54 = method_7290(field_9770, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_9008;
                        var8 = var54.v;
                        var54 = method_7290(field_9771, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_9008;
                        var10 = var54.v;
                    } else if (var15 === 3) {
                        let var55: {
                            // 822 obf: g._gmc
                            field_9008: number;
                            // 822 obf: g._gmd
                            v: number;
                        } = method_7287(field_9769, var44, var45, var46, var47);
                        var5 = var55.field_9008;
                        var6 = var55.v;
                        var55 = method_7287(field_9770, var44, var45, var46, var47);
                        var7 = var55.field_9008;
                        var8 = var55.v;
                        var55 = method_7287(field_9771, var44, var45, var46, var47);
                        var9 = var55.field_9008;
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

// 822 obf: g.fau.o
const method_7287 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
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
        field_9008: var1,
        v: var2
    };
};

// 822 obf: g.fau.s
const method_7288 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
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
        field_9008: var1,
        v: var2
    };
};

// 822 obf: g.fau.B
const method_7289 = (arg0: Float32Array) => {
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

// 822 obf: g.fau.l
const method_7290 = (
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
        field_9008: var1,
        v: var2
    };
};

// 822 obf: g.fau
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: Model[],
        arg2?: {
            // 822 obf: g._pfe
            field_9094: number;
            // 822 obf: g._pff
            vertexCount: number;
            // 822 obf: g._pfh
            field_9095: number;
            // 822 obf: g._pfj
            field_9096: Int32Array;
            // 822 obf: g._pfl
            field_9097: Int32Array;
            // 822 obf: g._pfm
            field_9098: Int32Array;
            // 822 obf: g._pfn
            field_9099: Int32Array | undefined;
            // 822 obf: g._pfo
            field_9100: Int32Array[];
            // 822 obf: g._nkl
            vertexSource: Int16Array | undefined;
            // 822 obf: g._pfp
            field_9101: Uint16Array | undefined;
            // 822 obf: g._cab
            faceCount: number;
            // 822 obf: g._pfq
            field_9102: Int16Array | undefined;
            // 822 obf: g._pfr
            field_9103: Int16Array | undefined;
            // 822 obf: g._pfs
            field_9104: Int16Array | undefined;
            // 822 obf: g._pfu
            field_9105: Int8Array | undefined;
            // 822 obf: g._pfw
            field_9106: Int8Array | undefined;
            // 822 obf: g._pfy
            field_9107: number | undefined;
            // 822 obf: g._pga
            field_9108: Uint16Array | undefined;
            // 822 obf: g._pgc
            field_9109: Uint16Array | undefined;
            // 822 obf: g._pge
            field_9110: Int8Array | undefined;
            // 822 obf: g._cwn
            field_9111: number;
            // 822 obf: g._pgg
            faceMaterials: Uint16Array | undefined;
            // 822 obf: g._pgh
            field_9112: Int32Array | undefined;
            // 822 obf: g._pgi
            field_9113: Int16Array | undefined;
            // 822 obf: g._pgj
            field_9114: Uint8Array | undefined;
            // 822 obf: g._pgl
            field_9115: Uint8Array | undefined;
            // 822 obf: g._pgn
            field_9116: Uint8Array | undefined;
            // 822 obf: g._pgp
            faceUVs: Float32Array | undefined;
            // 822 obf: g._pgr
            field_9117: number;
            // 822 obf: g._pgs
            field_9118: Int8Array | undefined;
            // 822 obf: g._pgt
            field_9119: Int16Array | undefined;
            // 822 obf: g._pgv
            field_9120: Int16Array | undefined;
            // 822 obf: g._pgw
            field_9121: Int16Array | undefined;
            // 822 obf: g._pgy
            field_9122: Int32Array | undefined;
            // 822 obf: g._pgz
            field_9123: Int32Array | undefined;
            // 822 obf: g._pha
            field_9124: Int32Array | undefined;
            // 822 obf: g._phc
            field_9125: Int8Array | undefined;
            // 822 obf: g._phe
            field_9126: Int8Array | undefined;
            // 822 obf: g._phg
            field_9127: Int8Array | undefined;
            // 822 obf: g._phi
            field_9128: Int8Array | undefined;
            // 822 obf: g._phj
            field_9129: Int8Array | undefined;
            // 822 obf: g._phm
            field_9130: number;
            // 822 obf: g._gmc
            field_9008: Float32Array | undefined;
            // 822 obf: g._gmd
            v: Float32Array | undefined;
            // 822 obf: g._llk
            particleEmitter: {
                field_9131: number;
                field_9132: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_9133: number;
            }[];
            // 822 obf: g._phn
            field_9134: { field_9135: number; field_9136: number }[];
            // 822 obf: g._llh
            billboard: { field_8983: number; field_9137: number; field_9138: number | undefined; field_8985: number }[];
        },
        arg3?: {
            // 822 obf: g._lpi
            g1: () => number;

            // 822 obf: g._lpl
            g2: () => number;

            // 822 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 822 obf: g._lpp
            g4: () => number;

            // 822 obf: g._lpm
            g2s: () => number;
        }
    ): Model;
    readonly prototype: Model;
};
