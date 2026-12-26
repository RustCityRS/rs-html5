import type { Packet } from '../../bytepacking/Packet';
// 855 obf: f.egg.R
let method_6309: (this: MaterialRaw, arg0: Packet) => void;

// 855 obf: f.egg.I
const field_8101 = 0;
// 855 obf: f.egg.V
const field_8102 = 1;
// 855 obf: f.egg.Q
const field_8103 = 2;
// 855 obf: f.egg.P
const field_8104 = 3;
// 855 obf: f.egg.s
const field_8105 = 4;
// 855 obf: f.egg.i
const field_8106 = 0;
// 855 obf: f.egg.ap
const field_8107 = 1;
// 855 obf: f.egg.J
const field_8108 = 2;
// 855 obf: f.egg.t
const field_8109 = 0;
// 855 obf: f.egg.m
const field_8110 = 1;
// 855 obf: f.egg.o
const field_8111 = 2;
// 855 obf: f.egg.X
const field_8112 = 0;
// 855 obf: f.egg.G
const field_8113 = 1;
// 855 obf: f.egg.d
const field_8114 = 2;
// 855 obf: f.egg.j
const field_8115 = 3;
// 855 obf: f.egg.ah
const field_8116 = 4;
// 855 obf: f.egg.Z
const field_8117 = 5;
// 855 obf: f.egg.af
const field_8118 = 0;
// 855 obf: f.egg.b
const field_8119 = 1;
// 855 obf: f.egg.aa
const field_8120 = 2;
// 855 obf: f.egg.ad
const field_8121 = 3;
// 855 obf: f.egg.y
const field_8122 = 4;
// 855 obf: f.egg.an
const field_8123 = 5;
// 855 obf: f.egg.ac
const field_8124 = 1;
// 855 obf: f.egg.Y
const field_8125 = 2;
// 855 obf: f.egg.O
const field_8126 = 4;
// 855 obf: f.egg.q
const field_8127 = 8;
// 855 obf: f.egg.v
const field_8128 = 16;
// 855 obf: f.egg.H
const field_8129 = 1;
// 855 obf: f.egg.D
const field_8130 = 2;
// 855 obf: f.egg.ao
const field_8131 = 4;
// 855 obf: f.egg.ag
const field_8132 = 8;
// 855 obf: f.egg.z
const field_8133 = 16;
// 855 obf: f.egg.W
const field_8134 = 32;
// 855 obf: f.egg.k
const field_8135 = 64;
// 855 obf: f.egg.u
const field_8136 = 128;
// 855 obf: f.egg.L
const field_8137 = 256;
// 855 obf: f.egg.n
const field_8138 = 512;
// 855 obf: f.egg.N
const field_8139 = 0;
// 855 obf: f.egg.h
const field_8140 = 1;
// 855 obf: f.egg.F
const field_8141 = 2;
// 855 obf: f.egg.g
const field_8142 = 3;
// 855 obf: f.egg.K
const field_8143 = 1;
// 855 obf: f.egg.B
const field_8144 = 2;
// 855 obf: f.egg.T
const field_8145 = 0;
// 855 obf: f.egg.c
const field_8146 = 1;
// 855 obf: f.egg.l
const field_8147 = 2;
// 855 obf: f.egg.am
const field_8148 = 3;
// 855 obf: f.egg.ab
const field_8149 = 4;
// 855 obf: f.egg.U
const field_8150 = 5;
// 855 obf: f.egg.x
const field_8151 = 6;
// 855 obf: f.egg.ae
const field_8152 = 7;
// 855 obf: f.egg.e
const field_8153 = 8;
// 855 obf: f.egg.aj
const field_8154 = 9;
// 855 obf: f.egg.E
const field_8155 = 10;
// 855 obf: f.egg.r
const field_8156 = 11;
// 855 obf: f.egg.ak
const field_8157 = 12;
// 855 obf: f.egg.p
const field_8158 = 13;
// 855 obf: f.egg.M
const field_8159 = 14;
// 855 obf: f.egg.A
const field_8160 = 15;
// 855 obf: f.egg.S
const field_8161 = 16;
// 855 obf: f.egg.a
const field_8162 = 0;
// 855 obf: f.egg.C
const field_8163 = 1;
// 855 obf: f.egg.ai
const field_8164 = 2;
// 855 obf: f.egg
export class MaterialRaw {
    // 855 obf: f.egg._dsh
    readonly materialID: number;
    // 855 obf: f.egg._dsi
    method_5769: boolean;
    // 855 obf: f.egg._dsj
    method_5770: boolean;
    // 855 obf: f.egg._dsl
    method_5771: boolean;
    // 855 obf: f.egg._dsn
    method_5772: boolean;
    // 855 obf: f.egg._dso
    isCubemap: boolean;
    // 855 obf: f.egg.size
    size: number;
    // 855 obf: f.egg._dab
    field_7548: boolean;
    // 855 obf: f.egg._dac
    field_7549: boolean;
    // 855 obf: f.egg._dsv
    speedU: number;
    // 855 obf: f.egg._dsx
    speedV: number;
    // 855 obf: f.egg._dsz
    field_7550: number;
    // 855 obf: f.egg._internal_dtb
    _internal_dtb: number;
    // 855 obf: f.egg._dam
    sunColour: number;
    // 855 obf: f.egg._dte
    field_7551: number;
    // 855 obf: f.egg._dtf
    field_7552: number;
    // 855 obf: f.egg._dth
    field_7553: number;
    // 855 obf: f.egg._dti
    field_7554: number;
    // 855 obf: f.egg._dtj
    private readonly field_7555: number;
    // 855 obf: f.egg._dtk
    hdr: boolean;
    // 855 obf: f.egg._dtl
    facetMode: number;
    // 855 obf: f.egg._dbc
    blendMode: number;
    // 855 obf: f.egg._cut
    alphaMode: number;
    // 855 obf: f.egg._dbe
    field_7556: number;
    // 855 obf: f.egg._dtn
    repeatS: number;
    // 855 obf: f.egg._dtp
    repeatT: number;
    // 855 obf: f.egg._dtr
    field_7557: boolean;
    // 855 obf: f.egg._dtt
    field_7558: boolean;
    // 855 obf: f.egg._dtu
    isLegacyMaterial: boolean;
    // 855 obf: f.egg._dtv
    effect: number;
    // 855 obf: f.egg._dtx
    effectArg1: number;
    // 855 obf: f.egg._dtz
    effectArg2: number;
    // 855 obf: f.egg._dub
    field_7559: boolean;
    // 855 obf: f.egg._dud
    mipmapping: number;
    // 855 obf: f.egg._duf
    lowdetail: boolean;
    // 855 obf: f.egg._dug
    highdetail: boolean;
    // 855 obf: f.egg._duh
    legacyBrightness: number;
    // 855 obf: f.egg._dui
    legacyWhiteness: number;
    // 855 obf: f.egg._duk
    combineMode: number;
    // 855 obf: f.egg._dul
    colour$0: number;

    // 855 obf: f.egg.<init>
    constructor(arg0: number, arg1: Packet);
    // 855 obf: f.egg.<init>
    constructor(arg0: number, arg1?: Packet) {
        if (arg1 === undefined) {
            throw new Error('1673 ');
        }
        this.materialID = arg0;
        this.method_5769 = false;
        this.method_5770 = false;
        this.method_5771 = false;
        this.method_5772 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_7548 = false;
        this.field_7549 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_7550 = 0;
        this._internal_dtb = 0;
        this.sunColour = 0;
        this.field_7551 = 0;
        this.field_7552 = 0;
        this.field_7553 = 0;
        this.field_7554 = 0;
        this.field_7555 = -1;
        this.hdr = false;
        this.facetMode = field_8109;
        this.blendMode = field_8113;
        this.alphaMode = field_8106;
        this.field_7556 = 255;
        this.repeatS = field_8139;
        this.repeatT = field_8139;
        this.field_7557 = false;
        this.field_7558 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_7559 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6309.call(this, arg1);
        }
    }

    // 855 obf: f.egg._bjx
    getID(): number {
        return this.materialID;
    }

    // 855 obf: f.egg.getSize
    getSize(): number {
        return this.size;
    }

    // 855 obf: f.egg._dum
    method_5746(): boolean {
        return this.method_5769;
    }

    // 855 obf: f.egg._duo
    method_5747(): boolean {
        return this.method_5770;
    }

    // 855 obf: f.egg._duq
    method_5748(): boolean {
        return this.method_5771;
    }

    // 855 obf: f.egg._dus
    method_5749(): boolean {
        return this.method_5772;
    }

    // 855 obf: f.egg._duu
    method_5750(): boolean {
        return this.isCubemap;
    }

    // 855 obf: f.egg._duw
    method_5751(): number {
        return this.field_7555;
    }

    // 855 obf: f.egg._duy
    method_5752(): number {
        return this.speedU;
    }

    // 855 obf: f.egg._duz
    method_5753(): number {
        return this.speedV;
    }

    // 855 obf: f.egg._dvb
    method_5754(): boolean {
        return this.field_7548;
    }

    // 855 obf: f.egg._dvd
    method_5755(): boolean {
        return this.field_7549;
    }

    // 855 obf: f.egg._dve
    method_5756(): boolean {
        return this.field_7557;
    }

    // 855 obf: f.egg._dvf
    method_5757(): boolean {
        return this.field_7558;
    }

    // 855 obf: f.egg._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 855 obf: f.egg._dvi
    method_5758(): number {
        return this.field_7550;
    }

    // 855 obf: f.egg._dvj
    method_5759(): number {
        return this._internal_dtb;
    }

    // 855 obf: f.egg._dvk
    method_5760(): number {
        return this.sunColour;
    }

    // 855 obf: f.egg._dvl
    method_5680(): number {
        return this.field_7551;
    }

    // 855 obf: f.egg._dvm
    method_5681(): number {
        return this.field_7552;
    }

    // 855 obf: f.egg._dvo
    method_5679(): number {
        return this.field_7553;
    }

    // 855 obf: f.egg._dvq
    method_5761(): number {
        return this.field_7554;
    }

    // 855 obf: f.egg._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 855 obf: f.egg._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: f.egg._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 855 obf: f.egg._dvu
    method_5762(): number {
        return this.field_7556;
    }

    // 855 obf: f.egg._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 855 obf: f.egg._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 855 obf: f.egg._dvy
    method_5763(): boolean {
        return this.isLegacyMaterial;
    }

    // 855 obf: f.egg._dwa
    method_5764(): number {
        return this.effect;
    }

    // 855 obf: f.egg._dwb
    method_5765(): number {
        return this.effectArg1;
    }

    // 855 obf: f.egg._dwc
    method_5766(): number {
        return this.effectArg2;
    }

    // 855 obf: f.egg._dwe
    method_5767(): boolean {
        return this.field_7559;
    }

    // 855 obf: f.egg._dwg
    method_5768(): number {
        return this.mipmapping;
    }

    // 855 obf: f.egg._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 855 obf: f.egg._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 855 obf: f.egg._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 855 obf: f.egg._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 855 obf: f.egg._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 855 obf: f.egg._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.egg.R
method_6309 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_8101) {
        this.size = 64;
    } else if (var1 === field_8102) {
        this.size = 128;
    } else if (var1 === field_8103) {
        this.size = 256;
    } else if (var1 === field_8104) {
        this.size = 512;
    } else if (var1 === field_8105) {
        this.size = 1024;
    } else {
        throw new Error('1674 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_8124) !== 0) {
        this.method_5769 = true;
    }
    if ((var2 & field_8125) !== 0) {
        this.method_5770 = true;
    }
    if ((var2 & field_8126) !== 0) {
        this.method_5771 = true;
    }
    if ((var2 & field_8127) !== 0) {
        this.method_5772 = true;
    }
    if ((var2 & field_8128) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_7548 = (var4 & field_8129) !== 0;
    this.field_7549 = (var4 & field_8130) !== 0;
    this.field_7557 = (var4 & field_8131) !== 0;
    this.field_7558 = (var4 & field_8132) !== 0;
    if ((var4 & field_8133) !== 0) {
        this.field_7550 = arg0.gFloat();
        this._internal_dtb = arg0.gFloat();
    }
    if ((var4 & field_8134) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_8135) !== 0) {
        this.field_7551 = arg0.g4();
    }
    if ((var4 & field_8136) !== 0) {
        this.field_7552 = arg0.g4();
    }
    if ((var4 & field_8137) !== 0) {
        this.field_7553 = arg0.g4();
    }
    if ((var4 & field_8138) !== 0) {
        this.field_7554 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_8107) {
        this.field_7556 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_8143) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_8144) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_7559 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
