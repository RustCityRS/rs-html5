import type { Packet } from '../../bytepacking/Packet';
// 789 obf: f.fnl.R
let method_6936: (this: MaterialRaw, arg0: Packet) => void;

// 789 obf: f.fnl.I
const field_9052 = 0;
// 789 obf: f.fnl.V
const field_9053 = 1;
// 789 obf: f.fnl.Q
const field_9054 = 2;
// 789 obf: f.fnl.P
const field_9055 = 3;
// 789 obf: f.fnl.s
const field_9056 = 4;
// 789 obf: f.fnl.i
const field_9057 = 0;
// 789 obf: f.fnl.ap
const field_9058 = 1;
// 789 obf: f.fnl.J
const field_9059 = 2;
// 789 obf: f.fnl.t
const field_9060 = 0;
// 789 obf: f.fnl.m
const field_9061 = 1;
// 789 obf: f.fnl.o
const field_9062 = 2;
// 789 obf: f.fnl.X
const field_9063 = 0;
// 789 obf: f.fnl.G
const field_9064 = 1;
// 789 obf: f.fnl.d
const field_9065 = 2;
// 789 obf: f.fnl.j
const field_9066 = 3;
// 789 obf: f.fnl.ah
const field_9067 = 4;
// 789 obf: f.fnl.Z
const field_9068 = 5;
// 789 obf: f.fnl.af
const field_9069 = 0;
// 789 obf: f.fnl.b
const field_9070 = 1;
// 789 obf: f.fnl.aa
const field_9071 = 2;
// 789 obf: f.fnl.ad
const field_9072 = 3;
// 789 obf: f.fnl.y
const field_9073 = 4;
// 789 obf: f.fnl.an
const field_9074 = 5;
// 789 obf: f.fnl.ac
const field_9075 = 1;
// 789 obf: f.fnl.Y
const field_9076 = 2;
// 789 obf: f.fnl.O
const field_9077 = 4;
// 789 obf: f.fnl.q
const field_9078 = 8;
// 789 obf: f.fnl.v
const field_9079 = 16;
// 789 obf: f.fnl.H
const field_9080 = 1;
// 789 obf: f.fnl.D
const field_9081 = 2;
// 789 obf: f.fnl.ao
const field_9082 = 4;
// 789 obf: f.fnl.ag
const field_9083 = 8;
// 789 obf: f.fnl.z
const field_9084 = 16;
// 789 obf: f.fnl.W
const field_9085 = 32;
// 789 obf: f.fnl.k
const field_9086 = 64;
// 789 obf: f.fnl.u
const field_9087 = 128;
// 789 obf: f.fnl.L
const field_9088 = 256;
// 789 obf: f.fnl.n
const field_9089 = 512;
// 789 obf: f.fnl.N
const field_9090 = 0;
// 789 obf: f.fnl.h
const field_9091 = 1;
// 789 obf: f.fnl.F
const field_9092 = 2;
// 789 obf: f.fnl.g
const field_9093 = 3;
// 789 obf: f.fnl.K
const field_9094 = 1;
// 789 obf: f.fnl.B
const field_9095 = 2;
// 789 obf: f.fnl.T
const field_9096 = 0;
// 789 obf: f.fnl.c
const field_9097 = 1;
// 789 obf: f.fnl.l
const field_9098 = 2;
// 789 obf: f.fnl.am
const field_9099 = 3;
// 789 obf: f.fnl.ab
const field_9100 = 4;
// 789 obf: f.fnl.U
const field_9101 = 5;
// 789 obf: f.fnl.x
const field_9102 = 6;
// 789 obf: f.fnl.ae
const field_9103 = 7;
// 789 obf: f.fnl.e
const field_9104 = 8;
// 789 obf: f.fnl.aj
const field_9105 = 9;
// 789 obf: f.fnl.E
const field_9106 = 10;
// 789 obf: f.fnl.r
const field_9107 = 11;
// 789 obf: f.fnl.ak
const field_9108 = 12;
// 789 obf: f.fnl.p
const field_9109 = 13;
// 789 obf: f.fnl.M
const field_9110 = 14;
// 789 obf: f.fnl.A
const field_9111 = 15;
// 789 obf: f.fnl.S
const field_9112 = 16;
// 789 obf: f.fnl.a
const field_9113 = 0;
// 789 obf: f.fnl.C
const field_9114 = 1;
// 789 obf: f.fnl.ai
const field_9115 = 2;
// 789 obf: f.fnl
export class MaterialRaw {
    // 789 obf: f.fnl._dsh
    readonly materialID: number;
    // 789 obf: f.fnl._dsi
    method_6302: boolean;
    // 789 obf: f.fnl._dsj
    method_6303: boolean;
    // 789 obf: f.fnl._dsl
    method_6304: boolean;
    // 789 obf: f.fnl._dsn
    method_6305: boolean;
    // 789 obf: f.fnl._dso
    isCubemap: boolean;
    // 789 obf: f.fnl.size
    size: number;
    // 789 obf: f.fnl._dsp
    field_8319: boolean;
    // 789 obf: f.fnl._dsr
    field_8320: boolean;
    // 789 obf: f.fnl._dsv
    speedU: number;
    // 789 obf: f.fnl._dsx
    speedV: number;
    // 789 obf: f.fnl._dsz
    field_8321: number;
    // 789 obf: f.fnl._dtb
    field_8322: number;
    // 789 obf: f.fnl._dtc
    field_8323: number;
    // 789 obf: f.fnl._dte
    field_8324: number;
    // 789 obf: f.fnl._dtf
    field_8325: number;
    // 789 obf: f.fnl._dth
    field_8326: number;
    // 789 obf: f.fnl._dti
    field_8327: number;
    // 789 obf: f.fnl._dtj
    private readonly field_8328: number;
    // 789 obf: f.fnl._dtk
    hdr: boolean;
    // 789 obf: f.fnl._dtl
    facetMode: number;
    // 789 obf: f.fnl._dbf
    blendMode: number;
    // 789 obf: f.fnl._dcd
    alphaMode: number;
    // 789 obf: f.fnl._dtm
    field_8329: number;
    // 789 obf: f.fnl._dtn
    repeatS: number;
    // 789 obf: f.fnl._dtp
    repeatT: number;
    // 789 obf: f.fnl._dtr
    field_8330: boolean;
    // 789 obf: f.fnl._dtt
    field_8331: boolean;
    // 789 obf: f.fnl._dtu
    isLegacyMaterial: boolean;
    // 789 obf: f.fnl._dtv
    effect: number;
    // 789 obf: f.fnl._dtx
    effectArg1: number;
    // 789 obf: f.fnl._dtz
    effectArg2: number;
    // 789 obf: f.fnl._dub
    field_8332: boolean;
    // 789 obf: f.fnl._dud
    mipmapping: number;
    // 789 obf: f.fnl._duf
    lowdetail: boolean;
    // 789 obf: f.fnl._dug
    highdetail: boolean;
    // 789 obf: f.fnl._duh
    legacyBrightness: number;
    // 789 obf: f.fnl._dui
    legacyWhiteness: number;
    // 789 obf: f.fnl._duk
    combineMode: number;
    // 789 obf: f.fnl._dul
    colour$0: number;

    // 789 obf: f.fnl.<init>
    constructor(arg0: number, arg1: Packet | null);
    // 789 obf: f.fnl.<init>
    constructor(arg0: number, arg1?: Packet | null) {
        if (arg1 === undefined) {
            throw new Error('2397 ');
        }
        this.materialID = arg0;
        this.method_6302 = false;
        this.method_6303 = false;
        this.method_6304 = false;
        this.method_6305 = false;
        this.isCubemap = false;
        this.size = 64;
        this.field_8319 = false;
        this.field_8320 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.field_8321 = 0;
        this.field_8322 = 0;
        this.field_8323 = 0;
        this.field_8324 = 0;
        this.field_8325 = 0;
        this.field_8326 = 0;
        this.field_8327 = 0;
        this.field_8328 = -1;
        this.hdr = false;
        this.facetMode = field_9060;
        this.blendMode = field_9064;
        this.alphaMode = field_9057;
        this.field_8329 = 255;
        this.repeatS = field_9090;
        this.repeatT = field_9090;
        this.field_8330 = false;
        this.field_8331 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.field_8332 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;

        if (arg1 !== null) {
            method_6936.call(this, arg1);
        }
    }

    // 789 obf: f.fnl._bjx
    getID(): number {
        return this.materialID;
    }

    // 789 obf: f.fnl.getSize
    getSize(): number {
        return this.size;
    }

    // 789 obf: f.fnl._dum
    method_6276(): boolean {
        return this.method_6302;
    }

    // 789 obf: f.fnl._duo
    method_6277(): boolean {
        return this.method_6303;
    }

    // 789 obf: f.fnl._duq
    method_6278(): boolean {
        return this.method_6304;
    }

    // 789 obf: f.fnl._dus
    method_6279(): boolean {
        return this.method_6305;
    }

    // 789 obf: f.fnl._duu
    method_6280(): boolean {
        return this.isCubemap;
    }

    // 789 obf: f.fnl._duw
    method_6281(): number {
        return this.field_8328;
    }

    // 789 obf: f.fnl._duy
    method_6282(): number {
        return this.speedU;
    }

    // 789 obf: f.fnl._duz
    method_6283(): number {
        return this.speedV;
    }

    // 789 obf: f.fnl._dvb
    method_6284(): boolean {
        return this.field_8319;
    }

    // 789 obf: f.fnl._dvd
    method_6285(): boolean {
        return this.field_8320;
    }

    // 789 obf: f.fnl._dve
    method_6286(): boolean {
        return this.field_8330;
    }

    // 789 obf: f.fnl._dvf
    method_6287(): boolean {
        return this.field_8331;
    }

    // 789 obf: f.fnl._dvh
    isHDR(): boolean {
        return this.hdr;
    }

    // 789 obf: f.fnl._dvi
    method_6288(): number {
        return this.field_8321;
    }

    // 789 obf: f.fnl._dvj
    method_6289(): number {
        return this.field_8322;
    }

    // 789 obf: f.fnl._dvk
    method_6290(): number {
        return this.field_8323;
    }

    // 789 obf: f.fnl._dvl
    method_6291(): number {
        return this.field_8324;
    }

    // 789 obf: f.fnl._dvm
    method_6292(): number {
        return this.field_8325;
    }

    // 789 obf: f.fnl._dvo
    method_6293(): number {
        return this.field_8326;
    }

    // 789 obf: f.fnl._dvq
    method_6294(): number {
        return this.field_8327;
    }

    // 789 obf: f.fnl._dvs
    getFacetMode(): number {
        return this.facetMode;
    }

    // 789 obf: f.fnl._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 789 obf: f.fnl._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 789 obf: f.fnl._dvu
    method_6295(): number {
        return this.field_8329;
    }

    // 789 obf: f.fnl._dvv
    getRepeatS(): number {
        return this.repeatS;
    }

    // 789 obf: f.fnl._dvw
    getRepeatT(): number {
        return this.repeatT;
    }

    // 789 obf: f.fnl._dvy
    method_6296(): boolean {
        return this.isLegacyMaterial;
    }

    // 789 obf: f.fnl._dwa
    method_6297(): number {
        return this.effect;
    }

    // 789 obf: f.fnl._dwb
    method_6298(): number {
        return this.effectArg1;
    }

    // 789 obf: f.fnl._dwc
    method_6299(): number {
        return this.effectArg2;
    }

    // 789 obf: f.fnl._dwe
    method_6300(): boolean {
        return this.field_8332;
    }

    // 789 obf: f.fnl._dwg
    method_6301(): number {
        return this.mipmapping;
    }

    // 789 obf: f.fnl._dwh
    isLowDetail(): boolean {
        return this.lowdetail;
    }

    // 789 obf: f.fnl._dwi
    isHighDetail(): boolean {
        return this.highdetail;
    }

    // 789 obf: f.fnl._dwk
    getLightness(): number {
        return this.legacyBrightness;
    }

    // 789 obf: f.fnl._dwl
    getSaturation(): number {
        return this.legacyWhiteness;
    }

    // 789 obf: f.fnl._dwm
    getCombineMode(): number {
        return this.combineMode;
    }

    // 789 obf: f.fnl._dwn
    getAverageColour(): number {
        return this.colour$0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.fnl.R
method_6936 = function initializeMaterialRaw(this: MaterialRaw, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_9052) {
        this.size = 64;
    } else if (var1 === field_9053) {
        this.size = 128;
    } else if (var1 === field_9054) {
        this.size = 256;
    } else if (var1 === field_9055) {
        this.size = 512;
    } else if (var1 === field_9056) {
        this.size = 1024;
    } else {
        throw new Error('2398 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_9075) !== 0) {
        this.method_6302 = true;
    }
    if ((var2 & field_9076) !== 0) {
        this.method_6303 = true;
    }
    if ((var2 & field_9077) !== 0) {
        this.method_6304 = true;
    }
    if ((var2 & field_9078) !== 0) {
        this.method_6305 = true;
    }
    if ((var2 & field_9079) !== 0) {
        this.isCubemap = true;
    }
    const var3 = arg0.g1();
    this.repeatS = var3 & 7;
    this.repeatT = (var3 >> 3) & 7;
    const var4 = arg0.g4();
    this.field_8319 = (var4 & field_9080) !== 0;
    this.field_8320 = (var4 & field_9081) !== 0;
    this.field_8330 = (var4 & field_9082) !== 0;
    this.field_8331 = (var4 & field_9083) !== 0;
    if ((var4 & field_9084) !== 0) {
        this.field_8321 = arg0.gFloat();
        this.field_8322 = arg0.gFloat();
    }
    if ((var4 & field_9085) !== 0) {
        this.field_8323 = arg0.g4();
    }
    if ((var4 & field_9086) !== 0) {
        this.field_8324 = arg0.g4();
    }
    if ((var4 & field_9087) !== 0) {
        this.field_8325 = arg0.g4();
    }
    if ((var4 & field_9088) !== 0) {
        this.field_8326 = arg0.g4();
    }
    if ((var4 & field_9089) !== 0) {
        this.field_8327 = arg0.g4();
    }
    this.hdr = arg0.g1() === 1;
    this.facetMode = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_9058) {
        this.field_8329 = arg0.g1();
    }
    const var5 = arg0.g1();
    if ((var5 & field_9094) !== 0) {
        this.speedU = arg0.g1s();
    }
    if ((var5 & field_9095) !== 0) {
        this.speedV = arg0.g1s();
    }
    if (arg0.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = arg0.g1s();
        this.effectArg1 = arg0.g1s();
        this.effectArg2 = arg0.g4s();
        this.combineMode = arg0.g1();
        this.field_8332 = arg0.g1() === 1;
        this.mipmapping = arg0.g1();
        this.lowdetail = arg0.g1() === 1;
        this.highdetail = arg0.g1() === 1;
        this.legacyBrightness = arg0.g1();
        this.legacyWhiteness = arg0.g1();
        this.colour$0 = arg0.g2();
    }
};
