import type { Packet } from '../../bytepacking/Packet';
// 831 obf: d.egg.R
let method_6297: (this: MaterialRaw, arg0: Packet) => void;

// 831 obf: d.egg.I
const field_8173 = 0;
// 831 obf: d.egg.V
const field_8174 = 1;
// 831 obf: d.egg.Q
const field_8175 = 2;
// 831 obf: d.egg.P
const field_8176 = 3;
// 831 obf: d.egg.s
const field_8177 = 4;
// 831 obf: d.egg.i
const field_8178 = 0;
// 831 obf: d.egg.ap
const field_8179 = 1;
// 831 obf: d.egg.J
const field_8180 = 2;
// 831 obf: d.egg.t
const field_8181 = 0;
// 831 obf: d.egg.m
const field_8182 = 1;
// 831 obf: d.egg.o
const field_8183 = 2;
// 831 obf: d.egg.X
const field_8184 = 0;
// 831 obf: d.egg.G
const field_8185 = 1;
// 831 obf: d.egg.d
const field_8186 = 2;
// 831 obf: d.egg.j
const field_8187 = 3;
// 831 obf: d.egg.ah
const field_8188 = 4;
// 831 obf: d.egg.Z
const field_8189 = 5;
// 831 obf: d.egg.af
const field_8190 = 0;
// 831 obf: d.egg.b
const field_8191 = 1;
// 831 obf: d.egg.aa
const field_8192 = 2;
// 831 obf: d.egg.ad
const field_8193 = 3;
// 831 obf: d.egg.y
const field_8194 = 4;
// 831 obf: d.egg.an
const field_8195 = 5;
// 831 obf: d.egg.ac
const field_8196 = 1;
// 831 obf: d.egg.Y
const field_8197 = 2;
// 831 obf: d.egg.O
const field_8198 = 4;
// 831 obf: d.egg.q
const field_8199 = 8;
// 831 obf: d.egg.v
const field_8200 = 16;
// 831 obf: d.egg.H
const field_8201 = 1;
// 831 obf: d.egg.D
const field_8202 = 2;
// 831 obf: d.egg.ao
const field_8203 = 4;
// 831 obf: d.egg.ag
const field_8204 = 8;
// 831 obf: d.egg.z
const field_8205 = 16;
// 831 obf: d.egg.W
const field_8206 = 32;
// 831 obf: d.egg.k
const field_8207 = 64;
// 831 obf: d.egg.u
const field_8208 = 128;
// 831 obf: d.egg.L
const field_8209 = 256;
// 831 obf: d.egg.n
const field_8210 = 512;
// 831 obf: d.egg.N
const field_8211 = 0;
// 831 obf: d.egg.h
const field_8212 = 1;
// 831 obf: d.egg.F
const field_8213 = 2;
// 831 obf: d.egg.g
const field_8214 = 3;
// 831 obf: d.egg.K
const field_8215 = 1;
// 831 obf: d.egg.B
const field_8216 = 2;
// 831 obf: d.egg.T
const field_8217 = 0;
// 831 obf: d.egg.c
const field_8218 = 1;
// 831 obf: d.egg.l
const field_8219 = 2;
// 831 obf: d.egg.am
const field_8220 = 3;
// 831 obf: d.egg.ab
const field_8221 = 4;
// 831 obf: d.egg.U
const field_8222 = 5;
// 831 obf: d.egg.x
const field_8223 = 6;
// 831 obf: d.egg.ae
const field_8224 = 7;
// 831 obf: d.egg.e
const field_8225 = 8;
// 831 obf: d.egg.aj
const field_8226 = 9;
// 831 obf: d.egg.E
const field_8227 = 10;
// 831 obf: d.egg.r
const field_8228 = 11;
// 831 obf: d.egg.ak
const field_8229 = 12;
// 831 obf: d.egg.p
const field_8230 = 13;
// 831 obf: d.egg.M
const field_8231 = 14;
// 831 obf: d.egg.A
const field_8232 = 15;
// 831 obf: d.egg.S
const field_8233 = 16;
// 831 obf: d.egg.a
const field_8234 = 0;
// 831 obf: d.egg.C
const field_8235 = 1;
// 831 obf: d.egg.ai
const field_8236 = 2;
// 831 obf: d.egg
export class MaterialRaw {
    // 831 obf: d.egg._dsh
    readonly materialID: number;
    // 831 obf: d.egg._dsi
    method_5748: boolean;
    // 831 obf: d.egg._dsj
    method_5749: boolean;
    // 831 obf: d.egg._dsl
    method_5750: boolean;
    // 831 obf: d.egg._dsn
    method_5751: boolean;
    // 831 obf: d.egg._dso
    isCubemap: boolean;
    // 831 obf: d.egg.size
    size: number;
    // 831 obf: d.egg._dbh
    field_7618: boolean;
    // 831 obf: d.egg._dbi
    field_7619: boolean;
    // 831 obf: d.egg._dsv
    speedU: number;
    // 831 obf: d.egg._dsx
    speedV: number;
    // 831 obf: d.egg._dsz
    field_7620: number;
    // 831 obf: d.egg._dtb
    field_7621: number;
    // 831 obf: d.egg._dbr
    sunColour: number;
    // 831 obf: d.egg._dte
    field_7622: number;
    // 831 obf: d.egg._dtf
    field_7623: number;
    // 831 obf: d.egg._dth
    field_7624: number;
    // 831 obf: d.egg._dti
    field_7625: number;
    // 831 obf: d.egg._dtj
    private readonly field_7626: number;
    // 831 obf: d.egg._dtk
    hdr: boolean;
    // 831 obf: d.egg._dtl
    facetMode: number;
    // 831 obf: d.egg._dbz
    blendMode: number;
    // 831 obf: d.egg._cvj
    alphaMode: number;
    // 831 obf: d.egg._dcb
    field_7627: number;
    // 831 obf: d.egg._dtn
    repeatS: number;
    // 831 obf: d.egg._dtp
    repeatT: number;
    // 831 obf: d.egg._dtr
    field_7628: boolean;
    // 831 obf: d.egg._dtt
    field_7629: boolean;
    // 831 obf: d.egg._dtu
    isLegacyMaterial: boolean;
    // 831 obf: d.egg._dtv
    effect: number;
    // 831 obf: d.egg._dtx
    effectArg1: number;
    // 831 obf: d.egg._dtz
    effectArg2: number;
    // 831 obf: d.egg._dub
    field_7630: boolean;
    // 831 obf: d.egg._dud
    mipmapping: number;
    // 831 obf: d.egg._duf
    lowdetail: boolean;
    // 831 obf: d.egg._dug
    highdetail: boolean;
    // 831 obf: d.egg._duh
    legacyBrightness: number;
    // 831 obf: d.egg._dui
    legacyWhiteness: number;
    // 831 obf: d.egg._duk
    combineMode: number;
    // 831 obf: d.egg._internal_dul
    colour$0: number;

    // 831 obf: d.egg.<init>
    constructor(arg0: number, arg1: Packet);
    // 831 obf: d.egg.<init>
    constructor(arg0: number, arg1?: Packet) {
        if (arg1 === undefined) {
            throw new Error('1673 ');
        }
        this.materialID = arg0;
        this.method_5748 = false;
        this.method_5749 = false;
        this.method_5750 = false;
        this.method_5751 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_7618 = false;
        this.field_7619 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_7620 = 0;
        this.field_7621 = 0;
        this.sunColour = 0;
        this.field_7622 = 0;
        this.field_7623 = 0;
        this.field_7624 = 0;
        this.field_7625 = 0;
        this.field_7626 = -1;
        this.hdr = false;
        this.facetMode = field_8181;
        this.blendMode = field_8185;
        this.alphaMode = field_8178;
        this.field_7627 = 255;
        this.repeatS = field_8211;
        this.repeatT = field_8211;
        this.field_7628 = false;
        this.field_7629 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_7630 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6297.call(this, arg1);
        }
    }

    // 831 obf: d.egg._bjx
    getID(): number {
        return this.materialID;
    }

    // 831 obf: d.egg.getSize
    getSize(): number {
        return this.size;
    }

    // 831 obf: d.egg._dum
    method_5725(): boolean {
        return this.method_5748;
    }

    // 831 obf: d.egg._duo
    method_5726(): boolean {
        return this.method_5749;
    }

    // 831 obf: d.egg._duq
    method_5727(): boolean {
        return this.method_5750;
    }

    // 831 obf: d.egg._dus
    method_5728(): boolean {
        return this.method_5751;
    }

    // 831 obf: d.egg._duu
    method_5729(): boolean {
        return this.isCubemap;
    }

    // 831 obf: d.egg._duw
    method_5730(): number {
        return this.field_7626;
    }

    // 831 obf: d.egg._duy
    method_5731(): number {
        return this.speedU;
    }

    // 831 obf: d.egg._duz
    method_5732(): number {
        return this.speedV;
    }

    // 831 obf: d.egg._dvb
    method_5733(): boolean {
        return this.field_7618;
    }

    // 831 obf: d.egg._dvd
    method_5734(): boolean {
        return this.field_7619;
    }

    // 831 obf: d.egg._dve
    method_5735(): boolean {
        return this.field_7628;
    }

    // 831 obf: d.egg._dvf
    method_5736(): boolean {
        return this.field_7629;
    }

    // 831 obf: d.egg._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 831 obf: d.egg._dvi
    method_5737(): number {
        return this.field_7620;
    }

    // 831 obf: d.egg._dvj
    method_5738(): number {
        return this.field_7621;
    }

    // 831 obf: d.egg._dvk
    method_5739(): number {
        return this.sunColour;
    }

    // 831 obf: d.egg._dvl
    method_5662(): number {
        return this.field_7622;
    }

    // 831 obf: d.egg._dvm
    method_5663(): number {
        return this.field_7623;
    }

    // 831 obf: d.egg._dvo
    method_5661(): number {
        return this.field_7624;
    }

    // 831 obf: d.egg._dvq
    method_5740(): number {
        return this.field_7625;
    }

    // 831 obf: d.egg._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 831 obf: d.egg._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: d.egg._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 831 obf: d.egg._dvu
    method_5741(): number {
        return this.field_7627;
    }

    // 831 obf: d.egg._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 831 obf: d.egg._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 831 obf: d.egg._dvy
    method_5742(): boolean {
        return this.isLegacyMaterial;
    }

    // 831 obf: d.egg._dwa
    method_5743(): number {
        return this.effect;
    }

    // 831 obf: d.egg._dwb
    method_5744(): number {
        return this.effectArg1;
    }

    // 831 obf: d.egg._dwc
    method_5745(): number {
        return this.effectArg2;
    }

    // 831 obf: d.egg._dwe
    method_5746(): boolean {
        return this.field_7630;
    }

    // 831 obf: d.egg._dwg
    method_5747(): number {
        return this.mipmapping;
    }

    // 831 obf: d.egg._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 831 obf: d.egg._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 831 obf: d.egg._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 831 obf: d.egg._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 831 obf: d.egg._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 831 obf: d.egg._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: d.egg.R
method_6297 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_8173) {
        this.size = 64;
    } else if (var1 === field_8174) {
        this.size = 128;
    } else if (var1 === field_8175) {
        this.size = 256;
    } else if (var1 === field_8176) {
        this.size = 512;
    } else if (var1 === field_8177) {
        this.size = 1024;
    } else {
        throw new Error('1674 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_8196) !== 0) {
        this.method_5748 = true;
    }
    if ((var2 & field_8197) !== 0) {
        this.method_5749 = true;
    }
    if ((var2 & field_8198) !== 0) {
        this.method_5750 = true;
    }
    if ((var2 & field_8199) !== 0) {
        this.method_5751 = true;
    }
    if ((var2 & field_8200) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_7618 = (var4 & field_8201) !== 0;
    this.field_7619 = (var4 & field_8202) !== 0;
    this.field_7628 = (var4 & field_8203) !== 0;
    this.field_7629 = (var4 & field_8204) !== 0;
    if ((var4 & field_8205) !== 0) {
        this.field_7620 = arg0.gFloat();
        this.field_7621 = arg0.gFloat();
    }
    if ((var4 & field_8206) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var4 & field_8207) !== 0) {
        this.field_7622 = arg0.g4();
    }
    if ((var4 & field_8208) !== 0) {
        this.field_7623 = arg0.g4();
    }
    if ((var4 & field_8209) !== 0) {
        this.field_7624 = arg0.g4();
    }
    if ((var4 & field_8210) !== 0) {
        this.field_7625 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_8179) {
        this.field_7627 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_8215) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_8216) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_7630 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
