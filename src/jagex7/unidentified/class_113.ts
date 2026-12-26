import type { Packet } from '../bytepacking/Packet';
// 789 obf: bootstrap.bys.R
let method_3984: (this: class_113, arg0: Packet) => void;

// 789 obf: bootstrap.bys.h
let field_4259: number;
// 789 obf: bootstrap.bys.s
let field_4260: number;
// 789 obf: bootstrap.bys.u
let field_4261: number;
// 789 obf: bootstrap.bys.v
let field_4262: number;

// 789 obf: bootstrap.bys.j
const field_4263 = 0;
// 789 obf: bootstrap.bys.aC
const field_4264 = 1;
// 789 obf: bootstrap.bys.P
const field_4265 = 2;
// 789 obf: bootstrap.bys.b
const field_4266 = 3;
// 789 obf: bootstrap.bys.q
const field_4267 = 4;
// 789 obf: bootstrap.bys.am
const field_4268 = 0;
// 789 obf: bootstrap.bys.ab
const field_4269 = 1;
// 789 obf: bootstrap.bys.ay
const field_4270 = 2;
// 789 obf: bootstrap.bys.az
const field_4271 = 0;
// 789 obf: bootstrap.bys.D
const field_4272 = 1;
// 789 obf: bootstrap.bys.ak
const field_4273 = 2;
// 789 obf: bootstrap.bys.ae
const field_4274 = 0;
// 789 obf: bootstrap.bys.U
const field_4275 = 1;
// 789 obf: bootstrap.bys.at
const field_4276 = 2;
// 789 obf: bootstrap.bys.M
const field_4277 = 3;
// 789 obf: bootstrap.bys.X
const field_4278 = 4;
// 789 obf: bootstrap.bys.L
const field_4279 = 5;
// 789 obf: bootstrap.bys.S
const field_4280 = 0;
// 789 obf: bootstrap.bys.n
const field_4281 = 1;
// 789 obf: bootstrap.bys.k
const field_4282 = 2;
// 789 obf: bootstrap.bys.ax
const field_4283 = 3;
// 789 obf: bootstrap.bys.aa
const field_4284 = 4;
// 789 obf: bootstrap.bys.ao
const field_4285 = 5;
// 789 obf: bootstrap.bys.aq
const field_4286 = 1;
// 789 obf: bootstrap.bys.ap
const field_4287 = 2;
// 789 obf: bootstrap.bys.t
const field_4288 = 4;
// 789 obf: bootstrap.bys.Z
const field_4289 = 8;
// 789 obf: bootstrap.bys.ag
const field_4290 = 16;
// 789 obf: bootstrap.bys.T
const field_4291 = 32;
// 789 obf: bootstrap.bys.al
const field_4292 = 64;
// 789 obf: bootstrap.bys.aj
const field_4293 = 128;
// 789 obf: bootstrap.bys.V
const field_4294 = 256;
// 789 obf: bootstrap.bys.aG
const field_4295 = 512;
// 789 obf: bootstrap.bys.aE
const field_4296 = 1024;
// 789 obf: bootstrap.bys.r
const field_4297 = 2048;
// 789 obf: bootstrap.bys.a
const field_4298 = 4096;
// 789 obf: bootstrap.bys.K
const field_4299 = 1;
// 789 obf: bootstrap.bys.af
const field_4300 = 2;
// 789 obf: bootstrap.bys.z
const field_4301 = 4;
// 789 obf: bootstrap.bys.au
const field_4302 = 8;
// 789 obf: bootstrap.bys.aD
const field_4303 = 16;
// 789 obf: bootstrap.bys.A
const field_4304 = 32;
// 789 obf: bootstrap.bys.aH
const field_4305 = 64;
// 789 obf: bootstrap.bys.ac
const field_4306 = 128;
// 789 obf: bootstrap.bys.G
const field_4307 = 256;
// 789 obf: bootstrap.bys.aF
const field_4308 = 512;
// 789 obf: bootstrap.bys.I
const field_4309 = 0;
// 789 obf: bootstrap.bys.an
const field_4310 = 1;
// 789 obf: bootstrap.bys.y
const field_4311 = 2;
// 789 obf: bootstrap.bys.Q
const field_4312 = 4;
// 789 obf: bootstrap.bys.N
const field_4313 = 1;
// 789 obf: bootstrap.bys.H
const field_4314 = 2;
// 789 obf: bootstrap.bys.x
const field_4315 = 4;
// 789 obf: bootstrap.bys.o
const field_4316 = 8;
// 789 obf: bootstrap.bys.h
field_4259 = 1;
// 789 obf: bootstrap.bys.s
field_4260 = 2;
// 789 obf: bootstrap.bys.u
field_4261 = 4;
// 789 obf: bootstrap.bys.v
field_4262 = 8;
// 789 obf: bootstrap.bys.h
field_4259 = 1;
// 789 obf: bootstrap.bys.s
field_4260 = 2;
// 789 obf: bootstrap.bys.u
field_4261 = 4;
// 789 obf: bootstrap.bys.v
field_4262 = 8;
// 789 obf: bootstrap.bys.m
const field_4317 = field_4259 | field_4260 | field_4261;
// 789 obf: bootstrap.bys.B
const field_4318 = field_4259 | field_4260 | field_4261 | field_4262;
// 789 obf: bootstrap.bys.aw
const field_4319 = 0;
// 789 obf: bootstrap.bys.ah
const field_4320 = 1;
// 789 obf: bootstrap.bys.Y
const field_4321 = 2;
// 789 obf: bootstrap.bys.O
const field_4322 = 3;
// 789 obf: bootstrap.bys.ai
const field_4323 = 4;
// 789 obf: bootstrap.bys.d
const field_4324 = 5;
// 789 obf: bootstrap.bys.e
const field_4325 = 6;
// 789 obf: bootstrap.bys.ar
const field_4326 = 7;
// 789 obf: bootstrap.bys.C
const field_4327 = 8;
// 789 obf: bootstrap.bys.W
const field_4328 = 9;
// 789 obf: bootstrap.bys.E
const field_4329 = 10;
// 789 obf: bootstrap.bys.aB
const field_4330 = 11;
// 789 obf: bootstrap.bys.f
const field_4331 = 12;
// 789 obf: bootstrap.bys.c
const field_4332 = 13;
// 789 obf: bootstrap.bys.ad
const field_4333 = 14;
// 789 obf: bootstrap.bys.g
const field_4334 = 15;
// 789 obf: bootstrap.bys.F
const field_4335 = 16;
// 789 obf: bootstrap.bys.aA
const field_4336 = 0;
// 789 obf: bootstrap.bys.i
const field_4337 = 1;
// 789 obf: bootstrap.bys.J
const field_4338 = 2;
// 789 obf: bootstrap.bys
export class class_113 {
    // 789 obf: bootstrap.bys.size
    size: number;
    // 789 obf: bootstrap.bys._cys
    field_122: number;
    // 789 obf: bootstrap.bys._dcc
    field_123!: number[];
    // 789 obf: bootstrap.bys._cyu
    field_124: number;
    // 789 obf: bootstrap.bys._cyv
    field_125: number;
    // 789 obf: bootstrap.bys._cyx
    field_126: number;
    // 789 obf: bootstrap.bys._cyz
    field_127: number;
    // 789 obf: bootstrap.bys._cza
    field_128: number;
    // 789 obf: bootstrap.bys._czc
    field_129: number;
    // 789 obf: bootstrap.bys._czd
    field_130: number;
    // 789 obf: bootstrap.bys._czf
    field_131: number;
    // 789 obf: bootstrap.bys._czh
    field_132: number;
    // 789 obf: bootstrap.bys._czj
    field_133: number;
    // 789 obf: bootstrap.bys._czk
    field_134: number;
    // 789 obf: bootstrap.bys._dce
    field_135!: number[];
    // 789 obf: bootstrap.bys._czm
    field_136: number;
    // 789 obf: bootstrap.bys._czn
    field_137: number;
    // 789 obf: bootstrap.bys._czo
    field_138: number;
    // 789 obf: bootstrap.bys._czp
    readonly field_139: number;
    // 789 obf: bootstrap.bys._czr
    readonly field_140: number;
    // 789 obf: bootstrap.bys._czt
    readonly field_141: number;
    // 789 obf: bootstrap.bys._czv
    readonly field_142: number;
    // 789 obf: bootstrap.bys._czx
    readonly field_143: number;
    // 789 obf: bootstrap.bys._czy
    readonly field_144: number;
    // 789 obf: bootstrap.bys._daa
    readonly field_145: number;
    // 789 obf: bootstrap.bys._dac
    field_146: number;
    // 789 obf: bootstrap.bys._dae
    field_147: number;
    // 789 obf: bootstrap.bys._daf
    field_148: number;
    // 789 obf: bootstrap.bys._dah
    field_149: number;
    // 789 obf: bootstrap.bys._dai
    field_150: number;
    // 789 obf: bootstrap.bys._dak
    field_151: boolean;
    // 789 obf: bootstrap.bys._dal
    field_152: boolean;
    // 789 obf: bootstrap.bys._dam
    field_153: boolean;
    // 789 obf: bootstrap.bys._dao
    field_154: boolean;
    // 789 obf: bootstrap.bys._daq
    field_155: boolean;
    // 789 obf: bootstrap.bys._dar
    field_156: number;
    // 789 obf: bootstrap.bys._das
    field_157: number;
    // 789 obf: bootstrap.bys._dau
    sunColour: number;
    // 789 obf: bootstrap.bys._dav
    field_158: number;
    // 789 obf: bootstrap.bys._dax
    field_159: number;
    // 789 obf: bootstrap.bys._daz
    field_160: number;
    // 789 obf: bootstrap.bys._dbb
    field_161: number;
    // 789 obf: bootstrap.bys._dbd
    field_162: number;
    // 789 obf: bootstrap.bys._dbf
    blendMode: number;
    // 789 obf: bootstrap.bys._cua
    alphaMode: number;
    // 789 obf: bootstrap.bys._dbg
    field_163: number;
    // 789 obf: bootstrap.bys._dbi
    field_164: number;
    // 789 obf: bootstrap.bys._dbj
    field_165: number;
    // 789 obf: bootstrap.bys._dbl
    method_108: boolean;
    // 789 obf: bootstrap.bys._dbn
    field_166: number;
    // 789 obf: bootstrap.bys._dbo
    field_167: number;
    // 789 obf: bootstrap.bys._dbp
    field_168: number;
    // 789 obf: bootstrap.bys._dbq
    field_169: boolean;
    // 789 obf: bootstrap.bys._dbs
    field_170: number;
    // 789 obf: bootstrap.bys._dbu
    field_171: boolean;
    // 789 obf: bootstrap.bys._dbv
    field_172: boolean;
    // 789 obf: bootstrap.bys._dbx
    field_173: number;
    // 789 obf: bootstrap.bys._dby
    field_174: number;
    // 789 obf: bootstrap.bys._dbz
    field_175: number;
    // 789 obf: bootstrap.bys._dcb
    field_176: number;
    // 789 obf: bootstrap.bys._dcg
    field_177!: number;
    // 789 obf: bootstrap.bys._dch
    field_178!: number;
    // 789 obf: bootstrap.bys._dci
    field_179!: number;
    // 789 obf: bootstrap.bys._dck
    field_180!: number;
    // 789 obf: bootstrap.bys._dcl
    field_181!: number;
    // 789 obf: bootstrap.bys._dcm
    field_182!: number;
    // 789 obf: bootstrap.bys._dcn
    field_183!: number;

    // 789 obf: bootstrap.bys.<init>
    constructor(arg0: Packet | null);
    // 789 obf: bootstrap.bys.<init>
    constructor(arg0?: Packet | null) {
        if (arg0 === undefined) {
            throw new Error('509 ');
        }
        this.size = 64;
        this.field_122 = -1;

        this.field_124 = -1;
        this.field_125 = -1;
        this.field_126 = -1;
        this.field_127 = -1;
        this.field_128 = -1;
        this.field_129 = -1;
        this.field_130 = -1;
        this.field_131 = -1;
        this.field_132 = -1;
        this.field_133 = -1;
        this.field_134 = 0;

        this.field_136 = 0;
        this.field_137 = 0;
        this.field_138 = 0;
        this.field_139 = 0;
        this.field_140 = 0;
        this.field_141 = 0;
        this.field_142 = 0;
        this.field_143 = 0;
        this.field_144 = 0;
        this.field_145 = 0;
        this.field_146 = -1;
        this.field_147 = 0;
        this.field_148 = 0;
        this.field_149 = 0;
        this.field_150 = 0;
        this.field_151 = false;
        this.field_152 = false;
        this.field_153 = false;
        this.field_154 = false;
        this.field_155 = false;
        this.field_156 = 0;
        this.field_157 = 0;
        this.sunColour = 0;
        this.field_158 = 0;
        this.field_159 = 0;
        this.field_160 = 0;
        this.field_161 = 0;
        this.field_162 = field_4271;
        this.blendMode = field_4275;
        this.alphaMode = field_4268;
        this.field_163 = 255;
        this.field_164 = field_4309;
        this.field_165 = field_4309;
        this.method_108 = false;
        this.field_166 = 0;
        this.field_167 = 0;
        this.field_168 = 0;
        this.field_169 = false;
        this.field_170 = 0;
        this.field_171 = false;
        this.field_172 = false;
        this.field_173 = 0;
        this.field_174 = 0;
        this.field_175 = 0;
        this.field_176 = 0;

        if (arg0 !== null) {
            method_3984.call(this, arg0);
        }
    }

    // 789 obf: bootstrap.bys.getSize
    getSize(): number {
        return this.size;
    }

    // 789 obf: bootstrap.bys._dcp
    method_49(): number {
        return this.field_122;
    }

    // 789 obf: bootstrap.bys._dcr
    method_50(): unknown[] | undefined {
        return this.field_123?.slice(0);
    }

    // 789 obf: bootstrap.bys._dct
    method_51(): number {
        return this.field_124;
    }

    // 789 obf: bootstrap.bys._dcv
    method_52(): number {
        return this.field_125;
    }

    // 789 obf: bootstrap.bys._dcw
    method_53(): number {
        return this.field_126;
    }

    // 789 obf: bootstrap.bys._dcx
    method_54(): number {
        return this.field_127;
    }

    // 789 obf: bootstrap.bys._dcz
    method_55(): number {
        return this.field_128;
    }

    // 789 obf: bootstrap.bys._ddb
    method_56(): number {
        return this.field_129;
    }

    // 789 obf: bootstrap.bys._ddc
    method_57(): number {
        return this.field_130;
    }

    // 789 obf: bootstrap.bys._dde
    method_58(): number {
        return this.field_131;
    }

    // 789 obf: bootstrap.bys._ddg
    method_59(): number {
        return this.field_132;
    }

    // 789 obf: bootstrap.bys._ddh
    method_60(): number {
        return this.field_133;
    }

    // 789 obf: bootstrap.bys._ddi
    method_61(): number {
        return this.field_134;
    }

    // 789 obf: bootstrap.bys._ddj
    method_62(): number[] | undefined {
        return this.field_135?.slice(0);
    }

    // 789 obf: bootstrap.bys._ddl
    method_63(): number {
        return this.field_136;
    }

    // 789 obf: bootstrap.bys._ddm
    method_64(): number {
        return this.field_137;
    }

    // 789 obf: bootstrap.bys._ddo
    method_65(): number {
        return this.field_138;
    }

    // 789 obf: bootstrap.bys._ddq
    method_66(): number {
        return this.field_139;
    }

    // 789 obf: bootstrap.bys._ddr
    method_67(): number {
        return this.field_140;
    }

    // 789 obf: bootstrap.bys._dds
    method_68(): number {
        return this.field_141;
    }

    // 789 obf: bootstrap.bys._ddu
    method_69(): number {
        return this.field_142;
    }

    // 789 obf: bootstrap.bys._ddv
    method_70(): number {
        return this.field_143;
    }

    // 789 obf: bootstrap.bys._ddx
    method_71(): number {
        return this.field_144;
    }

    // 789 obf: bootstrap.bys._ddz
    method_72(): number {
        return this.field_145;
    }

    // 789 obf: bootstrap.bys._dea
    method_73(): number {
        return this.field_146;
    }

    // 789 obf: bootstrap.bys._dec
    method_74(): number {
        return this.field_147;
    }

    // 789 obf: bootstrap.bys._dee
    method_75(): number {
        return this.field_148;
    }

    // 789 obf: bootstrap.bys._deg
    method_76(): number {
        return this.field_149;
    }

    // 789 obf: bootstrap.bys._deh
    method_77(): number {
        return this.field_150;
    }

    // 789 obf: bootstrap.bys._dei
    method_78(): boolean {
        return this.field_151;
    }

    // 789 obf: bootstrap.bys._dej
    method_79(): boolean {
        return this.field_152;
    }

    // 789 obf: bootstrap.bys._del
    method_80(): boolean {
        return this.field_153;
    }

    // 789 obf: bootstrap.bys._dem
    method_81(): boolean {
        return this.field_154;
    }

    // 789 obf: bootstrap.bys._den
    method_82(): boolean {
        return this.field_155;
    }

    // 789 obf: bootstrap.bys._deo
    method_83(): number {
        return this.field_156;
    }

    // 789 obf: bootstrap.bys._deq
    method_84(): number {
        return this.field_157;
    }

    // 789 obf: bootstrap.bys._des
    method_85(): number {
        return this.sunColour;
    }

    // 789 obf: bootstrap.bys._deu
    method_86(): number {
        return this.field_158;
    }

    // 789 obf: bootstrap.bys._dev
    method_87(): number {
        return this.field_159;
    }

    // 789 obf: bootstrap.bys._dew
    method_88(): number {
        return this.field_160;
    }

    // 789 obf: bootstrap.bys._dex
    method_89(): number {
        return this.field_161;
    }

    // 789 obf: bootstrap.bys._dey
    method_90(): number {
        return this.field_162;
    }

    // 789 obf: bootstrap.bys._dfa
    method_91(): number {
        return this.blendMode;
    }

    // 789 obf: bootstrap.bys._dfb
    method_92(): number {
        return this.alphaMode;
    }

    // 789 obf: bootstrap.bys._dfc
    method_93(): number {
        return this.field_163;
    }

    // 789 obf: bootstrap.bys._dfd
    method_94(): number {
        return this.field_164;
    }

    // 789 obf: bootstrap.bys._dff
    method_95(): number {
        return this.field_165;
    }

    // 789 obf: bootstrap.bys._dfg
    method_96(): boolean {
        return this.method_108;
    }

    // 789 obf: bootstrap.bys._dfh
    method_97(): number {
        return this.field_166;
    }

    // 789 obf: bootstrap.bys._dfj
    method_98(): number {
        return this.field_167;
    }

    // 789 obf: bootstrap.bys._dfl
    method_99(): number {
        return this.field_168;
    }

    // 789 obf: bootstrap.bys._dfm
    method_100(): boolean {
        return this.field_169;
    }

    // 789 obf: bootstrap.bys._dfn
    method_101(): number {
        return this.field_170;
    }

    // 789 obf: bootstrap.bys._dfo
    method_102(): boolean {
        return this.field_171;
    }

    // 789 obf: bootstrap.bys._dfq
    method_103(): boolean {
        return this.field_172;
    }

    // 789 obf: bootstrap.bys._dfs
    method_104(): number {
        return this.field_173;
    }

    // 789 obf: bootstrap.bys._dfu
    method_105(): number {
        return this.field_174;
    }

    // 789 obf: bootstrap.bys._dfv
    method_106(): number {
        return this.field_175;
    }

    // 789 obf: bootstrap.bys._dfx
    method_107(): number {
        return this.field_176;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.bys.R
method_3984 = function initializeClass7(this: class_113, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_4263) {
        this.size = 64;
    } else if (var1 === field_4264) {
        this.size = 128;
    } else if (var1 === field_4265) {
        this.size = 256;
    } else if (var1 === field_4266) {
        this.size = 512;
    } else if (var1 === field_4267) {
        this.size = 1024;
    } else {
        throw new Error('510 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_4286) !== 0) {
        this.field_122 = arg0.method_46();
        this.field_134 = arg0.g1();
    }
    if ((var2 & field_4298) !== 0) {
        this.field_123 = new Array<number>(6);
        this.field_135 = new Array<number>(6);
        for (let var3 = 0; var3 < 6; var3++) {
            this.field_123[var3] = arg0.method_46();
            this.field_135[var3] = arg0.g1();
        }
    }
    if ((var2 & field_4287) !== 0) {
        this.field_124 = arg0.method_46();
        this.field_136 = arg0.g1();
    }
    if ((var2 & field_4288) !== 0) {
        this.field_125 = arg0.method_46();
        this.field_137 = arg0.g1();
    }
    if ((var2 & field_4289) !== 0) {
        this.field_146 = arg0.method_46();
    }
    if ((var2 & field_4290) !== 0) {
        this.field_126 = arg0.method_46();
        this.field_138 = arg0.g1();
    }
    if ((var2 & field_4291) !== 0) {
        this.field_127 = arg0.method_46();
        this.field_177 = arg0.g1();
    }
    if ((var2 & field_4292) !== 0) {
        this.field_128 = arg0.method_46();
        this.field_178 = arg0.g1();
    }
    if ((var2 & field_4293) !== 0) {
        this.field_129 = arg0.method_46();
        this.field_179 = arg0.g1();
    }
    if ((var2 & field_4294) !== 0) {
        this.field_130 = arg0.method_46();
        this.field_180 = arg0.g1();
    }
    if ((var2 & field_4295) !== 0) {
        this.field_131 = arg0.method_46();
        this.field_181 = arg0.g1();
    }
    if ((var2 & field_4296) !== 0) {
        this.field_132 = arg0.method_46();
        this.field_182 = arg0.g1();
    }
    if ((var2 & field_4297) !== 0) {
        this.field_133 = arg0.method_46();
        this.field_183 = arg0.g1();
    }
    const var4 = arg0.g1();
    this.field_164 = var4 & 15;
    this.field_165 = (var4 >> 4) & 15;
    const var5 = arg0.g4();
    this.field_151 = (var5 & field_4299) !== 0;
    this.field_152 = (var5 & field_4300) !== 0;
    this.field_153 = (var5 & field_4301) !== 0;
    this.field_154 = (var5 & field_4302) !== 0;
    if ((var5 & field_4303) !== 0) {
        this.field_156 = arg0.method_47();
        this.field_157 = arg0.method_47();
    }
    if ((var5 & field_4304) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var5 & field_4305) !== 0) {
        this.field_158 = arg0.g4();
    }
    if ((var5 & field_4306) !== 0) {
        this.field_159 = arg0.g4();
    }
    if ((var5 & field_4307) !== 0) {
        this.field_160 = arg0.g4();
    }
    if ((var5 & field_4308) !== 0) {
        this.field_161 = arg0.g4();
    }
    this.field_155 = arg0.g1() === 1;
    this.field_162 = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_4269) {
        this.field_163 = arg0.g1();
    }
    const var6 = arg0.g1();
    if ((var6 & field_4313) !== 0) {
        this.field_147 = arg0.method_48();
    }
    if ((var6 & field_4314) !== 0) {
        this.field_148 = arg0.method_48();
    }
    if ((var6 & field_4315) !== 0) {
        this.field_149 = arg0.method_48();
    }
    if ((var6 & field_4316) !== 0) {
        this.field_150 = arg0.method_48();
    }
    if (arg0.g1() === 1) {
        this.method_108 = true;
        this.field_166 = arg0.method_48();
        this.field_167 = arg0.method_48();
        this.field_168 = arg0.g4s();
        this.field_175 = arg0.g1();
        this.field_169 = arg0.g1() === 1;
        this.field_170 = arg0.g1();
        this.field_171 = arg0.g1() === 1;
        this.field_172 = arg0.g1() === 1;
        this.field_173 = arg0.g1();
        this.field_174 = arg0.g1();
        this.field_176 = arg0.method_46();
    }
};
