import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 855 mapped synthetic type
export type Int64Parts = {
    // 855 obf: i._htl
    high: number;
    // 855 obf: i._htm
    low: number;
};

// 855 obf: i.bxr

// 855 obf: i.bxr.b
const field_9940 = 0;
// 855 obf: i.bxr.h
const field_9941 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 855 obf: i.bxr
export class Packet {
    // 855 obf: i.bxr._jda
    pos: number;
    // 855 obf: i.bxr._jdb
    private field_9775: { method_7296: () => number; method_7297: () => number } | undefined;
    // 855 obf: i.bxr._jfv
    field_9776!: number;

    // 855 obf: i.bxr.data
    readonly data: ArrayBuffer;
    // 855 obf: i.bxr._jcz
    private readonly field_9774: Uint8Array;

    // 855 obf: i.bxr.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1099 ');
            } else {
                this.data = arg1;
                this.field_9774 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_9774 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_9775 = undefined;

        if (arg2 !== undefined) {
            this.field_9775 = arg2 as { method_7296: () => number; method_7297: () => number } | undefined;
        }
    }

    // 855 obf: i.bxr.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 855 obf: i.bxr._jdc
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 855 obf: i.bxr._jde
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 855 obf: i.bxr._jdf
    getPos(): number {
        return this.pos;
    }

    // 855 obf: i.bxr.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 855 obf: i.bxr._jdg
    method_7294(): Uint8Array {
        return this.field_9774;
    }

    // 855 obf: i.bxr._jdh
    method_7295(arg0: { method_7296: () => number; method_7297: () => number } | undefined): void {
        this.field_9775 = arg0;
    }

    // 855 obf: i.bxr._jdi
    method_7298(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_9774[var1 - arg0] = this.field_9774[var1];
        }
        this.pos -= arg0;
    }

    // 855 obf: i.bxr._ghr
    method_7299(arg0: number): void {
        this.field_9774[this.pos++] = arg0 & 255;
    }

    // 855 obf: i.bxr._jdj
    method_7300(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 + this.field_9775!.method_7296()) & 255;
    }

    // 855 obf: i.bxr._ghs
    method_7301(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
        this.field_9774[this.pos++] = arg0 & 255;
    }

    // 855 obf: i.bxr._jdl
    method_7302(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 >> 16) & 255;
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
        this.field_9774[this.pos++] = arg0 & 255;
    }

    // 855 obf: i.bxr._jdn
    method_7303(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 >> 24) & 255;
        this.field_9774[this.pos++] = (arg0 >> 16) & 255;
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
        this.field_9774[this.pos++] = arg0 & 255;
    }

    // 855 obf: i.bxr._jdp
    method_7304(arg0: Int64Parts): void {
        this.method_7303(arg0.high);
        this.method_7303(arg0.low);
    }

    // 855 obf: i.bxr._jdr
    method_7305(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_7299(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_7301(arg0 + 32768);
            return;
        }
        throw new Error('1100 ' + arg0);
    }

    // 855 obf: i.bxr._jds
    method_7306(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_7299(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_7301(arg0 + 49152);
            return;
        }
        throw new Error('1101 ' + arg0);
    }

    // 855 obf: i.bxr._jdu
    method_7307(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1102 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_9774[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 855 obf: i.bxr._jdw
    method_7308(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 855 obf: i.bxr._jdx
    method_7309(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('1103 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 855 obf: i.bxr._jdy
    method_7310(arg0: string, arg1: unknown): void {
        if (arg1) {
            this.field_9774[this.pos++] = field_9940;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9774[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_9774[this.pos++] = 0;
    }

    // 855 obf: i.bxr._jea
    method_7311(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_9774[this.pos++] = (var2 >> 8) & 255;
            this.field_9774[this.pos++] = var2 & 255;
        }
        this.field_9774[this.pos++] = 0;
        this.field_9774[this.pos++] = 0;
    }

    // 855 obf: i.bxr._jeb
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_9774.set(var1, this.pos);
        this.pos += arg2;
    }

    // 855 obf: i.bxr._jed
    method_7312(arg0: number): void {
        this.field_9774[this.pos - arg0 - 1] = arg0;
    }

    // 855 obf: i.bxr._jee
    method_7313(arg0: number): void {
        this.field_9774[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_9774[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 855 obf: i.bxr._jeg
    g1(): number {
        return this.field_9774[this.pos++];
    }

    // 855 obf: i.bxr._jeh
    method_7314(): number {
        const var1 = this.field_9774[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jei
    method_7315(): number {
        this.pos += 2;
        return (this.field_9774[this.pos - 2] << 8) + this.field_9774[this.pos - 1];
    }

    // 855 obf: i.bxr._jej
    method_7316(): number {
        this.pos += 2;
        const var1 = (this.field_9774[this.pos - 2] << 8) + this.field_9774[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr.g3
    g3(): number {
        this.pos += 3;
        return (this.field_9774[this.pos - 3] << 16) + (this.field_9774[this.pos - 2] << 8) + this.field_9774[this.pos - 1];
    }

    // 855 obf: i.bxr._jek
    method_7317(): number {
        this.pos += 3;
        const var1 = (this.field_9774[this.pos - 3] << 16) + (this.field_9774[this.pos - 2] << 8) + this.field_9774[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jem
    method_7318(): number {
        this.pos += 4;
        return (
            this.field_9774[this.pos - 4] * field_9942 +
            (this.field_9774[this.pos - 3] << 16) +
            (this.field_9774[this.pos - 2] << 8) +
            this.field_9774[this.pos - 1]
        );
    }

    // 855 obf: i.bxr._jeo
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_9774[this.pos - 4] * field_9942 +
            (this.field_9774[this.pos - 3] << 16) +
            (this.field_9774[this.pos - 2] << 8) +
            this.field_9774[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jep
    method_7319(): number {
        this.pos += 5;
        return (
            this.field_9774[this.pos - 5] * field_9943 +
            this.field_9774[this.pos - 4] * field_9942 +
            (this.field_9774[this.pos - 3] << 16) +
            (this.field_9774[this.pos - 2] << 8) +
            this.field_9774[this.pos - 1]
        );
    }

    // 855 obf: i.bxr._jeq
    method_7320(): number {
        this.pos += 6;
        return (
            this.field_9774[this.pos - 6] * field_9944 +
            this.field_9774[this.pos - 5] * field_9943 +
            this.field_9774[this.pos - 4] * field_9942 +
            (this.field_9774[this.pos - 3] << 16) +
            (this.field_9774[this.pos - 2] << 8) +
            this.field_9774[this.pos - 1]
        );
    }

    // 855 obf: i.bxr._jer
    method_7321(): Int64Parts {
        return {
            high: this.method_7318(),
            low: this.method_7318()
        };
    }

    // 855 obf: i.bxr._jes
    method_7322(): number {
        const var1 = this.field_9774[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_7315() - 32768;
        }
    }

    // 855 obf: i.bxr._jeu
    method_7323(): boolean {
        const var1 = this.field_9774[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 855 obf: i.bxr._jev
    method_7324(): number {
        const var1 = this.field_9774[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_7315() - 49152;
        }
    }

    // 855 obf: i.bxr._jew
    method_7325(): number {
        const var1 = this.field_9774[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_7315() - 32769;
        }
    }

    // 855 obf: i.bxr._jey
    method_7326(): number {
        const var1 = (this.field_9774[this.pos++] - this.field_9775!.method_7296()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_9774[this.pos++] - this.field_9775!.method_7296()) & 255);
    }

    // 855 obf: i.bxr._jfa
    method_7327(): boolean {
        const var1 = (this.field_9774[this.pos] - this.field_9775!.method_7297()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 855 obf: i.bxr._jfc
    method_7328(): number {
        if (this.field_9774[this.pos] > 127) {
            return this.method_7318() & 0x7fffffff;
        } else {
            return this.method_7315();
        }
    }

    // 855 obf: i.bxr._jfd
    method_7329(): number {
        if (this.field_9774[this.pos] > 127) {
            return this.method_7318() & 0x7fffffff;
        }
        const var1 = this.method_7315();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jfe
    method_7330(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1104 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_9774[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 855 obf: i.bxr._jfg
    method_7331(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 855 obf: i.bxr._jfi
    method_7332(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 855 obf: i.bxr._jfk
    method_7333(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9940) {
                throw new Error('1105 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_7286(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 855 obf: i.bxr._jfl
    method_7334(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9940) {
                throw new Error('1106 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_7315() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_7284(this.method_7315()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 855 obf: i.bxr._jfm
    method_7335(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_9775!.method_7296()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_7284(var3));
        }
        return var1;
    }

    // 855 obf: i.bxr._jfo
    method_7336(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 855 obf: i.bxr._jfp
    method_7337(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_9775!.method_7296()) & 255;
        }
    }

    // 855 obf: i.bxr._jfq
    method_7338(): number {
        return this.g1();
    }

    // 855 obf: i.bxr._jfr
    method_7339(): number {
        return this.method_7315();
    }

    // 855 obf: i.bxr._jft
    method_7340(): void {
        this.field_9776 = this.pos * 8;
    }

    // 855 obf: i.bxr._jfx
    method_7341(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1107 ');
        }
        let var1 = this.field_9776 >> 3;
        let var2 = 8 - (this.field_9776 & 7);
        let var3 = 0;
        this.field_9776 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_9774[var1++] & field_9941[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_9774[var1] & field_9941[var2];
        } else {
            var3 += (this.field_9774[var1] >> (var2 - arg0)) & field_9941[arg0];
        }
        return var3;
    }

    // 855 obf: i.bxr._jfz
    method_7342(arg0: number): number {
        return arg0 * 8 - this.field_9776;
    }

    // 855 obf: i.bxr._jgb
    method_7343(): void {
        this.pos = Math.floor((this.field_9776 + 7) / 8);
    }

    // 855 obf: i.bxr._jgc
    method_7344(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_9774[var2] >> 4) & 15).toString(16);
            var1 += (this.field_9774[var2] & 15).toString(16);
        }
        const var3 = BigInt.method_7290(var1, 16, 0);
        const var4 = (
            BigInt.method_7289 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_7289
        )(var3, arg0, arg1);
        let var5 = BigInt.method_7291(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_7301(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_7299((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 855 obf: i.bxr._jgd
    method_7345(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7303(var4);
            this.method_7303(var5);
        }
        this.pos = var1;
    }

    // 855 obf: i.bxr._jgf
    method_7346(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7303(var4);
            this.method_7303(var5);
        }
        this.pos = var1;
    }

    // 855 obf: i.bxr.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_9774[var1]);
        }
    }

    // 855 obf: i.bxr._jgg
    method_7347(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 + 128) & 255;
    }

    // 855 obf: i.bxr._jgi
    method_7348(arg0: number): void {
        this.field_9774[this.pos++] = (0 - arg0) & 255;
    }

    // 855 obf: i.bxr._jgk
    method_7349(arg0: number): void {
        this.field_9774[this.pos++] = (128 - arg0) & 255;
    }

    // 855 obf: i.bxr._jgm
    method_7350(): number {
        return (this.field_9774[this.pos++] - 128) & 255;
    }

    // 855 obf: i.bxr._jgo
    method_7351(): number {
        return (0 - this.field_9774[this.pos++]) & 255;
    }

    // 855 obf: i.bxr._jgq
    method_7352(): number {
        return (128 - this.field_9774[this.pos++]) & 255;
    }

    // 855 obf: i.bxr._jgr
    method_7353(): number {
        const var1 = (this.field_9774[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jgs
    method_7354(): number {
        const var1 = (0 - this.field_9774[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jgu
    method_7355(): number {
        const var1 = (128 - this.field_9774[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jgw
    method_7356(arg0: number): void {
        this.field_9774[this.pos++] = arg0 & 255;
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
    }

    // 855 obf: i.bxr._jgx
    method_7357(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
        this.field_9774[this.pos++] = (arg0 + 128) & 255;
    }

    // 855 obf: i.bxr._jgz
    method_7358(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 + 128) & 255;
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
    }

    // 855 obf: i.bxr._jha
    method_7359(): number {
        this.pos += 2;
        return (this.field_9774[this.pos - 1] << 8) + this.field_9774[this.pos - 2];
    }

    // 855 obf: i.bxr._jhb
    method_7360(): number {
        this.pos += 2;
        return (this.field_9774[this.pos - 2] << 8) + ((this.field_9774[this.pos - 1] - 128) & 255);
    }

    // 855 obf: i.bxr._jhc
    method_7361(): number {
        this.pos += 2;
        return (this.field_9774[this.pos - 1] << 8) + ((this.field_9774[this.pos - 2] - 128) & 255);
    }

    // 855 obf: i.bxr._jhd
    method_7362(): number {
        this.pos += 2;
        const var1 = (this.field_9774[this.pos - 1] << 8) + this.field_9774[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jhe
    method_7363(): number {
        this.pos += 2;
        const var1 = (this.field_9774[this.pos - 2] << 8) + ((this.field_9774[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jhf
    method_7364(): number {
        this.pos += 2;
        const var1 = (this.field_9774[this.pos - 1] << 8) + ((this.field_9774[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jhg
    method_7365(arg0: number): void {
        this.field_9774[this.pos++] = arg0 & 255;
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
        this.field_9774[this.pos++] = (arg0 >> 16) & 255;
    }

    // 855 obf: i.bxr._jhh
    method_7366(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 >> 16) & 255;
        this.field_9774[this.pos++] = arg0 & 255;
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
    }

    // 855 obf: i.bxr._jhi
    method_7367(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
        this.field_9774[this.pos++] = (arg0 >> 16) & 255;
        this.field_9774[this.pos++] = arg0 & 255;
    }

    // 855 obf: i.bxr._jhj
    method_7368(): number {
        this.pos += 3;
        return (
            ((this.field_9774[this.pos - 1] & 255) << 16) +
            ((this.field_9774[this.pos - 2] & 255) << 8) +
            (this.field_9774[this.pos - 3] & 255)
        );
    }

    // 855 obf: i.bxr._jhl
    method_7369(): number {
        this.pos += 3;
        return (
            ((this.field_9774[this.pos - 3] & 255) << 16) +
            ((this.field_9774[this.pos - 1] & 255) << 8) +
            (this.field_9774[this.pos - 2] & 255)
        );
    }

    // 855 obf: i.bxr._jhn
    method_7370(): number {
        this.pos += 3;
        return (
            ((this.field_9774[this.pos - 2] & 255) << 16) +
            ((this.field_9774[this.pos - 3] & 255) << 8) +
            (this.field_9774[this.pos - 1] & 255)
        );
    }

    // 855 obf: i.bxr._jhp
    method_7371(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9774[this.pos - 1] & 255) << 16) +
            ((this.field_9774[this.pos - 2] & 255) << 8) +
            (this.field_9774[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jhq
    method_7372(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9774[this.pos - 3] & 255) << 16) +
            ((this.field_9774[this.pos - 1] & 255) << 8) +
            (this.field_9774[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jhr
    method_7373(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9774[this.pos - 2] & 255) << 16) +
            ((this.field_9774[this.pos - 3] & 255) << 8) +
            (this.field_9774[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jht
    method_7374(arg0: number): void {
        this.field_9774[this.pos++] = arg0 & 255;
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
        this.field_9774[this.pos++] = (arg0 >> 16) & 255;
        this.field_9774[this.pos++] = (arg0 >> 24) & 255;
    }

    // 855 obf: i.bxr._jhv
    method_7375(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
        this.field_9774[this.pos++] = arg0 & 255;
        this.field_9774[this.pos++] = (arg0 >> 24) & 255;
        this.field_9774[this.pos++] = (arg0 >> 16) & 255;
    }

    // 855 obf: i.bxr._jhx
    method_7376(arg0: number): void {
        this.field_9774[this.pos++] = (arg0 >> 16) & 255;
        this.field_9774[this.pos++] = (arg0 >> 24) & 255;
        this.field_9774[this.pos++] = arg0 & 255;
        this.field_9774[this.pos++] = (arg0 >> 8) & 255;
    }

    // 855 obf: i.bxr._jhz
    method_7377(): number {
        this.pos += 4;
        return (
            ((this.field_9774[this.pos - 1] & 255) << 24) +
            ((this.field_9774[this.pos - 2] & 255) << 16) +
            ((this.field_9774[this.pos - 3] & 255) << 8) +
            (this.field_9774[this.pos - 4] & 255)
        );
    }

    // 855 obf: i.bxr._jia
    method_7378(): number {
        this.pos += 4;
        return (
            ((this.field_9774[this.pos - 2] & 255) << 24) +
            ((this.field_9774[this.pos - 1] & 255) << 16) +
            ((this.field_9774[this.pos - 4] & 255) << 8) +
            (this.field_9774[this.pos - 3] & 255)
        );
    }

    // 855 obf: i.bxr._jic
    method_7379(): number {
        this.pos += 4;
        return (
            ((this.field_9774[this.pos - 3] & 255) << 24) +
            ((this.field_9774[this.pos - 4] & 255) << 16) +
            ((this.field_9774[this.pos - 1] & 255) << 8) +
            (this.field_9774[this.pos - 2] & 255)
        );
    }

    // 855 obf: i.bxr._jie
    method_7380(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9774[this.pos - 1] & 255) << 24) +
            ((this.field_9774[this.pos - 2] & 255) << 16) +
            ((this.field_9774[this.pos - 3] & 255) << 8) +
            (this.field_9774[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jig
    method_7381(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9774[this.pos - 2] & 255) << 24) +
            ((this.field_9774[this.pos - 1] & 255) << 16) +
            ((this.field_9774[this.pos - 4] & 255) << 8) +
            (this.field_9774[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jih
    method_7382(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9774[this.pos - 3] & 255) << 24) +
            ((this.field_9774[this.pos - 4] & 255) << 16) +
            ((this.field_9774[this.pos - 1] & 255) << 8) +
            (this.field_9774[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 855 obf: i.bxr._jii
    method_7383(arg0: Int64Parts): void {
        this.method_7374(arg0.high);
        this.method_7374(arg0.low);
    }

    // 855 obf: i.bxr._jik
    method_7384(arg0: Int64Parts): void {
        this.method_7375(arg0.high);
        this.method_7375(arg0.low);
    }

    // 855 obf: i.bxr._jim
    method_7385(arg0: Int64Parts): void {
        this.method_7376(arg0.high);
        this.method_7376(arg0.low);
    }

    // 855 obf: i.bxr._jio
    method_7386(): Int64Parts {
        return {
            high: this.method_7377(),
            low: this.method_7377()
        };
    }

    // 855 obf: i.bxr._jiq
    method_7387(): Int64Parts {
        return {
            high: this.method_7378(),
            low: this.method_7378()
        };
    }

    // 855 obf: i.bxr._jir
    method_7388(): Int64Parts {
        return {
            high: this.method_7379(),
            low: this.method_7379()
        };
    }

    // 855 obf: i.bxr._jit
    method_7389(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9774[this.pos++] = var1[var2];
        }
    }

    // 855 obf: i.bxr._jiv
    method_7390(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_9774[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 855 obf: i.bxr._jiw
    method_7391(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9774[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 855 obf: i.bxr._jiy
    method_7392(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_9774[this.pos++];
        }
    }

    // 855 obf: i.bxr._jiz
    method_7393(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_9774[this.pos++] - 128) & 255;
        }
    }

    // 855 obf: i.bxr._jjb
    method_7394(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_9774[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
    // 855 obf: i.bxr._jjc
    static readonly method_7292: (
        arg0: {
            // 855 obf: i.length
            length: number;
        },
        arg1: unknown
    ) => number = (arg0, arg1: unknown): number => {
        return arg0.length + (arg1 ? 1 : 0) + 1;
    };
    // 855 obf: i.bxr._jjd
    static readonly method_7293: (arg0: {
        // 855 obf: i.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 855 obf: i.bxr.g
const field_9942 = Math.pow(2, 24);
// 855 obf: i.bxr.a
const field_9943 = Math.pow(2, 32);
// 855 obf: i.bxr.c
const field_9944 = Math.pow(2, 40);

// 855 obf: i.bxr.d
