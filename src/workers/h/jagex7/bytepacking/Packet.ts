import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 854 mapped synthetic type
export type Int64Parts = {
    // 854 obf: h._hta
    high: number;
    // 854 obf: h._htb
    low: number;
};

// 854 obf: h.bow

// 854 obf: h.bow.b
const field_9999 = 0;
// 854 obf: h.bow.h
const field_10000 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 854 obf: h.bow
export class Packet {
    // 854 obf: h.bow._jcx
    pos: number;
    // 854 obf: h.bow._jcy
    private field_9819: { method_7293: () => number; method_7294: () => number } | undefined;
    // 854 obf: h.bow._jfw
    field_9820!: number;

    // 854 obf: h.bow.data
    readonly data: ArrayBuffer;
    // 854 obf: h.bow._jcv
    private readonly field_9818: Uint8Array;

    // 854 obf: h.bow.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1308 ');
            } else {
                this.data = arg1;
                this.field_9818 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_9818 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_9819 = undefined;

        if (arg2 !== undefined) {
            this.field_9819 = arg2 as { method_7293: () => number; method_7294: () => number } | undefined;
        }
    }

    // 854 obf: h.bow.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 854 obf: h.bow._jcz
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 854 obf: h.bow._jda
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 854 obf: h.bow._jdc
    getPos(): number {
        return this.pos;
    }

    // 854 obf: h.bow.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 854 obf: h.bow._jde
    method_7291(): Uint8Array {
        return this.field_9818;
    }

    // 854 obf: h.bow._jdg
    method_7292(arg0: { method_7293: () => number; method_7294: () => number } | undefined): void {
        this.field_9819 = arg0;
    }

    // 854 obf: h.bow._jdh
    method_7295(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_9818[var1 - arg0] = this.field_9818[var1];
        }
        this.pos -= arg0;
    }

    // 854 obf: h.bow._ghz
    method_7296(arg0: number): void {
        this.field_9818[this.pos++] = arg0 & 255;
    }

    // 854 obf: h.bow._jdj
    method_7297(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 + this.field_9819!.method_7293()) & 255;
    }

    // 854 obf: h.bow._gib
    method_7298(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
        this.field_9818[this.pos++] = arg0 & 255;
    }

    // 854 obf: h.bow._jdl
    method_7299(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 >> 16) & 255;
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
        this.field_9818[this.pos++] = arg0 & 255;
    }

    // 854 obf: h.bow._jdn
    method_7300(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 >> 24) & 255;
        this.field_9818[this.pos++] = (arg0 >> 16) & 255;
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
        this.field_9818[this.pos++] = arg0 & 255;
    }

    // 854 obf: h.bow._jdp
    method_7301(arg0: Int64Parts): void {
        this.method_7300(arg0.high);
        this.method_7300(arg0.low);
    }

    // 854 obf: h.bow._jdq
    method_7302(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_7296(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_7298(arg0 + 32768);
            return;
        }
        throw new Error('1309 ' + arg0);
    }

    // 854 obf: h.bow._jdr
    method_7303(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_7296(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_7298(arg0 + 49152);
            return;
        }
        throw new Error('1310 ' + arg0);
    }

    // 854 obf: h.bow._jdt
    method_7304(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1311 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_9818[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 854 obf: h.bow._jdv
    method_7305(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 854 obf: h.bow._jdx
    method_7306(arg0: number[], arg1?: number, arg2?: number): void {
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

    // 854 obf: h.bow._jdy
    method_7307(arg0: string, arg1: unknown): void {
        if (arg1) {
            this.field_9818[this.pos++] = field_9999;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9818[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_9818[this.pos++] = 0;
    }

    // 854 obf: h.bow._jdz
    method_7308(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_9818[this.pos++] = (var2 >> 8) & 255;
            this.field_9818[this.pos++] = var2 & 255;
        }
        this.field_9818[this.pos++] = 0;
        this.field_9818[this.pos++] = 0;
    }

    // 854 obf: h.bow._jeb
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_9818.set(var1, this.pos);
        this.pos += arg2;
    }

    // 854 obf: h.bow._jec
    method_7309(arg0: number): void {
        this.field_9818[this.pos - arg0 - 1] = arg0;
    }

    // 854 obf: h.bow._jee
    method_7310(arg0: number): void {
        this.field_9818[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_9818[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 854 obf: h.bow._jef
    g1(): number {
        return this.field_9818[this.pos++];
    }

    // 854 obf: h.bow._jeg
    method_7311(): number {
        const var1 = this.field_9818[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jeh
    method_7312(): number {
        this.pos += 2;
        return (this.field_9818[this.pos - 2] << 8) + this.field_9818[this.pos - 1];
    }

    // 854 obf: h.bow._jej
    method_7313(): number {
        this.pos += 2;
        const var1 = (this.field_9818[this.pos - 2] << 8) + this.field_9818[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow.g3
    g3(): number {
        this.pos += 3;
        return (this.field_9818[this.pos - 3] << 16) + (this.field_9818[this.pos - 2] << 8) + this.field_9818[this.pos - 1];
    }

    // 854 obf: h.bow._jel
    method_7314(): number {
        this.pos += 3;
        const var1 = (this.field_9818[this.pos - 3] << 16) + (this.field_9818[this.pos - 2] << 8) + this.field_9818[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jen
    method_7315(): number {
        this.pos += 4;
        return (
            this.field_9818[this.pos - 4] * field_10001 +
            (this.field_9818[this.pos - 3] << 16) +
            (this.field_9818[this.pos - 2] << 8) +
            this.field_9818[this.pos - 1]
        );
    }

    // 854 obf: h.bow._jeo
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_9818[this.pos - 4] * field_10001 +
            (this.field_9818[this.pos - 3] << 16) +
            (this.field_9818[this.pos - 2] << 8) +
            this.field_9818[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jep
    method_7316(): number {
        this.pos += 5;
        return (
            this.field_9818[this.pos - 5] * field_10002 +
            this.field_9818[this.pos - 4] * field_10001 +
            (this.field_9818[this.pos - 3] << 16) +
            (this.field_9818[this.pos - 2] << 8) +
            this.field_9818[this.pos - 1]
        );
    }

    // 854 obf: h.bow._jer
    method_7317(): number {
        this.pos += 6;
        return (
            this.field_9818[this.pos - 6] * field_10003 +
            this.field_9818[this.pos - 5] * field_10002 +
            this.field_9818[this.pos - 4] * field_10001 +
            (this.field_9818[this.pos - 3] << 16) +
            (this.field_9818[this.pos - 2] << 8) +
            this.field_9818[this.pos - 1]
        );
    }

    // 854 obf: h.bow._jet
    method_7318(): Int64Parts {
        return {
            high: this.method_7315(),
            low: this.method_7315()
        };
    }

    // 854 obf: h.bow._jeu
    method_7319(): number {
        const var1 = this.field_9818[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_7312() - 32768;
        }
    }

    // 854 obf: h.bow._jev
    method_7320(): boolean {
        const var1 = this.field_9818[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 854 obf: h.bow._jex
    method_7321(): number {
        const var1 = this.field_9818[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_7312() - 49152;
        }
    }

    // 854 obf: h.bow._jey
    method_7322(): number {
        const var1 = this.field_9818[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_7312() - 32769;
        }
    }

    // 854 obf: h.bow._jez
    method_7323(): number {
        const var1 = (this.field_9818[this.pos++] - this.field_9819!.method_7293()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_9818[this.pos++] - this.field_9819!.method_7293()) & 255);
    }

    // 854 obf: h.bow._jfa
    method_7324(): boolean {
        const var1 = (this.field_9818[this.pos] - this.field_9819!.method_7294()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 854 obf: h.bow._jfc
    method_7325(): number {
        if (this.field_9818[this.pos] > 127) {
            return this.method_7315() & 0x7fffffff;
        } else {
            return this.method_7312();
        }
    }

    // 854 obf: h.bow._jfe
    method_7326(): number {
        if (this.field_9818[this.pos] > 127) {
            return this.method_7315() & 0x7fffffff;
        }
        const var1 = this.method_7312();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jfg
    method_7327(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1313 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_9818[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 854 obf: h.bow._jfh
    method_7328(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 854 obf: h.bow._jfi
    method_7329(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 854 obf: h.bow._jfj
    method_7330(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9999) {
                throw new Error('1314 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_7283(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 854 obf: h.bow._jfl
    method_7331(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9999) {
                throw new Error('1315 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_7312() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_7281(this.method_7312()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 854 obf: h.bow._jfm
    method_7332(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_9819!.method_7293()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_7281(var3));
        }
        return var1;
    }

    // 854 obf: h.bow._jfo
    method_7333(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 854 obf: h.bow._jfq
    method_7334(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_9819!.method_7293()) & 255;
        }
    }

    // 854 obf: h.bow._jfr
    method_7335(): number {
        return this.g1();
    }

    // 854 obf: h.bow._jft
    method_7336(): number {
        return this.method_7312();
    }

    // 854 obf: h.bow._jfv
    method_7337(): void {
        this.field_9820 = this.pos * 8;
    }

    // 854 obf: h.bow._jfy
    method_7338(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1316 ');
        }
        let var1 = this.field_9820 >> 3;
        let var2 = 8 - (this.field_9820 & 7);
        let var3 = 0;
        this.field_9820 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_9818[var1++] & field_10000[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_9818[var1] & field_10000[var2];
        } else {
            var3 += (this.field_9818[var1] >> (var2 - arg0)) & field_10000[arg0];
        }
        return var3;
    }

    // 854 obf: h.bow._jfz
    method_7339(arg0: number): number {
        return arg0 * 8 - this.field_9820;
    }

    // 854 obf: h.bow._jgb
    method_7340(): void {
        this.pos = Math.floor((this.field_9820 + 7) / 8);
    }

    // 854 obf: h.bow._jgc
    method_7341(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_9818[var2] >> 4) & 15).toString(16);
            var1 += (this.field_9818[var2] & 15).toString(16);
        }
        const var3 = BigInt.method_7287(var1, 16, 0);
        const var4 = (
            BigInt.method_7286 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_7286
        )(var3, arg0, arg1);
        let var5 = BigInt.method_7288(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_7298(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_7296((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 854 obf: h.bow._jge
    method_7342(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7300(var4);
            this.method_7300(var5);
        }
        this.pos = var1;
    }

    // 854 obf: h.bow._jgg
    method_7343(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7300(var4);
            this.method_7300(var5);
        }
        this.pos = var1;
    }

    // 854 obf: h.bow.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_9818[var1]);
        }
    }

    // 854 obf: h.bow._jgi
    method_7344(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 + 128) & 255;
    }

    // 854 obf: h.bow._jgj
    method_7345(arg0: number): void {
        this.field_9818[this.pos++] = (0 - arg0) & 255;
    }

    // 854 obf: h.bow._jgk
    method_7346(arg0: number): void {
        this.field_9818[this.pos++] = (128 - arg0) & 255;
    }

    // 854 obf: h.bow._jgm
    method_7347(): number {
        return (this.field_9818[this.pos++] - 128) & 255;
    }

    // 854 obf: h.bow._jgo
    method_7348(): number {
        return (0 - this.field_9818[this.pos++]) & 255;
    }

    // 854 obf: h.bow._jgp
    method_7349(): number {
        return (128 - this.field_9818[this.pos++]) & 255;
    }

    // 854 obf: h.bow._jgq
    method_7350(): number {
        const var1 = (this.field_9818[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jgr
    method_7351(): number {
        const var1 = (0 - this.field_9818[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jgt
    method_7352(): number {
        const var1 = (128 - this.field_9818[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jgv
    method_7353(arg0: number): void {
        this.field_9818[this.pos++] = arg0 & 255;
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
    }

    // 854 obf: h.bow._jgx
    method_7354(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
        this.field_9818[this.pos++] = (arg0 + 128) & 255;
    }

    // 854 obf: h.bow._jgy
    method_7355(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 + 128) & 255;
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
    }

    // 854 obf: h.bow._jgz
    method_7356(): number {
        this.pos += 2;
        return (this.field_9818[this.pos - 1] << 8) + this.field_9818[this.pos - 2];
    }

    // 854 obf: h.bow._jha
    method_7357(): number {
        this.pos += 2;
        return (this.field_9818[this.pos - 2] << 8) + ((this.field_9818[this.pos - 1] - 128) & 255);
    }

    // 854 obf: h.bow._jhc
    method_7358(): number {
        this.pos += 2;
        return (this.field_9818[this.pos - 1] << 8) + ((this.field_9818[this.pos - 2] - 128) & 255);
    }

    // 854 obf: h.bow._jhe
    method_7359(): number {
        this.pos += 2;
        const var1 = (this.field_9818[this.pos - 1] << 8) + this.field_9818[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jhg
    method_7360(): number {
        this.pos += 2;
        const var1 = (this.field_9818[this.pos - 2] << 8) + ((this.field_9818[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jhi
    method_7361(): number {
        this.pos += 2;
        const var1 = (this.field_9818[this.pos - 1] << 8) + ((this.field_9818[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jhj
    method_7362(arg0: number): void {
        this.field_9818[this.pos++] = arg0 & 255;
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
        this.field_9818[this.pos++] = (arg0 >> 16) & 255;
    }

    // 854 obf: h.bow._jhl
    method_7363(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 >> 16) & 255;
        this.field_9818[this.pos++] = arg0 & 255;
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
    }

    // 854 obf: h.bow._jhm
    method_7364(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
        this.field_9818[this.pos++] = (arg0 >> 16) & 255;
        this.field_9818[this.pos++] = arg0 & 255;
    }

    // 854 obf: h.bow._jho
    method_7365(): number {
        this.pos += 3;
        return (
            ((this.field_9818[this.pos - 1] & 255) << 16) +
            ((this.field_9818[this.pos - 2] & 255) << 8) +
            (this.field_9818[this.pos - 3] & 255)
        );
    }

    // 854 obf: h.bow._jhp
    method_7366(): number {
        this.pos += 3;
        return (
            ((this.field_9818[this.pos - 3] & 255) << 16) +
            ((this.field_9818[this.pos - 1] & 255) << 8) +
            (this.field_9818[this.pos - 2] & 255)
        );
    }

    // 854 obf: h.bow._jhr
    method_7367(): number {
        this.pos += 3;
        return (
            ((this.field_9818[this.pos - 2] & 255) << 16) +
            ((this.field_9818[this.pos - 3] & 255) << 8) +
            (this.field_9818[this.pos - 1] & 255)
        );
    }

    // 854 obf: h.bow._jhs
    method_7368(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9818[this.pos - 1] & 255) << 16) +
            ((this.field_9818[this.pos - 2] & 255) << 8) +
            (this.field_9818[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jhu
    method_7369(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9818[this.pos - 3] & 255) << 16) +
            ((this.field_9818[this.pos - 1] & 255) << 8) +
            (this.field_9818[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jhw
    method_7370(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9818[this.pos - 2] & 255) << 16) +
            ((this.field_9818[this.pos - 3] & 255) << 8) +
            (this.field_9818[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jhx
    method_7371(arg0: number): void {
        this.field_9818[this.pos++] = arg0 & 255;
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
        this.field_9818[this.pos++] = (arg0 >> 16) & 255;
        this.field_9818[this.pos++] = (arg0 >> 24) & 255;
    }

    // 854 obf: h.bow._jhy
    method_7372(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
        this.field_9818[this.pos++] = arg0 & 255;
        this.field_9818[this.pos++] = (arg0 >> 24) & 255;
        this.field_9818[this.pos++] = (arg0 >> 16) & 255;
    }

    // 854 obf: h.bow._jhz
    method_7373(arg0: number): void {
        this.field_9818[this.pos++] = (arg0 >> 16) & 255;
        this.field_9818[this.pos++] = (arg0 >> 24) & 255;
        this.field_9818[this.pos++] = arg0 & 255;
        this.field_9818[this.pos++] = (arg0 >> 8) & 255;
    }

    // 854 obf: h.bow._jia
    method_7374(): number {
        this.pos += 4;
        return (
            ((this.field_9818[this.pos - 1] & 255) << 24) +
            ((this.field_9818[this.pos - 2] & 255) << 16) +
            ((this.field_9818[this.pos - 3] & 255) << 8) +
            (this.field_9818[this.pos - 4] & 255)
        );
    }

    // 854 obf: h.bow._jic
    method_7375(): number {
        this.pos += 4;
        return (
            ((this.field_9818[this.pos - 2] & 255) << 24) +
            ((this.field_9818[this.pos - 1] & 255) << 16) +
            ((this.field_9818[this.pos - 4] & 255) << 8) +
            (this.field_9818[this.pos - 3] & 255)
        );
    }

    // 854 obf: h.bow._jid
    method_7376(): number {
        this.pos += 4;
        return (
            ((this.field_9818[this.pos - 3] & 255) << 24) +
            ((this.field_9818[this.pos - 4] & 255) << 16) +
            ((this.field_9818[this.pos - 1] & 255) << 8) +
            (this.field_9818[this.pos - 2] & 255)
        );
    }

    // 854 obf: h.bow._jie
    method_7377(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9818[this.pos - 1] & 255) << 24) +
            ((this.field_9818[this.pos - 2] & 255) << 16) +
            ((this.field_9818[this.pos - 3] & 255) << 8) +
            (this.field_9818[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jif
    method_7378(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9818[this.pos - 2] & 255) << 24) +
            ((this.field_9818[this.pos - 1] & 255) << 16) +
            ((this.field_9818[this.pos - 4] & 255) << 8) +
            (this.field_9818[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jih
    method_7379(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9818[this.pos - 3] & 255) << 24) +
            ((this.field_9818[this.pos - 4] & 255) << 16) +
            ((this.field_9818[this.pos - 1] & 255) << 8) +
            (this.field_9818[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 854 obf: h.bow._jij
    method_7380(arg0: Int64Parts): void {
        this.method_7371(arg0.high);
        this.method_7371(arg0.low);
    }

    // 854 obf: h.bow._jil
    method_7381(arg0: Int64Parts): void {
        this.method_7372(arg0.high);
        this.method_7372(arg0.low);
    }

    // 854 obf: h.bow._jim
    method_7382(arg0: Int64Parts): void {
        this.method_7373(arg0.high);
        this.method_7373(arg0.low);
    }

    // 854 obf: h.bow._jio
    method_7383(): Int64Parts {
        return {
            high: this.method_7374(),
            low: this.method_7374()
        };
    }

    // 854 obf: h.bow._jip
    method_7384(): Int64Parts {
        return {
            high: this.method_7375(),
            low: this.method_7375()
        };
    }

    // 854 obf: h.bow._jiq
    method_7385(): Int64Parts {
        return {
            high: this.method_7376(),
            low: this.method_7376()
        };
    }

    // 854 obf: h.bow._jir
    method_7386(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9818[this.pos++] = var1[var2];
        }
    }

    // 854 obf: h.bow._jit
    method_7387(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_9818[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 854 obf: h.bow._jiv
    method_7388(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9818[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 854 obf: h.bow._jiw
    method_7389(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_9818[this.pos++];
        }
    }

    // 854 obf: h.bow._jix
    method_7390(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_9818[this.pos++] - 128) & 255;
        }
    }

    // 854 obf: h.bow._jiy
    method_7391(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_9818[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
    // 854 obf: h.bow._jiz
    static readonly method_7289: (
        arg0: {
            // 854 obf: h.length
            length: number;
        },
        arg1: unknown
    ) => number = (arg0, arg1: unknown): number => {
        return arg0.length + (arg1 ? 1 : 0) + 1;
    };
    // 854 obf: h.bow._jja
    static readonly method_7290: (arg0: {
        // 854 obf: h.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 854 obf: h.bow.g
const field_10001 = Math.pow(2, 24);
// 854 obf: h.bow.a
const field_10002 = Math.pow(2, 32);
// 854 obf: h.bow.c
const field_10003 = Math.pow(2, 40);

// 854 obf: h.bow.d
