import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 780 mapped synthetic type
export type Int64Parts = {
    // 780 obf: i._hri
    high: number;
    // 780 obf: i._hrk
    low: number;
};

// 780 obf: i.gd

// 780 obf: i.gd
export type Packet = PacketImpl;

// 780 obf: i.gd.b
const field_9605 = 0;
// 780 obf: i.gd.h
const field_9606 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 780 obf: i.gd
class PacketImpl {
    // 780 obf: i.gd._izi
    pos: number;
    // 780 obf: i.gd._izj
    private field_9431: { method_7043: () => number; method_7044: () => number } | undefined;
    // 780 obf: i.gd._jci
    field_9432!: number;

    // 780 obf: i.gd.data
    readonly data: ArrayBuffer;
    // 780 obf: i.gd._izh
    private readonly field_9430: Uint8Array;

    // 780 obf: i.gd.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1044 ');
            } else {
                this.data = arg1;
                this.field_9430 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_9430 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_9431 = undefined;

        if (arg2 !== undefined) {
            this.field_9431 = arg2 as { method_7043: () => number; method_7044: () => number } | undefined;
        }
    }

    // 780 obf: i.gd.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 780 obf: i.gd._izl
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 780 obf: i.gd._izn
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 780 obf: i.gd._izp
    getPos(): number {
        return this.pos;
    }

    // 780 obf: i.gd.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 780 obf: i.gd._izr
    method_7041(): Uint8Array {
        return this.field_9430;
    }

    // 780 obf: i.gd._izs
    method_7042(arg0: { method_7043: () => number; method_7044: () => number } | undefined): void {
        this.field_9431 = arg0;
    }

    // 780 obf: i.gd._izu
    method_7045(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_9430[var1 - arg0] = this.field_9430[var1];
        }
        this.pos -= arg0;
    }

    // 780 obf: i.gd._giw
    method_7046(arg0: number): void {
        this.field_9430[this.pos++] = arg0 & 255;
    }

    // 780 obf: i.gd._izv
    method_7047(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 + this.field_9431!.method_7043()) & 255;
    }

    // 780 obf: i.gd._giy
    method_7048(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
        this.field_9430[this.pos++] = arg0 & 255;
    }

    // 780 obf: i.gd._izx
    method_7049(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 >> 16) & 255;
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
        this.field_9430[this.pos++] = arg0 & 255;
    }

    // 780 obf: i.gd._izy
    method_7050(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 >> 24) & 255;
        this.field_9430[this.pos++] = (arg0 >> 16) & 255;
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
        this.field_9430[this.pos++] = arg0 & 255;
    }

    // 780 obf: i.gd._izz
    method_7051(arg0: Int64Parts): void {
        this.method_7050(arg0.high);
        this.method_7050(arg0.low);
    }

    // 780 obf: i.gd._jaa
    method_7052(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_7046(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_7048(arg0 + 32768);
            return;
        }
        throw new Error('1045 ' + arg0);
    }

    // 780 obf: i.gd._jab
    method_7053(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_7046(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_7048(arg0 + 49152);
            return;
        }
        throw new Error('1046 ' + arg0);
    }

    // 780 obf: i.gd._jac
    method_7054(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1047 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_9430[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 780 obf: i.gd._jad
    method_7055(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 780 obf: i.gd._jae
    method_7056(arg0: number[], arg1?: number, arg2?: number): void {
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

    // 780 obf: i.gd._jag
    method_7057(arg0: string, arg1: unknown): void {
        if (arg1) {
            this.field_9430[this.pos++] = field_9605;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9430[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_9430[this.pos++] = 0;
    }

    // 780 obf: i.gd._jai
    method_7058(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_9430[this.pos++] = (var2 >> 8) & 255;
            this.field_9430[this.pos++] = var2 & 255;
        }
        this.field_9430[this.pos++] = 0;
        this.field_9430[this.pos++] = 0;
    }

    // 780 obf: i.gd._jaj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_9430.set(var1, this.pos);
        this.pos += arg2;
    }

    // 780 obf: i.gd._jal
    method_7059(arg0: number): void {
        this.field_9430[this.pos - arg0 - 1] = arg0;
    }

    // 780 obf: i.gd._jam
    method_7060(arg0: number): void {
        this.field_9430[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_9430[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 780 obf: i.gd._jao
    g1(): number {
        return this.field_9430[this.pos++];
    }

    // 780 obf: i.gd._jap
    method_7061(): number {
        const var1 = this.field_9430[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jar
    method_7062(): number {
        this.pos += 2;
        return (this.field_9430[this.pos - 2] << 8) + this.field_9430[this.pos - 1];
    }

    // 780 obf: i.gd._jas
    method_7063(): number {
        this.pos += 2;
        const var1 = (this.field_9430[this.pos - 2] << 8) + this.field_9430[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd.g3
    g3(): number {
        this.pos += 3;
        return (this.field_9430[this.pos - 3] << 16) + (this.field_9430[this.pos - 2] << 8) + this.field_9430[this.pos - 1];
    }

    // 780 obf: i.gd._jau
    method_7064(): number {
        this.pos += 3;
        const var1 = (this.field_9430[this.pos - 3] << 16) + (this.field_9430[this.pos - 2] << 8) + this.field_9430[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jaw
    method_7065(): number {
        this.pos += 4;
        return (
            this.field_9430[this.pos - 4] * field_9607 +
            (this.field_9430[this.pos - 3] << 16) +
            (this.field_9430[this.pos - 2] << 8) +
            this.field_9430[this.pos - 1]
        );
    }

    // 780 obf: i.gd._jax
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_9430[this.pos - 4] * field_9607 +
            (this.field_9430[this.pos - 3] << 16) +
            (this.field_9430[this.pos - 2] << 8) +
            this.field_9430[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jaz
    method_7066(): number {
        this.pos += 5;
        return (
            this.field_9430[this.pos - 5] * field_9608 +
            this.field_9430[this.pos - 4] * field_9607 +
            (this.field_9430[this.pos - 3] << 16) +
            (this.field_9430[this.pos - 2] << 8) +
            this.field_9430[this.pos - 1]
        );
    }

    // 780 obf: i.gd._jbb
    method_7067(): number {
        this.pos += 6;
        return (
            this.field_9430[this.pos - 6] * field_9609 +
            this.field_9430[this.pos - 5] * field_9608 +
            this.field_9430[this.pos - 4] * field_9607 +
            (this.field_9430[this.pos - 3] << 16) +
            (this.field_9430[this.pos - 2] << 8) +
            this.field_9430[this.pos - 1]
        );
    }

    // 780 obf: i.gd._jbc
    method_7068(): Int64Parts {
        return {
            high: this.method_7065(),
            low: this.method_7065()
        };
    }

    // 780 obf: i.gd._jbe
    method_7069(): number {
        const var1 = this.field_9430[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_7062() - 32768;
        }
    }

    // 780 obf: i.gd._jbg
    method_7070(): boolean {
        const var1 = this.field_9430[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 780 obf: i.gd._jbi
    method_7071(): number {
        const var1 = this.field_9430[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_7062() - 49152;
        }
    }

    // 780 obf: i.gd._jbk
    method_7072(): number {
        const var1 = this.field_9430[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_7062() - 32769;
        }
    }

    // 780 obf: i.gd._jbm
    method_7073(): number {
        const var1 = (this.field_9430[this.pos++] - this.field_9431!.method_7043()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_9430[this.pos++] - this.field_9431!.method_7043()) & 255);
    }

    // 780 obf: i.gd._jbn
    method_7074(): boolean {
        const var1 = (this.field_9430[this.pos] - this.field_9431!.method_7044()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 780 obf: i.gd._jbo
    method_7075(): number {
        if (this.field_9430[this.pos] > 127) {
            return this.method_7065() & 0x7fffffff;
        } else {
            return this.method_7062();
        }
    }

    // 780 obf: i.gd._jbq
    method_7076(): number {
        if (this.field_9430[this.pos] > 127) {
            return this.method_7065() & 0x7fffffff;
        }
        const var1 = this.method_7062();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jbs
    method_7077(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1049 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_9430[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 780 obf: i.gd._jbt
    method_7078(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 780 obf: i.gd._jbv
    method_7079(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 780 obf: i.gd._jbw
    method_7080(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9605) {
                throw new Error('1050 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_7033(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 780 obf: i.gd._jbx
    method_7081(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_9605) {
                throw new Error('1051 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_7062() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_7031(this.method_7062()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 780 obf: i.gd._jby
    method_7082(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_9431!.method_7043()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_7031(var3));
        }
        return var1;
    }

    // 780 obf: i.gd._jca
    method_7083(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 780 obf: i.gd._jcb
    method_7084(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_9431!.method_7043()) & 255;
        }
    }

    // 780 obf: i.gd._jcd
    method_7085(): number {
        return this.g1();
    }

    // 780 obf: i.gd._jcf
    method_7086(): number {
        return this.method_7062();
    }

    // 780 obf: i.gd._jch
    method_7087(): void {
        this.field_9432 = this.pos * 8;
    }

    // 780 obf: i.gd._jck
    method_7088(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1052 ');
        }
        let var1 = this.field_9432 >> 3;
        let var2 = 8 - (this.field_9432 & 7);
        let var3 = 0;
        this.field_9432 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_9430[var1++] & field_9606[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_9430[var1] & field_9606[var2];
        } else {
            var3 += (this.field_9430[var1] >> (var2 - arg0)) & field_9606[arg0];
        }
        return var3;
    }

    // 780 obf: i.gd._jcl
    method_7089(arg0: number): number {
        return arg0 * 8 - this.field_9432;
    }

    // 780 obf: i.gd._jcm
    method_7090(): void {
        this.pos = Math.floor((this.field_9432 + 7) / 8);
    }

    // 780 obf: i.gd._jco
    method_7091(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_9430[var2] >> 4) & 15).toString(16);
            var1 += (this.field_9430[var2] & 15).toString(16);
        }
        const var3 = BigInt.method_7037(var1, 16, 0);
        const var4 = (
            BigInt.method_7036 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_7036
        )(var3, arg0, arg1);
        let var5 = BigInt.method_7038(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_7048(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_7046((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 780 obf: i.gd._jcq
    method_7092(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7050(var4);
            this.method_7050(var5);
        }
        this.pos = var1;
    }

    // 780 obf: i.gd._jcr
    method_7093(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_7050(var4);
            this.method_7050(var5);
        }
        this.pos = var1;
    }

    // 780 obf: i.gd.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_9430[var1]);
        }
    }

    // 780 obf: i.gd._jcs
    method_7094(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 + 128) & 255;
    }

    // 780 obf: i.gd._jct
    method_7095(arg0: number): void {
        this.field_9430[this.pos++] = (0 - arg0) & 255;
    }

    // 780 obf: i.gd._jcv
    method_7096(arg0: number): void {
        this.field_9430[this.pos++] = (128 - arg0) & 255;
    }

    // 780 obf: i.gd._jcy
    method_7097(): number {
        return (this.field_9430[this.pos++] - 128) & 255;
    }

    // 780 obf: i.gd._jcz
    method_7098(): number {
        return (0 - this.field_9430[this.pos++]) & 255;
    }

    // 780 obf: i.gd._jdb
    method_7099(): number {
        return (128 - this.field_9430[this.pos++]) & 255;
    }

    // 780 obf: i.gd._jdc
    method_7100(): number {
        const var1 = (this.field_9430[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jdd
    method_7101(): number {
        const var1 = (0 - this.field_9430[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jdf
    method_7102(): number {
        const var1 = (128 - this.field_9430[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jdh
    method_7103(arg0: number): void {
        this.field_9430[this.pos++] = arg0 & 255;
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
    }

    // 780 obf: i.gd._jdi
    method_7104(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
        this.field_9430[this.pos++] = (arg0 + 128) & 255;
    }

    // 780 obf: i.gd._jdk
    method_7105(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 + 128) & 255;
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
    }

    // 780 obf: i.gd._jdl
    method_7106(): number {
        this.pos += 2;
        return (this.field_9430[this.pos - 1] << 8) + this.field_9430[this.pos - 2];
    }

    // 780 obf: i.gd._jdn
    method_7107(): number {
        this.pos += 2;
        return (this.field_9430[this.pos - 2] << 8) + ((this.field_9430[this.pos - 1] - 128) & 255);
    }

    // 780 obf: i.gd._jdp
    method_7108(): number {
        this.pos += 2;
        return (this.field_9430[this.pos - 1] << 8) + ((this.field_9430[this.pos - 2] - 128) & 255);
    }

    // 780 obf: i.gd._jdq
    method_7109(): number {
        this.pos += 2;
        const var1 = (this.field_9430[this.pos - 1] << 8) + this.field_9430[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jdr
    method_7110(): number {
        this.pos += 2;
        const var1 = (this.field_9430[this.pos - 2] << 8) + ((this.field_9430[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jds
    method_7111(): number {
        this.pos += 2;
        const var1 = (this.field_9430[this.pos - 1] << 8) + ((this.field_9430[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jdt
    method_7112(arg0: number): void {
        this.field_9430[this.pos++] = arg0 & 255;
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
        this.field_9430[this.pos++] = (arg0 >> 16) & 255;
    }

    // 780 obf: i.gd._jdu
    method_7113(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 >> 16) & 255;
        this.field_9430[this.pos++] = arg0 & 255;
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
    }

    // 780 obf: i.gd._jdv
    method_7114(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
        this.field_9430[this.pos++] = (arg0 >> 16) & 255;
        this.field_9430[this.pos++] = arg0 & 255;
    }

    // 780 obf: i.gd._jdw
    method_7115(): number {
        this.pos += 3;
        return (
            ((this.field_9430[this.pos - 1] & 255) << 16) +
            ((this.field_9430[this.pos - 2] & 255) << 8) +
            (this.field_9430[this.pos - 3] & 255)
        );
    }

    // 780 obf: i.gd._jdx
    method_7116(): number {
        this.pos += 3;
        return (
            ((this.field_9430[this.pos - 3] & 255) << 16) +
            ((this.field_9430[this.pos - 1] & 255) << 8) +
            (this.field_9430[this.pos - 2] & 255)
        );
    }

    // 780 obf: i.gd._jdz
    method_7117(): number {
        this.pos += 3;
        return (
            ((this.field_9430[this.pos - 2] & 255) << 16) +
            ((this.field_9430[this.pos - 3] & 255) << 8) +
            (this.field_9430[this.pos - 1] & 255)
        );
    }

    // 780 obf: i.gd._jea
    method_7118(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9430[this.pos - 1] & 255) << 16) +
            ((this.field_9430[this.pos - 2] & 255) << 8) +
            (this.field_9430[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jec
    method_7119(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9430[this.pos - 3] & 255) << 16) +
            ((this.field_9430[this.pos - 1] & 255) << 8) +
            (this.field_9430[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jee
    method_7120(): number {
        this.pos += 3;
        const var1 =
            ((this.field_9430[this.pos - 2] & 255) << 16) +
            ((this.field_9430[this.pos - 3] & 255) << 8) +
            (this.field_9430[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jef
    method_7121(arg0: number): void {
        this.field_9430[this.pos++] = arg0 & 255;
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
        this.field_9430[this.pos++] = (arg0 >> 16) & 255;
        this.field_9430[this.pos++] = (arg0 >> 24) & 255;
    }

    // 780 obf: i.gd._jeg
    method_7122(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
        this.field_9430[this.pos++] = arg0 & 255;
        this.field_9430[this.pos++] = (arg0 >> 24) & 255;
        this.field_9430[this.pos++] = (arg0 >> 16) & 255;
    }

    // 780 obf: i.gd._jei
    method_7123(arg0: number): void {
        this.field_9430[this.pos++] = (arg0 >> 16) & 255;
        this.field_9430[this.pos++] = (arg0 >> 24) & 255;
        this.field_9430[this.pos++] = arg0 & 255;
        this.field_9430[this.pos++] = (arg0 >> 8) & 255;
    }

    // 780 obf: i.gd._jek
    method_7124(): number {
        this.pos += 4;
        return (
            ((this.field_9430[this.pos - 1] & 255) << 24) +
            ((this.field_9430[this.pos - 2] & 255) << 16) +
            ((this.field_9430[this.pos - 3] & 255) << 8) +
            (this.field_9430[this.pos - 4] & 255)
        );
    }

    // 780 obf: i.gd._jel
    method_7125(): number {
        this.pos += 4;
        return (
            ((this.field_9430[this.pos - 2] & 255) << 24) +
            ((this.field_9430[this.pos - 1] & 255) << 16) +
            ((this.field_9430[this.pos - 4] & 255) << 8) +
            (this.field_9430[this.pos - 3] & 255)
        );
    }

    // 780 obf: i.gd._jen
    method_7126(): number {
        this.pos += 4;
        return (
            ((this.field_9430[this.pos - 3] & 255) << 24) +
            ((this.field_9430[this.pos - 4] & 255) << 16) +
            ((this.field_9430[this.pos - 1] & 255) << 8) +
            (this.field_9430[this.pos - 2] & 255)
        );
    }

    // 780 obf: i.gd._jep
    method_7127(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9430[this.pos - 1] & 255) << 24) +
            ((this.field_9430[this.pos - 2] & 255) << 16) +
            ((this.field_9430[this.pos - 3] & 255) << 8) +
            (this.field_9430[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jeq
    method_7128(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9430[this.pos - 2] & 255) << 24) +
            ((this.field_9430[this.pos - 1] & 255) << 16) +
            ((this.field_9430[this.pos - 4] & 255) << 8) +
            (this.field_9430[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jer
    method_7129(): number {
        this.pos += 4;
        const var1 =
            ((this.field_9430[this.pos - 3] & 255) << 24) +
            ((this.field_9430[this.pos - 4] & 255) << 16) +
            ((this.field_9430[this.pos - 1] & 255) << 8) +
            (this.field_9430[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 780 obf: i.gd._jes
    method_7130(arg0: Int64Parts): void {
        this.method_7121(arg0.high);
        this.method_7121(arg0.low);
    }

    // 780 obf: i.gd._jeu
    method_7131(arg0: Int64Parts): void {
        this.method_7122(arg0.high);
        this.method_7122(arg0.low);
    }

    // 780 obf: i.gd._jev
    method_7132(arg0: Int64Parts): void {
        this.method_7123(arg0.high);
        this.method_7123(arg0.low);
    }

    // 780 obf: i.gd._jew
    method_7133(): Int64Parts {
        return {
            high: this.method_7124(),
            low: this.method_7124()
        };
    }

    // 780 obf: i.gd._jey
    method_7134(): Int64Parts {
        return {
            high: this.method_7125(),
            low: this.method_7125()
        };
    }

    // 780 obf: i.gd._jez
    method_7135(): Int64Parts {
        return {
            high: this.method_7126(),
            low: this.method_7126()
        };
    }

    // 780 obf: i.gd._jfb
    method_7136(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9430[this.pos++] = var1[var2];
        }
    }

    // 780 obf: i.gd._jfd
    method_7137(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_9430[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 780 obf: i.gd._jfe
    method_7138(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_9430[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 780 obf: i.gd._jfg
    method_7139(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_9430[this.pos++];
        }
    }

    // 780 obf: i.gd._jfh
    method_7140(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_9430[this.pos++] - 128) & 255;
        }
    }

    // 780 obf: i.gd._jfj
    method_7141(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_9430[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: i.gd.g
const field_9607 = Math.pow(2, 24);
// 780 obf: i.gd.a
const field_9608 = Math.pow(2, 32);
// 780 obf: i.gd.c
const field_9609 = Math.pow(2, 40);

// 780 obf: i.gd.d
// 780 obf: i.gd
export const Packet = ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => {
    return new PacketImpl(arg0, arg1, arg2);
}) as ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => Packet) & {
    // 780 obf: i.gd._jfk
    method_7039: (
        arg0: {
            // 780 obf: i.length
            length: number;
        },
        arg1: unknown
    ) => number;

    // 780 obf: i.gd._jfl
    method_7040: (arg0: {
        // 780 obf: i.length
        length: number;
    }) => number;
};

// 780 obf: i.gd._jfk
Packet.method_7039 = (arg0, arg1: unknown): number => {
    return arg0.length + (arg1 ? 1 : 0) + 1;
};

// 780 obf: i.gd._jfl
Packet.method_7040 = (arg0): number => {
    return arg0.length * 2 + 2;
};
