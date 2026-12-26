import type { Packet } from '../../bytepacking/Packet';
// 858 obf: g.fnl.R
let method_5892: (this: MaterialRaw, arg0: Packet) => void;

// 858 obf: g.fnl.I
const field_7538 = 0;
// 858 obf: g.fnl.V
const field_7539 = 1;
// 858 obf: g.fnl.Q
const field_7540 = 2;
// 858 obf: g.fnl.P
const field_7541 = 3;
// 858 obf: g.fnl.s
const field_7542 = 4;
// 858 obf: g.fnl.i
const field_7543 = 0;
// 858 obf: g.fnl.ap
const field_7544 = 1;
// 858 obf: g.fnl.J
const field_7545 = 2;
// 858 obf: g.fnl.t
const field_7546 = 0;
// 858 obf: g.fnl.m
const field_7547 = 1;
// 858 obf: g.fnl.o
const field_7548 = 2;
// 858 obf: g.fnl.X
const field_7549 = 0;
// 858 obf: g.fnl.G
const field_7550 = 1;
// 858 obf: g.fnl.d
const field_7551 = 2;
// 858 obf: g.fnl.j
const field_7552 = 3;
// 858 obf: g.fnl.ah
const field_7553 = 4;
// 858 obf: g.fnl.Z
const field_7554 = 5;
// 858 obf: g.fnl.af
const field_7555 = 0;
// 858 obf: g.fnl.b
const field_7556 = 1;
// 858 obf: g.fnl.aa
const field_7557 = 2;
// 858 obf: g.fnl.ad
const field_7558 = 3;
// 858 obf: g.fnl.y
const field_7559 = 4;
// 858 obf: g.fnl.an
const field_7560 = 5;
// 858 obf: g.fnl.ac
const field_7561 = 1;
// 858 obf: g.fnl.Y
const field_7562 = 2;
// 858 obf: g.fnl.O
const field_7563 = 4;
// 858 obf: g.fnl.q
const field_7564 = 8;
// 858 obf: g.fnl.v
const field_7565 = 16;
// 858 obf: g.fnl.H
const field_7566 = 1;
// 858 obf: g.fnl.D
const field_7567 = 2;
// 858 obf: g.fnl.ao
const field_7568 = 4;
// 858 obf: g.fnl.ag
const field_7569 = 8;
// 858 obf: g.fnl.z
const field_7570 = 16;
// 858 obf: g.fnl.W
const field_7571 = 32;
// 858 obf: g.fnl.k
const field_7572 = 64;
// 858 obf: g.fnl.u
const field_7573 = 128;
// 858 obf: g.fnl.L
const field_7574 = 256;
// 858 obf: g.fnl.n
const field_7575 = 512;
// 858 obf: g.fnl.N
const field_7576 = 0;
// 858 obf: g.fnl.h
const field_7577 = 1;
// 858 obf: g.fnl.F
const field_7578 = 2;
// 858 obf: g.fnl.g
const field_7579 = 3;
// 858 obf: g.fnl.K
const field_7580 = 1;
// 858 obf: g.fnl.B
const field_7581 = 2;
// 858 obf: g.fnl.T
const field_7582 = 0;
// 858 obf: g.fnl.c
const field_7583 = 1;
// 858 obf: g.fnl.l
const field_7584 = 2;
// 858 obf: g.fnl.am
const field_7585 = 3;
// 858 obf: g.fnl.ab
const field_7586 = 4;
// 858 obf: g.fnl.U
const field_7587 = 5;
// 858 obf: g.fnl.x
const field_7588 = 6;
// 858 obf: g.fnl.ae
const field_7589 = 7;
// 858 obf: g.fnl.e
const field_7590 = 8;
// 858 obf: g.fnl.aj
const field_7591 = 9;
// 858 obf: g.fnl.E
const field_7592 = 10;
// 858 obf: g.fnl.r
const field_7593 = 11;
// 858 obf: g.fnl.ak
const field_7594 = 12;
// 858 obf: g.fnl.p
const field_7595 = 13;
// 858 obf: g.fnl.M
const field_7596 = 14;
// 858 obf: g.fnl.A
const field_7597 = 15;
// 858 obf: g.fnl.S
const field_7598 = 16;
// 858 obf: g.fnl.a
const field_7599 = 0;
// 858 obf: g.fnl.C
const field_7600 = 1;
// 858 obf: g.fnl.ai
const field_7601 = 2;
// 858 obf: g.fnl
export class MaterialRaw {
    // 858 obf: g.fnl._dsh
    readonly materialID: number;
    // 858 obf: g.fnl._dsi
    method_5258: boolean;
    // 858 obf: g.fnl._dsj
    method_5259: boolean;
    // 858 obf: g.fnl._dsl
    method_5260: boolean;
    // 858 obf: g.fnl._dsn
    method_5261: boolean;
    // 858 obf: g.fnl._dso
    isCubemap: boolean;
    // 858 obf: g.fnl.size
    size: number;
    // 858 obf: g.fnl._dsp
    field_6802: boolean;
    // 858 obf: g.fnl._dsr
    field_6803: boolean;
    // 858 obf: g.fnl._dsv
    speedU: number;
    // 858 obf: g.fnl._dsx
    speedV: number;
    // 858 obf: g.fnl._dsz
    field_6804: number;
    // 858 obf: g.fnl._dtb
    field_6805: number;
    // 858 obf: g.fnl._dtc
    field_6806: number;
    // 858 obf: g.fnl._dte
    field_6807: number;
    // 858 obf: g.fnl._dtf
    field_6808: number;
    // 858 obf: g.fnl._dth
    field_6809: number;
    // 858 obf: g.fnl._dti
    field_6810: number;
    // 858 obf: g.fnl._dtj
    private readonly field_6811: number;
    // 858 obf: g.fnl._dtk
    hdr: boolean;
    // 858 obf: g.fnl._dtl
    facetMode: number;
    // 858 obf: g.fnl._cyc
    blendMode: number;
    // 858 obf: g.fnl._dcd
    alphaMode: number;
    // 858 obf: g.fnl._dtm
    field_6812: number;
    // 858 obf: g.fnl._dtn
    repeatS: number;
    // 858 obf: g.fnl._dtp
    repeatT: number;
    // 858 obf: g.fnl._dtr
    field_6813: boolean;
    // 858 obf: g.fnl._dtt
    field_6814: boolean;
    // 858 obf: g.fnl._dtu
    isLegacyMaterial: boolean;
    // 858 obf: g.fnl._dtv
    effect: number;
    // 858 obf: g.fnl._dtx
    effectArg1: number;
    // 858 obf: g.fnl._dtz
    effectArg2: number;
    // 858 obf: g.fnl._dub
    field_6815: boolean;
    // 858 obf: g.fnl._dud
    mipmapping: number;
    // 858 obf: g.fnl._duf
    lowdetail: boolean;
    // 858 obf: g.fnl._dug
    highdetail: boolean;
    // 858 obf: g.fnl._duh
    legacyBrightness: number;
    // 858 obf: g.fnl._dui
    legacyWhiteness: number;
    // 858 obf: g.fnl._duk
    combineMode: number;
    // 858 obf: g.fnl._dul
    colour$0: number;

    // 858 obf: g.fnl.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 858 obf: g.fnl.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('2397 ');
        }
        this.materialID = arg0;
        this.method_5258 = false;
        this.method_5259 = false;
        this.method_5260 = false;
        this.method_5261 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_6802 = false;
        this.field_6803 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_6804 = 0;
        this.field_6805 = 0;
        this.field_6806 = 0;
        this.field_6807 = 0;
        this.field_6808 = 0;
        this.field_6809 = 0;
        this.field_6810 = 0;
        this.field_6811 = -1;
        this.hdr = false;
        this.facetMode = field_7546;
        this.blendMode = field_7550;
        this.alphaMode = field_7543;
        this.field_6812 = 255;
        this.repeatS = field_7576;
        this.repeatT = field_7576;
        this.field_6813 = false;
        this.field_6814 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_6815 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_5892.call(this, arg1);
        }
    }

    // 858 obf: g.fnl._bjx
    getID(): number {
        return this.materialID;
    }

    // 858 obf: g.fnl.getSize
    getSize(): number {
        return this.size;
    }

    // 858 obf: g.fnl._dum
    method_5232(): boolean {
        return this.method_5258;
    }

    // 858 obf: g.fnl._duo
    method_5233(): boolean {
        return this.method_5259;
    }

    // 858 obf: g.fnl._duq
    method_5234(): boolean {
        return this.method_5260;
    }

    // 858 obf: g.fnl._dus
    method_5235(): boolean {
        return this.method_5261;
    }

    // 858 obf: g.fnl._duu
    method_5236(): boolean {
        return this.isCubemap;
    }

    // 858 obf: g.fnl._duw
    method_5237(): number {
        return this.field_6811;
    }

    // 858 obf: g.fnl._duy
    method_5238(): number {
        return this.speedU;
    }

    // 858 obf: g.fnl._duz
    method_5239(): number {
        return this.speedV;
    }

    // 858 obf: g.fnl._dvb
    method_5240(): boolean {
        return this.field_6802;
    }

    // 858 obf: g.fnl._dvd
    method_5241(): boolean {
        return this.field_6803;
    }

    // 858 obf: g.fnl._dve
    method_5242(): boolean {
        return this.field_6813;
    }

    // 858 obf: g.fnl._dvf
    method_5243(): boolean {
        return this.field_6814;
    }

    // 858 obf: g.fnl._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 858 obf: g.fnl._dvi
    method_5244(): number {
        return this.field_6804;
    }

    // 858 obf: g.fnl._dvj
    method_5245(): number {
        return this.field_6805;
    }

    // 858 obf: g.fnl._dvk
    method_5246(): number {
        return this.field_6806;
    }

    // 858 obf: g.fnl._dvl
    method_5247(): number {
        return this.field_6807;
    }

    // 858 obf: g.fnl._dvm
    method_5248(): number {
        return this.field_6808;
    }

    // 858 obf: g.fnl._dvo
    method_5249(): number {
        return this.field_6809;
    }

    // 858 obf: g.fnl._dvq
    method_5250(): number {
        return this.field_6810;
    }

    // 858 obf: g.fnl._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 858 obf: g.fnl._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: g.fnl._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: g.fnl._dvu
    method_5251(): number {
        return this.field_6812;
    }

    // 858 obf: g.fnl._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 858 obf: g.fnl._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 858 obf: g.fnl._dvy
    method_5252(): boolean {
        return this.isLegacyMaterial;
    }

    // 858 obf: g.fnl._dwa
    method_5253(): number {
        return this.effect;
    }

    // 858 obf: g.fnl._dwb
    method_5254(): number {
        return this.effectArg1;
    }

    // 858 obf: g.fnl._dwc
    method_5255(): number {
        return this.effectArg2;
    }

    // 858 obf: g.fnl._dwe
    method_5256(): boolean {
        return this.field_6815;
    }

    // 858 obf: g.fnl._dwg
    method_5257(): number {
        return this.mipmapping;
    }

    // 858 obf: g.fnl._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 858 obf: g.fnl._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 858 obf: g.fnl._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 858 obf: g.fnl._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 858 obf: g.fnl._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 858 obf: g.fnl._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: g.fnl.R
method_5892 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_7538) {
        this.size = 64;
    } else if (var1 === field_7539) {
        this.size = 128;
    } else if (var1 === field_7540) {
        this.size = 256;
    } else if (var1 === field_7541) {
        this.size = 512;
    } else if (var1 === field_7542) {
        this.size = 1024;
    } else {
        throw new Error('2398 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_7561) !== 0) {
        this.method_5258 = true;
    }
    if ((var2 & field_7562) !== 0) {
        this.method_5259 = true;
    }
    if ((var2 & field_7563) !== 0) {
        this.method_5260 = true;
    }
    if ((var2 & field_7564) !== 0) {
        this.method_5261 = true;
    }
    if ((var2 & field_7565) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_6802 = (var4 & field_7566) !== 0;
    this.field_6803 = (var4 & field_7567) !== 0;
    this.field_6813 = (var4 & field_7568) !== 0;
    this.field_6814 = (var4 & field_7569) !== 0;
    if ((var4 & field_7570) !== 0) {
        this.field_6804 = arg0.gFloat();
        this.field_6805 = arg0.gFloat();
    }
    if ((var4 & field_7571) !== 0) {
        this.field_6806 = arg0.g4();
    }
    if ((var4 & field_7572) !== 0) {
        this.field_6807 = arg0.g4();
    }
    if ((var4 & field_7573) !== 0) {
        this.field_6808 = arg0.g4();
    }
    if ((var4 & field_7574) !== 0) {
        this.field_6809 = arg0.g4();
    }
    if ((var4 & field_7575) !== 0) {
        this.field_6810 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_7544) {
        this.field_6812 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_7580) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_7581) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_6815 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
