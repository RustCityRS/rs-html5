import type { Isaac } from '../encryption/Isaac';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 789 mapped synthetic type
export type Int64Parts = {
    // 789 obf: bootstrap._hnq
    high: number;
    // 789 obf: bootstrap._hns
    low: number;
};

// 789 obf: bootstrap.bic

// Candidate method: _gfe = p2
// Candidate method: _iuu = p3
// Candidate method: _iuv = p4
// Candidate method: _ivb = pFloat
// Candidate method: _ive = pjstr
// Candidate method: _ivi = pArrayBuffer
// Candidate method: _ivl = psize2
// Candidate method: _ivq = g2
// Candidate method: _ivr = g2s
// Candidate method: _ivs = g3s
// Candidate method: _ivx = g5
// Candidate method: _iwa = gSmart1or2
// Candidate method: _iwd = gSmart1or2s
// Candidate method: _iwe = gSmart1or2null
// Candidate method: _iwf = gSmart1or2enc
// Candidate method: _iwg = checkSmart1or2enc
// Candidate method: _iwo = gFloatArray
// Candidate method: _iwu = gArrayBuffer
// Candidate method: _ixi = tinyKeyEncrypt
// Candidate method: _ixz = p2_alt1
// Candidate method: _iyb = p2_alt2
// Candidate method: _iyc = p2_alt3
// Candidate method: _iye = g2_alt1
// Candidate method: _iyf = g2_alt2
// Candidate method: _iyg = g2_alt3
// Candidate method: _iyi = g2s_alt1
// Candidate method: _iyj = g2s_alt2
// Candidate method: _iyl = g2s_alt3
// Candidate method: _iym = p3_alt1
// Candidate method: _iyn = p3_alt2
// Candidate method: _iyp = p3_alt3
// Candidate method: _iyq = g3_alt1
// Candidate method: _iys = g3_alt2
// Candidate method: _iyu = g3_alt3
// Candidate method: _iyv = g3_alt1s
// Candidate method: _iyx = g3_alt2s
// Candidate method: _iyz = g3_alt3s
// Candidate method: _iza = p4_alt1
// Candidate method: _izb = p4_alt2
// Candidate method: _izc = p4_alt3
// Candidate method: _izd = g4_alt1
// Candidate method: _izf = g4_alt2
// Candidate method: _izh = g4_alt3
// Candidate method: _izj = g4s_alt1
// Candidate method: _izl = g4s_alt2
// Candidate method: _izn = g4s_alt3
// Candidate method: _izy = pdata_alt1
// Candidate method: _izz = pdata_alt2
// Candidate method: _jaa = pdata_alt3
// Candidate method: _jab = gdata_alt1
// Candidate method: _jac = gdata_alt2
// Candidate method: _jae = gdata_alt3

// 789 obf: bootstrap.bic.b
const field_4479 = 0;
// 789 obf: bootstrap.bic.f
const field_4480 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 789 obf: bootstrap.bic
export class Packet {
    // 789 obf: bootstrap.bic._iuh
    pos: number;
    // 789 obf: bootstrap.bic._iuj
    private field_555: Isaac | undefined;
    // 789 obf: bootstrap.bic._ixc
    field_556!: number;

    // 789 obf: bootstrap.bic.data
    data: ArrayBuffer;
    // 789 obf: bootstrap.bic._iuf
    readonly field_554: Uint8Array;

    // 789 obf: bootstrap.bic.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('736 ');
            } else {
                this.data = arg1;
                this.field_554 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_554 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_555 = arg2;
    }

    // 789 obf: bootstrap.bic.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 789 obf: bootstrap.bic._iul
    method_275(): number {
        return this.data.byteLength - this.pos;
    }

    // 789 obf: bootstrap.bic._iun
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 789 obf: bootstrap.bic._iuo
    getPos(): number {
        return this.pos;
    }

    // 789 obf: bootstrap.bic.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 789 obf: bootstrap.bic._iup
    method_276(): Uint8Array {
        return this.field_554;
    }

    // 789 obf: bootstrap.bic._iur
    method_277(arg0: Isaac | undefined): void {
        this.field_555 = arg0;
    }

    // 789 obf: bootstrap.bic._ius
    method_278(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_554[var1 - arg0] = this.field_554[var1];
        }
        this.pos -= arg0;
    }

    // 789 obf: bootstrap.bic._gfd
    method_187(arg0: number): void {
        this.field_554[this.pos++] = arg0 & 255;
    }

    // 789 obf: bootstrap.bic._iut
    method_279(arg0: number): void {
        this.field_554[this.pos++] = (arg0 + this.field_555!.method_366()) & 255;
    }

    // 789 obf: bootstrap.bic._gfe
    method_186(arg0: number): void {
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
        this.field_554[this.pos++] = arg0 & 255;
    }

    // 789 obf: bootstrap.bic._iuu
    method_280(arg0: number): void {
        this.field_554[this.pos++] = (arg0 >> 16) & 255;
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
        this.field_554[this.pos++] = arg0 & 255;
    }

    // 789 obf: bootstrap.bic._iuv
    method_196(arg0: number): void {
        this.field_554[this.pos++] = (arg0 >> 24) & 255;
        this.field_554[this.pos++] = (arg0 >> 16) & 255;
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
        this.field_554[this.pos++] = arg0 & 255;
    }

    // 789 obf: bootstrap.bic._iux
    method_281(arg0: Int64Parts): void {
        this.method_196(arg0.high);
        this.method_196(arg0.low);
    }

    // 789 obf: bootstrap.bic._iuy
    method_282(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_187(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_186(arg0 + 32768);
            return;
        }
        throw new Error('737 ' + arg0);
    }

    // 789 obf: bootstrap.bic._iuz
    method_283(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_187(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_186(arg0 + 49152);
            return;
        }
        throw new Error('738 ' + arg0);
    }

    // 789 obf: bootstrap.bic._iva
    method_284(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('739 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_554[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 789 obf: bootstrap.bic._ivb
    method_285(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 789 obf: bootstrap.bic._ivd
    method_286(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('740 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 789 obf: bootstrap.bic._ive
    method_287(arg0: string, arg1?: unknown): void {
        if (arg1) {
            this.field_554[this.pos++] = field_4479;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_554[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_554[this.pos++] = 0;
    }

    // 789 obf: bootstrap.bic._ivg
    method_288(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_554[this.pos++] = (var2 >> 8) & 255;
            this.field_554[this.pos++] = var2 & 255;
        }
        this.field_554[this.pos++] = 0;
        this.field_554[this.pos++] = 0;
    }

    // 789 obf: bootstrap.bic._ivi
    method_289(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_554.set(var1, this.pos);
        this.pos += arg2;
    }

    // 789 obf: bootstrap.bic._ivj
    method_290(arg0: number): void {
        this.field_554[this.pos - arg0 - 1] = arg0;
    }

    // 789 obf: bootstrap.bic._ivl
    method_291(arg0: number): void {
        this.field_554[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_554[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 789 obf: bootstrap.bic._ivn
    g1(): number {
        return this.field_554[this.pos++];
    }

    // 789 obf: bootstrap.bic._ivp
    method_48(): number {
        const var1 = this.field_554[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._ivq
    method_46(): number {
        this.pos += 2;
        return (this.field_554[this.pos - 2] << 8) + this.field_554[this.pos - 1];
    }

    // 789 obf: bootstrap.bic._ivr
    method_292(): number {
        this.pos += 2;
        const var1 = (this.field_554[this.pos - 2] << 8) + this.field_554[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic.g3
    g3(): number {
        this.pos += 3;
        return (this.field_554[this.pos - 3] << 16) + (this.field_554[this.pos - 2] << 8) + this.field_554[this.pos - 1];
    }

    // 789 obf: bootstrap.bic._ivs
    method_293(): number {
        this.pos += 3;
        const var1 = (this.field_554[this.pos - 3] << 16) + (this.field_554[this.pos - 2] << 8) + this.field_554[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._ivt
    g4(): number {
        this.pos += 4;
        return (
            this.field_554[this.pos - 4] * field_4481 +
            (this.field_554[this.pos - 3] << 16) +
            (this.field_554[this.pos - 2] << 8) +
            this.field_554[this.pos - 1]
        );
    }

    // 789 obf: bootstrap.bic._ivv
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_554[this.pos - 4] * field_4481 +
            (this.field_554[this.pos - 3] << 16) +
            (this.field_554[this.pos - 2] << 8) +
            this.field_554[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._ivx
    method_294(): number {
        this.pos += 5;
        return (
            this.field_554[this.pos - 5] * field_4482 +
            this.field_554[this.pos - 4] * field_4481 +
            (this.field_554[this.pos - 3] << 16) +
            (this.field_554[this.pos - 2] << 8) +
            this.field_554[this.pos - 1]
        );
    }

    // 789 obf: bootstrap.bic._ivy
    method_295(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 789 obf: bootstrap.bic._iwa
    method_296(): number {
        const var1 = this.field_554[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_46() - 32768;
        }
    }

    // 789 obf: bootstrap.bic._iwb
    method_297(): boolean {
        const var1 = this.field_554[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.bic._iwd
    method_298(): number {
        const var1 = this.field_554[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_46() - 49152;
        }
    }

    // 789 obf: bootstrap.bic._iwe
    method_299(): number {
        const var1 = this.field_554[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_46() - 32769;
        }
    }

    // 789 obf: bootstrap.bic._iwf
    method_300(): number {
        const var1 = (this.field_554[this.pos++] - this.field_555!.method_366()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_554[this.pos++] - this.field_555!.method_366()) & 255);
    }

    // 789 obf: bootstrap.bic._iwg
    method_301(): boolean {
        const var1 = (this.field_554[this.pos] - this.field_555!.method_367()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.bic._iwi
    method_302(): number {
        if (this.field_554[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.method_46();
        }
    }

    // 789 obf: bootstrap.bic._iwj
    gSmart2or4null(): number {
        if (this.field_554[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        }
        const var1 = this.method_46();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._iwk
    method_303(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('741 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_554[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 789 obf: bootstrap.bic._iwm
    method_47(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 789 obf: bootstrap.bic._iwo
    method_304(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 789 obf: bootstrap.bic._iwq
    method_305(arg0?: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4479) {
                throw new Error('742 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_268(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 789 obf: bootstrap.bic._iwr
    method_306(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4479) {
                throw new Error('743 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_46() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_266(this.method_46()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 789 obf: bootstrap.bic._iwt
    method_307(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_555!.method_366()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_266(var3));
        }
        return var1;
    }

    // 789 obf: bootstrap.bic._iwu
    method_308(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 789 obf: bootstrap.bic._iww
    method_309(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_555!.method_366()) & 255;
        }
        this.pos += arg2;
    }

    // 789 obf: bootstrap.bic._iwy
    method_310(): number {
        return this.g1();
    }

    // 789 obf: bootstrap.bic._iwz
    method_311(): number {
        return this.method_46();
    }

    // 789 obf: bootstrap.bic._ixb
    method_312(): void {
        this.field_556 = this.pos * 8;
    }

    // 789 obf: bootstrap.bic._ixd
    method_313(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('744 ');
        }
        let var1 = this.field_556 >> 3;
        let var2 = 8 - (this.field_556 & 7);
        let var3 = 0;
        this.field_556 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_554[var1++] & field_4480[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_554[var1] & field_4480[var2];
        } else {
            var3 += (this.field_554[var1] >> (var2 - arg0)) & field_4480[arg0];
        }
        return var3;
    }

    // 789 obf: bootstrap.bic._ixf
    method_314(arg0: number): number {
        return arg0 * 8 - this.field_556;
    }

    // 789 obf: bootstrap.bic._ixg
    method_315(): void {
        this.pos = Math.floor((this.field_556 + 7) / 8);
    }

    // 789 obf: bootstrap.bic._ixh
    rsaEncrypt(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_554[var2] >> 4) & 15).toString(16);
            var1 += (this.field_554[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = (
            BigInt.method_271 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_271
        )(var3, arg0, arg1);
        let var5 = BigInt.method_272(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_186(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_187((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 789 obf: bootstrap.bic._ixi
    method_316(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_196(var4);
            this.method_196(var5);
        }
        this.pos = var1;
    }

    // 789 obf: bootstrap.bic._ixk
    method_317(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_196(var4);
            this.method_196(var5);
        }
        this.pos = var1;
    }

    // 789 obf: bootstrap.bic.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_554[var1]);
        }
    }

    // 789 obf: bootstrap.bic._ixm
    method_318(arg0: number): void {
        this.field_554[this.pos++] = (arg0 + 128) & 255;
    }

    // 789 obf: bootstrap.bic._ixn
    method_319(arg0: number): void {
        this.field_554[this.pos++] = (0 - arg0) & 255;
    }

    // 789 obf: bootstrap.bic._ixp
    method_320(arg0: number): void {
        this.field_554[this.pos++] = (128 - arg0) & 255;
    }

    // 789 obf: bootstrap.bic._ixq
    method_321(): number {
        return (this.field_554[this.pos++] - 128) & 255;
    }

    // 789 obf: bootstrap.bic._ixs
    method_322(): number {
        return (0 - this.field_554[this.pos++]) & 255;
    }

    // 789 obf: bootstrap.bic._ixu
    method_323(): number {
        return (128 - this.field_554[this.pos++]) & 255;
    }

    // 789 obf: bootstrap.bic._ixv
    method_324(): number {
        const var1 = (this.field_554[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._ixx
    method_325(): number {
        const var1 = (0 - this.field_554[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._ixy
    method_326(): number {
        const var1 = (128 - this.field_554[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._ixz
    method_327(arg0: number): void {
        this.field_554[this.pos++] = arg0 & 255;
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
    }

    // 789 obf: bootstrap.bic._iyb
    method_328(arg0: number): void {
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
        this.field_554[this.pos++] = (arg0 + 128) & 255;
    }

    // 789 obf: bootstrap.bic._iyc
    method_329(arg0: number): void {
        this.field_554[this.pos++] = (arg0 + 128) & 255;
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
    }

    // 789 obf: bootstrap.bic._iye
    method_330(): number {
        this.pos += 2;
        return (this.field_554[this.pos - 1] << 8) + this.field_554[this.pos - 2];
    }

    // 789 obf: bootstrap.bic._iyf
    method_331(): number {
        this.pos += 2;
        return (this.field_554[this.pos - 2] << 8) + ((this.field_554[this.pos - 1] - 128) & 255);
    }

    // 789 obf: bootstrap.bic._iyg
    method_332(): number {
        this.pos += 2;
        return (this.field_554[this.pos - 1] << 8) + ((this.field_554[this.pos - 2] - 128) & 255);
    }

    // 789 obf: bootstrap.bic._iyi
    method_333(): number {
        this.pos += 2;
        const var1 = (this.field_554[this.pos - 1] << 8) + this.field_554[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._iyj
    method_334(): number {
        this.pos += 2;
        const var1 = (this.field_554[this.pos - 2] << 8) + ((this.field_554[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._iyl
    method_335(): number {
        this.pos += 2;
        const var1 = (this.field_554[this.pos - 1] << 8) + ((this.field_554[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._iym
    method_336(arg0: number): void {
        this.field_554[this.pos++] = arg0 & 255;
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
        this.field_554[this.pos++] = (arg0 >> 16) & 255;
    }

    // 789 obf: bootstrap.bic._iyn
    method_337(arg0: number): void {
        this.field_554[this.pos++] = (arg0 >> 16) & 255;
        this.field_554[this.pos++] = arg0 & 255;
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
    }

    // 789 obf: bootstrap.bic._iyp
    method_338(arg0: number): void {
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
        this.field_554[this.pos++] = (arg0 >> 16) & 255;
        this.field_554[this.pos++] = arg0 & 255;
    }

    // 789 obf: bootstrap.bic._iyq
    method_339(): number {
        this.pos += 3;
        return (
            ((this.field_554[this.pos - 1] & 255) << 16) +
            ((this.field_554[this.pos - 2] & 255) << 8) +
            (this.field_554[this.pos - 3] & 255)
        );
    }

    // 789 obf: bootstrap.bic._iys
    method_340(): number {
        this.pos += 3;
        return (
            ((this.field_554[this.pos - 3] & 255) << 16) +
            ((this.field_554[this.pos - 1] & 255) << 8) +
            (this.field_554[this.pos - 2] & 255)
        );
    }

    // 789 obf: bootstrap.bic._iyu
    method_341(): number {
        this.pos += 3;
        return (
            ((this.field_554[this.pos - 2] & 255) << 16) +
            ((this.field_554[this.pos - 3] & 255) << 8) +
            (this.field_554[this.pos - 1] & 255)
        );
    }

    // 789 obf: bootstrap.bic._iyv
    method_342(): number {
        this.pos += 3;
        const var1 =
            ((this.field_554[this.pos - 1] & 255) << 16) +
            ((this.field_554[this.pos - 2] & 255) << 8) +
            (this.field_554[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._iyx
    method_343(): number {
        this.pos += 3;
        const var1 =
            ((this.field_554[this.pos - 3] & 255) << 16) +
            ((this.field_554[this.pos - 1] & 255) << 8) +
            (this.field_554[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._iyz
    method_344(): number {
        this.pos += 3;
        const var1 =
            ((this.field_554[this.pos - 2] & 255) << 16) +
            ((this.field_554[this.pos - 3] & 255) << 8) +
            (this.field_554[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._iza
    method_345(arg0: number): void {
        this.field_554[this.pos++] = arg0 & 255;
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
        this.field_554[this.pos++] = (arg0 >> 16) & 255;
        this.field_554[this.pos++] = (arg0 >> 24) & 255;
    }

    // 789 obf: bootstrap.bic._izb
    method_346(arg0: number): void {
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
        this.field_554[this.pos++] = arg0 & 255;
        this.field_554[this.pos++] = (arg0 >> 24) & 255;
        this.field_554[this.pos++] = (arg0 >> 16) & 255;
    }

    // 789 obf: bootstrap.bic._izc
    method_347(arg0: number): void {
        this.field_554[this.pos++] = (arg0 >> 16) & 255;
        this.field_554[this.pos++] = (arg0 >> 24) & 255;
        this.field_554[this.pos++] = arg0 & 255;
        this.field_554[this.pos++] = (arg0 >> 8) & 255;
    }

    // 789 obf: bootstrap.bic._izd
    method_348(): number {
        this.pos += 4;
        return (
            ((this.field_554[this.pos - 1] & 255) << 24) +
            ((this.field_554[this.pos - 2] & 255) << 16) +
            ((this.field_554[this.pos - 3] & 255) << 8) +
            (this.field_554[this.pos - 4] & 255)
        );
    }

    // 789 obf: bootstrap.bic._izf
    method_349(): number {
        this.pos += 4;
        return (
            ((this.field_554[this.pos - 2] & 255) << 24) +
            ((this.field_554[this.pos - 1] & 255) << 16) +
            ((this.field_554[this.pos - 4] & 255) << 8) +
            (this.field_554[this.pos - 3] & 255)
        );
    }

    // 789 obf: bootstrap.bic._izh
    method_350(): number {
        this.pos += 4;
        return (
            ((this.field_554[this.pos - 3] & 255) << 24) +
            ((this.field_554[this.pos - 4] & 255) << 16) +
            ((this.field_554[this.pos - 1] & 255) << 8) +
            (this.field_554[this.pos - 2] & 255)
        );
    }

    // 789 obf: bootstrap.bic._izj
    method_351(): number {
        this.pos += 4;
        const var1 =
            ((this.field_554[this.pos - 1] & 255) << 24) +
            ((this.field_554[this.pos - 2] & 255) << 16) +
            ((this.field_554[this.pos - 3] & 255) << 8) +
            (this.field_554[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._izl
    method_352(): number {
        this.pos += 4;
        const var1 =
            ((this.field_554[this.pos - 2] & 255) << 24) +
            ((this.field_554[this.pos - 1] & 255) << 16) +
            ((this.field_554[this.pos - 4] & 255) << 8) +
            (this.field_554[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._izn
    method_353(): number {
        this.pos += 4;
        const var1 =
            ((this.field_554[this.pos - 3] & 255) << 24) +
            ((this.field_554[this.pos - 4] & 255) << 16) +
            ((this.field_554[this.pos - 1] & 255) << 8) +
            (this.field_554[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.bic._izo
    method_354(arg0: Int64Parts): void {
        this.method_345(arg0.high);
        this.method_345(arg0.low);
    }

    // 789 obf: bootstrap.bic._izp
    method_355(arg0: Int64Parts): void {
        this.method_346(arg0.high);
        this.method_346(arg0.low);
    }

    // 789 obf: bootstrap.bic._izr
    method_356(arg0: Int64Parts): void {
        this.method_347(arg0.high);
        this.method_347(arg0.low);
    }

    // 789 obf: bootstrap.bic._izt
    method_357(): Int64Parts {
        return {
            high: this.method_348(),
            low: this.method_348()
        };
    }

    // 789 obf: bootstrap.bic._izv
    method_358(): Int64Parts {
        return {
            high: this.method_349(),
            low: this.method_349()
        };
    }

    // 789 obf: bootstrap.bic._izx
    method_359(): Int64Parts {
        return {
            high: this.method_350(),
            low: this.method_350()
        };
    }

    // 789 obf: bootstrap.bic._izy
    method_360(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_554[this.pos++] = var1[var2];
        }
    }

    // 789 obf: bootstrap.bic._izz
    method_361(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_554[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 789 obf: bootstrap.bic._jaa
    method_362(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_554[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 789 obf: bootstrap.bic._jab
    method_363(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_554[this.pos++];
        }
    }

    // 789 obf: bootstrap.bic._jac
    method_364(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_554[this.pos++] - 128) & 255;
        }
    }

    // 789 obf: bootstrap.bic._jae
    method_365(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_554[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
    // 789 obf: bootstrap.bic._jaf
    static readonly method_273: (
        arg0: {
            // 789 obf: bootstrap.length
            length: number;
        },
        arg1: unknown
    ) => number = (arg0, arg1: unknown): number => arg0.length + (arg1 ? 1 : 0) + 1;
    // 789 obf: bootstrap.bic._jag
    static readonly method_274: (arg0: {
        // 789 obf: bootstrap.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 789 obf: bootstrap.bic.e
const field_4481 = Math.pow(2, 24);
// 789 obf: bootstrap.bic.a
const field_4482 = Math.pow(2, 32);

// 789 obf: bootstrap.bic.c
