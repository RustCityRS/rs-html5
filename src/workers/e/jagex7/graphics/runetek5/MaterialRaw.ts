import type { Packet } from '../../bytepacking/Packet';
// 780 obf: e.egg.R
let method_6054: (this: MaterialRaw, arg0: Packet) => void;

// 780 obf: e.egg.I
const field_7765 = 0;
// 780 obf: e.egg.V
const field_7766 = 1;
// 780 obf: e.egg.Q
const field_7767 = 2;
// 780 obf: e.egg.P
const field_7768 = 3;
// 780 obf: e.egg.s
const field_7769 = 4;
// 780 obf: e.egg.i
const field_7770 = 0;
// 780 obf: e.egg.ap
const field_7771 = 1;
// 780 obf: e.egg.J
const field_7772 = 2;
// 780 obf: e.egg.t
const field_7773 = 0;
// 780 obf: e.egg.m
const field_7774 = 1;
// 780 obf: e.egg.o
const field_7775 = 2;
// 780 obf: e.egg.X
const field_7776 = 0;
// 780 obf: e.egg.G
const field_7777 = 1;
// 780 obf: e.egg.d
const field_7778 = 2;
// 780 obf: e.egg.j
const field_7779 = 3;
// 780 obf: e.egg.ah
const field_7780 = 4;
// 780 obf: e.egg.Z
const field_7781 = 5;
// 780 obf: e.egg.af
const field_7782 = 0;
// 780 obf: e.egg.b
const field_7783 = 1;
// 780 obf: e.egg.aa
const field_7784 = 2;
// 780 obf: e.egg.ad
const field_7785 = 3;
// 780 obf: e.egg.y
const field_7786 = 4;
// 780 obf: e.egg.an
const field_7787 = 5;
// 780 obf: e.egg.ac
const field_7788 = 1;
// 780 obf: e.egg.Y
const field_7789 = 2;
// 780 obf: e.egg.O
const field_7790 = 4;
// 780 obf: e.egg.q
const field_7791 = 8;
// 780 obf: e.egg.v
const field_7792 = 16;
// 780 obf: e.egg.H
const field_7793 = 1;
// 780 obf: e.egg.D
const field_7794 = 2;
// 780 obf: e.egg.ao
const field_7795 = 4;
// 780 obf: e.egg.ag
const field_7796 = 8;
// 780 obf: e.egg.z
const field_7797 = 16;
// 780 obf: e.egg.W
const field_7798 = 32;
// 780 obf: e.egg.k
const field_7799 = 64;
// 780 obf: e.egg.u
const field_7800 = 128;
// 780 obf: e.egg.L
const field_7801 = 256;
// 780 obf: e.egg.n
const field_7802 = 512;
// 780 obf: e.egg.N
const field_7803 = 0;
// 780 obf: e.egg.h
const field_7804 = 1;
// 780 obf: e.egg.F
const field_7805 = 2;
// 780 obf: e.egg.g
const field_7806 = 3;
// 780 obf: e.egg.K
const field_7807 = 1;
// 780 obf: e.egg.B
const field_7808 = 2;
// 780 obf: e.egg.T
const field_7809 = 0;
// 780 obf: e.egg.c
const field_7810 = 1;
// 780 obf: e.egg.l
const field_7811 = 2;
// 780 obf: e.egg.am
const field_7812 = 3;
// 780 obf: e.egg.ab
const field_7813 = 4;
// 780 obf: e.egg.U
const field_7814 = 5;
// 780 obf: e.egg.x
const field_7815 = 6;
// 780 obf: e.egg.ae
const field_7816 = 7;
// 780 obf: e.egg.e
const field_7817 = 8;
// 780 obf: e.egg.aj
const field_7818 = 9;
// 780 obf: e.egg.E
const field_7819 = 10;
// 780 obf: e.egg.r
const field_7820 = 11;
// 780 obf: e.egg.ak
const field_7821 = 12;
// 780 obf: e.egg.p
const field_7822 = 13;
// 780 obf: e.egg.M
const field_7823 = 14;
// 780 obf: e.egg.A
const field_7824 = 15;
// 780 obf: e.egg.S
const field_7825 = 16;
// 780 obf: e.egg.a
const field_7826 = 0;
// 780 obf: e.egg.C
const field_7827 = 1;
// 780 obf: e.egg.ai
const field_7828 = 2;
// 780 obf: e.egg
export class MaterialRaw {
    // 780 obf: e.egg._dsh
    readonly materialID: number;
    // 780 obf: e.egg._dsi
    method_5509: boolean;
    // 780 obf: e.egg._dsj
    method_5510: boolean;
    // 780 obf: e.egg._dsl
    method_5511: boolean;
    // 780 obf: e.egg._dsn
    method_5512: boolean;
    // 780 obf: e.egg._dso
    isCubemap: boolean;
    // 780 obf: e.egg.size
    size: number;
    // 780 obf: e.egg._czf
    field_7213: boolean;
    // 780 obf: e.egg._czg
    field_7214: boolean;
    // 780 obf: e.egg._dsv
    speedU: number;
    // 780 obf: e.egg._dsx
    speedV: number;
    // 780 obf: e.egg._dsz
    field_7215: number;
    // 780 obf: e.egg._dtb
    field_7216: number;
    // 780 obf: e.egg._czr
    sunColour: number;
    // 780 obf: e.egg._dte
    field_7217: number;
    // 780 obf: e.egg._dtf
    field_7218: number;
    // 780 obf: e.egg._dth
    field_7219: number;
    // 780 obf: e.egg._dti
    field_7220: number;
    // 780 obf: e.egg._dtj
    private readonly field_7221: number;
    // 780 obf: e.egg._dtk
    hdr: boolean;
    // 780 obf: e.egg._dtl
    facetMode: number;
    // 780 obf: e.egg._czy
    blendMode: number;
    // 780 obf: e.egg._ctl
    alphaMode: number;
    // 780 obf: e.egg._czz
    field_7222: number;
    // 780 obf: e.egg._dtn
    repeatS: number;
    // 780 obf: e.egg._dtp
    repeatT: number;
    // 780 obf: e.egg._dtr
    field_7223: boolean;
    // 780 obf: e.egg._dtt
    field_7224: boolean;
    // 780 obf: e.egg._dtu
    isLegacyMaterial: boolean;
    // 780 obf: e.egg._internal_dtv
    effect: number;
    // 780 obf: e.egg._dtx
    effectArg1: number;
    // 780 obf: e.egg._dtz
    effectArg2: number;
    // 780 obf: e.egg._dub
    field_7225: boolean;
    // 780 obf: e.egg._dud
    mipmapping: number;
    // 780 obf: e.egg._duf
    lowdetail: boolean;
    // 780 obf: e.egg._dug
    highdetail: boolean;
    // 780 obf: e.egg._duh
    legacyBrightness: number;
    // 780 obf: e.egg._dui
    legacyWhiteness: number;
    // 780 obf: e.egg._duk
    combineMode: number;
    // 780 obf: e.egg._dul
    colour$0: number;

    // 780 obf: e.egg.<init>
    constructor(arg0: number, arg1: Packet);
    // 780 obf: e.egg.<init>
    constructor(arg0: number, arg1?: Packet) {
        if (arg1 === undefined) {
            throw new Error('1673 ');
        }
        this.materialID = arg0;
        this.method_5509 = false;
        this.method_5510 = false;
        this.method_5511 = false;
        this.method_5512 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_7213 = false;
        this.field_7214 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_7215 = 0;
        this.field_7216 = 0;
        this.sunColour = 0;
        this.field_7217 = 0;
        this.field_7218 = 0;
        this.field_7219 = 0;
        this.field_7220 = 0;
        this.field_7221 = -1;
        this.hdr = false;
        this.facetMode = field_7773;
        this.blendMode = field_7777;
        this.alphaMode = field_7770;
        this.field_7222 = 255;
        this.repeatS = field_7803;
        this.repeatT = field_7803;
        this.field_7223 = false;
        this.field_7224 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_7225 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6054.call(this, arg1);
        }
    }

    // 780 obf: e.egg._bjx
    getID(): number {
        return this.materialID;
    }

    // 780 obf: e.egg.getSize
    getSize(): number {
        return this.size;
    }

    // 780 obf: e.egg._dum
    method_5486(): boolean {
        return this.method_5509;
    }

    // 780 obf: e.egg._duo
    method_5487(): boolean {
        return this.method_5510;
    }

    // 780 obf: e.egg._duq
    method_5488(): boolean {
        return this.method_5511;
    }

    // 780 obf: e.egg._dus
    method_5489(): boolean {
        return this.method_5512;
    }

    // 780 obf: e.egg._duu
    method_5490(): boolean {
        return this.isCubemap;
    }

    // 780 obf: e.egg._duw
    method_5491(): number {
        return this.field_7221;
    }

    // 780 obf: e.egg._duy
    method_5492(): number {
        return this.speedU;
    }

    // 780 obf: e.egg._duz
    method_5493(): number {
        return this.speedV;
    }

    // 780 obf: e.egg._dvb
    method_5494(): boolean {
        return this.field_7213;
    }

    // 780 obf: e.egg._dvd
    method_5495(): boolean {
        return this.field_7214;
    }

    // 780 obf: e.egg._dve
    method_5496(): boolean {
        return this.field_7223;
    }

    // 780 obf: e.egg._dvf
    method_5497(): boolean {
        return this.field_7224;
    }

    // 780 obf: e.egg._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 780 obf: e.egg._dvi
    method_5498(): number {
        return this.field_7215;
    }

    // 780 obf: e.egg._dvj
    method_5499(): number {
        return this.field_7216;
    }

    // 780 obf: e.egg._dvk
    method_5500(): number {
        return this.sunColour;
    }

    // 780 obf: e.egg._dvl
    method_5421(): number {
        return this.field_7217;
    }

    // 780 obf: e.egg._dvm
    method_5422(): number {
        return this.field_7218;
    }

    // 780 obf: e.egg._dvo
    method_5420(): number {
        return this.field_7219;
    }

    // 780 obf: e.egg._dvq
    method_5501(): number {
        return this.field_7220;
    }

    // 780 obf: e.egg._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 780 obf: e.egg._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: e.egg._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 780 obf: e.egg._dvu
    method_5502(): number {
        return this.field_7222;
    }

    // 780 obf: e.egg._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 780 obf: e.egg._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 780 obf: e.egg._dvy
    method_5503(): boolean {
        return this.isLegacyMaterial;
    }

    // 780 obf: e.egg._dwa
    method_5504(): number {
        return this.effect;
    }

    // 780 obf: e.egg._dwb
    method_5505(): number {
        return this.effectArg1;
    }

    // 780 obf: e.egg._dwc
    method_5506(): number {
        return this.effectArg2;
    }

    // 780 obf: e.egg._dwe
    method_5507(): boolean {
        return this.field_7225;
    }

    // 780 obf: e.egg._dwg
    method_5508(): number {
        return this.mipmapping;
    }

    // 780 obf: e.egg._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 780 obf: e.egg._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 780 obf: e.egg._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 780 obf: e.egg._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 780 obf: e.egg._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 780 obf: e.egg._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: e.egg.R
method_6054 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_7765) {
        this.size = 64;
    } else if (var1 === field_7766) {
        this.size = 128;
    } else if (var1 === field_7767) {
        this.size = 256;
    } else if (var1 === field_7768) {
        this.size = 512;
    } else if (var1 === field_7769) {
        this.size = 1024;
    } else {
        throw new Error('1674 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_7788) !== 0) {
        this.method_5509 = true;
    }
    if ((var2 & field_7789) !== 0) {
        this.method_5510 = true;
    }
    if ((var2 & field_7790) !== 0) {
        this.method_5511 = true;
    }
    if ((var2 & field_7791) !== 0) {
        this.method_5512 = true;
    }
    if ((var2 & field_7792) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_7213 = (var4 & field_7793) !== 0;
    this.field_7214 = (var4 & field_7794) !== 0;
    this.field_7223 = (var4 & field_7795) !== 0;
    this.field_7224 = (var4 & field_7796) !== 0;
    if ((var4 & field_7797) !== 0) {
        this.field_7215 = arg0.gFloat();
        this.field_7216 = arg0.gFloat();
    }
    if ((var4 & field_7798) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_7799) !== 0) {
        this.field_7217 = arg0.g4();
    }
    if ((var4 & field_7800) !== 0) {
        this.field_7218 = arg0.g4();
    }
    if ((var4 & field_7801) !== 0) {
        this.field_7219 = arg0.g4();
    }
    if ((var4 & field_7802) !== 0) {
        this.field_7220 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_7771) {
        this.field_7222 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_7807) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_7808) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_7225 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
