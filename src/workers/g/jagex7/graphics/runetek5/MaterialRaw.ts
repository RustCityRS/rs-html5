import type { Packet } from '../../bytepacking/Packet';
// 854 obf: g.fnl.R
let method_7075: (this: MaterialRaw, arg0: Packet) => void;

// 854 obf: g.fnl.I
const field_9260 = 0;
// 854 obf: g.fnl.V
const field_9261 = 1;
// 854 obf: g.fnl.Q
const field_9262 = 2;
// 854 obf: g.fnl.P
const field_9263 = 3;
// 854 obf: g.fnl.s
const field_9264 = 4;
// 854 obf: g.fnl.i
const field_9265 = 0;
// 854 obf: g.fnl.ap
const field_9266 = 1;
// 854 obf: g.fnl.J
const field_9267 = 2;
// 854 obf: g.fnl.t
const field_9268 = 0;
// 854 obf: g.fnl.m
const field_9269 = 1;
// 854 obf: g.fnl.o
const field_9270 = 2;
// 854 obf: g.fnl.X
const field_9271 = 0;
// 854 obf: g.fnl.G
const field_9272 = 1;
// 854 obf: g.fnl.d
const field_9273 = 2;
// 854 obf: g.fnl.j
const field_9274 = 3;
// 854 obf: g.fnl.ah
const field_9275 = 4;
// 854 obf: g.fnl.Z
const field_9276 = 5;
// 854 obf: g.fnl.af
const field_9277 = 0;
// 854 obf: g.fnl.b
const field_9278 = 1;
// 854 obf: g.fnl.aa
const field_9279 = 2;
// 854 obf: g.fnl.ad
const field_9280 = 3;
// 854 obf: g.fnl.y
const field_9281 = 4;
// 854 obf: g.fnl.an
const field_9282 = 5;
// 854 obf: g.fnl.ac
const field_9283 = 1;
// 854 obf: g.fnl.Y
const field_9284 = 2;
// 854 obf: g.fnl.O
const field_9285 = 4;
// 854 obf: g.fnl.q
const field_9286 = 8;
// 854 obf: g.fnl.v
const field_9287 = 16;
// 854 obf: g.fnl.H
const field_9288 = 1;
// 854 obf: g.fnl.D
const field_9289 = 2;
// 854 obf: g.fnl.ao
const field_9290 = 4;
// 854 obf: g.fnl.ag
const field_9291 = 8;
// 854 obf: g.fnl.z
const field_9292 = 16;
// 854 obf: g.fnl.W
const field_9293 = 32;
// 854 obf: g.fnl.k
const field_9294 = 64;
// 854 obf: g.fnl.u
const field_9295 = 128;
// 854 obf: g.fnl.L
const field_9296 = 256;
// 854 obf: g.fnl.n
const field_9297 = 512;
// 854 obf: g.fnl.N
const field_9298 = 0;
// 854 obf: g.fnl.h
const field_9299 = 1;
// 854 obf: g.fnl.F
const field_9300 = 2;
// 854 obf: g.fnl.g
const field_9301 = 3;
// 854 obf: g.fnl.K
const field_9302 = 1;
// 854 obf: g.fnl.B
const field_9303 = 2;
// 854 obf: g.fnl.T
const field_9304 = 0;
// 854 obf: g.fnl.c
const field_9305 = 1;
// 854 obf: g.fnl.l
const field_9306 = 2;
// 854 obf: g.fnl.am
const field_9307 = 3;
// 854 obf: g.fnl.ab
const field_9308 = 4;
// 854 obf: g.fnl.U
const field_9309 = 5;
// 854 obf: g.fnl.x
const field_9310 = 6;
// 854 obf: g.fnl.ae
const field_9311 = 7;
// 854 obf: g.fnl.e
const field_9312 = 8;
// 854 obf: g.fnl.aj
const field_9313 = 9;
// 854 obf: g.fnl.E
const field_9314 = 10;
// 854 obf: g.fnl.r
const field_9315 = 11;
// 854 obf: g.fnl.ak
const field_9316 = 12;
// 854 obf: g.fnl.p
const field_9317 = 13;
// 854 obf: g.fnl.M
const field_9318 = 14;
// 854 obf: g.fnl.A
const field_9319 = 15;
// 854 obf: g.fnl.S
const field_9320 = 16;
// 854 obf: g.fnl.a
const field_9321 = 0;
// 854 obf: g.fnl.C
const field_9322 = 1;
// 854 obf: g.fnl.ai
const field_9323 = 2;
// 854 obf: g.fnl
export class MaterialRaw {
    // 854 obf: g.fnl._dsh
    readonly materialID: number;
    // 854 obf: g.fnl._dsi
    method_6441: boolean;
    // 854 obf: g.fnl._dsj
    method_6442: boolean;
    // 854 obf: g.fnl._dsl
    method_6443: boolean;
    // 854 obf: g.fnl._dsn
    method_6444: boolean;
    // 854 obf: g.fnl._dso
    isCubemap: boolean;
    // 854 obf: g.fnl.size
    size: number;
    // 854 obf: g.fnl._dsp
    field_8526: boolean;
    // 854 obf: g.fnl._dsr
    field_8527: boolean;
    // 854 obf: g.fnl._dsv
    speedU: number;
    // 854 obf: g.fnl._dsx
    speedV: number;
    // 854 obf: g.fnl._dsz
    field_8528: number;
    // 854 obf: g.fnl._dtb
    field_8529: number;
    // 854 obf: g.fnl._dtc
    field_8530: number;
    // 854 obf: g.fnl._dte
    field_8531: number;
    // 854 obf: g.fnl._dtf
    field_8532: number;
    // 854 obf: g.fnl._dth
    field_8533: number;
    // 854 obf: g.fnl._dti
    field_8534: number;
    // 854 obf: g.fnl._dtj
    private readonly field_8535: number;
    // 854 obf: g.fnl._dtk
    hdr: boolean;
    // 854 obf: g.fnl._dtl
    facetMode: number;
    // 854 obf: g.fnl._dbe
    blendMode: number;
    // 854 obf: g.fnl._dcd
    alphaMode: number;
    // 854 obf: g.fnl._dtm
    field_8536: number;
    // 854 obf: g.fnl._dtn
    repeatS: number;
    // 854 obf: g.fnl._dtp
    repeatT: number;
    // 854 obf: g.fnl._dtr
    field_8537: boolean;
    // 854 obf: g.fnl._dtt
    field_8538: boolean;
    // 854 obf: g.fnl._dtu
    isLegacyMaterial: boolean;
    // 854 obf: g.fnl._dtv
    effect: number;
    // 854 obf: g.fnl._dtx
    effectArg1: number;
    // 854 obf: g.fnl._dtz
    effectArg2: number;
    // 854 obf: g.fnl._dub
    field_8539: boolean;
    // 854 obf: g.fnl._dud
    mipmapping: number;
    // 854 obf: g.fnl._duf
    lowdetail: boolean;
    // 854 obf: g.fnl._dug
    highdetail: boolean;
    // 854 obf: g.fnl._duh
    legacyBrightness: number;
    // 854 obf: g.fnl._dui
    legacyWhiteness: number;
    // 854 obf: g.fnl._duk
    combineMode: number;
    // 854 obf: g.fnl._dul
    colour$0: number;

    // 854 obf: g.fnl.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 854 obf: g.fnl.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('2397 ');
        }
        this.materialID = arg0;
        this.method_6441 = false;
        this.method_6442 = false;
        this.method_6443 = false;
        this.method_6444 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_8526 = false;
        this.field_8527 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_8528 = 0;
        this.field_8529 = 0;
        this.field_8530 = 0;
        this.field_8531 = 0;
        this.field_8532 = 0;
        this.field_8533 = 0;
        this.field_8534 = 0;
        this.field_8535 = -1;
        this.hdr = false;
        this.facetMode = field_9268;
        this.blendMode = field_9272;
        this.alphaMode = field_9265;
        this.field_8536 = 255;
        this.repeatS = field_9298;
        this.repeatT = field_9298;
        this.field_8537 = false;
        this.field_8538 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_8539 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_7075.call(this, arg1);
        }
    }

    // 854 obf: g.fnl._bjx
    getID(): number {
        return this.materialID;
    }

    // 854 obf: g.fnl.getSize
    getSize(): number {
        return this.size;
    }

    // 854 obf: g.fnl._dum
    method_6415(): boolean {
        return this.method_6441;
    }

    // 854 obf: g.fnl._duo
    method_6416(): boolean {
        return this.method_6442;
    }

    // 854 obf: g.fnl._duq
    method_6417(): boolean {
        return this.method_6443;
    }

    // 854 obf: g.fnl._dus
    method_6418(): boolean {
        return this.method_6444;
    }

    // 854 obf: g.fnl._duu
    method_6419(): boolean {
        return this.isCubemap;
    }

    // 854 obf: g.fnl._duw
    method_6420(): number {
        return this.field_8535;
    }

    // 854 obf: g.fnl._duy
    method_6421(): number {
        return this.speedU;
    }

    // 854 obf: g.fnl._duz
    method_6422(): number {
        return this.speedV;
    }

    // 854 obf: g.fnl._dvb
    method_6423(): boolean {
        return this.field_8526;
    }

    // 854 obf: g.fnl._dvd
    method_6424(): boolean {
        return this.field_8527;
    }

    // 854 obf: g.fnl._dve
    method_6425(): boolean {
        return this.field_8537;
    }

    // 854 obf: g.fnl._dvf
    method_6426(): boolean {
        return this.field_8538;
    }

    // 854 obf: g.fnl._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 854 obf: g.fnl._dvi
    method_6427(): number {
        return this.field_8528;
    }

    // 854 obf: g.fnl._dvj
    method_6428(): number {
        return this.field_8529;
    }

    // 854 obf: g.fnl._dvk
    method_6429(): number {
        return this.field_8530;
    }

    // 854 obf: g.fnl._dvl
    method_6430(): number {
        return this.field_8531;
    }

    // 854 obf: g.fnl._dvm
    method_6431(): number {
        return this.field_8532;
    }

    // 854 obf: g.fnl._dvo
    method_6432(): number {
        return this.field_8533;
    }

    // 854 obf: g.fnl._dvq
    method_6433(): number {
        return this.field_8534;
    }

    // 854 obf: g.fnl._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 854 obf: g.fnl._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: g.fnl._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 854 obf: g.fnl._dvu
    method_6434(): number {
        return this.field_8536;
    }

    // 854 obf: g.fnl._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 854 obf: g.fnl._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 854 obf: g.fnl._dvy
    method_6435(): boolean {
        return this.isLegacyMaterial;
    }

    // 854 obf: g.fnl._dwa
    method_6436(): number {
        return this.effect;
    }

    // 854 obf: g.fnl._dwb
    method_6437(): number {
        return this.effectArg1;
    }

    // 854 obf: g.fnl._dwc
    method_6438(): number {
        return this.effectArg2;
    }

    // 854 obf: g.fnl._dwe
    method_6439(): boolean {
        return this.field_8539;
    }

    // 854 obf: g.fnl._dwg
    method_6440(): number {
        return this.mipmapping;
    }

    // 854 obf: g.fnl._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 854 obf: g.fnl._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 854 obf: g.fnl._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 854 obf: g.fnl._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 854 obf: g.fnl._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 854 obf: g.fnl._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.fnl.R
method_7075 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_9260) {
        this.size = 64;
    } else if (var1 === field_9261) {
        this.size = 128;
    } else if (var1 === field_9262) {
        this.size = 256;
    } else if (var1 === field_9263) {
        this.size = 512;
    } else if (var1 === field_9264) {
        this.size = 1024;
    } else {
        throw new Error('2398 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_9283) !== 0) {
        this.method_6441 = true;
    }
    if ((var2 & field_9284) !== 0) {
        this.method_6442 = true;
    }
    if ((var2 & field_9285) !== 0) {
        this.method_6443 = true;
    }
    if ((var2 & field_9286) !== 0) {
        this.method_6444 = true;
    }
    if ((var2 & field_9287) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_8526 = (var4 & field_9288) !== 0;
    this.field_8527 = (var4 & field_9289) !== 0;
    this.field_8537 = (var4 & field_9290) !== 0;
    this.field_8538 = (var4 & field_9291) !== 0;
    if ((var4 & field_9292) !== 0) {
        this.field_8528 = arg0.gFloat();
        this.field_8529 = arg0.gFloat();
    }
    if ((var4 & field_9293) !== 0) {
        this.field_8530 = arg0.g4();
    }
    if ((var4 & field_9294) !== 0) {
        this.field_8531 = arg0.g4();
    }
    if ((var4 & field_9295) !== 0) {
        this.field_8532 = arg0.g4();
    }
    if ((var4 & field_9296) !== 0) {
        this.field_8533 = arg0.g4();
    }
    if ((var4 & field_9297) !== 0) {
        this.field_8534 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_9266) {
        this.field_8536 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_9302) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_9303) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_8539 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
