import type { Packet } from '../../bytepacking/Packet';
// 855 obf: h.fnl.R
let method_7078: (this: MaterialRaw, arg0: Packet) => void;

// 855 obf: h.fnl.I
const field_9254 = 0;
// 855 obf: h.fnl.V
const field_9255 = 1;
// 855 obf: h.fnl.Q
const field_9256 = 2;
// 855 obf: h.fnl.P
const field_9257 = 3;
// 855 obf: h.fnl.s
const field_9258 = 4;
// 855 obf: h.fnl.i
const field_9259 = 0;
// 855 obf: h.fnl.ap
const field_9260 = 1;
// 855 obf: h.fnl.J
const field_9261 = 2;
// 855 obf: h.fnl.t
const field_9262 = 0;
// 855 obf: h.fnl.m
const field_9263 = 1;
// 855 obf: h.fnl.o
const field_9264 = 2;
// 855 obf: h.fnl.X
const field_9265 = 0;
// 855 obf: h.fnl.G
const field_9266 = 1;
// 855 obf: h.fnl.d
const field_9267 = 2;
// 855 obf: h.fnl.j
const field_9268 = 3;
// 855 obf: h.fnl.ah
const field_9269 = 4;
// 855 obf: h.fnl.Z
const field_9270 = 5;
// 855 obf: h.fnl.af
const field_9271 = 0;
// 855 obf: h.fnl.b
const field_9272 = 1;
// 855 obf: h.fnl.aa
const field_9273 = 2;
// 855 obf: h.fnl.ad
const field_9274 = 3;
// 855 obf: h.fnl.y
const field_9275 = 4;
// 855 obf: h.fnl.an
const field_9276 = 5;
// 855 obf: h.fnl.ac
const field_9277 = 1;
// 855 obf: h.fnl.Y
const field_9278 = 2;
// 855 obf: h.fnl.O
const field_9279 = 4;
// 855 obf: h.fnl.q
const field_9280 = 8;
// 855 obf: h.fnl.v
const field_9281 = 16;
// 855 obf: h.fnl.H
const field_9282 = 1;
// 855 obf: h.fnl.D
const field_9283 = 2;
// 855 obf: h.fnl.ao
const field_9284 = 4;
// 855 obf: h.fnl.ag
const field_9285 = 8;
// 855 obf: h.fnl.z
const field_9286 = 16;
// 855 obf: h.fnl.W
const field_9287 = 32;
// 855 obf: h.fnl.k
const field_9288 = 64;
// 855 obf: h.fnl.u
const field_9289 = 128;
// 855 obf: h.fnl.L
const field_9290 = 256;
// 855 obf: h.fnl.n
const field_9291 = 512;
// 855 obf: h.fnl.N
const field_9292 = 0;
// 855 obf: h.fnl.h
const field_9293 = 1;
// 855 obf: h.fnl.F
const field_9294 = 2;
// 855 obf: h.fnl.g
const field_9295 = 3;
// 855 obf: h.fnl.K
const field_9296 = 1;
// 855 obf: h.fnl.B
const field_9297 = 2;
// 855 obf: h.fnl.T
const field_9298 = 0;
// 855 obf: h.fnl.c
const field_9299 = 1;
// 855 obf: h.fnl.l
const field_9300 = 2;
// 855 obf: h.fnl.am
const field_9301 = 3;
// 855 obf: h.fnl.ab
const field_9302 = 4;
// 855 obf: h.fnl.U
const field_9303 = 5;
// 855 obf: h.fnl.x
const field_9304 = 6;
// 855 obf: h.fnl.ae
const field_9305 = 7;
// 855 obf: h.fnl.e
const field_9306 = 8;
// 855 obf: h.fnl.aj
const field_9307 = 9;
// 855 obf: h.fnl.E
const field_9308 = 10;
// 855 obf: h.fnl.r
const field_9309 = 11;
// 855 obf: h.fnl.ak
const field_9310 = 12;
// 855 obf: h.fnl.p
const field_9311 = 13;
// 855 obf: h.fnl.M
const field_9312 = 14;
// 855 obf: h.fnl.A
const field_9313 = 15;
// 855 obf: h.fnl.S
const field_9314 = 16;
// 855 obf: h.fnl.a
const field_9315 = 0;
// 855 obf: h.fnl.C
const field_9316 = 1;
// 855 obf: h.fnl.ai
const field_9317 = 2;
// 855 obf: h.fnl
export class MaterialRaw {
    // 855 obf: h.fnl._dsh
    readonly materialID: number;
    // 855 obf: h.fnl._dsi
    method_6446: boolean;
    // 855 obf: h.fnl._dsj
    method_6447: boolean;
    // 855 obf: h.fnl._dsl
    method_6448: boolean;
    // 855 obf: h.fnl._dsn
    method_6449: boolean;
    // 855 obf: h.fnl._dso
    isCubemap: boolean;
    // 855 obf: h.fnl.size
    size: number;
    // 855 obf: h.fnl._dsp
    field_8518: boolean;
    // 855 obf: h.fnl._dsr
    field_8519: boolean;
    // 855 obf: h.fnl._dsv
    speedU: number;
    // 855 obf: h.fnl._dsx
    speedV: number;
    // 855 obf: h.fnl._dsz
    field_8520: number;
    // 855 obf: h.fnl._dtb
    field_8521: number;
    // 855 obf: h.fnl._dtc
    field_8522: number;
    // 855 obf: h.fnl._dte
    field_8523: number;
    // 855 obf: h.fnl._dtf
    field_8524: number;
    // 855 obf: h.fnl._dth
    field_8525: number;
    // 855 obf: h.fnl._dti
    field_8526: number;
    // 855 obf: h.fnl._dtj
    private readonly field_8527: number;
    // 855 obf: h.fnl._dtk
    hdr: boolean;
    // 855 obf: h.fnl._dtl
    facetMode: number;
    // 855 obf: h.fnl._dbc
    blendMode: number;
    // 855 obf: h.fnl._dcd
    alphaMode: number;
    // 855 obf: h.fnl._dtm
    field_8528: number;
    // 855 obf: h.fnl._dtn
    repeatS: number;
    // 855 obf: h.fnl._dtp
    repeatT: number;
    // 855 obf: h.fnl._dtr
    field_8529: boolean;
    // 855 obf: h.fnl._dtt
    field_8530: boolean;
    // 855 obf: h.fnl._dtu
    isLegacyMaterial: boolean;
    // 855 obf: h.fnl._dtv
    effect: number;
    // 855 obf: h.fnl._dtx
    effectArg1: number;
    // 855 obf: h.fnl._dtz
    effectArg2: number;
    // 855 obf: h.fnl._dub
    field_8531: boolean;
    // 855 obf: h.fnl._dud
    mipmapping: number;
    // 855 obf: h.fnl._duf
    lowdetail: boolean;
    // 855 obf: h.fnl._dug
    highdetail: boolean;
    // 855 obf: h.fnl._duh
    legacyBrightness: number;
    // 855 obf: h.fnl._dui
    legacyWhiteness: number;
    // 855 obf: h.fnl._duk
    combineMode: number;
    // 855 obf: h.fnl._dul
    colour$0: number;

    // 855 obf: h.fnl.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 855 obf: h.fnl.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('2397 ');
        }
        this.materialID = arg0;
        this.method_6446 = false;
        this.method_6447 = false;
        this.method_6448 = false;
        this.method_6449 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_8518 = false;
        this.field_8519 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_8520 = 0;
        this.field_8521 = 0;
        this.field_8522 = 0;
        this.field_8523 = 0;
        this.field_8524 = 0;
        this.field_8525 = 0;
        this.field_8526 = 0;
        this.field_8527 = -1;
        this.hdr = false;
        this.facetMode = field_9262;
        this.blendMode = field_9266;
        this.alphaMode = field_9259;
        this.field_8528 = 255;
        this.repeatS = field_9292;
        this.repeatT = field_9292;
        this.field_8529 = false;
        this.field_8530 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_8531 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_7078.call(this, arg1);
        }
    }

    // 855 obf: h.fnl._bjx
    getID(): number {
        return this.materialID;
    }

    // 855 obf: h.fnl.getSize
    getSize(): number {
        return this.size;
    }

    // 855 obf: h.fnl._dum
    method_6420(): boolean {
        return this.method_6446;
    }

    // 855 obf: h.fnl._duo
    method_6421(): boolean {
        return this.method_6447;
    }

    // 855 obf: h.fnl._duq
    method_6422(): boolean {
        return this.method_6448;
    }

    // 855 obf: h.fnl._dus
    method_6423(): boolean {
        return this.method_6449;
    }

    // 855 obf: h.fnl._duu
    method_6424(): boolean {
        return this.isCubemap;
    }

    // 855 obf: h.fnl._duw
    method_6425(): number {
        return this.field_8527;
    }

    // 855 obf: h.fnl._duy
    method_6426(): number {
        return this.speedU;
    }

    // 855 obf: h.fnl._duz
    method_6427(): number {
        return this.speedV;
    }

    // 855 obf: h.fnl._dvb
    method_6428(): boolean {
        return this.field_8518;
    }

    // 855 obf: h.fnl._dvd
    method_6429(): boolean {
        return this.field_8519;
    }

    // 855 obf: h.fnl._dve
    method_6430(): boolean {
        return this.field_8529;
    }

    // 855 obf: h.fnl._dvf
    method_6431(): boolean {
        return this.field_8530;
    }

    // 855 obf: h.fnl._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 855 obf: h.fnl._dvi
    method_6432(): number {
        return this.field_8520;
    }

    // 855 obf: h.fnl._dvj
    method_6433(): number {
        return this.field_8521;
    }

    // 855 obf: h.fnl._dvk
    method_6434(): number {
        return this.field_8522;
    }

    // 855 obf: h.fnl._dvl
    method_6435(): number {
        return this.field_8523;
    }

    // 855 obf: h.fnl._dvm
    method_6436(): number {
        return this.field_8524;
    }

    // 855 obf: h.fnl._dvo
    method_6437(): number {
        return this.field_8525;
    }

    // 855 obf: h.fnl._dvq
    method_6438(): number {
        return this.field_8526;
    }

    // 855 obf: h.fnl._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 855 obf: h.fnl._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: h.fnl._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 855 obf: h.fnl._dvu
    method_6439(): number {
        return this.field_8528;
    }

    // 855 obf: h.fnl._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 855 obf: h.fnl._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 855 obf: h.fnl._dvy
    method_6440(): boolean {
        return this.isLegacyMaterial;
    }

    // 855 obf: h.fnl._dwa
    method_6441(): number {
        return this.effect;
    }

    // 855 obf: h.fnl._dwb
    method_6442(): number {
        return this.effectArg1;
    }

    // 855 obf: h.fnl._dwc
    method_6443(): number {
        return this.effectArg2;
    }

    // 855 obf: h.fnl._dwe
    method_6444(): boolean {
        return this.field_8531;
    }

    // 855 obf: h.fnl._dwg
    method_6445(): number {
        return this.mipmapping;
    }

    // 855 obf: h.fnl._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 855 obf: h.fnl._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 855 obf: h.fnl._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 855 obf: h.fnl._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 855 obf: h.fnl._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 855 obf: h.fnl._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.fnl.R
method_7078 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_9254) {
        this.size = 64;
    } else if (var1 === field_9255) {
        this.size = 128;
    } else if (var1 === field_9256) {
        this.size = 256;
    } else if (var1 === field_9257) {
        this.size = 512;
    } else if (var1 === field_9258) {
        this.size = 1024;
    } else {
        throw new Error('2398 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_9277) !== 0) {
        this.method_6446 = true;
    }
    if ((var2 & field_9278) !== 0) {
        this.method_6447 = true;
    }
    if ((var2 & field_9279) !== 0) {
        this.method_6448 = true;
    }
    if ((var2 & field_9280) !== 0) {
        this.method_6449 = true;
    }
    if ((var2 & field_9281) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_8518 = (var4 & field_9282) !== 0;
    this.field_8519 = (var4 & field_9283) !== 0;
    this.field_8529 = (var4 & field_9284) !== 0;
    this.field_8530 = (var4 & field_9285) !== 0;
    if ((var4 & field_9286) !== 0) {
        this.field_8520 = arg0.gFloat();
        this.field_8521 = arg0.gFloat();
    }
    if ((var4 & field_9287) !== 0) {
        this.field_8522 = arg0.g4();
    }
    if ((var4 & field_9288) !== 0) {
        this.field_8523 = arg0.g4();
    }
    if ((var4 & field_9289) !== 0) {
        this.field_8524 = arg0.g4();
    }
    if ((var4 & field_9290) !== 0) {
        this.field_8525 = arg0.g4();
    }
    if ((var4 & field_9291) !== 0) {
        this.field_8526 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_9260) {
        this.field_8528 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_9296) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_9297) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_8531 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
