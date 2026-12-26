import type { Isaac } from '../encryption/Isaac';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 858 mapped synthetic type
export type Int64Parts = {
    // 858 obf: bootstrap._hsq
    high: number;
    // 858 obf: bootstrap._hsr
    low: number;
};

// 858 obf: bootstrap.bcv

// 858 obf: bootstrap.bcv.b
const field_2593 = 0;
// 858 obf: bootstrap.bcv.h
const field_2594 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 858 obf: bootstrap.bcv
export class Packet {
    // 858 obf: bootstrap.bcv._jcx
    pos: number;
    // 858 obf: bootstrap.bcv._jcz
    private cipher: Isaac | undefined;
    // 858 obf: bootstrap.bcv._jfv
    bitpos!: number;

    // 858 obf: bootstrap.bcv.data
    data: ArrayBuffer;
    // 858 obf: bootstrap.bcv._jcv
    readonly arr: Uint8Array;

    // 858 obf: bootstrap.bcv.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1172 ');
            } else {
                this.data = arg1;
                this.arr = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.arr = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.cipher = arg2;
    }

    // 858 obf: bootstrap.bcv.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 858 obf: bootstrap.bcv._jda
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 858 obf: bootstrap.bcv._jdc
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 858 obf: bootstrap.bcv._jde
    getPos(): number {
        return this.pos;
    }

    // 858 obf: bootstrap.bcv.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 858 obf: bootstrap.bcv._jdg
    getArray(): Uint8Array {
        return this.arr;
    }

    // 858 obf: bootstrap.bcv._jdi
    setCipher(arg0: Isaac | undefined): void {
        this.cipher = arg0;
    }

    // 858 obf: bootstrap.bcv._jdj
    method_23(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.arr[var1 - arg0] = this.arr[var1];
        }
        this.pos -= arg0;
    }

    // 858 obf: bootstrap.bcv._ggr
    p1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
    }

    // 858 obf: bootstrap.bcv._jdk
    p1enc(arg0: number): void {
        this.arr[this.pos++] = (arg0 + this.cipher!.method_30()) & 255;
    }

    // 858 obf: bootstrap.bcv._ggs
    p2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 858 obf: bootstrap.bcv._jdl
    p3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 858 obf: bootstrap.bcv._jdn
    p4(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 858 obf: bootstrap.bcv._jdp
    p8(arg0: Int64Parts): void {
        this.p4(arg0.high);
        this.p4(arg0.low);
    }

    // 858 obf: bootstrap.bcv._jdr
    pSmart1or2(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.p1(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.p2(arg0 + 32768);
            return;
        }
        throw new Error('1173 ' + arg0);
    }

    // 858 obf: bootstrap.bcv._jds
    pSmart1or2s(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.p1(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.p2(arg0 + 49152);
            return;
        }
        throw new Error('1174 ' + arg0);
    }

    // 858 obf: bootstrap.bcv._jdt
    method_24(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1175 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.arr[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 858 obf: bootstrap.bcv._jdu
    pFloat(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 858 obf: bootstrap.bcv._jdw
    pFloatArray(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('1176 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 858 obf: bootstrap.bcv._jdx
    pjstr(arg0: string, arg1?: boolean): void {
        if (arg1) {
            this.arr[this.pos++] = field_2593;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.arr[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.arr[this.pos++] = 0;
    }

    // 858 obf: bootstrap.bcv._jdy
    method_25(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.arr[this.pos++] = (var2 >> 8) & 255;
            this.arr[this.pos++] = var2 & 255;
        }
        this.arr[this.pos++] = 0;
        this.arr[this.pos++] = 0;
    }

    // 858 obf: bootstrap.bcv._jea
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.arr.set(var1, this.pos);
        this.pos += arg2;
    }

    // 858 obf: bootstrap.bcv._jeb
    psize1(arg0: number): void {
        this.arr[this.pos - arg0 - 1] = arg0;
    }

    // 858 obf: bootstrap.bcv._jec
    psize2(arg0: number): void {
        this.arr[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.arr[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 858 obf: bootstrap.bcv._jed
    g1(): number {
        return this.arr[this.pos++];
    }

    // 858 obf: bootstrap.bcv._jef
    g1s(): number {
        const var1 = this.arr[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jeg
    g2(): number {
        this.pos += 2;
        return (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
    }

    // 858 obf: bootstrap.bcv._jei
    g2s(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv.g3
    g3(): number {
        this.pos += 3;
        return (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
    }

    // 858 obf: bootstrap.bcv._jek
    g3s(): number {
        this.pos += 3;
        const var1 = (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jel
    g4(): number {
        this.pos += 4;
        return (
            this.arr[this.pos - 4] * field_2595 + (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1]
        );
    }

    // 858 obf: bootstrap.bcv._jen
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.arr[this.pos - 4] * field_2595 + (this.arr[this.pos - 3] << 16) + (this.arr[this.pos - 2] << 8) + this.arr[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jeo
    g5(): number {
        this.pos += 5;
        return (
            this.arr[this.pos - 5] * field_2596 +
            this.arr[this.pos - 4] * field_2595 +
            (this.arr[this.pos - 3] << 16) +
            (this.arr[this.pos - 2] << 8) +
            this.arr[this.pos - 1]
        );
    }

    // 858 obf: bootstrap.bcv._jep
    g6(): number {
        this.pos += 6;
        return (
            this.arr[this.pos - 6] * field_2597 +
            this.arr[this.pos - 5] * field_2596 +
            this.arr[this.pos - 4] * field_2595 +
            (this.arr[this.pos - 3] << 16) +
            (this.arr[this.pos - 2] << 8) +
            this.arr[this.pos - 1]
        );
    }

    // 858 obf: bootstrap.bcv._jeq
    g8(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 858 obf: bootstrap.bcv._jes
    gSmart1or2(): number {
        const var1 = this.arr[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.g2() - 32768;
        }
    }

    // 858 obf: bootstrap.bcv._jet
    checkSmart1or2(): boolean {
        const var1 = this.arr[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.bcv._jeu
    gSmart1or2s(): number {
        const var1 = this.arr[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.g2() - 49152;
        }
    }

    // 858 obf: bootstrap.bcv._jev
    gSmart1or2null(): number {
        const var1 = this.arr[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.g2() - 32769;
        }
    }

    // 858 obf: bootstrap.bcv._jew
    gSmart1or2enc(): number {
        const var1 = (this.arr[this.pos++] - this.cipher!.method_30()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.arr[this.pos++] - this.cipher!.method_30()) & 255);
    }

    // 858 obf: bootstrap.bcv._jey
    checkSmart1or2enc(): boolean {
        const var1 = (this.arr[this.pos] - this.cipher!.peek()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.bcv._jez
    gSmart2or4(): number {
        if (this.arr[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.g2();
        }
    }

    // 858 obf: bootstrap.bcv._jfb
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

    // 858 obf: bootstrap.bcv._jfc
    method_26(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1177 ' + arg0);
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

    // 858 obf: bootstrap.bcv._jfe
    gFloat(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 858 obf: bootstrap.bcv._jff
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

    // 858 obf: bootstrap.bcv._jfh
    gjstr(arg0?: boolean): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_2593) {
                throw new Error('1178 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_19(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 858 obf: bootstrap.bcv._jfi
    method_27(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_2593) {
                throw new Error('1179 ' + var1);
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

    // 858 obf: bootstrap.bcv._jfj
    method_28(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.cipher!.method_30()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.decodeChar(var3));
        }
        return var1;
    }

    // 858 obf: bootstrap.bcv._jfl
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 858 obf: bootstrap.bcv._jfn
    gdataenc(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.cipher!.method_30()) & 255;
        }
    }

    // 858 obf: bootstrap.bcv._jfp
    gsize1(): number {
        return this.g1();
    }

    // 858 obf: bootstrap.bcv._jfr
    gsize2(): number {
        return this.g2();
    }

    // 858 obf: bootstrap.bcv._jft
    enterBitMode(): void {
        this.bitpos = this.pos * 8;
    }

    // 858 obf: bootstrap.bcv._jfx
    gBit(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1180 ');
        }
        let var1 = this.bitpos >> 3;
        let var2 = 8 - (this.bitpos & 7);
        let var3 = 0;
        this.bitpos += arg0;
        while (arg0 > var2) {
            var3 += (this.arr[var1++] & field_2594[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.arr[var1] & field_2594[var2];
        } else {
            var3 += (this.arr[var1] >> (var2 - arg0)) & field_2594[arg0];
        }
        return var3;
    }

    // 858 obf: bootstrap.bcv._jfz
    getRemainingBits(arg0: number): number {
        return arg0 * 8 - this.bitpos;
    }

    // 858 obf: bootstrap.bcv._jgb
    leaveBitMode(): void {
        this.pos = Math.floor((this.bitpos + 7) / 8);
    }

    // 858 obf: bootstrap.bcv._jgd
    rsaEncrypt(arg0: unknown, arg1: unknown): void;
    rsaEncrypt(this: Packet, arg0: number[], arg1: number[]): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.arr[var2] >> 4) & 15).toString(16);
            var1 += (this.arr[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = BigInt.powMod(var3, arg0, arg1);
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

    // 858 obf: bootstrap.bcv._jge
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

    // 858 obf: bootstrap.bcv._jgg
    method_29(arg0: number[], arg1: number, arg2: number): void {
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

    // 858 obf: bootstrap.bcv.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.arr[var1]);
        }
    }

    // 858 obf: bootstrap.bcv._jgi
    p1_alt1(arg0: number): void {
        this.arr[this.pos++] = (arg0 + 128) & 255;
    }

    // 858 obf: bootstrap.bcv._jgk
    p1_alt2(arg0: number): void {
        this.arr[this.pos++] = (0 - arg0) & 255;
    }

    // 858 obf: bootstrap.bcv._jgl
    p1_alt3(arg0: number): void {
        this.arr[this.pos++] = (128 - arg0) & 255;
    }

    // 858 obf: bootstrap.bcv._jgm
    g1_alt1(): number {
        return (this.arr[this.pos++] - 128) & 255;
    }

    // 858 obf: bootstrap.bcv._jgo
    g1_alt2(): number {
        return (0 - this.arr[this.pos++]) & 255;
    }

    // 858 obf: bootstrap.bcv._jgq
    g1_alt3(): number {
        return (128 - this.arr[this.pos++]) & 255;
    }

    // 858 obf: bootstrap.bcv._jgr
    g1s_alt1(): number {
        const var1 = (this.arr[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jgs
    g1s_alt2(): number {
        const var1 = (0 - this.arr[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jgt
    g1s_alt3(): number {
        const var1 = (128 - this.arr[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jgv
    p2_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 858 obf: bootstrap.bcv._jgx
    p2_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 + 128) & 255;
    }

    // 858 obf: bootstrap.bcv._jgy
    p2_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 + 128) & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 858 obf: bootstrap.bcv._jha
    g2_alt1(): number {
        this.pos += 2;
        return (this.arr[this.pos - 1] << 8) + this.arr[this.pos - 2];
    }

    // 858 obf: bootstrap.bcv._jhb
    g2_alt2(): number {
        this.pos += 2;
        return (this.arr[this.pos - 2] << 8) + ((this.arr[this.pos - 1] - 128) & 255);
    }

    // 858 obf: bootstrap.bcv._jhd
    g2_alt3(): number {
        this.pos += 2;
        return (this.arr[this.pos - 1] << 8) + ((this.arr[this.pos - 2] - 128) & 255);
    }

    // 858 obf: bootstrap.bcv._jhe
    g2s_alt1(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 1] << 8) + this.arr[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jhf
    g2s_alt2(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 2] << 8) + ((this.arr[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jhg
    g2s_alt3(): number {
        this.pos += 2;
        const var1 = (this.arr[this.pos - 1] << 8) + ((this.arr[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jhh
    p3_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
    }

    // 858 obf: bootstrap.bcv._jhj
    p3_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 858 obf: bootstrap.bcv._jhl
    p3_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = arg0 & 255;
    }

    // 858 obf: bootstrap.bcv._jhn
    g3_alt1(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 1] & 255) << 16) + ((this.arr[this.pos - 2] & 255) << 8) + (this.arr[this.pos - 3] & 255);
    }

    // 858 obf: bootstrap.bcv._jhp
    g3_alt2(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 3] & 255) << 16) + ((this.arr[this.pos - 1] & 255) << 8) + (this.arr[this.pos - 2] & 255);
    }

    // 858 obf: bootstrap.bcv._jhq
    g3_alt3(): number {
        this.pos += 3;
        return ((this.arr[this.pos - 2] & 255) << 16) + ((this.arr[this.pos - 3] & 255) << 8) + (this.arr[this.pos - 1] & 255);
    }

    // 858 obf: bootstrap.bcv._jhs
    g3_alt1s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 1] & 255) << 16) + ((this.arr[this.pos - 2] & 255) << 8) + (this.arr[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jht
    g3_alt2s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 3] & 255) << 16) + ((this.arr[this.pos - 1] & 255) << 8) + (this.arr[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jhv
    g3_alt3s(): number {
        this.pos += 3;
        const var1 = ((this.arr[this.pos - 2] & 255) << 16) + ((this.arr[this.pos - 3] & 255) << 8) + (this.arr[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 858 obf: bootstrap.bcv._jhw
    p4_alt1(arg0: number): void {
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
    }

    // 858 obf: bootstrap.bcv._jhy
    p4_alt2(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 8) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = (arg0 >> 16) & 255;
    }

    // 858 obf: bootstrap.bcv._jia
    p4_alt3(arg0: number): void {
        this.arr[this.pos++] = (arg0 >> 16) & 255;
        this.arr[this.pos++] = (arg0 >> 24) & 255;
        this.arr[this.pos++] = arg0 & 255;
        this.arr[this.pos++] = (arg0 >> 8) & 255;
    }

    // 858 obf: bootstrap.bcv._jic
    g4_alt1(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 1] & 255) << 24) +
            ((this.arr[this.pos - 2] & 255) << 16) +
            ((this.arr[this.pos - 3] & 255) << 8) +
            (this.arr[this.pos - 4] & 255)
        );
    }

    // 858 obf: bootstrap.bcv._jid
    g4_alt2(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 2] & 255) << 24) +
            ((this.arr[this.pos - 1] & 255) << 16) +
            ((this.arr[this.pos - 4] & 255) << 8) +
            (this.arr[this.pos - 3] & 255)
        );
    }

    // 858 obf: bootstrap.bcv._jif
    g4_alt3(): number {
        this.pos += 4;
        return (
            ((this.arr[this.pos - 3] & 255) << 24) +
            ((this.arr[this.pos - 4] & 255) << 16) +
            ((this.arr[this.pos - 1] & 255) << 8) +
            (this.arr[this.pos - 2] & 255)
        );
    }

    // 858 obf: bootstrap.bcv._jig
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

    // 858 obf: bootstrap.bcv._jii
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

    // 858 obf: bootstrap.bcv._jij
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

    // 858 obf: bootstrap.bcv._jil
    p8_alt1(arg0: Int64Parts): void {
        this.p4_alt1(arg0.high);
        this.p4_alt1(arg0.low);
    }

    // 858 obf: bootstrap.bcv._jin
    p8_alt2(arg0: Int64Parts): void {
        this.p4_alt2(arg0.high);
        this.p4_alt2(arg0.low);
    }

    // 858 obf: bootstrap.bcv._jio
    p8_alt3(arg0: Int64Parts): void {
        this.p4_alt3(arg0.high);
        this.p4_alt3(arg0.low);
    }

    // 858 obf: bootstrap.bcv._jiq
    g8_alt1(): Int64Parts {
        return {
            high: this.g4_alt1(),
            low: this.g4_alt1()
        };
    }

    // 858 obf: bootstrap.bcv._jir
    g8_alt2(): Int64Parts {
        return {
            high: this.g4_alt2(),
            low: this.g4_alt2()
        };
    }

    // 858 obf: bootstrap.bcv._jit
    g8_alt3(): Int64Parts {
        return {
            high: this.g4_alt3(),
            low: this.g4_alt3()
        };
    }

    // 858 obf: bootstrap.bcv._jiv
    pdata_alt1(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.arr[this.pos++] = var1[var2];
        }
    }

    // 858 obf: bootstrap.bcv._jix
    pdata_alt2(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.arr[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 858 obf: bootstrap.bcv._jiz
    pdata_alt3(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.arr[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 858 obf: bootstrap.bcv._jjb
    gdata_alt1(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.arr[this.pos++];
        }
    }

    // 858 obf: bootstrap.bcv._jjd
    gdata_alt2(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.arr[this.pos++] - 128) & 255;
        }
    }

    // 858 obf: bootstrap.bcv._jje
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
    // 858 obf: bootstrap.bcv._jjg
    static readonly sizejstr: (
        arg0: {
            // 858 obf: bootstrap.length
            length: number;
        },
        arg1?: boolean
    ) => number = (arg0, arg1?: boolean): number => arg0.length + (arg1 ? 1 : 0) + 1;
    // 858 obf: bootstrap.bcv._jjh
    static readonly method_22: (arg0: {
        // 858 obf: bootstrap.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 858 obf: bootstrap.bcv.g
const field_2595 = Math.pow(2, 24);
// 858 obf: bootstrap.bcv.a
const field_2596 = Math.pow(2, 32);
// 858 obf: bootstrap.bcv.c
const field_2597 = Math.pow(2, 40);

// 858 obf: bootstrap.bcv.d
