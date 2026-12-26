import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { HillChange } from '../../runetek7/model/HillChange';

// 858 obf: g.fau
export type Model = ModelImpl;
// 858 obf: g.fau.v
let method_6082: (this: Model) => void;
// 858 obf: g.fau.K
let method_6083: (this: Model, arg0: Packet | undefined) => void;
// 858 obf: g.fau.k
let method_6084: (
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_5746: () => number;
              field_7387: number;
              method_5689: () => number;
              method_5747: () => number;
              method_5597: () => number;
              method_5748: () => unknown;
              method_5611: () => unknown;
              method_5749: () => number;
              method_5750: () => unknown;
              method_5751: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_5752: () => number | boolean;
              vertexCount: number;
              method_5682: (arg0: number) => number;
              method_5683: (arg0: number) => number;
              method_5686: (arg0: number) => number;
              method_5688: (arg0: number) => number;
              faceCount: number;
              field_7359: number[];
              field_7360: number[];
              field_7361: number[];
              field_7353: number[];
              field_7354: number[];
              field_7355: number[];
              field_7358: number[];
              field_7265: number[];
              v: number[];
              field_7356: number[];
              method_5753: (arg0: number) => number;
              method_5612: (arg0: number) => number;
              method_5754: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_5605: (arg0: number) => unknown;
              field_7371: number[];
              field_7372: number[];
              field_7373: number[];
              method_5755: (arg0: number) => number;
              method_5690: (arg0: number) => number;
              method_5756: (arg0: number, arg1: number) => number;
              method_5757: (arg0: number) => number;
              method_5758: (arg0: number) => number;
              method_5759: (arg0: number) => number;
              field_7365: number[];
              method_5760: (arg0: number) => number;
              method_5761: (arg0: number) => unknown;
              method_5762: (arg0: number) => unknown;
              method_5763: (arg0: number) => unknown;
              method_5764: (arg0: number) => number;
              method_5765: (arg0: number) => number;
              method_5766: (arg0: number) => number;
              method_5767: (arg0: number) => number;
              method_5768: (arg0: number) => number;
              method_5769: (arg0: number) => number;
              method_5770: (arg0: number) => number;
              method_5771: (arg0: number) => number;
              method_5621: (arg0: unknown) => number;
              method_5622: (arg0: unknown) => number;
              method_5623: (arg0: unknown) => number;
              method_5604: (arg0: unknown) => number;
          }[]
        | undefined
) => void;
// 858 obf: g.fau.j
let method_6085: (this: Model) => void;
// 858 obf: g.fau.E
let method_6086: (this: Model) => void;

// 858 obf: g.fau.m
let field_8018 = 0;
// 858 obf: g.fau.A
const field_8019 = -1;
// 858 obf: g.fau.G
const field_8020 = -1;
// 858 obf: g.fau.u
const field_8021 = 65535;
// 858 obf: g.fau.D
const field_8022 = 65535;
// 858 obf: g.fau.H
const field_8023 = 65535;
// 858 obf: g.fau.r
const field_8024 = 32766;
// 858 obf: g.fau.i
const field_8025 = 65535;
// 858 obf: g.fau.h
const field_8026 = new Float32Array(3);
// 858 obf: g.fau.e
const field_8027 = new Float32Array(3);
// 858 obf: g.fau.c
const field_8028 = new Float32Array(3);
// 858 obf: g.fau.y
const field_8029 = new Float32Array(3);
// 858 obf: g.fau.x
const field_8030 = new Float32Array(3);
// 858 obf: g.fau.q
const field_8031 = new Float32Array(3);
// 858 obf: g.fau.t
const field_8032 = new Float32Array(3);
// 858 obf: g.fau.a
const field_8033 = new Float32Array(3);
// 858 obf: g.fau.d
const field_8034 = new Float32Array(3);
// 858 obf: g.fau.g
const field_8035 = new Float32Array(3);
// 858 obf: g.fau.C
const field_8036 = mat3_.create();
// 858 obf: g.fau.z
const field_8037 = mat3_.create();
// 858 obf: g.fau.b
const field_8038 = mat3_.create();
// 858 obf: g.fau.p
const field_8039 = 1;
// 858 obf: g.fau.I
const field_8040 = 3;
// 858 obf: g.fau.F
const field_8041 = 26;
// 858 obf: g.fau
class ModelImpl {
    // 858 obf: g.fau._pex
    field_7396: number;
    // 858 obf: g.fau._pez
    private readonly field_7397: number;
    // 858 obf: g.fau._pfc
    field_7398: number | undefined;
    // 858 obf: g.fau._pfe
    field_7351: number;
    // 858 obf: g.fau._pff
    vertexCount: number;
    // 858 obf: g.fau._pfh
    field_7352: number;
    // 858 obf: g.fau._pfj
    field_7353: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfl
    field_7354: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfm
    field_7355: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfn
    field_7356: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfo
    field_7357: Int32Array<ArrayBuffer>[] | undefined;
    // 858 obf: g.fau._nkl
    vertexSource: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfp
    field_7358: Uint16Array | undefined;
    // 858 obf: g.fau._cab
    faceCount: number;
    // 858 obf: g.fau._pfq
    field_7359: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfr
    field_7360: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfs
    field_7361: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfu
    field_7362: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfw
    field_7363: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pfy
    field_7364: number | undefined;
    // 858 obf: g.fau._pga
    field_7365: Uint16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgc
    field_7366: Uint16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pge
    field_7367: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._cwn
    field_7368: number;
    // 858 obf: g.fau._pgg
    faceMaterials: Uint16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgh
    field_7369: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgi
    field_7370: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgj
    field_7371: Uint8Array | undefined;
    // 858 obf: g.fau._pgl
    field_7372: Uint8Array | undefined;
    // 858 obf: g.fau._pgn
    field_7373: Uint8Array | undefined;
    // 858 obf: g.fau._pgp
    faceUVs: Float32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgr
    field_7374: number;
    // 858 obf: g.fau._pgs
    field_7375: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgt
    field_7376: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgv
    field_7377: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgw
    field_7378: Int16Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgy
    field_7379: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pgz
    field_7380: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._pha
    field_7381: Int32Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._phc
    field_7382: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._phe
    field_7383: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._phg
    field_7384: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._phi
    field_7385: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._phj
    field_7386: Int8Array<ArrayBuffer> | undefined;
    // 858 obf: g.fau._phk
    field_7399: Float32Array[] | undefined;
    // 858 obf: g.fau._phl
    field_7400: Float32Array[] | undefined;
    // 858 obf: g.fau._phm
    field_7387: number;
    // 858 obf: g.fau._gmc
    field_7265: Float32Array | undefined;
    // 858 obf: g.fau._gmd
    v: Float32Array | undefined;
    // 858 obf: g.fau._llk
    particleEmitter:
        { field_7388: number; field_7390: number; field_7389: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
    // 858 obf: g.fau._phn
    field_7391: { field_7392: number; field_7393: number }[] | undefined;
    // 858 obf: g.fau._llh
    billboard: { field_7240: number; field_7394: number; field_7242: number; field_7395: number | undefined }[] | undefined;

    // 858 obf: g.fau.<init>
    constructor(
        arg0?: Packet,
        arg1?: {
            getVertexCount: () => number;
            getFaceCount: () => number;
            method_5746: () => number;
            field_7387: number;
            method_5689: () => number;
            method_5747: () => number;
            method_5597: () => number;
            method_5748: () => unknown;
            method_5611: () => unknown;
            method_5749: () => number;
            method_5750: () => unknown;
            method_5751: () => unknown;
            hasFaceMaterials: () => number | boolean;
            method_5752: () => number | boolean;
            vertexCount: number;
            method_5682: (arg0: number) => number;
            method_5683: (arg0: number) => number;
            method_5686: (arg0: number) => number;
            method_5688: (arg0: number) => number;
            faceCount: number;
            field_7359: number[];
            field_7360: number[];
            field_7361: number[];
            field_7353: number[];
            field_7354: number[];
            field_7355: number[];
            field_7358: number[];
            field_7265: number[];
            v: number[];
            field_7356: number[];
            method_5753: (arg0: number) => number;
            method_5612: (arg0: number) => number;
            method_5754: (arg0: number) => number;
            getFaceMaterial: (arg0: number) => unknown;
            method_5605: (arg0: number) => unknown;
            field_7371: number[];
            field_7372: number[];
            field_7373: number[];
            method_5755: (arg0: number) => number;
            method_5690: (arg0: number) => number;
            method_5756: (arg0: number, arg1: number) => number;
            method_5757: (arg0: number) => number;
            method_5758: (arg0: number) => number;
            method_5759: (arg0: number) => number;
            field_7365: number[];
            method_5760: (arg0: number) => number;
            method_5761: (arg0: number) => unknown;
            method_5762: (arg0: number) => unknown;
            method_5763: (arg0: number) => unknown;
            method_5764: (arg0: number) => number;
            method_5765: (arg0: number) => number;
            method_5766: (arg0: number) => number;
            method_5767: (arg0: number) => number;
            method_5768: (arg0: number) => number;
            method_5769: (arg0: number) => number;
            method_5770: (arg0: number) => number;
            method_5771: (arg0: number) => number;
            method_5621: (arg0: unknown) => number;
            method_5622: (arg0: unknown) => number;
            method_5623: (arg0: unknown) => number;
            method_5604: (arg0: unknown) => number;
        }[],
        arg2?: {
            // 858 obf: g._pfe
            field_7351: number;
            // 858 obf: g._pff
            vertexCount: number;
            // 858 obf: g._pfh
            field_7352: number;
            // 858 obf: g._pfj
            field_7353: Int32Array<ArrayBuffer>;
            // 858 obf: g._pfl
            field_7354: Int32Array<ArrayBuffer>;
            // 858 obf: g._pfm
            field_7355: Int32Array<ArrayBuffer>;
            // 858 obf: g._pfn
            field_7356: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: g._pfo
            field_7357: Int32Array<ArrayBuffer>[];
            // 858 obf: g._nkl
            vertexSource: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pfp
            field_7358: Uint16Array | undefined;
            // 858 obf: g._cab
            faceCount: number;
            // 858 obf: g._pfq
            field_7359: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pfr
            field_7360: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pfs
            field_7361: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pfu
            field_7362: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._pfw
            field_7363: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._pfy
            field_7364: number | undefined;
            // 858 obf: g._pga
            field_7365: Uint16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgc
            field_7366: Uint16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pge
            field_7367: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._cwn
            field_7368: number;
            // 858 obf: g._pgg
            faceMaterials: Uint16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgh
            field_7369: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgi
            field_7370: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgj
            field_7371: Uint8Array | undefined;
            // 858 obf: g._pgl
            field_7372: Uint8Array | undefined;
            // 858 obf: g._pgn
            field_7373: Uint8Array | undefined;
            // 858 obf: g._pgp
            faceUVs: Float32Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgr
            field_7374: number;
            // 858 obf: g._pgs
            field_7375: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgt
            field_7376: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgv
            field_7377: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgw
            field_7378: Int16Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgy
            field_7379: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: g._pgz
            field_7380: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: g._pha
            field_7381: Int32Array<ArrayBuffer> | undefined;
            // 858 obf: g._phc
            field_7382: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._phe
            field_7383: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._phg
            field_7384: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._phi
            field_7385: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._phj
            field_7386: Int8Array<ArrayBuffer> | undefined;
            // 858 obf: g._phm
            field_7387: number;
            // 858 obf: g._gmc
            field_7265: Float32Array | undefined;
            // 858 obf: g._gmd
            v: Float32Array | undefined;
            // 858 obf: g._llk
            particleEmitter: {
                field_7388: number;
                field_7389: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_7390: number;
            }[];
            // 858 obf: g._phn
            field_7391: { field_7392: number; field_7393: number }[];
            // 858 obf: g._llh
            billboard: { field_7240: number; field_7394: number; field_7395: number | undefined; field_7242: number }[];
        },
        arg3?: {
            // 858 obf: g._lpi
            g1: () => number;

            // 858 obf: g._lpl
            g2: () => number;

            // 858 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 858 obf: g._lpp
            g4: () => number;

            // 858 obf: g._lpm
            g2s: () => number;
        }
    ) {
        this.field_7396 = -1;
        this.field_7397 = HillChange.field_7233;
        this.field_7398 = undefined;
        this.field_7351 = 12;
        this.vertexCount = 0;
        this.field_7352 = 0;
        this.field_7353 = undefined;
        this.field_7354 = undefined;
        this.field_7355 = undefined;
        this.field_7356 = undefined;
        this.field_7357 = undefined;
        this.vertexSource = undefined;
        this.field_7358 = undefined;
        this.faceCount = 0;
        this.field_7359 = undefined;
        this.field_7360 = undefined;
        this.field_7361 = undefined;
        this.field_7362 = undefined;
        this.field_7363 = undefined;
        this.field_7364 = 0;
        this.field_7365 = undefined;
        this.field_7366 = undefined;
        this.field_7367 = undefined;
        this.field_7368 = 127;
        this.faceMaterials = undefined;
        this.field_7369 = undefined;
        this.field_7370 = undefined;
        this.field_7371 = undefined;
        this.field_7372 = undefined;
        this.field_7373 = undefined;
        this.faceUVs = undefined;
        this.field_7374 = 0;
        this.field_7375 = undefined;
        this.field_7376 = undefined;
        this.field_7377 = undefined;
        this.field_7378 = undefined;
        this.field_7379 = undefined;
        this.field_7380 = undefined;
        this.field_7381 = undefined;
        this.field_7382 = undefined;
        this.field_7383 = undefined;
        this.field_7384 = undefined;
        this.field_7385 = undefined;
        this.field_7386 = undefined;
        this.field_7399 = undefined;
        this.field_7400 = undefined;
        this.field_7387 = 0;
        this.field_7265 = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.field_7391 = undefined;
        this.billboard = undefined;
        if (arg0 !== undefined) {
            method_6083.call(this, arg0);
            method_6085.call(this);
            method_6086.call(this);
        } else if (arg2 !== undefined) {
            this.field_7351 = arg2.field_7351;
            this.vertexCount = arg2.vertexCount;
            this.field_7352 = arg2.field_7352;
            this.field_7353 = arg2.field_7353;
            this.field_7354 = arg2.field_7354;
            this.field_7355 = arg2.field_7355;
            this.field_7356 = arg2.field_7356;
            this.field_7357 = arg2.field_7357;
            this.vertexSource = arg2.vertexSource;
            this.field_7358 = arg2.field_7358;
            this.faceCount = arg2.faceCount;
            this.field_7359 = arg2.field_7359;
            this.field_7360 = arg2.field_7360;
            this.field_7361 = arg2.field_7361;
            this.field_7362 = arg2.field_7362;
            this.field_7363 = arg2.field_7363;
            this.field_7364 = arg2.field_7364;
            this.field_7365 = arg2.field_7365;
            this.field_7366 = arg2.field_7366;
            this.field_7367 = arg2.field_7367;
            this.field_7368 = arg2.field_7368;
            this.faceMaterials = arg2.faceMaterials;
            this.field_7369 = arg2.field_7369;
            this.field_7370 = arg2.field_7370;
            this.field_7371 = arg2.field_7371;
            this.field_7372 = arg2.field_7372;
            this.field_7373 = arg2.field_7373;
            this.faceUVs = arg2.faceUVs;
            this.field_7374 = arg2.field_7374;
            this.field_7375 = arg2.field_7375;
            this.field_7376 = arg2.field_7376;
            this.field_7377 = arg2.field_7377;
            this.field_7378 = arg2.field_7378;
            this.field_7379 = arg2.field_7379;
            this.field_7380 = arg2.field_7380;
            this.field_7381 = arg2.field_7381;
            this.field_7382 = arg2.field_7382;
            this.field_7383 = arg2.field_7383;
            this.field_7384 = arg2.field_7384;
            this.field_7385 = arg2.field_7385;
            this.field_7386 = arg2.field_7386;
            this.field_7387 = arg2.field_7387;
            this.field_7265 = arg2.field_7265;
            this.v = arg2.v;
            this.particleEmitter = arg2.particleEmitter;
            this.field_7391 = arg2.field_7391;
            this.billboard = arg2.billboard;
        } else if (arg3 !== undefined) {
            this.field_7397 = arg3.g1();
            this.field_7351 = arg3.g1();
            this.vertexCount = arg3.g2();
            this.field_7352 = arg3.g2();
            this.field_7353 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_7353.buffer, 0, this.field_7353.buffer.byteLength);
            this.field_7354 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_7354.buffer, 0, this.field_7354.buffer.byteLength);
            this.field_7355 = new Int32Array(this.vertexCount);
            arg3.gArrayBuffer(this.field_7355.buffer, 0, this.field_7355.buffer.byteLength);
            this.field_7356 = this.method_5779(arg3, Int32Array);
            const var1 = arg3.g2();
            if (var1 > 0) {
                this.field_7357 = new Array<Int32Array<ArrayBuffer>>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    const var3 = arg3.g2();
                    const var4 = arg3.g4();
                    this.field_7357[var3] = new Int32Array(var4 / 4);
                    arg3.gArrayBuffer(this.field_7357[var3].buffer, 0, var4);
                }
            }
            this.vertexSource = this.method_5779(arg3, Int16Array);
            this.field_7358 = this.method_5779(arg3, Uint16Array);
            this.faceCount = arg3.g2();
            this.field_7359 = this.method_5779(arg3, Int16Array);
            this.field_7360 = this.method_5779(arg3, Int16Array);
            this.field_7361 = this.method_5779(arg3, Int16Array);
            this.field_7362 = this.method_5779(arg3, Int8Array);
            this.field_7363 = this.method_5779(arg3, Int8Array);
            this.field_7364 = arg3.g2s();
            this.field_7365 = this.method_5779(arg3, Uint16Array);
            this.field_7366 = this.method_5779(arg3, Uint16Array);
            this.field_7367 = this.method_5779(arg3, Int8Array);
            this.field_7368 = arg3.g2();
            this.faceMaterials = this.method_5779(arg3, Uint16Array);
            this.field_7369 = this.method_5779(arg3, Int32Array);
            this.field_7370 = this.method_5779(arg3, Int16Array);
            this.field_7371 = this.method_5779(arg3, Uint8Array);
            this.field_7372 = this.method_5779(arg3, Uint8Array);
            this.field_7373 = this.method_5779(arg3, Uint8Array);
            this.faceUVs = this.method_5779(arg3, Float32Array);
            this.field_7374 = arg3.g2();
            this.field_7375 = this.method_5779(arg3, Int8Array);
            this.field_7376 = this.method_5779(arg3, Int16Array);
            this.field_7377 = this.method_5779(arg3, Int16Array);
            this.field_7378 = this.method_5779(arg3, Int16Array);
            this.field_7379 = this.method_5779(arg3, Int32Array);
            this.field_7380 = this.method_5779(arg3, Int32Array);
            this.field_7381 = this.method_5779(arg3, Int32Array);
            this.field_7382 = this.method_5779(arg3, Int8Array);
            this.field_7383 = this.method_5779(arg3, Int8Array);
            this.field_7384 = this.method_5779(arg3, Int8Array);
            this.field_7385 = this.method_5779(arg3, Int8Array);
            this.field_7386 = this.method_5779(arg3, Int8Array);
            this.field_7387 = arg3.g2();
            this.field_7265 = this.method_5779(arg3, Float32Array);
            this.v = this.method_5779(arg3, Float32Array);
            const var5 = arg3.g2();
            if (var5 > 0) {
                this.particleEmitter = new Array<{
                    field_7388: number;
                    field_7390: number;
                    field_7389: number;
                    vertexA: number;
                    vertexB: number;
                    vertexC: number;
                }>(var5);
                for (let var6 = 0; var6 < this.particleEmitter.length; var6++) {
                    const var7:
                        | {
                              // 858 obf: g._pho
                              field_7388: number;
                              // 858 obf: g._php
                              field_7389: number;
                              // 858 obf: g._cbl
                              vertexA: number;
                              // 858 obf: g._cbm
                              vertexB: number;
                              // 858 obf: g._cbn
                              vertexC: number;
                              // 858 obf: g._phq
                              field_7390: number;
                              // 858 obf: g._phs
                              field_7392: number;
                              // 858 obf: g._phu
                              field_7393: number;
                          }
                        | { field_7388: number; field_7390: number; field_7389: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_7392: number; field_7393: number } = (this.particleEmitter[var6] = {} as {
                        // 858 obf: g._pho
                        field_7388: number;
                        // 858 obf: g._php
                        field_7389: number;
                        // 858 obf: g._cbl
                        vertexA: number;
                        // 858 obf: g._cbm
                        vertexB: number;
                        // 858 obf: g._cbn
                        vertexC: number;
                        // 858 obf: g._phq
                        field_7390: number;
                        // 858 obf: g._phs
                        field_7392: number;
                        // 858 obf: g._phu
                        field_7393: number;
                    }) as {
                        field_7388: number;
                        field_7390: number;
                        field_7389: number;
                        vertexA: number;
                        vertexB: number;
                        vertexC: number;
                    };
                    var7.field_7388 = arg3.g2();
                    var7.field_7389 = arg3.g2();
                    var7.vertexA = arg3.g2();
                    var7.vertexB = arg3.g2();
                    var7.vertexC = arg3.g2();
                    var7.field_7390 = arg3.g2();
                }
            }
            const var8 = arg3.g2();
            if (var8 > 0) {
                this.field_7391 = new Array<{ field_7392: number; field_7393: number }>(var8);
                for (let var9 = 0; var9 < this.field_7391.length; var9++) {
                    const var10:
                        | {
                              // 858 obf: g._pho
                              field_7388: number;
                              // 858 obf: g._php
                              field_7389: number;
                              // 858 obf: g._cbl
                              vertexA: number;
                              // 858 obf: g._cbm
                              vertexB: number;
                              // 858 obf: g._cbn
                              vertexC: number;
                              // 858 obf: g._phq
                              field_7390: number;
                              // 858 obf: g._phs
                              field_7392: number;
                              // 858 obf: g._phu
                              field_7393: number;
                          }
                        | { field_7388: number; field_7390: number; field_7389: number; vertexA: number; vertexB: number; vertexC: number }
                        | { field_7392: number; field_7393: number } = (this.field_7391[var9] = {} as {
                        // 858 obf: g._pho
                        field_7388: number;
                        // 858 obf: g._php
                        field_7389: number;
                        // 858 obf: g._cbl
                        vertexA: number;
                        // 858 obf: g._cbm
                        vertexB: number;
                        // 858 obf: g._cbn
                        vertexC: number;
                        // 858 obf: g._phq
                        field_7390: number;
                        // 858 obf: g._phs
                        field_7392: number;
                        // 858 obf: g._phu
                        field_7393: number;
                    }) as {
                        field_7392: number;
                        field_7393: number;
                    };
                    var10.field_7392 = arg3.g2();
                    var10.field_7393 = arg3.g2();
                }
            }
            const var11 = arg3.g2();
            if (var11 > 0) {
                this.billboard = new Array<{ field_7240: number; field_7394: number; field_7242: number; field_7395: number | undefined }>(
                    var11
                );
                for (let var12 = 0; var12 < this.billboard.length; var12++) {
                    const var13 = (this.billboard[var12] = {} as {
                        field_7240: number;
                        field_7394: number;
                        field_7242: number;
                        field_7395: number | undefined;
                    });
                    var13.field_7240 = arg3.g2();
                    var13.field_7394 = arg3.g2();
                    var13.field_7395 = arg3.g2();
                    var13.field_7242 = arg3.g2();
                }
            }
        } else if (arg1 !== undefined) {
            method_6084.call(this, arg1);
            method_6085.call(this);
            method_6086.call(this);
        } else {
            throw new Error('2761 ');
        }

        method_6082.call(this);
    }

    // 858 obf: g.fau._gmm
    method_5772(): number {
        return HillChange.field_7233;
    }

    // 858 obf: g.fau._phy
    method_5773(): number {
        return this.field_7351;
    }

    // 858 obf: g.fau._pia
    method_5774(): number {
        return this.field_7396;
    }

    // 858 obf: g.fau._glj
    getVertexCount(): number {
        return this.vertexCount;
    }

    // 858 obf: g.fau._gll
    method_5621(arg0: number): number {
        return this.field_7353![arg0];
    }

    // 858 obf: g.fau._gln
    method_5622(arg0: number): number {
        return this.field_7354![arg0];
    }

    // 858 obf: g.fau._glp
    method_5623(arg0: number): number {
        return this.field_7355![arg0];
    }

    // 858 obf: g.fau._pib
    method_5775(arg0: number, arg1: number[]): number[] {
        arg1[0] = this.field_7353![arg0];
        arg1[1] = this.field_7354![arg0];
        arg1[2] = this.field_7355![arg0];
        return arg1;
    }

    // 858 obf: g.fau._pic
    method_5776(): boolean {
        return this.field_7356 !== undefined;
    }

    // 858 obf: g.fau._bhz
    method_5604(arg0: number): number | undefined {
        if (this.field_7356 === undefined) {
            return undefined;
        } else if (this.field_7356[arg0] === field_8019) {
            return undefined;
        } else {
            return this.field_7356[arg0];
        }
    }

    // 858 obf: g.fau._glu
    method_5694(arg0: number, arg1: (number | undefined)[]): (number | undefined)[] | undefined {
        if (this.field_7356 === undefined) {
            return undefined;
        } else {
            arg1[0] = this.field_7356[this.field_7359![arg0]] === field_8019 ? undefined : this.field_7356[this.field_7359![arg0]];
            arg1[1] = this.field_7356[this.field_7360![arg0]] === field_8019 ? undefined : this.field_7356[this.field_7360![arg0]];
            arg1[2] = this.field_7356[this.field_7361![arg0]] === field_8019 ? undefined : this.field_7356[this.field_7361![arg0]];
            return arg1;
        }
    }

    // 858 obf: g.fau._pie
    method_5777(arg0: number): Int32Array {
        return this.field_7357![arg0];
    }

    // 858 obf: g.fau._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 858 obf: g.fau._glx
    method_5619(arg0: number, arg1: number): number | undefined {
        let var1: number | undefined;
        if (arg1 === 0) {
            var1 = this.field_7359![arg0];
        } else if (arg1 === 1) {
            var1 = this.field_7360![arg0];
        } else if (arg1 === 2) {
            var1 = this.field_7361![arg0];
        }

        if (var1 === field_8025) {
            var1 = undefined;
        }
        return var1;
    }

    // 858 obf: g.fau._glz
    method_5617(arg0: number): Float32Array {
        const var1 = this.field_7359![arg0];
        const var2 = this.field_7361![arg0];
        const var3 = this.field_7360![arg0];
        const var4 = this.field_7353![var1];
        const var5 = this.field_7354![var1];
        const var6 = this.field_7355![var1];
        const var7 = new Float32Array(3);
        var7[0] = var4 - this.field_7353![var2];
        var7[1] = var5 - this.field_7354![var2];
        var7[2] = var6 - this.field_7355![var2];
        field_8035[0] = var4 - this.field_7353![var3];
        field_8035[1] = var5 - this.field_7354![var3];
        field_8035[2] = var6 - this.field_7355![var3];
        const var8 = var7;
        vec3.cross(var8, field_8035);
        vec3.normalize(var8);
        return var8;
    }

    // 858 obf: g.fau._pig
    method_5748(): boolean {
        return this.field_7362 !== undefined;
    }

    // 858 obf: g.fau._pih
    method_5753(arg0: number): number {
        return this.field_7362![arg0];
    }

    // 858 obf: g.fau._gmq
    method_5614(arg0: number): boolean {
        if (this.field_7362 === undefined) {
            return false;
        } else if (this.field_7362[arg0] === 2) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: g.fau._gmp
    method_5616(arg0: number): boolean {
        if (this.field_7362 === undefined) {
            return false;
        } else if (this.field_7362[arg0] === 1) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: g.fau._gmu
    method_5611(): boolean {
        return this.field_7363 !== undefined;
    }

    // 858 obf: g.fau._pii
    method_5612(arg0: number): number | undefined {
        if (this.field_7363 === undefined) {
            return this.field_7364;
        } else {
            return this.field_7363[arg0];
        }
    }

    // 858 obf: g.fau._pik
    method_5749(): number | undefined {
        return this.field_7364;
    }

    // 858 obf: g.fau._pim
    method_5751(): boolean {
        return this.field_7365 !== undefined;
    }

    // 858 obf: g.fau._gms
    method_5613(arg0: number): number | undefined {
        if (this.field_7365 !== undefined) {
            if (this.field_7365[arg0] === field_8024 || this.field_7365[arg0] === field_8023) {
                return undefined;
            } else {
                return this.field_7365[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 858 obf: g.fau._pio
    method_5755(arg0: number): number {
        return this.field_7366![arg0];
    }

    // 858 obf: g.fau._piq
    method_5750(): boolean {
        return this.field_7367 !== undefined;
    }

    // 858 obf: g.fau._pir
    method_5754(arg0: number): number {
        return this.field_7367![arg0];
    }

    // 858 obf: g.fau._gmo
    method_5615(
        arg0: number,
        arg1?: {
            // 858 obf: g._dwl
            getSaturation: () => number;

            // 858 obf: g._dwk
            getLightness: () => number;
        }
    ): number {
        const var1 = this.field_7366![arg0];
        let var2 = ColourUtils.method_5509(var1);
        if (arg1 !== undefined) {
            var2 = ColourUtils.applyOffsetToColour(var2, this.field_7368, arg1.getSaturation(), arg1.getLightness());
        }
        let var3 = var2 << 8;
        if (this.field_7367 !== undefined) {
            var3 |= 255 - this.field_7367[arg0];
        } else {
            var3 |= 255;
        }
        return var3;
    }

    // 858 obf: g.fau._gls
    method_5695(arg0: number): boolean {
        if (this.field_7367 === undefined) {
            return false;
        } else {
            return this.field_7367[arg0] !== 0;
        }
    }

    // 858 obf: g.fau._gmf
    hasFaceMaterials(): boolean {
        return this.faceMaterials !== undefined;
    }

    // 858 obf: g.fau._gmg
    getFaceMaterial(arg0: number): number | undefined {
        return this.faceMaterials?.[arg0];
    }

    // 858 obf: g.fau._pis
    method_5752(): boolean {
        return this.field_7369 !== undefined;
    }

    // 858 obf: g.fau._bib
    method_5605(arg0: number): number | undefined {
        if (this.field_7369 !== undefined) {
            if (this.field_7369[arg0] === field_8020) {
                return undefined;
            } else {
                return this.field_7369[arg0];
            }
        } else {
            return undefined;
        }
    }

    // 858 obf: g.fau._gmb
    method_5618(arg0: number, arg1: number[]): undefined {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let var1 = 0; var1 < 6; var1++) {
            arg1[var1] = this.faceUVs[arg0 * 6 + var1];
        }
    }

    // 858 obf: g.fau._pit
    method_5746(): number {
        return this.field_7374;
    }

    // 858 obf: g.fau._piv
    method_5760(arg0: number): number {
        return this.field_7375![arg0];
    }

    // 858 obf: g.fau._pix
    method_5761(arg0: number): number {
        return this.field_7376![arg0];
    }

    // 858 obf: g.fau._piy
    method_5762(arg0: number): number {
        return this.field_7377![arg0];
    }

    // 858 obf: g.fau._piz
    method_5763(arg0: number): number {
        return this.field_7378![arg0];
    }

    // 858 obf: g.fau._pja
    method_5764(arg0: number): number {
        return this.field_7379![arg0];
    }

    // 858 obf: g.fau._pjc
    method_5765(arg0: number): number {
        return this.field_7380![arg0];
    }

    // 858 obf: g.fau._pje
    method_5766(arg0: number): number {
        return this.field_7381![arg0];
    }

    // 858 obf: g.fau._pjg
    method_5769(arg0: number): number {
        return this.field_7382![arg0];
    }

    // 858 obf: g.fau._pji
    method_5770(arg0: number): number {
        return this.field_7383![arg0];
    }

    // 858 obf: g.fau._pjj
    method_5771(arg0: number): number {
        return this.field_7384![arg0];
    }

    // 858 obf: g.fau._pjk
    method_5767(arg0: number): number {
        return this.field_7385![arg0];
    }

    // 858 obf: g.fau._pjm
    method_5768(arg0: number): number {
        return this.field_7386![arg0];
    }

    // 858 obf: g.fau._dmh
    method_5689(): number {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    // 858 obf: g.fau._pjo
    method_5690(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_7388;
    }

    // 858 obf: g.fau._pjq
    method_5757(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_7390;
    }

    // 858 obf: g.fau._pjr
    method_5691(arg0: number): number | undefined {
        return this.particleEmitter?.[arg0].field_7389;
    }

    // 858 obf: g.fau._pjs
    method_5756(arg0: number, arg1: number): number | undefined {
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

    // 858 obf: g.fau._pjt
    method_5692(arg0: number, arg1: number): Float32Array | undefined {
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

            return new Float32Array([this.field_7353![var1!], this.field_7354![var1!], this.field_7355![var1!]]);
        }
    }

    // 858 obf: g.fau._pju
    method_5693(arg0: number, arg1: number): number | undefined {
        if (this.particleEmitter === undefined || this.field_7356 === undefined) {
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

            if (this.field_7356[var1!] === field_8019) {
                return undefined;
            }
            return this.field_7356[var1!];
        }
    }

    // 858 obf: g.fau._pjv
    method_5747(): number {
        if (this.field_7391 === undefined) {
            return 0;
        } else {
            return this.field_7391.length;
        }
    }

    // 858 obf: g.fau._pjx
    method_5758(arg0: number): number | undefined {
        return this.field_7391?.[arg0].field_7392;
    }

    // 858 obf: g.fau._pjz
    method_5759(arg0: number): number | undefined {
        return this.field_7391?.[arg0].field_7393;
    }

    // 858 obf: g.fau._gmv
    method_5597(): number {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    // 858 obf: g.fau._pkb
    method_5682(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_7240;
    }

    // 858 obf: g.fau._pkd
    method_5683(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_7394;
    }

    // 858 obf: g.fau._pkf
    method_5687(arg0: number, arg1: number): Float32Array | undefined {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const var1 = this.billboard[arg0].field_7394;
            let var2: number | undefined;
            if (arg1 === 0) {
                var2 = this.field_7359![var1];
            } else if (arg1 === 1) {
                var2 = this.field_7360![var1];
            } else if (arg1 === 2) {
                var2 = this.field_7361![var1];
            }

            return new Float32Array([this.field_7353![var2!], this.field_7354![var2!], this.field_7355![var2!]]);
        }
    }

    // 858 obf: g.fau._pkg
    method_5688(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_7242;
    }

    // 858 obf: g.fau._pki
    method_5684(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_7356 === undefined) {
            return undefined;
        }
        const var1 = this.field_7356[this.field_7359![this.billboard[arg0].field_7394]];
        if (var1 === field_8019) {
            return undefined;
        } else {
            return var1;
        }
    }

    // 858 obf: g.fau._pkk
    method_5685(arg0: number): number | undefined {
        if (this.billboard === undefined || this.field_7369 === undefined) {
            return undefined;
        } else {
            const var1 = this.field_7369[this.billboard[arg0].field_7394];
            if (var1 === field_8020) {
                return undefined;
            } else {
                return var1;
            }
        }
    }

    // 858 obf: g.fau._pkl
    method_5686(arg0: number): number | undefined {
        return this.billboard?.[arg0].field_7395;
    }

    // 858 obf: g.fau._rv
    serialize(
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_7351: number;
        vertexCount: number;
        field_7352: number;
        field_7353: Int32Array | undefined;
        field_7354: Int32Array | undefined;
        field_7355: Int32Array | undefined;
        field_7356: Int32Array | undefined;
        field_7357: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_7358: Uint16Array | undefined;
        faceCount: number;
        field_7359: Int16Array | undefined;
        field_7360: Int16Array | undefined;
        field_7361: Int16Array | undefined;
        field_7362: Int8Array | undefined;
        field_7363: Int8Array | undefined;
        field_7364: number | undefined;
        field_7365: Uint16Array | undefined;
        field_7366: Uint16Array | undefined;
        field_7367: Int8Array | undefined;
        field_7368: number;
        faceMaterials: Uint16Array | undefined;
        field_7369: Int32Array | undefined;
        field_7370: Int16Array | undefined;
        field_7371: Uint8Array | undefined;
        field_7372: Uint8Array | undefined;
        field_7373: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_7374: number;
        field_7375: Int8Array | undefined;
        field_7376: Int16Array | undefined;
        field_7377: Int16Array | undefined;
        field_7378: Int16Array | undefined;
        field_7379: Int32Array | undefined;
        field_7380: Int32Array | undefined;
        field_7381: Int32Array | undefined;
        field_7382: Int8Array | undefined;
        field_7383: Int8Array | undefined;
        field_7384: Int8Array | undefined;
        field_7385: Int8Array | undefined;
        field_7386: Int8Array | undefined;
        field_7387: number;
        field_7265: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_7388: number; field_7390: number; field_7389: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_7391: { field_7392: number; field_7393: number }[] | undefined;
        billboard: { field_7240: number; field_7394: number; field_7242: number; field_7395: number | undefined }[] | undefined;
    };
    serialize(
        this: Model,
        arg0: unknown,
        arg1?: ArrayBuffer[]
    ): {
        field_7351: number;
        vertexCount: number;
        field_7352: number;
        field_7353: Int32Array | undefined;
        field_7354: Int32Array | undefined;
        field_7355: Int32Array | undefined;
        field_7356: Int32Array | undefined;
        field_7357: Int32Array[] | undefined;
        vertexSource: Int16Array | undefined;
        field_7358: Uint16Array | undefined;
        faceCount: number;
        field_7359: Int16Array | undefined;
        field_7360: Int16Array | undefined;
        field_7361: Int16Array | undefined;
        field_7362: Int8Array | undefined;
        field_7363: Int8Array | undefined;
        field_7364: number | undefined;
        field_7365: Uint16Array | undefined;
        field_7366: Uint16Array | undefined;
        field_7367: Int8Array | undefined;
        field_7368: number;
        faceMaterials: Uint16Array | undefined;
        field_7369: Int32Array | undefined;
        field_7370: Int16Array | undefined;
        field_7371: Uint8Array | undefined;
        field_7372: Uint8Array | undefined;
        field_7373: Uint8Array | undefined;
        faceUVs: Float32Array | undefined;
        field_7374: number;
        field_7375: Int8Array | undefined;
        field_7376: Int16Array | undefined;
        field_7377: Int16Array | undefined;
        field_7378: Int16Array | undefined;
        field_7379: Int32Array | undefined;
        field_7380: Int32Array | undefined;
        field_7381: Int32Array | undefined;
        field_7382: Int8Array | undefined;
        field_7383: Int8Array | undefined;
        field_7384: Int8Array | undefined;
        field_7385: Int8Array | undefined;
        field_7386: Int8Array | undefined;
        field_7387: number;
        field_7265: Float32Array | undefined;
        v: Float32Array | undefined;
        particleEmitter:
            { field_7388: number; field_7390: number; field_7389: number; vertexA: number; vertexB: number; vertexC: number }[] | undefined;
        field_7391: { field_7392: number; field_7393: number }[] | undefined;
        billboard: { field_7240: number; field_7394: number; field_7242: number; field_7395: number | undefined }[] | undefined;
    } {
        let var1 = this;
        if (arg0) {
            var1 = this.clone();
        }
        const var2 = {
            field_7351: var1.field_7351,
            vertexCount: var1.vertexCount,
            field_7352: var1.field_7352,
            field_7353: var1.field_7353,
            field_7354: var1.field_7354,
            field_7355: var1.field_7355,
            field_7356: var1.field_7356,
            field_7357: var1.field_7357,
            vertexSource: var1.vertexSource,
            field_7358: var1.field_7358,
            faceCount: var1.faceCount,
            field_7359: var1.field_7359,
            field_7360: var1.field_7360,
            field_7361: var1.field_7361,
            field_7362: var1.field_7362,
            field_7363: var1.field_7363,
            field_7364: var1.field_7364,
            field_7365: var1.field_7365,
            field_7366: var1.field_7366,
            field_7367: var1.field_7367,
            field_7368: var1.field_7368,
            faceMaterials: var1.faceMaterials,
            field_7369: var1.field_7369,
            field_7370: var1.field_7370,
            field_7371: var1.field_7371,
            field_7372: var1.field_7372,
            field_7373: var1.field_7373,
            faceUVs: var1.faceUVs,
            field_7374: var1.field_7374,
            field_7375: var1.field_7375,
            field_7376: var1.field_7376,
            field_7377: var1.field_7377,
            field_7378: var1.field_7378,
            field_7379: var1.field_7379,
            field_7380: var1.field_7380,
            field_7381: var1.field_7381,
            field_7382: var1.field_7382,
            field_7383: var1.field_7383,
            field_7384: var1.field_7384,
            field_7385: var1.field_7385,
            field_7386: var1.field_7386,
            field_7387: var1.field_7387,
            field_7265: var1.field_7265,
            v: var1.v,
            particleEmitter: var1.particleEmitter,
            field_7391: var1.field_7391,
            billboard: var1.billboard
        };
        if (arg1 !== undefined) {
            arg1.push(var1.field_7353!.buffer);
            arg1.push(var1.field_7354!.buffer);
            arg1.push(var1.field_7355!.buffer);
            if (var1.field_7356 !== undefined) {
                arg1.push(var1.field_7356.buffer);
            }
            if (var1.field_7357 !== undefined) {
                for (let var3 = 0; var3 < var1.field_7357.length; var3++) {
                    if (var1.field_7357[var3] !== undefined) {
                        arg1.push(var1.field_7357[var3].buffer);
                    }
                }
            }
            if (var1.vertexSource !== undefined) {
                arg1.push(var1.vertexSource.buffer);
            }
            if (var1.field_7359 !== undefined) {
                arg1.push(var1.field_7359.buffer);
            }
            if (var1.field_7360 !== undefined) {
                arg1.push(var1.field_7360.buffer);
            }
            if (var1.field_7361 !== undefined) {
                arg1.push(var1.field_7361.buffer);
            }
            if (var1.field_7362 !== undefined) {
                arg1.push(var1.field_7362.buffer);
            }
            if (var1.field_7363 !== undefined) {
                arg1.push(var1.field_7363.buffer);
            }
            if (var1.field_7365 !== undefined) {
                arg1.push(var1.field_7365.buffer);
            }
            if (var1.field_7366 !== undefined) {
                arg1.push(var1.field_7366.buffer);
            }
            if (var1.field_7367 !== undefined) {
                arg1.push(var1.field_7367.buffer);
            }
            if (var1.faceMaterials !== undefined) {
                arg1.push(var1.faceMaterials.buffer);
            }
            if (var1.field_7369 !== undefined) {
                arg1.push(var1.field_7369.buffer);
            }
            if (var1.field_7370 !== undefined) {
                arg1.push(var1.field_7370.buffer);
            }
            if (var1.field_7375 !== undefined) {
                arg1.push(var1.field_7375.buffer);
            }
            if (var1.field_7376 !== undefined) {
                arg1.push(var1.field_7376.buffer);
            }
            if (var1.field_7377 !== undefined) {
                arg1.push(var1.field_7377.buffer);
            }
            if (var1.field_7378 !== undefined) {
                arg1.push(var1.field_7378.buffer);
            }
            if (var1.field_7379 !== undefined) {
                arg1.push(var1.field_7379.buffer);
            }
            if (var1.field_7380 !== undefined) {
                arg1.push(var1.field_7380.buffer);
            }
            if (var1.field_7381 !== undefined) {
                arg1.push(var1.field_7381.buffer);
            }
            if (var1.field_7382 !== undefined) {
                arg1.push(var1.field_7382.buffer);
            }
            if (var1.field_7383 !== undefined) {
                arg1.push(var1.field_7383.buffer);
            }
            if (var1.field_7384 !== undefined) {
                arg1.push(var1.field_7384.buffer);
            }
            if (var1.field_7385 !== undefined) {
                arg1.push(var1.field_7385.buffer);
            }
            if (var1.field_7386 !== undefined) {
                arg1.push(var1.field_7386.buffer);
            }
            if (var1.faceUVs !== undefined) {
                arg1.push(var1.faceUVs.buffer);
            }
        }
        return var2;
    }

    // 858 obf: g.fau._dsf
    serializeToPacket(arg0: {
        // 858 obf: g._lhh
        p1: (arg0: number) => void;

        // 858 obf: g._lhi
        p2: (arg0: number | undefined) => void;

        // 858 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

        // 858 obf: g._loi
        getPos: () => number;

        // 858 obf: g._loj
        setPos: (arg0: number) => void;

        // 858 obf: g._loz
        p4: (arg0: number) => void;

        // 858 obf: g.pArrayBufffer
        pArrayBufffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        arg0.p1(this.field_7397);
        arg0.p1(this.field_7351);
        arg0.p2(this.vertexCount);
        arg0.p2(this.field_7352);
        arg0.pArrayBuffer(this.field_7353!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_7354!.buffer, 0, this.vertexCount * 4);
        arg0.pArrayBuffer(this.field_7355!.buffer, 0, this.vertexCount * 4);
        this.method_5778(arg0, this.field_7356);
        if (this.field_7357 !== undefined) {
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 2);
            let var2 = 0;
            for (let var3 = 0; var3 < this.field_7357.length; var3++) {
                if (this.field_7357[var3] !== undefined) {
                    arg0.p2(var3);
                    arg0.p4(this.field_7357[var3].buffer.byteLength);
                    arg0.pArrayBufffer(this.field_7357[var3].buffer, 0, this.field_7357[var3].buffer.byteLength);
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
        this.method_5778(arg0, this.vertexSource);
        this.method_5778(arg0, this.field_7358);
        arg0.p2(this.faceCount);
        this.method_5778(arg0, this.field_7359);
        this.method_5778(arg0, this.field_7360);
        this.method_5778(arg0, this.field_7361);
        this.method_5778(arg0, this.field_7362);
        this.method_5778(arg0, this.field_7363);
        arg0.p2(this.field_7364);
        this.method_5778(arg0, this.field_7365);
        this.method_5778(arg0, this.field_7366);
        this.method_5778(arg0, this.field_7367);
        arg0.p2(this.field_7368);
        this.method_5778(arg0, this.faceMaterials);
        this.method_5778(arg0, this.field_7369);
        this.method_5778(arg0, this.field_7370);
        this.method_5778(arg0, this.field_7371);
        this.method_5778(arg0, this.field_7372);
        this.method_5778(arg0, this.field_7373);
        this.method_5778(arg0, this.faceUVs);
        arg0.p2(this.field_7374);
        this.method_5778(arg0, this.field_7375);
        this.method_5778(arg0, this.field_7376);
        this.method_5778(arg0, this.field_7377);
        this.method_5778(arg0, this.field_7378);
        this.method_5778(arg0, this.field_7379);
        this.method_5778(arg0, this.field_7380);
        this.method_5778(arg0, this.field_7381);
        this.method_5778(arg0, this.field_7382);
        this.method_5778(arg0, this.field_7383);
        this.method_5778(arg0, this.field_7384);
        this.method_5778(arg0, this.field_7385);
        this.method_5778(arg0, this.field_7386);
        arg0.p2(this.field_7387);
        this.method_5778(arg0, this.field_7265);
        this.method_5778(arg0, this.v);
        if (this.particleEmitter !== undefined) {
            arg0.p2(this.particleEmitter.length);
            for (let var5 = 0; var5 < this.particleEmitter.length; var5++) {
                const var6 = this.particleEmitter[var5] as {
                    // 858 obf: g._pho
                    field_7388: number;
                    // 858 obf: g._php
                    field_7389: number;
                    // 858 obf: g._cbl
                    vertexA: number;
                    // 858 obf: g._cbm
                    vertexB: number;
                    // 858 obf: g._cbn
                    vertexC: number;
                    // 858 obf: g._phq
                    field_7390: number;
                    // 858 obf: g._phs
                    field_7392: number;
                    // 858 obf: g._phu
                    field_7393: number;
                };
                arg0.p2(var6.field_7388);
                arg0.p2(var6.field_7389);
                arg0.p2(var6.vertexA);
                arg0.p2(var6.vertexB);
                arg0.p2(var6.vertexC);
                arg0.p2(var6.field_7390);
            }
        } else {
            arg0.p2(0);
        }
        if (this.field_7391 !== undefined) {
            arg0.p2(this.field_7391.length);
            for (let var7 = 0; var7 < this.field_7391.length; var7++) {
                const var8 = this.field_7391[var7] as {
                    // 858 obf: g._pho
                    field_7388: number;
                    // 858 obf: g._php
                    field_7389: number;
                    // 858 obf: g._cbl
                    vertexA: number;
                    // 858 obf: g._cbm
                    vertexB: number;
                    // 858 obf: g._cbn
                    vertexC: number;
                    // 858 obf: g._phq
                    field_7390: number;
                    // 858 obf: g._phs
                    field_7392: number;
                    // 858 obf: g._phu
                    field_7393: number;
                };
                arg0.p2(var8.field_7392);
                arg0.p2(var8.field_7393);
            }
        } else {
            arg0.p2(0);
        }
        if (this.billboard !== undefined) {
            arg0.p2(this.billboard.length);
            for (let var9 = 0; var9 < this.billboard.length; var9++) {
                const var10 = this.billboard[var9];
                arg0.p2(var10.field_7240);
                arg0.p2(var10.field_7394);
                arg0.p2(var10.field_7395);
                arg0.p2(var10.field_7242);
            }
        } else {
            arg0.p2(0);
        }
    }

    // 858 obf: g.fau._pkx
    method_5778(
        arg0: {
            // 858 obf: g._lhh
            p1: (arg0: number) => void;

            // 858 obf: g._loz
            p4: (arg0: number) => void;

            // 858 obf: g._lpe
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

    // 858 obf: g.fau._pkz
    method_5779<T extends ArrayBufferView<ArrayBuffer>>(
        arg0: {
            // 858 obf: g._lpi
            g1: () => number;

            // 858 obf: g._lpp
            g4: () => number;

            // 858 obf: g._lpw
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

    // 858 obf: g.fau._pla
    clone(): Model {
        let var1:
            { field_7388: number; field_7389: number; vertexA: number; vertexB: number; vertexC: number; field_7390: number }[] | undefined;
        if (this.particleEmitter !== undefined) {
            var1 = new Array<{
                field_7388: number;
                field_7389: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_7390: number;
            }>(this.particleEmitter.length);
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = this.particleEmitter[var2] as {
                    // 858 obf: g._pho
                    field_7388: number;
                    // 858 obf: g._php
                    field_7389: number;
                    // 858 obf: g._cbl
                    vertexA: number;
                    // 858 obf: g._cbm
                    vertexB: number;
                    // 858 obf: g._cbn
                    vertexC: number;
                    // 858 obf: g._phq
                    field_7390: number;
                    // 858 obf: g._phs
                    field_7392: number;
                    // 858 obf: g._phu
                    field_7393: number;
                };
                var1[var2] = {
                    field_7388: var3.field_7388,
                    field_7389: var3.field_7389,
                    vertexA: var3.vertexA,
                    vertexB: var3.vertexB,
                    vertexC: var3.vertexC,
                    field_7390: var3.field_7390
                };
            }
        }
        let var4: { field_7392: number; field_7393: number }[] | undefined;
        if (this.field_7391 !== undefined) {
            var4 = new Array<{ field_7392: number; field_7393: number }>(this.field_7391.length);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = this.field_7391[var5] as {
                    // 858 obf: g._pho
                    field_7388: number;
                    // 858 obf: g._php
                    field_7389: number;
                    // 858 obf: g._cbl
                    vertexA: number;
                    // 858 obf: g._cbm
                    vertexB: number;
                    // 858 obf: g._cbn
                    vertexC: number;
                    // 858 obf: g._phq
                    field_7390: number;
                    // 858 obf: g._phs
                    field_7392: number;
                    // 858 obf: g._phu
                    field_7393: number;
                };
                var4[var5] = {
                    field_7392: var6.field_7392,
                    field_7393: var6.field_7393
                };
            }
        }
        let var7: { field_7240: number; field_7394: number; field_7395: number | undefined; field_7242: number }[] | undefined;
        if (this.billboard !== undefined) {
            var7 = new Array<{ field_7240: number; field_7394: number; field_7395: number | undefined; field_7242: number }>(
                this.billboard.length
            );
            for (let var8 = 0; var8 < var7.length; var8++) {
                const var9 = this.billboard[var8];
                var7[var8] = {
                    field_7240: var9.field_7240,
                    field_7394: var9.field_7394,
                    field_7395: var9.field_7395,
                    field_7242: var9.field_7242
                };
            }
        }
        let var10: Int32Array[] | undefined;
        if (this.field_7357 !== undefined) {
            var10 = [];
            for (let var11 = 0; var11 < this.field_7357.length; var11++) {
                if (this.field_7357[var11] !== undefined) {
                    var10[var11] = new Int32Array(this.field_7357[var11].buffer.slice(0));
                }
            }
        }
        return new (ModelImpl as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof ModelImpl)(
            undefined,
            undefined,
            {
                field_7351: this.field_7351,
                vertexCount: this.vertexCount,
                field_7352: this.field_7352,
                field_7353: new Int32Array(this.field_7353!.buffer.slice(0)),
                field_7354: new Int32Array(this.field_7354!.buffer.slice(0)),
                field_7355: new Int32Array(this.field_7355!.buffer.slice(0)),
                field_7356: this.field_7356 === undefined ? undefined : new Int32Array(this.field_7356.buffer.slice(0)),
                field_7357: var10,
                vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
                field_7358: this.field_7358 === undefined ? undefined : new Uint16Array(this.field_7358.buffer.slice(0)),
                faceCount: this.faceCount,
                field_7359: this.field_7359 === undefined ? undefined : new Int16Array(this.field_7359.buffer.slice(0)),
                field_7360: this.field_7360 === undefined ? undefined : new Int16Array(this.field_7360.buffer.slice(0)),
                field_7361: this.field_7361 === undefined ? undefined : new Int16Array(this.field_7361.buffer.slice(0)),
                field_7362: this.field_7362 === undefined ? undefined : new Int8Array(this.field_7362.buffer.slice(0)),
                field_7363: this.field_7363 === undefined ? undefined : new Int8Array(this.field_7363.buffer.slice(0)),
                field_7364: this.field_7364,
                field_7365: this.field_7365 === undefined ? undefined : new Uint16Array(this.field_7365.buffer.slice(0)),
                field_7366: this.field_7366 === undefined ? undefined : new Uint16Array(this.field_7366.buffer.slice(0)),
                field_7367: this.field_7367 === undefined ? undefined : new Int8Array(this.field_7367.buffer.slice(0)),
                field_7368: this.field_7368,
                faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
                field_7369: this.field_7369 === undefined ? undefined : new Int32Array(this.field_7369.buffer.slice(0)),
                field_7370: this.field_7370 === undefined ? undefined : new Int16Array(this.field_7370.buffer.slice(0)),
                field_7371: this.field_7371 === undefined ? undefined : new Uint8Array(this.field_7371.buffer.slice(0)),
                field_7372: this.field_7372 === undefined ? undefined : new Uint8Array(this.field_7372.buffer.slice(0)),
                field_7373: this.field_7373 === undefined ? undefined : new Uint8Array(this.field_7373.buffer.slice(0)),
                faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
                field_7374: this.field_7374,
                field_7375: this.field_7375 === undefined ? undefined : new Int8Array(this.field_7375.buffer.slice(0)),
                field_7376: this.field_7376 === undefined ? undefined : new Int16Array(this.field_7376.buffer.slice(0)),
                field_7377: this.field_7377 === undefined ? undefined : new Int16Array(this.field_7377.buffer.slice(0)),
                field_7378: this.field_7378 === undefined ? undefined : new Int16Array(this.field_7378.buffer.slice(0)),
                field_7379: this.field_7379 === undefined ? undefined : new Int32Array(this.field_7379.buffer.slice(0)),
                field_7380: this.field_7380 === undefined ? undefined : new Int32Array(this.field_7380.buffer.slice(0)),
                field_7381: this.field_7381 === undefined ? undefined : new Int32Array(this.field_7381.buffer.slice(0)),
                field_7382: this.field_7382 === undefined ? undefined : new Int8Array(this.field_7382.buffer.slice(0)),
                field_7383: this.field_7383 === undefined ? undefined : new Int8Array(this.field_7383.buffer.slice(0)),
                field_7384: this.field_7384 === undefined ? undefined : new Int8Array(this.field_7384.buffer.slice(0)),
                field_7385: this.field_7385 === undefined ? undefined : new Int8Array(this.field_7385.buffer.slice(0)),
                field_7386: this.field_7386 === undefined ? undefined : new Int8Array(this.field_7386.buffer.slice(0)),
                field_7387: this.field_7387,
                field_7265: this.field_7265 === undefined ? undefined : new Float32Array(this.field_7265.buffer.slice(0)),
                v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
                particleEmitter: var1,
                field_7391: var4,
                billboard: var7
            }
        );
    }

    // 858 obf: g.fau._gmk
    method_5696(arg0: {
        // 858 obf: g._bhw
        method_5602: (arg0: number) => { getMaterialID: () => number };
    }): number[] {
        let var1 = 0;
        const var2: Record<number, number> = {};
        const var3 = new Array<number>(0);
        if (this.faceMaterials !== undefined) {
            for (let var4 = 0; var4 < this.faceCount; var4++) {
                const var5 = this.faceMaterials[var4];
                if (var5 !== field_8022) {
                    if (var2[var5] === undefined) {
                        var3[var1++] = var5;
                        var2[var5] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let var6 = 0; var6 < this.billboard.length; var6++) {
                const var7 = arg0.method_5602(this.billboard[var6].field_7240);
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

    // 858 obf: g.fau.translate
    translate(arg0: number[]): undefined;
    translate(this: Model, arg0: number[]): undefined {
        if (arg0[0] === 0 && arg0[1] === 0 && arg0[2] === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_7353![var1] += arg0[0];
            this.field_7354![var1] += arg0[1];
            this.field_7355![var1] += arg0[2];
        }
        method_6082.call(this);
    }

    // 858 obf: g.fau.rotate
    rotate(arg0: number[]): void {
        if (arg0[2] != 0) {
            const var1 = Trig.sin(arg0[2]);
            const var2 = Trig.cos(arg0[2]);
            for (let var3 = 0; var3 < this.vertexCount; var3++) {
                const var4 = (this.field_7353![var3] * var2 - this.field_7354![var3] * var1) >> Trig.field_6991;
                this.field_7354![var3] = (this.field_7354![var3] * var2 + this.field_7353![var3] * var1) >> Trig.field_6991;
                this.field_7353![var3] = var4;
            }
        }
        if (arg0[0] != 0) {
            const var5 = Trig.sin(arg0[0]);
            const var6 = Trig.cos(arg0[0]);
            for (let var7 = 0; var7 < this.vertexCount; var7++) {
                const var8 = (this.field_7354![var7] * var6 + this.field_7355![var7] * var5) >> Trig.field_6991;
                this.field_7355![var7] = (this.field_7355![var7] * var6 - this.field_7354![var7] * var5) >> Trig.field_6991;
                this.field_7354![var7] = var8;
            }
        }
        if (arg0[1] != 0) {
            const var9 = Trig.sin(arg0[1]);
            const var10 = Trig.cos(arg0[1]);
            for (let var11 = 0; var11 < this.vertexCount; var11++) {
                const var12 = (this.field_7355![var11] * var9 + this.field_7353![var11] * var10) >> Trig.field_6991;
                this.field_7355![var11] = (this.field_7355![var11] * var10 - this.field_7353![var11] * var9) >> Trig.field_6991;
                this.field_7353![var11] = var12;
            }
        }
    }

    // 858 obf: g.fau._plb
    method_5780(arg0: number): undefined;
    method_5780(this: Model, arg0: number): undefined {
        if (arg0 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_7353![var1] <<= arg0;
            this.field_7354![var1] <<= arg0;
            this.field_7355![var1] <<= arg0;
        }
        if (this.field_7374 > 0) {
            if (this.field_7379 !== undefined) {
                for (let var2 = 0; var2 < this.field_7379.length; var2++) {
                    this.field_7379[var2] <<= arg0;
                    this.field_7380![var2] <<= arg0;
                    if (this.field_7375![var2] !== 1) {
                        this.field_7381![var2] <<= arg0;
                    }
                }
            }
        }
        method_6082.call(this);
    }

    // 858 obf: g.fau.scale
    scale(arg0: number, arg1: number, arg2: number): undefined;
    scale(this: Model, arg0: number, arg1: number, arg2: number): undefined {
        if (arg0 === 1 && arg1 === 1 && arg2 === 1) {
            return;
        }
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_7353![var1] *= arg0;
            this.field_7354![var1] *= arg1;
            this.field_7355![var1] *= arg2;
        }
        if (this.field_7374 > 0) {
            if (this.field_7379 !== undefined) {
                for (let var2 = 0; var2 < this.field_7379.length; var2++) {
                    this.field_7379[var2] *= arg0;
                    this.field_7380![var2] *= arg1;
                    if (this.field_7375![var2] !== 1) {
                        this.field_7381![var2] *= arg2;
                    }
                }
            }
        }
        method_6082.call(this);
    }

    // 858 obf: g.fau._plc
    method_5781(): void;
    method_5781(this: Model): void {
        for (let var1 = 0; var1 < this.vertexCount; var1++) {
            this.field_7355![var1] = -this.field_7355![var1];
        }
        const var2 = this.field_7360;
        this.field_7360 = this.field_7361;
        this.field_7361 = var2;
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
        method_6082.call(this);
    }

    // 858 obf: g.fau._ple
    method_5782(arg0: ArrayLike<number>, arg1: ArrayLike<number>): void;
    method_5782(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_7366![var2];
            for (let var4 = 0; var4 < arg0.length; var4++) {
                if (var3 === arg0[var4]) {
                    this.field_7366![var2] = arg1[var4];
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_6082.call(this);
        }
    }

    // 858 obf: g.fau._plg
    method_5783(arg0: number, arg1: number): void;
    method_5783(this: Model, arg0: number, arg1: number): void {
        let var1 = false;
        for (let var2 = 0; var2 < this.faceCount; var2++) {
            const var3 = this.field_7366![var2];
            if (var3 === arg0) {
                this.field_7366![var2] = arg1;
                var1 = true;
            }
        }
        if (var1) {
            method_6082.call(this);
        }
    }

    // 858 obf: g.fau._pli
    method_5784(arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined;
    method_5784(this: Model, arg0: ArrayLike<number>, arg1: ArrayLike<number>): undefined {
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
                        var5 = field_8022;
                    }
                    this.faceMaterials[var2] = var5;
                    var1 = true;
                    break;
                }
            }
        }
        if (var1) {
            method_6082.call(this);
        }
    }

    // 858 obf: g.fau._plk
    method_5785(arg0: number): void;
    method_5785(this: Model, arg0: number): void {
        for (let var1 = 0; var1 < this.faceCount; var1++) {
            const var2 = this.field_7366![var1];
            let var3 = ((var2 & 127) * arg0) >> 7;
            if (var3 < 0) {
                var3 = 0;
            } else if (var3 > 127) {
                var3 = 127;
            }

            this.field_7366![var1] = (var2 & -128) | var3;
        }
        this.field_7368 = arg0;
        method_6082.call(this);
    }

    // 858 obf: g.fau._pln
    method_5786(): undefined {
        if (this.field_7356 === undefined || this.field_7357 !== undefined) {
            return;
        }
        const var1 = new Array<number>(400);
        let var2 = 0;
        const var3 = this.field_7352;
        for (let var4 = 0; var4 < var3; var4++) {
            const var5 = this.field_7356[var4];
            if (var5 !== field_8019) {
                if (var1[var5] === undefined) {
                    var1[var5] = 0;
                }
                var1[var5]++;
                if (var5 > var2) {
                    var2 = var5;
                }
            }
        }
        this.field_7357 = new Array<Int32Array<ArrayBuffer>>(var2 + 1);
        for (let var6 = 0; var6 <= var2; var6++) {
            if (var1[var6] !== undefined) {
                this.field_7357[var6] = new Int32Array(var1[var6]);
                var1[var6] = 0;
            }
        }
        for (let var7 = 0; var7 < var3; var7++) {
            const var8 = this.field_7356[var7];
            if (var8 !== field_8019) {
                this.field_7357[var8][var1[var8]++] = var7;
            }
        }
    }

    // 858 obf: g.fau._glq
    method_5620(arg0?: unknown): undefined {
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: g.fau.v
method_6082 = function initializeModel(this: Model): void {
    this.field_7396 = field_8018++;
};

// 858 obf: g.fau.K
method_6083 = function initializeModel(this: Model, arg0: Packet | undefined): void {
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
    if (var11 !== HillChange.field_7233) {
        throw new Error('2762 ' + var11);
    }
    this.field_7398 = var4.g1();
    this.field_7351 = var4.g1();
    var4.setPos(arg0!.getSize() - field_8041);
    this.vertexCount = var4.g2();
    this.faceCount = var4.g2();
    this.field_7374 = var4.g2();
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
    if (this.field_7374 > 0) {
        this.field_7375 = new Int8Array(this.field_7374);
        var4.setPos(field_8040);
        for (let var35 = 0; var35 < this.field_7374; var35++) {
            const var36 = (this.field_7375[var35] = var4.g1s());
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
    let var37 = field_8040 + this.field_7374;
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
    if (this.field_7351 === 14) {
        var54 = 7;
    } else if (this.field_7351 >= 15) {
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
        var64.pos = arg0!.getSize() - field_8041 - 1;
        var64.pos -= var64.g1() - 1;
        this.field_7387 = var64.g2();
        const var65 = var64.g2();
        const var66 = var64.g2();
        var60 = var59 + var65;
        var61 = var60 + var66;
        var62 = var61 + this.vertexCount;
        var63 = var62 + this.field_7387 * 2;
    }
    this.field_7353 = new Int32Array(this.vertexCount);
    this.field_7354 = new Int32Array(this.vertexCount);
    this.field_7355 = new Int32Array(this.vertexCount);
    this.field_7359 = new Int16Array(this.faceCount);
    this.field_7360 = new Int16Array(this.faceCount);
    this.field_7361 = new Int16Array(this.faceCount);
    if (var24 === 1) {
        this.field_7356 = new Int32Array(this.vertexCount);
    }
    if (var13) {
        this.field_7362 = new Int8Array(this.faceCount);
    }
    if (var20 === 255) {
        this.field_7363 = new Int8Array(this.faceCount);
    } else {
        this.field_7364 = var20;
    }
    if (var21) {
        this.field_7367 = new Int8Array(this.faceCount);
    }
    if (var22) {
        this.field_7369 = new Int32Array(this.faceCount);
    }
    if (var23 === 1) {
        this.faceMaterials = new Uint16Array(this.faceCount);
        if (this.field_7374 > 0 || this.field_7387 > 0) {
            this.field_7365 = new Uint16Array(this.faceCount);
        }
    }
    this.field_7366 = new Uint16Array(this.faceCount);
    if (this.field_7374 > 0) {
        this.field_7376 = new Int16Array(this.field_7374);
        this.field_7377 = new Int16Array(this.field_7374);
        this.field_7378 = new Int16Array(this.field_7374);
        if (var33 > 0) {
            this.field_7379 = new Int32Array(this.field_7374);
            this.field_7380 = new Int32Array(this.field_7374);
            this.field_7381 = new Int32Array(this.field_7374);
            this.field_7385 = new Int8Array(this.field_7374);
            this.field_7386 = new Int8Array(this.field_7374);
            this.field_7382 = new Int8Array(this.field_7374);
        }
        if (var34 > 0) {
            this.field_7383 = new Int8Array(this.field_7374);
            this.field_7384 = new Int8Array(this.field_7374);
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
        var67 = this.field_7353[var70] = var67 + var72;
        var68 = this.field_7354[var70] = var68 + var73;
        var69 = this.field_7355[var70] = var69 + var74;
        if (var24 === 1) {
            if (var16) {
                this.field_7356![var70] = var8.gSmart1or2null();
            } else {
                this.field_7356![var70] = var8.g1();
                if (this.field_7356![var70] === 255) {
                    this.field_7356![var70] = field_8019;
                }
            }
        }
    }
    if (this.field_7387 > 0) {
        var4.setPos(var61);
        var5.setPos(var62);
        var6.setPos(var63);
        this.field_7358 = new Uint16Array(this.vertexCount);
        for (var2 = 0, var3 = 0; var2 < this.vertexCount; ++var2) {
            this.field_7358[var2] = var3;
            var3 += var4.g1();
        }
        this.field_7371 = new Uint8Array(this.faceCount);
        this.field_7372 = new Uint8Array(this.faceCount);
        this.field_7373 = new Uint8Array(this.faceCount);
        this.field_7265 = new Float32Array(this.field_7387);
        this.v = new Float32Array(this.field_7387);
        for (var2 = 0; var2 < this.field_7387; ++var2) {
            this.field_7265[var2] = var5.g2s() / 4096;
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
        this.field_7366[var75] = var4.g2();
        if (var13) {
            this.field_7362![var75] = var5.g1();
        }
        if (var20 === 255) {
            this.field_7363![var75] = var6.g1();
        }
        if (var21 === 1) {
            this.field_7367![var75] = var7.g1();
        }
        if (var22 === 1) {
            if (var17) {
                this.field_7369![var75] = var8.gSmart1or2null();
            } else {
                this.field_7369![var75] = var8.g1();
                if (this.field_7369![var75] === 255) {
                    this.field_7369![var75] = -1;
                }
            }
        }
        if (var23 === 1) {
            this.faceMaterials![var75] = var9.g2() - 1;
        }
        if (this.field_7365 !== undefined) {
            if (this.faceMaterials![var75] !== field_8022) {
                if (this.field_7351 >= 16) {
                    this.field_7365[var75] = var10.gSmart1or2() - 1;
                } else {
                    this.field_7365[var75] = var10.g1() - 1;
                }
            } else {
                this.field_7365[var75] = field_8023;
            }
        }
    }
    this.field_7352 = -1;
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
            this.field_7359[var83] = var79;
            this.field_7360[var83] = var80;
            this.field_7361[var83] = var81;
            if (var79 > this.field_7352) {
                this.field_7352 = var79;
            }
            if (var80 > this.field_7352) {
                this.field_7352 = var80;
            }
            if (var81 > this.field_7352) {
                this.field_7352 = var81;
            }
        } else if (var85 === 2) {
            var80 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_7359[var83] = var79;
            this.field_7360[var83] = var80;
            this.field_7361[var83] = var81;
            if (var81 > this.field_7352) {
                this.field_7352 = var81;
            }
        } else if (var85 === 3) {
            var79 = var81;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_7359[var83] = var79;
            this.field_7360[var83] = var80;
            this.field_7361[var83] = var81;
            if (var81 > this.field_7352) {
                this.field_7352 = var81;
            }
        } else if (var85 === 4) {
            const var86 = var79;
            var79 = var80;
            var80 = var86;
            var81 = var4.gSmart1or2s() + var82;
            var82 = var81;
            this.field_7359[var83] = var79;
            this.field_7360[var83] = var80;
            this.field_7361[var83] = var81;
            if (var81 > this.field_7352) {
                this.field_7352 = var81;
            }
        }

        if (this.field_7387 > 0) {
            if ((var84 & 8) !== 0) {
                this.field_7371![var83] = var6.g1();
                this.field_7372![var83] = var6.g1();
                this.field_7373![var83] = var6.g1();
            }
        }
    }
    this.field_7352++;
    var4.setPos(var52);
    var5.setPos(var53);
    var6.setPos(var55);
    var7.setPos(var56);
    var8.setPos(var57);
    var9.setPos(var58);
    for (let var87 = 0; var87 < this.field_7374; var87++) {
        const var88 = this.field_7375![var87];
        if (var88 === 0) {
            this.field_7376![var87] = var4.g2s();
            this.field_7377![var87] = var4.g2s();
            this.field_7378![var87] = var4.g2s();
        } else {
            this.field_7376![var87] = var5.g2s();
            this.field_7377![var87] = var5.g2s();
            this.field_7378![var87] = var5.g2s();
            if (this.field_7351 < 15) {
                this.field_7379![var87] = var6.g2();
                if (this.field_7351 < 14) {
                    this.field_7380![var87] = var6.g2();
                } else {
                    this.field_7380![var87] = var6.g3();
                }
                this.field_7381![var87] = var6.g2();
            } else {
                this.field_7379![var87] = var6.g3();
                this.field_7380![var87] = var6.g3();
                this.field_7381![var87] = var6.g3();
            }
            this.field_7385![var87] = var7.g1();
            this.field_7386![var87] = var8.g1s();
            this.field_7382![var87] = var9.g1s();
            if (var88 === 2) {
                this.field_7383![var87] = var9.g1s();
                this.field_7384![var87] = var9.g1s();
            }
        }
    }
    var4.setPos(var59);
    if (var14) {
        const var89 = var4.g1();
        if (var89 > 0) {
            this.particleEmitter = new Array<{
                field_7388: number;
                field_7390: number;
                field_7389: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
            }>(var89);
            for (let var90 = 0; var90 < var89; var90++) {
                const var91 = var4.g2();
                const var92 = var4.g2();
                let var93 = var20;
                if (var20 === 255) {
                    var93 = this.field_7363![var92];
                }
                this.particleEmitter[var90] = {
                    field_7388: var91,
                    field_7389: var92,
                    vertexA: this.field_7359[var92],
                    vertexB: this.field_7360[var92],
                    vertexC: this.field_7361[var92],
                    field_7390: var93
                };
            }
        }
        const var94 = var4.g1();
        if (var94 > 0) {
            this.field_7391 = new Array<{ field_7392: number; field_7393: number }>(var94);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = var4.g2();
                const var97 = var4.g2();
                this.field_7391[var95] = {
                    field_7392: var96,
                    field_7393: var97
                };
            }
        }
    }
    if (var15) {
        const var98 = var4.g1();
        if (var98 > 0) {
            this.billboard = new Array<{ field_7240: number; field_7394: number; field_7242: number; field_7395: number | undefined }>(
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
                    field_7240: var100,
                    field_7394: var101,
                    field_7395: var1,
                    field_7242: var102
                };
            }
        }
    }
};

// 858 obf: g.fau.k
method_6084 = function initializeModel(
    this: Model,
    arg0:
        | {
              getVertexCount: () => number;
              getFaceCount: () => number;
              method_5746: () => number;
              field_7387: number;
              method_5689: () => number;
              method_5747: () => number;
              method_5597: () => number;
              method_5748: () => unknown;
              method_5611: () => unknown;
              method_5749: () => number;
              method_5750: () => unknown;
              method_5751: () => unknown;
              hasFaceMaterials: () => number | boolean;
              method_5752: () => number | boolean;
              vertexCount: number;
              method_5682: (arg0: number) => number;
              method_5683: (arg0: number) => number;
              method_5686: (arg0: number) => number;
              method_5688: (arg0: number) => number;
              faceCount: number;
              field_7359: number[];
              field_7360: number[];
              field_7361: number[];
              field_7353: number[];
              field_7354: number[];
              field_7355: number[];
              field_7358: number[];
              field_7265: number[];
              v: number[];
              field_7356: number[];
              method_5753: (arg0: number) => number;
              method_5612: (arg0: number) => number;
              method_5754: (arg0: number) => number;
              getFaceMaterial: (arg0: number) => unknown;
              method_5605: (arg0: number) => unknown;
              field_7371: number[];
              field_7372: number[];
              field_7373: number[];
              method_5755: (arg0: number) => number;
              method_5690: (arg0: number) => number;
              method_5756: (arg0: number, arg1: number) => number;
              method_5757: (arg0: number) => number;
              method_5758: (arg0: number) => number;
              method_5759: (arg0: number) => number;
              field_7365: number[];
              method_5760: (arg0: number) => number;
              method_5761: (arg0: number) => unknown;
              method_5762: (arg0: number) => unknown;
              method_5763: (arg0: number) => unknown;
              method_5764: (arg0: number) => number;
              method_5765: (arg0: number) => number;
              method_5766: (arg0: number) => number;
              method_5767: (arg0: number) => number;
              method_5768: (arg0: number) => number;
              method_5769: (arg0: number) => number;
              method_5770: (arg0: number) => number;
              method_5771: (arg0: number) => number;
              method_5621: (arg0: unknown) => number;
              method_5622: (arg0: unknown) => number;
              method_5623: (arg0: unknown) => number;
              method_5604: (arg0: unknown) => number;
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
    this.field_7364 = undefined;
    for (let var11 = 0; var11 < arg0!.length; var11++) {
        const var12: {
            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._pit
            method_5746: () => number;
            // 858 obf: g._phm
            field_7387: number;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjv
            method_5747: () => number;

            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pig
            method_5748: () => unknown;

            // 858 obf: g._gmu
            method_5611: () => unknown;

            // 858 obf: g._pik
            method_5749: () => number;

            // 858 obf: g._piq
            method_5750: () => unknown;

            // 858 obf: g._pim
            method_5751: () => unknown;

            // 858 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 858 obf: g._pis
            method_5752: () => number | boolean;
            // 858 obf: g._pff
            vertexCount: number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number;
            // 858 obf: g._cab
            faceCount: number;
            // 858 obf: g._pfq
            field_7359: number[];
            // 858 obf: g._pfr
            field_7360: number[];
            // 858 obf: g._pfs
            field_7361: number[];
            // 858 obf: g._pfj
            field_7353: number[];
            // 858 obf: g._pfl
            field_7354: number[];
            // 858 obf: g._pfm
            field_7355: number[];
            // 858 obf: g._pfp
            field_7358: number[];
            // 858 obf: g._gmc
            field_7265: number[];
            // 858 obf: g._gmd
            v: number[];
            // 858 obf: g._pfn
            field_7356: number[];

            // 858 obf: g._pih
            method_5753: (arg0: number) => number;

            // 858 obf: g._pii
            method_5612: (arg0: number) => number;

            // 858 obf: g._pir
            method_5754: (arg0: number) => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => unknown;
            // 858 obf: g._pgj
            field_7371: number[];
            // 858 obf: g._pgl
            field_7372: number[];
            // 858 obf: g._pgn
            field_7373: number[];

            // 858 obf: g._pio
            method_5755: (arg0: number) => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjs
            method_5756: (arg0: number, arg1: number) => number;

            // 858 obf: g._pjq
            method_5757: (arg0: number) => number;

            // 858 obf: g._pjx
            method_5758: (arg0: number) => number;

            // 858 obf: g._pjz
            method_5759: (arg0: number) => number;
            // 858 obf: g._pga
            field_7365: number[];

            // 858 obf: g._piv
            method_5760: (arg0: number) => number;

            // 858 obf: g._pix
            method_5761: (arg0: number) => unknown;

            // 858 obf: g._piy
            method_5762: (arg0: number) => unknown;

            // 858 obf: g._piz
            method_5763: (arg0: number) => unknown;

            // 858 obf: g._pja
            method_5764: (arg0: number) => number;

            // 858 obf: g._pjc
            method_5765: (arg0: number) => number;

            // 858 obf: g._pje
            method_5766: (arg0: number) => number;

            // 858 obf: g._pjk
            method_5767: (arg0: number) => number;

            // 858 obf: g._pjm
            method_5768: (arg0: number) => number;

            // 858 obf: g._pjg
            method_5769: (arg0: number) => number;

            // 858 obf: g._pji
            method_5770: (arg0: number) => number;

            // 858 obf: g._pjj
            method_5771: (arg0: number) => number;

            // 858 obf: g._gll
            method_5621: (arg0: unknown) => number;

            // 858 obf: g._gln
            method_5622: (arg0: unknown) => number;

            // 858 obf: g._glp
            method_5623: (arg0: unknown) => number;

            // 858 obf: g._bhz
            method_5604: (arg0: unknown) => number;
        } = arg0![var11];
        if (var12 !== null && var12 !== undefined) {
            this.vertexCount += var12.getVertexCount();
            this.faceCount += var12.getFaceCount();
            this.field_7374 += var12.method_5746();
            this.field_7387 += var12.field_7387;
            var8 += var12.method_5689();
            var9 += var12.method_5747();
            var10 += var12.method_5597();
            var2 = +var2 | +(var12.method_5748() as number);
            if (var12.method_5611()) {
                var3 = true;
            } else {
                if (this.field_7364 === undefined) {
                    this.field_7364 = var12.method_5749();
                }
                if (this.field_7364 !== var12.method_5749()) {
                    var3 = true;
                }
            }
            var4 = +var4 | +(var12.method_5750() as number);
            var5 = +var5 | +(var12.method_5751() as number);
            var6 = +var6 | +var12.hasFaceMaterials();
            var7 = +var7 | +var12.method_5752();
        }
    }
    this.field_7353 = new Int32Array(this.vertexCount);
    this.field_7354 = new Int32Array(this.vertexCount);
    this.field_7355 = new Int32Array(this.vertexCount);
    this.field_7356 = new Int32Array(this.vertexCount);
    this.vertexSource = new Int16Array(this.vertexCount);
    this.field_7359 = new Int16Array(this.faceCount);
    this.field_7360 = new Int16Array(this.faceCount);
    this.field_7361 = new Int16Array(this.faceCount);
    if (var2) {
        this.field_7362 = new Int8Array(this.faceCount);
    }
    if (var3) {
        this.field_7363 = new Int8Array(this.faceCount);
    }
    if (var4) {
        this.field_7367 = new Int8Array(this.faceCount);
    }
    if (var5) {
        this.field_7365 = new Uint16Array(this.faceCount);
    }
    this.field_7366 = new Uint16Array(this.faceCount);
    if (var6) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (var7) {
        this.field_7369 = new Int32Array(this.faceCount);
    }
    this.field_7370 = new Int16Array(this.faceCount);
    if (this.field_7374 > 0) {
        this.field_7375 = new Int8Array(this.field_7374);
        this.field_7376 = new Int16Array(this.field_7374);
        this.field_7377 = new Int16Array(this.field_7374);
        this.field_7378 = new Int16Array(this.field_7374);
        this.field_7379 = new Int32Array(this.field_7374);
        this.field_7380 = new Int32Array(this.field_7374);
        this.field_7381 = new Int32Array(this.field_7374);
        this.field_7385 = new Int8Array(this.field_7374);
        this.field_7386 = new Int8Array(this.field_7374);
        this.field_7382 = new Int8Array(this.field_7374);
        this.field_7383 = new Int8Array(this.field_7374);
        this.field_7384 = new Int8Array(this.field_7374);
    }
    if (var10 > 0) {
        this.billboard = new Array<{ field_7240: number; field_7394: number; field_7242: number; field_7395: number | undefined }>(var10);
    }
    if (var8 > 0) {
        this.particleEmitter = new Array<{
            field_7388: number;
            field_7390: number;
            field_7389: number;
            vertexA: number;
            vertexB: number;
            vertexC: number;
        }>(var8);
    }
    if (var9 > 0) {
        this.field_7391 = new Array<{ field_7392: number; field_7393: number }>(var9);
    }
    if (this.field_7387 > 0) {
        this.field_7265 = new Float32Array(this.field_7387);
        this.v = new Float32Array(this.field_7387);
        this.field_7358 = new Uint16Array(this.vertexCount);
        this.field_7371 = new Uint8Array(this.faceCount);
        this.field_7372 = new Uint8Array(this.faceCount);
        this.field_7373 = new Uint8Array(this.faceCount);
    }
    const var13 = new Uint8Array(this.vertexCount);
    const var14 = new Uint32Array(this.field_7387);
    const var15 = new Uint16Array(this.vertexCount);
    const var16 = new Uint8Array(this.vertexCount);
    const var17 = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.field_7374 = 0;
    this.field_7387 = 0;
    var8 = 0;
    var9 = 0;
    var10 = 0;
    for (let var18 = 0; var18 < arg0!.length; var18++) {
        const var19 = 1 << var18;
        const var20: {
            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._pit
            method_5746: () => number;
            // 858 obf: g._phm
            field_7387: number;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjv
            method_5747: () => number;

            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pig
            method_5748: () => unknown;

            // 858 obf: g._gmu
            method_5611: () => unknown;

            // 858 obf: g._pik
            method_5749: () => number;

            // 858 obf: g._piq
            method_5750: () => unknown;

            // 858 obf: g._pim
            method_5751: () => unknown;

            // 858 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 858 obf: g._pis
            method_5752: () => number | boolean;
            // 858 obf: g._pff
            vertexCount: number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number;
            // 858 obf: g._cab
            faceCount: number;
            // 858 obf: g._pfq
            field_7359: number[];
            // 858 obf: g._pfr
            field_7360: number[];
            // 858 obf: g._pfs
            field_7361: number[];
            // 858 obf: g._pfj
            field_7353: number[];
            // 858 obf: g._pfl
            field_7354: number[];
            // 858 obf: g._pfm
            field_7355: number[];
            // 858 obf: g._pfp
            field_7358: number[];
            // 858 obf: g._gmc
            field_7265: number[];
            // 858 obf: g._gmd
            v: number[];
            // 858 obf: g._pfn
            field_7356: number[];

            // 858 obf: g._pih
            method_5753: (arg0: number) => number;

            // 858 obf: g._pii
            method_5612: (arg0: number) => number;

            // 858 obf: g._pir
            method_5754: (arg0: number) => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => unknown;
            // 858 obf: g._pgj
            field_7371: number[];
            // 858 obf: g._pgl
            field_7372: number[];
            // 858 obf: g._pgn
            field_7373: number[];

            // 858 obf: g._pio
            method_5755: (arg0: number) => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjs
            method_5756: (arg0: number, arg1: number) => number;

            // 858 obf: g._pjq
            method_5757: (arg0: number) => number;

            // 858 obf: g._pjx
            method_5758: (arg0: number) => number;

            // 858 obf: g._pjz
            method_5759: (arg0: number) => number;
            // 858 obf: g._pga
            field_7365: number[];

            // 858 obf: g._piv
            method_5760: (arg0: number) => number;

            // 858 obf: g._pix
            method_5761: (arg0: number) => unknown;

            // 858 obf: g._piy
            method_5762: (arg0: number) => unknown;

            // 858 obf: g._piz
            method_5763: (arg0: number) => unknown;

            // 858 obf: g._pja
            method_5764: (arg0: number) => number;

            // 858 obf: g._pjc
            method_5765: (arg0: number) => number;

            // 858 obf: g._pje
            method_5766: (arg0: number) => number;

            // 858 obf: g._pjk
            method_5767: (arg0: number) => number;

            // 858 obf: g._pjm
            method_5768: (arg0: number) => number;

            // 858 obf: g._pjg
            method_5769: (arg0: number) => number;

            // 858 obf: g._pji
            method_5770: (arg0: number) => number;

            // 858 obf: g._pjj
            method_5771: (arg0: number) => number;

            // 858 obf: g._gll
            method_5621: (arg0: unknown) => number;

            // 858 obf: g._gln
            method_5622: (arg0: unknown) => number;

            // 858 obf: g._glp
            method_5623: (arg0: unknown) => number;

            // 858 obf: g._bhz
            method_5604: (arg0: unknown) => number;
        } = arg0![var18];
        if (var20 !== null && var20 !== undefined) {
            const var21 = new Uint8Array(var20.vertexCount);
            const var22 = var20.method_5597();
            for (let var23 = 0; var23 < var22; var23++) {
                this.billboard![var10++] = {
                    field_7240: var20.method_5682(var23),
                    field_7394: var20.method_5683(var23) + this.faceCount,
                    field_7395: var20.method_5686(var23),
                    field_7242: var20.method_5688(var23)
                };
            }
            for (let var24 = 0; var24 < var20.faceCount; var24++) {
                var17[0] = var20.field_7359[var24];
                var17[1] = var20.field_7360[var24];
                var17[2] = var20.field_7361[var24];
                for (let var25 = 0; var25 < 3; var25++) {
                    const var26 = var17[var25];
                    const var27 = var20.field_7353[var26];
                    const var28 = var20.field_7354[var26];
                    const var29 = var20.field_7355[var26];

                    for (var1 = 0; var1 < this.vertexCount; var1++) {
                        if (var27 == this.field_7353[var1] && var28 == this.field_7354[var1] && var29 == this.field_7355[var1]) {
                            this.vertexSource[var1] |= var19;
                            var15[var26] = var1;
                            break;
                        }
                    }
                    if (var20.field_7387 > 0 && var21[var26] === 0) {
                        const var30 =
                            (var26 < var20.vertexCount - 1 ? var20.field_7358[var26 + 1] : var20.field_7387) - var20.field_7358[var26];
                        for (let var31 = 0; var31 < var30; ++var31) {
                            this.field_7265![this.field_7387] = var20.field_7265[var20.field_7358[var26] + var31];
                            this.v![this.field_7387] = var20.v[var20.field_7358[var26] + var31];
                            var14[this.field_7387] = (var1 << 16) | (var13[var1] + var31);
                            this.field_7387++;
                        }
                        var16[var26] = var13[var1];
                        var13[var1] += var30;
                        var21[var26] = 1;
                    }
                    if (var1 >= this.vertexCount) {
                        this.field_7353[this.vertexCount] = var27;
                        this.field_7354[this.vertexCount] = var28;
                        this.field_7355[this.vertexCount] = var29;
                        this.vertexSource[this.vertexCount] = var19;
                        this.field_7356[this.vertexCount] = var20.field_7356 != null ? var20.field_7356[var26] : field_8019;
                        var15[var26] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            const var32 = var20.getFaceCount();
            for (let var33 = 0; var33 < var32; var33++) {
                if (var2) {
                    if (var20.method_5748()) {
                        this.field_7362![this.faceCount] = var20.method_5753(var33);
                    }
                }
                if (var3) {
                    if (var20.method_5611()) {
                        this.field_7363![this.faceCount] = var20.method_5612(var33);
                    } else {
                        this.field_7363![this.faceCount] = var20.method_5749();
                    }
                }
                if (var4) {
                    if (var20.method_5750()) {
                        this.field_7367![this.faceCount] = var20.method_5754(var33);
                    } else {
                        this.field_7367![this.faceCount] = 0;
                    }
                }
                if (var6) {
                    if (var20.hasFaceMaterials() && var20.getFaceMaterial(var33) !== undefined) {
                        this.faceMaterials![this.faceCount] = var20.getFaceMaterial(var33) as number;
                    } else {
                        this.faceMaterials![this.faceCount] = field_8022;
                    }
                }
                if (var7) {
                    if (var20.method_5752() && var20.method_5605(var33) !== undefined) {
                        this.field_7369![this.faceCount] = var20.method_5605(var33) as number;
                    } else {
                        this.field_7369![this.faceCount] = field_8020;
                    }
                }
                if (var20.field_7387 > 0) {
                    this.field_7371![this.faceCount] = var20.field_7371[var33] + var16[var20.field_7359[var33]];
                    this.field_7372![this.faceCount] = var20.field_7372[var33] + var16[var20.field_7360[var33]];
                    this.field_7373![this.faceCount] = var20.field_7373[var33] + var16[var20.field_7361[var33]];
                }
                this.field_7359[this.faceCount] = var15[var20.field_7359[var33]];
                this.field_7360[this.faceCount] = var15[var20.field_7360[var33]];
                this.field_7361[this.faceCount] = var15[var20.field_7361[var33]];
                this.field_7370[this.faceCount] = var19;
                this.field_7366[this.faceCount] = var20.method_5755(var33);
                this.faceCount++;
            }
            const var34 = var20.method_5689();
            for (let var35 = 0; var35 < var34; var35++) {
                (this.particleEmitter![var8] as
                    | { field_7388: number; field_7390: number; field_7389: number; vertexA: number; vertexB: number; vertexC: number }
                    | { field_7388: number; vertexA: number; vertexB: number; vertexC: number; field_7390: number }) = {
                    field_7388: var20.method_5690(var35),
                    vertexA: var15[var20.method_5756(var35, 0)],
                    vertexB: var15[var20.method_5756(var35, 1)],
                    vertexC: var15[var20.method_5756(var35, 2)],
                    field_7390: var20.method_5757(var35)
                };
                var8++;
            }
            const var36 = var20.method_5747();
            for (let var37 = 0; var37 < var36; var37++) {
                this.field_7391![var9] = {
                    field_7392: var20.method_5758(var37),
                    field_7393: var15[var20.method_5759(var37)]
                };
                var9++;
            }
        }
    }
    if (this.field_7387 > 0) {
        (
            SortUtils.method_5744 as ((
                arg0: typeof var14,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: Float32Array<ArrayBufferLike> | undefined,
                arg3: number,
                arg4: number
            ) => void) &
                typeof SortUtils.method_5744
        )(var14, this.field_7265, this.v, 0, this.field_7387 - 1);
        for (let var38 = 0, var39 = 0; var38 < this.vertexCount; ++var38) {
            this.field_7358![var38] = var39;
            var39 += var13[var38];
        }
    }
    let var40 = 0;
    this.field_7352 = this.vertexCount;
    for (let var41 = 0; var41 < arg0!.length; var41++) {
        const var42 = 1 << var41;
        const var43: {
            // 858 obf: g._glj
            getVertexCount: () => number;

            // 858 obf: g._glw
            getFaceCount: () => number;

            // 858 obf: g._pit
            method_5746: () => number;
            // 858 obf: g._phm
            field_7387: number;

            // 858 obf: g._dmh
            method_5689: () => number;

            // 858 obf: g._pjv
            method_5747: () => number;

            // 858 obf: g._gmv
            method_5597: () => number;

            // 858 obf: g._pig
            method_5748: () => unknown;

            // 858 obf: g._gmu
            method_5611: () => unknown;

            // 858 obf: g._pik
            method_5749: () => number;

            // 858 obf: g._piq
            method_5750: () => unknown;

            // 858 obf: g._pim
            method_5751: () => unknown;

            // 858 obf: g._gmf
            hasFaceMaterials: () => number | boolean;

            // 858 obf: g._pis
            method_5752: () => number | boolean;
            // 858 obf: g._pff
            vertexCount: number;

            // 858 obf: g._pkb
            method_5682: (arg0: number) => number;

            // 858 obf: g._pkd
            method_5683: (arg0: number) => number;

            // 858 obf: g._pkl
            method_5686: (arg0: number) => number;

            // 858 obf: g._pkg
            method_5688: (arg0: number) => number;
            // 858 obf: g._cab
            faceCount: number;
            // 858 obf: g._pfq
            field_7359: number[];
            // 858 obf: g._pfr
            field_7360: number[];
            // 858 obf: g._pfs
            field_7361: number[];
            // 858 obf: g._pfj
            field_7353: number[];
            // 858 obf: g._pfl
            field_7354: number[];
            // 858 obf: g._pfm
            field_7355: number[];
            // 858 obf: g._pfp
            field_7358: number[];
            // 858 obf: g._gmc
            field_7265: number[];
            // 858 obf: g._gmd
            v: number[];
            // 858 obf: g._pfn
            field_7356: number[];

            // 858 obf: g._pih
            method_5753: (arg0: number) => number;

            // 858 obf: g._pii
            method_5612: (arg0: number) => number;

            // 858 obf: g._pir
            method_5754: (arg0: number) => number;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => unknown;

            // 858 obf: g._bib
            method_5605: (arg0: number) => unknown;
            // 858 obf: g._pgj
            field_7371: number[];
            // 858 obf: g._pgl
            field_7372: number[];
            // 858 obf: g._pgn
            field_7373: number[];

            // 858 obf: g._pio
            method_5755: (arg0: number) => number;

            // 858 obf: g._pjo
            method_5690: (arg0: number) => number;

            // 858 obf: g._pjs
            method_5756: (arg0: number, arg1: number) => number;

            // 858 obf: g._pjq
            method_5757: (arg0: number) => number;

            // 858 obf: g._pjx
            method_5758: (arg0: number) => number;

            // 858 obf: g._pjz
            method_5759: (arg0: number) => number;
            // 858 obf: g._pga
            field_7365: number[];

            // 858 obf: g._piv
            method_5760: (arg0: number) => number;

            // 858 obf: g._pix
            method_5761: (arg0: number) => unknown;

            // 858 obf: g._piy
            method_5762: (arg0: number) => unknown;

            // 858 obf: g._piz
            method_5763: (arg0: number) => unknown;

            // 858 obf: g._pja
            method_5764: (arg0: number) => number;

            // 858 obf: g._pjc
            method_5765: (arg0: number) => number;

            // 858 obf: g._pje
            method_5766: (arg0: number) => number;

            // 858 obf: g._pjk
            method_5767: (arg0: number) => number;

            // 858 obf: g._pjm
            method_5768: (arg0: number) => number;

            // 858 obf: g._pjg
            method_5769: (arg0: number) => number;

            // 858 obf: g._pji
            method_5770: (arg0: number) => number;

            // 858 obf: g._pjj
            method_5771: (arg0: number) => number;

            // 858 obf: g._gll
            method_5621: (arg0: unknown) => number;

            // 858 obf: g._gln
            method_5622: (arg0: unknown) => number;

            // 858 obf: g._glp
            method_5623: (arg0: unknown) => number;

            // 858 obf: g._bhz
            method_5604: (arg0: unknown) => number;
        } = arg0![var41];
        if (var43 !== null && var43 !== undefined) {
            if (var5) {
                const var44 = var43.getFaceCount();
                for (let var45 = 0; var45 < var44; var45++) {
                    const var46 = var43.method_5751() ? var43.field_7365[var45] : field_8023;
                    this.field_7365![var40++] = var46 !== field_8024 && var46 !== field_8023 ? var46 + this.field_7374 : var46;
                }
            }
            const var47 = var43.method_5746();
            for (let var48 = 0; var48 < var47; var48++) {
                const var49 = (this.field_7375![this.field_7374] = var43.method_5760(var48));
                if (var49 === 0) {
                    this.field_7376![this.field_7374] = method_6087.call(this, var43, var43.method_5761(var48), var42);
                    this.field_7377![this.field_7374] = method_6087.call(this, var43, var43.method_5762(var48), var42);
                    this.field_7378![this.field_7374] = method_6087.call(this, var43, var43.method_5763(var48), var42);
                }
                if (var49 >= 1 && var49 <= 3) {
                    this.field_7376![this.field_7374] = var43.method_5761(var48) as number;
                    this.field_7377![this.field_7374] = var43.method_5762(var48) as number;
                    this.field_7378![this.field_7374] = var43.method_5763(var48) as number;
                    this.field_7379![this.field_7374] = var43.method_5764(var48);
                    this.field_7380![this.field_7374] = var43.method_5765(var48);
                    this.field_7381![this.field_7374] = var43.method_5766(var48);
                    this.field_7385![this.field_7374] = var43.method_5767(var48);
                    this.field_7386![this.field_7374] = var43.method_5768(var48);
                    this.field_7382![this.field_7374] = var43.method_5769(var48);
                }
                if (var49 === 2) {
                    this.field_7383![this.field_7374] = var43.method_5770(var48);
                    this.field_7384![this.field_7374] = var43.method_5771(var48);
                }
                this.field_7374++;
            }
        }
    }
};

// 858 obf: g.fau.n
const method_6087 = function initializeModel(
    this: Model,
    arg0: {
        method_5621: (arg0: unknown) => number;
        method_5622: (arg0: unknown) => number;
        method_5623: (arg0: unknown) => number;
        method_5604: (arg0: unknown) => number;
    },
    arg1: unknown,
    arg2: number
): number {
    const var1 = arg0.method_5621(arg1);
    const var2 = arg0.method_5622(arg1);
    const var3 = arg0.method_5623(arg1);
    for (let var4 = 0; var4 < this.vertexCount; var4++) {
        if (var1 === this.field_7353![var4] && var2 === this.field_7354![var4] && var3 === this.field_7355![var4]) {
            this.vertexSource![var4] |= arg2;
            return var4;
        }
    }
    this.field_7353![this.vertexCount] = var1;
    this.field_7354![this.vertexCount] = var2;
    this.field_7355![this.vertexCount] = var3;
    this.vertexSource![this.vertexCount] = arg2;
    let var5 = arg0.method_5604(arg1);
    if (var5 === undefined) {
        var5 = field_8019;
    }
    this.field_7356![this.vertexCount] = var5;
    return this.vertexCount++;
};

// 858 obf: g.fau.j
method_6085 = function initializeModel(this: Model): void {
    let var1: number;

    if (this.field_7365 !== undefined) {
        const var2 = new Array<number>(this.field_7374);
        const var3 = new Array<number>(this.field_7374);
        const var4 = new Array<number>(this.field_7374);
        const var5 = new Array<number>(this.field_7374);
        const var6 = new Array<number>(this.field_7374);
        const var7 = new Array<number>(this.field_7374);
        for (let var8 = 0; var8 < this.field_7374; var8++) {
            var2[var8] = Number.MAX_VALUE;
            var3[var8] = -Number.MAX_VALUE;
            var4[var8] = Number.MAX_VALUE;
            var5[var8] = -Number.MAX_VALUE;
            var6[var8] = Number.MAX_VALUE;
            var7[var8] = -Number.MAX_VALUE;
        }
        for (let var9 = 0; var9 < this.faceCount; var9++) {
            if (this.field_7365[var9] !== field_8024 && this.field_7365[var9] !== field_8023) {
                const var10 = this.field_7365[var9];
                for (let var11 = 0; var11 < 3; var11++) {
                    if (var11 === 0) {
                        var1 = this.field_7359![var9];
                    } else if (var11 === 1) {
                        var1 = this.field_7360![var9];
                    } else {
                        var1 = this.field_7361![var9];
                    }

                    const var12 = this.field_7353![var1];
                    const var13 = -this.field_7354![var1];
                    const var14 = this.field_7355![var1];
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
        this.field_7399 = new Array<Float32Array>(this.field_7374);
        this.field_7400 = new Array<Float32Array>(this.field_7374);
        for (let var15 = 0; var15 < this.field_7374; var15++) {
            const var16 = this.field_7375![var15];
            if (var16 > 0) {
                this.field_7399[var15] = new Float32Array([
                    Math.floor((var2[var15] + var3[var15]) / 2),
                    Math.floor((var4[var15] + var5[var15]) / 2),
                    Math.floor((var6[var15] + var7[var15]) / 2)
                ]);
                if (var16 === 1) {
                    const var17 = this.field_7379![var15];
                    if (var17 === 0) {
                        field_8033[0] = 1;
                        field_8033[2] = 1;
                    } else if (var17 > 0) {
                        field_8033[0] = 1;
                        field_8033[2] = var17 / 1024;
                    } else {
                        field_8033[2] = 1;
                        field_8033[0] = -var17 / 1024;
                    }

                    field_8033[1] = 64 / this.field_7380![var15];
                } else if (var16 === 2) {
                    field_8033[0] = 64 / this.field_7379![var15];
                    field_8033[1] = 64 / this.field_7380![var15];
                    field_8033[2] = 64 / this.field_7381![var15];
                } else {
                    field_8033[0] = this.field_7379![var15] / 1024;
                    field_8033[1] = this.field_7380![var15] / 1024;
                    field_8033[2] = this.field_7381![var15] / 1024;
                }

                const var18 = (this.field_7385![var15] / 256) * (Math.PI * 2);
                let var19 = Math.cos(var18);
                let var20 = Math.sin(var18);
                field_8037[0] = var19;
                field_8037[1] = 0;
                field_8037[2] = var20;
                field_8037[3] = 0;
                field_8037[4] = 1;
                field_8037[5] = 0;
                field_8037[6] = -var20;
                field_8037[7] = 0;
                field_8037[8] = var19;
                let var21 = 1;
                let var22 = 0;
                var19 = this.field_7377![var15] / 32767;
                var20 = -Math.sqrt(1 - var19 * var19);
                const var23 = 1 - var19;
                const var24 = Math.sqrt(
                    this.field_7376![var15] * this.field_7376![var15] + this.field_7378![var15] * this.field_7378![var15]
                );
                if (var24 === 0 && var19 === 0) {
                    mat3_.set(field_8037, field_8038);
                } else {
                    if (var24 != 0) {
                        var21 = -this.field_7378![var15] / var24;
                        var22 = this.field_7376![var15] / var24;
                    }
                    field_8036[0] = var19 + var21 * var21 * var23;
                    field_8036[1] = var22 * var20;
                    field_8036[2] = var22 * var21 * var23;
                    field_8036[3] = -var22 * var20;
                    field_8036[4] = var19;
                    field_8036[5] = var21 * var20;
                    field_8036[6] = var21 * var22 * var23;
                    field_8036[7] = -var21 * var20;
                    field_8036[8] = var19 + var22 * var22 * var23;
                    field_8038[0] = field_8037[0] * field_8036[0] + field_8037[1] * field_8036[3] + field_8037[2] * field_8036[6];
                    field_8038[1] = field_8037[0] * field_8036[1] + field_8037[1] * field_8036[4] + field_8037[2] * field_8036[7];
                    field_8038[2] = field_8037[0] * field_8036[2] + field_8037[1] * field_8036[5] + field_8037[2] * field_8036[8];
                    field_8038[3] = field_8037[3] * field_8036[0] + field_8037[4] * field_8036[3] + field_8037[5] * field_8036[6];
                    field_8038[4] = field_8037[3] * field_8036[1] + field_8037[4] * field_8036[4] + field_8037[5] * field_8036[7];
                    field_8038[5] = field_8037[3] * field_8036[2] + field_8037[4] * field_8036[5] + field_8037[5] * field_8036[8];
                    field_8038[6] = field_8037[6] * field_8036[0] + field_8037[7] * field_8036[3] + field_8037[8] * field_8036[6];
                    field_8038[7] = field_8037[6] * field_8036[1] + field_8037[7] * field_8036[4] + field_8037[8] * field_8036[7];
                    field_8038[8] = field_8037[6] * field_8036[2] + field_8037[7] * field_8036[5] + field_8037[8] * field_8036[8];
                }
                field_8038[0] *= field_8033[0];
                field_8038[1] *= field_8033[0];
                field_8038[2] *= field_8033[0];
                field_8038[3] *= field_8033[1];
                field_8038[4] *= field_8033[1];
                field_8038[5] *= field_8033[1];
                field_8038[6] *= field_8033[2];
                field_8038[7] *= field_8033[2];
                field_8038[8] *= field_8033[2];
                mat3_.transpose(field_8038);
                this.field_7400[var15] = mat3_.toMat4(field_8038);
            }
        }
    }
};

// 858 obf: g.fau.E
method_6086 = function initializeModel(this: Model): void {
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
        if (this.faceMaterials !== undefined && this.faceMaterials[var4] !== field_8022) {
            let var11 = field_8023;
            if (this.field_7365 !== undefined) {
                var11 = this.field_7365[var4];
            }
            if (var11 === field_8023) {
                var5 = 0;
                var6 = 1;
                var7 = 1;
                var8 = 1;
                var9 = 0;
                var10 = 0;
            } else if (var11 === field_8024) {
                const var12 = this.field_7358![this.field_7359![var4]] + this.field_7371![var4];
                const var13 = this.field_7358![this.field_7360![var4]] + this.field_7372![var4];
                const var14 = this.field_7358![this.field_7361![var4]] + this.field_7373![var4];
                var5 = this.field_7265![var12];
                var6 = this.v![var12];
                var7 = this.field_7265![var13];
                var8 = this.v![var13];
                var9 = this.field_7265![var14];
                var10 = this.v![var14];
            } else {
                const var15 = this.field_7375![var11];
                if (var15 === 0) {
                    var1 = this.field_7359![var4];
                    var2 = this.field_7360![var4];
                    var3 = this.field_7361![var4];
                    const var16 = this.field_7376![var11];
                    const var17 = this.field_7377![var11];
                    const var18 = this.field_7378![var11];
                    const var19 = this.field_7353![var16];
                    const var20 = this.field_7354![var16];
                    const var21 = this.field_7355![var16];
                    const var22 = this.field_7353![var17] - var19;
                    const var23 = this.field_7354![var17] - var20;
                    const var24 = this.field_7355![var17] - var21;
                    const var25 = this.field_7353![var18] - var19;
                    const var26 = this.field_7354![var18] - var20;
                    const var27 = this.field_7355![var18] - var21;
                    const var28 = this.field_7353![var1] - var19;
                    const var29 = this.field_7354![var1] - var20;
                    const var30 = this.field_7355![var1] - var21;
                    const var31 = this.field_7353![var2] - var19;
                    const var32 = this.field_7354![var2] - var20;
                    const var33 = this.field_7355![var2] - var21;
                    const var34 = this.field_7353![var3] - var19;
                    const var35 = this.field_7354![var3] - var20;
                    const var36 = this.field_7355![var3] - var21;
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
                    var1 = this.field_7359![var4];
                    var2 = this.field_7360![var4];
                    var3 = this.field_7361![var4];
                    field_8026[0] = this.field_7353![var1];
                    field_8026[1] = -this.field_7354![var1];
                    field_8026[2] = this.field_7355![var1];
                    field_8027[0] = this.field_7353![var2];
                    field_8027[1] = -this.field_7354![var2];
                    field_8027[2] = this.field_7355![var2];
                    field_8028[0] = this.field_7353![var3];
                    field_8028[1] = -this.field_7354![var3];
                    field_8028[2] = this.field_7355![var3];
                    const var44 = this.field_7399![var11];
                    const var45 = this.field_7400![var11];
                    const var46 = this.field_7386![var11];
                    const var47 = this.field_7382![var11] / 256;
                    if (var15 === 1) {
                        const var48 = this.field_7381![var11] / 1024;
                        let var49: {
                            // 858 obf: g._gmc
                            field_7265: number;
                            // 858 obf: g._gmd
                            v: number;
                        } = method_6089(field_8026, var44, var45, var48, var46, var47);
                        var5 = var49.field_7265;
                        var6 = var49.v;
                        var49 = method_6089(field_8027, var44, var45, var48, var46, var47);
                        var7 = var49.field_7265;
                        var8 = var49.v;
                        var49 = method_6089(field_8028, var44, var45, var48, var46, var47);
                        var9 = var49.field_7265;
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
                        const var51 = this.field_7383![var11] / 256;
                        const var52 = this.field_7384![var11] / 256;
                        vec3.subtract(field_8027, field_8026, field_8029);
                        vec3.subtract(field_8028, field_8026, field_8030);
                        vec3.cross(field_8030, field_8029, field_8031);
                        mat4_.multiplyVec3(var45, field_8031, field_8032);
                        field_8033[0] = 1 / (64 / this.field_7379![var11]);
                        field_8033[1] = 1 / (64 / this.field_7380![var11]);
                        field_8033[2] = 1 / (64 / this.field_7381![var11]);
                        vec3.multiply(field_8032, field_8033);
                        const var53 = method_6090(field_8032);
                        let var54: {
                            // 858 obf: g._gmc
                            field_7265: number;
                            // 858 obf: g._gmd
                            v: number;
                        } = method_6091(field_8026, var44, var53, var45, var46, var47, var51, var52);
                        var5 = var54.field_7265;
                        var6 = var54.v;
                        var54 = method_6091(field_8027, var44, var53, var45, var46, var47, var51, var52);
                        var7 = var54.field_7265;
                        var8 = var54.v;
                        var54 = method_6091(field_8028, var44, var53, var45, var46, var47, var51, var52);
                        var9 = var54.field_7265;
                        var10 = var54.v;
                    } else if (var15 === 3) {
                        let var55: {
                            // 858 obf: g._gmc
                            field_7265: number;
                            // 858 obf: g._gmd
                            v: number;
                        } = method_6088(field_8026, var44, var45, var46, var47);
                        var5 = var55.field_7265;
                        var6 = var55.v;
                        var55 = method_6088(field_8027, var44, var45, var46, var47);
                        var7 = var55.field_7265;
                        var8 = var55.v;
                        var55 = method_6088(field_8028, var44, var45, var46, var47);
                        var9 = var55.field_7265;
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

// 858 obf: g.fau.o
const method_6088 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number) => {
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
        field_7265: var1,
        v: var2
    };
};

// 858 obf: g.fau.s
const method_6089 = (arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: number, arg4: number, arg5: number) => {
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
        field_7265: var1,
        v: var2
    };
};

// 858 obf: g.fau.B
const method_6090 = (arg0: Float32Array) => {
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

// 858 obf: g.fau.l
const method_6091 = (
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
        field_7265: var1,
        v: var2
    };
};

// 858 obf: g.fau
export const Model = ModelImpl as {
    new (
        arg0?: Packet,
        arg1?: Model[],
        arg2?: {
            // 858 obf: g._pfe
            field_7351: number;
            // 858 obf: g._pff
            vertexCount: number;
            // 858 obf: g._pfh
            field_7352: number;
            // 858 obf: g._pfj
            field_7353: Int32Array;
            // 858 obf: g._pfl
            field_7354: Int32Array;
            // 858 obf: g._pfm
            field_7355: Int32Array;
            // 858 obf: g._pfn
            field_7356: Int32Array | undefined;
            // 858 obf: g._pfo
            field_7357: Int32Array[];
            // 858 obf: g._nkl
            vertexSource: Int16Array | undefined;
            // 858 obf: g._pfp
            field_7358: Uint16Array | undefined;
            // 858 obf: g._cab
            faceCount: number;
            // 858 obf: g._pfq
            field_7359: Int16Array | undefined;
            // 858 obf: g._pfr
            field_7360: Int16Array | undefined;
            // 858 obf: g._pfs
            field_7361: Int16Array | undefined;
            // 858 obf: g._pfu
            field_7362: Int8Array | undefined;
            // 858 obf: g._pfw
            field_7363: Int8Array | undefined;
            // 858 obf: g._pfy
            field_7364: number | undefined;
            // 858 obf: g._pga
            field_7365: Uint16Array | undefined;
            // 858 obf: g._pgc
            field_7366: Uint16Array | undefined;
            // 858 obf: g._pge
            field_7367: Int8Array | undefined;
            // 858 obf: g._cwn
            field_7368: number;
            // 858 obf: g._pgg
            faceMaterials: Uint16Array | undefined;
            // 858 obf: g._pgh
            field_7369: Int32Array | undefined;
            // 858 obf: g._pgi
            field_7370: Int16Array | undefined;
            // 858 obf: g._pgj
            field_7371: Uint8Array | undefined;
            // 858 obf: g._pgl
            field_7372: Uint8Array | undefined;
            // 858 obf: g._pgn
            field_7373: Uint8Array | undefined;
            // 858 obf: g._pgp
            faceUVs: Float32Array | undefined;
            // 858 obf: g._pgr
            field_7374: number;
            // 858 obf: g._pgs
            field_7375: Int8Array | undefined;
            // 858 obf: g._pgt
            field_7376: Int16Array | undefined;
            // 858 obf: g._pgv
            field_7377: Int16Array | undefined;
            // 858 obf: g._pgw
            field_7378: Int16Array | undefined;
            // 858 obf: g._pgy
            field_7379: Int32Array | undefined;
            // 858 obf: g._pgz
            field_7380: Int32Array | undefined;
            // 858 obf: g._pha
            field_7381: Int32Array | undefined;
            // 858 obf: g._phc
            field_7382: Int8Array | undefined;
            // 858 obf: g._phe
            field_7383: Int8Array | undefined;
            // 858 obf: g._phg
            field_7384: Int8Array | undefined;
            // 858 obf: g._phi
            field_7385: Int8Array | undefined;
            // 858 obf: g._phj
            field_7386: Int8Array | undefined;
            // 858 obf: g._phm
            field_7387: number;
            // 858 obf: g._gmc
            field_7265: Float32Array | undefined;
            // 858 obf: g._gmd
            v: Float32Array | undefined;
            // 858 obf: g._llk
            particleEmitter: {
                field_7388: number;
                field_7389: number;
                vertexA: number;
                vertexB: number;
                vertexC: number;
                field_7390: number;
            }[];
            // 858 obf: g._phn
            field_7391: { field_7392: number; field_7393: number }[];
            // 858 obf: g._llh
            billboard: { field_7240: number; field_7394: number; field_7395: number | undefined; field_7242: number }[];
        },
        arg3?: {
            // 858 obf: g._lpi
            g1: () => number;

            // 858 obf: g._lpl
            g2: () => number;

            // 858 obf: g._lpw
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 858 obf: g._lpp
            g4: () => number;

            // 858 obf: g._lpm
            g2s: () => number;
        }
    ): Model;
    readonly prototype: Model;
};
