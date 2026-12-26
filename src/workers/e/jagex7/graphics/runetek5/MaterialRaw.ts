import type { Packet } from '../../bytepacking/Packet';
// 783 obf: e.egg.R
let method_6081: (this: MaterialRaw, arg0: Packet) => void;

// 783 obf: e.egg.I
const field_7793 = 0;
// 783 obf: e.egg.V
const field_7794 = 1;
// 783 obf: e.egg.Q
const field_7795 = 2;
// 783 obf: e.egg.P
const field_7796 = 3;
// 783 obf: e.egg.s
const field_7797 = 4;
// 783 obf: e.egg.i
const field_7798 = 0;
// 783 obf: e.egg.ap
const field_7799 = 1;
// 783 obf: e.egg.J
const field_7800 = 2;
// 783 obf: e.egg.t
const field_7801 = 0;
// 783 obf: e.egg.m
const field_7802 = 1;
// 783 obf: e.egg.o
const field_7803 = 2;
// 783 obf: e.egg.X
const field_7804 = 0;
// 783 obf: e.egg.G
const field_7805 = 1;
// 783 obf: e.egg.d
const field_7806 = 2;
// 783 obf: e.egg.j
const field_7807 = 3;
// 783 obf: e.egg.ah
const field_7808 = 4;
// 783 obf: e.egg.Z
const field_7809 = 5;
// 783 obf: e.egg.af
const field_7810 = 0;
// 783 obf: e.egg.b
const field_7811 = 1;
// 783 obf: e.egg.aa
const field_7812 = 2;
// 783 obf: e.egg.ad
const field_7813 = 3;
// 783 obf: e.egg.y
const field_7814 = 4;
// 783 obf: e.egg.an
const field_7815 = 5;
// 783 obf: e.egg.ac
const field_7816 = 1;
// 783 obf: e.egg.Y
const field_7817 = 2;
// 783 obf: e.egg.O
const field_7818 = 4;
// 783 obf: e.egg.q
const field_7819 = 8;
// 783 obf: e.egg.v
const field_7820 = 16;
// 783 obf: e.egg.H
const field_7821 = 1;
// 783 obf: e.egg.D
const field_7822 = 2;
// 783 obf: e.egg.ao
const field_7823 = 4;
// 783 obf: e.egg.ag
const field_7824 = 8;
// 783 obf: e.egg.z
const field_7825 = 16;
// 783 obf: e.egg.W
const field_7826 = 32;
// 783 obf: e.egg.k
const field_7827 = 64;
// 783 obf: e.egg.u
const field_7828 = 128;
// 783 obf: e.egg.L
const field_7829 = 256;
// 783 obf: e.egg.n
const field_7830 = 512;
// 783 obf: e.egg.N
const field_7831 = 0;
// 783 obf: e.egg.h
const field_7832 = 1;
// 783 obf: e.egg.F
const field_7833 = 2;
// 783 obf: e.egg.g
const field_7834 = 3;
// 783 obf: e.egg.K
const field_7835 = 1;
// 783 obf: e.egg.B
const field_7836 = 2;
// 783 obf: e.egg.T
const field_7837 = 0;
// 783 obf: e.egg.c
const field_7838 = 1;
// 783 obf: e.egg.l
const field_7839 = 2;
// 783 obf: e.egg.am
const field_7840 = 3;
// 783 obf: e.egg.ab
const field_7841 = 4;
// 783 obf: e.egg.U
const field_7842 = 5;
// 783 obf: e.egg.x
const field_7843 = 6;
// 783 obf: e.egg.ae
const field_7844 = 7;
// 783 obf: e.egg.e
const field_7845 = 8;
// 783 obf: e.egg.aj
const field_7846 = 9;
// 783 obf: e.egg.E
const field_7847 = 10;
// 783 obf: e.egg.r
const field_7848 = 11;
// 783 obf: e.egg.ak
const field_7849 = 12;
// 783 obf: e.egg.p
const field_7850 = 13;
// 783 obf: e.egg.M
const field_7851 = 14;
// 783 obf: e.egg.A
const field_7852 = 15;
// 783 obf: e.egg.S
const field_7853 = 16;
// 783 obf: e.egg.a
const field_7854 = 0;
// 783 obf: e.egg.C
const field_7855 = 1;
// 783 obf: e.egg.ai
const field_7856 = 2;
// 783 obf: e.egg
export class MaterialRaw {
    // 783 obf: e.egg._dsh
    readonly materialID: number;
    // 783 obf: e.egg._dsi
    method_5537: boolean;
    // 783 obf: e.egg._dsj
    method_5538: boolean;
    // 783 obf: e.egg._dsl
    method_5539: boolean;
    // 783 obf: e.egg._dsn
    method_5540: boolean;
    // 783 obf: e.egg._dso
    isCubemap: boolean;
    // 783 obf: e.egg.size
    size: number;
    // 783 obf: e.egg._czb
    field_7243: boolean;
    // 783 obf: e.egg._czc
    field_7244: boolean;
    // 783 obf: e.egg._dsv
    speedU: number;
    // 783 obf: e.egg._dsx
    speedV: number;
    // 783 obf: e.egg._dsz
    field_7245: number;
    // 783 obf: e.egg._dtb
    field_7246: number;
    // 783 obf: e.egg._czl
    sunColour: number;
    // 783 obf: e.egg._dte
    field_7247: number;
    // 783 obf: e.egg._dtf
    field_7248: number;
    // 783 obf: e.egg._dth
    field_7249: number;
    // 783 obf: e.egg._dti
    field_7250: number;
    // 783 obf: e.egg._dtj
    private readonly field_7251: number;
    // 783 obf: e.egg._dtk
    hdr: boolean;
    // 783 obf: e.egg._dtl
    facetMode: number;
    // 783 obf: e.egg._czt
    blendMode: number;
    // 783 obf: e.egg._cte
    alphaMode: number;
    // 783 obf: e.egg._czv
    field_7252: number;
    // 783 obf: e.egg._dtn
    repeatS: number;
    // 783 obf: e.egg._dtp
    repeatT: number;
    // 783 obf: e.egg._dtr
    field_7253: boolean;
    // 783 obf: e.egg._dtt
    field_7254: boolean;
    // 783 obf: e.egg._dtu
    isLegacyMaterial: boolean;
    // 783 obf: e.egg._dtv
    effect: number;
    // 783 obf: e.egg._dtx
    effectArg1: number;
    // 783 obf: e.egg._dtz
    effectArg2: number;
    // 783 obf: e.egg._dub
    field_7255: boolean;
    // 783 obf: e.egg._dud
    mipmapping: number;
    // 783 obf: e.egg._duf
    lowdetail: boolean;
    // 783 obf: e.egg._dug
    highdetail: boolean;
    // 783 obf: e.egg._duh
    legacyBrightness: number;
    // 783 obf: e.egg._dui
    legacyWhiteness: number;
    // 783 obf: e.egg._duk
    combineMode: number;
    // 783 obf: e.egg._dul
    colour$0: number;

    // 783 obf: e.egg.<init>
    constructor(arg0: number, arg1: Packet);
    // 783 obf: e.egg.<init>
    constructor(arg0: number, arg1?: Packet) {
        if (arg1 === undefined) {
            throw new Error('1673 ');
        }
        this.materialID = arg0;
        this.method_5537 = false;
        this.method_5538 = false;
        this.method_5539 = false;
        this.method_5540 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_7243 = false;
        this.field_7244 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_7245 = 0;
        this.field_7246 = 0;
        this.sunColour = 0;
        this.field_7247 = 0;
        this.field_7248 = 0;
        this.field_7249 = 0;
        this.field_7250 = 0;
        this.field_7251 = -1;
        this.hdr = false;
        this.facetMode = field_7801;
        this.blendMode = field_7805;
        this.alphaMode = field_7798;
        this.field_7252 = 255;
        this.repeatS = field_7831;
        this.repeatT = field_7831;
        this.field_7253 = false;
        this.field_7254 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_7255 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6081.call(this, arg1);
        }
    }

    // 783 obf: e.egg._bjx
    getID(): number {
        return this.materialID;
    }

    // 783 obf: e.egg.getSize
    getSize(): number {
        return this.size;
    }

    // 783 obf: e.egg._dum
    method_5514(): boolean {
        return this.method_5537;
    }

    // 783 obf: e.egg._duo
    method_5515(): boolean {
        return this.method_5538;
    }

    // 783 obf: e.egg._duq
    method_5516(): boolean {
        return this.method_5539;
    }

    // 783 obf: e.egg._dus
    method_5517(): boolean {
        return this.method_5540;
    }

    // 783 obf: e.egg._duu
    method_5518(): boolean {
        return this.isCubemap;
    }

    // 783 obf: e.egg._duw
    method_5519(): number {
        return this.field_7251;
    }

    // 783 obf: e.egg._duy
    method_5520(): number {
        return this.speedU;
    }

    // 783 obf: e.egg._duz
    method_5521(): number {
        return this.speedV;
    }

    // 783 obf: e.egg._dvb
    method_5522(): boolean {
        return this.field_7243;
    }

    // 783 obf: e.egg._dvd
    method_5523(): boolean {
        return this.field_7244;
    }

    // 783 obf: e.egg._dve
    method_5524(): boolean {
        return this.field_7253;
    }

    // 783 obf: e.egg._dvf
    method_5525(): boolean {
        return this.field_7254;
    }

    // 783 obf: e.egg._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 783 obf: e.egg._dvi
    method_5526(): number {
        return this.field_7245;
    }

    // 783 obf: e.egg._dvj
    method_5527(): number {
        return this.field_7246;
    }

    // 783 obf: e.egg._dvk
    method_5528(): number {
        return this.sunColour;
    }

    // 783 obf: e.egg._dvl
    method_5450(): number {
        return this.field_7247;
    }

    // 783 obf: e.egg._dvm
    method_5451(): number {
        return this.field_7248;
    }

    // 783 obf: e.egg._dvo
    method_5449(): number {
        return this.field_7249;
    }

    // 783 obf: e.egg._dvq
    method_5529(): number {
        return this.field_7250;
    }

    // 783 obf: e.egg._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 783 obf: e.egg._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: e.egg._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 783 obf: e.egg._dvu
    method_5530(): number {
        return this.field_7252;
    }

    // 783 obf: e.egg._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 783 obf: e.egg._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 783 obf: e.egg._dvy
    method_5531(): boolean {
        return this.isLegacyMaterial;
    }

    // 783 obf: e.egg._dwa
    method_5532(): number {
        return this.effect;
    }

    // 783 obf: e.egg._dwb
    method_5533(): number {
        return this.effectArg1;
    }

    // 783 obf: e.egg._dwc
    method_5534(): number {
        return this.effectArg2;
    }

    // 783 obf: e.egg._dwe
    method_5535(): boolean {
        return this.field_7255;
    }

    // 783 obf: e.egg._dwg
    method_5536(): number {
        return this.mipmapping;
    }

    // 783 obf: e.egg._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 783 obf: e.egg._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 783 obf: e.egg._internal_dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 783 obf: e.egg._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 783 obf: e.egg._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 783 obf: e.egg._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: e.egg.R
method_6081 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_7793) {
        this.size = 64;
    } else if (var1 === field_7794) {
        this.size = 128;
    } else if (var1 === field_7795) {
        this.size = 256;
    } else if (var1 === field_7796) {
        this.size = 512;
    } else if (var1 === field_7797) {
        this.size = 1024;
    } else {
        throw new Error('1674 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_7816) !== 0) {
        this.method_5537 = true;
    }
    if ((var2 & field_7817) !== 0) {
        this.method_5538 = true;
    }
    if ((var2 & field_7818) !== 0) {
        this.method_5539 = true;
    }
    if ((var2 & field_7819) !== 0) {
        this.method_5540 = true;
    }
    if ((var2 & field_7820) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_7243 = (var4 & field_7821) !== 0;
    this.field_7244 = (var4 & field_7822) !== 0;
    this.field_7253 = (var4 & field_7823) !== 0;
    this.field_7254 = (var4 & field_7824) !== 0;
    if ((var4 & field_7825) !== 0) {
        this.field_7245 = arg0.gFloat();
        this.field_7246 = arg0.gFloat();
    }
    if ((var4 & field_7826) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_7827) !== 0) {
        this.field_7247 = arg0.g4();
    }
    if ((var4 & field_7828) !== 0) {
        this.field_7248 = arg0.g4();
    }
    if ((var4 & field_7829) !== 0) {
        this.field_7249 = arg0.g4();
    }
    if ((var4 & field_7830) !== 0) {
        this.field_7250 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_7799) {
        this.field_7252 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_7835) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_7836) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_7255 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
