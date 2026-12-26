import type { Packet } from '../../bytepacking/Packet';
// 831 obf: f.fnl.R
let method_7067: (this: MaterialRaw, arg0: Packet) => void;

// 831 obf: f.fnl.I
const field_9324 = 0;
// 831 obf: f.fnl.V
const field_9325 = 1;
// 831 obf: f.fnl.Q
const field_9326 = 2;
// 831 obf: f.fnl.P
const field_9327 = 3;
// 831 obf: f.fnl.s
const field_9328 = 4;
// 831 obf: f.fnl.i
const field_9329 = 0;
// 831 obf: f.fnl.ap
const field_9330 = 1;
// 831 obf: f.fnl.J
const field_9331 = 2;
// 831 obf: f.fnl.t
const field_9332 = 0;
// 831 obf: f.fnl.m
const field_9333 = 1;
// 831 obf: f.fnl.o
const field_9334 = 2;
// 831 obf: f.fnl.X
const field_9335 = 0;
// 831 obf: f.fnl.G
const field_9336 = 1;
// 831 obf: f.fnl.d
const field_9337 = 2;
// 831 obf: f.fnl.j
const field_9338 = 3;
// 831 obf: f.fnl.ah
const field_9339 = 4;
// 831 obf: f.fnl.Z
const field_9340 = 5;
// 831 obf: f.fnl.af
const field_9341 = 0;
// 831 obf: f.fnl.b
const field_9342 = 1;
// 831 obf: f.fnl.aa
const field_9343 = 2;
// 831 obf: f.fnl.ad
const field_9344 = 3;
// 831 obf: f.fnl.y
const field_9345 = 4;
// 831 obf: f.fnl.an
const field_9346 = 5;
// 831 obf: f.fnl.ac
const field_9347 = 1;
// 831 obf: f.fnl.Y
const field_9348 = 2;
// 831 obf: f.fnl.O
const field_9349 = 4;
// 831 obf: f.fnl.q
const field_9350 = 8;
// 831 obf: f.fnl.v
const field_9351 = 16;
// 831 obf: f.fnl.H
const field_9352 = 1;
// 831 obf: f.fnl.D
const field_9353 = 2;
// 831 obf: f.fnl.ao
const field_9354 = 4;
// 831 obf: f.fnl.ag
const field_9355 = 8;
// 831 obf: f.fnl.z
const field_9356 = 16;
// 831 obf: f.fnl.W
const field_9357 = 32;
// 831 obf: f.fnl.k
const field_9358 = 64;
// 831 obf: f.fnl.u
const field_9359 = 128;
// 831 obf: f.fnl.L
const field_9360 = 256;
// 831 obf: f.fnl.n
const field_9361 = 512;
// 831 obf: f.fnl.N
const field_9362 = 0;
// 831 obf: f.fnl.h
const field_9363 = 1;
// 831 obf: f.fnl.F
const field_9364 = 2;
// 831 obf: f.fnl.g
const field_9365 = 3;
// 831 obf: f.fnl.K
const field_9366 = 1;
// 831 obf: f.fnl.B
const field_9367 = 2;
// 831 obf: f.fnl.T
const field_9368 = 0;
// 831 obf: f.fnl.c
const field_9369 = 1;
// 831 obf: f.fnl.l
const field_9370 = 2;
// 831 obf: f.fnl.am
const field_9371 = 3;
// 831 obf: f.fnl.ab
const field_9372 = 4;
// 831 obf: f.fnl.U
const field_9373 = 5;
// 831 obf: f.fnl.x
const field_9374 = 6;
// 831 obf: f.fnl.ae
const field_9375 = 7;
// 831 obf: f.fnl.e
const field_9376 = 8;
// 831 obf: f.fnl.aj
const field_9377 = 9;
// 831 obf: f.fnl.E
const field_9378 = 10;
// 831 obf: f.fnl.r
const field_9379 = 11;
// 831 obf: f.fnl.ak
const field_9380 = 12;
// 831 obf: f.fnl.p
const field_9381 = 13;
// 831 obf: f.fnl.M
const field_9382 = 14;
// 831 obf: f.fnl.A
const field_9383 = 15;
// 831 obf: f.fnl.S
const field_9384 = 16;
// 831 obf: f.fnl.a
const field_9385 = 0;
// 831 obf: f.fnl.C
const field_9386 = 1;
// 831 obf: f.fnl.ai
const field_9387 = 2;
// 831 obf: f.fnl
export class MaterialRaw {
    // 831 obf: f.fnl._dsh
    readonly materialID: number;
    // 831 obf: f.fnl._dsi
    method_6434: boolean;
    // 831 obf: f.fnl._dsj
    method_6435: boolean;
    // 831 obf: f.fnl._dsl
    method_6436: boolean;
    // 831 obf: f.fnl._dsn
    method_6437: boolean;
    // 831 obf: f.fnl._dso
    isCubemap: boolean;
    // 831 obf: f.fnl.size
    size: number;
    // 831 obf: f.fnl._dsp
    field_8590: boolean;
    // 831 obf: f.fnl._dsr
    field_8591: boolean;
    // 831 obf: f.fnl._dsv
    speedU: number;
    // 831 obf: f.fnl._dsx
    speedV: number;
    // 831 obf: f.fnl._dsz
    field_8592: number;
    // 831 obf: f.fnl._dtb
    field_8593: number;
    // 831 obf: f.fnl._dtc
    field_8594: number;
    // 831 obf: f.fnl._dte
    field_8595: number;
    // 831 obf: f.fnl._dtf
    field_8596: number;
    // 831 obf: f.fnl._dth
    field_8597: number;
    // 831 obf: f.fnl._dti
    field_8598: number;
    // 831 obf: f.fnl._dtj
    private readonly field_8599: number;
    // 831 obf: f.fnl._dtk
    hdr: boolean;
    // 831 obf: f.fnl._dtl
    facetMode: number;
    // 831 obf: f.fnl._dbz
    blendMode: number;
    // 831 obf: f.fnl._dcd
    alphaMode: number;
    // 831 obf: f.fnl._dtm
    field_8600: number;
    // 831 obf: f.fnl._dtn
    repeatS: number;
    // 831 obf: f.fnl._dtp
    repeatT: number;
    // 831 obf: f.fnl._dtr
    field_8601: boolean;
    // 831 obf: f.fnl._dtt
    field_8602: boolean;
    // 831 obf: f.fnl._dtu
    isLegacyMaterial: boolean;
    // 831 obf: f.fnl._dtv
    effect: number;
    // 831 obf: f.fnl._dtx
    effectArg1: number;
    // 831 obf: f.fnl._dtz
    effectArg2: number;
    // 831 obf: f.fnl._dub
    field_8603: boolean;
    // 831 obf: f.fnl._dud
    mipmapping: number;
    // 831 obf: f.fnl._duf
    lowdetail: boolean;
    // 831 obf: f.fnl._dug
    highdetail: boolean;
    // 831 obf: f.fnl._duh
    legacyBrightness: number;
    // 831 obf: f.fnl._dui
    legacyWhiteness: number;
    // 831 obf: f.fnl._duk
    combineMode: number;
    // 831 obf: f.fnl._dul
    colour$0: number;

    // 831 obf: f.fnl.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 831 obf: f.fnl.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('2397 ');
        }
        this.materialID = arg0;
        this.method_6434 = false;
        this.method_6435 = false;
        this.method_6436 = false;
        this.method_6437 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_8590 = false;
        this.field_8591 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_8592 = 0;
        this.field_8593 = 0;
        this.field_8594 = 0;
        this.field_8595 = 0;
        this.field_8596 = 0;
        this.field_8597 = 0;
        this.field_8598 = 0;
        this.field_8599 = -1;
        this.hdr = false;
        this.facetMode = field_9332;
        this.blendMode = field_9336;
        this.alphaMode = field_9329;
        this.field_8600 = 255;
        this.repeatS = field_9362;
        this.repeatT = field_9362;
        this.field_8601 = false;
        this.field_8602 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_8603 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_7067.call(this, arg1);
        }
    }

    // 831 obf: f.fnl._bjx
    getID(): number {
        return this.materialID;
    }

    // 831 obf: f.fnl.getSize
    getSize(): number {
        return this.size;
    }

    // 831 obf: f.fnl._dum
    method_6408(): boolean {
        return this.method_6434;
    }

    // 831 obf: f.fnl._duo
    method_6409(): boolean {
        return this.method_6435;
    }

    // 831 obf: f.fnl._duq
    method_6410(): boolean {
        return this.method_6436;
    }

    // 831 obf: f.fnl._dus
    method_6411(): boolean {
        return this.method_6437;
    }

    // 831 obf: f.fnl._duu
    method_6412(): boolean {
        return this.isCubemap;
    }

    // 831 obf: f.fnl._duw
    method_6413(): number {
        return this.field_8599;
    }

    // 831 obf: f.fnl._duy
    method_6414(): number {
        return this.speedU;
    }

    // 831 obf: f.fnl._duz
    method_6415(): number {
        return this.speedV;
    }

    // 831 obf: f.fnl._dvb
    method_6416(): boolean {
        return this.field_8590;
    }

    // 831 obf: f.fnl._dvd
    method_6417(): boolean {
        return this.field_8591;
    }

    // 831 obf: f.fnl._dve
    method_6418(): boolean {
        return this.field_8601;
    }

    // 831 obf: f.fnl._dvf
    method_6419(): boolean {
        return this.field_8602;
    }

    // 831 obf: f.fnl._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 831 obf: f.fnl._dvi
    method_6420(): number {
        return this.field_8592;
    }

    // 831 obf: f.fnl._dvj
    method_6421(): number {
        return this.field_8593;
    }

    // 831 obf: f.fnl._dvk
    method_6422(): number {
        return this.field_8594;
    }

    // 831 obf: f.fnl._dvl
    method_6423(): number {
        return this.field_8595;
    }

    // 831 obf: f.fnl._dvm
    method_6424(): number {
        return this.field_8596;
    }

    // 831 obf: f.fnl._dvo
    method_6425(): number {
        return this.field_8597;
    }

    // 831 obf: f.fnl._dvq
    method_6426(): number {
        return this.field_8598;
    }

    // 831 obf: f.fnl._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 831 obf: f.fnl._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: f.fnl._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 831 obf: f.fnl._dvu
    method_6427(): number {
        return this.field_8600;
    }

    // 831 obf: f.fnl._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 831 obf: f.fnl._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 831 obf: f.fnl._dvy
    method_6428(): boolean {
        return this.isLegacyMaterial;
    }

    // 831 obf: f.fnl._dwa
    method_6429(): number {
        return this.effect;
    }

    // 831 obf: f.fnl._dwb
    method_6430(): number {
        return this.effectArg1;
    }

    // 831 obf: f.fnl._dwc
    method_6431(): number {
        return this.effectArg2;
    }

    // 831 obf: f.fnl._dwe
    method_6432(): boolean {
        return this.field_8603;
    }

    // 831 obf: f.fnl._dwg
    method_6433(): number {
        return this.mipmapping;
    }

    // 831 obf: f.fnl._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 831 obf: f.fnl._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 831 obf: f.fnl._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 831 obf: f.fnl._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 831 obf: f.fnl._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 831 obf: f.fnl._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: f.fnl.R
method_7067 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_9324) {
        this.size = 64;
    } else if (var1 === field_9325) {
        this.size = 128;
    } else if (var1 === field_9326) {
        this.size = 256;
    } else if (var1 === field_9327) {
        this.size = 512;
    } else if (var1 === field_9328) {
        this.size = 1024;
    } else {
        throw new Error('2398 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_9347) !== 0) {
        this.method_6434 = true;
    }
    if ((var2 & field_9348) !== 0) {
        this.method_6435 = true;
    }
    if ((var2 & field_9349) !== 0) {
        this.method_6436 = true;
    }
    if ((var2 & field_9350) !== 0) {
        this.method_6437 = true;
    }
    if ((var2 & field_9351) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_8590 = (var4 & field_9352) !== 0;
    this.field_8591 = (var4 & field_9353) !== 0;
    this.field_8601 = (var4 & field_9354) !== 0;
    this.field_8602 = (var4 & field_9355) !== 0;
    if ((var4 & field_9356) !== 0) {
        this.field_8592 = arg0.gFloat();
        this.field_8593 = arg0.gFloat();
    }
    if ((var4 & field_9357) !== 0) {
        this.field_8594 = arg0.g4();
    }
    if ((var4 & field_9358) !== 0) {
        this.field_8595 = arg0.g4();
    }
    if ((var4 & field_9359) !== 0) {
        this.field_8596 = arg0.g4();
    }
    if ((var4 & field_9360) !== 0) {
        this.field_8597 = arg0.g4();
    }
    if ((var4 & field_9361) !== 0) {
        this.field_8598 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_9330) {
        this.field_8600 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_9366) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_9367) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_8603 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
