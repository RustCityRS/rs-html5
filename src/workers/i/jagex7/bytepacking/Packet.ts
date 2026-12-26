import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 822 mapped synthetic type
export type Int64Parts = {
    // 822 obf: i._hri
    high: number;
    // 822 obf: i._hrk
    low: number;
};

// 822 obf: i.gd

// 822 obf: i.gd
export type Packet = PacketImpl;

// 822 obf: i.gd.b
const field_9966 = 0;
// 822 obf: i.gd.h
const field_9967 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 822 obf: i.gd
class PacketImpl {
    // 822 obf: i.gd._izi
    pos: number;
    // 822 obf: i.gd._izj
    private field_9800: { method_7309: () => number; method_7310: () => number } | undefined;
    // 822 obf: i.gd._jci
    field_9801!: number;

    // 822 obf: i.gd.data
    readonly data: ArrayBuffer;
    // 822 obf: i.gd._izh
    private readonly field_9799: Uint8Array;

    // 822 obf: i.gd.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1044 ');
            } else {
                this.data = arg1;
                this.field_9799 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_9799 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_9800 = undefined;

        if (arg2 !== undefined) {
            this.field_9800 = arg2 as { method_7309: () => number; method_7310: () => number } | undefined;
        }
    }

    // 822 obf: i.gd.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 822 obf: i.gd._izl
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 822 obf: i.gd._izn
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 822 obf: i.gd._izp
    getPos(): number {
        return this.pos;
    }

    // 822 obf: i.gd.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 822 obf: i.gd._izr
    method_7307(): Uint8Array {
        return this.field_9799;
    }

    // 822 obf: i.gd._izs
    method_7308(arg0: { method_7309: () => number; method_7310: () => number } | undefined): void {
        this.field_9800 = arg0;
    }

    // 822 obf: i.gd._izu
    method_7311(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_9799[var1 - arg0] = this.field_9799[var1];
        }
        this.pos -= arg0;
    }

    // 822 obf: i.gd._giw
    method_7312(arg0: number): void {
        this.field_9799[this.pos++] = arg0 & 255;
    }

    // 822 obf: i.gd._izv
    method_7313(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 + this.field_9800!.method_7309()) & 255;
    }

    // 822 obf: i.gd._giy
    method_7314(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
        this.field_9799[this.pos++] = arg0 & 255;
    }

    // 822 obf: i.gd._izx
    method_7315(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 >> 16) & 255;
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
        this.field_9799[this.pos++] = arg0 & 255;
    }

    // 822 obf: i.gd._izy
    method_7316(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 >> 24) & 255;
        this.field_9799[this.pos++] = (arg0 >> 16) & 255;
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
        this.field_9799[this.pos++] = arg0 & 255;
    }

    // 822 obf: i.gd._izz
    method_7317(arg0: Int64Parts): void {
        this.method_7316(arg0.high);
        this.method_7316(arg0.low);
    }

    // 822 obf: i.gd._jaa
    method_7318(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_7312(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_7314(arg0 + 32768);
            return;
        }
        throw new Error('1045 ' + arg0);
    }

    // 822 obf: i.gd._jab
    method_7319(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_7312(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_7314(arg0 + 49152);
            return;
        }
        throw new Error('1046 ' + arg0);
    }

    // 822 obf: i.gd._jac
    method_7320(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1047 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_9799[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 822 obf: i.gd._jad
    method_7321(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 822 obf: i.gd._jae
    method_7322(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('1048 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 822 obf: i.gd._jag
    method_7323(arg0: string, arg1: unknown): void {
        if (arg1) {
            this.field_9799[this.pos++] = field_9966;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9799[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_9799[this.pos++] = 0;
    }

    // 822 obf: i.gd._jai
    method_7324(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_9799[this.pos++] = (var2 >> 8) & 255;
            this.field_9799[this.pos++] = var2 & 255;
        }
        this.field_9799[this.pos++] = 0;
        this.field_9799[this.pos++] = 0;
    }

    // 822 obf: i.gd._jaj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_9799.set(var1, this.pos);
        this.pos += arg2;
    }

    // 822 obf: i.gd._jal
    method_7325(arg0: number): void {
        this.field_9799[this.pos - arg0 - 1] = arg0;
    }

    // 822 obf: i.gd._jam
    method_7326(arg0: number): void {
        this.field_9799[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_9799[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 822 obf: i.gd._jao
    g1(): number {
        return this.field_9799[this.pos++];
    }

    // 822 obf: i.gd._jap
    method_7327(): number {
        const var1 = this.field_9799[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jar
    method_7328(): number {
        this.pos += 2;
        return (this.field_9799[this.pos - 2] << 8) + this.field_9799[this.pos - 1];
    }

    // 822 obf: i.gd._jas
    method_7329(): number {
        this.pos += 2;
        const var1 = (this.field_9799[this.pos - 2] << 8) + this.field_9799[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd.g3
    g3(): number {
        this.pos += 3;
        return (this.field_9799[this.pos - 3] << 16) + (this.field_9799[this.pos - 2] << 8) + this.field_9799[this.pos - 1];
    }

    // 822 obf: i.gd._jau
    method_7330(): number {
        this.pos += 3;
        const var1 = (this.field_9799[this.pos - 3] << 16) + (this.field_9799[this.pos - 2] << 8) + this.field_9799[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jaw
    method_7331(): number {
        this.pos += 4;
        return (
            this.field_9799[this.pos - 4] * field_9968 +
            (this.field_9799[this.pos - 3] << 16) +
            (this.field_9799[this.pos - 2] << 8) +
            this.field_9799[this.pos - 1]
        );
    }

    // 822 obf: i.gd._jax
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_9799[this.pos - 4] * field_9968 +
            (this.field_9799[this.pos - 3] << 16) +
            (this.field_9799[this.pos - 2] << 8) +
            this.field_9799[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jaz
    method_7332(): number {
        this.pos += 5;
        return (
            this.field_9799[this.pos - 5] * field_9969 +
            this.field_9799[this.pos - 4] * field_9968 +
            (this.field_9799[this.pos - 3] << 16) +
            (this.field_9799[this.pos - 2] << 8) +
            this.field_9799[this.pos - 1]
        );
    }

    // 822 obf: i.gd._jbb
    method_7333(): number {
        this.pos += 6;
        return (
            this.field_9799[this.pos - 6] * field_9970 +
            this.field_9799[this.pos - 5] * field_9969 +
            this.field_9799[this.pos - 4] * field_9968 +
            (this.field_9799[this.pos - 3] << 16) +
            (this.field_9799[this.pos - 2] << 8) +
            this.field_9799[this.pos - 1]
        );
    }

    // 822 obf: i.gd._jbc
    method_7334(): Int64Parts {
        return {
            high: this.method_7331(),
            low: this.method_7331()
        };
    }

    // 822 obf: i.gd._jbe
    method_7335(): number {
        const var1 = this.field_9799[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_7328() - 32768;
        }
    }

    // 822 obf: i.gd._jbg
    method_7336(): boolean {
        const var1 = this.field_9799[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 822 obf: i.gd._jbi
    method_7337(): number {
        const var1 = this.field_9799[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_7328() - 49152;
        }
    }

    // 822 obf: i.gd._jbk
    method_7338(): number {
        const var1 = this.field_9799[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_7328() - 32769;
        }
    }

    // 822 obf: i.gd._jbm
    method_7339(): number {
        const var1 = (this.field_9799[this.pos++] - this.field_9800!.method_7309()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_9799[this.pos++] - this.field_9800!.method_7309()) & 255);
    }

    // 822 obf: i.gd._jbn
    method_7340(): boolean {
        const var1 = (this.field_9799[this.pos] - this.field_9800!.method_7310()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 822 obf: i.gd._jbo
    method_7341(): number {
        if (this.field_9799[this.pos] > 127) {
            return this.method_7331() & 0x7fffffff;
        } else {
            return this.method_7328();
        }
    }

    // 822 obf: i.gd._jbq
    method_7342(): number {
        if (this.field_9799[this.pos] > 127) {
            return this.method_7331() & 0x7fffffff;
        }
        const var1 = this.method_7328();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jbs
    method_7343(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1049 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_9799[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 822 obf: i.gd._jbt
    method_7344(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 822 obf: i.gd._jbv
    method_7345(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 822 obf: i.gd._jbw
    method_7346(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9966) {
                throw new Error('1050 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_7299(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 822 obf: i.gd._jbx
    method_7347(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9966) {
                throw new Error('1051 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_7328() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_7297(this.method_7328()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 822 obf: i.gd._jby
    method_7348(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_9800!.method_7309()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_7297(var3));
        }
        return var1;
    }

    // 822 obf: i.gd._jca
    method_7349(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 822 obf: i.gd._jcb
    method_7350(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_9800!.method_7309()) & 255;
        }
    }

    // 822 obf: i.gd._jcd
    method_7351(): number {
        return this.g1();
    }

    // 822 obf: i.gd._jcf
    method_7352(): number {
        return this.method_7328();
    }

    // 822 obf: i.gd._jch
    method_7353(): void {
        this.field_9801 = this.pos * 8;
    }

    // 822 obf: i.gd._jck
    method_7354(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1052 ');
        }
        let var1 = this.field_9801 >> 3;
        let var2 = 8 - (this.field_9801 & 7);
        let var3 = 0;
        this.field_9801 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_9799[var1++] & field_9967[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_9799[var1] & field_9967[var2];
        } else {
            var3 += (this.field_9799[var1] >> (var2 - arg0)) & field_9967[arg0];
        }
        return var3;
    }

    // 822 obf: i.gd._jcl
    method_7355(arg0: number): number {
        return arg0 * 8 - this.field_9801;
    }

    // 822 obf: i.gd._jcm
    method_7356(): void {
        this.pos = Math.floor((this.field_9801 + 7) / 8);
    }

    // 822 obf: i.gd._jco
    method_7357(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_9799[var2] >> 4) & 15).toString(16);
            var1 += (this.field_9799[var2] & 15).toString(16);
        }
        const var3 = BigInt.method_7303(var1, 16, 0);
        const var4 = (
            BigInt.method_7302 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_7302
        )(var3, arg0, arg1);
        let var5 = BigInt.method_7304(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_7314(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_7312((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 822 obf: i.gd._jcq
    method_7358(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7316(var4);
            this.method_7316(var5);
        }
        this.pos = var1;
    }

    // 822 obf: i.gd._jcr
    method_7359(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7316(var4);
            this.method_7316(var5);
        }
        this.pos = var1;
    }

    // 822 obf: i.gd.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_9799[var1]);
        }
    }

    // 822 obf: i.gd._jcs
    method_7360(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 + 128) & 255;
    }

    // 822 obf: i.gd._jct
    method_7361(arg0: number): void {
        this.field_9799[this.pos++] = (0 - arg0) & 255;
    }

    // 822 obf: i.gd._jcv
    method_7362(arg0: number): void {
        this.field_9799[this.pos++] = (128 - arg0) & 255;
    }

    // 822 obf: i.gd._jcy
    method_7363(): number {
        return (this.field_9799[this.pos++] - 128) & 255;
    }

    // 822 obf: i.gd._jcz
    method_7364(): number {
        return (0 - this.field_9799[this.pos++]) & 255;
    }

    // 822 obf: i.gd._jdb
    method_7365(): number {
        return (128 - this.field_9799[this.pos++]) & 255;
    }

    // 822 obf: i.gd._jdc
    method_7366(): number {
        const var1 = (this.field_9799[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jdd
    method_7367(): number {
        const var1 = (0 - this.field_9799[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jdf
    method_7368(): number {
        const var1 = (128 - this.field_9799[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jdh
    method_7369(arg0: number): void {
        this.field_9799[this.pos++] = arg0 & 255;
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
    }

    // 822 obf: i.gd._jdi
    method_7370(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
        this.field_9799[this.pos++] = (arg0 + 128) & 255;
    }

    // 822 obf: i.gd._jdk
    method_7371(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 + 128) & 255;
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
    }

    // 822 obf: i.gd._jdl
    method_7372(): number {
        this.pos += 2;
        return (this.field_9799[this.pos - 1] << 8) + this.field_9799[this.pos - 2];
    }

    // 822 obf: i.gd._jdn
    method_7373(): number {
        this.pos += 2;
        return (this.field_9799[this.pos - 2] << 8) + ((this.field_9799[this.pos - 1] - 128) & 255);
    }

    // 822 obf: i.gd._jdp
    method_7374(): number {
        this.pos += 2;
        return (this.field_9799[this.pos - 1] << 8) + ((this.field_9799[this.pos - 2] - 128) & 255);
    }

    // 822 obf: i.gd._jdq
    method_7375(): number {
        this.pos += 2;
        const var1 = (this.field_9799[this.pos - 1] << 8) + this.field_9799[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jdr
    method_7376(): number {
        this.pos += 2;
        const var1 = (this.field_9799[this.pos - 2] << 8) + ((this.field_9799[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jds
    method_7377(): number {
        this.pos += 2;
        const var1 = (this.field_9799[this.pos - 1] << 8) + ((this.field_9799[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jdt
    method_7378(arg0: number): void {
        this.field_9799[this.pos++] = arg0 & 255;
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
        this.field_9799[this.pos++] = (arg0 >> 16) & 255;
    }

    // 822 obf: i.gd._jdu
    method_7379(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 >> 16) & 255;
        this.field_9799[this.pos++] = arg0 & 255;
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
    }

    // 822 obf: i.gd._jdv
    method_7380(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
        this.field_9799[this.pos++] = (arg0 >> 16) & 255;
        this.field_9799[this.pos++] = arg0 & 255;
    }

    // 822 obf: i.gd._jdw
    method_7381(): number {
        this.pos += 3;
        return (
            ((this.field_9799[this.pos - 1] & 255) << 16) +
            ((this.field_9799[this.pos - 2] & 255) << 8) +
            (this.field_9799[this.pos - 3] & 255)
        );
    }

    // 822 obf: i.gd._jdx
    method_7382(): number {
        this.pos += 3;
        return (
            ((this.field_9799[this.pos - 3] & 255) << 16) +
            ((this.field_9799[this.pos - 1] & 255) << 8) +
            (this.field_9799[this.pos - 2] & 255)
        );
    }

    // 822 obf: i.gd._jdz
    method_7383(): number {
        this.pos += 3;
        return (
            ((this.field_9799[this.pos - 2] & 255) << 16) +
            ((this.field_9799[this.pos - 3] & 255) << 8) +
            (this.field_9799[this.pos - 1] & 255)
        );
    }

    // 822 obf: i.gd._jea
    method_7384(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9799[this.pos - 1] & 255) << 16) +
            ((this.field_9799[this.pos - 2] & 255) << 8) +
            (this.field_9799[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jec
    method_7385(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9799[this.pos - 3] & 255) << 16) +
            ((this.field_9799[this.pos - 1] & 255) << 8) +
            (this.field_9799[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jee
    method_7386(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9799[this.pos - 2] & 255) << 16) +
            ((this.field_9799[this.pos - 3] & 255) << 8) +
            (this.field_9799[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jef
    method_7387(arg0: number): void {
        this.field_9799[this.pos++] = arg0 & 255;
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
        this.field_9799[this.pos++] = (arg0 >> 16) & 255;
        this.field_9799[this.pos++] = (arg0 >> 24) & 255;
    }

    // 822 obf: i.gd._jeg
    method_7388(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
        this.field_9799[this.pos++] = arg0 & 255;
        this.field_9799[this.pos++] = (arg0 >> 24) & 255;
        this.field_9799[this.pos++] = (arg0 >> 16) & 255;
    }

    // 822 obf: i.gd._jei
    method_7389(arg0: number): void {
        this.field_9799[this.pos++] = (arg0 >> 16) & 255;
        this.field_9799[this.pos++] = (arg0 >> 24) & 255;
        this.field_9799[this.pos++] = arg0 & 255;
        this.field_9799[this.pos++] = (arg0 >> 8) & 255;
    }

    // 822 obf: i.gd._jek
    method_7390(): number {
        this.pos += 4;
        return (
            ((this.field_9799[this.pos - 1] & 255) << 24) +
            ((this.field_9799[this.pos - 2] & 255) << 16) +
            ((this.field_9799[this.pos - 3] & 255) << 8) +
            (this.field_9799[this.pos - 4] & 255)
        );
    }

    // 822 obf: i.gd._jel
    method_7391(): number {
        this.pos += 4;
        return (
            ((this.field_9799[this.pos - 2] & 255) << 24) +
            ((this.field_9799[this.pos - 1] & 255) << 16) +
            ((this.field_9799[this.pos - 4] & 255) << 8) +
            (this.field_9799[this.pos - 3] & 255)
        );
    }

    // 822 obf: i.gd._jen
    method_7392(): number {
        this.pos += 4;
        return (
            ((this.field_9799[this.pos - 3] & 255) << 24) +
            ((this.field_9799[this.pos - 4] & 255) << 16) +
            ((this.field_9799[this.pos - 1] & 255) << 8) +
            (this.field_9799[this.pos - 2] & 255)
        );
    }

    // 822 obf: i.gd._jep
    method_7393(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9799[this.pos - 1] & 255) << 24) +
            ((this.field_9799[this.pos - 2] & 255) << 16) +
            ((this.field_9799[this.pos - 3] & 255) << 8) +
            (this.field_9799[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jeq
    method_7394(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9799[this.pos - 2] & 255) << 24) +
            ((this.field_9799[this.pos - 1] & 255) << 16) +
            ((this.field_9799[this.pos - 4] & 255) << 8) +
            (this.field_9799[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jer
    method_7395(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9799[this.pos - 3] & 255) << 24) +
            ((this.field_9799[this.pos - 4] & 255) << 16) +
            ((this.field_9799[this.pos - 1] & 255) << 8) +
            (this.field_9799[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 822 obf: i.gd._jes
    method_7396(arg0: Int64Parts): void {
        this.method_7387(arg0.high);
        this.method_7387(arg0.low);
    }

    // 822 obf: i.gd._jeu
    method_7397(arg0: Int64Parts): void {
        this.method_7388(arg0.high);
        this.method_7388(arg0.low);
    }

    // 822 obf: i.gd._jev
    method_7398(arg0: Int64Parts): void {
        this.method_7389(arg0.high);
        this.method_7389(arg0.low);
    }

    // 822 obf: i.gd._jew
    method_7399(): Int64Parts {
        return {
            high: this.method_7390(),
            low: this.method_7390()
        };
    }

    // 822 obf: i.gd._jey
    method_7400(): Int64Parts {
        return {
            high: this.method_7391(),
            low: this.method_7391()
        };
    }

    // 822 obf: i.gd._jez
    method_7401(): Int64Parts {
        return {
            high: this.method_7392(),
            low: this.method_7392()
        };
    }

    // 822 obf: i.gd._jfb
    method_7402(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9799[this.pos++] = var1[var2];
        }
    }

    // 822 obf: i.gd._jfd
    method_7403(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_9799[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 822 obf: i.gd._jfe
    method_7404(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9799[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 822 obf: i.gd._jfg
    method_7405(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_9799[this.pos++];
        }
    }

    // 822 obf: i.gd._jfh
    method_7406(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_9799[this.pos++] - 128) & 255;
        }
    }

    // 822 obf: i.gd._jfj
    method_7407(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_9799[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: i.gd.g
const field_9968 = Math.pow(2, 24);
// 822 obf: i.gd.a
const field_9969 = Math.pow(2, 32);
// 822 obf: i.gd.c
const field_9970 = Math.pow(2, 40);

// 822 obf: i.gd.d
// 822 obf: i.gd
export const Packet = ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => {
    return new PacketImpl(arg0, arg1, arg2);
}) as ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => Packet) & {
    // 822 obf: i.gd._jfk
    method_7305: (
        arg0: {
            // 822 obf: i.length
            length: number;
        },
        arg1: unknown
    ) => number;

    // 822 obf: i.gd._jfl
    method_7306: (arg0: {
        // 822 obf: i.length
        length: number;
    }) => number;
};

// 822 obf: i.gd._jfk
Packet.method_7305 = (arg0, arg1: unknown): number => {
    return arg0.length + (arg1 ? 1 : 0) + 1;
};

// 822 obf: i.gd._jfl
Packet.method_7306 = (arg0): number => {
    return arg0.length * 2 + 2;
};
