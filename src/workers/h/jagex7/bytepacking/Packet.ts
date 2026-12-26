import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 783 mapped synthetic type
export type Int64Parts = {
    // 783 obf: h._hri
    high: number;
    // 783 obf: h._hrk
    low: number;
};

// 783 obf: h.gd

// 783 obf: h.gd
export type Packet = PacketImpl;

// 783 obf: h.gd.b
const field_9632 = 0;
// 783 obf: h.gd.h
const field_9633 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 783 obf: h.gd
class PacketImpl {
    // 783 obf: h.gd._izi
    pos: number;
    // 783 obf: h.gd._izj
    private field_9460: { method_7070: () => number; method_7071: () => number } | undefined;
    // 783 obf: h.gd._jci
    field_9461!: number;

    // 783 obf: h.gd.data
    readonly data: ArrayBuffer;
    // 783 obf: h.gd._izh
    private readonly field_9459: Uint8Array;

    // 783 obf: h.gd.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1044 ');
            } else {
                this.data = arg1;
                this.field_9459 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_9459 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_9460 = undefined;

        if (arg2 !== undefined) {
            this.field_9460 = arg2 as { method_7070: () => number; method_7071: () => number } | undefined;
        }
    }

    // 783 obf: h.gd.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 783 obf: h.gd._izl
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 783 obf: h.gd._izn
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 783 obf: h.gd._izp
    getPos(): number {
        return this.pos;
    }

    // 783 obf: h.gd.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 783 obf: h.gd._izr
    method_7068(): Uint8Array {
        return this.field_9459;
    }

    // 783 obf: h.gd._izs
    method_7069(arg0: { method_7070: () => number; method_7071: () => number } | undefined): void {
        this.field_9460 = arg0;
    }

    // 783 obf: h.gd._izu
    method_7072(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_9459[var1 - arg0] = this.field_9459[var1];
        }
        this.pos -= arg0;
    }

    // 783 obf: h.gd._giw
    method_7073(arg0: number): void {
        this.field_9459[this.pos++] = arg0 & 255;
    }

    // 783 obf: h.gd._izv
    method_7074(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 + this.field_9460!.method_7070()) & 255;
    }

    // 783 obf: h.gd._giy
    method_7075(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
        this.field_9459[this.pos++] = arg0 & 255;
    }

    // 783 obf: h.gd._izx
    method_7076(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 >> 16) & 255;
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
        this.field_9459[this.pos++] = arg0 & 255;
    }

    // 783 obf: h.gd._izy
    method_7077(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 >> 24) & 255;
        this.field_9459[this.pos++] = (arg0 >> 16) & 255;
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
        this.field_9459[this.pos++] = arg0 & 255;
    }

    // 783 obf: h.gd._izz
    method_7078(arg0: Int64Parts): void {
        this.method_7077(arg0.high);
        this.method_7077(arg0.low);
    }

    // 783 obf: h.gd._jaa
    method_7079(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_7073(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_7075(arg0 + 32768);
            return;
        }
        throw new Error('1045 ' + arg0);
    }

    // 783 obf: h.gd._jab
    method_7080(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_7073(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_7075(arg0 + 49152);
            return;
        }
        throw new Error('1046 ' + arg0);
    }

    // 783 obf: h.gd._jac
    method_7081(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1047 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_9459[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 783 obf: h.gd._jad
    method_7082(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 783 obf: h.gd._jae
    method_7083(arg0: number[], arg1?: number, arg2?: number): void {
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

    // 783 obf: h.gd._jag
    method_7084(arg0: string, arg1: unknown): void {
        if (arg1) {
            this.field_9459[this.pos++] = field_9632;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9459[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_9459[this.pos++] = 0;
    }

    // 783 obf: h.gd._jai
    method_7085(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_9459[this.pos++] = (var2 >> 8) & 255;
            this.field_9459[this.pos++] = var2 & 255;
        }
        this.field_9459[this.pos++] = 0;
        this.field_9459[this.pos++] = 0;
    }

    // 783 obf: h.gd._jaj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_9459.set(var1, this.pos);
        this.pos += arg2;
    }

    // 783 obf: h.gd._jal
    method_7086(arg0: number): void {
        this.field_9459[this.pos - arg0 - 1] = arg0;
    }

    // 783 obf: h.gd._jam
    method_7087(arg0: number): void {
        this.field_9459[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_9459[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 783 obf: h.gd._jao
    g1(): number {
        return this.field_9459[this.pos++];
    }

    // 783 obf: h.gd._jap
    method_7088(): number {
        const var1 = this.field_9459[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jar
    method_7089(): number {
        this.pos += 2;
        return (this.field_9459[this.pos - 2] << 8) + this.field_9459[this.pos - 1];
    }

    // 783 obf: h.gd._jas
    method_7090(): number {
        this.pos += 2;
        const var1 = (this.field_9459[this.pos - 2] << 8) + this.field_9459[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd.g3
    g3(): number {
        this.pos += 3;
        return (this.field_9459[this.pos - 3] << 16) + (this.field_9459[this.pos - 2] << 8) + this.field_9459[this.pos - 1];
    }

    // 783 obf: h.gd._jau
    method_7091(): number {
        this.pos += 3;
        const var1 = (this.field_9459[this.pos - 3] << 16) + (this.field_9459[this.pos - 2] << 8) + this.field_9459[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jaw
    method_7092(): number {
        this.pos += 4;
        return (
            this.field_9459[this.pos - 4] * field_9634 +
            (this.field_9459[this.pos - 3] << 16) +
            (this.field_9459[this.pos - 2] << 8) +
            this.field_9459[this.pos - 1]
        );
    }

    // 783 obf: h.gd._jax
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_9459[this.pos - 4] * field_9634 +
            (this.field_9459[this.pos - 3] << 16) +
            (this.field_9459[this.pos - 2] << 8) +
            this.field_9459[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jaz
    method_7093(): number {
        this.pos += 5;
        return (
            this.field_9459[this.pos - 5] * field_9635 +
            this.field_9459[this.pos - 4] * field_9634 +
            (this.field_9459[this.pos - 3] << 16) +
            (this.field_9459[this.pos - 2] << 8) +
            this.field_9459[this.pos - 1]
        );
    }

    // 783 obf: h.gd._jbb
    method_7094(): number {
        this.pos += 6;
        return (
            this.field_9459[this.pos - 6] * field_9636 +
            this.field_9459[this.pos - 5] * field_9635 +
            this.field_9459[this.pos - 4] * field_9634 +
            (this.field_9459[this.pos - 3] << 16) +
            (this.field_9459[this.pos - 2] << 8) +
            this.field_9459[this.pos - 1]
        );
    }

    // 783 obf: h.gd._jbc
    method_7095(): Int64Parts {
        return {
            high: this.method_7092(),
            low: this.method_7092()
        };
    }

    // 783 obf: h.gd._jbe
    method_7096(): number {
        const var1 = this.field_9459[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_7089() - 32768;
        }
    }

    // 783 obf: h.gd._jbg
    method_7097(): boolean {
        const var1 = this.field_9459[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 783 obf: h.gd._jbi
    method_7098(): number {
        const var1 = this.field_9459[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_7089() - 49152;
        }
    }

    // 783 obf: h.gd._jbk
    method_7099(): number {
        const var1 = this.field_9459[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_7089() - 32769;
        }
    }

    // 783 obf: h.gd._jbm
    method_7100(): number {
        const var1 = (this.field_9459[this.pos++] - this.field_9460!.method_7070()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_9459[this.pos++] - this.field_9460!.method_7070()) & 255);
    }

    // 783 obf: h.gd._jbn
    method_7101(): boolean {
        const var1 = (this.field_9459[this.pos] - this.field_9460!.method_7071()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 783 obf: h.gd._jbo
    method_7102(): number {
        if (this.field_9459[this.pos] > 127) {
            return this.method_7092() & 0x7fffffff;
        } else {
            return this.method_7089();
        }
    }

    // 783 obf: h.gd._jbq
    method_7103(): number {
        if (this.field_9459[this.pos] > 127) {
            return this.method_7092() & 0x7fffffff;
        }
        const var1 = this.method_7089();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jbs
    method_7104(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1049 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_9459[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 783 obf: h.gd._jbt
    method_7105(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 783 obf: h.gd._jbv
    method_7106(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 783 obf: h.gd._jbw
    method_7107(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9632) {
                throw new Error('1050 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_7060(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 783 obf: h.gd._jbx
    method_7108(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9632) {
                throw new Error('1051 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_7089() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_7058(this.method_7089()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 783 obf: h.gd._jby
    method_7109(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_9460!.method_7070()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_7058(var3));
        }
        return var1;
    }

    // 783 obf: h.gd._jca
    method_7110(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 783 obf: h.gd._jcb
    method_7111(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_9460!.method_7070()) & 255;
        }
    }

    // 783 obf: h.gd._jcd
    method_7112(): number {
        return this.g1();
    }

    // 783 obf: h.gd._jcf
    method_7113(): number {
        return this.method_7089();
    }

    // 783 obf: h.gd._jch
    method_7114(): void {
        this.field_9461 = this.pos * 8;
    }

    // 783 obf: h.gd._jck
    method_7115(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1052 ');
        }
        let var1 = this.field_9461 >> 3;
        let var2 = 8 - (this.field_9461 & 7);
        let var3 = 0;
        this.field_9461 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_9459[var1++] & field_9633[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_9459[var1] & field_9633[var2];
        } else {
            var3 += (this.field_9459[var1] >> (var2 - arg0)) & field_9633[arg0];
        }
        return var3;
    }

    // 783 obf: h.gd._jcl
    method_7116(arg0: number): number {
        return arg0 * 8 - this.field_9461;
    }

    // 783 obf: h.gd._jcm
    method_7117(): void {
        this.pos = Math.floor((this.field_9461 + 7) / 8);
    }

    // 783 obf: h.gd._jco
    method_7118(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_9459[var2] >> 4) & 15).toString(16);
            var1 += (this.field_9459[var2] & 15).toString(16);
        }
        const var3 = BigInt.method_7064(var1, 16, 0);
        const var4 = (
            BigInt.method_7063 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_7063
        )(var3, arg0, arg1);
        let var5 = BigInt.method_7065(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_7075(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_7073((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 783 obf: h.gd._jcq
    method_7119(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7077(var4);
            this.method_7077(var5);
        }
        this.pos = var1;
    }

    // 783 obf: h.gd._jcr
    method_7120(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7077(var4);
            this.method_7077(var5);
        }
        this.pos = var1;
    }

    // 783 obf: h.gd.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_9459[var1]);
        }
    }

    // 783 obf: h.gd._jcs
    method_7121(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 + 128) & 255;
    }

    // 783 obf: h.gd._jct
    method_7122(arg0: number): void {
        this.field_9459[this.pos++] = (0 - arg0) & 255;
    }

    // 783 obf: h.gd._jcv
    method_7123(arg0: number): void {
        this.field_9459[this.pos++] = (128 - arg0) & 255;
    }

    // 783 obf: h.gd._jcy
    method_7124(): number {
        return (this.field_9459[this.pos++] - 128) & 255;
    }

    // 783 obf: h.gd._jcz
    method_7125(): number {
        return (0 - this.field_9459[this.pos++]) & 255;
    }

    // 783 obf: h.gd._jdb
    method_7126(): number {
        return (128 - this.field_9459[this.pos++]) & 255;
    }

    // 783 obf: h.gd._jdc
    method_7127(): number {
        const var1 = (this.field_9459[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jdd
    method_7128(): number {
        const var1 = (0 - this.field_9459[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jdf
    method_7129(): number {
        const var1 = (128 - this.field_9459[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jdh
    method_7130(arg0: number): void {
        this.field_9459[this.pos++] = arg0 & 255;
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: h.gd._jdi
    method_7131(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
        this.field_9459[this.pos++] = (arg0 + 128) & 255;
    }

    // 783 obf: h.gd._jdk
    method_7132(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 + 128) & 255;
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: h.gd._jdl
    method_7133(): number {
        this.pos += 2;
        return (this.field_9459[this.pos - 1] << 8) + this.field_9459[this.pos - 2];
    }

    // 783 obf: h.gd._jdn
    method_7134(): number {
        this.pos += 2;
        return (this.field_9459[this.pos - 2] << 8) + ((this.field_9459[this.pos - 1] - 128) & 255);
    }

    // 783 obf: h.gd._jdp
    method_7135(): number {
        this.pos += 2;
        return (this.field_9459[this.pos - 1] << 8) + ((this.field_9459[this.pos - 2] - 128) & 255);
    }

    // 783 obf: h.gd._jdq
    method_7136(): number {
        this.pos += 2;
        const var1 = (this.field_9459[this.pos - 1] << 8) + this.field_9459[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jdr
    method_7137(): number {
        this.pos += 2;
        const var1 = (this.field_9459[this.pos - 2] << 8) + ((this.field_9459[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jds
    method_7138(): number {
        this.pos += 2;
        const var1 = (this.field_9459[this.pos - 1] << 8) + ((this.field_9459[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jdt
    method_7139(arg0: number): void {
        this.field_9459[this.pos++] = arg0 & 255;
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
        this.field_9459[this.pos++] = (arg0 >> 16) & 255;
    }

    // 783 obf: h.gd._jdu
    method_7140(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 >> 16) & 255;
        this.field_9459[this.pos++] = arg0 & 255;
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: h.gd._jdv
    method_7141(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
        this.field_9459[this.pos++] = (arg0 >> 16) & 255;
        this.field_9459[this.pos++] = arg0 & 255;
    }

    // 783 obf: h.gd._jdw
    method_7142(): number {
        this.pos += 3;
        return (
            ((this.field_9459[this.pos - 1] & 255) << 16) +
            ((this.field_9459[this.pos - 2] & 255) << 8) +
            (this.field_9459[this.pos - 3] & 255)
        );
    }

    // 783 obf: h.gd._jdx
    method_7143(): number {
        this.pos += 3;
        return (
            ((this.field_9459[this.pos - 3] & 255) << 16) +
            ((this.field_9459[this.pos - 1] & 255) << 8) +
            (this.field_9459[this.pos - 2] & 255)
        );
    }

    // 783 obf: h.gd._jdz
    method_7144(): number {
        this.pos += 3;
        return (
            ((this.field_9459[this.pos - 2] & 255) << 16) +
            ((this.field_9459[this.pos - 3] & 255) << 8) +
            (this.field_9459[this.pos - 1] & 255)
        );
    }

    // 783 obf: h.gd._jea
    method_7145(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9459[this.pos - 1] & 255) << 16) +
            ((this.field_9459[this.pos - 2] & 255) << 8) +
            (this.field_9459[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jec
    method_7146(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9459[this.pos - 3] & 255) << 16) +
            ((this.field_9459[this.pos - 1] & 255) << 8) +
            (this.field_9459[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jee
    method_7147(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9459[this.pos - 2] & 255) << 16) +
            ((this.field_9459[this.pos - 3] & 255) << 8) +
            (this.field_9459[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jef
    method_7148(arg0: number): void {
        this.field_9459[this.pos++] = arg0 & 255;
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
        this.field_9459[this.pos++] = (arg0 >> 16) & 255;
        this.field_9459[this.pos++] = (arg0 >> 24) & 255;
    }

    // 783 obf: h.gd._jeg
    method_7149(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
        this.field_9459[this.pos++] = arg0 & 255;
        this.field_9459[this.pos++] = (arg0 >> 24) & 255;
        this.field_9459[this.pos++] = (arg0 >> 16) & 255;
    }

    // 783 obf: h.gd._jei
    method_7150(arg0: number): void {
        this.field_9459[this.pos++] = (arg0 >> 16) & 255;
        this.field_9459[this.pos++] = (arg0 >> 24) & 255;
        this.field_9459[this.pos++] = arg0 & 255;
        this.field_9459[this.pos++] = (arg0 >> 8) & 255;
    }

    // 783 obf: h.gd._jek
    method_7151(): number {
        this.pos += 4;
        return (
            ((this.field_9459[this.pos - 1] & 255) << 24) +
            ((this.field_9459[this.pos - 2] & 255) << 16) +
            ((this.field_9459[this.pos - 3] & 255) << 8) +
            (this.field_9459[this.pos - 4] & 255)
        );
    }

    // 783 obf: h.gd._jel
    method_7152(): number {
        this.pos += 4;
        return (
            ((this.field_9459[this.pos - 2] & 255) << 24) +
            ((this.field_9459[this.pos - 1] & 255) << 16) +
            ((this.field_9459[this.pos - 4] & 255) << 8) +
            (this.field_9459[this.pos - 3] & 255)
        );
    }

    // 783 obf: h.gd._jen
    method_7153(): number {
        this.pos += 4;
        return (
            ((this.field_9459[this.pos - 3] & 255) << 24) +
            ((this.field_9459[this.pos - 4] & 255) << 16) +
            ((this.field_9459[this.pos - 1] & 255) << 8) +
            (this.field_9459[this.pos - 2] & 255)
        );
    }

    // 783 obf: h.gd._jep
    method_7154(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9459[this.pos - 1] & 255) << 24) +
            ((this.field_9459[this.pos - 2] & 255) << 16) +
            ((this.field_9459[this.pos - 3] & 255) << 8) +
            (this.field_9459[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jeq
    method_7155(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9459[this.pos - 2] & 255) << 24) +
            ((this.field_9459[this.pos - 1] & 255) << 16) +
            ((this.field_9459[this.pos - 4] & 255) << 8) +
            (this.field_9459[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jer
    method_7156(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9459[this.pos - 3] & 255) << 24) +
            ((this.field_9459[this.pos - 4] & 255) << 16) +
            ((this.field_9459[this.pos - 1] & 255) << 8) +
            (this.field_9459[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 783 obf: h.gd._jes
    method_7157(arg0: Int64Parts): void {
        this.method_7148(arg0.high);
        this.method_7148(arg0.low);
    }

    // 783 obf: h.gd._jeu
    method_7158(arg0: Int64Parts): void {
        this.method_7149(arg0.high);
        this.method_7149(arg0.low);
    }

    // 783 obf: h.gd._jev
    method_7159(arg0: Int64Parts): void {
        this.method_7150(arg0.high);
        this.method_7150(arg0.low);
    }

    // 783 obf: h.gd._jew
    method_7160(): Int64Parts {
        return {
            high: this.method_7151(),
            low: this.method_7151()
        };
    }

    // 783 obf: h.gd._jey
    method_7161(): Int64Parts {
        return {
            high: this.method_7152(),
            low: this.method_7152()
        };
    }

    // 783 obf: h.gd._jez
    method_7162(): Int64Parts {
        return {
            high: this.method_7153(),
            low: this.method_7153()
        };
    }

    // 783 obf: h.gd._jfb
    method_7163(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9459[this.pos++] = var1[var2];
        }
    }

    // 783 obf: h.gd._jfd
    method_7164(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_9459[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 783 obf: h.gd._jfe
    method_7165(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9459[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 783 obf: h.gd._jfg
    method_7166(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_9459[this.pos++];
        }
    }

    // 783 obf: h.gd._jfh
    method_7167(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_9459[this.pos++] - 128) & 255;
        }
    }

    // 783 obf: h.gd._jfj
    method_7168(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_9459[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: h.gd.g
const field_9634 = Math.pow(2, 24);
// 783 obf: h.gd.a
const field_9635 = Math.pow(2, 32);
// 783 obf: h.gd.c
const field_9636 = Math.pow(2, 40);

// 783 obf: h.gd.d
// 783 obf: h.gd
export const Packet = ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => {
    return new PacketImpl(arg0, arg1, arg2);
}) as ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => Packet) & {
    // 783 obf: h.gd._jfk
    method_7066: (
        arg0: {
            // 783 obf: h.length
            length: number;
        },
        arg1: unknown
    ) => number;

    // 783 obf: h.gd._jfl
    method_7067: (arg0: {
        // 783 obf: h.length
        length: number;
    }) => number;
};

// 783 obf: h.gd._jfk
Packet.method_7066 = (arg0, arg1: unknown): number => {
    return arg0.length + (arg1 ? 1 : 0) + 1;
};

// 783 obf: h.gd._jfl
Packet.method_7067 = (arg0): number => {
    return arg0.length * 2 + 2;
};
