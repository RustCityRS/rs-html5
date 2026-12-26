import type { Packet } from '../../bytepacking/Packet';
// 789 obf: e.egg.R
let method_6165: (this: MaterialRaw, arg0: Packet) => void;

// 789 obf: e.egg.I
const field_7902 = 0;
// 789 obf: e.egg.V
const field_7903 = 1;
// 789 obf: e.egg.Q
const field_7904 = 2;
// 789 obf: e.egg.P
const field_7905 = 3;
// 789 obf: e.egg.s
const field_7906 = 4;
// 789 obf: e.egg.i
const field_7907 = 0;
// 789 obf: e.egg.ap
const field_7908 = 1;
// 789 obf: e.egg.J
const field_7909 = 2;
// 789 obf: e.egg.t
const field_7910 = 0;
// 789 obf: e.egg.m
const field_7911 = 1;
// 789 obf: e.egg.o
const field_7912 = 2;
// 789 obf: e.egg.X
const field_7913 = 0;
// 789 obf: e.egg.G
const field_7914 = 1;
// 789 obf: e.egg.d
const field_7915 = 2;
// 789 obf: e.egg.j
const field_7916 = 3;
// 789 obf: e.egg.ah
const field_7917 = 4;
// 789 obf: e.egg.Z
const field_7918 = 5;
// 789 obf: e.egg.af
const field_7919 = 0;
// 789 obf: e.egg.b
const field_7920 = 1;
// 789 obf: e.egg.aa
const field_7921 = 2;
// 789 obf: e.egg.ad
const field_7922 = 3;
// 789 obf: e.egg.y
const field_7923 = 4;
// 789 obf: e.egg.an
const field_7924 = 5;
// 789 obf: e.egg.ac
const field_7925 = 1;
// 789 obf: e.egg.Y
const field_7926 = 2;
// 789 obf: e.egg.O
const field_7927 = 4;
// 789 obf: e.egg.q
const field_7928 = 8;
// 789 obf: e.egg.v
const field_7929 = 16;
// 789 obf: e.egg.H
const field_7930 = 1;
// 789 obf: e.egg.D
const field_7931 = 2;
// 789 obf: e.egg.ao
const field_7932 = 4;
// 789 obf: e.egg.ag
const field_7933 = 8;
// 789 obf: e.egg.z
const field_7934 = 16;
// 789 obf: e.egg.W
const field_7935 = 32;
// 789 obf: e.egg.k
const field_7936 = 64;
// 789 obf: e.egg.u
const field_7937 = 128;
// 789 obf: e.egg.L
const field_7938 = 256;
// 789 obf: e.egg.n
const field_7939 = 512;
// 789 obf: e.egg.N
const field_7940 = 0;
// 789 obf: e.egg.h
const field_7941 = 1;
// 789 obf: e.egg.F
const field_7942 = 2;
// 789 obf: e.egg.g
const field_7943 = 3;
// 789 obf: e.egg.K
const field_7944 = 1;
// 789 obf: e.egg.B
const field_7945 = 2;
// 789 obf: e.egg.T
const field_7946 = 0;
// 789 obf: e.egg.c
const field_7947 = 1;
// 789 obf: e.egg.l
const field_7948 = 2;
// 789 obf: e.egg.am
const field_7949 = 3;
// 789 obf: e.egg.ab
const field_7950 = 4;
// 789 obf: e.egg.U
const field_7951 = 5;
// 789 obf: e.egg.x
const field_7952 = 6;
// 789 obf: e.egg.ae
const field_7953 = 7;
// 789 obf: e.egg.e
const field_7954 = 8;
// 789 obf: e.egg.aj
const field_7955 = 9;
// 789 obf: e.egg.E
const field_7956 = 10;
// 789 obf: e.egg.r
const field_7957 = 11;
// 789 obf: e.egg.ak
const field_7958 = 12;
// 789 obf: e.egg.p
const field_7959 = 13;
// 789 obf: e.egg.M
const field_7960 = 14;
// 789 obf: e.egg.A
const field_7961 = 15;
// 789 obf: e.egg.S
const field_7962 = 16;
// 789 obf: e.egg.a
const field_7963 = 0;
// 789 obf: e.egg.C
const field_7964 = 1;
// 789 obf: e.egg.ai
const field_7965 = 2;
// 789 obf: e.egg
export class MaterialRaw {
    // 789 obf: e.egg._dsh
    readonly materialID: number;
    // 789 obf: e.egg._dsi
    method_5621: boolean;
    // 789 obf: e.egg._dsj
    method_5622: boolean;
    // 789 obf: e.egg._dsl
    method_5623: boolean;
    // 789 obf: e.egg._dsn
    method_5624: boolean;
    // 789 obf: e.egg._dso
    isCubemap: boolean;
    // 789 obf: e.egg.size
    size: number;
    // 789 obf: e.egg._dak
    field_7353: boolean;
    // 789 obf: e.egg._dal
    field_7354: boolean;
    // 789 obf: e.egg._internal_dsv
    speedU: number;
    // 789 obf: e.egg._dsx
    speedV: number;
    // 789 obf: e.egg._dsz
    field_7355: number;
    // 789 obf: e.egg._dtb
    field_7356: number;
    // 789 obf: e.egg._dau
    sunColour: number;
    // 789 obf: e.egg._dte
    field_7357: number;
    // 789 obf: e.egg._dtf
    field_7358: number;
    // 789 obf: e.egg._dth
    field_7359: number;
    // 789 obf: e.egg._dti
    field_7360: number;
    // 789 obf: e.egg._dtj
    private readonly field_7361: number;
    // 789 obf: e.egg._dtk
    hdr: boolean;
    // 789 obf: e.egg._dtl
    facetMode: number;
    // 789 obf: e.egg._dbf
    blendMode: number;
    // 789 obf: e.egg._cua
    alphaMode: number;
    // 789 obf: e.egg._dbg
    field_7362: number;
    // 789 obf: e.egg._dtn
    repeatS: number;
    // 789 obf: e.egg._dtp
    repeatT: number;
    // 789 obf: e.egg._dtr
    field_7363: boolean;
    // 789 obf: e.egg._dtt
    field_7364: boolean;
    // 789 obf: e.egg._dtu
    isLegacyMaterial: boolean;
    // 789 obf: e.egg._dtv
    effect: number;
    // 789 obf: e.egg._dtx
    effectArg1: number;
    // 789 obf: e.egg._dtz
    effectArg2: number;
    // 789 obf: e.egg._dub
    field_7365: boolean;
    // 789 obf: e.egg._dud
    mipmapping: number;
    // 789 obf: e.egg._duf
    lowdetail: boolean;
    // 789 obf: e.egg._dug
    highdetail: boolean;
    // 789 obf: e.egg._duh
    legacyBrightness: number;
    // 789 obf: e.egg._dui
    legacyWhiteness: number;
    // 789 obf: e.egg._duk
    combineMode: number;
    // 789 obf: e.egg._dul
    colour$0: number;

    // 789 obf: e.egg.<init>
    constructor(arg0: number, arg1: Packet);
    // 789 obf: e.egg.<init>
    constructor(arg0: number, arg1?: Packet) {
        if (arg1 === undefined) {
            throw new Error('1673 ');
        }
        this.materialID = arg0;
        this.method_5621 = false;
        this.method_5622 = false;
        this.method_5623 = false;
        this.method_5624 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_7353 = false;
        this.field_7354 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_7355 = 0;
        this.field_7356 = 0;
        this.sunColour = 0;
        this.field_7357 = 0;
        this.field_7358 = 0;
        this.field_7359 = 0;
        this.field_7360 = 0;
        this.field_7361 = -1;
        this.hdr = false;
        this.facetMode = field_7910;
        this.blendMode = field_7914;
        this.alphaMode = field_7907;
        this.field_7362 = 255;
        this.repeatS = field_7940;
        this.repeatT = field_7940;
        this.field_7363 = false;
        this.field_7364 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_7365 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6165.call(this, arg1);
        }
    }

    // 789 obf: e.egg._bjx
    getID(): number {
        return this.materialID;
    }

    // 789 obf: e.egg.getSize
    getSize(): number {
        return this.size;
    }

    // 789 obf: e.egg._internal_dum
    _internal_dum(): boolean {
        return this.method_5621;
    }

    // 789 obf: e.egg._duo
    method_5599(): boolean {
        return this.method_5622;
    }

    // 789 obf: e.egg._duq
    method_5600(): boolean {
        return this.method_5623;
    }

    // 789 obf: e.egg._dus
    method_5601(): boolean {
        return this.method_5624;
    }

    // 789 obf: e.egg._duu
    method_5602(): boolean {
        return this.isCubemap;
    }

    // 789 obf: e.egg._duw
    method_5603(): number {
        return this.field_7361;
    }

    // 789 obf: e.egg._duy
    method_5604(): number {
        return this.speedU;
    }

    // 789 obf: e.egg._duz
    method_5605(): number {
        return this.speedV;
    }

    // 789 obf: e.egg._dvb
    method_5606(): boolean {
        return this.field_7353;
    }

    // 789 obf: e.egg._dvd
    method_5607(): boolean {
        return this.field_7354;
    }

    // 789 obf: e.egg._dve
    method_5608(): boolean {
        return this.field_7363;
    }

    // 789 obf: e.egg._dvf
    method_5609(): boolean {
        return this.field_7364;
    }

    // 789 obf: e.egg._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 789 obf: e.egg._dvi
    method_5610(): number {
        return this.field_7355;
    }

    // 789 obf: e.egg._dvj
    method_5611(): number {
        return this.field_7356;
    }

    // 789 obf: e.egg._dvk
    method_5612(): number {
        return this.sunColour;
    }

    // 789 obf: e.egg._dvl
    method_5534(): number {
        return this.field_7357;
    }

    // 789 obf: e.egg._dvm
    method_5535(): number {
        return this.field_7358;
    }

    // 789 obf: e.egg._dvo
    method_5533(): number {
        return this.field_7359;
    }

    // 789 obf: e.egg._dvq
    method_5613(): number {
        return this.field_7360;
    }

    // 789 obf: e.egg._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 789 obf: e.egg._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 789 obf: e.egg._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 789 obf: e.egg._dvu
    method_5614(): number {
        return this.field_7362;
    }

    // 789 obf: e.egg._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 789 obf: e.egg._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 789 obf: e.egg._dvy
    method_5615(): boolean {
        return this.isLegacyMaterial;
    }

    // 789 obf: e.egg._dwa
    method_5616(): number {
        return this.effect;
    }

    // 789 obf: e.egg._dwb
    method_5617(): number {
        return this.effectArg1;
    }

    // 789 obf: e.egg._dwc
    method_5618(): number {
        return this.effectArg2;
    }

    // 789 obf: e.egg._dwe
    method_5619(): boolean {
        return this.field_7365;
    }

    // 789 obf: e.egg._dwg
    method_5620(): number {
        return this.mipmapping;
    }

    // 789 obf: e.egg._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 789 obf: e.egg._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 789 obf: e.egg._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 789 obf: e.egg._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 789 obf: e.egg._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 789 obf: e.egg._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: e.egg.R
method_6165 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_7902) {
        this.size = 64;
    } else if (var1 === field_7903) {
        this.size = 128;
    } else if (var1 === field_7904) {
        this.size = 256;
    } else if (var1 === field_7905) {
        this.size = 512;
    } else if (var1 === field_7906) {
        this.size = 1024;
    } else {
        throw new Error('1674 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_7925) !== 0) {
        this.method_5621 = true;
    }
    if ((var2 & field_7926) !== 0) {
        this.method_5622 = true;
    }
    if ((var2 & field_7927) !== 0) {
        this.method_5623 = true;
    }
    if ((var2 & field_7928) !== 0) {
        this.method_5624 = true;
    }
    if ((var2 & field_7929) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_7353 = (var4 & field_7930) !== 0;
    this.field_7354 = (var4 & field_7931) !== 0;
    this.field_7363 = (var4 & field_7932) !== 0;
    this.field_7364 = (var4 & field_7933) !== 0;
    if ((var4 & field_7934) !== 0) {
        this.field_7355 = arg0.gFloat();
        this.field_7356 = arg0.gFloat();
    }
    if ((var4 & field_7935) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_7936) !== 0) {
        this.field_7357 = arg0.g4();
    }
    if ((var4 & field_7937) !== 0) {
        this.field_7358 = arg0.g4();
    }
    if ((var4 & field_7938) !== 0) {
        this.field_7359 = arg0.g4();
    }
    if ((var4 & field_7939) !== 0) {
        this.field_7360 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_7908) {
        this.field_7362 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_7944) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_7945) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_7365 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
