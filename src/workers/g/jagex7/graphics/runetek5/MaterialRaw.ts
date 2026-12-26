import type { Packet } from '../../bytepacking/Packet';
// 780 obf: g.fnl.R
let method_6825: (this: MaterialRaw, arg0: Packet) => void;

// 780 obf: g.fnl.I
const field_8912 = 0;
// 780 obf: g.fnl.V
const field_8913 = 1;
// 780 obf: g.fnl.Q
const field_8914 = 2;
// 780 obf: g.fnl.P
const field_8915 = 3;
// 780 obf: g.fnl.s
const field_8916 = 4;
// 780 obf: g.fnl.i
const field_8917 = 0;
// 780 obf: g.fnl.ap
const field_8918 = 1;
// 780 obf: g.fnl.J
const field_8919 = 2;
// 780 obf: g.fnl.t
const field_8920 = 0;
// 780 obf: g.fnl.m
const field_8921 = 1;
// 780 obf: g.fnl.o
const field_8922 = 2;
// 780 obf: g.fnl.X
const field_8923 = 0;
// 780 obf: g.fnl.G
const field_8924 = 1;
// 780 obf: g.fnl.d
const field_8925 = 2;
// 780 obf: g.fnl.j
const field_8926 = 3;
// 780 obf: g.fnl.ah
const field_8927 = 4;
// 780 obf: g.fnl.Z
const field_8928 = 5;
// 780 obf: g.fnl.af
const field_8929 = 0;
// 780 obf: g.fnl.b
const field_8930 = 1;
// 780 obf: g.fnl.aa
const field_8931 = 2;
// 780 obf: g.fnl.ad
const field_8932 = 3;
// 780 obf: g.fnl.y
const field_8933 = 4;
// 780 obf: g.fnl.an
const field_8934 = 5;
// 780 obf: g.fnl.ac
const field_8935 = 1;
// 780 obf: g.fnl.Y
const field_8936 = 2;
// 780 obf: g.fnl.O
const field_8937 = 4;
// 780 obf: g.fnl.q
const field_8938 = 8;
// 780 obf: g.fnl.v
const field_8939 = 16;
// 780 obf: g.fnl.H
const field_8940 = 1;
// 780 obf: g.fnl.D
const field_8941 = 2;
// 780 obf: g.fnl.ao
const field_8942 = 4;
// 780 obf: g.fnl.ag
const field_8943 = 8;
// 780 obf: g.fnl.z
const field_8944 = 16;
// 780 obf: g.fnl.W
const field_8945 = 32;
// 780 obf: g.fnl.k
const field_8946 = 64;
// 780 obf: g.fnl.u
const field_8947 = 128;
// 780 obf: g.fnl.L
const field_8948 = 256;
// 780 obf: g.fnl.n
const field_8949 = 512;
// 780 obf: g.fnl.N
const field_8950 = 0;
// 780 obf: g.fnl.h
const field_8951 = 1;
// 780 obf: g.fnl.F
const field_8952 = 2;
// 780 obf: g.fnl.g
const field_8953 = 3;
// 780 obf: g.fnl.K
const field_8954 = 1;
// 780 obf: g.fnl.B
const field_8955 = 2;
// 780 obf: g.fnl.T
const field_8956 = 0;
// 780 obf: g.fnl.c
const field_8957 = 1;
// 780 obf: g.fnl.l
const field_8958 = 2;
// 780 obf: g.fnl.am
const field_8959 = 3;
// 780 obf: g.fnl.ab
const field_8960 = 4;
// 780 obf: g.fnl.U
const field_8961 = 5;
// 780 obf: g.fnl.x
const field_8962 = 6;
// 780 obf: g.fnl.ae
const field_8963 = 7;
// 780 obf: g.fnl.e
const field_8964 = 8;
// 780 obf: g.fnl.aj
const field_8965 = 9;
// 780 obf: g.fnl.E
const field_8966 = 10;
// 780 obf: g.fnl.r
const field_8967 = 11;
// 780 obf: g.fnl.ak
const field_8968 = 12;
// 780 obf: g.fnl.p
const field_8969 = 13;
// 780 obf: g.fnl.M
const field_8970 = 14;
// 780 obf: g.fnl.A
const field_8971 = 15;
// 780 obf: g.fnl.S
const field_8972 = 16;
// 780 obf: g.fnl.a
const field_8973 = 0;
// 780 obf: g.fnl.C
const field_8974 = 1;
// 780 obf: g.fnl.ai
const field_8975 = 2;
// 780 obf: g.fnl
export class MaterialRaw {
    // 780 obf: g.fnl._dsh
    readonly materialID: number;
    // 780 obf: g.fnl._dsi
    method_6191: boolean;
    // 780 obf: g.fnl._dsj
    method_6192: boolean;
    // 780 obf: g.fnl._dsl
    method_6193: boolean;
    // 780 obf: g.fnl._dsn
    method_6194: boolean;
    // 780 obf: g.fnl._dso
    isCubemap: boolean;
    // 780 obf: g.fnl.size
    size: number;
    // 780 obf: g.fnl._dsp
    field_8182: boolean;
    // 780 obf: g.fnl._dsr
    field_8183: boolean;
    // 780 obf: g.fnl._dsv
    speedU: number;
    // 780 obf: g.fnl._dsx
    speedV: number;
    // 780 obf: g.fnl._dsz
    field_8184: number;
    // 780 obf: g.fnl._dtb
    field_8185: number;
    // 780 obf: g.fnl._dtc
    field_8186: number;
    // 780 obf: g.fnl._dte
    field_8187: number;
    // 780 obf: g.fnl._dtf
    field_8188: number;
    // 780 obf: g.fnl._dth
    field_8189: number;
    // 780 obf: g.fnl._dti
    field_8190: number;
    // 780 obf: g.fnl._dtj
    private readonly field_8191: number;
    // 780 obf: g.fnl._dtk
    hdr: boolean;
    // 780 obf: g.fnl._dtl
    facetMode: number;
    // 780 obf: g.fnl._czy
    blendMode: number;
    // 780 obf: g.fnl._dcd
    alphaMode: number;
    // 780 obf: g.fnl._dtm
    field_8192: number;
    // 780 obf: g.fnl._dtn
    repeatS: number;
    // 780 obf: g.fnl._dtp
    repeatT: number;
    // 780 obf: g.fnl._dtr
    field_8193: boolean;
    // 780 obf: g.fnl._dtt
    field_8194: boolean;
    // 780 obf: g.fnl._dtu
    isLegacyMaterial: boolean;
    // 780 obf: g.fnl._dtv
    effect: number;
    // 780 obf: g.fnl._dtx
    effectArg1: number;
    // 780 obf: g.fnl._dtz
    effectArg2: number;
    // 780 obf: g.fnl._dub
    field_8195: boolean;
    // 780 obf: g.fnl._dud
    mipmapping: number;
    // 780 obf: g.fnl._duf
    lowdetail: boolean;
    // 780 obf: g.fnl._dug
    highdetail: boolean;
    // 780 obf: g.fnl._duh
    legacyBrightness: number;
    // 780 obf: g.fnl._dui
    legacyWhiteness: number;
    // 780 obf: g.fnl._duk
    combineMode: number;
    // 780 obf: g.fnl._dul
    colour$0: number;

    // 780 obf: g.fnl.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 780 obf: g.fnl.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('2397 ');
        }
        this.materialID = arg0;
        this.method_6191 = false;
        this.method_6192 = false;
        this.method_6193 = false;
        this.method_6194 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_8182 = false;
        this.field_8183 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_8184 = 0;
        this.field_8185 = 0;
        this.field_8186 = 0;
        this.field_8187 = 0;
        this.field_8188 = 0;
        this.field_8189 = 0;
        this.field_8190 = 0;
        this.field_8191 = -1;
        this.hdr = false;
        this.facetMode = field_8920;
        this.blendMode = field_8924;
        this.alphaMode = field_8917;
        this.field_8192 = 255;
        this.repeatS = field_8950;
        this.repeatT = field_8950;
        this.field_8193 = false;
        this.field_8194 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_8195 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6825.call(this, arg1);
        }
    }

    // 780 obf: g.fnl._bjx
    getID(): number {
        return this.materialID;
    }

    // 780 obf: g.fnl.getSize
    getSize(): number {
        return this.size;
    }

    // 780 obf: g.fnl._dum
    method_6165(): boolean {
        return this.method_6191;
    }

    // 780 obf: g.fnl._duo
    method_6166(): boolean {
        return this.method_6192;
    }

    // 780 obf: g.fnl._duq
    method_6167(): boolean {
        return this.method_6193;
    }

    // 780 obf: g.fnl._dus
    method_6168(): boolean {
        return this.method_6194;
    }

    // 780 obf: g.fnl._duu
    method_6169(): boolean {
        return this.isCubemap;
    }

    // 780 obf: g.fnl._duw
    method_6170(): number {
        return this.field_8191;
    }

    // 780 obf: g.fnl._duy
    method_6171(): number {
        return this.speedU;
    }

    // 780 obf: g.fnl._duz
    method_6172(): number {
        return this.speedV;
    }

    // 780 obf: g.fnl._dvb
    method_6173(): boolean {
        return this.field_8182;
    }

    // 780 obf: g.fnl._dvd
    method_6174(): boolean {
        return this.field_8183;
    }

    // 780 obf: g.fnl._dve
    method_6175(): boolean {
        return this.field_8193;
    }

    // 780 obf: g.fnl._dvf
    method_6176(): boolean {
        return this.field_8194;
    }

    // 780 obf: g.fnl._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 780 obf: g.fnl._dvi
    method_6177(): number {
        return this.field_8184;
    }

    // 780 obf: g.fnl._dvj
    method_6178(): number {
        return this.field_8185;
    }

    // 780 obf: g.fnl._dvk
    method_6179(): number {
        return this.field_8186;
    }

    // 780 obf: g.fnl._dvl
    method_6180(): number {
        return this.field_8187;
    }

    // 780 obf: g.fnl._dvm
    method_6181(): number {
        return this.field_8188;
    }

    // 780 obf: g.fnl._dvo
    method_6182(): number {
        return this.field_8189;
    }

    // 780 obf: g.fnl._dvq
    method_6183(): number {
        return this.field_8190;
    }

    // 780 obf: g.fnl._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 780 obf: g.fnl._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: g.fnl._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 780 obf: g.fnl._dvu
    method_6184(): number {
        return this.field_8192;
    }

    // 780 obf: g.fnl._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 780 obf: g.fnl._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 780 obf: g.fnl._dvy
    method_6185(): boolean {
        return this.isLegacyMaterial;
    }

    // 780 obf: g.fnl._dwa
    method_6186(): number {
        return this.effect;
    }

    // 780 obf: g.fnl._dwb
    method_6187(): number {
        return this.effectArg1;
    }

    // 780 obf: g.fnl._dwc
    method_6188(): number {
        return this.effectArg2;
    }

    // 780 obf: g.fnl._dwe
    method_6189(): boolean {
        return this.field_8195;
    }

    // 780 obf: g.fnl._dwg
    method_6190(): number {
        return this.mipmapping;
    }

    // 780 obf: g.fnl._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 780 obf: g.fnl._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 780 obf: g.fnl._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 780 obf: g.fnl._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 780 obf: g.fnl._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 780 obf: g.fnl._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.fnl.R
method_6825 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_8912) {
        this.size = 64;
    } else if (var1 === field_8913) {
        this.size = 128;
    } else if (var1 === field_8914) {
        this.size = 256;
    } else if (var1 === field_8915) {
        this.size = 512;
    } else if (var1 === field_8916) {
        this.size = 1024;
    } else {
        throw new Error('2398 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_8935) !== 0) {
        this.method_6191 = true;
    }
    if ((var2 & field_8936) !== 0) {
        this.method_6192 = true;
    }
    if ((var2 & field_8937) !== 0) {
        this.method_6193 = true;
    }
    if ((var2 & field_8938) !== 0) {
        this.method_6194 = true;
    }
    if ((var2 & field_8939) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_8182 = (var4 & field_8940) !== 0;
    this.field_8183 = (var4 & field_8941) !== 0;
    this.field_8193 = (var4 & field_8942) !== 0;
    this.field_8194 = (var4 & field_8943) !== 0;
    if ((var4 & field_8944) !== 0) {
        this.field_8184 = arg0.gFloat();
        this.field_8185 = arg0.gFloat();
    }
    if ((var4 & field_8945) !== 0) {
        this.field_8186 = arg0.g4();
    }
    if ((var4 & field_8946) !== 0) {
        this.field_8187 = arg0.g4();
    }
    if ((var4 & field_8947) !== 0) {
        this.field_8188 = arg0.g4();
    }
    if ((var4 & field_8948) !== 0) {
        this.field_8189 = arg0.g4();
    }
    if ((var4 & field_8949) !== 0) {
        this.field_8190 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_8918) {
        this.field_8192 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_8954) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_8955) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_8195 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
