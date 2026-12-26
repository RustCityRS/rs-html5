import type { Isaac } from '../encryption/Isaac';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 783 mapped synthetic type
export type Int64Parts = {
    // 783 obf: bootstrap._hlc
    high: number;
    // 783 obf: bootstrap._hle
    low: number;
};

// 783 obf: bootstrap.bep

// Candidate method: _gbz = p2
// Candidate method: _isi = p3
// Candidate method: _isk = p4
// Candidate method: _isq = pFloat
// Candidate method: _ist = pjstr
// Candidate method: _isw = pArrayBuffer
// Candidate method: _isz = psize2
// Candidate method: _itd = g2
// Candidate method: _ite = g2s
// Candidate method: _itf = g3s
// Candidate method: _itl = g5
// Candidate method: _itp = gSmart1or2
// Candidate method: _its = gSmart1or2s
// Candidate method: _itt = gSmart1or2null
// Candidate method: _itv = gSmart1or2enc
// Candidate method: _itw = checkSmart1or2enc
// Candidate method: _iud = gFloatArray
// Candidate method: _iuk = gArrayBuffer
// Candidate method: _iuz = tinyKeyEncrypt
// Candidate method: _ivt = p2_alt1
// Candidate method: _ivu = p2_alt2
// Candidate method: _ivw = p2_alt3
// Candidate method: _ivx = g2_alt1
// Candidate method: _ivz = g2_alt2
// Candidate method: _iwb = g2_alt3
// Candidate method: _iwc = g2s_alt1
// Candidate method: _iwd = g2s_alt2
// Candidate method: _iwe = g2s_alt3
// Candidate method: _iwf = p3_alt1
// Candidate method: _iwh = p3_alt2
// Candidate method: _iwi = p3_alt3
// Candidate method: _iwk = g3_alt1
// Candidate method: _iwl = g3_alt2
// Candidate method: _iwm = g3_alt3
// Candidate method: _iwn = g3_alt1s
// Candidate method: _iwp = g3_alt2s
// Candidate method: _iwr = g3_alt3s
// Candidate method: _iws = p4_alt1
// Candidate method: _iwu = p4_alt2
// Candidate method: _iww = p4_alt3
// Candidate method: _iwy = g4_alt1
// Candidate method: _iwz = g4_alt2
// Candidate method: _ixa = g4_alt3
// Candidate method: _ixb = g4s_alt1
// Candidate method: _ixd = g4s_alt2
// Candidate method: _ixe = g4s_alt3
// Candidate method: _ixq = pdata_alt1
// Candidate method: _ixs = pdata_alt2
// Candidate method: _ixt = pdata_alt3
// Candidate method: _ixu = gdata_alt1
// Candidate method: _ixw = gdata_alt2
// Candidate method: _ixy = gdata_alt3

// 783 obf: bootstrap.bep.b
const field_4365 = 0;
// 783 obf: bootstrap.bep.f
const field_4366 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 783 obf: bootstrap.bep
export class Packet {
    // 783 obf: bootstrap.bep._irx
    pos: number;
    // 783 obf: bootstrap.bep._iry
    private field_590: Isaac | undefined;
    // 783 obf: bootstrap.bep._iur
    field_591!: number;

    // 783 obf: bootstrap.bep.data
    data: ArrayBuffer;
    // 783 obf: bootstrap.bep._irw
    readonly field_589: Uint8Array;

    // 783 obf: bootstrap.bep.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1198 ');
            } else {
                this.data = arg1;
                this.field_589 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_589 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_590 = arg2;
    }

    // 783 obf: bootstrap.bep.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 783 obf: bootstrap.bep._isa
    method_435(): number {
        return this.data.byteLength - this.pos;
    }

    // 783 obf: bootstrap.bep._isb
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 783 obf: bootstrap.bep._isc
    getPos(): number {
        return this.pos;
    }

    // 783 obf: bootstrap.bep.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 783 obf: bootstrap.bep._isd
    method_451(): Uint8Array {
        return this.field_589;
    }

    // 783 obf: bootstrap.bep._isf
    method_452(arg0: Isaac | undefined): void {
        this.field_590 = arg0;
    }

    // 783 obf: bootstrap.bep._isg
    method_453(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_589[var1 - arg0] = this.field_589[var1];
        }
        this.pos -= arg0;
    }

    // 783 obf: bootstrap.bep._gby
    method_454(arg0: number): void {
        this.field_589[this.pos++] = arg0 & 255;
    }

    // 783 obf: bootstrap.bep._ish
    method_455(arg0: number): void {
        this.field_589[this.pos++] = (arg0 + this.field_590!.method_543()) & 255;
    }

    // 783 obf: bootstrap.bep._gbz
    method_456(arg0: number): void {
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
        this.field_589[this.pos++] = arg0 & 255;
    }

    // 783 obf: bootstrap.bep._isi
    method_457(arg0: number): void {
        this.field_589[this.pos++] = (arg0 >> 16) & 255;
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
        this.field_589[this.pos++] = arg0 & 255;
    }

    // 783 obf: bootstrap.bep._isk
    method_458(arg0: number): void {
        this.field_589[this.pos++] = (arg0 >> 24) & 255;
        this.field_589[this.pos++] = (arg0 >> 16) & 255;
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
        this.field_589[this.pos++] = arg0 & 255;
    }

    // 783 obf: bootstrap.bep._isl
    method_459(arg0: Int64Parts): void {
        this.method_458(arg0.high);
        this.method_458(arg0.low);
    }

    // 783 obf: bootstrap.bep._ism
    method_460(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_454(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_456(arg0 + 32768);
            return;
        }
        throw new Error('1199 ' + arg0);
    }

    // 783 obf: bootstrap.bep._iso
    method_461(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_454(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_456(arg0 + 49152);
            return;
        }
        throw new Error('1200 ' + arg0);
    }

    // 783 obf: bootstrap.bep._isp
    method_462(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1201 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_589[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 783 obf: bootstrap.bep._isq
    method_463(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 783 obf: bootstrap.bep._iss
    method_464(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('1202 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 783 obf: bootstrap.bep._ist
    method_465(arg0: string, arg1?: unknown): void {
        if (arg1) {
            this.field_589[this.pos++] = field_4365;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_589[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_589[this.pos++] = 0;
    }

    // 783 obf: bootstrap.bep._isu
    method_466(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_589[this.pos++] = (var2 >> 8) & 255;
            this.field_589[this.pos++] = var2 & 255;
        }
        this.field_589[this.pos++] = 0;
        this.field_589[this.pos++] = 0;
    }

    // 783 obf: bootstrap.bep._isw
    method_467(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_589.set(var1, this.pos);
        this.pos += arg2;
    }

    // 783 obf: bootstrap.bep._isy
    method_468(arg0: number): void {
        this.field_589[this.pos - arg0 - 1] = arg0;
    }

    // 783 obf: bootstrap.bep._isz
    method_469(arg0: number): void {
        this.field_589[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_589[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 783 obf: bootstrap.bep._itb
    g1(): number {
        return this.field_589[this.pos++];
    }

    // 783 obf: bootstrap.bep._itc
    method_189(): number {
        const var1 = this.field_589[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._itd
    method_171(): number {
        this.pos += 2;
        return (this.field_589[this.pos - 2] << 8) + this.field_589[this.pos - 1];
    }

    // 783 obf: bootstrap.bep._ite
    method_188(): number {
        this.pos += 2;
        const var1 = (this.field_589[this.pos - 2] << 8) + this.field_589[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep.g3
    g3(): number {
        this.pos += 3;
        return (this.field_589[this.pos - 3] << 16) + (this.field_589[this.pos - 2] << 8) + this.field_589[this.pos - 1];
    }

    // 783 obf: bootstrap.bep._itf
    method_470(): number {
        this.pos += 3;
        const var1 = (this.field_589[this.pos - 3] << 16) + (this.field_589[this.pos - 2] << 8) + this.field_589[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._ith
    g4(): number {
        this.pos += 4;
        return (
            this.field_589[this.pos - 4] * field_4367 +
            (this.field_589[this.pos - 3] << 16) +
            (this.field_589[this.pos - 2] << 8) +
            this.field_589[this.pos - 1]
        );
    }

    // 783 obf: bootstrap.bep._itj
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_589[this.pos - 4] * field_4367 +
            (this.field_589[this.pos - 3] << 16) +
            (this.field_589[this.pos - 2] << 8) +
            this.field_589[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._itl
    method_471(): number {
        this.pos += 5;
        return (
            this.field_589[this.pos - 5] * field_4368 +
            this.field_589[this.pos - 4] * field_4367 +
            (this.field_589[this.pos - 3] << 16) +
            (this.field_589[this.pos - 2] << 8) +
            this.field_589[this.pos - 1]
        );
    }

    // 783 obf: bootstrap.bep._itn
    method_472(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 783 obf: bootstrap.bep._itp
    method_473(): number {
        const var1 = this.field_589[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_171() - 32768;
        }
    }

    // 783 obf: bootstrap.bep._itr
    method_474(): boolean {
        const var1 = this.field_589[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bep._its
    method_475(): number {
        const var1 = this.field_589[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_171() - 49152;
        }
    }

    // 783 obf: bootstrap.bep._itt
    method_476(): number {
        const var1 = this.field_589[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_171() - 32769;
        }
    }

    // 783 obf: bootstrap.bep._itv
    method_477(): number {
        const var1 = (this.field_589[this.pos++] - this.field_590!.method_543()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_589[this.pos++] - this.field_590!.method_543()) & 255);
    }

    // 783 obf: bootstrap.bep._itw
    method_478(): boolean {
        const var1 = (this.field_589[this.pos] - this.field_590!.method_544()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bep._ity
    method_479(): number {
        if (this.field_589[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.method_171();
        }
    }

    // 783 obf: bootstrap.bep._iua
    gSmart2or4null(): number {
        if (this.field_589[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        }
        const var1 = this.method_171();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._iub
    method_480(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1203 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_589[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 783 obf: bootstrap.bep._iuc
    method_481(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 783 obf: bootstrap.bep._iud
    method_482(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 783 obf: bootstrap.bep._iuf
    method_190(arg0?: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4365) {
                throw new Error('1204 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_444(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 783 obf: bootstrap.bep._iug
    method_483(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4365) {
                throw new Error('1205 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_171() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_442(this.method_171()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 783 obf: bootstrap.bep._iui
    method_484(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_590!.method_543()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_442(var3));
        }
        return var1;
    }

    // 783 obf: bootstrap.bep._iuk
    method_485(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 783 obf: bootstrap.bep._ium
    method_486(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_590!.method_543()) & 255;
        }
        this.pos += arg2;
    }

    // 783 obf: bootstrap.bep._iun
    method_487(): number {
        return this.g1();
    }

    // 783 obf: bootstrap.bep._iup
    method_488(): number {
        return this.method_171();
    }

    // 783 obf: bootstrap.bep._iuq
    method_489(): void {
        this.field_591 = this.pos * 8;
    }

    // 783 obf: bootstrap.bep._ius
    method_490(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1206 ');
        }
        let var1 = this.field_591 >> 3;
        let var2 = 8 - (this.field_591 & 7);
        let var3 = 0;
        this.field_591 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_589[var1++] & field_4366[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_589[var1] & field_4366[var2];
        } else {
            var3 += (this.field_589[var1] >> (var2 - arg0)) & field_4366[arg0];
        }
        return var3;
    }

    // 783 obf: bootstrap.bep._iuu
    method_491(arg0: number): number {
        return arg0 * 8 - this.field_591;
    }

    // 783 obf: bootstrap.bep._iuw
    method_492(): void {
        this.pos = Math.floor((this.field_591 + 7) / 8);
    }

    // 783 obf: bootstrap.bep._iuy
    rsaEncrypt(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_589[var2] >> 4) & 15).toString(16);
            var1 += (this.field_589[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = (
            BigInt.method_447 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_447
        )(var3, arg0, arg1);
        let var5 = BigInt.method_448(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_456(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_454((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 783 obf: bootstrap.bep._iuz
    method_493(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_458(var4);
            this.method_458(var5);
        }
        this.pos = var1;
    }

    // 783 obf: bootstrap.bep._ivb
    method_494(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_458(var4);
            this.method_458(var5);
        }
        this.pos = var1;
    }

    // 783 obf: bootstrap.bep.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_589[var1]);
        }
    }

    // 783 obf: bootstrap.bep._ivd
    method_495(arg0: number): void {
        this.field_589[this.pos++] = (arg0 + 128) & 255;
    }

    // 783 obf: bootstrap.bep._ivf
    method_496(arg0: number): void {
        this.field_589[this.pos++] = (0 - arg0) & 255;
    }

    // 783 obf: bootstrap.bep._ivh
    method_497(arg0: number): void {
        this.field_589[this.pos++] = (128 - arg0) & 255;
    }

    // 783 obf: bootstrap.bep._ivi
    method_498(): number {
        return (this.field_589[this.pos++] - 128) & 255;
    }

    // 783 obf: bootstrap.bep._ivk
    method_499(): number {
        return (0 - this.field_589[this.pos++]) & 255;
    }

    // 783 obf: bootstrap.bep._ivm
    method_500(): number {
        return (128 - this.field_589[this.pos++]) & 255;
    }

    // 783 obf: bootstrap.bep._ivo
    method_501(): number {
        const var1 = (this.field_589[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._ivp
    method_502(): number {
        const var1 = (0 - this.field_589[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._ivr
    method_503(): number {
        const var1 = (128 - this.field_589[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._ivt
    method_504(arg0: number): void {
        this.field_589[this.pos++] = arg0 & 255;
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: bootstrap.bep._ivu
    method_505(arg0: number): void {
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
        this.field_589[this.pos++] = (arg0 + 128) & 255;
    }

    // 783 obf: bootstrap.bep._ivw
    method_506(arg0: number): void {
        this.field_589[this.pos++] = (arg0 + 128) & 255;
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: bootstrap.bep._ivx
    method_507(): number {
        this.pos += 2;
        return (this.field_589[this.pos - 1] << 8) + this.field_589[this.pos - 2];
    }

    // 783 obf: bootstrap.bep._ivz
    method_508(): number {
        this.pos += 2;
        return (this.field_589[this.pos - 2] << 8) + ((this.field_589[this.pos - 1] - 128) & 255);
    }

    // 783 obf: bootstrap.bep._iwb
    method_509(): number {
        this.pos += 2;
        return (this.field_589[this.pos - 1] << 8) + ((this.field_589[this.pos - 2] - 128) & 255);
    }

    // 783 obf: bootstrap.bep._iwc
    method_510(): number {
        this.pos += 2;
        const var1 = (this.field_589[this.pos - 1] << 8) + this.field_589[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._iwd
    method_511(): number {
        this.pos += 2;
        const var1 = (this.field_589[this.pos - 2] << 8) + ((this.field_589[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._iwe
    method_512(): number {
        this.pos += 2;
        const var1 = (this.field_589[this.pos - 1] << 8) + ((this.field_589[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._iwf
    method_513(arg0: number): void {
        this.field_589[this.pos++] = arg0 & 255;
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
        this.field_589[this.pos++] = (arg0 >> 16) & 255;
    }

    // 783 obf: bootstrap.bep._iwh
    method_514(arg0: number): void {
        this.field_589[this.pos++] = (arg0 >> 16) & 255;
        this.field_589[this.pos++] = arg0 & 255;
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: bootstrap.bep._iwi
    method_515(arg0: number): void {
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
        this.field_589[this.pos++] = (arg0 >> 16) & 255;
        this.field_589[this.pos++] = arg0 & 255;
    }

    // 783 obf: bootstrap.bep._iwk
    method_516(): number {
        this.pos += 3;
        return (
            ((this.field_589[this.pos - 1] & 255) << 16) +
            ((this.field_589[this.pos - 2] & 255) << 8) +
            (this.field_589[this.pos - 3] & 255)
        );
    }

    // 783 obf: bootstrap.bep._iwl
    method_517(): number {
        this.pos += 3;
        return (
            ((this.field_589[this.pos - 3] & 255) << 16) +
            ((this.field_589[this.pos - 1] & 255) << 8) +
            (this.field_589[this.pos - 2] & 255)
        );
    }

    // 783 obf: bootstrap.bep._iwm
    method_518(): number {
        this.pos += 3;
        return (
            ((this.field_589[this.pos - 2] & 255) << 16) +
            ((this.field_589[this.pos - 3] & 255) << 8) +
            (this.field_589[this.pos - 1] & 255)
        );
    }

    // 783 obf: bootstrap.bep._iwn
    method_519(): number {
        this.pos += 3;
        const var1 =
            ((this.field_589[this.pos - 1] & 255) << 16) +
            ((this.field_589[this.pos - 2] & 255) << 8) +
            (this.field_589[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._iwp
    method_520(): number {
        this.pos += 3;
        const var1 =
            ((this.field_589[this.pos - 3] & 255) << 16) +
            ((this.field_589[this.pos - 1] & 255) << 8) +
            (this.field_589[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._iwr
    method_521(): number {
        this.pos += 3;
        const var1 =
            ((this.field_589[this.pos - 2] & 255) << 16) +
            ((this.field_589[this.pos - 3] & 255) << 8) +
            (this.field_589[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._iws
    method_522(arg0: number): void {
        this.field_589[this.pos++] = arg0 & 255;
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
        this.field_589[this.pos++] = (arg0 >> 16) & 255;
        this.field_589[this.pos++] = (arg0 >> 24) & 255;
    }

    // 783 obf: bootstrap.bep._iwu
    method_523(arg0: number): void {
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
        this.field_589[this.pos++] = arg0 & 255;
        this.field_589[this.pos++] = (arg0 >> 24) & 255;
        this.field_589[this.pos++] = (arg0 >> 16) & 255;
    }

    // 783 obf: bootstrap.bep._iww
    method_524(arg0: number): void {
        this.field_589[this.pos++] = (arg0 >> 16) & 255;
        this.field_589[this.pos++] = (arg0 >> 24) & 255;
        this.field_589[this.pos++] = arg0 & 255;
        this.field_589[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: bootstrap.bep._iwy
    method_525(): number {
        this.pos += 4;
        return (
            ((this.field_589[this.pos - 1] & 255) << 24) +
            ((this.field_589[this.pos - 2] & 255) << 16) +
            ((this.field_589[this.pos - 3] & 255) << 8) +
            (this.field_589[this.pos - 4] & 255)
        );
    }

    // 783 obf: bootstrap.bep._iwz
    method_526(): number {
        this.pos += 4;
        return (
            ((this.field_589[this.pos - 2] & 255) << 24) +
            ((this.field_589[this.pos - 1] & 255) << 16) +
            ((this.field_589[this.pos - 4] & 255) << 8) +
            (this.field_589[this.pos - 3] & 255)
        );
    }

    // 783 obf: bootstrap.bep._ixa
    method_527(): number {
        this.pos += 4;
        return (
            ((this.field_589[this.pos - 3] & 255) << 24) +
            ((this.field_589[this.pos - 4] & 255) << 16) +
            ((this.field_589[this.pos - 1] & 255) << 8) +
            (this.field_589[this.pos - 2] & 255)
        );
    }

    // 783 obf: bootstrap.bep._ixb
    method_528(): number {
        this.pos += 4;
        const var1 =
            ((this.field_589[this.pos - 1] & 255) << 24) +
            ((this.field_589[this.pos - 2] & 255) << 16) +
            ((this.field_589[this.pos - 3] & 255) << 8) +
            (this.field_589[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._ixd
    method_529(): number {
        this.pos += 4;
        const var1 =
            ((this.field_589[this.pos - 2] & 255) << 24) +
            ((this.field_589[this.pos - 1] & 255) << 16) +
            ((this.field_589[this.pos - 4] & 255) << 8) +
            (this.field_589[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._ixe
    method_530(): number {
        this.pos += 4;
        const var1 =
            ((this.field_589[this.pos - 3] & 255) << 24) +
            ((this.field_589[this.pos - 4] & 255) << 16) +
            ((this.field_589[this.pos - 1] & 255) << 8) +
            (this.field_589[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.bep._ixg
    method_531(arg0: Int64Parts): void {
        this.method_522(arg0.high);
        this.method_522(arg0.low);
    }

    // 783 obf: bootstrap.bep._ixi
    method_532(arg0: Int64Parts): void {
        this.method_523(arg0.high);
        this.method_523(arg0.low);
    }

    // 783 obf: bootstrap.bep._ixk
    method_533(arg0: Int64Parts): void {
        this.method_524(arg0.high);
        this.method_524(arg0.low);
    }

    // 783 obf: bootstrap.bep._ixl
    method_534(): Int64Parts {
        return {
            high: this.method_525(),
            low: this.method_525()
        };
    }

    // 783 obf: bootstrap.bep._ixn
    method_535(): Int64Parts {
        return {
            high: this.method_526(),
            low: this.method_526()
        };
    }

    // 783 obf: bootstrap.bep._ixo
    method_536(): Int64Parts {
        return {
            high: this.method_527(),
            low: this.method_527()
        };
    }

    // 783 obf: bootstrap.bep._ixq
    method_537(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_589[this.pos++] = var1[var2];
        }
    }

    // 783 obf: bootstrap.bep._ixs
    method_538(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_589[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 783 obf: bootstrap.bep._ixt
    method_539(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_589[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 783 obf: bootstrap.bep._ixu
    method_540(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_589[this.pos++];
        }
    }

    // 783 obf: bootstrap.bep._ixw
    method_541(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_589[this.pos++] - 128) & 255;
        }
    }

    // 783 obf: bootstrap.bep._ixy
    method_542(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_589[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
    // 783 obf: bootstrap.bep._ixz
    static readonly method_449: (
        arg0: {
            // 783 obf: bootstrap.length
            length: number;
        },
        arg1: unknown
    ) => number = (arg0, arg1: unknown): number => arg0.length + (arg1 ? 1 : 0) + 1;
    // 783 obf: bootstrap.bep._iyb
    static readonly method_450: (arg0: {
        // 783 obf: bootstrap.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 783 obf: bootstrap.bep.e
const field_4367 = Math.pow(2, 24);
// 783 obf: bootstrap.bep.a
const field_4368 = Math.pow(2, 32);

// 783 obf: bootstrap.bep.c
