import type { Packet } from '../../bytepacking/Packet';
// 858 obf: bootstrap.byc.T
let method_2912: (this: MaterialRaw, arg0: Packet) => void;

// 858 obf: bootstrap.byc.K
const field_2642 = 0;
// 858 obf: bootstrap.byc.X
const field_2643 = 1;
// 858 obf: bootstrap.byc.S
const field_2644 = 2;
// 858 obf: bootstrap.byc.R
const field_2645 = 3;
// 858 obf: bootstrap.byc.u
const field_2646 = 4;
// 858 obf: bootstrap.byc.i
const field_2647 = 0;
// 858 obf: bootstrap.byc.ar
const field_2648 = 1;
// 858 obf: bootstrap.byc.L
const field_2649 = 2;
// 858 obf: bootstrap.byc.v
const field_2650 = 0;
// 858 obf: bootstrap.byc.n
const field_2651 = 1;
// 858 obf: bootstrap.byc.q
const field_2652 = 2;
// 858 obf: bootstrap.byc.Z
const field_2653 = 0;
// 858 obf: bootstrap.byc.I
const field_2654 = 1;
// 858 obf: bootstrap.byc.d
const field_2655 = 2;
// 858 obf: bootstrap.byc.j
const field_2656 = 3;
// 858 obf: bootstrap.byc.aj
const field_2657 = 4;
// 858 obf: bootstrap.byc.ab
const field_2658 = 5;
// 858 obf: bootstrap.byc.ah
const field_2659 = 0;
// 858 obf: bootstrap.byc.b
const field_2660 = 1;
// 858 obf: bootstrap.byc.ac
const field_2661 = 2;
// 858 obf: bootstrap.byc.af
const field_2662 = 3;
// 858 obf: bootstrap.byc.A
const field_2663 = 4;
// 858 obf: bootstrap.byc.ap
const field_2664 = 5;
// 858 obf: bootstrap.byc.ae
const field_2665 = 1;
// 858 obf: bootstrap.byc.aa
const field_2666 = 2;
// 858 obf: bootstrap.byc.Q
const field_2667 = 4;
// 858 obf: bootstrap.byc.s
const field_2668 = 8;
// 858 obf: bootstrap.byc.y
const field_2669 = 16;
// 858 obf: bootstrap.byc.J
const field_2670 = 1;
// 858 obf: bootstrap.byc.F
const field_2671 = 2;
// 858 obf: bootstrap.byc.aq
const field_2672 = 4;
// 858 obf: bootstrap.byc.ai
const field_2673 = 8;
// 858 obf: bootstrap.byc.B
const field_2674 = 16;
// 858 obf: bootstrap.byc.Y
const field_2675 = 32;
// 858 obf: bootstrap.byc.k
const field_2676 = 64;
// 858 obf: bootstrap.byc.x
const field_2677 = 128;
// 858 obf: bootstrap.byc.N
const field_2678 = 256;
// 858 obf: bootstrap.byc.o
const field_2679 = 512;
// 858 obf: bootstrap.byc.P
const field_2680 = 0;
// 858 obf: bootstrap.byc.h
const field_2681 = 1;
// 858 obf: bootstrap.byc.H
const field_2682 = 2;
// 858 obf: bootstrap.byc.g
const field_2683 = 3;
// 858 obf: bootstrap.byc.M
const field_2684 = 1;
// 858 obf: bootstrap.byc.D
const field_2685 = 2;
// 858 obf: bootstrap.byc.V
const field_2686 = 0;
// 858 obf: bootstrap.byc.c
const field_2687 = 1;
// 858 obf: bootstrap.byc.m
const field_2688 = 2;
// 858 obf: bootstrap.byc.ao
const field_2689 = 3;
// 858 obf: bootstrap.byc.ad
const field_2690 = 4;
// 858 obf: bootstrap.byc.W
const field_2691 = 5;
// 858 obf: bootstrap.byc.z
const field_2692 = 6;
// 858 obf: bootstrap.byc.ag
const field_2693 = 7;
// 858 obf: bootstrap.byc.e
const field_2694 = 8;
// 858 obf: bootstrap.byc.al
const field_2695 = 9;
// 858 obf: bootstrap.byc.G
const field_2696 = 10;
// 858 obf: bootstrap.byc.t
const field_2697 = 11;
// 858 obf: bootstrap.byc.am
const field_2698 = 12;
// 858 obf: bootstrap.byc.r
const field_2699 = 13;
// 858 obf: bootstrap.byc.O
const field_2700 = 14;
// 858 obf: bootstrap.byc.C
const field_2701 = 15;
// 858 obf: bootstrap.byc.U
const field_2702 = 16;
// 858 obf: bootstrap.byc.a
const field_2703 = 0;
// 858 obf: bootstrap.byc.E
const field_2704 = 1;
// 858 obf: bootstrap.byc.ak
const field_2705 = 2;
// 858 obf: bootstrap.byc
export class MaterialRaw {
    // 858 obf: bootstrap.byc._dak
    readonly materialID: number;
    // 858 obf: bootstrap.byc._dal
    method_125: boolean;
    // 858 obf: bootstrap.byc._dam
    method_126: boolean;
    // 858 obf: bootstrap.byc._dao
    method_127: boolean;
    // 858 obf: bootstrap.byc._daq
    method_128: boolean;
    // 858 obf: bootstrap.byc._das
    isCubemap: boolean;
    // 858 obf: bootstrap.byc.size
    size: number;
    // 858 obf: bootstrap.byc._dat
    field_234: boolean;
    // 858 obf: bootstrap.byc._dav
    field_235: boolean;
    // 858 obf: bootstrap.byc._dax
    speedU: number;
    // 858 obf: bootstrap.byc._daz
    speedV: number;
    // 858 obf: bootstrap.byc._dbb
    field_236: number;
    // 858 obf: bootstrap.byc._dbd
    field_237: number;
    // 858 obf: bootstrap.byc._dbf
    sunColour: number;
    // 858 obf: bootstrap.byc._dbg
    field_238: number;
    // 858 obf: bootstrap.byc._dbi
    field_239: number;
    // 858 obf: bootstrap.byc._dbj
    field_240: number;
    // 858 obf: bootstrap.byc._dbl
    field_241: number;
    // 858 obf: bootstrap.byc._dbn
    private readonly field_242: number;
    // 858 obf: bootstrap.byc._dbo
    hdr: boolean;
    // 858 obf: bootstrap.byc._dbq
    facetMode: number;
    // 858 obf: bootstrap.byc._dbs
    blendMode: number;
    // 858 obf: bootstrap.byc._cvo
    alphaMode: number;
    // 858 obf: bootstrap.byc._dbu
    field_243: number;
    // 858 obf: bootstrap.byc._dbv
    repeatS: number;
    // 858 obf: bootstrap.byc._dbw
    repeatT: number;
    // 858 obf: bootstrap.byc._dbx
    field_244: boolean;
    // 858 obf: bootstrap.byc._dbz
    field_245: boolean;
    // 858 obf: bootstrap.byc._dcb
    isLegacyMaterial: boolean;
    // 858 obf: bootstrap.byc._dcc
    effect: number;
    // 858 obf: bootstrap.byc._dcd
    effectArg1: number;
    // 858 obf: bootstrap.byc._dce
    effectArg2: number;
    // 858 obf: bootstrap.byc._dcf
    field_246: boolean;
    // 858 obf: bootstrap.byc._dcg
    mipmapping: number;
    // 858 obf: bootstrap.byc._dch
    lowdetail: boolean;
    // 858 obf: bootstrap.byc._dcj
    highdetail: boolean;
    // 858 obf: bootstrap.byc._dcl
    legacyBrightness: number;
    // 858 obf: bootstrap.byc._dcn
    legacyWhiteness: number;
    // 858 obf: bootstrap.byc._dco
    combineMode: number;
    // 858 obf: bootstrap.byc._dcp
    colour$0: number;

    // 858 obf: bootstrap.byc.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 858 obf: bootstrap.byc.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('933 ');
        }
        this.materialID = arg0;
        this.method_125 = false;
        this.method_126 = false;
        this.method_127 = false;
        this.method_128 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_234 = false;
        this.field_235 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_236 = 0;
        this.field_237 = 0;
        this.sunColour = 0;
        this.field_238 = 0;
        this.field_239 = 0;
        this.field_240 = 0;
        this.field_241 = 0;
        this.field_242 = -1;
        this.hdr = false;
        this.facetMode = field_2650;
        this.blendMode = field_2654;
        this.alphaMode = field_2647;
        this.field_243 = 255;
        this.repeatS = field_2680;
        this.repeatT = field_2680;
        this.field_244 = false;
        this.field_245 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_246 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_2912.call(this, arg1);
        }
    }

    // 858 obf: bootstrap.byc._bfv
    getID(): number {
        return this.materialID;
    }

    // 858 obf: bootstrap.byc.getSize
    getSize(): number {
        return this.size;
    }

    // 858 obf: bootstrap.byc._dcr
    method_99(): boolean {
        return this.method_125;
    }

    // 858 obf: bootstrap.byc._dct
    method_100(): boolean {
        return this.method_126;
    }

    // 858 obf: bootstrap.byc._dcv
    method_101(): boolean {
        return this.method_127;
    }

    // 858 obf: bootstrap.byc._dcw
    method_102(): boolean {
        return this.method_128;
    }

    // 858 obf: bootstrap.byc._dcx
    method_103(): boolean {
        return this.isCubemap;
    }

    // 858 obf: bootstrap.byc._dcy
    method_104(): number {
        return this.field_242;
    }

    // 858 obf: bootstrap.byc._dda
    method_105(): number {
        return this.speedU;
    }

    // 858 obf: bootstrap.byc._ddb
    method_106(): number {
        return this.speedV;
    }

    // 858 obf: bootstrap.byc._ddc
    method_107(): boolean {
        return this.field_234;
    }

    // 858 obf: bootstrap.byc._ddd
    method_108(): boolean {
        return this.field_235;
    }

    // 858 obf: bootstrap.byc._ddf
    method_109(): boolean {
        return this.field_244;
    }

    // 858 obf: bootstrap.byc._ddg
    method_110(): boolean {
        return this.field_245;
    }

    // 858 obf: bootstrap.byc._ddh
    isHDR(): boolean {
        return this.hdr;
    }

    // 858 obf: bootstrap.byc._ddi
    method_111(): number {
        return this.field_236;
    }

    // 858 obf: bootstrap.byc._ddj
    method_112(): number {
        return this.field_237;
    }

    // 858 obf: bootstrap.byc._ddk
    method_113(): number {
        return this.sunColour;
    }

    // 858 obf: bootstrap.byc._ddm
    method_114(): number {
        return this.field_238;
    }

    // 858 obf: bootstrap.byc._ddn
    method_115(): number {
        return this.field_239;
    }

    // 858 obf: bootstrap.byc._ddo
    method_116(): number {
        return this.field_240;
    }

    // 858 obf: bootstrap.byc._ddq
    method_117(): number {
        return this.field_241;
    }

    // 858 obf: bootstrap.byc._ddr
    getFacetMode(): number {
        return this.facetMode;
    }

    // 858 obf: bootstrap.byc._ddt
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: bootstrap.byc._ddu
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: bootstrap.byc._ddv
    method_118(): number {
        return this.field_243;
    }

    // 858 obf: bootstrap.byc._ddw
    getRepeatS(): number {
        return this.repeatS;
    }

    // 858 obf: bootstrap.byc._ddx
    getRepeatT(): number {
        return this.repeatT;
    }

    // 858 obf: bootstrap.byc._ddz
    method_119(): boolean {
        return this.isLegacyMaterial;
    }

    // 858 obf: bootstrap.byc._dea
    method_120(): number {
        return this.effect;
    }

    // 858 obf: bootstrap.byc._dec
    method_121(): number {
        return this.effectArg1;
    }

    // 858 obf: bootstrap.byc._dee
    method_122(): number {
        return this.effectArg2;
    }

    // 858 obf: bootstrap.byc._deh
    method_123(): boolean {
        return this.field_246;
    }

    // 858 obf: bootstrap.byc._dej
    method_124(): number {
        return this.mipmapping;
    }

    // 858 obf: bootstrap.byc._dek
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 858 obf: bootstrap.byc._del
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 858 obf: bootstrap.byc._dem
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 858 obf: bootstrap.byc._deo
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 858 obf: bootstrap.byc._deq
    getCombineMode(): number {
        return this.combineMode;
    }

    // 858 obf: bootstrap.byc._des
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.byc.T
method_2912 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_2642) {
        this.size = 64;
    } else if (var1 === field_2643) {
        this.size = 128;
    } else if (var1 === field_2644) {
        this.size = 256;
    } else if (var1 === field_2645) {
        this.size = 512;
    } else if (var1 === field_2646) {
        this.size = 1024;
    } else {
        throw new Error('934 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_2665) !== 0) {
        this.method_125 = true;
    }
    if ((var2 & field_2666) !== 0) {
        this.method_126 = true;
    }
    if ((var2 & field_2667) !== 0) {
        this.method_127 = true;
    }
    if ((var2 & field_2668) !== 0) {
        this.method_128 = true;
    }
    if ((var2 & field_2669) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_234 = (var4 & field_2670) !== 0;
    this.field_235 = (var4 & field_2671) !== 0;
    this.field_244 = (var4 & field_2672) !== 0;
    this.field_245 = (var4 & field_2673) !== 0;
    if ((var4 & field_2674) !== 0) {
        this.field_236 = arg0.gFloat();
        this.field_237 = arg0.gFloat();
    }
    if ((var4 & field_2675) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_2676) !== 0) {
        this.field_238 = arg0.g4();
    }
    if ((var4 & field_2677) !== 0) {
        this.field_239 = arg0.g4();
    }
    if ((var4 & field_2678) !== 0) {
        this.field_240 = arg0.g4();
    }
    if ((var4 & field_2679) !== 0) {
        this.field_241 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_2648) {
        this.field_243 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_2684) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_2685) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_246 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
