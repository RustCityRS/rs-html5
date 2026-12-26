import type { Packet } from '../bytepacking/Packet';
// 780 obf: bootstrap.sm.Q
let method_3933: (this: class_155, arg0: Packet) => void;

// 780 obf: bootstrap.sm.h
let field_4129: number;
// 780 obf: bootstrap.sm.r
let field_4130: number;
// 780 obf: bootstrap.sm.t
let field_4131: number;
// 780 obf: bootstrap.sm.u
let field_4132: number;

// 780 obf: bootstrap.sm.j
const field_4133 = 0;
// 780 obf: bootstrap.sm.aB
const field_4134 = 1;
// 780 obf: bootstrap.sm.O
const field_4135 = 2;
// 780 obf: bootstrap.sm.b
const field_4136 = 3;
// 780 obf: bootstrap.sm.p
const field_4137 = 4;
// 780 obf: bootstrap.sm.al
const field_4138 = 0;
// 780 obf: bootstrap.sm.aa
const field_4139 = 1;
// 780 obf: bootstrap.sm.ax
const field_4140 = 2;
// 780 obf: bootstrap.sm.ay
const field_4141 = 0;
// 780 obf: bootstrap.sm.C
const field_4142 = 1;
// 780 obf: bootstrap.sm.aj
const field_4143 = 2;
// 780 obf: bootstrap.sm.ad
const field_4144 = 0;
// 780 obf: bootstrap.sm.T
const field_4145 = 1;
// 780 obf: bootstrap.sm.ar
const field_4146 = 2;
// 780 obf: bootstrap.sm.L
const field_4147 = 3;
// 780 obf: bootstrap.sm.W
const field_4148 = 4;
// 780 obf: bootstrap.sm.K
const field_4149 = 5;
// 780 obf: bootstrap.sm.R
const field_4150 = 0;
// 780 obf: bootstrap.sm.n
const field_4151 = 1;
// 780 obf: bootstrap.sm.k
const field_4152 = 2;
// 780 obf: bootstrap.sm.aw
const field_4153 = 3;
// 780 obf: bootstrap.sm.Z
const field_4154 = 4;
// 780 obf: bootstrap.sm.an
const field_4155 = 5;
// 780 obf: bootstrap.sm.ap
const field_4156 = 1;
// 780 obf: bootstrap.sm.ao
const field_4157 = 2;
// 780 obf: bootstrap.sm.s
const field_4158 = 4;
// 780 obf: bootstrap.sm.Y
const field_4159 = 8;
// 780 obf: bootstrap.sm.af
const field_4160 = 16;
// 780 obf: bootstrap.sm.S
const field_4161 = 32;
// 780 obf: bootstrap.sm.ak
const field_4162 = 64;
// 780 obf: bootstrap.sm.ai
const field_4163 = 128;
// 780 obf: bootstrap.sm.U
const field_4164 = 256;
// 780 obf: bootstrap.sm.aF
const field_4165 = 512;
// 780 obf: bootstrap.sm.aD
const field_4166 = 1024;
// 780 obf: bootstrap.sm.q
const field_4167 = 2048;
// 780 obf: bootstrap.sm.a
const field_4168 = 4096;
// 780 obf: bootstrap.sm.J
const field_4169 = 1;
// 780 obf: bootstrap.sm.ae
const field_4170 = 2;
// 780 obf: bootstrap.sm.y
const field_4171 = 4;
// 780 obf: bootstrap.sm.at
const field_4172 = 8;
// 780 obf: bootstrap.sm.aC
const field_4173 = 16;
// 780 obf: bootstrap.sm.z
const field_4174 = 32;
// 780 obf: bootstrap.sm.aG
const field_4175 = 64;
// 780 obf: bootstrap.sm.ab
const field_4176 = 128;
// 780 obf: bootstrap.sm.F
const field_4177 = 256;
// 780 obf: bootstrap.sm.aE
const field_4178 = 512;
// 780 obf: bootstrap.sm.H
const field_4179 = 0;
// 780 obf: bootstrap.sm.am
const field_4180 = 1;
// 780 obf: bootstrap.sm.x
const field_4181 = 2;
// 780 obf: bootstrap.sm.P
const field_4182 = 4;
// 780 obf: bootstrap.sm.M
const field_4183 = 1;
// 780 obf: bootstrap.sm.G
const field_4184 = 2;
// 780 obf: bootstrap.sm.v
const field_4185 = 4;
// 780 obf: bootstrap.sm.o
const field_4186 = 8;
// 780 obf: bootstrap.sm.h
field_4129 = 1;
// 780 obf: bootstrap.sm.r
field_4130 = 2;
// 780 obf: bootstrap.sm.t
field_4131 = 4;
// 780 obf: bootstrap.sm.u
field_4132 = 8;
// 780 obf: bootstrap.sm.h
field_4129 = 1;
// 780 obf: bootstrap.sm.r
field_4130 = 2;
// 780 obf: bootstrap.sm.t
field_4131 = 4;
// 780 obf: bootstrap.sm.u
field_4132 = 8;
// 780 obf: bootstrap.sm.m
const field_4187 = field_4129 | field_4130 | field_4131;
// 780 obf: bootstrap.sm.A
const field_4188 = field_4129 | field_4130 | field_4131 | field_4132;
// 780 obf: bootstrap.sm.av
const field_4189 = 0;
// 780 obf: bootstrap.sm.ag
const field_4190 = 1;
// 780 obf: bootstrap.sm.X
const field_4191 = 2;
// 780 obf: bootstrap.sm.N
const field_4192 = 3;
// 780 obf: bootstrap.sm.ah
const field_4193 = 4;
// 780 obf: bootstrap.sm.d
const field_4194 = 5;
// 780 obf: bootstrap.sm.e
const field_4195 = 6;
// 780 obf: bootstrap.sm.aq
const field_4196 = 7;
// 780 obf: bootstrap.sm.B
const field_4197 = 8;
// 780 obf: bootstrap.sm.V
const field_4198 = 9;
// 780 obf: bootstrap.sm.D
const field_4199 = 10;
// 780 obf: bootstrap.sm.aA
const field_4200 = 11;
// 780 obf: bootstrap.sm.f
const field_4201 = 12;
// 780 obf: bootstrap.sm.c
const field_4202 = 13;
// 780 obf: bootstrap.sm.ac
const field_4203 = 14;
// 780 obf: bootstrap.sm.g
const field_4204 = 15;
// 780 obf: bootstrap.sm.E
const field_4205 = 16;
// 780 obf: bootstrap.sm.az
const field_4206 = 0;
// 780 obf: bootstrap.sm.i
const field_4207 = 1;
// 780 obf: bootstrap.sm.I
const field_4208 = 2;
// 780 obf: bootstrap.sm
export class class_155 {
    // 780 obf: bootstrap.sm.size
    size: number;
    // 780 obf: bootstrap.sm._cxm
    field_202: number;
    // 780 obf: bootstrap.sm._dau
    field_203!: number[];
    // 780 obf: bootstrap.sm._cxn
    field_204: number;
    // 780 obf: bootstrap.sm._cxo
    field_205: number;
    // 780 obf: bootstrap.sm._cxp
    field_206: number;
    // 780 obf: bootstrap.sm._cxr
    field_207: number;
    // 780 obf: bootstrap.sm._cxt
    field_208: number;
    // 780 obf: bootstrap.sm._cxv
    field_209: number;
    // 780 obf: bootstrap.sm._cxw
    field_210: number;
    // 780 obf: bootstrap.sm._cxy
    field_211: number;
    // 780 obf: bootstrap.sm._cya
    field_212: number;
    // 780 obf: bootstrap.sm._cyc
    field_213: number;
    // 780 obf: bootstrap.sm._cyd
    field_214: number;
    // 780 obf: bootstrap.sm._dav
    field_215!: number[];
    // 780 obf: bootstrap.sm._cye
    field_216: number;
    // 780 obf: bootstrap.sm._cyg
    field_217: number;
    // 780 obf: bootstrap.sm._cyi
    field_218: number;
    // 780 obf: bootstrap.sm._cyk
    readonly field_219: number;
    // 780 obf: bootstrap.sm._cyl
    readonly field_220: number;
    // 780 obf: bootstrap.sm._cyn
    readonly field_221: number;
    // 780 obf: bootstrap.sm._cyp
    readonly field_222: number;
    // 780 obf: bootstrap.sm._cyr
    readonly field_223: number;
    // 780 obf: bootstrap.sm._cyt
    readonly field_224: number;
    // 780 obf: bootstrap.sm._cyv
    readonly field_225: number;
    // 780 obf: bootstrap.sm._cyx
    field_226: number;
    // 780 obf: bootstrap.sm._cyz
    field_227: number;
    // 780 obf: bootstrap.sm._czb
    field_228: number;
    // 780 obf: bootstrap.sm._czd
    field_229: number;
    // 780 obf: bootstrap.sm._cze
    field_230: number;
    // 780 obf: bootstrap.sm._czf
    field_231: boolean;
    // 780 obf: bootstrap.sm._czg
    field_232: boolean;
    // 780 obf: bootstrap.sm._czi
    field_233: boolean;
    // 780 obf: bootstrap.sm._czj
    field_234: boolean;
    // 780 obf: bootstrap.sm._czl
    field_235: boolean;
    // 780 obf: bootstrap.sm._czn
    field_236: number;
    // 780 obf: bootstrap.sm._czp
    field_237: number;
    // 780 obf: bootstrap.sm._czr
    sunColour: number;
    // 780 obf: bootstrap.sm._czs
    field_238: number;
    // 780 obf: bootstrap.sm._czu
    field_239: number;
    // 780 obf: bootstrap.sm._czv
    field_240: number;
    // 780 obf: bootstrap.sm._czw
    field_241: number;
    // 780 obf: bootstrap.sm._czx
    field_242: number;
    // 780 obf: bootstrap.sm._czy
    blendMode: number;
    // 780 obf: bootstrap.sm._ctl
    alphaMode: number;
    // 780 obf: bootstrap.sm._czz
    field_243: number;
    // 780 obf: bootstrap.sm._dab
    field_244: number;
    // 780 obf: bootstrap.sm._dad
    field_245: number;
    // 780 obf: bootstrap.sm._dae
    method_130: boolean;
    // 780 obf: bootstrap.sm._dag
    field_246: number;
    // 780 obf: bootstrap.sm._dah
    field_247: number;
    // 780 obf: bootstrap.sm._dai
    field_248: number;
    // 780 obf: bootstrap.sm._dak
    field_249: boolean;
    // 780 obf: bootstrap.sm._dal
    field_250: number;
    // 780 obf: bootstrap.sm._dam
    field_251: boolean;
    // 780 obf: bootstrap.sm._dao
    field_252: boolean;
    // 780 obf: bootstrap.sm._daq
    field_253: number;
    // 780 obf: bootstrap.sm._dar
    field_254: number;
    // 780 obf: bootstrap.sm._das
    field_255: number;
    // 780 obf: bootstrap.sm._dat
    field_256: number;
    // 780 obf: bootstrap.sm._daw
    field_257!: number;
    // 780 obf: bootstrap.sm._dba
    field_258!: number;
    // 780 obf: bootstrap.sm._dbb
    field_259!: number;
    // 780 obf: bootstrap.sm._dbc
    field_260!: number;
    // 780 obf: bootstrap.sm._dbd
    field_261!: number;
    // 780 obf: bootstrap.sm._dbf
    field_262!: number;
    // 780 obf: bootstrap.sm._dbg
    field_263!: number;

    // 780 obf: bootstrap.sm.<init>
    constructor(arg0: Packet | null);
    // 780 obf: bootstrap.sm.<init>
    constructor(arg0?: Packet | null) {
        if (arg0 === undefined) {
            throw new Error('695 ');
        }
        this.size = 64;
        this.field_202 = -1;

        this.field_204 = -1;
        this.field_205 = -1;
        this.field_206 = -1;
        this.field_207 = -1;
        this.field_208 = -1;
        this.field_209 = -1;
        this.field_210 = -1;
        this.field_211 = -1;
        this.field_212 = -1;
        this.field_213 = -1;
        this.field_214 = 0;

        this.field_216 = 0;
        this.field_217 = 0;
        this.field_218 = 0;
        this.field_219 = 0;
        this.field_220 = 0;
        this.field_221 = 0;
        this.field_222 = 0;
        this.field_223 = 0;
        this.field_224 = 0;
        this.field_225 = 0;
        this.field_226 = -1;
        this.field_227 = 0;
        this.field_228 = 0;
        this.field_229 = 0;
        this.field_230 = 0;
        this.field_231 = false;
        this.field_232 = false;
        this.field_233 = false;
        this.field_234 = false;
        this.field_235 = false;
        this.field_236 = 0;
        this.field_237 = 0;
        this.sunColour = 0;
        this.field_238 = 0;
        this.field_239 = 0;
        this.field_240 = 0;
        this.field_241 = 0;
        this.field_242 = field_4141;
        this.blendMode = field_4145;
        this.alphaMode = field_4138;
        this.field_243 = 255;
        this.field_244 = field_4179;
        this.field_245 = field_4179;
        this.method_130 = false;
        this.field_246 = 0;
        this.field_247 = 0;
        this.field_248 = 0;
        this.field_249 = false;
        this.field_250 = 0;
        this.field_251 = false;
        this.field_252 = false;
        this.field_253 = 0;
        this.field_254 = 0;
        this.field_255 = 0;
        this.field_256 = 0;

        if (arg0 !== null) {
            method_3933.call(this, arg0);
        }
    }

    // 780 obf: bootstrap.sm.getSize
    getSize(): number {
        return this.size;
    }

    // 780 obf: bootstrap.sm._dbi
    method_71(): number {
        return this.field_202;
    }

    // 780 obf: bootstrap.sm._dbj
    method_72(): unknown[] | undefined {
        return this.field_203?.slice(0);
    }

    // 780 obf: bootstrap.sm._dbk
    method_73(): number {
        return this.field_204;
    }

    // 780 obf: bootstrap.sm._dbl
    method_74(): number {
        return this.field_205;
    }

    // 780 obf: bootstrap.sm._dbn
    method_75(): number {
        return this.field_206;
    }

    // 780 obf: bootstrap.sm._dbo
    method_76(): number {
        return this.field_207;
    }

    // 780 obf: bootstrap.sm._dbq
    method_77(): number {
        return this.field_208;
    }

    // 780 obf: bootstrap.sm._dbs
    method_78(): number {
        return this.field_209;
    }

    // 780 obf: bootstrap.sm._dbu
    method_79(): number {
        return this.field_210;
    }

    // 780 obf: bootstrap.sm._dbv
    method_80(): number {
        return this.field_211;
    }

    // 780 obf: bootstrap.sm._dbw
    method_81(): number {
        return this.field_212;
    }

    // 780 obf: bootstrap.sm._dby
    method_82(): number {
        return this.field_213;
    }

    // 780 obf: bootstrap.sm._dbz
    method_83(): number {
        return this.field_214;
    }

    // 780 obf: bootstrap.sm._dca
    method_84(): number[] | undefined {
        return this.field_215?.slice(0);
    }

    // 780 obf: bootstrap.sm._dcb
    method_85(): number {
        return this.field_216;
    }

    // 780 obf: bootstrap.sm._dcd
    method_86(): number {
        return this.field_217;
    }

    // 780 obf: bootstrap.sm._dcf
    method_87(): number {
        return this.field_218;
    }

    // 780 obf: bootstrap.sm._dcg
    method_88(): number {
        return this.field_219;
    }

    // 780 obf: bootstrap.sm._dci
    method_89(): number {
        return this.field_220;
    }

    // 780 obf: bootstrap.sm._dck
    method_90(): number {
        return this.field_221;
    }

    // 780 obf: bootstrap.sm._dcm
    method_91(): number {
        return this.field_222;
    }

    // 780 obf: bootstrap.sm._dco
    method_92(): number {
        return this.field_223;
    }

    // 780 obf: bootstrap.sm._dcq
    method_93(): number {
        return this.field_224;
    }

    // 780 obf: bootstrap.sm._dcr
    method_94(): number {
        return this.field_225;
    }

    // 780 obf: bootstrap.sm._dcs
    method_95(): number {
        return this.field_226;
    }

    // 780 obf: bootstrap.sm._dcu
    method_96(): number {
        return this.field_227;
    }

    // 780 obf: bootstrap.sm._dcv
    method_97(): number {
        return this.field_228;
    }

    // 780 obf: bootstrap.sm._dcw
    method_98(): number {
        return this.field_229;
    }

    // 780 obf: bootstrap.sm._dcx
    method_99(): number {
        return this.field_230;
    }

    // 780 obf: bootstrap.sm._dcy
    method_100(): boolean {
        return this.field_231;
    }

    // 780 obf: bootstrap.sm._dcz
    method_101(): boolean {
        return this.field_232;
    }

    // 780 obf: bootstrap.sm._ddb
    method_102(): boolean {
        return this.field_233;
    }

    // 780 obf: bootstrap.sm._ddc
    method_103(): boolean {
        return this.field_234;
    }

    // 780 obf: bootstrap.sm._ddd
    method_104(): boolean {
        return this.field_235;
    }

    // 780 obf: bootstrap.sm._dde
    method_105(): number {
        return this.field_236;
    }

    // 780 obf: bootstrap.sm._ddg
    method_106(): number {
        return this.field_237;
    }

    // 780 obf: bootstrap.sm._ddh
    method_107(): number {
        return this.sunColour;
    }

    // 780 obf: bootstrap.sm._ddj
    method_108(): number {
        return this.field_238;
    }

    // 780 obf: bootstrap.sm._ddk
    method_109(): number {
        return this.field_239;
    }

    // 780 obf: bootstrap.sm._ddm
    method_110(): number {
        return this.field_240;
    }

    // 780 obf: bootstrap.sm._ddo
    method_111(): number {
        return this.field_241;
    }

    // 780 obf: bootstrap.sm._ddp
    method_112(): number {
        return this.field_242;
    }

    // 780 obf: bootstrap.sm._ddr
    method_113(): number {
        return this.blendMode;
    }

    // 780 obf: bootstrap.sm._ddt
    method_114(): number {
        return this.alphaMode;
    }

    // 780 obf: bootstrap.sm._ddv
    method_115(): number {
        return this.field_243;
    }

    // 780 obf: bootstrap.sm._ddx
    method_116(): number {
        return this.field_244;
    }

    // 780 obf: bootstrap.sm._ddz
    method_117(): number {
        return this.field_245;
    }

    // 780 obf: bootstrap.sm._deb
    method_118(): boolean {
        return this.method_130;
    }

    // 780 obf: bootstrap.sm._ded
    method_119(): number {
        return this.field_246;
    }

    // 780 obf: bootstrap.sm._deg
    method_120(): number {
        return this.field_247;
    }

    // 780 obf: bootstrap.sm._deh
    method_121(): number {
        return this.field_248;
    }

    // 780 obf: bootstrap.sm._dej
    method_122(): boolean {
        return this.field_249;
    }

    // 780 obf: bootstrap.sm._del
    method_123(): number {
        return this.field_250;
    }

    // 780 obf: bootstrap.sm._den
    method_124(): boolean {
        return this.field_251;
    }

    // 780 obf: bootstrap.sm._dep
    method_125(): boolean {
        return this.field_252;
    }

    // 780 obf: bootstrap.sm._deq
    method_126(): number {
        return this.field_253;
    }

    // 780 obf: bootstrap.sm._der
    method_127(): number {
        return this.field_254;
    }

    // 780 obf: bootstrap.sm._dev
    method_128(): number {
        return this.field_255;
    }

    // 780 obf: bootstrap.sm._dex
    method_129(): number {
        return this.field_256;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.sm.Q
method_3933 = function initializeClass11(this: class_155, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_4133) {
        this.size = 64;
    } else if (var1 === field_4134) {
        this.size = 128;
    } else if (var1 === field_4135) {
        this.size = 256;
    } else if (var1 === field_4136) {
        this.size = 512;
    } else if (var1 === field_4137) {
        this.size = 1024;
    } else {
        throw new Error('696 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_4156) !== 0) {
        this.field_202 = arg0.method_69();
        this.field_214 = arg0.g1();
    }
    if ((var2 & field_4168) !== 0) {
        this.field_203 = new Array<number>(6);
        this.field_215 = new Array<number>(6);
        for (let var3 = 0; var3 < 6; var3++) {
            this.field_203[var3] = arg0.method_69();
            this.field_215[var3] = arg0.g1();
        }
    }
    if ((var2 & field_4157) !== 0) {
        this.field_204 = arg0.method_69();
        this.field_216 = arg0.g1();
    }
    if ((var2 & field_4158) !== 0) {
        this.field_205 = arg0.method_69();
        this.field_217 = arg0.g1();
    }
    if ((var2 & field_4159) !== 0) {
        this.field_226 = arg0.method_69();
    }
    if ((var2 & field_4160) !== 0) {
        this.field_206 = arg0.method_69();
        this.field_218 = arg0.g1();
    }
    if ((var2 & field_4161) !== 0) {
        this.field_207 = arg0.method_69();
        this.field_257 = arg0.g1();
    }
    if ((var2 & field_4162) !== 0) {
        this.field_208 = arg0.method_69();
        this.field_258 = arg0.g1();
    }
    if ((var2 & field_4163) !== 0) {
        this.field_209 = arg0.method_69();
        this.field_259 = arg0.g1();
    }
    if ((var2 & field_4164) !== 0) {
        this.field_210 = arg0.method_69();
        this.field_260 = arg0.g1();
    }
    if ((var2 & field_4165) !== 0) {
        this.field_211 = arg0.method_69();
        this.field_261 = arg0.g1();
    }
    if ((var2 & field_4166) !== 0) {
        this.field_212 = arg0.method_69();
        this.field_262 = arg0.g1();
    }
    if ((var2 & field_4167) !== 0) {
        this.field_213 = arg0.method_69();
        this.field_263 = arg0.g1();
    }
    const var4 = arg0.g1();
    this.field_244 = var4 & 15;
    this.field_245 = (var4 >> 4) & 15;
    const var5 = arg0.g4();
    this.field_231 = (var5 & field_4169) !== 0;
    this.field_232 = (var5 & field_4170) !== 0;
    this.field_233 = (var5 & field_4171) !== 0;
    this.field_234 = (var5 & field_4172) !== 0;
    if ((var5 & field_4173) !== 0) {
        this.field_236 = arg0.method_20();
        this.field_237 = arg0.method_20();
    }
    if ((var5 & field_4174) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var5 & field_4175) !== 0) {
        this.field_238 = arg0.g4();
    }
    if ((var5 & field_4176) !== 0) {
        this.field_239 = arg0.g4();
    }
    if ((var5 & field_4177) !== 0) {
        this.field_240 = arg0.g4();
    }
    if ((var5 & field_4178) !== 0) {
        this.field_241 = arg0.g4();
    }
    this.field_235 = arg0.g1() === 1;
    this.field_242 = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_4139) {
        this.field_243 = arg0.g1();
    }
    const var6 = arg0.g1();
    if ((var6 & field_4183) !== 0) {
        this.field_227 = arg0.method_70();
    }
    if ((var6 & field_4184) !== 0) {
        this.field_228 = arg0.method_70();
    }
    if ((var6 & field_4185) !== 0) {
        this.field_229 = arg0.method_70();
    }
    if ((var6 & field_4186) !== 0) {
        this.field_230 = arg0.method_70();
    }
    if (arg0.g1() === 1) {
        this.method_130 = true;
        this.field_246 = arg0.method_70();
        this.field_247 = arg0.method_70();
        this.field_248 = arg0.g4s();
        this.field_255 = arg0.g1();
        this.field_249 = arg0.g1() === 1;
        this.field_250 = arg0.g1();
        this.field_251 = arg0.g1() === 1;
        this.field_252 = arg0.g1() === 1;
        this.field_253 = arg0.g1();
        this.field_254 = arg0.g1();
        this.field_256 = arg0.method_69();
    }
};
