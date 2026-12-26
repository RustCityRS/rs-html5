import type { Packet } from '../../bytepacking/Packet';
// 822 obf: g.fnl.R
let method_7091: (this: MaterialRaw, arg0: Packet) => void;

// 822 obf: g.fnl.I
const field_9281 = 0;
// 822 obf: g.fnl.V
const field_9282 = 1;
// 822 obf: g.fnl.Q
const field_9283 = 2;
// 822 obf: g.fnl.P
const field_9284 = 3;
// 822 obf: g.fnl.s
const field_9285 = 4;
// 822 obf: g.fnl.i
const field_9286 = 0;
// 822 obf: g.fnl.ap
const field_9287 = 1;
// 822 obf: g.fnl.J
const field_9288 = 2;
// 822 obf: g.fnl.t
const field_9289 = 0;
// 822 obf: g.fnl.m
const field_9290 = 1;
// 822 obf: g.fnl.o
const field_9291 = 2;
// 822 obf: g.fnl.X
const field_9292 = 0;
// 822 obf: g.fnl.G
const field_9293 = 1;
// 822 obf: g.fnl.d
const field_9294 = 2;
// 822 obf: g.fnl.j
const field_9295 = 3;
// 822 obf: g.fnl.ah
const field_9296 = 4;
// 822 obf: g.fnl.Z
const field_9297 = 5;
// 822 obf: g.fnl.af
const field_9298 = 0;
// 822 obf: g.fnl.b
const field_9299 = 1;
// 822 obf: g.fnl.aa
const field_9300 = 2;
// 822 obf: g.fnl.ad
const field_9301 = 3;
// 822 obf: g.fnl.y
const field_9302 = 4;
// 822 obf: g.fnl.an
const field_9303 = 5;
// 822 obf: g.fnl.ac
const field_9304 = 1;
// 822 obf: g.fnl.Y
const field_9305 = 2;
// 822 obf: g.fnl.O
const field_9306 = 4;
// 822 obf: g.fnl.q
const field_9307 = 8;
// 822 obf: g.fnl.v
const field_9308 = 16;
// 822 obf: g.fnl.H
const field_9309 = 1;
// 822 obf: g.fnl.D
const field_9310 = 2;
// 822 obf: g.fnl.ao
const field_9311 = 4;
// 822 obf: g.fnl.ag
const field_9312 = 8;
// 822 obf: g.fnl.z
const field_9313 = 16;
// 822 obf: g.fnl.W
const field_9314 = 32;
// 822 obf: g.fnl.k
const field_9315 = 64;
// 822 obf: g.fnl.u
const field_9316 = 128;
// 822 obf: g.fnl.L
const field_9317 = 256;
// 822 obf: g.fnl.n
const field_9318 = 512;
// 822 obf: g.fnl.N
const field_9319 = 0;
// 822 obf: g.fnl.h
const field_9320 = 1;
// 822 obf: g.fnl.F
const field_9321 = 2;
// 822 obf: g.fnl.g
const field_9322 = 3;
// 822 obf: g.fnl.K
const field_9323 = 1;
// 822 obf: g.fnl.B
const field_9324 = 2;
// 822 obf: g.fnl.T
const field_9325 = 0;
// 822 obf: g.fnl.c
const field_9326 = 1;
// 822 obf: g.fnl.l
const field_9327 = 2;
// 822 obf: g.fnl.am
const field_9328 = 3;
// 822 obf: g.fnl.ab
const field_9329 = 4;
// 822 obf: g.fnl.U
const field_9330 = 5;
// 822 obf: g.fnl.x
const field_9331 = 6;
// 822 obf: g.fnl.ae
const field_9332 = 7;
// 822 obf: g.fnl.e
const field_9333 = 8;
// 822 obf: g.fnl.aj
const field_9334 = 9;
// 822 obf: g.fnl.E
const field_9335 = 10;
// 822 obf: g.fnl.r
const field_9336 = 11;
// 822 obf: g.fnl.ak
const field_9337 = 12;
// 822 obf: g.fnl.p
const field_9338 = 13;
// 822 obf: g.fnl.M
const field_9339 = 14;
// 822 obf: g.fnl.A
const field_9340 = 15;
// 822 obf: g.fnl.S
const field_9341 = 16;
// 822 obf: g.fnl.a
const field_9342 = 0;
// 822 obf: g.fnl.C
const field_9343 = 1;
// 822 obf: g.fnl.ai
const field_9344 = 2;
// 822 obf: g.fnl
export class MaterialRaw {
    // 822 obf: g.fnl._dsh
    readonly materialID: number;
    // 822 obf: g.fnl._dsi
    method_6457: boolean;
    // 822 obf: g.fnl._dsj
    method_6458: boolean;
    // 822 obf: g.fnl._dsl
    method_6459: boolean;
    // 822 obf: g.fnl._dsn
    method_6460: boolean;
    // 822 obf: g.fnl._dso
    isCubemap: boolean;
    // 822 obf: g.fnl.size
    size: number;
    // 822 obf: g.fnl._dsp
    field_8546: boolean;
    // 822 obf: g.fnl._dsr
    field_8547: boolean;
    // 822 obf: g.fnl._dsv
    speedU: number;
    // 822 obf: g.fnl._dsx
    speedV: number;
    // 822 obf: g.fnl._dsz
    field_8548: number;
    // 822 obf: g.fnl._dtb
    field_8549: number;
    // 822 obf: g.fnl._dtc
    field_8550: number;
    // 822 obf: g.fnl._dte
    field_8551: number;
    // 822 obf: g.fnl._dtf
    field_8552: number;
    // 822 obf: g.fnl._dth
    field_8553: number;
    // 822 obf: g.fnl._dti
    field_8554: number;
    // 822 obf: g.fnl._dtj
    private readonly field_8555: number;
    // 822 obf: g.fnl._dtk
    hdr: boolean;
    // 822 obf: g.fnl._dtl
    facetMode: number;
    // 822 obf: g.fnl._dbx
    blendMode: number;
    // 822 obf: g.fnl._dcd
    alphaMode: number;
    // 822 obf: g.fnl._dtm
    field_8556: number;
    // 822 obf: g.fnl._dtn
    repeatS: number;
    // 822 obf: g.fnl._dtp
    repeatT: number;
    // 822 obf: g.fnl._dtr
    field_8557: boolean;
    // 822 obf: g.fnl._dtt
    field_8558: boolean;
    // 822 obf: g.fnl._dtu
    isLegacyMaterial: boolean;
    // 822 obf: g.fnl._dtv
    effect: number;
    // 822 obf: g.fnl._dtx
    effectArg1: number;
    // 822 obf: g.fnl._dtz
    effectArg2: number;
    // 822 obf: g.fnl._dub
    field_8559: boolean;
    // 822 obf: g.fnl._dud
    mipmapping: number;
    // 822 obf: g.fnl._duf
    lowdetail: boolean;
    // 822 obf: g.fnl._dug
    highdetail: boolean;
    // 822 obf: g.fnl._duh
    legacyBrightness: number;
    // 822 obf: g.fnl._dui
    legacyWhiteness: number;
    // 822 obf: g.fnl._duk
    combineMode: number;
    // 822 obf: g.fnl._dul
    colour$0: number;

    // 822 obf: g.fnl.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 822 obf: g.fnl.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('2397 ');
        }
        this.materialID = arg0;
        this.method_6457 = false;
        this.method_6458 = false;
        this.method_6459 = false;
        this.method_6460 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_8546 = false;
        this.field_8547 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_8548 = 0;
        this.field_8549 = 0;
        this.field_8550 = 0;
        this.field_8551 = 0;
        this.field_8552 = 0;
        this.field_8553 = 0;
        this.field_8554 = 0;
        this.field_8555 = -1;
        this.hdr = false;
        this.facetMode = field_9289;
        this.blendMode = field_9293;
        this.alphaMode = field_9286;
        this.field_8556 = 255;
        this.repeatS = field_9319;
        this.repeatT = field_9319;
        this.field_8557 = false;
        this.field_8558 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_8559 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_7091.call(this, arg1);
        }
    }

    // 822 obf: g.fnl._bjx
    getID(): number {
        return this.materialID;
    }

    // 822 obf: g.fnl.getSize
    getSize(): number {
        return this.size;
    }

    // 822 obf: g.fnl._dum
    method_6431(): boolean {
        return this.method_6457;
    }

    // 822 obf: g.fnl._duo
    method_6432(): boolean {
        return this.method_6458;
    }

    // 822 obf: g.fnl._duq
    method_6433(): boolean {
        return this.method_6459;
    }

    // 822 obf: g.fnl._dus
    method_6434(): boolean {
        return this.method_6460;
    }

    // 822 obf: g.fnl._duu
    method_6435(): boolean {
        return this.isCubemap;
    }

    // 822 obf: g.fnl._duw
    method_6436(): number {
        return this.field_8555;
    }

    // 822 obf: g.fnl._duy
    method_6437(): number {
        return this.speedU;
    }

    // 822 obf: g.fnl._duz
    method_6438(): number {
        return this.speedV;
    }

    // 822 obf: g.fnl._dvb
    method_6439(): boolean {
        return this.field_8546;
    }

    // 822 obf: g.fnl._dvd
    method_6440(): boolean {
        return this.field_8547;
    }

    // 822 obf: g.fnl._dve
    method_6441(): boolean {
        return this.field_8557;
    }

    // 822 obf: g.fnl._dvf
    method_6442(): boolean {
        return this.field_8558;
    }

    // 822 obf: g.fnl._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 822 obf: g.fnl._dvi
    method_6443(): number {
        return this.field_8548;
    }

    // 822 obf: g.fnl._dvj
    method_6444(): number {
        return this.field_8549;
    }

    // 822 obf: g.fnl._dvk
    method_6445(): number {
        return this.field_8550;
    }

    // 822 obf: g.fnl._dvl
    method_6446(): number {
        return this.field_8551;
    }

    // 822 obf: g.fnl._dvm
    method_6447(): number {
        return this.field_8552;
    }

    // 822 obf: g.fnl._dvo
    method_6448(): number {
        return this.field_8553;
    }

    // 822 obf: g.fnl._dvq
    method_6449(): number {
        return this.field_8554;
    }

    // 822 obf: g.fnl._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 822 obf: g.fnl._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: g.fnl._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 822 obf: g.fnl._dvu
    method_6450(): number {
        return this.field_8556;
    }

    // 822 obf: g.fnl._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 822 obf: g.fnl._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 822 obf: g.fnl._dvy
    method_6451(): boolean {
        return this.isLegacyMaterial;
    }

    // 822 obf: g.fnl._dwa
    method_6452(): number {
        return this.effect;
    }

    // 822 obf: g.fnl._dwb
    method_6453(): number {
        return this.effectArg1;
    }

    // 822 obf: g.fnl._dwc
    method_6454(): number {
        return this.effectArg2;
    }

    // 822 obf: g.fnl._dwe
    method_6455(): boolean {
        return this.field_8559;
    }

    // 822 obf: g.fnl._dwg
    method_6456(): number {
        return this.mipmapping;
    }

    // 822 obf: g.fnl._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 822 obf: g.fnl._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 822 obf: g.fnl._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 822 obf: g.fnl._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 822 obf: g.fnl._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 822 obf: g.fnl._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.fnl.R
method_7091 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_9281) {
        this.size = 64;
    } else if (var1 === field_9282) {
        this.size = 128;
    } else if (var1 === field_9283) {
        this.size = 256;
    } else if (var1 === field_9284) {
        this.size = 512;
    } else if (var1 === field_9285) {
        this.size = 1024;
    } else {
        throw new Error('2398 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_9304) !== 0) {
        this.method_6457 = true;
    }
    if ((var2 & field_9305) !== 0) {
        this.method_6458 = true;
    }
    if ((var2 & field_9306) !== 0) {
        this.method_6459 = true;
    }
    if ((var2 & field_9307) !== 0) {
        this.method_6460 = true;
    }
    if ((var2 & field_9308) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_8546 = (var4 & field_9309) !== 0;
    this.field_8547 = (var4 & field_9310) !== 0;
    this.field_8557 = (var4 & field_9311) !== 0;
    this.field_8558 = (var4 & field_9312) !== 0;
    if ((var4 & field_9313) !== 0) {
        this.field_8548 = arg0.gFloat();
        this.field_8549 = arg0.gFloat();
    }
    if ((var4 & field_9314) !== 0) {
        this.field_8550 = arg0.g4();
    }
    if ((var4 & field_9315) !== 0) {
        this.field_8551 = arg0.g4();
    }
    if ((var4 & field_9316) !== 0) {
        this.field_8552 = arg0.g4();
    }
    if ((var4 & field_9317) !== 0) {
        this.field_8553 = arg0.g4();
    }
    if ((var4 & field_9318) !== 0) {
        this.field_8554 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_9287) {
        this.field_8556 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_9323) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_9324) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_8559 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
