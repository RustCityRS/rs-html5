import type { Packet } from '../bytepacking/Packet';
// 822 obf: bootstrap.ge.S
let method_4057: (this: class_102, arg0: Packet) => void;

// 822 obf: bootstrap.ge.i
let field_4293: number;
// 822 obf: bootstrap.ge.t
let field_4294: number;
// 822 obf: bootstrap.ge.v
let field_4295: number;
// 822 obf: bootstrap.ge.x
let field_4296: number;

// 822 obf: bootstrap.ge.k
const field_4297 = 0;
// 822 obf: bootstrap.ge.aD
const field_4298 = 1;
// 822 obf: bootstrap.ge.Q
const field_4299 = 2;
// 822 obf: bootstrap.ge.b
const field_4300 = 3;
// 822 obf: bootstrap.ge.r
const field_4301 = 4;
// 822 obf: bootstrap.ge.an
const field_4302 = 0;
// 822 obf: bootstrap.ge.ac
const field_4303 = 1;
// 822 obf: bootstrap.ge.az
const field_4304 = 2;
// 822 obf: bootstrap.ge.aA
const field_4305 = 0;
// 822 obf: bootstrap.ge.E
const field_4306 = 1;
// 822 obf: bootstrap.ge.al
const field_4307 = 2;
// 822 obf: bootstrap.ge.af
const field_4308 = 0;
// 822 obf: bootstrap.ge.V
const field_4309 = 1;
// 822 obf: bootstrap.ge.au
const field_4310 = 2;
// 822 obf: bootstrap.ge.N
const field_4311 = 3;
// 822 obf: bootstrap.ge.Y
const field_4312 = 4;
// 822 obf: bootstrap.ge.M
const field_4313 = 5;
// 822 obf: bootstrap.ge.T
const field_4314 = 0;
// 822 obf: bootstrap.ge.o
const field_4315 = 1;
// 822 obf: bootstrap.ge.m
const field_4316 = 2;
// 822 obf: bootstrap.ge.ay
const field_4317 = 3;
// 822 obf: bootstrap.ge.ab
const field_4318 = 4;
// 822 obf: bootstrap.ge.ap
const field_4319 = 5;
// 822 obf: bootstrap.ge.ar
const field_4320 = 1;
// 822 obf: bootstrap.ge.aq
const field_4321 = 2;
// 822 obf: bootstrap.ge.u
const field_4322 = 4;
// 822 obf: bootstrap.ge.aa
const field_4323 = 8;
// 822 obf: bootstrap.ge.ah
const field_4324 = 16;
// 822 obf: bootstrap.ge.U
const field_4325 = 32;
// 822 obf: bootstrap.ge.am
const field_4326 = 64;
// 822 obf: bootstrap.ge.ak
const field_4327 = 128;
// 822 obf: bootstrap.ge.W
const field_4328 = 256;
// 822 obf: bootstrap.ge.aH
const field_4329 = 512;
// 822 obf: bootstrap.ge.aF
const field_4330 = 1024;
// 822 obf: bootstrap.ge.s
const field_4331 = 2048;
// 822 obf: bootstrap.ge.a
const field_4332 = 4096;
// 822 obf: bootstrap.ge.L
const field_4333 = 1;
// 822 obf: bootstrap.ge.ag
const field_4334 = 2;
// 822 obf: bootstrap.ge.A
const field_4335 = 4;
// 822 obf: bootstrap.ge.av
const field_4336 = 8;
// 822 obf: bootstrap.ge.aE
const field_4337 = 16;
// 822 obf: bootstrap.ge.B
const field_4338 = 32;
// 822 obf: bootstrap.ge.aI
const field_4339 = 64;
// 822 obf: bootstrap.ge.ad
const field_4340 = 128;
// 822 obf: bootstrap.ge.H
const field_4341 = 256;
// 822 obf: bootstrap.ge.aG
const field_4342 = 512;
// 822 obf: bootstrap.ge.J
const field_4343 = 0;
// 822 obf: bootstrap.ge.ao
const field_4344 = 1;
// 822 obf: bootstrap.ge.z
const field_4345 = 2;
// 822 obf: bootstrap.ge.R
const field_4346 = 4;
// 822 obf: bootstrap.ge.O
const field_4347 = 1;
// 822 obf: bootstrap.ge.I
const field_4348 = 2;
// 822 obf: bootstrap.ge.y
const field_4349 = 4;
// 822 obf: bootstrap.ge.q
const field_4350 = 8;
// 822 obf: bootstrap.ge.i
field_4293 = 1;
// 822 obf: bootstrap.ge.t
field_4294 = 2;
// 822 obf: bootstrap.ge.v
field_4295 = 4;
// 822 obf: bootstrap.ge.x
field_4296 = 8;
// 822 obf: bootstrap.ge.i
field_4293 = 1;
// 822 obf: bootstrap.ge.t
field_4294 = 2;
// 822 obf: bootstrap.ge.v
field_4295 = 4;
// 822 obf: bootstrap.ge.x
field_4296 = 8;
// 822 obf: bootstrap.ge.n
const field_4351 = field_4293 | field_4294 | field_4295;
// 822 obf: bootstrap.ge.C
const field_4352 = field_4293 | field_4294 | field_4295 | field_4296;
// 822 obf: bootstrap.ge.ax
const field_4353 = 0;
// 822 obf: bootstrap.ge.ai
const field_4354 = 1;
// 822 obf: bootstrap.ge.Z
const field_4355 = 2;
// 822 obf: bootstrap.ge.P
const field_4356 = 3;
// 822 obf: bootstrap.ge.aj
const field_4357 = 4;
// 822 obf: bootstrap.ge.d
const field_4358 = 5;
// 822 obf: bootstrap.ge.e
const field_4359 = 6;
// 822 obf: bootstrap.ge.at
const field_4360 = 7;
// 822 obf: bootstrap.ge.D
const field_4361 = 8;
// 822 obf: bootstrap.ge.X
const field_4362 = 9;
// 822 obf: bootstrap.ge.F
const field_4363 = 10;
// 822 obf: bootstrap.ge.aC
const field_4364 = 11;
// 822 obf: bootstrap.ge.g
const field_4365 = 12;
// 822 obf: bootstrap.ge.c
const field_4366 = 13;
// 822 obf: bootstrap.ge.ae
const field_4367 = 14;
// 822 obf: bootstrap.ge.h
const field_4368 = 15;
// 822 obf: bootstrap.ge.G
const field_4369 = 16;
// 822 obf: bootstrap.ge.aB
const field_4370 = 0;
// 822 obf: bootstrap.ge.j
const field_4371 = 1;
// 822 obf: bootstrap.ge.K
const field_4372 = 2;
// 822 obf: bootstrap.ge
export class class_102 {
    // 822 obf: bootstrap.ge.size
    size: number;
    // 822 obf: bootstrap.ge._czm
    field_68: number;
    // 822 obf: bootstrap.ge._dcw
    field_70!: number[];
    // 822 obf: bootstrap.ge._czn
    field_74: number;
    // 822 obf: bootstrap.ge._czp
    field_72: number;
    // 822 obf: bootstrap.ge._czq
    field_77: number;
    // 822 obf: bootstrap.ge._czs
    field_81: number;
    // 822 obf: bootstrap.ge._czu
    field_83: number;
    // 822 obf: bootstrap.ge._czw
    field_85: number;
    // 822 obf: bootstrap.ge._czx
    field_87: number;
    // 822 obf: bootstrap.ge._czy
    field_89: number;
    // 822 obf: bootstrap.ge._czz
    field_79: number;
    // 822 obf: bootstrap.ge._dab
    field_91: number;
    // 822 obf: bootstrap.ge._dad
    field_69: number;
    // 822 obf: bootstrap.ge._dcy
    field_71!: number[];
    // 822 obf: bootstrap.ge._dae
    field_75: number;
    // 822 obf: bootstrap.ge._daf
    field_73: number;
    // 822 obf: bootstrap.ge._dag
    field_78: number;
    // 822 obf: bootstrap.ge._dai
    readonly field_82: number;
    // 822 obf: bootstrap.ge._daj
    readonly field_84: number;
    // 822 obf: bootstrap.ge._dak
    readonly field_86: number;
    // 822 obf: bootstrap.ge._dal
    readonly field_88: number;
    // 822 obf: bootstrap.ge._dan
    readonly field_90: number;
    // 822 obf: bootstrap.ge._dap
    readonly field_80: number;
    // 822 obf: bootstrap.ge._daq
    readonly field_92: number;
    // 822 obf: bootstrap.ge._das
    field_76: number;
    // 822 obf: bootstrap.ge._dat
    field_93: number;
    // 822 obf: bootstrap.ge._dav
    field_94: number;
    // 822 obf: bootstrap.ge._dax
    field_95: number;
    // 822 obf: bootstrap.ge._daz
    field_96: number;
    // 822 obf: bootstrap.ge._dbb
    field_97: boolean;
    // 822 obf: bootstrap.ge._dbd
    field_98: boolean;
    // 822 obf: bootstrap.ge._dbf
    field_99: boolean;
    // 822 obf: bootstrap.ge._dbg
    field_100: boolean;
    // 822 obf: bootstrap.ge._dbh
    field_101: boolean;
    // 822 obf: bootstrap.ge._dbi
    field_102: number;
    // 822 obf: bootstrap.ge._dbk
    field_103: number;
    // 822 obf: bootstrap.ge._dbm
    sunColour: number;
    // 822 obf: bootstrap.ge._dbo
    field_171: number;
    // 822 obf: bootstrap.ge._dbq
    field_172: number;
    // 822 obf: bootstrap.ge._dbs
    field_173: number;
    // 822 obf: bootstrap.ge._dbu
    field_174: number;
    // 822 obf: bootstrap.ge._dbw
    field_105: number;
    // 822 obf: bootstrap.ge._dbx
    blendMode: number;
    // 822 obf: bootstrap.ge._cuw
    alphaMode: number;
    // 822 obf: bootstrap.ge._dbz
    field_106: number;
    // 822 obf: bootstrap.ge._dca
    field_107: number;
    // 822 obf: bootstrap.ge._dcc
    field_108: number;
    // 822 obf: bootstrap.ge._dce
    method_114: boolean;
    // 822 obf: bootstrap.ge._dcg
    field_175: number;
    // 822 obf: bootstrap.ge._dch
    field_176: number;
    // 822 obf: bootstrap.ge._dci
    field_177: number;
    // 822 obf: bootstrap.ge._dck
    field_178: boolean;
    // 822 obf: bootstrap.ge._dcm
    field_179: number;
    // 822 obf: bootstrap.ge._dcn
    field_180: boolean;
    // 822 obf: bootstrap.ge._dco
    field_181: boolean;
    // 822 obf: bootstrap.ge._dcp
    field_118: number;
    // 822 obf: bootstrap.ge._dcr
    field_117: number;
    // 822 obf: bootstrap.ge._dct
    field_182: number;
    // 822 obf: bootstrap.ge._dcv
    field_183: number;
    // 822 obf: bootstrap.ge._dcz
    field_184!: number;
    // 822 obf: bootstrap.ge._ddb
    field_185!: number;
    // 822 obf: bootstrap.ge._ddc
    field_186!: number;
    // 822 obf: bootstrap.ge._dde
    field_187!: number;
    // 822 obf: bootstrap.ge._ddf
    field_188!: number;
    // 822 obf: bootstrap.ge._ddg
    field_189!: number;
    // 822 obf: bootstrap.ge._ddi
    field_190!: number;

    // 822 obf: bootstrap.ge.<init>
    constructor(arg0: Packet | null);
    // 822 obf: bootstrap.ge.<init>
    constructor(arg0?: Packet | null) {
        if (arg0 === undefined) {
            throw new Error('806 ');
        }
        this.size = 64;
        this.field_68 = -1;

        this.field_74 = -1;
        this.field_72 = -1;
        this.field_77 = -1;
        this.field_81 = -1;
        this.field_83 = -1;
        this.field_85 = -1;
        this.field_87 = -1;
        this.field_89 = -1;
        this.field_79 = -1;
        this.field_91 = -1;
        this.field_69 = 0;

        this.field_75 = 0;
        this.field_73 = 0;
        this.field_78 = 0;
        this.field_82 = 0;
        this.field_84 = 0;
        this.field_86 = 0;
        this.field_88 = 0;
        this.field_90 = 0;
        this.field_80 = 0;
        this.field_92 = 0;
        this.field_76 = -1;
        this.field_93 = 0;
        this.field_94 = 0;
        this.field_95 = 0;
        this.field_96 = 0;
        this.field_97 = false;
        this.field_98 = false;
        this.field_99 = false;
        this.field_100 = false;
        this.field_101 = false;
        this.field_102 = 0;
        this.field_103 = 0;
        this.sunColour = 0;
        this.field_171 = 0;
        this.field_172 = 0;
        this.field_173 = 0;
        this.field_174 = 0;
        this.field_105 = field_4305;
        this.blendMode = field_4309;
        this.alphaMode = field_4302;
        this.field_106 = 255;
        this.field_107 = field_4343;
        this.field_108 = field_4343;
        this.method_114 = false;
        this.field_175 = 0;
        this.field_176 = 0;
        this.field_177 = 0;
        this.field_178 = false;
        this.field_179 = 0;
        this.field_180 = false;
        this.field_181 = false;
        this.field_118 = 0;
        this.field_117 = 0;
        this.field_182 = 0;
        this.field_183 = 0;

        if (arg0 !== null) {
            method_4057.call(this, arg0);
        }
    }

    // 822 obf: bootstrap.ge.getSize
    getSize(): number {
        return this.size;
    }

    // 822 obf: bootstrap.ge._ddj
    method_48(): number {
        return this.field_68;
    }

    // 822 obf: bootstrap.ge._ddl
    method_71(): unknown[] | undefined {
        return this.field_70?.slice(0);
    }

    // 822 obf: bootstrap.ge._ddn
    method_49(): number {
        return this.field_74;
    }

    // 822 obf: bootstrap.ge._ddp
    method_50(): number {
        return this.field_72;
    }

    // 822 obf: bootstrap.ge._ddq
    method_52(): number {
        return this.field_77;
    }

    // 822 obf: bootstrap.ge._dds
    method_53(): number {
        return this.field_81;
    }

    // 822 obf: bootstrap.ge._ddu
    method_54(): number {
        return this.field_83;
    }

    // 822 obf: bootstrap.ge._ddv
    method_55(): number {
        return this.field_85;
    }

    // 822 obf: bootstrap.ge._ddx
    method_56(): number {
        return this.field_87;
    }

    // 822 obf: bootstrap.ge._ddz
    method_57(): number {
        return this.field_89;
    }

    // 822 obf: bootstrap.ge._deb
    method_58(): number {
        return this.field_79;
    }

    // 822 obf: bootstrap.ge._ded
    method_59(): number {
        return this.field_91;
    }

    // 822 obf: bootstrap.ge._dee
    method_60(): number {
        return this.field_69;
    }

    // 822 obf: bootstrap.ge._deg
    method_72(): number[] | undefined {
        return this.field_71?.slice(0);
    }

    // 822 obf: bootstrap.ge._dei
    method_61(): number {
        return this.field_75;
    }

    // 822 obf: bootstrap.ge._dej
    method_62(): number {
        return this.field_73;
    }

    // 822 obf: bootstrap.ge._dek
    method_63(): number {
        return this.field_78;
    }

    // 822 obf: bootstrap.ge._dem
    method_64(): number {
        return this.field_82;
    }

    // 822 obf: bootstrap.ge._deo
    method_65(): number {
        return this.field_84;
    }

    // 822 obf: bootstrap.ge._deq
    method_66(): number {
        return this.field_86;
    }

    // 822 obf: bootstrap.ge._der
    method_67(): number {
        return this.field_88;
    }

    // 822 obf: bootstrap.ge._dev
    method_68(): number {
        return this.field_90;
    }

    // 822 obf: bootstrap.ge._dex
    method_69(): number {
        return this.field_80;
    }

    // 822 obf: bootstrap.ge._dey
    method_70(): number {
        return this.field_92;
    }

    // 822 obf: bootstrap.ge._dfa
    method_51(): number {
        return this.field_76;
    }

    // 822 obf: bootstrap.ge._dfb
    method_73(): number {
        return this.field_93;
    }

    // 822 obf: bootstrap.ge._dfc
    method_74(): number {
        return this.field_94;
    }

    // 822 obf: bootstrap.ge._dfe
    method_75(): number {
        return this.field_95;
    }

    // 822 obf: bootstrap.ge._dfg
    method_76(): number {
        return this.field_96;
    }

    // 822 obf: bootstrap.ge._dfh
    method_77(): boolean {
        return this.field_97;
    }

    // 822 obf: bootstrap.ge._dfi
    method_78(): boolean {
        return this.field_98;
    }

    // 822 obf: bootstrap.ge._dfj
    method_79(): boolean {
        return this.field_99;
    }

    // 822 obf: bootstrap.ge._dfk
    method_80(): boolean {
        return this.field_100;
    }

    // 822 obf: bootstrap.ge._dfl
    method_81(): boolean {
        return this.field_101;
    }

    // 822 obf: bootstrap.ge._dfm
    method_82(): number {
        return this.field_102;
    }

    // 822 obf: bootstrap.ge._dfo
    method_83(): number {
        return this.field_103;
    }

    // 822 obf: bootstrap.ge._dfq
    method_84(): number {
        return this.sunColour;
    }

    // 822 obf: bootstrap.ge._dfr
    method_85(): number {
        return this.field_171;
    }

    // 822 obf: bootstrap.ge._dft
    method_86(): number {
        return this.field_172;
    }

    // 822 obf: bootstrap.ge._dfu
    method_87(): number {
        return this.field_173;
    }

    // 822 obf: bootstrap.ge._dfv
    method_88(): number {
        return this.field_174;
    }

    // 822 obf: bootstrap.ge._dfw
    method_89(): number {
        return this.field_105;
    }

    // 822 obf: bootstrap.ge._dfy
    method_90(): number {
        return this.blendMode;
    }

    // 822 obf: bootstrap.ge._dfz
    method_91(): number {
        return this.alphaMode;
    }

    // 822 obf: bootstrap.ge._dgb
    method_92(): number {
        return this.field_106;
    }

    // 822 obf: bootstrap.ge._dgd
    method_93(): number {
        return this.field_107;
    }

    // 822 obf: bootstrap.ge._dgf
    method_94(): number {
        return this.field_108;
    }

    // 822 obf: bootstrap.ge._dgg
    method_96(): boolean {
        return this.method_114;
    }

    // 822 obf: bootstrap.ge._dgh
    method_132(): number {
        return this.field_175;
    }

    // 822 obf: bootstrap.ge._dgj
    method_133(): number {
        return this.field_176;
    }

    // 822 obf: bootstrap.ge._dgl
    method_134(): number {
        return this.field_177;
    }

    // 822 obf: bootstrap.ge._dgm
    method_135(): boolean {
        return this.field_178;
    }

    // 822 obf: bootstrap.ge._dgn
    method_136(): number {
        return this.field_179;
    }

    // 822 obf: bootstrap.ge._dgp
    method_137(): boolean {
        return this.field_180;
    }

    // 822 obf: bootstrap.ge._dgr
    method_95(): boolean {
        return this.field_181;
    }

    // 822 obf: bootstrap.ge._dgs
    method_99(): number {
        return this.field_118;
    }

    // 822 obf: bootstrap.ge._dgt
    method_98(): number {
        return this.field_117;
    }

    // 822 obf: bootstrap.ge._dgu
    method_138(): number {
        return this.field_182;
    }

    // 822 obf: bootstrap.ge._dgw
    method_97(): number {
        return this.field_183;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.ge.S
method_4057 = function initializeClass18(this: class_102, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_4297) {
        this.size = 64;
    } else if (var1 === field_4298) {
        this.size = 128;
    } else if (var1 === field_4299) {
        this.size = 256;
    } else if (var1 === field_4300) {
        this.size = 512;
    } else if (var1 === field_4301) {
        this.size = 1024;
    } else {
        throw new Error('807 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_4320) !== 0) {
        this.field_68 = arg0.method_116();
        this.field_69 = arg0.g1();
    }
    if ((var2 & field_4332) !== 0) {
        this.field_70 = new Array<number>(6);
        this.field_71 = new Array<number>(6);
        for (let var3 = 0; var3 < 6; var3++) {
            this.field_70[var3] = arg0.method_116();
            this.field_71[var3] = arg0.g1();
        }
    }
    if ((var2 & field_4321) !== 0) {
        this.field_74 = arg0.method_116();
        this.field_75 = arg0.g1();
    }
    if ((var2 & field_4322) !== 0) {
        this.field_72 = arg0.method_116();
        this.field_73 = arg0.g1();
    }
    if ((var2 & field_4323) !== 0) {
        this.field_76 = arg0.method_116();
    }
    if ((var2 & field_4324) !== 0) {
        this.field_77 = arg0.method_116();
        this.field_78 = arg0.g1();
    }
    if ((var2 & field_4325) !== 0) {
        this.field_81 = arg0.method_116();
        this.field_184 = arg0.g1();
    }
    if ((var2 & field_4326) !== 0) {
        this.field_83 = arg0.method_116();
        this.field_185 = arg0.g1();
    }
    if ((var2 & field_4327) !== 0) {
        this.field_85 = arg0.method_116();
        this.field_186 = arg0.g1();
    }
    if ((var2 & field_4328) !== 0) {
        this.field_87 = arg0.method_116();
        this.field_187 = arg0.g1();
    }
    if ((var2 & field_4329) !== 0) {
        this.field_89 = arg0.method_116();
        this.field_188 = arg0.g1();
    }
    if ((var2 & field_4330) !== 0) {
        this.field_79 = arg0.method_116();
        this.field_189 = arg0.g1();
    }
    if ((var2 & field_4331) !== 0) {
        this.field_91 = arg0.method_116();
        this.field_190 = arg0.g1();
    }
    const var4 = arg0.g1();
    this.field_107 = var4 & 15;
    this.field_108 = (var4 >> 4) & 15;
    const var5 = arg0.g4();
    this.field_97 = (var5 & field_4333) !== 0;
    this.field_98 = (var5 & field_4334) !== 0;
    this.field_99 = (var5 & field_4335) !== 0;
    this.field_100 = (var5 & field_4336) !== 0;
    if ((var5 & field_4337) !== 0) {
        this.field_102 = arg0.method_130();
        this.field_103 = arg0.method_130();
    }
    if ((var5 & field_4338) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var5 & field_4339) !== 0) {
        this.field_171 = arg0.g4();
    }
    if ((var5 & field_4340) !== 0) {
        this.field_172 = arg0.g4();
    }
    if ((var5 & field_4341) !== 0) {
        this.field_173 = arg0.g4();
    }
    if ((var5 & field_4342) !== 0) {
        this.field_174 = arg0.g4();
    }
    this.field_101 = arg0.g1() === 1;
    this.field_105 = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_4303) {
        this.field_106 = arg0.g1();
    }
    const var6 = arg0.g1();
    if ((var6 & field_4347) !== 0) {
        this.field_93 = arg0.method_131();
    }
    if ((var6 & field_4348) !== 0) {
        this.field_94 = arg0.method_131();
    }
    if ((var6 & field_4349) !== 0) {
        this.field_95 = arg0.method_131();
    }
    if ((var6 & field_4350) !== 0) {
        this.field_96 = arg0.method_131();
    }
    if (arg0.g1() === 1) {
        this.method_114 = true;
        this.field_175 = arg0.method_131();
        this.field_176 = arg0.method_131();
        this.field_177 = arg0.g4s();
        this.field_182 = arg0.g1();
        this.field_178 = arg0.g1() === 1;
        this.field_179 = arg0.g1();
        this.field_180 = arg0.g1() === 1;
        this.field_181 = arg0.g1() === 1;
        this.field_118 = arg0.g1();
        this.field_117 = arg0.g1();
        this.field_183 = arg0.method_116();
    }
};
