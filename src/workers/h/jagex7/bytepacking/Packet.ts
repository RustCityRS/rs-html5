import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 831 mapped synthetic type
export type Int64Parts = {
    // 831 obf: h._hut
    high: number;
    // 831 obf: h._huv
    low: number;
};

// 831 obf: h.caz

// 831 obf: h.caz
export type Packet = PacketImpl;

// 831 obf: h.caz.b
const field_10008 = 0;
// 831 obf: h.caz.h
const field_10009 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 831 obf: h.caz
class PacketImpl {
    // 831 obf: h.caz._jff
    pos: number;
    // 831 obf: h.caz._jfh
    private field_9843: { method_7285: () => number; method_7286: () => number } | undefined;
    // 831 obf: h.caz._jia
    field_9844!: number;

    // 831 obf: h.caz.data
    readonly data: ArrayBuffer;
    // 831 obf: h.caz._jfe
    private readonly field_9842: Uint8Array;

    // 831 obf: h.caz.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('307 ');
            } else {
                this.data = arg1;
                this.field_9842 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_9842 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_9843 = undefined;

        if (arg2 !== undefined) {
            this.field_9843 = arg2 as { method_7285: () => number; method_7286: () => number } | undefined;
        }
    }

    // 831 obf: h.caz.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 831 obf: h.caz._jfi
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 831 obf: h.caz._jfk
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 831 obf: h.caz._jfm
    getPos(): number {
        return this.pos;
    }

    // 831 obf: h.caz.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 831 obf: h.caz._jfo
    method_7283(): Uint8Array {
        return this.field_9842;
    }

    // 831 obf: h.caz._jfq
    method_7284(arg0: { method_7285: () => number; method_7286: () => number } | undefined): void {
        this.field_9843 = arg0;
    }

    // 831 obf: h.caz._jfr
    method_7287(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_9842[var1 - arg0] = this.field_9842[var1];
        }
        this.pos -= arg0;
    }

    // 831 obf: h.caz._gjx
    method_7288(arg0: number): void {
        this.field_9842[this.pos++] = arg0 & 255;
    }

    // 831 obf: h.caz._jft
    method_7289(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 + this.field_9843!.method_7285()) & 255;
    }

    // 831 obf: h.caz._gjz
    method_7290(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
        this.field_9842[this.pos++] = arg0 & 255;
    }

    // 831 obf: h.caz._jfv
    method_7291(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 >> 16) & 255;
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
        this.field_9842[this.pos++] = arg0 & 255;
    }

    // 831 obf: h.caz._jfw
    method_7292(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 >> 24) & 255;
        this.field_9842[this.pos++] = (arg0 >> 16) & 255;
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
        this.field_9842[this.pos++] = arg0 & 255;
    }

    // 831 obf: h.caz._jfx
    method_7293(arg0: Int64Parts): void {
        this.method_7292(arg0.high);
        this.method_7292(arg0.low);
    }

    // 831 obf: h.caz._jfz
    method_7294(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_7288(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_7290(arg0 + 32768);
            return;
        }
        throw new Error('308 ' + arg0);
    }

    // 831 obf: h.caz._jgb
    method_7295(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_7288(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_7290(arg0 + 49152);
            return;
        }
        throw new Error('309 ' + arg0);
    }

    // 831 obf: h.caz._jgc
    method_7296(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('310 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_9842[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 831 obf: h.caz._jge
    method_7297(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 831 obf: h.caz._jgg
    method_7298(arg0: number[], arg1?: number, arg2?: number): void {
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

    // 831 obf: h.caz._jgh
    method_7299(arg0: string, arg1: unknown): void {
        if (arg1) {
            this.field_9842[this.pos++] = field_10008;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9842[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_9842[this.pos++] = 0;
    }

    // 831 obf: h.caz._jgi
    method_7300(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_9842[this.pos++] = (var2 >> 8) & 255;
            this.field_9842[this.pos++] = var2 & 255;
        }
        this.field_9842[this.pos++] = 0;
        this.field_9842[this.pos++] = 0;
    }

    // 831 obf: h.caz._jgj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_9842.set(var1, this.pos);
        this.pos += arg2;
    }

    // 831 obf: h.caz._jgk
    method_7301(arg0: number): void {
        this.field_9842[this.pos - arg0 - 1] = arg0;
    }

    // 831 obf: h.caz._jgl
    method_7302(arg0: number): void {
        this.field_9842[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_9842[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 831 obf: h.caz._jgn
    g1(): number {
        return this.field_9842[this.pos++];
    }

    // 831 obf: h.caz._jgo
    method_7303(): number {
        const var1 = this.field_9842[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jgp
    method_7304(): number {
        this.pos += 2;
        return (this.field_9842[this.pos - 2] << 8) + this.field_9842[this.pos - 1];
    }

    // 831 obf: h.caz._jgq
    method_7305(): number {
        this.pos += 2;
        const var1 = (this.field_9842[this.pos - 2] << 8) + this.field_9842[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz.g3
    g3(): number {
        this.pos += 3;
        return (this.field_9842[this.pos - 3] << 16) + (this.field_9842[this.pos - 2] << 8) + this.field_9842[this.pos - 1];
    }

    // 831 obf: h.caz._jgr
    method_7306(): number {
        this.pos += 3;
        const var1 = (this.field_9842[this.pos - 3] << 16) + (this.field_9842[this.pos - 2] << 8) + this.field_9842[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jgs
    method_7307(): number {
        this.pos += 4;
        return (
            this.field_9842[this.pos - 4] * field_10010 +
            (this.field_9842[this.pos - 3] << 16) +
            (this.field_9842[this.pos - 2] << 8) +
            this.field_9842[this.pos - 1]
        );
    }

    // 831 obf: h.caz._jgt
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_9842[this.pos - 4] * field_10010 +
            (this.field_9842[this.pos - 3] << 16) +
            (this.field_9842[this.pos - 2] << 8) +
            this.field_9842[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jgv
    method_7308(): number {
        this.pos += 5;
        return (
            this.field_9842[this.pos - 5] * field_10011 +
            this.field_9842[this.pos - 4] * field_10010 +
            (this.field_9842[this.pos - 3] << 16) +
            (this.field_9842[this.pos - 2] << 8) +
            this.field_9842[this.pos - 1]
        );
    }

    // 831 obf: h.caz._jgx
    method_7309(): number {
        this.pos += 6;
        return (
            this.field_9842[this.pos - 6] * field_10012 +
            this.field_9842[this.pos - 5] * field_10011 +
            this.field_9842[this.pos - 4] * field_10010 +
            (this.field_9842[this.pos - 3] << 16) +
            (this.field_9842[this.pos - 2] << 8) +
            this.field_9842[this.pos - 1]
        );
    }

    // 831 obf: h.caz._jgz
    method_7310(): Int64Parts {
        return {
            high: this.method_7307(),
            low: this.method_7307()
        };
    }

    // 831 obf: h.caz._jhb
    method_7311(): number {
        const var1 = this.field_9842[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_7304() - 32768;
        }
    }

    // 831 obf: h.caz._jhc
    method_7312(): boolean {
        const var1 = this.field_9842[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 831 obf: h.caz._jhd
    method_7313(): number {
        const var1 = this.field_9842[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_7304() - 49152;
        }
    }

    // 831 obf: h.caz._jhe
    method_7314(): number {
        const var1 = this.field_9842[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_7304() - 32769;
        }
    }

    // 831 obf: h.caz._jhf
    method_7315(): number {
        const var1 = (this.field_9842[this.pos++] - this.field_9843!.method_7285()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_9842[this.pos++] - this.field_9843!.method_7285()) & 255);
    }

    // 831 obf: h.caz._jhg
    method_7316(): boolean {
        const var1 = (this.field_9842[this.pos] - this.field_9843!.method_7286()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 831 obf: h.caz._jhh
    method_7317(): number {
        if (this.field_9842[this.pos] > 127) {
            return this.method_7307() & 0x7fffffff;
        } else {
            return this.method_7304();
        }
    }

    // 831 obf: h.caz._jhj
    method_7318(): number {
        if (this.field_9842[this.pos] > 127) {
            return this.method_7307() & 0x7fffffff;
        }
        const var1 = this.method_7304();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jhk
    method_7319(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('312 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_9842[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 831 obf: h.caz._jhl
    method_7320(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 831 obf: h.caz._jhm
    method_7321(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 831 obf: h.caz._jhn
    method_7322(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_10008) {
                throw new Error('313 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_7275(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 831 obf: h.caz._jhp
    method_7323(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_10008) {
                throw new Error('314 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_7304() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_7273(this.method_7304()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 831 obf: h.caz._jhq
    method_7324(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_9843!.method_7285()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_7273(var3));
        }
        return var1;
    }

    // 831 obf: h.caz._jhr
    method_7325(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 831 obf: h.caz._jht
    method_7326(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_9843!.method_7285()) & 255;
        }
    }

    // 831 obf: h.caz._jhv
    method_7327(): number {
        return this.g1();
    }

    // 831 obf: h.caz._jhx
    method_7328(): number {
        return this.method_7304();
    }

    // 831 obf: h.caz._jhz
    method_7329(): void {
        this.field_9844 = this.pos * 8;
    }

    // 831 obf: h.caz._jic
    method_7330(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('315 ');
        }
        let var1 = this.field_9844 >> 3;
        let var2 = 8 - (this.field_9844 & 7);
        let var3 = 0;
        this.field_9844 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_9842[var1++] & field_10009[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_9842[var1] & field_10009[var2];
        } else {
            var3 += (this.field_9842[var1] >> (var2 - arg0)) & field_10009[arg0];
        }
        return var3;
    }

    // 831 obf: h.caz._jid
    method_7331(arg0: number): number {
        return arg0 * 8 - this.field_9844;
    }

    // 831 obf: h.caz._jif
    method_7332(): void {
        this.pos = Math.floor((this.field_9844 + 7) / 8);
    }

    // 831 obf: h.caz._jih
    method_7333(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_9842[var2] >> 4) & 15).toString(16);
            var1 += (this.field_9842[var2] & 15).toString(16);
        }
        const var3 = BigInt.method_7279(var1, 16, 0);
        const var4 = (
            BigInt.method_7278 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_7278
        )(var3, arg0, arg1);
        let var5 = BigInt.method_7280(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_7290(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_7288((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 831 obf: h.caz._jii
    method_7334(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7292(var4);
            this.method_7292(var5);
        }
        this.pos = var1;
    }

    // 831 obf: h.caz._jij
    method_7335(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7292(var4);
            this.method_7292(var5);
        }
        this.pos = var1;
    }

    // 831 obf: h.caz.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_9842[var1]);
        }
    }

    // 831 obf: h.caz._jil
    method_7336(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 + 128) & 255;
    }

    // 831 obf: h.caz._jim
    method_7337(arg0: number): void {
        this.field_9842[this.pos++] = (0 - arg0) & 255;
    }

    // 831 obf: h.caz._jin
    method_7338(arg0: number): void {
        this.field_9842[this.pos++] = (128 - arg0) & 255;
    }

    // 831 obf: h.caz._jip
    method_7339(): number {
        return (this.field_9842[this.pos++] - 128) & 255;
    }

    // 831 obf: h.caz._jir
    method_7340(): number {
        return (0 - this.field_9842[this.pos++]) & 255;
    }

    // 831 obf: h.caz._jit
    method_7341(): number {
        return (128 - this.field_9842[this.pos++]) & 255;
    }

    // 831 obf: h.caz._jiu
    method_7342(): number {
        const var1 = (this.field_9842[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jiw
    method_7343(): number {
        const var1 = (0 - this.field_9842[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jiy
    method_7344(): number {
        const var1 = (128 - this.field_9842[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jja
    method_7345(arg0: number): void {
        this.field_9842[this.pos++] = arg0 & 255;
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: h.caz._jjc
    method_7346(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
        this.field_9842[this.pos++] = (arg0 + 128) & 255;
    }

    // 831 obf: h.caz._jje
    method_7347(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 + 128) & 255;
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: h.caz._jjf
    method_7348(): number {
        this.pos += 2;
        return (this.field_9842[this.pos - 1] << 8) + this.field_9842[this.pos - 2];
    }

    // 831 obf: h.caz._jjg
    method_7349(): number {
        this.pos += 2;
        return (this.field_9842[this.pos - 2] << 8) + ((this.field_9842[this.pos - 1] - 128) & 255);
    }

    // 831 obf: h.caz._jji
    method_7350(): number {
        this.pos += 2;
        return (this.field_9842[this.pos - 1] << 8) + ((this.field_9842[this.pos - 2] - 128) & 255);
    }

    // 831 obf: h.caz._jjk
    method_7351(): number {
        this.pos += 2;
        const var1 = (this.field_9842[this.pos - 1] << 8) + this.field_9842[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jjl
    method_7352(): number {
        this.pos += 2;
        const var1 = (this.field_9842[this.pos - 2] << 8) + ((this.field_9842[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jjm
    method_7353(): number {
        this.pos += 2;
        const var1 = (this.field_9842[this.pos - 1] << 8) + ((this.field_9842[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jjo
    method_7354(arg0: number): void {
        this.field_9842[this.pos++] = arg0 & 255;
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
        this.field_9842[this.pos++] = (arg0 >> 16) & 255;
    }

    // 831 obf: h.caz._jjq
    method_7355(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 >> 16) & 255;
        this.field_9842[this.pos++] = arg0 & 255;
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: h.caz._jjr
    method_7356(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
        this.field_9842[this.pos++] = (arg0 >> 16) & 255;
        this.field_9842[this.pos++] = arg0 & 255;
    }

    // 831 obf: h.caz._jjs
    method_7357(): number {
        this.pos += 3;
        return (
            ((this.field_9842[this.pos - 1] & 255) << 16) +
            ((this.field_9842[this.pos - 2] & 255) << 8) +
            (this.field_9842[this.pos - 3] & 255)
        );
    }

    // 831 obf: h.caz._jju
    method_7358(): number {
        this.pos += 3;
        return (
            ((this.field_9842[this.pos - 3] & 255) << 16) +
            ((this.field_9842[this.pos - 1] & 255) << 8) +
            (this.field_9842[this.pos - 2] & 255)
        );
    }

    // 831 obf: h.caz._jjw
    method_7359(): number {
        this.pos += 3;
        return (
            ((this.field_9842[this.pos - 2] & 255) << 16) +
            ((this.field_9842[this.pos - 3] & 255) << 8) +
            (this.field_9842[this.pos - 1] & 255)
        );
    }

    // 831 obf: h.caz._jjx
    method_7360(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9842[this.pos - 1] & 255) << 16) +
            ((this.field_9842[this.pos - 2] & 255) << 8) +
            (this.field_9842[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jjz
    method_7361(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9842[this.pos - 3] & 255) << 16) +
            ((this.field_9842[this.pos - 1] & 255) << 8) +
            (this.field_9842[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jka
    method_7362(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9842[this.pos - 2] & 255) << 16) +
            ((this.field_9842[this.pos - 3] & 255) << 8) +
            (this.field_9842[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jkb
    method_7363(arg0: number): void {
        this.field_9842[this.pos++] = arg0 & 255;
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
        this.field_9842[this.pos++] = (arg0 >> 16) & 255;
        this.field_9842[this.pos++] = (arg0 >> 24) & 255;
    }

    // 831 obf: h.caz._jkc
    method_7364(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
        this.field_9842[this.pos++] = arg0 & 255;
        this.field_9842[this.pos++] = (arg0 >> 24) & 255;
        this.field_9842[this.pos++] = (arg0 >> 16) & 255;
    }

    // 831 obf: h.caz._jke
    method_7365(arg0: number): void {
        this.field_9842[this.pos++] = (arg0 >> 16) & 255;
        this.field_9842[this.pos++] = (arg0 >> 24) & 255;
        this.field_9842[this.pos++] = arg0 & 255;
        this.field_9842[this.pos++] = (arg0 >> 8) & 255;
    }

    // 831 obf: h.caz._jkf
    method_7366(): number {
        this.pos += 4;
        return (
            ((this.field_9842[this.pos - 1] & 255) << 24) +
            ((this.field_9842[this.pos - 2] & 255) << 16) +
            ((this.field_9842[this.pos - 3] & 255) << 8) +
            (this.field_9842[this.pos - 4] & 255)
        );
    }

    // 831 obf: h.caz._jkg
    method_7367(): number {
        this.pos += 4;
        return (
            ((this.field_9842[this.pos - 2] & 255) << 24) +
            ((this.field_9842[this.pos - 1] & 255) << 16) +
            ((this.field_9842[this.pos - 4] & 255) << 8) +
            (this.field_9842[this.pos - 3] & 255)
        );
    }

    // 831 obf: h.caz._jki
    method_7368(): number {
        this.pos += 4;
        return (
            ((this.field_9842[this.pos - 3] & 255) << 24) +
            ((this.field_9842[this.pos - 4] & 255) << 16) +
            ((this.field_9842[this.pos - 1] & 255) << 8) +
            (this.field_9842[this.pos - 2] & 255)
        );
    }

    // 831 obf: h.caz._jkk
    method_7369(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9842[this.pos - 1] & 255) << 24) +
            ((this.field_9842[this.pos - 2] & 255) << 16) +
            ((this.field_9842[this.pos - 3] & 255) << 8) +
            (this.field_9842[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jkm
    method_7370(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9842[this.pos - 2] & 255) << 24) +
            ((this.field_9842[this.pos - 1] & 255) << 16) +
            ((this.field_9842[this.pos - 4] & 255) << 8) +
            (this.field_9842[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jko
    method_7371(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9842[this.pos - 3] & 255) << 24) +
            ((this.field_9842[this.pos - 4] & 255) << 16) +
            ((this.field_9842[this.pos - 1] & 255) << 8) +
            (this.field_9842[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 831 obf: h.caz._jkq
    method_7372(arg0: Int64Parts): void {
        this.method_7363(arg0.high);
        this.method_7363(arg0.low);
    }

    // 831 obf: h.caz._jks
    method_7373(arg0: Int64Parts): void {
        this.method_7364(arg0.high);
        this.method_7364(arg0.low);
    }

    // 831 obf: h.caz._jkt
    method_7374(arg0: Int64Parts): void {
        this.method_7365(arg0.high);
        this.method_7365(arg0.low);
    }

    // 831 obf: h.caz._jku
    method_7375(): Int64Parts {
        return {
            high: this.method_7366(),
            low: this.method_7366()
        };
    }

    // 831 obf: h.caz._jkv
    method_7376(): Int64Parts {
        return {
            high: this.method_7367(),
            low: this.method_7367()
        };
    }

    // 831 obf: h.caz._jkw
    method_7377(): Int64Parts {
        return {
            high: this.method_7368(),
            low: this.method_7368()
        };
    }

    // 831 obf: h.caz._jky
    method_7378(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9842[this.pos++] = var1[var2];
        }
    }

    // 831 obf: h.caz._jla
    method_7379(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_9842[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 831 obf: h.caz._jlb
    method_7380(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9842[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 831 obf: h.caz._jld
    method_7381(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_9842[this.pos++];
        }
    }

    // 831 obf: h.caz._jle
    method_7382(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_9842[this.pos++] - 128) & 255;
        }
    }

    // 831 obf: h.caz._jlf
    method_7383(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_9842[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: h.caz.g
const field_10010 = Math.pow(2, 24);
// 831 obf: h.caz.a
const field_10011 = Math.pow(2, 32);
// 831 obf: h.caz.c
const field_10012 = Math.pow(2, 40);

// 831 obf: h.caz.d
// 831 obf: h.caz
export const Packet = ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => {
    return new PacketImpl(arg0, arg1, arg2);
}) as ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => Packet) & {
    // 831 obf: h.caz._jlh
    method_7281: (
        arg0: {
            // 831 obf: h.length
            length: number;
        },
        arg1: unknown
    ) => number;

    // 831 obf: h.caz._jlj
    method_7282: (arg0: {
        // 831 obf: h.length
        length: number;
    }) => number;
};

// 831 obf: h.caz._jlh
Packet.method_7281 = (arg0, arg1: unknown): number => {
    return arg0.length + (arg1 ? 1 : 0) + 1;
};

// 831 obf: h.caz._jlj
Packet.method_7282 = (arg0): number => {
    return arg0.length * 2 + 2;
};
