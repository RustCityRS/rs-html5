import type { Packet } from '../../bytepacking/Packet';
// 783 obf: g.fnl.R
let method_6852: (this: MaterialRaw, arg0: Packet) => void;

// 783 obf: g.fnl.I
const field_8941 = 0;
// 783 obf: g.fnl.V
const field_8942 = 1;
// 783 obf: g.fnl.Q
const field_8943 = 2;
// 783 obf: g.fnl.P
const field_8944 = 3;
// 783 obf: g.fnl.s
const field_8945 = 4;
// 783 obf: g.fnl.i
const field_8946 = 0;
// 783 obf: g.fnl.ap
const field_8947 = 1;
// 783 obf: g.fnl.J
const field_8948 = 2;
// 783 obf: g.fnl.t
const field_8949 = 0;
// 783 obf: g.fnl.m
const field_8950 = 1;
// 783 obf: g.fnl.o
const field_8951 = 2;
// 783 obf: g.fnl.X
const field_8952 = 0;
// 783 obf: g.fnl.G
const field_8953 = 1;
// 783 obf: g.fnl.d
const field_8954 = 2;
// 783 obf: g.fnl.j
const field_8955 = 3;
// 783 obf: g.fnl.ah
const field_8956 = 4;
// 783 obf: g.fnl.Z
const field_8957 = 5;
// 783 obf: g.fnl.af
const field_8958 = 0;
// 783 obf: g.fnl.b
const field_8959 = 1;
// 783 obf: g.fnl.aa
const field_8960 = 2;
// 783 obf: g.fnl.ad
const field_8961 = 3;
// 783 obf: g.fnl.y
const field_8962 = 4;
// 783 obf: g.fnl.an
const field_8963 = 5;
// 783 obf: g.fnl.ac
const field_8964 = 1;
// 783 obf: g.fnl.Y
const field_8965 = 2;
// 783 obf: g.fnl.O
const field_8966 = 4;
// 783 obf: g.fnl.q
const field_8967 = 8;
// 783 obf: g.fnl.v
const field_8968 = 16;
// 783 obf: g.fnl.H
const field_8969 = 1;
// 783 obf: g.fnl.D
const field_8970 = 2;
// 783 obf: g.fnl.ao
const field_8971 = 4;
// 783 obf: g.fnl.ag
const field_8972 = 8;
// 783 obf: g.fnl.z
const field_8973 = 16;
// 783 obf: g.fnl.W
const field_8974 = 32;
// 783 obf: g.fnl.k
const field_8975 = 64;
// 783 obf: g.fnl.u
const field_8976 = 128;
// 783 obf: g.fnl.L
const field_8977 = 256;
// 783 obf: g.fnl.n
const field_8978 = 512;
// 783 obf: g.fnl.N
const field_8979 = 0;
// 783 obf: g.fnl.h
const field_8980 = 1;
// 783 obf: g.fnl.F
const field_8981 = 2;
// 783 obf: g.fnl.g
const field_8982 = 3;
// 783 obf: g.fnl.K
const field_8983 = 1;
// 783 obf: g.fnl.B
const field_8984 = 2;
// 783 obf: g.fnl.T
const field_8985 = 0;
// 783 obf: g.fnl.c
const field_8986 = 1;
// 783 obf: g.fnl.l
const field_8987 = 2;
// 783 obf: g.fnl.am
const field_8988 = 3;
// 783 obf: g.fnl.ab
const field_8989 = 4;
// 783 obf: g.fnl.U
const field_8990 = 5;
// 783 obf: g.fnl.x
const field_8991 = 6;
// 783 obf: g.fnl.ae
const field_8992 = 7;
// 783 obf: g.fnl.e
const field_8993 = 8;
// 783 obf: g.fnl.aj
const field_8994 = 9;
// 783 obf: g.fnl.E
const field_8995 = 10;
// 783 obf: g.fnl.r
const field_8996 = 11;
// 783 obf: g.fnl.ak
const field_8997 = 12;
// 783 obf: g.fnl.p
const field_8998 = 13;
// 783 obf: g.fnl.M
const field_8999 = 14;
// 783 obf: g.fnl.A
const field_9000 = 15;
// 783 obf: g.fnl.S
const field_9001 = 16;
// 783 obf: g.fnl.a
const field_9002 = 0;
// 783 obf: g.fnl.C
const field_9003 = 1;
// 783 obf: g.fnl.ai
const field_9004 = 2;
// 783 obf: g.fnl
export class MaterialRaw {
    // 783 obf: g.fnl._dsh
    readonly materialID: number;
    // 783 obf: g.fnl._dsi
    method_6218: boolean;
    // 783 obf: g.fnl._dsj
    method_6219: boolean;
    // 783 obf: g.fnl._dsl
    method_6220: boolean;
    // 783 obf: g.fnl._dsn
    method_6221: boolean;
    // 783 obf: g.fnl._dso
    isCubemap: boolean;
    // 783 obf: g.fnl.size
    size: number;
    // 783 obf: g.fnl._dsp
    field_8210: boolean;
    // 783 obf: g.fnl._dsr
    field_8211: boolean;
    // 783 obf: g.fnl._dsv
    speedU: number;
    // 783 obf: g.fnl._dsx
    speedV: number;
    // 783 obf: g.fnl._dsz
    field_8212: number;
    // 783 obf: g.fnl._dtb
    field_8213: number;
    // 783 obf: g.fnl._dtc
    field_8214: number;
    // 783 obf: g.fnl._dte
    field_8215: number;
    // 783 obf: g.fnl._dtf
    field_8216: number;
    // 783 obf: g.fnl._dth
    field_8217: number;
    // 783 obf: g.fnl._dti
    field_8218: number;
    // 783 obf: g.fnl._dtj
    private readonly field_8219: number;
    // 783 obf: g.fnl._dtk
    hdr: boolean;
    // 783 obf: g.fnl._dtl
    facetMode: number;
    // 783 obf: g.fnl._czt
    blendMode: number;
    // 783 obf: g.fnl._dcd
    alphaMode: number;
    // 783 obf: g.fnl._dtm
    field_8220: number;
    // 783 obf: g.fnl._dtn
    repeatS: number;
    // 783 obf: g.fnl._dtp
    repeatT: number;
    // 783 obf: g.fnl._dtr
    field_8221: boolean;
    // 783 obf: g.fnl._dtt
    field_8222: boolean;
    // 783 obf: g.fnl._dtu
    isLegacyMaterial: boolean;
    // 783 obf: g.fnl._dtv
    effect: number;
    // 783 obf: g.fnl._dtx
    effectArg1: number;
    // 783 obf: g.fnl._dtz
    effectArg2: number;
    // 783 obf: g.fnl._dub
    field_8223: boolean;
    // 783 obf: g.fnl._dud
    mipmapping: number;
    // 783 obf: g.fnl._duf
    lowdetail: boolean;
    // 783 obf: g.fnl._dug
    highdetail: boolean;
    // 783 obf: g.fnl._duh
    legacyBrightness: number;
    // 783 obf: g.fnl._dui
    legacyWhiteness: number;
    // 783 obf: g.fnl._duk
    combineMode: number;
    // 783 obf: g.fnl._dul
    colour$0: number;

    // 783 obf: g.fnl.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 783 obf: g.fnl.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('2397 ');
        }
        this.materialID = arg0;
        this.method_6218 = false;
        this.method_6219 = false;
        this.method_6220 = false;
        this.method_6221 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_8210 = false;
        this.field_8211 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_8212 = 0;
        this.field_8213 = 0;
        this.field_8214 = 0;
        this.field_8215 = 0;
        this.field_8216 = 0;
        this.field_8217 = 0;
        this.field_8218 = 0;
        this.field_8219 = -1;
        this.hdr = false;
        this.facetMode = field_8949;
        this.blendMode = field_8953;
        this.alphaMode = field_8946;
        this.field_8220 = 255;
        this.repeatS = field_8979;
        this.repeatT = field_8979;
        this.field_8221 = false;
        this.field_8222 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_8223 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6852.call(this, arg1);
        }
    }

    // 783 obf: g.fnl._bjx
    getID(): number {
        return this.materialID;
    }

    // 783 obf: g.fnl.getSize
    getSize(): number {
        return this.size;
    }

    // 783 obf: g.fnl._dum
    method_6192(): boolean {
        return this.method_6218;
    }

    // 783 obf: g.fnl._duo
    method_6193(): boolean {
        return this.method_6219;
    }

    // 783 obf: g.fnl._duq
    method_6194(): boolean {
        return this.method_6220;
    }

    // 783 obf: g.fnl._dus
    method_6195(): boolean {
        return this.method_6221;
    }

    // 783 obf: g.fnl._duu
    method_6196(): boolean {
        return this.isCubemap;
    }

    // 783 obf: g.fnl._duw
    method_6197(): number {
        return this.field_8219;
    }

    // 783 obf: g.fnl._duy
    method_6198(): number {
        return this.speedU;
    }

    // 783 obf: g.fnl._duz
    method_6199(): number {
        return this.speedV;
    }

    // 783 obf: g.fnl._dvb
    method_6200(): boolean {
        return this.field_8210;
    }

    // 783 obf: g.fnl._dvd
    method_6201(): boolean {
        return this.field_8211;
    }

    // 783 obf: g.fnl._dve
    method_6202(): boolean {
        return this.field_8221;
    }

    // 783 obf: g.fnl._dvf
    method_6203(): boolean {
        return this.field_8222;
    }

    // 783 obf: g.fnl._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 783 obf: g.fnl._dvi
    method_6204(): number {
        return this.field_8212;
    }

    // 783 obf: g.fnl._dvj
    method_6205(): number {
        return this.field_8213;
    }

    // 783 obf: g.fnl._dvk
    method_6206(): number {
        return this.field_8214;
    }

    // 783 obf: g.fnl._dvl
    method_6207(): number {
        return this.field_8215;
    }

    // 783 obf: g.fnl._dvm
    method_6208(): number {
        return this.field_8216;
    }

    // 783 obf: g.fnl._dvo
    method_6209(): number {
        return this.field_8217;
    }

    // 783 obf: g.fnl._dvq
    method_6210(): number {
        return this.field_8218;
    }

    // 783 obf: g.fnl._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 783 obf: g.fnl._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: g.fnl._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 783 obf: g.fnl._dvu
    method_6211(): number {
        return this.field_8220;
    }

    // 783 obf: g.fnl._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 783 obf: g.fnl._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 783 obf: g.fnl._dvy
    method_6212(): boolean {
        return this.isLegacyMaterial;
    }

    // 783 obf: g.fnl._dwa
    method_6213(): number {
        return this.effect;
    }

    // 783 obf: g.fnl._dwb
    method_6214(): number {
        return this.effectArg1;
    }

    // 783 obf: g.fnl._dwc
    method_6215(): number {
        return this.effectArg2;
    }

    // 783 obf: g.fnl._dwe
    method_6216(): boolean {
        return this.field_8223;
    }

    // 783 obf: g.fnl._dwg
    method_6217(): number {
        return this.mipmapping;
    }

    // 783 obf: g.fnl._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 783 obf: g.fnl._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 783 obf: g.fnl._internal_dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 783 obf: g.fnl._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 783 obf: g.fnl._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 783 obf: g.fnl._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: g.fnl.R
method_6852 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_8941) {
        this.size = 64;
    } else if (var1 === field_8942) {
        this.size = 128;
    } else if (var1 === field_8943) {
        this.size = 256;
    } else if (var1 === field_8944) {
        this.size = 512;
    } else if (var1 === field_8945) {
        this.size = 1024;
    } else {
        throw new Error('2398 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_8964) !== 0) {
        this.method_6218 = true;
    }
    if ((var2 & field_8965) !== 0) {
        this.method_6219 = true;
    }
    if ((var2 & field_8966) !== 0) {
        this.method_6220 = true;
    }
    if ((var2 & field_8967) !== 0) {
        this.method_6221 = true;
    }
    if ((var2 & field_8968) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_8210 = (var4 & field_8969) !== 0;
    this.field_8211 = (var4 & field_8970) !== 0;
    this.field_8221 = (var4 & field_8971) !== 0;
    this.field_8222 = (var4 & field_8972) !== 0;
    if ((var4 & field_8973) !== 0) {
        this.field_8212 = arg0.gFloat();
        this.field_8213 = arg0.gFloat();
    }
    if ((var4 & field_8974) !== 0) {
        this.field_8214 = arg0.g4();
    }
    if ((var4 & field_8975) !== 0) {
        this.field_8215 = arg0.g4();
    }
    if ((var4 & field_8976) !== 0) {
        this.field_8216 = arg0.g4();
    }
    if ((var4 & field_8977) !== 0) {
        this.field_8217 = arg0.g4();
    }
    if ((var4 & field_8978) !== 0) {
        this.field_8218 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_8947) {
        this.field_8220 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_8983) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_8984) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_8223 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
