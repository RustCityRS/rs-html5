import type { Isaac } from '../encryption/Isaac';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 831 mapped synthetic type
export type Int64Parts = {
    // 831 obf: bootstrap._hut
    high: number;
    // 831 obf: bootstrap._huv
    low: number;
};

// 831 obf: bootstrap.caz

// Candidate method: _gjz = p2
// Candidate method: _jfv = p3
// Candidate method: _jfw = p4
// Candidate method: _jge = pFloat
// Candidate method: _jgh = pjstr
// Candidate method: _jgl = psize2
// Candidate method: _jgp = g2
// Candidate method: _jgq = g2s
// Candidate method: _jgr = g3s
// Candidate method: _jgv = g5
// Candidate method: _jgx = g6
// Candidate method: _jhb = gSmart1or2
// Candidate method: _jhd = gSmart1or2s
// Candidate method: _jhe = gSmart1or2null
// Candidate method: _jhf = gSmart1or2enc
// Candidate method: _jhg = checkSmart1or2enc
// Candidate method: _jhm = gFloatArray
// Candidate method: _jhr = gArrayBuffer
// Candidate method: _jht = gdataenc
// Candidate method: _jii = tinyKeyEncrypt
// Candidate method: _jja = p2_alt1
// Candidate method: _jjc = p2_alt2
// Candidate method: _jje = p2_alt3
// Candidate method: _jjf = g2_alt1
// Candidate method: _jjg = g2_alt2
// Candidate method: _jji = g2_alt3
// Candidate method: _jjk = g2s_alt1
// Candidate method: _jjl = g2s_alt2
// Candidate method: _jjm = g2s_alt3
// Candidate method: _jjo = p3_alt1
// Candidate method: _jjq = p3_alt2
// Candidate method: _jjr = p3_alt3
// Candidate method: _jjs = g3_alt1
// Candidate method: _jju = g3_alt2
// Candidate method: _jjw = g3_alt3
// Candidate method: _jjx = g3_alt1s
// Candidate method: _jjz = g3_alt2s
// Candidate method: _jka = g3_alt3s
// Candidate method: _jkb = p4_alt1
// Candidate method: _jkc = p4_alt2
// Candidate method: _jke = p4_alt3
// Candidate method: _jkf = g4_alt1
// Candidate method: _jkg = g4_alt2
// Candidate method: _jki = g4_alt3
// Candidate method: _jkk = g4s_alt1
// Candidate method: _jkm = g4s_alt2
// Candidate method: _jko = g4s_alt3
// Candidate method: _jky = pdata_alt1
// Candidate method: _jla = pdata_alt2
// Candidate method: _jlb = pdata_alt3
// Candidate method: _jld = gdata_alt1
// Candidate method: _jle = gdata_alt2
// Candidate method: _jlf = gdata_alt3

// 831 obf: bootstrap.caz.b
const field_4597 = 0;
// 831 obf: bootstrap.caz.h
const field_4598 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 831 obf: bootstrap.caz
export class Packet {
    // 831 obf: bootstrap.caz._jff
    pos: number;
    // 831 obf: bootstrap.caz._jfh
    private field_878: Isaac | undefined;
    // 831 obf: bootstrap.caz._jia
    field_879!: number;

    // 831 obf: bootstrap.caz.data
    data: ArrayBuffer;
    // 831 obf: bootstrap.caz._jfe
    readonly field_877: Uint8Array;

    // 831 obf: bootstrap.caz.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('307 ');
            } else {
                this.data = arg1;
                this.field_877 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_877 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_878 = arg2;
    }

    // 831 obf: bootstrap.caz.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 831 obf: bootstrap.caz._jfi
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 831 obf: bootstrap.caz._jfk
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 831 obf: bootstrap.caz._jfm
    getPos(): number {
        return this.pos;
    }

    // 831 obf: bootstrap.caz.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 831 obf: bootstrap.caz._jfo
    method_207(): Uint8Array {
        return this.field_877;
    }

    // 831 obf: bootstrap.caz._jfq
    method_208(arg0: Isaac | undefined): void {
        this.field_878 = arg0;
    }

    // 831 obf: bootstrap.caz._jfr
    method_209(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_877[var1 - arg0] = this.field_877[var1];
        }
        this.pos -= arg0;
    }

    // 831 obf: bootstrap.caz._gjx
    method_210(arg0: number): void {
        this.field_877[this.pos++] = arg0 & 255;
    }

    // 831 obf: bootstrap.caz._jft
    method_211(arg0: number): void {
        this.field_877[this.pos++] = (arg0 + this.field_878!.method_302()) & 255;
    }

    // 831 obf: bootstrap.caz._gjz
    method_212(arg0: number): void {
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
        this.field_877[this.pos++] = arg0 & 255;
    }

    // 831 obf: bootstrap.caz._jfv
    method_213(arg0: number): void {
        this.field_877[this.pos++] = (arg0 >> 16) & 255;
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
        this.field_877[this.pos++] = arg0 & 255;
    }

    // 831 obf: bootstrap.caz._jfw
    method_214(arg0: number): void {
        this.field_877[this.pos++] = (arg0 >> 24) & 255;
        this.field_877[this.pos++] = (arg0 >> 16) & 255;
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
        this.field_877[this.pos++] = arg0 & 255;
    }

    // 831 obf: bootstrap.caz._jfx
    method_215(arg0: Int64Parts): void {
        this.method_214(arg0.high);
        this.method_214(arg0.low);
    }

    // 831 obf: bootstrap.caz._jfz
    method_216(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_210(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_212(arg0 + 32768);
            return;
        }
        throw new Error('308 ' + arg0);
    }

    // 831 obf: bootstrap.caz._jgb
    method_217(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_210(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_212(arg0 + 49152);
            return;
        }
        throw new Error('309 ' + arg0);
    }

    // 831 obf: bootstrap.caz._jgc
    method_218(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('310 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_877[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 831 obf: bootstrap.caz._jge
    method_219(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 831 obf: bootstrap.caz._jgg
    method_220(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('311 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 831 obf: bootstrap.caz._jgh
    method_221(arg0: string, arg1?: unknown): void {
        if (arg1) {
            this.field_877[this.pos++] = field_4597;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_877[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_877[this.pos++] = 0;
    }

    // 831 obf: bootstrap.caz._jgi
    method_222(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_877[this.pos++] = (var2 >> 8) & 255;
            this.field_877[this.pos++] = var2 & 255;
        }
        this.field_877[this.pos++] = 0;
        this.field_877[this.pos++] = 0;
    }

    // 831 obf: bootstrap.caz._jgj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_877.set(var1, this.pos);
        this.pos += arg2;
    }

    // 831 obf: bootstrap.caz._jgk
    method_223(arg0: number): void {
        this.field_877[this.pos - arg0 - 1] = arg0;
    }

    // 831 obf: bootstrap.caz._jgl
    method_224(arg0: number): void {
        this.field_877[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_877[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 831 obf: bootstrap.caz._jgn
    g1(): number {
        return this.field_877[this.pos++];
    }

    // 831 obf: bootstrap.caz._jgo
    method_225(): number {
        const var1 = this.field_877[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jgp
    method_226(): number {
        this.pos += 2;
        return (this.field_877[this.pos - 2] << 8) + this.field_877[this.pos - 1];
    }

    // 831 obf: bootstrap.caz._jgq
    method_227(): number {
        this.pos += 2;
        const var1 = (this.field_877[this.pos - 2] << 8) + this.field_877[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz.g3
    g3(): number {
        this.pos += 3;
        return (this.field_877[this.pos - 3] << 16) + (this.field_877[this.pos - 2] << 8) + this.field_877[this.pos - 1];
    }

    // 831 obf: bootstrap.caz._jgr
    method_228(): number {
        this.pos += 3;
        const var1 = (this.field_877[this.pos - 3] << 16) + (this.field_877[this.pos - 2] << 8) + this.field_877[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jgs
    g4(): number {
        this.pos += 4;
        return (
            this.field_877[this.pos - 4] * field_4599 +
            (this.field_877[this.pos - 3] << 16) +
            (this.field_877[this.pos - 2] << 8) +
            this.field_877[this.pos - 1]
        );
    }

    // 831 obf: bootstrap.caz._jgt
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_877[this.pos - 4] * field_4599 +
            (this.field_877[this.pos - 3] << 16) +
            (this.field_877[this.pos - 2] << 8) +
            this.field_877[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jgv
    method_229(): number {
        this.pos += 5;
        return (
            this.field_877[this.pos - 5] * field_4600 +
            this.field_877[this.pos - 4] * field_4599 +
            (this.field_877[this.pos - 3] << 16) +
            (this.field_877[this.pos - 2] << 8) +
            this.field_877[this.pos - 1]
        );
    }

    // 831 obf: bootstrap.caz._jgx
    method_230(): number {
        this.pos += 6;
        return (
            this.field_877[this.pos - 6] * field_4601 +
            this.field_877[this.pos - 5] * field_4600 +
            this.field_877[this.pos - 4] * field_4599 +
            (this.field_877[this.pos - 3] << 16) +
            (this.field_877[this.pos - 2] << 8) +
            this.field_877[this.pos - 1]
        );
    }

    // 831 obf: bootstrap.caz._jgz
    method_231(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 831 obf: bootstrap.caz._jhb
    method_232(): number {
        const var1 = this.field_877[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_226() - 32768;
        }
    }

    // 831 obf: bootstrap.caz._jhc
    method_233(): boolean {
        const var1 = this.field_877[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.caz._jhd
    method_234(): number {
        const var1 = this.field_877[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_226() - 49152;
        }
    }

    // 831 obf: bootstrap.caz._jhe
    method_235(): number {
        const var1 = this.field_877[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_226() - 32769;
        }
    }

    // 831 obf: bootstrap.caz._jhf
    method_236(): number {
        const var1 = (this.field_877[this.pos++] - this.field_878!.method_302()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_877[this.pos++] - this.field_878!.method_302()) & 255);
    }

    // 831 obf: bootstrap.caz._jhg
    method_237(): boolean {
        const var1 = (this.field_877[this.pos] - this.field_878!.method_303()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.caz._jhh
    method_238(): number {
        if (this.field_877[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.method_226();
        }
    }

    // 831 obf: bootstrap.caz._jhj
    gSmart2or4null(): number {
        if (this.field_877[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        }
        const var1 = this.method_226();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jhk
    method_239(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('312 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_877[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 831 obf: bootstrap.caz._jhl
    method_182(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 831 obf: bootstrap.caz._jhm
    method_240(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 831 obf: bootstrap.caz._jhn
    method_241(arg0?: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4597) {
                throw new Error('313 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_200(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 831 obf: bootstrap.caz._jhp
    method_242(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4597) {
                throw new Error('314 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_226() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_198(this.method_226()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 831 obf: bootstrap.caz._jhq
    method_243(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_878!.method_302()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_198(var3));
        }
        return var1;
    }

    // 831 obf: bootstrap.caz._jhr
    method_244(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 831 obf: bootstrap.caz._jht
    method_245(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_878!.method_302()) & 255;
        }
    }

    // 831 obf: bootstrap.caz._jhv
    method_246(): number {
        return this.g1();
    }

    // 831 obf: bootstrap.caz._jhx
    method_247(): number {
        return this.method_226();
    }

    // 831 obf: bootstrap.caz._jhz
    method_248(): void {
        this.field_879 = this.pos * 8;
    }

    // 831 obf: bootstrap.caz._jic
    method_249(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('315 ');
        }
        let var1 = this.field_879 >> 3;
        let var2 = 8 - (this.field_879 & 7);
        let var3 = 0;
        this.field_879 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_877[var1++] & field_4598[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_877[var1] & field_4598[var2];
        } else {
            var3 += (this.field_877[var1] >> (var2 - arg0)) & field_4598[arg0];
        }
        return var3;
    }

    // 831 obf: bootstrap.caz._jid
    method_250(arg0: number): number {
        return arg0 * 8 - this.field_879;
    }

    // 831 obf: bootstrap.caz._jif
    method_251(): void {
        this.pos = Math.floor((this.field_879 + 7) / 8);
    }

    // 831 obf: bootstrap.caz._jih
    rsaEncrypt(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_877[var2] >> 4) & 15).toString(16);
            var1 += (this.field_877[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = (
            BigInt.method_203 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_203
        )(var3, arg0, arg1);
        let var5 = BigInt.method_204(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_212(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_210((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 831 obf: bootstrap.caz._jii
    method_252(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_214(var4);
            this.method_214(var5);
        }
        this.pos = var1;
    }

    // 831 obf: bootstrap.caz._jij
    method_253(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_214(var4);
            this.method_214(var5);
        }
        this.pos = var1;
    }

    // 831 obf: bootstrap.caz.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_877[var1]);
        }
    }

    // 831 obf: bootstrap.caz._jil
    method_254(arg0: number): void {
        this.field_877[this.pos++] = (arg0 + 128) & 255;
    }

    // 831 obf: bootstrap.caz._jim
    method_255(arg0: number): void {
        this.field_877[this.pos++] = (0 - arg0) & 255;
    }

    // 831 obf: bootstrap.caz._jin
    method_256(arg0: number): void {
        this.field_877[this.pos++] = (128 - arg0) & 255;
    }

    // 831 obf: bootstrap.caz._jip
    method_257(): number {
        return (this.field_877[this.pos++] - 128) & 255;
    }

    // 831 obf: bootstrap.caz._jir
    method_258(): number {
        return (0 - this.field_877[this.pos++]) & 255;
    }

    // 831 obf: bootstrap.caz._jit
    method_259(): number {
        return (128 - this.field_877[this.pos++]) & 255;
    }

    // 831 obf: bootstrap.caz._jiu
    method_260(): number {
        const var1 = (this.field_877[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jiw
    method_261(): number {
        const var1 = (0 - this.field_877[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jiy
    method_262(): number {
        const var1 = (128 - this.field_877[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jja
    method_263(arg0: number): void {
        this.field_877[this.pos++] = arg0 & 255;
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: bootstrap.caz._jjc
    method_264(arg0: number): void {
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
        this.field_877[this.pos++] = (arg0 + 128) & 255;
    }

    // 831 obf: bootstrap.caz._jje
    method_265(arg0: number): void {
        this.field_877[this.pos++] = (arg0 + 128) & 255;
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: bootstrap.caz._jjf
    method_266(): number {
        this.pos += 2;
        return (this.field_877[this.pos - 1] << 8) + this.field_877[this.pos - 2];
    }

    // 831 obf: bootstrap.caz._jjg
    method_267(): number {
        this.pos += 2;
        return (this.field_877[this.pos - 2] << 8) + ((this.field_877[this.pos - 1] - 128) & 255);
    }

    // 831 obf: bootstrap.caz._jji
    method_268(): number {
        this.pos += 2;
        return (this.field_877[this.pos - 1] << 8) + ((this.field_877[this.pos - 2] - 128) & 255);
    }

    // 831 obf: bootstrap.caz._jjk
    method_269(): number {
        this.pos += 2;
        const var1 = (this.field_877[this.pos - 1] << 8) + this.field_877[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jjl
    method_270(): number {
        this.pos += 2;
        const var1 = (this.field_877[this.pos - 2] << 8) + ((this.field_877[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jjm
    method_271(): number {
        this.pos += 2;
        const var1 = (this.field_877[this.pos - 1] << 8) + ((this.field_877[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jjo
    method_272(arg0: number): void {
        this.field_877[this.pos++] = arg0 & 255;
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
        this.field_877[this.pos++] = (arg0 >> 16) & 255;
    }

    // 831 obf: bootstrap.caz._jjq
    method_273(arg0: number): void {
        this.field_877[this.pos++] = (arg0 >> 16) & 255;
        this.field_877[this.pos++] = arg0 & 255;
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: bootstrap.caz._jjr
    method_274(arg0: number): void {
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
        this.field_877[this.pos++] = (arg0 >> 16) & 255;
        this.field_877[this.pos++] = arg0 & 255;
    }

    // 831 obf: bootstrap.caz._jjs
    method_275(): number {
        this.pos += 3;
        return (
            ((this.field_877[this.pos - 1] & 255) << 16) +
            ((this.field_877[this.pos - 2] & 255) << 8) +
            (this.field_877[this.pos - 3] & 255)
        );
    }

    // 831 obf: bootstrap.caz._jju
    method_276(): number {
        this.pos += 3;
        return (
            ((this.field_877[this.pos - 3] & 255) << 16) +
            ((this.field_877[this.pos - 1] & 255) << 8) +
            (this.field_877[this.pos - 2] & 255)
        );
    }

    // 831 obf: bootstrap.caz._jjw
    method_277(): number {
        this.pos += 3;
        return (
            ((this.field_877[this.pos - 2] & 255) << 16) +
            ((this.field_877[this.pos - 3] & 255) << 8) +
            (this.field_877[this.pos - 1] & 255)
        );
    }

    // 831 obf: bootstrap.caz._jjx
    method_278(): number {
        this.pos += 3;
        const var1 =
            ((this.field_877[this.pos - 1] & 255) << 16) +
            ((this.field_877[this.pos - 2] & 255) << 8) +
            (this.field_877[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jjz
    method_279(): number {
        this.pos += 3;
        const var1 =
            ((this.field_877[this.pos - 3] & 255) << 16) +
            ((this.field_877[this.pos - 1] & 255) << 8) +
            (this.field_877[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jka
    method_280(): number {
        this.pos += 3;
        const var1 =
            ((this.field_877[this.pos - 2] & 255) << 16) +
            ((this.field_877[this.pos - 3] & 255) << 8) +
            (this.field_877[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jkb
    method_281(arg0: number): void {
        this.field_877[this.pos++] = arg0 & 255;
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
        this.field_877[this.pos++] = (arg0 >> 16) & 255;
        this.field_877[this.pos++] = (arg0 >> 24) & 255;
    }

    // 831 obf: bootstrap.caz._jkc
    method_282(arg0: number): void {
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
        this.field_877[this.pos++] = arg0 & 255;
        this.field_877[this.pos++] = (arg0 >> 24) & 255;
        this.field_877[this.pos++] = (arg0 >> 16) & 255;
    }

    // 831 obf: bootstrap.caz._jke
    method_283(arg0: number): void {
        this.field_877[this.pos++] = (arg0 >> 16) & 255;
        this.field_877[this.pos++] = (arg0 >> 24) & 255;
        this.field_877[this.pos++] = arg0 & 255;
        this.field_877[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: bootstrap.caz._jkf
    method_284(): number {
        this.pos += 4;
        return (
            ((this.field_877[this.pos - 1] & 255) << 24) +
            ((this.field_877[this.pos - 2] & 255) << 16) +
            ((this.field_877[this.pos - 3] & 255) << 8) +
            (this.field_877[this.pos - 4] & 255)
        );
    }

    // 831 obf: bootstrap.caz._jkg
    method_285(): number {
        this.pos += 4;
        return (
            ((this.field_877[this.pos - 2] & 255) << 24) +
            ((this.field_877[this.pos - 1] & 255) << 16) +
            ((this.field_877[this.pos - 4] & 255) << 8) +
            (this.field_877[this.pos - 3] & 255)
        );
    }

    // 831 obf: bootstrap.caz._jki
    method_286(): number {
        this.pos += 4;
        return (
            ((this.field_877[this.pos - 3] & 255) << 24) +
            ((this.field_877[this.pos - 4] & 255) << 16) +
            ((this.field_877[this.pos - 1] & 255) << 8) +
            (this.field_877[this.pos - 2] & 255)
        );
    }

    // 831 obf: bootstrap.caz._jkk
    method_287(): number {
        this.pos += 4;
        const var1 =
            ((this.field_877[this.pos - 1] & 255) << 24) +
            ((this.field_877[this.pos - 2] & 255) << 16) +
            ((this.field_877[this.pos - 3] & 255) << 8) +
            (this.field_877[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jkm
    method_288(): number {
        this.pos += 4;
        const var1 =
            ((this.field_877[this.pos - 2] & 255) << 24) +
            ((this.field_877[this.pos - 1] & 255) << 16) +
            ((this.field_877[this.pos - 4] & 255) << 8) +
            (this.field_877[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jko
    method_289(): number {
        this.pos += 4;
        const var1 =
            ((this.field_877[this.pos - 3] & 255) << 24) +
            ((this.field_877[this.pos - 4] & 255) << 16) +
            ((this.field_877[this.pos - 1] & 255) << 8) +
            (this.field_877[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.caz._jkq
    method_290(arg0: Int64Parts): void {
        this.method_281(arg0.high);
        this.method_281(arg0.low);
    }

    // 831 obf: bootstrap.caz._jks
    method_291(arg0: Int64Parts): void {
        this.method_282(arg0.high);
        this.method_282(arg0.low);
    }

    // 831 obf: bootstrap.caz._jkt
    method_292(arg0: Int64Parts): void {
        this.method_283(arg0.high);
        this.method_283(arg0.low);
    }

    // 831 obf: bootstrap.caz._jku
    method_293(): Int64Parts {
        return {
            high: this.method_284(),
            low: this.method_284()
        };
    }

    // 831 obf: bootstrap.caz._jkv
    method_294(): Int64Parts {
        return {
            high: this.method_285(),
            low: this.method_285()
        };
    }

    // 831 obf: bootstrap.caz._jkw
    method_295(): Int64Parts {
        return {
            high: this.method_286(),
            low: this.method_286()
        };
    }

    // 831 obf: bootstrap.caz._jky
    method_296(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_877[this.pos++] = var1[var2];
        }
    }

    // 831 obf: bootstrap.caz._jla
    method_297(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_877[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 831 obf: bootstrap.caz._jlb
    method_298(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_877[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 831 obf: bootstrap.caz._jld
    method_299(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_877[this.pos++];
        }
    }

    // 831 obf: bootstrap.caz._jle
    method_300(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_877[this.pos++] - 128) & 255;
        }
    }

    // 831 obf: bootstrap.caz._jlf
    method_301(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_877[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
    // 831 obf: bootstrap.caz._jlh
    static readonly method_205: (
        arg0: {
            // 831 obf: bootstrap.length
            length: number;
        },
        arg1: unknown
    ) => number = (arg0, arg1: unknown): number => arg0.length + (arg1 ? 1 : 0) + 1;
    // 831 obf: bootstrap.caz._jlj
    static readonly method_206: (arg0: {
        // 831 obf: bootstrap.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 831 obf: bootstrap.caz.g
const field_4599 = Math.pow(2, 24);
// 831 obf: bootstrap.caz.a
const field_4600 = Math.pow(2, 32);
// 831 obf: bootstrap.caz.c
const field_4601 = Math.pow(2, 40);

// 831 obf: bootstrap.caz.d
