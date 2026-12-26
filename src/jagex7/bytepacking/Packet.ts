import type { Isaac } from '../encryption/Isaac';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 854 mapped synthetic type
export type Int64Parts = {
    // 854 obf: bootstrap._hta
    high: number;
    // 854 obf: bootstrap._htb
    low: number;
};

// 854 obf: bootstrap.bow

// 854 obf: bootstrap.bow
export type Packet = PacketImpl;

// Candidate method: _gib = p2
// Candidate method: _jdl = p3
// Candidate method: _jdn = p4
// Candidate method: _jdv = pFloat
// Candidate method: _jdy = pjstr
// Candidate method: _jee = psize2
// Candidate method: _jeh = g2
// Candidate method: _jej = g2s
// Candidate method: _jel = g3s
// Candidate method: _jep = g5
// Candidate method: _jer = g6
// Candidate method: _jeu = gSmart1or2
// Candidate method: _jex = gSmart1or2s
// Candidate method: _jey = gSmart1or2null
// Candidate method: _jez = gSmart1or2enc
// Candidate method: _jfa = checkSmart1or2enc
// Candidate method: _jfi = gFloatArray
// Candidate method: _jfo = gArrayBuffer
// Candidate method: _jfq = gdataenc
// Candidate method: _jge = tinyKeyEncrypt
// Candidate method: _jgv = p2_alt1
// Candidate method: _jgx = p2_alt2
// Candidate method: _jgy = p2_alt3
// Candidate method: _jgz = g2_alt1
// Candidate method: _jha = g2_alt2
// Candidate method: _jhc = g2_alt3
// Candidate method: _jhe = g2s_alt1
// Candidate method: _jhg = g2s_alt2
// Candidate method: _jhi = g2s_alt3
// Candidate method: _jhj = p3_alt1
// Candidate method: _jhl = p3_alt2
// Candidate method: _jhm = p3_alt3
// Candidate method: _jho = g3_alt1
// Candidate method: _jhp = g3_alt2
// Candidate method: _jhr = g3_alt3
// Candidate method: _jhs = g3_alt1s
// Candidate method: _jhu = g3_alt2s
// Candidate method: _jhw = g3_alt3s
// Candidate method: _jhx = p4_alt1
// Candidate method: _jhy = p4_alt2
// Candidate method: _jhz = p4_alt3
// Candidate method: _jia = g4_alt1
// Candidate method: _jic = g4_alt2
// Candidate method: _jid = g4_alt3
// Candidate method: _jie = g4s_alt1
// Candidate method: _jif = g4s_alt2
// Candidate method: _jih = g4s_alt3
// Candidate method: _jir = pdata_alt1
// Candidate method: _jit = pdata_alt2
// Candidate method: _jiv = pdata_alt3
// Candidate method: _jiw = gdata_alt1
// Candidate method: _jix = gdata_alt2
// Candidate method: _jiy = gdata_alt3

// 854 obf: bootstrap.bow.b
const field_4391 = 0;
// 854 obf: bootstrap.bow.h
const field_4392 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 854 obf: bootstrap.bow
class PacketImpl {
    // 854 obf: bootstrap.bow._jcx
    pos: number;
    // 854 obf: bootstrap.bow._jcy
    private field_302: Isaac | undefined;
    // 854 obf: bootstrap.bow._jfw
    field_303!: number;

    // 854 obf: bootstrap.bow.data
    data: ArrayBuffer;
    // 854 obf: bootstrap.bow._jcv
    readonly field_301: Uint8Array;

    // 854 obf: bootstrap.bow.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1308 ');
            } else {
                this.data = arg1;
                this.field_301 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_301 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_302 = arg2;
    }

    // 854 obf: bootstrap.bow.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 854 obf: bootstrap.bow._jcz
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 854 obf: bootstrap.bow._jda
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 854 obf: bootstrap.bow._jdc
    getPos(): number {
        return this.pos;
    }

    // 854 obf: bootstrap.bow.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 854 obf: bootstrap.bow._jde
    method_146(): Uint8Array {
        return this.field_301;
    }

    // 854 obf: bootstrap.bow._jdg
    method_147(arg0: Isaac | undefined): void {
        this.field_302 = arg0;
    }

    // 854 obf: bootstrap.bow._jdh
    method_148(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_301[var1 - arg0] = this.field_301[var1];
        }
        this.pos -= arg0;
    }

    // 854 obf: bootstrap.bow._ghz
    method_149(arg0: number): void {
        this.field_301[this.pos++] = arg0 & 255;
    }

    // 854 obf: bootstrap.bow._jdj
    method_150(arg0: number): void {
        this.field_301[this.pos++] = (arg0 + this.field_302!.method_235()) & 255;
    }

    // 854 obf: bootstrap.bow._gib
    method_151(arg0: number): void {
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
        this.field_301[this.pos++] = arg0 & 255;
    }

    // 854 obf: bootstrap.bow._jdl
    method_152(arg0: number): void {
        this.field_301[this.pos++] = (arg0 >> 16) & 255;
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
        this.field_301[this.pos++] = arg0 & 255;
    }

    // 854 obf: bootstrap.bow._jdn
    method_153(arg0: number): void {
        this.field_301[this.pos++] = (arg0 >> 24) & 255;
        this.field_301[this.pos++] = (arg0 >> 16) & 255;
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
        this.field_301[this.pos++] = arg0 & 255;
    }

    // 854 obf: bootstrap.bow._jdp
    method_154(arg0: Int64Parts): void {
        this.method_153(arg0.high);
        this.method_153(arg0.low);
    }

    // 854 obf: bootstrap.bow._jdq
    method_155(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_149(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_151(arg0 + 32768);
            return;
        }
        throw new Error('1309 ' + arg0);
    }

    // 854 obf: bootstrap.bow._jdr
    method_156(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_149(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_151(arg0 + 49152);
            return;
        }
        throw new Error('1310 ' + arg0);
    }

    // 854 obf: bootstrap.bow._jdt
    method_157(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1311 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_301[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 854 obf: bootstrap.bow._jdv
    method_61(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 854 obf: bootstrap.bow._jdx
    method_158(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('1312 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 854 obf: bootstrap.bow._jdy
    method_159(arg0: string, arg1?: unknown): void {
        if (arg1) {
            this.field_301[this.pos++] = field_4391;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_301[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_301[this.pos++] = 0;
    }

    // 854 obf: bootstrap.bow._jdz
    method_160(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_301[this.pos++] = (var2 >> 8) & 255;
            this.field_301[this.pos++] = var2 & 255;
        }
        this.field_301[this.pos++] = 0;
        this.field_301[this.pos++] = 0;
    }

    // 854 obf: bootstrap.bow._jeb
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_301.set(var1, this.pos);
        this.pos += arg2;
    }

    // 854 obf: bootstrap.bow._jec
    method_161(arg0: number): void {
        this.field_301[this.pos - arg0 - 1] = arg0;
    }

    // 854 obf: bootstrap.bow._jee
    method_162(arg0: number): void {
        this.field_301[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_301[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 854 obf: bootstrap.bow._jef
    g1(): number {
        return this.field_301[this.pos++];
    }

    // 854 obf: bootstrap.bow._jeg
    method_113(): number {
        const var1 = this.field_301[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jeh
    method_112(): number {
        this.pos += 2;
        return (this.field_301[this.pos - 2] << 8) + this.field_301[this.pos - 1];
    }

    // 854 obf: bootstrap.bow._jej
    method_163(): number {
        this.pos += 2;
        const var1 = (this.field_301[this.pos - 2] << 8) + this.field_301[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow.g3
    g3(): number {
        this.pos += 3;
        return (this.field_301[this.pos - 3] << 16) + (this.field_301[this.pos - 2] << 8) + this.field_301[this.pos - 1];
    }

    // 854 obf: bootstrap.bow._jel
    method_164(): number {
        this.pos += 3;
        const var1 = (this.field_301[this.pos - 3] << 16) + (this.field_301[this.pos - 2] << 8) + this.field_301[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jen
    g4(): number {
        this.pos += 4;
        return (
            this.field_301[this.pos - 4] * field_4393 +
            (this.field_301[this.pos - 3] << 16) +
            (this.field_301[this.pos - 2] << 8) +
            this.field_301[this.pos - 1]
        );
    }

    // 854 obf: bootstrap.bow._jeo
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_301[this.pos - 4] * field_4393 +
            (this.field_301[this.pos - 3] << 16) +
            (this.field_301[this.pos - 2] << 8) +
            this.field_301[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jep
    method_165(): number {
        this.pos += 5;
        return (
            this.field_301[this.pos - 5] * field_4394 +
            this.field_301[this.pos - 4] * field_4393 +
            (this.field_301[this.pos - 3] << 16) +
            (this.field_301[this.pos - 2] << 8) +
            this.field_301[this.pos - 1]
        );
    }

    // 854 obf: bootstrap.bow._jer
    method_166(): number {
        this.pos += 6;
        return (
            this.field_301[this.pos - 6] * field_4395 +
            this.field_301[this.pos - 5] * field_4394 +
            this.field_301[this.pos - 4] * field_4393 +
            (this.field_301[this.pos - 3] << 16) +
            (this.field_301[this.pos - 2] << 8) +
            this.field_301[this.pos - 1]
        );
    }

    // 854 obf: bootstrap.bow._jet
    method_114(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 854 obf: bootstrap.bow._jeu
    method_167(): number {
        const var1 = this.field_301[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_112() - 32768;
        }
    }

    // 854 obf: bootstrap.bow._jev
    method_168(): boolean {
        const var1 = this.field_301[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bow._jex
    method_83(): number {
        const var1 = this.field_301[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_112() - 49152;
        }
    }

    // 854 obf: bootstrap.bow._jey
    method_169(): number {
        const var1 = this.field_301[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_112() - 32769;
        }
    }

    // 854 obf: bootstrap.bow._jez
    method_170(): number {
        const var1 = (this.field_301[this.pos++] - this.field_302!.method_235()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_301[this.pos++] - this.field_302!.method_235()) & 255);
    }

    // 854 obf: bootstrap.bow._jfa
    method_171(): boolean {
        const var1 = (this.field_301[this.pos] - this.field_302!.method_236()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bow._jfc
    method_172(): number {
        if (this.field_301[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.method_112();
        }
    }

    // 854 obf: bootstrap.bow._jfe
    gSmart2or4null(): number {
        if (this.field_301[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        }
        const var1 = this.method_112();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jfg
    method_173(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1313 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_301[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 854 obf: bootstrap.bow._jfh
    method_20(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 854 obf: bootstrap.bow._jfi
    method_174(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            arg0[var2] = var1.getFloat32(this.pos);
            this.pos += 4;
        }
    }

    // 854 obf: bootstrap.bow._jfj
    method_111(arg0?: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4391) {
                throw new Error('1314 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_139(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 854 obf: bootstrap.bow._jfl
    method_175(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4391) {
                throw new Error('1315 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_112() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_137(this.method_112()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 854 obf: bootstrap.bow._jfm
    method_176(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_302!.method_235()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_137(var3));
        }
        return var1;
    }

    // 854 obf: bootstrap.bow._jfo
    method_177(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 854 obf: bootstrap.bow._jfq
    method_178(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_302!.method_235()) & 255;
        }
    }

    // 854 obf: bootstrap.bow._jfr
    method_179(): number {
        return this.g1();
    }

    // 854 obf: bootstrap.bow._jft
    method_180(): number {
        return this.method_112();
    }

    // 854 obf: bootstrap.bow._jfv
    method_181(): void {
        this.field_303 = this.pos * 8;
    }

    // 854 obf: bootstrap.bow._jfy
    method_182(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1316 ');
        }
        let var1 = this.field_303 >> 3;
        let var2 = 8 - (this.field_303 & 7);
        let var3 = 0;
        this.field_303 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_301[var1++] & field_4392[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_301[var1] & field_4392[var2];
        } else {
            var3 += (this.field_301[var1] >> (var2 - arg0)) & field_4392[arg0];
        }
        return var3;
    }

    // 854 obf: bootstrap.bow._jfz
    method_183(arg0: number): number {
        return arg0 * 8 - this.field_303;
    }

    // 854 obf: bootstrap.bow._jgb
    method_184(): void {
        this.pos = Math.floor((this.field_303 + 7) / 8);
    }

    // 854 obf: bootstrap.bow._jgc
    rsaEncrypt(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_301[var2] >> 4) & 15).toString(16);
            var1 += (this.field_301[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = (
            BigInt.method_142 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_142
        )(var3, arg0, arg1);
        let var5 = BigInt.method_143(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_151(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_149((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 854 obf: bootstrap.bow._jge
    method_185(arg0: number[], arg1: number, arg2: number): void {
        const var1 = this.pos;
        this.pos = arg1;
        const var2 = Math.floor((arg2 - arg1) / 8);
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = this.g4s();
            let var5 = this.g4s();
            let var6 = 0;
            const var7 = 0x9e3779b9;
            let var8 = 32;
            while (var8-- > 0) {
                var4 += (((var5 << 4) ^ (var5 >>> 5)) + var5) ^ (var6 + arg0[var6 & 3]);
                var6 += var7;
                var5 += (((var4 << 4) ^ (var4 >>> 5)) + var4) ^ (var6 + arg0[(var6 >>> 11) & 3]);
            }
            this.pos -= 8;
            this.method_153(var4);
            this.method_153(var5);
        }
        this.pos = var1;
    }

    // 854 obf: bootstrap.bow._jgg
    method_186(arg0: number[], arg1: number, arg2: number): void {
        const var1 = this.pos;
        this.pos = arg1;
        const var2 = Math.floor((arg2 - arg1) / 8);
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = this.g4s();
            let var5 = this.g4s();
            let var6 = 0xc6ef3720;
            const var7 = 0x9e3779b9;
            let var8 = 32;
            while (var8-- > 0) {
                var5 -= (((var4 << 4) ^ (var4 >>> 5)) + var4) ^ (var6 + arg0[(var6 >>> 11) & 3]);
                var6 -= var7;
                var4 -= (((var5 << 4) ^ (var5 >>> 5)) + var5) ^ (var6 + arg0[var6 & 3]);
            }
            this.pos -= 8;
            this.method_153(var4);
            this.method_153(var5);
        }
        this.pos = var1;
    }

    // 854 obf: bootstrap.bow.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_301[var1]);
        }
    }

    // 854 obf: bootstrap.bow._jgi
    method_187(arg0: number): void {
        this.field_301[this.pos++] = (arg0 + 128) & 255;
    }

    // 854 obf: bootstrap.bow._jgj
    method_188(arg0: number): void {
        this.field_301[this.pos++] = (0 - arg0) & 255;
    }

    // 854 obf: bootstrap.bow._jgk
    method_189(arg0: number): void {
        this.field_301[this.pos++] = (128 - arg0) & 255;
    }

    // 854 obf: bootstrap.bow._jgm
    method_190(): number {
        return (this.field_301[this.pos++] - 128) & 255;
    }

    // 854 obf: bootstrap.bow._jgo
    method_191(): number {
        return (0 - this.field_301[this.pos++]) & 255;
    }

    // 854 obf: bootstrap.bow._jgp
    method_192(): number {
        return (128 - this.field_301[this.pos++]) & 255;
    }

    // 854 obf: bootstrap.bow._jgq
    method_193(): number {
        const var1 = (this.field_301[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jgr
    method_194(): number {
        const var1 = (0 - this.field_301[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jgt
    method_195(): number {
        const var1 = (128 - this.field_301[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jgv
    method_196(arg0: number): void {
        this.field_301[this.pos++] = arg0 & 255;
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
    }

    // 854 obf: bootstrap.bow._jgx
    method_197(arg0: number): void {
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
        this.field_301[this.pos++] = (arg0 + 128) & 255;
    }

    // 854 obf: bootstrap.bow._jgy
    method_198(arg0: number): void {
        this.field_301[this.pos++] = (arg0 + 128) & 255;
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
    }

    // 854 obf: bootstrap.bow._jgz
    method_199(): number {
        this.pos += 2;
        return (this.field_301[this.pos - 1] << 8) + this.field_301[this.pos - 2];
    }

    // 854 obf: bootstrap.bow._jha
    method_200(): number {
        this.pos += 2;
        return (this.field_301[this.pos - 2] << 8) + ((this.field_301[this.pos - 1] - 128) & 255);
    }

    // 854 obf: bootstrap.bow._jhc
    method_201(): number {
        this.pos += 2;
        return (this.field_301[this.pos - 1] << 8) + ((this.field_301[this.pos - 2] - 128) & 255);
    }

    // 854 obf: bootstrap.bow._jhe
    method_202(): number {
        this.pos += 2;
        const var1 = (this.field_301[this.pos - 1] << 8) + this.field_301[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jhg
    method_203(): number {
        this.pos += 2;
        const var1 = (this.field_301[this.pos - 2] << 8) + ((this.field_301[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jhi
    method_204(): number {
        this.pos += 2;
        const var1 = (this.field_301[this.pos - 1] << 8) + ((this.field_301[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jhj
    method_205(arg0: number): void {
        this.field_301[this.pos++] = arg0 & 255;
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
        this.field_301[this.pos++] = (arg0 >> 16) & 255;
    }

    // 854 obf: bootstrap.bow._jhl
    method_206(arg0: number): void {
        this.field_301[this.pos++] = (arg0 >> 16) & 255;
        this.field_301[this.pos++] = arg0 & 255;
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
    }

    // 854 obf: bootstrap.bow._jhm
    method_207(arg0: number): void {
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
        this.field_301[this.pos++] = (arg0 >> 16) & 255;
        this.field_301[this.pos++] = arg0 & 255;
    }

    // 854 obf: bootstrap.bow._jho
    method_208(): number {
        this.pos += 3;
        return (
            ((this.field_301[this.pos - 1] & 255) << 16) +
            ((this.field_301[this.pos - 2] & 255) << 8) +
            (this.field_301[this.pos - 3] & 255)
        );
    }

    // 854 obf: bootstrap.bow._jhp
    method_209(): number {
        this.pos += 3;
        return (
            ((this.field_301[this.pos - 3] & 255) << 16) +
            ((this.field_301[this.pos - 1] & 255) << 8) +
            (this.field_301[this.pos - 2] & 255)
        );
    }

    // 854 obf: bootstrap.bow._jhr
    method_210(): number {
        this.pos += 3;
        return (
            ((this.field_301[this.pos - 2] & 255) << 16) +
            ((this.field_301[this.pos - 3] & 255) << 8) +
            (this.field_301[this.pos - 1] & 255)
        );
    }

    // 854 obf: bootstrap.bow._jhs
    method_211(): number {
        this.pos += 3;
        const var1 =
            ((this.field_301[this.pos - 1] & 255) << 16) +
            ((this.field_301[this.pos - 2] & 255) << 8) +
            (this.field_301[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jhu
    method_212(): number {
        this.pos += 3;
        const var1 =
            ((this.field_301[this.pos - 3] & 255) << 16) +
            ((this.field_301[this.pos - 1] & 255) << 8) +
            (this.field_301[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jhw
    method_213(): number {
        this.pos += 3;
        const var1 =
            ((this.field_301[this.pos - 2] & 255) << 16) +
            ((this.field_301[this.pos - 3] & 255) << 8) +
            (this.field_301[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jhx
    method_214(arg0: number): void {
        this.field_301[this.pos++] = arg0 & 255;
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
        this.field_301[this.pos++] = (arg0 >> 16) & 255;
        this.field_301[this.pos++] = (arg0 >> 24) & 255;
    }

    // 854 obf: bootstrap.bow._jhy
    method_215(arg0: number): void {
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
        this.field_301[this.pos++] = arg0 & 255;
        this.field_301[this.pos++] = (arg0 >> 24) & 255;
        this.field_301[this.pos++] = (arg0 >> 16) & 255;
    }

    // 854 obf: bootstrap.bow._jhz
    method_216(arg0: number): void {
        this.field_301[this.pos++] = (arg0 >> 16) & 255;
        this.field_301[this.pos++] = (arg0 >> 24) & 255;
        this.field_301[this.pos++] = arg0 & 255;
        this.field_301[this.pos++] = (arg0 >> 8) & 255;
    }

    // 854 obf: bootstrap.bow._jia
    method_217(): number {
        this.pos += 4;
        return (
            ((this.field_301[this.pos - 1] & 255) << 24) +
            ((this.field_301[this.pos - 2] & 255) << 16) +
            ((this.field_301[this.pos - 3] & 255) << 8) +
            (this.field_301[this.pos - 4] & 255)
        );
    }

    // 854 obf: bootstrap.bow._jic
    method_218(): number {
        this.pos += 4;
        return (
            ((this.field_301[this.pos - 2] & 255) << 24) +
            ((this.field_301[this.pos - 1] & 255) << 16) +
            ((this.field_301[this.pos - 4] & 255) << 8) +
            (this.field_301[this.pos - 3] & 255)
        );
    }

    // 854 obf: bootstrap.bow._jid
    method_219(): number {
        this.pos += 4;
        return (
            ((this.field_301[this.pos - 3] & 255) << 24) +
            ((this.field_301[this.pos - 4] & 255) << 16) +
            ((this.field_301[this.pos - 1] & 255) << 8) +
            (this.field_301[this.pos - 2] & 255)
        );
    }

    // 854 obf: bootstrap.bow._jie
    method_220(): number {
        this.pos += 4;
        const var1 =
            ((this.field_301[this.pos - 1] & 255) << 24) +
            ((this.field_301[this.pos - 2] & 255) << 16) +
            ((this.field_301[this.pos - 3] & 255) << 8) +
            (this.field_301[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jif
    method_221(): number {
        this.pos += 4;
        const var1 =
            ((this.field_301[this.pos - 2] & 255) << 24) +
            ((this.field_301[this.pos - 1] & 255) << 16) +
            ((this.field_301[this.pos - 4] & 255) << 8) +
            (this.field_301[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jih
    method_222(): number {
        this.pos += 4;
        const var1 =
            ((this.field_301[this.pos - 3] & 255) << 24) +
            ((this.field_301[this.pos - 4] & 255) << 16) +
            ((this.field_301[this.pos - 1] & 255) << 8) +
            (this.field_301[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.bow._jij
    method_223(arg0: Int64Parts): void {
        this.method_214(arg0.high);
        this.method_214(arg0.low);
    }

    // 854 obf: bootstrap.bow._jil
    method_224(arg0: Int64Parts): void {
        this.method_215(arg0.high);
        this.method_215(arg0.low);
    }

    // 854 obf: bootstrap.bow._jim
    method_225(arg0: Int64Parts): void {
        this.method_216(arg0.high);
        this.method_216(arg0.low);
    }

    // 854 obf: bootstrap.bow._jio
    method_226(): Int64Parts {
        return {
            high: this.method_217(),
            low: this.method_217()
        };
    }

    // 854 obf: bootstrap.bow._jip
    method_227(): Int64Parts {
        return {
            high: this.method_218(),
            low: this.method_218()
        };
    }

    // 854 obf: bootstrap.bow._jiq
    method_228(): Int64Parts {
        return {
            high: this.method_219(),
            low: this.method_219()
        };
    }

    // 854 obf: bootstrap.bow._jir
    method_229(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_301[this.pos++] = var1[var2];
        }
    }

    // 854 obf: bootstrap.bow._jit
    method_230(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_301[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 854 obf: bootstrap.bow._jiv
    method_231(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_301[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 854 obf: bootstrap.bow._jiw
    method_232(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_301[this.pos++];
        }
    }

    // 854 obf: bootstrap.bow._jix
    method_233(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_301[this.pos++] - 128) & 255;
        }
    }

    // 854 obf: bootstrap.bow._jiy
    method_234(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_301[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bow.g
const field_4393 = Math.pow(2, 24);
// 854 obf: bootstrap.bow.a
const field_4394 = Math.pow(2, 32);
// 854 obf: bootstrap.bow.c
const field_4395 = Math.pow(2, 40);

// 854 obf: bootstrap.bow.d
// 854 obf: bootstrap.bow
export const Packet = function method_4183(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
    return new PacketImpl(arg0, arg1, arg2);
} as ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => Packet) & {
    // 854 obf: bootstrap.bow._jiz
    method_144: (
        arg0: {
            // 854 obf: bootstrap.length
            length: number;
        },
        arg1: unknown
    ) => number;

    // 854 obf: bootstrap.bow._jja
    method_145: (arg0: {
        // 854 obf: bootstrap.length
        length: number;
    }) => number;
};

// 854 obf: bootstrap.bow._jiz
Packet.method_144 = (arg0, arg1: unknown): number => arg0.length + (arg1 ? 1 : 0) + 1;

// 854 obf: bootstrap.bow._jja
Packet.method_145 = (arg0): number => {
    return arg0.length * 2 + 2;
};
