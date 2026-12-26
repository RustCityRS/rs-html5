import { console } from '../../statement176';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 831 mapped synthetic type
export type Int64Parts = {
    // 831 obf: f._ncz
    high: number;
    // 831 obf: f._nda
    low: number;
};

// 831 obf: f.emz

// 831 obf: f.emz.b
const field_9794 = 0;
// 831 obf: f.emz.h
const field_9795 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 831 obf: f.emz
export class Packet {
    // 831 obf: f.emz._oys
    pos: number;
    // 831 obf: f.emz._oyt
    private cipher: { method_6910: () => number; peek: () => number } | undefined;
    // 831 obf: f.emz._pam
    bitpos!: number;

    // 831 obf: f.emz.data
    readonly data: ArrayBuffer;
    // 831 obf: f.emz._oyq
    private readonly arr: Uint8Array;

    // 831 obf: f.emz.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('2748 ');
            } else {
                this.data = arg1;
                this.arr = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.arr = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.cipher = undefined;

        if (arg2 !== undefined) {
            this.cipher = arg2 as { method_6910: () => number; peek: () => number } | undefined;
        }
    }

    // 831 obf: f.emz.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 831 obf: f.emz._erm
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 831 obf: f.emz._loj
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 831 obf: f.emz._loi
    getPos(): number {
        return this.pos;
    }

    // 831 obf: f.emz.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 831 obf: f.emz._oyv
    getArray(): Uint8Array {
        return this.arr;
    }

    // 831 obf: f.emz._oyx
    setCipher(arg0: { method_6910: () => number; peek: () => number } | undefined): void {
        this.cipher = arg0;
    }

    // 831 obf: f.emz._oyz
    method_6911(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.arr[var1 - arg0] = this.arr[var1];
        }
        this.pos -= arg0;
    }

    // 831 obf: f.emz._lhh
    p1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
    }

    // 831 obf: f.emz._oza
    p1enc(arg0: number): void {
        this.arr[this.pos++] = (arg0 + this.cipher!.method_6910()) & 255;
    }

    // 831 obf: f.emz._lhi
    p2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 831 obf: f.emz._lox
    p3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 831 obf: f.emz._loz
    p4(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 831 obf: f.emz._ozb
    p8(arg0: Int64Parts): void {
        this.p4(arg0.high);
        this.p4(arg0.low);
    }

    // 831 obf: f.emz._ozc
    pSmart1or2(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.p1(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.p2(arg0 + 32768);
            return;
        }
        throw new Error('2749 ' + arg0);
    }

    // 831 obf: f.emz._oze
    pSmart1or2s(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.p1(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.p2(arg0 + 49152);
            return;
        }
        throw new Error('2750 ' + arg0);
    }

    // 831 obf: f.emz._ozg
    method_6912(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('2751 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.arr[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 831 obf: f.emz._lpb
    pFloat(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 831 obf: f.emz._ozh
    pFloatArray(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('2752 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 831 obf: f.emz._lpd
    pjstr(arg0: string, arg1?: unknown): void {
        if (arg1) {
            this.arr[this.pos++] = field_9794;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.arr[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.arr[this.pos++] = 0;
    }

    // 831 obf: f.emz._ozj
    method_6913(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.arr[this.pos++] = (var2 >> 8) & 255;
            this.arr[this.pos++] = var2 & 255;
        }
        this.arr[this.pos++] = 0;
        this.arr[this.pos++] = 0;
    }

    // 831 obf: f.emz._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.arr.set(var1, this.pos);
        this.pos += arg2;
    }

    // 831 obf: f.emz._ozk
    psize1(arg0: number): void {
        this.arr[this.pos - arg0 - 1] = arg0;
    }

    // 831 obf: f.emz._ozl
    psize2(arg0: number): void {
        this.arr[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.arr[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 831 obf: f.emz._lpi
    g1(): number {
        return this.arr[this.pos++];
    }

    // 831 obf: f.emz._lpj
    g1s(): number {
        const var1 = this.arr[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._lpl
    g2(): number {
        this.pos += 2;
        return (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
    }

    // 831 obf: f.emz._lpm
    g2s(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz.g3
    g3(): number {
        this.pos += 3;
        return (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
    }

    // 831 obf: f.emz._lpn
    g3s(): number {
        this.pos += 3;
        const var1 = (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._lpp
    g4(): number {
        this.pos += 4;
        return (
            this.arr[this.pos - 4] * field_9796 + (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1]
        );
    }

    // 831 obf: f.emz._lpr
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.arr[this.pos - 4] * field_9796 + (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._ozn
    g5(): number {
        this.pos += 5;
        return (
            this.arr[this.pos - 5] * field_9797 +
            this.arr[this.pos - 4] * field_9796 +
            (this.arr[this.pos - 3] << 16) +
            (this.arr[this.pos - 2] << 8) +
            this.arr[this.pos - 1]
        );
    }

    // 831 obf: f.emz._ozo
    g6(): number {
        this.pos += 6;
        return (
            this.arr[this.pos - 6] * field_9798 +
            this.arr[this.pos - 5] * field_9797 +
            this.arr[this.pos - 4] * field_9796 +
            (this.arr[this.pos - 3] << 16) +
            (this.arr[this.pos - 2] << 8) +
            this.arr[this.pos - 1]
        );
    }

    // 831 obf: f.emz._ozq
    g8(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 831 obf: f.emz._ozr
    gSmart1or2(): number {
        const var1 = this.arr[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.g2() - 32768;
        }
    }

    // 831 obf: f.emz._ozs
    checkSmart1or2(): boolean {
        const var1 = this.arr[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 831 obf: f.emz._ozt
    gSmart1or2s(): number {
        const var1 = this.arr[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.g2() - 49152;
        }
    }

    // 831 obf: f.emz._ozu
    gSmart1or2null(): number {
        const var1 = this.arr[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.g2() - 32769;
        }
    }

    // 831 obf: f.emz._ozv
    gSmart1or2enc(): number {
        const var1 = (this.arr[this.pos++] - this.cipher!.method_6910()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.arr[this.pos++] - this.cipher!.method_6910()) & 255);
    }

    // 831 obf: f.emz._ozw
    checkSmart1or2enc(): boolean {
        const var1 = (this.arr[this.pos] - this.cipher!.peek()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 831 obf: f.emz._ozx
    gSmart2or4(): number {
        if (this.arr[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.g2();
        }
    }

    // 831 obf: f.emz._ozy
    gSmart2or4null(): number {
        if (this.arr[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        }
        const var1 = this.g2();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._paa
    method_6914(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('2753 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.arr[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 831 obf: f.emz._lpt
    gFloat(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 831 obf: f.emz._pac
    gFloatArray(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 831 obf: f.emz._lpu
    gjstr(arg0?: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9794) {
                throw new Error('2754 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_6906(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 831 obf: f.emz._pae
    method_6915(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9794) {
                throw new Error('2755 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.g2() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.decodeChar(this.g2()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 831 obf: f.emz._pag
    method_6916(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.cipher!.method_6910()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.decodeChar(var3));
        }
        return var1;
    }

    // 831 obf: f.emz._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 831 obf: f.emz._pah
    gdataenc(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.cipher!.method_6910()) & 255;
        }
    }

    // 831 obf: f.emz._pai
    gsize1(): number {
        return this.g1();
    }

    // 831 obf: f.emz._paj
    gsize2(): number {
        return this.g2();
    }

    // 831 obf: f.emz._pak
    enterBitMode(): void {
        this.bitpos = this.pos * 8;
    }

    // 831 obf: f.emz._pao
    gBit(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('2756 ');
        }
        let var1 = this.bitpos >> 3;
        let var2 = 8 - (this.bitpos & 7);
        let var3 = 0;
        this.bitpos += arg0;
        while (arg0 > var2) {
            var3 += (this.arr[var1++] & field_9795[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.arr[var1] & field_9795[var2];
        } else {
            var3 += (this.arr[var1] >> (var2 - arg0)) & field_9795[arg0];
        }
        return var3;
    }

    // 831 obf: f.emz._pap
    getRemainingBits(arg0: number): number {
        return arg0 * 8 - this.bitpos;
    }

    // 831 obf: f.emz._par
    leaveBitMode(): void {
        this.pos = Math.floor((this.bitpos + 7) / 8);
    }

    // 831 obf: f.emz._pas
    rsaEncrypt(arg0: unknown, arg1: unknown): void;
    rsaEncrypt(this: Packet, arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.arr[var2] >> 4) & 15).toString(16);
            var1 += (this.arr[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = (BigInt.powMod as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.powMod)(
            var3,
            arg0,
            arg1
        );
        let var5 = BigInt.bigInt2str(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.p2(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.p1((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 831 obf: f.emz._pau
    tinyKeyEncrypt(arg0: number[], arg1: number, arg2: number): void {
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
            this.p4(var4);
            this.p4(var5);
        }
        this.pos = var1;
    }

    // 831 obf: f.emz._paw
    method_6917(arg0: number[], arg1: number, arg2: number): void {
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
            this.p4(var4);
            this.p4(var5);
        }
        this.pos = var1;
    }

    // 831 obf: f.emz.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            (console as typeof console & { log: (arg0: string) => void }).log(var1 + ': ' + this.arr[var1]);
        }
    }

    // 831 obf: f.emz._pax
    p1_alt1(arg0: number): void {
        this.arr[this.pos++] = (arg0 + 128) & 255;
    }

    // 831 obf: f.emz._pay
    p1_alt2(arg0: number): void {
        this.arr[this.pos++] = (0 - arg0) & 255;
    }

    // 831 obf: f.emz._pba
    p1_alt3(arg0: number): void {
        this.arr[this.pos++] = (128 - arg0) & 255;
    }

    // 831 obf: f.emz._pbb
    g1_alt1(): number {
        return (this.arr[this.pos++] - 128) & 255;
    }

    // 831 obf: f.emz._pbd
    g1_alt2(): number {
        return (0 - this.arr[this.pos++]) & 255;
    }

    // 831 obf: f.emz._pbe
    g1_alt3(): number {
        return (128 - this.arr[this.pos++]) & 255;
    }

    // 831 obf: f.emz._pbf
    g1s_alt1(): number {
        const var1 = (this.arr[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pbh
    g1s_alt2(): number {
        const var1 = (0 - this.arr[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pbi
    g1s_alt3(): number {
        const var1 = (128 - this.arr[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pbk
    p2_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: f.emz._pbl
    p2_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 + 128) & 255;
    }

    // 831 obf: f.emz._pbn
    p2_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 + 128) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: f.emz._pbp
    g2_alt1(): number {
        this.pos += 2;
        return (this.arr[this.pos - 1] << 8) + this.arr[this.pos - 2];
    }

    // 831 obf: f.emz._pbr
    g2_alt2(): number {
        this.pos += 2;
        return (this.arr[this.pos - 2] << 8) + ((this.arr[this.pos - 1] - 128) & 255);
    }

    // 831 obf: f.emz._pbt
    g2_alt3(): number {
        this.pos += 2;
        return (this.arr[this.pos - 1] << 8) + ((this.arr[this.pos - 2] - 128) & 255);
    }

    // 831 obf: f.emz._pbv
    g2s_alt1(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 1] << 8) + this.arr[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pbx
    g2s_alt2(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 2] << 8) + ((this.arr[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pbz
    g2s_alt3(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 1] << 8) + ((this.arr[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pca
    p3_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
    }

    // 831 obf: f.emz._pcc
    p3_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: f.emz._pcd
    p3_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 831 obf: f.emz._pcf
    g3_alt1(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 1] & 255) << 16) + ((this.arr[this.pos - 2] & 255) << 8) + (this.arr[this.pos - 3] & 255);
    }

    // 831 obf: f.emz._pch
    g3_alt2(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 3] & 255) << 16) + ((this.arr[this.pos - 1] & 255) << 8) + (this.arr[this.pos - 2] & 255);
    }

    // 831 obf: f.emz._pci
    g3_alt3(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 2] & 255) << 16) + ((this.arr[this.pos - 3] & 255) << 8) + (this.arr[this.pos - 1] & 255);
    }

    // 831 obf: f.emz._pck
    g3_alt1s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 1] & 255) << 16) + ((this.arr[this.pos - 2] & 255) << 8) + (this.arr[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pcm
    g3_alt2s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 3] & 255) << 16) + ((this.arr[this.pos - 1] & 255) << 8) + (this.arr[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pco
    g3_alt3s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 2] & 255) << 16) + ((this.arr[this.pos - 3] & 255) << 8) + (this.arr[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pcp
    p4_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
    }

    // 831 obf: f.emz._pcq
    p4_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
    }

    // 831 obf: f.emz._pcs
    p4_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: f.emz._pcu
    g4_alt1(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 1] & 255) << 24) +
            ((this.arr[this.pos - 2] & 255) << 16) +
            ((this.arr[this.pos - 3] & 255) << 8) +
            (this.arr[this.pos - 4] & 255)
        );
    }

    // 831 obf: f.emz._pcw
    g4_alt2(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 2] & 255) << 24) +
            ((this.arr[this.pos - 1] & 255) << 16) +
            ((this.arr[this.pos - 4] & 255) << 8) +
            (this.arr[this.pos - 3] & 255)
        );
    }

    // 831 obf: f.emz._pcy
    g4_alt3(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 3] & 255) << 24) +
            ((this.arr[this.pos - 4] & 255) << 16) +
            ((this.arr[this.pos - 1] & 255) << 8) +
            (this.arr[this.pos - 2] & 255)
        );
    }

    // 831 obf: f.emz._pcz
    g4s_alt1(): number {
        this.pos += 4;
        const var1 =
            ((this.arr[this.pos - 1] & 255) << 24) +
            ((this.arr[this.pos - 2] & 255) << 16) +
            ((this.arr[this.pos - 3] & 255) << 8) +
            (this.arr[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pda
    g4s_alt2(): number {
        this.pos += 4;
        const var1 =
            ((this.arr[this.pos - 2] & 255) << 24) +
            ((this.arr[this.pos - 1] & 255) << 16) +
            ((this.arr[this.pos - 4] & 255) << 8) +
            (this.arr[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pdc
    g4s_alt3(): number {
        this.pos += 4;
        const var1 =
            ((this.arr[this.pos - 3] & 255) << 24) +
            ((this.arr[this.pos - 4] & 255) << 16) +
            ((this.arr[this.pos - 1] & 255) << 8) +
            (this.arr[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: f.emz._pdd
    p8_alt1(arg0: Int64Parts): void {
        this.p4_alt1(arg0.high);
        this.p4_alt1(arg0.low);
    }

    // 831 obf: f.emz._pdf
    p8_alt2(arg0: Int64Parts): void {
        this.p4_alt2(arg0.high);
        this.p4_alt2(arg0.low);
    }

    // 831 obf: f.emz._pdh
    p8_alt3(arg0: Int64Parts): void {
        this.p4_alt3(arg0.high);
        this.p4_alt3(arg0.low);
    }

    // 831 obf: f.emz._pdj
    g8_alt1(): Int64Parts {
        return {
            high: this.g4_alt1(),
            low: this.g4_alt1()
        };
    }

    // 831 obf: f.emz._pdk
    g8_alt2(): Int64Parts {
        return {
            high: this.g4_alt2(),
            low: this.g4_alt2()
        };
    }

    // 831 obf: f.emz._pdm
    g8_alt3(): Int64Parts {
        return {
            high: this.g4_alt3(),
            low: this.g4_alt3()
        };
    }

    // 831 obf: f.emz._pdn
    pdata_alt1(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.arr[this.pos++] = var1[var2];
        }
    }

    // 831 obf: f.emz._pdo
    pdata_alt2(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.arr[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 831 obf: f.emz._pdp
    pdata_alt3(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.arr[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 831 obf: f.emz._pdq
    gdata_alt1(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.arr[this.pos++];
        }
    }

    // 831 obf: f.emz._pdr
    gdata_alt2(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.arr[this.pos++] - 128) & 255;
        }
    }

    // 831 obf: f.emz._pds
    gdata_alt3(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.arr[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
    // 831 obf: f.emz._lqa
    static readonly sizejstr: (
        arg0: {
            // 831 obf: f.length
            length: number;
        },
        arg1: unknown
    ) => number = (arg0, arg1: unknown): number => arg0.length + (arg1 ? 1 : 0) + 1;
    // 831 obf: f.emz._pdt
    static readonly method_6909: (arg0: {
        // 831 obf: f.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 831 obf: f.emz.g
const field_9796 = Math.pow(2, 24);
// 831 obf: f.emz.a
const field_9797 = Math.pow(2, 32);
// 831 obf: f.emz.c
const field_9798 = Math.pow(2, 40);

// 831 obf: f.emz.d
