import type { Packet } from '../../bytepacking/Packet';
// 854 obf: f.egg.R
let method_6304: (this: MaterialRaw, arg0: Packet) => void;

// 854 obf: f.egg.I
const field_8109 = 0;
// 854 obf: f.egg.V
const field_8110 = 1;
// 854 obf: f.egg.Q
const field_8111 = 2;
// 854 obf: f.egg.P
const field_8112 = 3;
// 854 obf: f.egg.s
const field_8113 = 4;
// 854 obf: f.egg.i
const field_8114 = 0;
// 854 obf: f.egg.ap
const field_8115 = 1;
// 854 obf: f.egg.J
const field_8116 = 2;
// 854 obf: f.egg.t
const field_8117 = 0;
// 854 obf: f.egg.m
const field_8118 = 1;
// 854 obf: f.egg.o
const field_8119 = 2;
// 854 obf: f.egg.X
const field_8120 = 0;
// 854 obf: f.egg.G
const field_8121 = 1;
// 854 obf: f.egg.d
const field_8122 = 2;
// 854 obf: f.egg.j
const field_8123 = 3;
// 854 obf: f.egg.ah
const field_8124 = 4;
// 854 obf: f.egg.Z
const field_8125 = 5;
// 854 obf: f.egg.af
const field_8126 = 0;
// 854 obf: f.egg.b
const field_8127 = 1;
// 854 obf: f.egg.aa
const field_8128 = 2;
// 854 obf: f.egg.ad
const field_8129 = 3;
// 854 obf: f.egg.y
const field_8130 = 4;
// 854 obf: f.egg.an
const field_8131 = 5;
// 854 obf: f.egg.ac
const field_8132 = 1;
// 854 obf: f.egg.Y
const field_8133 = 2;
// 854 obf: f.egg.O
const field_8134 = 4;
// 854 obf: f.egg.q
const field_8135 = 8;
// 854 obf: f.egg.v
const field_8136 = 16;
// 854 obf: f.egg.H
const field_8137 = 1;
// 854 obf: f.egg.D
const field_8138 = 2;
// 854 obf: f.egg.ao
const field_8139 = 4;
// 854 obf: f.egg.ag
const field_8140 = 8;
// 854 obf: f.egg.z
const field_8141 = 16;
// 854 obf: f.egg.W
const field_8142 = 32;
// 854 obf: f.egg.k
const field_8143 = 64;
// 854 obf: f.egg.u
const field_8144 = 128;
// 854 obf: f.egg.L
const field_8145 = 256;
// 854 obf: f.egg.n
const field_8146 = 512;
// 854 obf: f.egg.N
const field_8147 = 0;
// 854 obf: f.egg.h
const field_8148 = 1;
// 854 obf: f.egg.F
const field_8149 = 2;
// 854 obf: f.egg.g
const field_8150 = 3;
// 854 obf: f.egg.K
const field_8151 = 1;
// 854 obf: f.egg.B
const field_8152 = 2;
// 854 obf: f.egg.T
const field_8153 = 0;
// 854 obf: f.egg.c
const field_8154 = 1;
// 854 obf: f.egg.l
const field_8155 = 2;
// 854 obf: f.egg.am
const field_8156 = 3;
// 854 obf: f.egg.ab
const field_8157 = 4;
// 854 obf: f.egg.U
const field_8158 = 5;
// 854 obf: f.egg.x
const field_8159 = 6;
// 854 obf: f.egg.ae
const field_8160 = 7;
// 854 obf: f.egg.e
const field_8161 = 8;
// 854 obf: f.egg.aj
const field_8162 = 9;
// 854 obf: f.egg.E
const field_8163 = 10;
// 854 obf: f.egg.r
const field_8164 = 11;
// 854 obf: f.egg.ak
const field_8165 = 12;
// 854 obf: f.egg.p
const field_8166 = 13;
// 854 obf: f.egg.M
const field_8167 = 14;
// 854 obf: f.egg.A
const field_8168 = 15;
// 854 obf: f.egg.S
const field_8169 = 16;
// 854 obf: f.egg.a
const field_8170 = 0;
// 854 obf: f.egg.C
const field_8171 = 1;
// 854 obf: f.egg.ai
const field_8172 = 2;
// 854 obf: f.egg
export class MaterialRaw {
    // 854 obf: f.egg._dsh
    readonly materialID: number;
    // 854 obf: f.egg._dsi
    method_5762: boolean;
    // 854 obf: f.egg._dsj
    method_5763: boolean;
    // 854 obf: f.egg._dsl
    method_5764: boolean;
    // 854 obf: f.egg._dsn
    method_5765: boolean;
    // 854 obf: f.egg._dso
    isCubemap: boolean;
    // 854 obf: f.egg.size
    size: number;
    // 854 obf: f.egg._daj
    field_7555: boolean;
    // 854 obf: f.egg._dak
    field_7556: boolean;
    // 854 obf: f.egg._dsv
    speedU: number;
    // 854 obf: f.egg._dsx
    speedV: number;
    // 854 obf: f.egg._dsz
    field_7557: number;
    // 854 obf: f.egg._dtb
    field_7558: number;
    // 854 obf: f.egg._daq
    sunColour: number;
    // 854 obf: f.egg._dte
    field_7559: number;
    // 854 obf: f.egg._dtf
    field_7560: number;
    // 854 obf: f.egg._dth
    field_7561: number;
    // 854 obf: f.egg._dti
    field_7562: number;
    // 854 obf: f.egg._dtj
    private readonly field_7563: number;
    // 854 obf: f.egg._dtk
    hdr: boolean;
    // 854 obf: f.egg._dtl
    facetMode: number;
    // 854 obf: f.egg._dbe
    blendMode: number;
    // 854 obf: f.egg._cvg
    alphaMode: number;
    // 854 obf: f.egg._dbg
    field_7564: number;
    // 854 obf: f.egg._dtn
    repeatS: number;
    // 854 obf: f.egg._dtp
    repeatT: number;
    // 854 obf: f.egg._dtr
    field_7565: boolean;
    // 854 obf: f.egg._dtt
    field_7566: boolean;
    // 854 obf: f.egg._internal_dtu
    isLegacyMaterial: boolean;
    // 854 obf: f.egg._dtv
    effect: number;
    // 854 obf: f.egg._dtx
    effectArg1: number;
    // 854 obf: f.egg._dtz
    effectArg2: number;
    // 854 obf: f.egg._dub
    field_7567: boolean;
    // 854 obf: f.egg._dud
    mipmapping: number;
    // 854 obf: f.egg._duf
    lowdetail: boolean;
    // 854 obf: f.egg._dug
    highdetail: boolean;
    // 854 obf: f.egg._duh
    legacyBrightness: number;
    // 854 obf: f.egg._dui
    legacyWhiteness: number;
    // 854 obf: f.egg._duk
    combineMode: number;
    // 854 obf: f.egg._dul
    colour$0: number;

    // 854 obf: f.egg.<init>
    constructor(arg0: number, arg1: Packet);
    // 854 obf: f.egg.<init>
    constructor(arg0: number, arg1?: Packet) {
        if (arg1 === undefined) {
            throw new Error('1673 ');
        }
        this.materialID = arg0;
        this.method_5762 = false;
        this.method_5763 = false;
        this.method_5764 = false;
        this.method_5765 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_7555 = false;
        this.field_7556 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_7557 = 0;
        this.field_7558 = 0;
        this.sunColour = 0;
        this.field_7559 = 0;
        this.field_7560 = 0;
        this.field_7561 = 0;
        this.field_7562 = 0;
        this.field_7563 = -1;
        this.hdr = false;
        this.facetMode = field_8117;
        this.blendMode = field_8121;
        this.alphaMode = field_8114;
        this.field_7564 = 255;
        this.repeatS = field_8147;
        this.repeatT = field_8147;
        this.field_7565 = false;
        this.field_7566 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_7567 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6304.call(this, arg1);
        }
    }

    // 854 obf: f.egg._bjx
    getID(): number {
        return this.materialID;
    }

    // 854 obf: f.egg.getSize
    getSize(): number {
        return this.size;
    }

    // 854 obf: f.egg._dum
    method_5739(): boolean {
        return this.method_5762;
    }

    // 854 obf: f.egg._duo
    method_5740(): boolean {
        return this.method_5763;
    }

    // 854 obf: f.egg._duq
    method_5741(): boolean {
        return this.method_5764;
    }

    // 854 obf: f.egg._dus
    method_5742(): boolean {
        return this.method_5765;
    }

    // 854 obf: f.egg._duu
    method_5743(): boolean {
        return this.isCubemap;
    }

    // 854 obf: f.egg._duw
    method_5744(): number {
        return this.field_7563;
    }

    // 854 obf: f.egg._duy
    method_5745(): number {
        return this.speedU;
    }

    // 854 obf: f.egg._duz
    method_5746(): number {
        return this.speedV;
    }

    // 854 obf: f.egg._dvb
    method_5747(): boolean {
        return this.field_7555;
    }

    // 854 obf: f.egg._dvd
    method_5748(): boolean {
        return this.field_7556;
    }

    // 854 obf: f.egg._dve
    method_5749(): boolean {
        return this.field_7565;
    }

    // 854 obf: f.egg._dvf
    method_5750(): boolean {
        return this.field_7566;
    }

    // 854 obf: f.egg._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 854 obf: f.egg._dvi
    method_5751(): number {
        return this.field_7557;
    }

    // 854 obf: f.egg._dvj
    method_5752(): number {
        return this.field_7558;
    }

    // 854 obf: f.egg._dvk
    method_5753(): number {
        return this.sunColour;
    }

    // 854 obf: f.egg._dvl
    method_5673(): number {
        return this.field_7559;
    }

    // 854 obf: f.egg._dvm
    method_5674(): number {
        return this.field_7560;
    }

    // 854 obf: f.egg._dvo
    method_5672(): number {
        return this.field_7561;
    }

    // 854 obf: f.egg._dvq
    method_5754(): number {
        return this.field_7562;
    }

    // 854 obf: f.egg._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 854 obf: f.egg._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: f.egg._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 854 obf: f.egg._dvu
    method_5755(): number {
        return this.field_7564;
    }

    // 854 obf: f.egg._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 854 obf: f.egg._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 854 obf: f.egg._dvy
    method_5756(): boolean {
        return this.isLegacyMaterial;
    }

    // 854 obf: f.egg._dwa
    method_5757(): number {
        return this.effect;
    }

    // 854 obf: f.egg._dwb
    method_5758(): number {
        return this.effectArg1;
    }

    // 854 obf: f.egg._dwc
    method_5759(): number {
        return this.effectArg2;
    }

    // 854 obf: f.egg._dwe
    method_5760(): boolean {
        return this.field_7567;
    }

    // 854 obf: f.egg._dwg
    method_5761(): number {
        return this.mipmapping;
    }

    // 854 obf: f.egg._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 854 obf: f.egg._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 854 obf: f.egg._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 854 obf: f.egg._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 854 obf: f.egg._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 854 obf: f.egg._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: f.egg.R
method_6304 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_8109) {
        this.size = 64;
    } else if (var1 === field_8110) {
        this.size = 128;
    } else if (var1 === field_8111) {
        this.size = 256;
    } else if (var1 === field_8112) {
        this.size = 512;
    } else if (var1 === field_8113) {
        this.size = 1024;
    } else {
        throw new Error('1674 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_8132) !== 0) {
        this.method_5762 = true;
    }
    if ((var2 & field_8133) !== 0) {
        this.method_5763 = true;
    }
    if ((var2 & field_8134) !== 0) {
        this.method_5764 = true;
    }
    if ((var2 & field_8135) !== 0) {
        this.method_5765 = true;
    }
    if ((var2 & field_8136) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_7555 = (var4 & field_8137) !== 0;
    this.field_7556 = (var4 & field_8138) !== 0;
    this.field_7565 = (var4 & field_8139) !== 0;
    this.field_7566 = (var4 & field_8140) !== 0;
    if ((var4 & field_8141) !== 0) {
        this.field_7557 = arg0.gFloat();
        this.field_7558 = arg0.gFloat();
    }
    if ((var4 & field_8142) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_8143) !== 0) {
        this.field_7559 = arg0.g4();
    }
    if ((var4 & field_8144) !== 0) {
        this.field_7560 = arg0.g4();
    }
    if ((var4 & field_8145) !== 0) {
        this.field_7561 = arg0.g4();
    }
    if ((var4 & field_8146) !== 0) {
        this.field_7562 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_8115) {
        this.field_7564 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_8151) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_8152) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_7567 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
