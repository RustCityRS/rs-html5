import type { Packet } from '../../bytepacking/Packet';
// 858 obf: f.egg.R
let method_5121: (this: MaterialRaw, arg0: Packet) => void;

// 858 obf: f.egg.I
const field_6385 = 0;
// 858 obf: f.egg.V
const field_6386 = 1;
// 858 obf: f.egg.Q
const field_6387 = 2;
// 858 obf: f.egg.P
const field_6388 = 3;
// 858 obf: f.egg.s
const field_6389 = 4;
// 858 obf: f.egg.i
const field_6390 = 0;
// 858 obf: f.egg.ap
const field_6391 = 1;
// 858 obf: f.egg.J
const field_6392 = 2;
// 858 obf: f.egg.t
const field_6393 = 0;
// 858 obf: f.egg.m
const field_6394 = 1;
// 858 obf: f.egg.o
const field_6395 = 2;
// 858 obf: f.egg.X
const field_6396 = 0;
// 858 obf: f.egg.G
const field_6397 = 1;
// 858 obf: f.egg.d
const field_6398 = 2;
// 858 obf: f.egg.j
const field_6399 = 3;
// 858 obf: f.egg.ah
const field_6400 = 4;
// 858 obf: f.egg.Z
const field_6401 = 5;
// 858 obf: f.egg.af
const field_6402 = 0;
// 858 obf: f.egg.b
const field_6403 = 1;
// 858 obf: f.egg.aa
const field_6404 = 2;
// 858 obf: f.egg.ad
const field_6405 = 3;
// 858 obf: f.egg.y
const field_6406 = 4;
// 858 obf: f.egg.an
const field_6407 = 5;
// 858 obf: f.egg.ac
const field_6408 = 1;
// 858 obf: f.egg.Y
const field_6409 = 2;
// 858 obf: f.egg.O
const field_6410 = 4;
// 858 obf: f.egg.q
const field_6411 = 8;
// 858 obf: f.egg.v
const field_6412 = 16;
// 858 obf: f.egg.H
const field_6413 = 1;
// 858 obf: f.egg.D
const field_6414 = 2;
// 858 obf: f.egg.ao
const field_6415 = 4;
// 858 obf: f.egg.ag
const field_6416 = 8;
// 858 obf: f.egg.z
const field_6417 = 16;
// 858 obf: f.egg.W
const field_6418 = 32;
// 858 obf: f.egg.k
const field_6419 = 64;
// 858 obf: f.egg.u
const field_6420 = 128;
// 858 obf: f.egg.L
const field_6421 = 256;
// 858 obf: f.egg.n
const field_6422 = 512;
// 858 obf: f.egg.N
const field_6423 = 0;
// 858 obf: f.egg.h
const field_6424 = 1;
// 858 obf: f.egg.F
const field_6425 = 2;
// 858 obf: f.egg.g
const field_6426 = 3;
// 858 obf: f.egg.K
const field_6427 = 1;
// 858 obf: f.egg.B
const field_6428 = 2;
// 858 obf: f.egg.T
const field_6429 = 0;
// 858 obf: f.egg.c
const field_6430 = 1;
// 858 obf: f.egg.l
const field_6431 = 2;
// 858 obf: f.egg.am
const field_6432 = 3;
// 858 obf: f.egg.ab
const field_6433 = 4;
// 858 obf: f.egg.U
const field_6434 = 5;
// 858 obf: f.egg.x
const field_6435 = 6;
// 858 obf: f.egg.ae
const field_6436 = 7;
// 858 obf: f.egg.e
const field_6437 = 8;
// 858 obf: f.egg.aj
const field_6438 = 9;
// 858 obf: f.egg.E
const field_6439 = 10;
// 858 obf: f.egg.r
const field_6440 = 11;
// 858 obf: f.egg.ak
const field_6441 = 12;
// 858 obf: f.egg.p
const field_6442 = 13;
// 858 obf: f.egg.M
const field_6443 = 14;
// 858 obf: f.egg.A
const field_6444 = 15;
// 858 obf: f.egg.S
const field_6445 = 16;
// 858 obf: f.egg.a
const field_6446 = 0;
// 858 obf: f.egg.C
const field_6447 = 1;
// 858 obf: f.egg.ai
const field_6448 = 2;
// 858 obf: f.egg
export class MaterialRaw {
    // 858 obf: f.egg._dsh
    readonly materialID: number;
    // 858 obf: f.egg._dsi
    method_4571: boolean;
    // 858 obf: f.egg._dsj
    method_4572: boolean;
    // 858 obf: f.egg._dsl
    method_4573: boolean;
    // 858 obf: f.egg._dsn
    method_4574: boolean;
    // 858 obf: f.egg._dso
    isCubemap: boolean;
    // 858 obf: f.egg.size
    size: number;
    // 858 obf: f.egg._dsp
    field_5830: boolean;
    // 858 obf: f.egg._dsr
    field_5831: boolean;
    // 858 obf: f.egg._dsv
    speedU: number;
    // 858 obf: f.egg._dsx
    speedV: number;
    // 858 obf: f.egg._dsz
    field_5832: number;
    // 858 obf: f.egg._dtb
    field_5833: number;
    // 858 obf: f.egg._dtc
    sunColour: number;
    // 858 obf: f.egg._dte
    field_5834: number;
    // 858 obf: f.egg._dtf
    field_5835: number;
    // 858 obf: f.egg._dth
    field_5836: number;
    // 858 obf: f.egg._dti
    field_5837: number;
    // 858 obf: f.egg._dtj
    private readonly field_5838: number;
    // 858 obf: f.egg._dtk
    hdr: boolean;
    // 858 obf: f.egg._dtl
    facetMode: number;
    // 858 obf: f.egg._cyc
    blendMode: number;
    // 858 obf: f.egg._dcd
    alphaMode: number;
    // 858 obf: f.egg._dtm
    field_5839: number;
    // 858 obf: f.egg._dtn
    repeatS: number;
    // 858 obf: f.egg._dtp
    repeatT: number;
    // 858 obf: f.egg._dtr
    field_5840: boolean;
    // 858 obf: f.egg._dtt
    field_5841: boolean;
    // 858 obf: f.egg._dtu
    isLegacyMaterial: boolean;
    // 858 obf: f.egg._dtv
    effect: number;
    // 858 obf: f.egg._dtx
    effectArg1: number;
    // 858 obf: f.egg._dtz
    effectArg2: number;
    // 858 obf: f.egg._dub
    field_5842: boolean;
    // 858 obf: f.egg._dud
    mipmapping: number;
    // 858 obf: f.egg._duf
    lowdetail: boolean;
    // 858 obf: f.egg._dug
    highdetail: boolean;
    // 858 obf: f.egg._duh
    legacyBrightness: number;
    // 858 obf: f.egg._dui
    legacyWhiteness: number;
    // 858 obf: f.egg._duk
    combineMode: number;
    // 858 obf: f.egg._dul
    colour$0: number;

    // 858 obf: f.egg.<init>
    constructor(arg0: number, arg1: Packet);
    // 858 obf: f.egg.<init>
    constructor(arg0: number, arg1?: Packet) {
        if (arg1 === undefined) {
            throw new Error('1673 ');
        }
        this.materialID = arg0;
        this.method_4571 = false;
        this.method_4572 = false;
        this.method_4573 = false;
        this.method_4574 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_5830 = false;
        this.field_5831 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_5832 = 0;
        this.field_5833 = 0;
        this.sunColour = 0;
        this.field_5834 = 0;
        this.field_5835 = 0;
        this.field_5836 = 0;
        this.field_5837 = 0;
        this.field_5838 = -1;
        this.hdr = false;
        this.facetMode = field_6393;
        this.blendMode = field_6397;
        this.alphaMode = field_6390;
        this.field_5839 = 255;
        this.repeatS = field_6423;
        this.repeatT = field_6423;
        this.field_5840 = false;
        this.field_5841 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_5842 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_5121.call(this, arg1);
        }
    }

    // 858 obf: f.egg._bjx
    getID(): number {
        return this.materialID;
    }

    // 858 obf: f.egg.getSize
    getSize(): number {
        return this.size;
    }

    // 858 obf: f.egg._dum
    method_4548(): boolean {
        return this.method_4571;
    }

    // 858 obf: f.egg._duo
    method_4549(): boolean {
        return this.method_4572;
    }

    // 858 obf: f.egg._duq
    method_4550(): boolean {
        return this.method_4573;
    }

    // 858 obf: f.egg._dus
    method_4551(): boolean {
        return this.method_4574;
    }

    // 858 obf: f.egg._duu
    method_4552(): boolean {
        return this.isCubemap;
    }

    // 858 obf: f.egg._duw
    method_4553(): number {
        return this.field_5838;
    }

    // 858 obf: f.egg._duy
    method_4554(): number {
        return this.speedU;
    }

    // 858 obf: f.egg._duz
    method_4555(): number {
        return this.speedV;
    }

    // 858 obf: f.egg._dvb
    method_4556(): boolean {
        return this.field_5830;
    }

    // 858 obf: f.egg._dvd
    method_4557(): boolean {
        return this.field_5831;
    }

    // 858 obf: f.egg._dve
    method_4558(): boolean {
        return this.field_5840;
    }

    // 858 obf: f.egg._dvf
    method_4559(): boolean {
        return this.field_5841;
    }

    // 858 obf: f.egg._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 858 obf: f.egg._dvi
    method_4560(): number {
        return this.field_5832;
    }

    // 858 obf: f.egg._dvj
    method_4561(): number {
        return this.field_5833;
    }

    // 858 obf: f.egg._dvk
    method_4562(): number {
        return this.sunColour;
    }

    // 858 obf: f.egg._dvl
    method_4482(): number {
        return this.field_5834;
    }

    // 858 obf: f.egg._dvm
    method_4483(): number {
        return this.field_5835;
    }

    // 858 obf: f.egg._dvo
    method_4481(): number {
        return this.field_5836;
    }

    // 858 obf: f.egg._dvq
    method_4563(): number {
        return this.field_5837;
    }

    // 858 obf: f.egg._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 858 obf: f.egg._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: f.egg._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: f.egg._dvu
    method_4564(): number {
        return this.field_5839;
    }

    // 858 obf: f.egg._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 858 obf: f.egg._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 858 obf: f.egg._dvy
    method_4565(): boolean {
        return this.isLegacyMaterial;
    }

    // 858 obf: f.egg._dwa
    method_4566(): number {
        return this.effect;
    }

    // 858 obf: f.egg._dwb
    method_4567(): number {
        return this.effectArg1;
    }

    // 858 obf: f.egg._dwc
    method_4568(): number {
        return this.effectArg2;
    }

    // 858 obf: f.egg._dwe
    method_4569(): boolean {
        return this.field_5842;
    }

    // 858 obf: f.egg._dwg
    method_4570(): number {
        return this.mipmapping;
    }

    // 858 obf: f.egg._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 858 obf: f.egg._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 858 obf: f.egg._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 858 obf: f.egg._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 858 obf: f.egg._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 858 obf: f.egg._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.egg.R
method_5121 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_6385) {
        this.size = 64;
    } else if (var1 === field_6386) {
        this.size = 128;
    } else if (var1 === field_6387) {
        this.size = 256;
    } else if (var1 === field_6388) {
        this.size = 512;
    } else if (var1 === field_6389) {
        this.size = 1024;
    } else {
        throw new Error('1674 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_6408) !== 0) {
        this.method_4571 = true;
    }
    if ((var2 & field_6409) !== 0) {
        this.method_4572 = true;
    }
    if ((var2 & field_6410) !== 0) {
        this.method_4573 = true;
    }
    if ((var2 & field_6411) !== 0) {
        this.method_4574 = true;
    }
    if ((var2 & field_6412) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_5830 = (var4 & field_6413) !== 0;
    this.field_5831 = (var4 & field_6414) !== 0;
    this.field_5840 = (var4 & field_6415) !== 0;
    this.field_5841 = (var4 & field_6416) !== 0;
    if ((var4 & field_6417) !== 0) {
        this.field_5832 = arg0.gFloat();
        this.field_5833 = arg0.gFloat();
    }
    if ((var4 & field_6418) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_6419) !== 0) {
        this.field_5834 = arg0.g4();
    }
    if ((var4 & field_6420) !== 0) {
        this.field_5835 = arg0.g4();
    }
    if ((var4 & field_6421) !== 0) {
        this.field_5836 = arg0.g4();
    }
    if ((var4 & field_6422) !== 0) {
        this.field_5837 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_6391) {
        this.field_5839 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_6427) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_6428) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_5842 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
