import type { Packet } from '../../bytepacking/Packet';
// 822 obf: e.egg.R
let method_6320: (this: MaterialRaw, arg0: Packet) => void;

// 822 obf: e.egg.I
const field_8129 = 0;
// 822 obf: e.egg.V
const field_8130 = 1;
// 822 obf: e.egg.Q
const field_8131 = 2;
// 822 obf: e.egg.P
const field_8132 = 3;
// 822 obf: e.egg.s
const field_8133 = 4;
// 822 obf: e.egg.i
const field_8134 = 0;
// 822 obf: e.egg.ap
const field_8135 = 1;
// 822 obf: e.egg.J
const field_8136 = 2;
// 822 obf: e.egg.t
const field_8137 = 0;
// 822 obf: e.egg.m
const field_8138 = 1;
// 822 obf: e.egg.o
const field_8139 = 2;
// 822 obf: e.egg.X
const field_8140 = 0;
// 822 obf: e.egg.G
const field_8141 = 1;
// 822 obf: e.egg.d
const field_8142 = 2;
// 822 obf: e.egg.j
const field_8143 = 3;
// 822 obf: e.egg.ah
const field_8144 = 4;
// 822 obf: e.egg.Z
const field_8145 = 5;
// 822 obf: e.egg.af
const field_8146 = 0;
// 822 obf: e.egg.b
const field_8147 = 1;
// 822 obf: e.egg.aa
const field_8148 = 2;
// 822 obf: e.egg.ad
const field_8149 = 3;
// 822 obf: e.egg.y
const field_8150 = 4;
// 822 obf: e.egg.an
const field_8151 = 5;
// 822 obf: e.egg.ac
const field_8152 = 1;
// 822 obf: e.egg.Y
const field_8153 = 2;
// 822 obf: e.egg.O
const field_8154 = 4;
// 822 obf: e.egg.q
const field_8155 = 8;
// 822 obf: e.egg.v
const field_8156 = 16;
// 822 obf: e.egg.H
const field_8157 = 1;
// 822 obf: e.egg.D
const field_8158 = 2;
// 822 obf: e.egg.ao
const field_8159 = 4;
// 822 obf: e.egg.ag
const field_8160 = 8;
// 822 obf: e.egg.z
const field_8161 = 16;
// 822 obf: e.egg.W
const field_8162 = 32;
// 822 obf: e.egg.k
const field_8163 = 64;
// 822 obf: e.egg.u
const field_8164 = 128;
// 822 obf: e.egg.L
const field_8165 = 256;
// 822 obf: e.egg.n
const field_8166 = 512;
// 822 obf: e.egg.N
const field_8167 = 0;
// 822 obf: e.egg.h
const field_8168 = 1;
// 822 obf: e.egg.F
const field_8169 = 2;
// 822 obf: e.egg.g
const field_8170 = 3;
// 822 obf: e.egg.K
const field_8171 = 1;
// 822 obf: e.egg.B
const field_8172 = 2;
// 822 obf: e.egg.T
const field_8173 = 0;
// 822 obf: e.egg.c
const field_8174 = 1;
// 822 obf: e.egg.l
const field_8175 = 2;
// 822 obf: e.egg.am
const field_8176 = 3;
// 822 obf: e.egg.ab
const field_8177 = 4;
// 822 obf: e.egg.U
const field_8178 = 5;
// 822 obf: e.egg.x
const field_8179 = 6;
// 822 obf: e.egg.ae
const field_8180 = 7;
// 822 obf: e.egg.e
const field_8181 = 8;
// 822 obf: e.egg.aj
const field_8182 = 9;
// 822 obf: e.egg.E
const field_8183 = 10;
// 822 obf: e.egg.r
const field_8184 = 11;
// 822 obf: e.egg.ak
const field_8185 = 12;
// 822 obf: e.egg.p
const field_8186 = 13;
// 822 obf: e.egg.M
const field_8187 = 14;
// 822 obf: e.egg.A
const field_8188 = 15;
// 822 obf: e.egg.S
const field_8189 = 16;
// 822 obf: e.egg.a
const field_8190 = 0;
// 822 obf: e.egg.C
const field_8191 = 1;
// 822 obf: e.egg.ai
const field_8192 = 2;
// 822 obf: e.egg
export class MaterialRaw {
    // 822 obf: e.egg._dsh
    readonly materialID: number;
    // 822 obf: e.egg._dsi
    method_5772: boolean;
    // 822 obf: e.egg._dsj
    method_5773: boolean;
    // 822 obf: e.egg._dsl
    method_5774: boolean;
    // 822 obf: e.egg._dsn
    method_5775: boolean;
    // 822 obf: e.egg._dso
    isCubemap: boolean;
    // 822 obf: e.egg.size
    size: number;
    // 822 obf: e.egg._dbb
    field_7574: boolean;
    // 822 obf: e.egg._dbd
    field_7575: boolean;
    // 822 obf: e.egg._dsv
    speedU: number;
    // 822 obf: e.egg._dsx
    speedV: number;
    // 822 obf: e.egg._dsz
    field_7576: number;
    // 822 obf: e.egg._dtb
    field_7577: number;
    // 822 obf: e.egg._dbm
    sunColour: number;
    // 822 obf: e.egg._dte
    field_7578: number;
    // 822 obf: e.egg._dtf
    field_7579: number;
    // 822 obf: e.egg._dth
    field_7580: number;
    // 822 obf: e.egg._dti
    field_7581: number;
    // 822 obf: e.egg._dtj
    private readonly field_7582: number;
    // 822 obf: e.egg._dtk
    hdr: boolean;
    // 822 obf: e.egg._dtl
    facetMode: number;
    // 822 obf: e.egg._dbx
    blendMode: number;
    // 822 obf: e.egg._cuw
    alphaMode: number;
    // 822 obf: e.egg._dbz
    field_7583: number;
    // 822 obf: e.egg._dtn
    repeatS: number;
    // 822 obf: e.egg._dtp
    repeatT: number;
    // 822 obf: e.egg._dtr
    field_7584: boolean;
    // 822 obf: e.egg._dtt
    field_7585: boolean;
    // 822 obf: e.egg._dtu
    isLegacyMaterial: boolean;
    // 822 obf: e.egg._dtv
    effect: number;
    // 822 obf: e.egg._dtx
    effectArg1: number;
    // 822 obf: e.egg._dtz
    effectArg2: number;
    // 822 obf: e.egg._dub
    field_7586: boolean;
    // 822 obf: e.egg._dud
    mipmapping: number;
    // 822 obf: e.egg._duf
    lowdetail: boolean;
    // 822 obf: e.egg._dug
    highdetail: boolean;
    // 822 obf: e.egg._duh
    legacyBrightness: number;
    // 822 obf: e.egg._dui
    legacyWhiteness: number;
    // 822 obf: e.egg._duk
    combineMode: number;
    // 822 obf: e.egg._dul
    colour$0: number;

    // 822 obf: e.egg.<init>
    constructor(arg0: number, arg1: Packet);
    // 822 obf: e.egg.<init>
    constructor(arg0: number, arg1?: Packet) {
        if (arg1 === undefined) {
            throw new Error('1673 ');
        }
        this.materialID = arg0;
        this.method_5772 = false;
        this.method_5773 = false;
        this.method_5774 = false;
        this.method_5775 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_7574 = false;
        this.field_7575 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_7576 = 0;
        this.field_7577 = 0;
        this.sunColour = 0;
        this.field_7578 = 0;
        this.field_7579 = 0;
        this.field_7580 = 0;
        this.field_7581 = 0;
        this.field_7582 = -1;
        this.hdr = false;
        this.facetMode = field_8137;
        this.blendMode = field_8141;
        this.alphaMode = field_8134;
        this.field_7583 = 255;
        this.repeatS = field_8167;
        this.repeatT = field_8167;
        this.field_7584 = false;
        this.field_7585 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_7586 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6320.call(this, arg1);
        }
    }

    // 822 obf: e.egg._bjx
    getID(): number {
        return this.materialID;
    }

    // 822 obf: e.egg.getSize
    getSize(): number {
        return this.size;
    }

    // 822 obf: e.egg._dum
    method_5749(): boolean {
        return this.method_5772;
    }

    // 822 obf: e.egg._duo
    method_5750(): boolean {
        return this.method_5773;
    }

    // 822 obf: e.egg._duq
    method_5751(): boolean {
        return this.method_5774;
    }

    // 822 obf: e.egg._dus
    method_5752(): boolean {
        return this.method_5775;
    }

    // 822 obf: e.egg._duu
    method_5753(): boolean {
        return this.isCubemap;
    }

    // 822 obf: e.egg._duw
    method_5754(): number {
        return this.field_7582;
    }

    // 822 obf: e.egg._duy
    method_5755(): number {
        return this.speedU;
    }

    // 822 obf: e.egg._duz
    method_5756(): number {
        return this.speedV;
    }

    // 822 obf: e.egg._dvb
    method_5757(): boolean {
        return this.field_7574;
    }

    // 822 obf: e.egg._dvd
    method_5758(): boolean {
        return this.field_7575;
    }

    // 822 obf: e.egg._dve
    method_5759(): boolean {
        return this.field_7584;
    }

    // 822 obf: e.egg._dvf
    method_5760(): boolean {
        return this.field_7585;
    }

    // 822 obf: e.egg._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 822 obf: e.egg._dvi
    method_5761(): number {
        return this.field_7576;
    }

    // 822 obf: e.egg._dvj
    method_5762(): number {
        return this.field_7577;
    }

    // 822 obf: e.egg._dvk
    method_5763(): number {
        return this.sunColour;
    }

    // 822 obf: e.egg._dvl
    method_5685(): number {
        return this.field_7578;
    }

    // 822 obf: e.egg._dvm
    method_5686(): number {
        return this.field_7579;
    }

    // 822 obf: e.egg._dvo
    method_5684(): number {
        return this.field_7580;
    }

    // 822 obf: e.egg._dvq
    method_5764(): number {
        return this.field_7581;
    }

    // 822 obf: e.egg._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 822 obf: e.egg._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: e.egg._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 822 obf: e.egg._dvu
    method_5765(): number {
        return this.field_7583;
    }

    // 822 obf: e.egg._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 822 obf: e.egg._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 822 obf: e.egg._dvy
    method_5766(): boolean {
        return this.isLegacyMaterial;
    }

    // 822 obf: e.egg._dwa
    method_5767(): number {
        return this.effect;
    }

    // 822 obf: e.egg._dwb
    method_5768(): number {
        return this.effectArg1;
    }

    // 822 obf: e.egg._dwc
    method_5769(): number {
        return this.effectArg2;
    }

    // 822 obf: e.egg._dwe
    method_5770(): boolean {
        return this.field_7586;
    }

    // 822 obf: e.egg._dwg
    method_5771(): number {
        return this.mipmapping;
    }

    // 822 obf: e.egg._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 822 obf: e.egg._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 822 obf: e.egg._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 822 obf: e.egg._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 822 obf: e.egg._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 822 obf: e.egg._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: e.egg.R
method_6320 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_8129) {
        this.size = 64;
    } else if (var1 === field_8130) {
        this.size = 128;
    } else if (var1 === field_8131) {
        this.size = 256;
    } else if (var1 === field_8132) {
        this.size = 512;
    } else if (var1 === field_8133) {
        this.size = 1024;
    } else {
        throw new Error('1674 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_8152) !== 0) {
        this.method_5772 = true;
    }
    if ((var2 & field_8153) !== 0) {
        this.method_5773 = true;
    }
    if ((var2 & field_8154) !== 0) {
        this.method_5774 = true;
    }
    if ((var2 & field_8155) !== 0) {
        this.method_5775 = true;
    }
    if ((var2 & field_8156) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_7574 = (var4 & field_8157) !== 0;
    this.field_7575 = (var4 & field_8158) !== 0;
    this.field_7584 = (var4 & field_8159) !== 0;
    this.field_7585 = (var4 & field_8160) !== 0;
    if ((var4 & field_8161) !== 0) {
        this.field_7576 = arg0.gFloat();
        this.field_7577 = arg0.gFloat();
    }
    if ((var4 & field_8162) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_8163) !== 0) {
        this.field_7578 = arg0.g4();
    }
    if ((var4 & field_8164) !== 0) {
        this.field_7579 = arg0.g4();
    }
    if ((var4 & field_8165) !== 0) {
        this.field_7580 = arg0.g4();
    }
    if ((var4 & field_8166) !== 0) {
        this.field_7581 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_8135) {
        this.field_7583 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_8171) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_8172) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_7586 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
