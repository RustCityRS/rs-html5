import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 789 mapped synthetic type
export type Int64Parts = {
    // 789 obf: g._hri
    high: number;
    // 789 obf: g._hrk
    low: number;
};

// 789 obf: g.gd

// 789 obf: g.gd
export type Packet = PacketImpl;

// 789 obf: g.gd.b
const field_9745 = 0;
// 789 obf: g.gd.h
const field_9746 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 789 obf: g.gd
class PacketImpl {
    // 789 obf: g.gd._izi
    pos: number;
    // 789 obf: g.gd._izj
    private field_9571: { method_7154: () => number; method_7155: () => number } | undefined;
    // 789 obf: g.gd._jci
    field_9572!: number;

    // 789 obf: g.gd.data
    readonly data: ArrayBuffer;
    // 789 obf: g.gd._izh
    private readonly field_9570: Uint8Array;

    // 789 obf: g.gd.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1044 ');
            } else {
                this.data = arg1;
                this.field_9570 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_9570 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_9571 = undefined;

        if (arg2 !== undefined) {
            this.field_9571 = arg2 as { method_7154: () => number; method_7155: () => number } | undefined;
        }
    }

    // 789 obf: g.gd.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 789 obf: g.gd._izl
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 789 obf: g.gd._izn
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 789 obf: g.gd._izp
    getPos(): number {
        return this.pos;
    }

    // 789 obf: g.gd.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 789 obf: g.gd._izr
    method_7152(): Uint8Array {
        return this.field_9570;
    }

    // 789 obf: g.gd._izs
    method_7153(arg0: { method_7154: () => number; method_7155: () => number } | undefined): void {
        this.field_9571 = arg0;
    }

    // 789 obf: g.gd._izu
    method_7156(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_9570[var1 - arg0] = this.field_9570[var1];
        }
        this.pos -= arg0;
    }

    // 789 obf: g.gd._giw
    method_7157(arg0: number): void {
        this.field_9570[this.pos++] = arg0 & 255;
    }

    // 789 obf: g.gd._izv
    method_7158(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 + this.field_9571!.method_7154()) & 255;
    }

    // 789 obf: g.gd._giy
    method_7159(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
        this.field_9570[this.pos++] = arg0 & 255;
    }

    // 789 obf: g.gd._izx
    method_7160(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 >> 16) & 255;
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
        this.field_9570[this.pos++] = arg0 & 255;
    }

    // 789 obf: g.gd._izy
    method_7161(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 >> 24) & 255;
        this.field_9570[this.pos++] = (arg0 >> 16) & 255;
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
        this.field_9570[this.pos++] = arg0 & 255;
    }

    // 789 obf: g.gd._izz
    method_7162(arg0: Int64Parts): void {
        this.method_7161(arg0.high);
        this.method_7161(arg0.low);
    }

    // 789 obf: g.gd._jaa
    method_7163(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_7157(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_7159(arg0 + 32768);
            return;
        }
        throw new Error('1045 ' + arg0);
    }

    // 789 obf: g.gd._jab
    method_7164(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_7157(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_7159(arg0 + 49152);
            return;
        }
        throw new Error('1046 ' + arg0);
    }

    // 789 obf: g.gd._jac
    method_7165(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1047 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_9570[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 789 obf: g.gd._jad
    method_7166(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 789 obf: g.gd._jae
    method_7167(arg0: number[], arg1?: number, arg2?: number): void {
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

    // 789 obf: g.gd._jag
    method_7168(arg0: string, arg1: unknown): void {
        if (arg1) {
            this.field_9570[this.pos++] = field_9745;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9570[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_9570[this.pos++] = 0;
    }

    // 789 obf: g.gd._jai
    method_7169(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_9570[this.pos++] = (var2 >> 8) & 255;
            this.field_9570[this.pos++] = var2 & 255;
        }
        this.field_9570[this.pos++] = 0;
        this.field_9570[this.pos++] = 0;
    }

    // 789 obf: g.gd._jaj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_9570.set(var1, this.pos);
        this.pos += arg2;
    }

    // 789 obf: g.gd._jal
    method_7170(arg0: number): void {
        this.field_9570[this.pos - arg0 - 1] = arg0;
    }

    // 789 obf: g.gd._jam
    method_7171(arg0: number): void {
        this.field_9570[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_9570[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 789 obf: g.gd._jao
    g1(): number {
        return this.field_9570[this.pos++];
    }

    // 789 obf: g.gd._jap
    method_7172(): number {
        const var1 = this.field_9570[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jar
    method_7173(): number {
        this.pos += 2;
        return (this.field_9570[this.pos - 2] << 8) + this.field_9570[this.pos - 1];
    }

    // 789 obf: g.gd._jas
    method_7174(): number {
        this.pos += 2;
        const var1 = (this.field_9570[this.pos - 2] << 8) + this.field_9570[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd.g3
    g3(): number {
        this.pos += 3;
        return (this.field_9570[this.pos - 3] << 16) + (this.field_9570[this.pos - 2] << 8) + this.field_9570[this.pos - 1];
    }

    // 789 obf: g.gd._jau
    method_7175(): number {
        this.pos += 3;
        const var1 = (this.field_9570[this.pos - 3] << 16) + (this.field_9570[this.pos - 2] << 8) + this.field_9570[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jaw
    method_7176(): number {
        this.pos += 4;
        return (
            this.field_9570[this.pos - 4] * field_9747 +
            (this.field_9570[this.pos - 3] << 16) +
            (this.field_9570[this.pos - 2] << 8) +
            this.field_9570[this.pos - 1]
        );
    }

    // 789 obf: g.gd._jax
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_9570[this.pos - 4] * field_9747 +
            (this.field_9570[this.pos - 3] << 16) +
            (this.field_9570[this.pos - 2] << 8) +
            this.field_9570[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jaz
    method_7177(): number {
        this.pos += 5;
        return (
            this.field_9570[this.pos - 5] * field_9748 +
            this.field_9570[this.pos - 4] * field_9747 +
            (this.field_9570[this.pos - 3] << 16) +
            (this.field_9570[this.pos - 2] << 8) +
            this.field_9570[this.pos - 1]
        );
    }

    // 789 obf: g.gd._jbb
    method_7178(): number {
        this.pos += 6;
        return (
            this.field_9570[this.pos - 6] * field_9749 +
            this.field_9570[this.pos - 5] * field_9748 +
            this.field_9570[this.pos - 4] * field_9747 +
            (this.field_9570[this.pos - 3] << 16) +
            (this.field_9570[this.pos - 2] << 8) +
            this.field_9570[this.pos - 1]
        );
    }

    // 789 obf: g.gd._jbc
    method_7179(): Int64Parts {
        return {
            high: this.method_7176(),
            low: this.method_7176()
        };
    }

    // 789 obf: g.gd._jbe
    method_7180(): number {
        const var1 = this.field_9570[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_7173() - 32768;
        }
    }

    // 789 obf: g.gd._jbg
    method_7181(): boolean {
        const var1 = this.field_9570[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 789 obf: g.gd._jbi
    method_7182(): number {
        const var1 = this.field_9570[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_7173() - 49152;
        }
    }

    // 789 obf: g.gd._jbk
    method_7183(): number {
        const var1 = this.field_9570[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_7173() - 32769;
        }
    }

    // 789 obf: g.gd._jbm
    method_7184(): number {
        const var1 = (this.field_9570[this.pos++] - this.field_9571!.method_7154()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_9570[this.pos++] - this.field_9571!.method_7154()) & 255);
    }

    // 789 obf: g.gd._jbn
    method_7185(): boolean {
        const var1 = (this.field_9570[this.pos] - this.field_9571!.method_7155()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 789 obf: g.gd._jbo
    method_7186(): number {
        if (this.field_9570[this.pos] > 127) {
            return this.method_7176() & 0x7fffffff;
        } else {
            return this.method_7173();
        }
    }

    // 789 obf: g.gd._jbq
    method_7187(): number {
        if (this.field_9570[this.pos] > 127) {
            return this.method_7176() & 0x7fffffff;
        }
        const var1 = this.method_7173();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jbs
    method_7188(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1049 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_9570[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 789 obf: g.gd._jbt
    method_7189(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 789 obf: g.gd._jbv
    method_7190(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 789 obf: g.gd._jbw
    method_7191(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9745) {
                throw new Error('1050 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_7144(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 789 obf: g.gd._jbx
    method_7192(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9745) {
                throw new Error('1051 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_7173() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_7142(this.method_7173()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 789 obf: g.gd._jby
    method_7193(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_9571!.method_7154()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_7142(var3));
        }
        return var1;
    }

    // 789 obf: g.gd._jca
    method_7194(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 789 obf: g.gd._jcb
    method_7195(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_9571!.method_7154()) & 255;
        }
    }

    // 789 obf: g.gd._jcd
    method_7196(): number {
        return this.g1();
    }

    // 789 obf: g.gd._jcf
    method_7197(): number {
        return this.method_7173();
    }

    // 789 obf: g.gd._jch
    method_7198(): void {
        this.field_9572 = this.pos * 8;
    }

    // 789 obf: g.gd._jck
    method_7199(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1052 ');
        }
        let var1 = this.field_9572 >> 3;
        let var2 = 8 - (this.field_9572 & 7);
        let var3 = 0;
        this.field_9572 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_9570[var1++] & field_9746[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_9570[var1] & field_9746[var2];
        } else {
            var3 += (this.field_9570[var1] >> (var2 - arg0)) & field_9746[arg0];
        }
        return var3;
    }

    // 789 obf: g.gd._jcl
    method_7200(arg0: number): number {
        return arg0 * 8 - this.field_9572;
    }

    // 789 obf: g.gd._jcm
    method_7201(): void {
        this.pos = Math.floor((this.field_9572 + 7) / 8);
    }

    // 789 obf: g.gd._jco
    method_7202(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_9570[var2] >> 4) & 15).toString(16);
            var1 += (this.field_9570[var2] & 15).toString(16);
        }
        const var3 = BigInt.method_7148(var1, 16, 0);
        const var4 = (
            BigInt.method_7147 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_7147
        )(var3, arg0, arg1);
        let var5 = BigInt.method_7149(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_7159(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_7157((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 789 obf: g.gd._jcq
    method_7203(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7161(var4);
            this.method_7161(var5);
        }
        this.pos = var1;
    }

    // 789 obf: g.gd._jcr
    method_7204(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7161(var4);
            this.method_7161(var5);
        }
        this.pos = var1;
    }

    // 789 obf: g.gd.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_9570[var1]);
        }
    }

    // 789 obf: g.gd._jcs
    method_7205(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 + 128) & 255;
    }

    // 789 obf: g.gd._jct
    method_7206(arg0: number): void {
        this.field_9570[this.pos++] = (0 - arg0) & 255;
    }

    // 789 obf: g.gd._jcv
    method_7207(arg0: number): void {
        this.field_9570[this.pos++] = (128 - arg0) & 255;
    }

    // 789 obf: g.gd._jcy
    method_7208(): number {
        return (this.field_9570[this.pos++] - 128) & 255;
    }

    // 789 obf: g.gd._jcz
    method_7209(): number {
        return (0 - this.field_9570[this.pos++]) & 255;
    }

    // 789 obf: g.gd._jdb
    method_7210(): number {
        return (128 - this.field_9570[this.pos++]) & 255;
    }

    // 789 obf: g.gd._jdc
    method_7211(): number {
        const var1 = (this.field_9570[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jdd
    method_7212(): number {
        const var1 = (0 - this.field_9570[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jdf
    method_7213(): number {
        const var1 = (128 - this.field_9570[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jdh
    method_7214(arg0: number): void {
        this.field_9570[this.pos++] = arg0 & 255;
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
    }

    // 789 obf: g.gd._jdi
    method_7215(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
        this.field_9570[this.pos++] = (arg0 + 128) & 255;
    }

    // 789 obf: g.gd._jdk
    method_7216(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 + 128) & 255;
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
    }

    // 789 obf: g.gd._jdl
    method_7217(): number {
        this.pos += 2;
        return (this.field_9570[this.pos - 1] << 8) + this.field_9570[this.pos - 2];
    }

    // 789 obf: g.gd._jdn
    method_7218(): number {
        this.pos += 2;
        return (this.field_9570[this.pos - 2] << 8) + ((this.field_9570[this.pos - 1] - 128) & 255);
    }

    // 789 obf: g.gd._jdp
    method_7219(): number {
        this.pos += 2;
        return (this.field_9570[this.pos - 1] << 8) + ((this.field_9570[this.pos - 2] - 128) & 255);
    }

    // 789 obf: g.gd._jdq
    method_7220(): number {
        this.pos += 2;
        const var1 = (this.field_9570[this.pos - 1] << 8) + this.field_9570[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jdr
    method_7221(): number {
        this.pos += 2;
        const var1 = (this.field_9570[this.pos - 2] << 8) + ((this.field_9570[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jds
    method_7222(): number {
        this.pos += 2;
        const var1 = (this.field_9570[this.pos - 1] << 8) + ((this.field_9570[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jdt
    method_7223(arg0: number): void {
        this.field_9570[this.pos++] = arg0 & 255;
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
        this.field_9570[this.pos++] = (arg0 >> 16) & 255;
    }

    // 789 obf: g.gd._jdu
    method_7224(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 >> 16) & 255;
        this.field_9570[this.pos++] = arg0 & 255;
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
    }

    // 789 obf: g.gd._jdv
    method_7225(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
        this.field_9570[this.pos++] = (arg0 >> 16) & 255;
        this.field_9570[this.pos++] = arg0 & 255;
    }

    // 789 obf: g.gd._jdw
    method_7226(): number {
        this.pos += 3;
        return (
            ((this.field_9570[this.pos - 1] & 255) << 16) +
            ((this.field_9570[this.pos - 2] & 255) << 8) +
            (this.field_9570[this.pos - 3] & 255)
        );
    }

    // 789 obf: g.gd._jdx
    method_7227(): number {
        this.pos += 3;
        return (
            ((this.field_9570[this.pos - 3] & 255) << 16) +
            ((this.field_9570[this.pos - 1] & 255) << 8) +
            (this.field_9570[this.pos - 2] & 255)
        );
    }

    // 789 obf: g.gd._jdz
    method_7228(): number {
        this.pos += 3;
        return (
            ((this.field_9570[this.pos - 2] & 255) << 16) +
            ((this.field_9570[this.pos - 3] & 255) << 8) +
            (this.field_9570[this.pos - 1] & 255)
        );
    }

    // 789 obf: g.gd._jea
    method_7229(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9570[this.pos - 1] & 255) << 16) +
            ((this.field_9570[this.pos - 2] & 255) << 8) +
            (this.field_9570[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jec
    method_7230(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9570[this.pos - 3] & 255) << 16) +
            ((this.field_9570[this.pos - 1] & 255) << 8) +
            (this.field_9570[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jee
    method_7231(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9570[this.pos - 2] & 255) << 16) +
            ((this.field_9570[this.pos - 3] & 255) << 8) +
            (this.field_9570[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jef
    method_7232(arg0: number): void {
        this.field_9570[this.pos++] = arg0 & 255;
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
        this.field_9570[this.pos++] = (arg0 >> 16) & 255;
        this.field_9570[this.pos++] = (arg0 >> 24) & 255;
    }

    // 789 obf: g.gd._jeg
    method_7233(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
        this.field_9570[this.pos++] = arg0 & 255;
        this.field_9570[this.pos++] = (arg0 >> 24) & 255;
        this.field_9570[this.pos++] = (arg0 >> 16) & 255;
    }

    // 789 obf: g.gd._jei
    method_7234(arg0: number): void {
        this.field_9570[this.pos++] = (arg0 >> 16) & 255;
        this.field_9570[this.pos++] = (arg0 >> 24) & 255;
        this.field_9570[this.pos++] = arg0 & 255;
        this.field_9570[this.pos++] = (arg0 >> 8) & 255;
    }

    // 789 obf: g.gd._jek
    method_7235(): number {
        this.pos += 4;
        return (
            ((this.field_9570[this.pos - 1] & 255) << 24) +
            ((this.field_9570[this.pos - 2] & 255) << 16) +
            ((this.field_9570[this.pos - 3] & 255) << 8) +
            (this.field_9570[this.pos - 4] & 255)
        );
    }

    // 789 obf: g.gd._jel
    method_7236(): number {
        this.pos += 4;
        return (
            ((this.field_9570[this.pos - 2] & 255) << 24) +
            ((this.field_9570[this.pos - 1] & 255) << 16) +
            ((this.field_9570[this.pos - 4] & 255) << 8) +
            (this.field_9570[this.pos - 3] & 255)
        );
    }

    // 789 obf: g.gd._jen
    method_7237(): number {
        this.pos += 4;
        return (
            ((this.field_9570[this.pos - 3] & 255) << 24) +
            ((this.field_9570[this.pos - 4] & 255) << 16) +
            ((this.field_9570[this.pos - 1] & 255) << 8) +
            (this.field_9570[this.pos - 2] & 255)
        );
    }

    // 789 obf: g.gd._jep
    method_7238(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9570[this.pos - 1] & 255) << 24) +
            ((this.field_9570[this.pos - 2] & 255) << 16) +
            ((this.field_9570[this.pos - 3] & 255) << 8) +
            (this.field_9570[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jeq
    method_7239(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9570[this.pos - 2] & 255) << 24) +
            ((this.field_9570[this.pos - 1] & 255) << 16) +
            ((this.field_9570[this.pos - 4] & 255) << 8) +
            (this.field_9570[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jer
    method_7240(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9570[this.pos - 3] & 255) << 24) +
            ((this.field_9570[this.pos - 4] & 255) << 16) +
            ((this.field_9570[this.pos - 1] & 255) << 8) +
            (this.field_9570[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 789 obf: g.gd._jes
    method_7241(arg0: Int64Parts): void {
        this.method_7232(arg0.high);
        this.method_7232(arg0.low);
    }

    // 789 obf: g.gd._jeu
    method_7242(arg0: Int64Parts): void {
        this.method_7233(arg0.high);
        this.method_7233(arg0.low);
    }

    // 789 obf: g.gd._jev
    method_7243(arg0: Int64Parts): void {
        this.method_7234(arg0.high);
        this.method_7234(arg0.low);
    }

    // 789 obf: g.gd._jew
    method_7244(): Int64Parts {
        return {
            high: this.method_7235(),
            low: this.method_7235()
        };
    }

    // 789 obf: g.gd._jey
    method_7245(): Int64Parts {
        return {
            high: this.method_7236(),
            low: this.method_7236()
        };
    }

    // 789 obf: g.gd._jez
    method_7246(): Int64Parts {
        return {
            high: this.method_7237(),
            low: this.method_7237()
        };
    }

    // 789 obf: g.gd._jfb
    method_7247(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9570[this.pos++] = var1[var2];
        }
    }

    // 789 obf: g.gd._jfd
    method_7248(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_9570[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 789 obf: g.gd._jfe
    method_7249(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9570[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 789 obf: g.gd._jfg
    method_7250(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_9570[this.pos++];
        }
    }

    // 789 obf: g.gd._jfh
    method_7251(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_9570[this.pos++] - 128) & 255;
        }
    }

    // 789 obf: g.gd._jfj
    method_7252(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_9570[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: g.gd.g
const field_9747 = Math.pow(2, 24);
// 789 obf: g.gd.a
const field_9748 = Math.pow(2, 32);
// 789 obf: g.gd.c
const field_9749 = Math.pow(2, 40);

// 789 obf: g.gd.d
// 789 obf: g.gd
export const Packet = ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => {
    return new PacketImpl(arg0, arg1, arg2);
}) as ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => Packet) & {
    // 789 obf: g.gd._jfk
    method_7150: (
        arg0: {
            // 789 obf: g.length
            length: number;
        },
        arg1: unknown
    ) => number;

    // 789 obf: g.gd._jfl
    method_7151: (arg0: {
        // 789 obf: g.length
        length: number;
    }) => number;
};

// 789 obf: g.gd._jfk
Packet.method_7150 = (arg0, arg1: unknown): number => {
    return arg0.length + (arg1 ? 1 : 0) + 1;
};

// 789 obf: g.gd._jfl
Packet.method_7151 = (arg0): number => {
    return arg0.length * 2 + 2;
};
