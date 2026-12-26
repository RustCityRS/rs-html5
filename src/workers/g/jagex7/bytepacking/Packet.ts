import { console } from '../../statement176';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 783 mapped synthetic type
export type Int64Parts = {
    // 783 obf: g._ncz
    high: number;
    // 783 obf: g._nda
    low: number;
};

// 783 obf: g.emz

// 783 obf: g.emz.b
const field_9411 = 0;
// 783 obf: g.emz.h
const field_9412 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 783 obf: g.emz
export class Packet {
    // 783 obf: g.emz._oys
    pos: number;
    // 783 obf: g.emz._oyt
    private cipher: { method_6695: () => number; peek: () => number } | undefined;
    // 783 obf: g.emz._pam
    bitpos!: number;

    // 783 obf: g.emz.data
    readonly data: ArrayBuffer;
    // 783 obf: g.emz._oyq
    private readonly arr: Uint8Array;

    // 783 obf: g.emz.<init>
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
            this.cipher = arg2 as { method_6695: () => number; peek: () => number } | undefined;
        }
    }

    // 783 obf: g.emz.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 783 obf: g.emz._erm
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 783 obf: g.emz._loj
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 783 obf: g.emz._loi
    getPos(): number {
        return this.pos;
    }

    // 783 obf: g.emz.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 783 obf: g.emz._oyv
    getArray(): Uint8Array {
        return this.arr;
    }

    // 783 obf: g.emz._oyx
    setCipher(arg0: { method_6695: () => number; peek: () => number } | undefined): void {
        this.cipher = arg0;
    }

    // 783 obf: g.emz._oyz
    method_6696(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.arr[var1 - arg0] = this.arr[var1];
        }
        this.pos -= arg0;
    }

    // 783 obf: g.emz._lhh
    p1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
    }

    // 783 obf: g.emz._oza
    p1enc(arg0: number): void {
        this.arr[this.pos++] = (arg0 + this.cipher!.method_6695()) & 255;
    }

    // 783 obf: g.emz._lhi
    p2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 783 obf: g.emz._lox
    p3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 783 obf: g.emz._loz
    p4(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 783 obf: g.emz._ozb
    p8(arg0: Int64Parts): void {
        this.p4(arg0.high);
        this.p4(arg0.low);
    }

    // 783 obf: g.emz._ozc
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

    // 783 obf: g.emz._oze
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

    // 783 obf: g.emz._ozg
    method_6697(arg0: number, arg1: number): void {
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

    // 783 obf: g.emz._lpb
    pFloat(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 783 obf: g.emz._ozh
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

    // 783 obf: g.emz._lpd
    pjstr(arg0: string, arg1?: unknown): void {
        if (arg1) {
            this.arr[this.pos++] = field_9411;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.arr[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.arr[this.pos++] = 0;
    }

    // 783 obf: g.emz._ozj
    method_6698(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.arr[this.pos++] = (var2 >> 8) & 255;
            this.arr[this.pos++] = var2 & 255;
        }
        this.arr[this.pos++] = 0;
        this.arr[this.pos++] = 0;
    }

    // 783 obf: g.emz._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.arr.set(var1, this.pos);
        this.pos += arg2;
    }

    // 783 obf: g.emz._ozk
    psize1(arg0: number): void {
        this.arr[this.pos - arg0 - 1] = arg0;
    }

    // 783 obf: g.emz._ozl
    psize2(arg0: number): void {
        this.arr[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.arr[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 783 obf: g.emz._lpi
    g1(): number {
        return this.arr[this.pos++];
    }

    // 783 obf: g.emz._lpj
    g1s(): number {
        const var1 = this.arr[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._lpl
    g2(): number {
        this.pos += 2;
        return (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
    }

    // 783 obf: g.emz._lpm
    g2s(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz.g3
    g3(): number {
        this.pos += 3;
        return (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
    }

    // 783 obf: g.emz._lpn
    g3s(): number {
        this.pos += 3;
        const var1 = (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._lpp
    g4(): number {
        this.pos += 4;
        return (
            this.arr[this.pos - 4] * field_9413 + (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1]
        );
    }

    // 783 obf: g.emz._lpr
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.arr[this.pos - 4] * field_9413 + (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._ozn
    g5(): number {
        this.pos += 5;
        return (
            this.arr[this.pos - 5] * field_9414 +
            this.arr[this.pos - 4] * field_9413 +
            (this.arr[this.pos - 3] << 16) +
            (this.arr[this.pos - 2] << 8) +
            this.arr[this.pos - 1]
        );
    }

    // 783 obf: g.emz._ozo
    g6(): number {
        this.pos += 6;
        return (
            this.arr[this.pos - 6] * field_9415 +
            this.arr[this.pos - 5] * field_9414 +
            this.arr[this.pos - 4] * field_9413 +
            (this.arr[this.pos - 3] << 16) +
            (this.arr[this.pos - 2] << 8) +
            this.arr[this.pos - 1]
        );
    }

    // 783 obf: g.emz._ozq
    g8(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 783 obf: g.emz._ozr
    gSmart1or2(): number {
        const var1 = this.arr[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.g2() - 32768;
        }
    }

    // 783 obf: g.emz._ozs
    checkSmart1or2(): boolean {
        const var1 = this.arr[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 783 obf: g.emz._ozt
    gSmart1or2s(): number {
        const var1 = this.arr[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.g2() - 49152;
        }
    }

    // 783 obf: g.emz._ozu
    gSmart1or2null(): number {
        const var1 = this.arr[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.g2() - 32769;
        }
    }

    // 783 obf: g.emz._ozv
    gSmart1or2enc(): number {
        const var1 = (this.arr[this.pos++] - this.cipher!.method_6695()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.arr[this.pos++] - this.cipher!.method_6695()) & 255);
    }

    // 783 obf: g.emz._ozw
    checkSmart1or2enc(): boolean {
        const var1 = (this.arr[this.pos] - this.cipher!.peek()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 783 obf: g.emz._ozx
    gSmart2or4(): number {
        if (this.arr[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.g2();
        }
    }

    // 783 obf: g.emz._ozy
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

    // 783 obf: g.emz._paa
    method_6699(arg0: number): number {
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

    // 783 obf: g.emz._lpt
    gFloat(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 783 obf: g.emz._pac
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

    // 783 obf: g.emz._lpu
    gjstr(arg0?: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9411) {
                throw new Error('2754 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_6691(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 783 obf: g.emz._pae
    method_6700(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9411) {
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

    // 783 obf: g.emz._pag
    method_6701(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.cipher!.method_6695()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.decodeChar(var3));
        }
        return var1;
    }

    // 783 obf: g.emz._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 783 obf: g.emz._pah
    gdataenc(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.cipher!.method_6695()) & 255;
        }
    }

    // 783 obf: g.emz._pai
    gsize1(): number {
        return this.g1();
    }

    // 783 obf: g.emz._paj
    gsize2(): number {
        return this.g2();
    }

    // 783 obf: g.emz._pak
    enterBitMode(): void {
        this.bitpos = this.pos * 8;
    }

    // 783 obf: g.emz._pao
    gBit(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('2756 ');
        }
        let var1 = this.bitpos >> 3;
        let var2 = 8 - (this.bitpos & 7);
        let var3 = 0;
        this.bitpos += arg0;
        while (arg0 > var2) {
            var3 += (this.arr[var1++] & field_9412[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.arr[var1] & field_9412[var2];
        } else {
            var3 += (this.arr[var1] >> (var2 - arg0)) & field_9412[arg0];
        }
        return var3;
    }

    // 783 obf: g.emz._pap
    getRemainingBits(arg0: number): number {
        return arg0 * 8 - this.bitpos;
    }

    // 783 obf: g.emz._par
    leaveBitMode(): void {
        this.pos = Math.floor((this.bitpos + 7) / 8);
    }

    // 783 obf: g.emz._pas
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

    // 783 obf: g.emz._pau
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

    // 783 obf: g.emz._paw
    method_6702(arg0: number[], arg1: number, arg2: number): void {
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

    // 783 obf: g.emz.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            (console as typeof console & { log: (arg0: string) => void }).log(var1 + ': ' + this.arr[var1]);
        }
    }

    // 783 obf: g.emz._pax
    p1_alt1(arg0: number): void {
        this.arr[this.pos++] = (arg0 + 128) & 255;
    }

    // 783 obf: g.emz._pay
    p1_alt2(arg0: number): void {
        this.arr[this.pos++] = (0 - arg0) & 255;
    }

    // 783 obf: g.emz._pba
    p1_alt3(arg0: number): void {
        this.arr[this.pos++] = (128 - arg0) & 255;
    }

    // 783 obf: g.emz._pbb
    g1_alt1(): number {
        return (this.arr[this.pos++] - 128) & 255;
    }

    // 783 obf: g.emz._pbd
    g1_alt2(): number {
        return (0 - this.arr[this.pos++]) & 255;
    }

    // 783 obf: g.emz._pbe
    g1_alt3(): number {
        return (128 - this.arr[this.pos++]) & 255;
    }

    // 783 obf: g.emz._pbf
    g1s_alt1(): number {
        const var1 = (this.arr[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pbh
    g1s_alt2(): number {
        const var1 = (0 - this.arr[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pbi
    g1s_alt3(): number {
        const var1 = (128 - this.arr[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pbk
    p2_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: g.emz._pbl
    p2_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 + 128) & 255;
    }

    // 783 obf: g.emz._pbn
    p2_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 + 128) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: g.emz._pbp
    g2_alt1(): number {
        this.pos += 2;
        return (this.arr[this.pos - 1] << 8) + this.arr[this.pos - 2];
    }

    // 783 obf: g.emz._pbr
    g2_alt2(): number {
        this.pos += 2;
        return (this.arr[this.pos - 2] << 8) + ((this.arr[this.pos - 1] - 128) & 255);
    }

    // 783 obf: g.emz._pbt
    g2_alt3(): number {
        this.pos += 2;
        return (this.arr[this.pos - 1] << 8) + ((this.arr[this.pos - 2] - 128) & 255);
    }

    // 783 obf: g.emz._pbv
    g2s_alt1(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 1] << 8) + this.arr[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pbx
    g2s_alt2(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 2] << 8) + ((this.arr[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pbz
    g2s_alt3(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 1] << 8) + ((this.arr[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pca
    p3_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
    }

    // 783 obf: g.emz._pcc
    p3_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: g.emz._pcd
    p3_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 783 obf: g.emz._pcf
    g3_alt1(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 1] & 255) << 16) + ((this.arr[this.pos - 2] & 255) << 8) + (this.arr[this.pos - 3] & 255);
    }

    // 783 obf: g.emz._pch
    g3_alt2(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 3] & 255) << 16) + ((this.arr[this.pos - 1] & 255) << 8) + (this.arr[this.pos - 2] & 255);
    }

    // 783 obf: g.emz._pci
    g3_alt3(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 2] & 255) << 16) + ((this.arr[this.pos - 3] & 255) << 8) + (this.arr[this.pos - 1] & 255);
    }

    // 783 obf: g.emz._pck
    g3_alt1s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 1] & 255) << 16) + ((this.arr[this.pos - 2] & 255) << 8) + (this.arr[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pcm
    g3_alt2s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 3] & 255) << 16) + ((this.arr[this.pos - 1] & 255) << 8) + (this.arr[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pco
    g3_alt3s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 2] & 255) << 16) + ((this.arr[this.pos - 3] & 255) << 8) + (this.arr[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: g.emz._pcp
    p4_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
    }

    // 783 obf: g.emz._pcq
    p4_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
    }

    // 783 obf: g.emz._pcs
    p4_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: g.emz._pcu
    g4_alt1(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 1] & 255) << 24) +
            ((this.arr[this.pos - 2] & 255) << 16) +
            ((this.arr[this.pos - 3] & 255) << 8) +
            (this.arr[this.pos - 4] & 255)
        );
    }

    // 783 obf: g.emz._pcw
    g4_alt2(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 2] & 255) << 24) +
            ((this.arr[this.pos - 1] & 255) << 16) +
            ((this.arr[this.pos - 4] & 255) << 8) +
            (this.arr[this.pos - 3] & 255)
        );
    }

    // 783 obf: g.emz._pcy
    g4_alt3(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 3] & 255) << 24) +
            ((this.arr[this.pos - 4] & 255) << 16) +
            ((this.arr[this.pos - 1] & 255) << 8) +
            (this.arr[this.pos - 2] & 255)
        );
    }

    // 783 obf: g.emz._pcz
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

    // 783 obf: g.emz._pda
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

    // 783 obf: g.emz._pdc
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

    // 783 obf: g.emz._pdd
    p8_alt1(arg0: Int64Parts): void {
        this.p4_alt1(arg0.high);
        this.p4_alt1(arg0.low);
    }

    // 783 obf: g.emz._pdf
    p8_alt2(arg0: Int64Parts): void {
        this.p4_alt2(arg0.high);
        this.p4_alt2(arg0.low);
    }

    // 783 obf: g.emz._pdh
    p8_alt3(arg0: Int64Parts): void {
        this.p4_alt3(arg0.high);
        this.p4_alt3(arg0.low);
    }

    // 783 obf: g.emz._pdj
    g8_alt1(): Int64Parts {
        return {
            high: this.g4_alt1(),
            low: this.g4_alt1()
        };
    }

    // 783 obf: g.emz._pdk
    g8_alt2(): Int64Parts {
        return {
            high: this.g4_alt2(),
            low: this.g4_alt2()
        };
    }

    // 783 obf: g.emz._pdm
    g8_alt3(): Int64Parts {
        return {
            high: this.g4_alt3(),
            low: this.g4_alt3()
        };
    }

    // 783 obf: g.emz._pdn
    pdata_alt1(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.arr[this.pos++] = var1[var2];
        }
    }

    // 783 obf: g.emz._pdo
    pdata_alt2(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.arr[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 783 obf: g.emz._pdp
    pdata_alt3(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.arr[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 783 obf: g.emz._pdq
    gdata_alt1(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.arr[this.pos++];
        }
    }

    // 783 obf: g.emz._pdr
    gdata_alt2(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.arr[this.pos++] - 128) & 255;
        }
    }

    // 783 obf: g.emz._pds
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
    // 783 obf: g.emz._lqa
    static readonly sizejstr: (
        arg0: {
            // 783 obf: g.length
            length: number;
        },
        arg1: unknown
    ) => number = (arg0, arg1: unknown): number => arg0.length + (arg1 ? 1 : 0) + 1;
    // 783 obf: g.emz._pdt
    static readonly method_6694: (arg0: {
        // 783 obf: g.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 783 obf: g.emz.g
const field_9413 = Math.pow(2, 24);
// 783 obf: g.emz.a
const field_9414 = Math.pow(2, 32);
// 783 obf: g.emz.c
const field_9415 = Math.pow(2, 40);

// 783 obf: g.emz.d
