import type { Isaac } from '../encryption/Isaac';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 822 mapped synthetic type
export type Int64Parts = {
    // 822 obf: bootstrap._hri
    high: number;
    // 822 obf: bootstrap._hrk
    low: number;
};

// 822 obf: bootstrap.gd

// Candidate method: _giy = p2
// Candidate method: _izx = p3
// Candidate method: _izy = p4
// Candidate method: _jad = pFloat
// Candidate method: _jag = pjstr
// Candidate method: _jam = psize2
// Candidate method: _jar = g2
// Candidate method: _jas = g2s
// Candidate method: _jau = g3s
// Candidate method: _jaz = g5
// Candidate method: _jbb = g6
// Candidate method: _jbe = gSmart1or2
// Candidate method: _jbi = gSmart1or2s
// Candidate method: _jbk = gSmart1or2null
// Candidate method: _jbm = gSmart1or2enc
// Candidate method: _jbn = checkSmart1or2enc
// Candidate method: _jbv = gFloatArray
// Candidate method: _jca = gArrayBuffer
// Candidate method: _jcb = gdataenc
// Candidate method: _jcq = tinyKeyEncrypt
// Candidate method: _jdh = p2_alt1
// Candidate method: _jdi = p2_alt2
// Candidate method: _jdk = p2_alt3
// Candidate method: _jdl = g2_alt1
// Candidate method: _jdn = g2_alt2
// Candidate method: _jdp = g2_alt3
// Candidate method: _jdq = g2s_alt1
// Candidate method: _jdr = g2s_alt2
// Candidate method: _jds = g2s_alt3
// Candidate method: _jdt = p3_alt1
// Candidate method: _jdu = p3_alt2
// Candidate method: _jdv = p3_alt3
// Candidate method: _jdw = g3_alt1
// Candidate method: _jdx = g3_alt2
// Candidate method: _jdz = g3_alt3
// Candidate method: _jea = g3_alt1s
// Candidate method: _jec = g3_alt2s
// Candidate method: _jee = g3_alt3s
// Candidate method: _jef = p4_alt1
// Candidate method: _jeg = p4_alt2
// Candidate method: _jei = p4_alt3
// Candidate method: _jek = g4_alt1
// Candidate method: _jel = g4_alt2
// Candidate method: _jen = g4_alt3
// Candidate method: _jep = g4s_alt1
// Candidate method: _jeq = g4s_alt2
// Candidate method: _jer = g4s_alt3
// Candidate method: _jfb = pdata_alt1
// Candidate method: _jfd = pdata_alt2
// Candidate method: _jfe = pdata_alt3
// Candidate method: _jfg = gdata_alt1
// Candidate method: _jfh = gdata_alt2
// Candidate method: _jfj = gdata_alt3

// 822 obf: bootstrap.gd.b
const field_4793 = 0;
// 822 obf: bootstrap.gd.h
const field_4794 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 822 obf: bootstrap.gd
export class Packet {
    // 822 obf: bootstrap.gd._izi
    pos: number;
    // 822 obf: bootstrap.gd._izj
    private field_964: Isaac | undefined;
    // 822 obf: bootstrap.gd._jci
    field_965!: number;

    // 822 obf: bootstrap.gd.data
    data: ArrayBuffer;
    // 822 obf: bootstrap.gd._izh
    readonly field_963: Uint8Array;

    // 822 obf: bootstrap.gd.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1044 ');
            } else {
                this.data = arg1;
                this.field_963 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_963 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_964 = arg2;
    }

    // 822 obf: bootstrap.gd.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 822 obf: bootstrap.gd._izl
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 822 obf: bootstrap.gd._izn
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 822 obf: bootstrap.gd._izp
    getPos(): number {
        return this.pos;
    }

    // 822 obf: bootstrap.gd.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 822 obf: bootstrap.gd._izr
    method_815(): Uint8Array {
        return this.field_963;
    }

    // 822 obf: bootstrap.gd._izs
    method_816(arg0: Isaac | undefined): void {
        this.field_964 = arg0;
    }

    // 822 obf: bootstrap.gd._izu
    method_817(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_963[var1 - arg0] = this.field_963[var1];
        }
        this.pos -= arg0;
    }

    // 822 obf: bootstrap.gd._giw
    method_119(arg0: number): void {
        this.field_963[this.pos++] = arg0 & 255;
    }

    // 822 obf: bootstrap.gd._izv
    method_818(arg0: number): void {
        this.field_963[this.pos++] = (arg0 + this.field_964!.method_901()) & 255;
    }

    // 822 obf: bootstrap.gd._giy
    method_118(arg0: number): void {
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
        this.field_963[this.pos++] = arg0 & 255;
    }

    // 822 obf: bootstrap.gd._izx
    method_819(arg0: number): void {
        this.field_963[this.pos++] = (arg0 >> 16) & 255;
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
        this.field_963[this.pos++] = arg0 & 255;
    }

    // 822 obf: bootstrap.gd._izy
    method_120(arg0: number): void {
        this.field_963[this.pos++] = (arg0 >> 24) & 255;
        this.field_963[this.pos++] = (arg0 >> 16) & 255;
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
        this.field_963[this.pos++] = arg0 & 255;
    }

    // 822 obf: bootstrap.gd._izz
    method_820(arg0: Int64Parts): void {
        this.method_120(arg0.high);
        this.method_120(arg0.low);
    }

    // 822 obf: bootstrap.gd._jaa
    method_821(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_119(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_118(arg0 + 32768);
            return;
        }
        throw new Error('1045 ' + arg0);
    }

    // 822 obf: bootstrap.gd._jab
    method_822(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_119(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_118(arg0 + 49152);
            return;
        }
        throw new Error('1046 ' + arg0);
    }

    // 822 obf: bootstrap.gd._jac
    method_823(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1047 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_963[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 822 obf: bootstrap.gd._jad
    method_621(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 822 obf: bootstrap.gd._jae
    method_824(arg0: number[], arg1?: number, arg2?: number): void {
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

    // 822 obf: bootstrap.gd._jag
    method_825(arg0: string, arg1?: unknown): void {
        if (arg1) {
            this.field_963[this.pos++] = field_4793;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_963[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_963[this.pos++] = 0;
    }

    // 822 obf: bootstrap.gd._jai
    method_826(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_963[this.pos++] = (var2 >> 8) & 255;
            this.field_963[this.pos++] = var2 & 255;
        }
        this.field_963[this.pos++] = 0;
        this.field_963[this.pos++] = 0;
    }

    // 822 obf: bootstrap.gd._jaj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_963.set(var1, this.pos);
        this.pos += arg2;
    }

    // 822 obf: bootstrap.gd._jal
    method_827(arg0: number): void {
        this.field_963[this.pos - arg0 - 1] = arg0;
    }

    // 822 obf: bootstrap.gd._jam
    method_828(arg0: number): void {
        this.field_963[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_963[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 822 obf: bootstrap.gd._jao
    g1(): number {
        return this.field_963[this.pos++];
    }

    // 822 obf: bootstrap.gd._jap
    method_131(): number {
        const var1 = this.field_963[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jar
    method_116(): number {
        this.pos += 2;
        return (this.field_963[this.pos - 2] << 8) + this.field_963[this.pos - 1];
    }

    // 822 obf: bootstrap.gd._jas
    method_572(): number {
        this.pos += 2;
        const var1 = (this.field_963[this.pos - 2] << 8) + this.field_963[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd.g3
    g3(): number {
        this.pos += 3;
        return (this.field_963[this.pos - 3] << 16) + (this.field_963[this.pos - 2] << 8) + this.field_963[this.pos - 1];
    }

    // 822 obf: bootstrap.gd._jau
    method_829(): number {
        this.pos += 3;
        const var1 = (this.field_963[this.pos - 3] << 16) + (this.field_963[this.pos - 2] << 8) + this.field_963[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jaw
    g4(): number {
        this.pos += 4;
        return (
            this.field_963[this.pos - 4] * field_4795 +
            (this.field_963[this.pos - 3] << 16) +
            (this.field_963[this.pos - 2] << 8) +
            this.field_963[this.pos - 1]
        );
    }

    // 822 obf: bootstrap.gd._jax
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_963[this.pos - 4] * field_4795 +
            (this.field_963[this.pos - 3] << 16) +
            (this.field_963[this.pos - 2] << 8) +
            this.field_963[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jaz
    method_830(): number {
        this.pos += 5;
        return (
            this.field_963[this.pos - 5] * field_4796 +
            this.field_963[this.pos - 4] * field_4795 +
            (this.field_963[this.pos - 3] << 16) +
            (this.field_963[this.pos - 2] << 8) +
            this.field_963[this.pos - 1]
        );
    }

    // 822 obf: bootstrap.gd._jbb
    method_831(): number {
        this.pos += 6;
        return (
            this.field_963[this.pos - 6] * field_4797 +
            this.field_963[this.pos - 5] * field_4796 +
            this.field_963[this.pos - 4] * field_4795 +
            (this.field_963[this.pos - 3] << 16) +
            (this.field_963[this.pos - 2] << 8) +
            this.field_963[this.pos - 1]
        );
    }

    // 822 obf: bootstrap.gd._jbc
    method_832(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 822 obf: bootstrap.gd._jbe
    method_833(): number {
        const var1 = this.field_963[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_116() - 32768;
        }
    }

    // 822 obf: bootstrap.gd._jbg
    method_834(): boolean {
        const var1 = this.field_963[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.gd._jbi
    method_640(): number {
        const var1 = this.field_963[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_116() - 49152;
        }
    }

    // 822 obf: bootstrap.gd._jbk
    method_835(): number {
        const var1 = this.field_963[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_116() - 32769;
        }
    }

    // 822 obf: bootstrap.gd._jbm
    method_836(): number {
        const var1 = (this.field_963[this.pos++] - this.field_964!.method_901()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_963[this.pos++] - this.field_964!.method_901()) & 255);
    }

    // 822 obf: bootstrap.gd._jbn
    method_837(): boolean {
        const var1 = (this.field_963[this.pos] - this.field_964!.method_902()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.gd._jbo
    method_838(): number {
        if (this.field_963[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.method_116();
        }
    }

    // 822 obf: bootstrap.gd._jbq
    gSmart2or4null(): number {
        if (this.field_963[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        }
        const var1 = this.method_116();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jbs
    method_839(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1049 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_963[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 822 obf: bootstrap.gd._jbt
    method_130(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 822 obf: bootstrap.gd._jbv
    method_840(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 822 obf: bootstrap.gd._jbw
    method_841(arg0?: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4793) {
                throw new Error('1050 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_375(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 822 obf: bootstrap.gd._jbx
    method_842(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4793) {
                throw new Error('1051 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_116() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_373(this.method_116()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 822 obf: bootstrap.gd._jby
    method_843(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_964!.method_901()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_373(var3));
        }
        return var1;
    }

    // 822 obf: bootstrap.gd._jca
    method_584(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 822 obf: bootstrap.gd._jcb
    method_844(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_964!.method_901()) & 255;
        }
    }

    // 822 obf: bootstrap.gd._jcd
    method_845(): number {
        return this.g1();
    }

    // 822 obf: bootstrap.gd._jcf
    method_846(): number {
        return this.method_116();
    }

    // 822 obf: bootstrap.gd._jch
    method_847(): void {
        this.field_965 = this.pos * 8;
    }

    // 822 obf: bootstrap.gd._jck
    method_848(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1052 ');
        }
        let var1 = this.field_965 >> 3;
        let var2 = 8 - (this.field_965 & 7);
        let var3 = 0;
        this.field_965 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_963[var1++] & field_4794[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_963[var1] & field_4794[var2];
        } else {
            var3 += (this.field_963[var1] >> (var2 - arg0)) & field_4794[arg0];
        }
        return var3;
    }

    // 822 obf: bootstrap.gd._jcl
    method_849(arg0: number): number {
        return arg0 * 8 - this.field_965;
    }

    // 822 obf: bootstrap.gd._jcm
    method_850(): void {
        this.pos = Math.floor((this.field_965 + 7) / 8);
    }

    // 822 obf: bootstrap.gd._jco
    rsaEncrypt(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_963[var2] >> 4) & 15).toString(16);
            var1 += (this.field_963[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = (
            BigInt.method_811 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_811
        )(var3, arg0, arg1);
        let var5 = BigInt.method_812(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_118(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_119((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 822 obf: bootstrap.gd._jcq
    method_851(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_120(var4);
            this.method_120(var5);
        }
        this.pos = var1;
    }

    // 822 obf: bootstrap.gd._jcr
    method_852(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_120(var4);
            this.method_120(var5);
        }
        this.pos = var1;
    }

    // 822 obf: bootstrap.gd.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_963[var1]);
        }
    }

    // 822 obf: bootstrap.gd._jcs
    method_853(arg0: number): void {
        this.field_963[this.pos++] = (arg0 + 128) & 255;
    }

    // 822 obf: bootstrap.gd._jct
    method_854(arg0: number): void {
        this.field_963[this.pos++] = (0 - arg0) & 255;
    }

    // 822 obf: bootstrap.gd._jcv
    method_855(arg0: number): void {
        this.field_963[this.pos++] = (128 - arg0) & 255;
    }

    // 822 obf: bootstrap.gd._jcy
    method_856(): number {
        return (this.field_963[this.pos++] - 128) & 255;
    }

    // 822 obf: bootstrap.gd._jcz
    method_857(): number {
        return (0 - this.field_963[this.pos++]) & 255;
    }

    // 822 obf: bootstrap.gd._jdb
    method_858(): number {
        return (128 - this.field_963[this.pos++]) & 255;
    }

    // 822 obf: bootstrap.gd._jdc
    method_859(): number {
        const var1 = (this.field_963[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jdd
    method_860(): number {
        const var1 = (0 - this.field_963[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jdf
    method_861(): number {
        const var1 = (128 - this.field_963[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jdh
    method_862(arg0: number): void {
        this.field_963[this.pos++] = arg0 & 255;
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
    }

    // 822 obf: bootstrap.gd._jdi
    method_863(arg0: number): void {
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
        this.field_963[this.pos++] = (arg0 + 128) & 255;
    }

    // 822 obf: bootstrap.gd._jdk
    method_864(arg0: number): void {
        this.field_963[this.pos++] = (arg0 + 128) & 255;
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
    }

    // 822 obf: bootstrap.gd._jdl
    method_865(): number {
        this.pos += 2;
        return (this.field_963[this.pos - 1] << 8) + this.field_963[this.pos - 2];
    }

    // 822 obf: bootstrap.gd._jdn
    method_866(): number {
        this.pos += 2;
        return (this.field_963[this.pos - 2] << 8) + ((this.field_963[this.pos - 1] - 128) & 255);
    }

    // 822 obf: bootstrap.gd._jdp
    method_867(): number {
        this.pos += 2;
        return (this.field_963[this.pos - 1] << 8) + ((this.field_963[this.pos - 2] - 128) & 255);
    }

    // 822 obf: bootstrap.gd._jdq
    method_868(): number {
        this.pos += 2;
        const var1 = (this.field_963[this.pos - 1] << 8) + this.field_963[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jdr
    method_869(): number {
        this.pos += 2;
        const var1 = (this.field_963[this.pos - 2] << 8) + ((this.field_963[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jds
    method_870(): number {
        this.pos += 2;
        const var1 = (this.field_963[this.pos - 1] << 8) + ((this.field_963[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jdt
    method_871(arg0: number): void {
        this.field_963[this.pos++] = arg0 & 255;
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
        this.field_963[this.pos++] = (arg0 >> 16) & 255;
    }

    // 822 obf: bootstrap.gd._jdu
    method_872(arg0: number): void {
        this.field_963[this.pos++] = (arg0 >> 16) & 255;
        this.field_963[this.pos++] = arg0 & 255;
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
    }

    // 822 obf: bootstrap.gd._jdv
    method_873(arg0: number): void {
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
        this.field_963[this.pos++] = (arg0 >> 16) & 255;
        this.field_963[this.pos++] = arg0 & 255;
    }

    // 822 obf: bootstrap.gd._jdw
    method_874(): number {
        this.pos += 3;
        return (
            ((this.field_963[this.pos - 1] & 255) << 16) +
            ((this.field_963[this.pos - 2] & 255) << 8) +
            (this.field_963[this.pos - 3] & 255)
        );
    }

    // 822 obf: bootstrap.gd._jdx
    method_875(): number {
        this.pos += 3;
        return (
            ((this.field_963[this.pos - 3] & 255) << 16) +
            ((this.field_963[this.pos - 1] & 255) << 8) +
            (this.field_963[this.pos - 2] & 255)
        );
    }

    // 822 obf: bootstrap.gd._jdz
    method_876(): number {
        this.pos += 3;
        return (
            ((this.field_963[this.pos - 2] & 255) << 16) +
            ((this.field_963[this.pos - 3] & 255) << 8) +
            (this.field_963[this.pos - 1] & 255)
        );
    }

    // 822 obf: bootstrap.gd._jea
    method_877(): number {
        this.pos += 3;
        const var1 =
            ((this.field_963[this.pos - 1] & 255) << 16) +
            ((this.field_963[this.pos - 2] & 255) << 8) +
            (this.field_963[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jec
    method_878(): number {
        this.pos += 3;
        const var1 =
            ((this.field_963[this.pos - 3] & 255) << 16) +
            ((this.field_963[this.pos - 1] & 255) << 8) +
            (this.field_963[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jee
    method_879(): number {
        this.pos += 3;
        const var1 =
            ((this.field_963[this.pos - 2] & 255) << 16) +
            ((this.field_963[this.pos - 3] & 255) << 8) +
            (this.field_963[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jef
    method_880(arg0: number): void {
        this.field_963[this.pos++] = arg0 & 255;
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
        this.field_963[this.pos++] = (arg0 >> 16) & 255;
        this.field_963[this.pos++] = (arg0 >> 24) & 255;
    }

    // 822 obf: bootstrap.gd._jeg
    method_881(arg0: number): void {
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
        this.field_963[this.pos++] = arg0 & 255;
        this.field_963[this.pos++] = (arg0 >> 24) & 255;
        this.field_963[this.pos++] = (arg0 >> 16) & 255;
    }

    // 822 obf: bootstrap.gd._jei
    method_882(arg0: number): void {
        this.field_963[this.pos++] = (arg0 >> 16) & 255;
        this.field_963[this.pos++] = (arg0 >> 24) & 255;
        this.field_963[this.pos++] = arg0 & 255;
        this.field_963[this.pos++] = (arg0 >> 8) & 255;
    }

    // 822 obf: bootstrap.gd._jek
    method_883(): number {
        this.pos += 4;
        return (
            ((this.field_963[this.pos - 1] & 255) << 24) +
            ((this.field_963[this.pos - 2] & 255) << 16) +
            ((this.field_963[this.pos - 3] & 255) << 8) +
            (this.field_963[this.pos - 4] & 255)
        );
    }

    // 822 obf: bootstrap.gd._jel
    method_884(): number {
        this.pos += 4;
        return (
            ((this.field_963[this.pos - 2] & 255) << 24) +
            ((this.field_963[this.pos - 1] & 255) << 16) +
            ((this.field_963[this.pos - 4] & 255) << 8) +
            (this.field_963[this.pos - 3] & 255)
        );
    }

    // 822 obf: bootstrap.gd._jen
    method_885(): number {
        this.pos += 4;
        return (
            ((this.field_963[this.pos - 3] & 255) << 24) +
            ((this.field_963[this.pos - 4] & 255) << 16) +
            ((this.field_963[this.pos - 1] & 255) << 8) +
            (this.field_963[this.pos - 2] & 255)
        );
    }

    // 822 obf: bootstrap.gd._jep
    method_886(): number {
        this.pos += 4;
        const var1 =
            ((this.field_963[this.pos - 1] & 255) << 24) +
            ((this.field_963[this.pos - 2] & 255) << 16) +
            ((this.field_963[this.pos - 3] & 255) << 8) +
            (this.field_963[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jeq
    method_887(): number {
        this.pos += 4;
        const var1 =
            ((this.field_963[this.pos - 2] & 255) << 24) +
            ((this.field_963[this.pos - 1] & 255) << 16) +
            ((this.field_963[this.pos - 4] & 255) << 8) +
            (this.field_963[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jer
    method_888(): number {
        this.pos += 4;
        const var1 =
            ((this.field_963[this.pos - 3] & 255) << 24) +
            ((this.field_963[this.pos - 4] & 255) << 16) +
            ((this.field_963[this.pos - 1] & 255) << 8) +
            (this.field_963[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.gd._jes
    method_889(arg0: Int64Parts): void {
        this.method_880(arg0.high);
        this.method_880(arg0.low);
    }

    // 822 obf: bootstrap.gd._jeu
    method_890(arg0: Int64Parts): void {
        this.method_881(arg0.high);
        this.method_881(arg0.low);
    }

    // 822 obf: bootstrap.gd._jev
    method_891(arg0: Int64Parts): void {
        this.method_882(arg0.high);
        this.method_882(arg0.low);
    }

    // 822 obf: bootstrap.gd._jew
    method_892(): Int64Parts {
        return {
            high: this.method_883(),
            low: this.method_883()
        };
    }

    // 822 obf: bootstrap.gd._jey
    method_893(): Int64Parts {
        return {
            high: this.method_884(),
            low: this.method_884()
        };
    }

    // 822 obf: bootstrap.gd._jez
    method_894(): Int64Parts {
        return {
            high: this.method_885(),
            low: this.method_885()
        };
    }

    // 822 obf: bootstrap.gd._jfb
    method_895(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_963[this.pos++] = var1[var2];
        }
    }

    // 822 obf: bootstrap.gd._jfd
    method_896(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_963[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 822 obf: bootstrap.gd._jfe
    method_897(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_963[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 822 obf: bootstrap.gd._jfg
    method_898(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_963[this.pos++];
        }
    }

    // 822 obf: bootstrap.gd._jfh
    method_899(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_963[this.pos++] - 128) & 255;
        }
    }

    // 822 obf: bootstrap.gd._jfj
    method_900(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_963[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
    // 822 obf: bootstrap.gd._jfk
    static readonly method_813: (
        arg0: {
            // 822 obf: bootstrap.length
            length: number;
        },
        arg1: unknown
    ) => number = (arg0, arg1: unknown): number => arg0.length + (arg1 ? 1 : 0) + 1;
    // 822 obf: bootstrap.gd._jfl
    static readonly method_814: (arg0: {
        // 822 obf: bootstrap.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 822 obf: bootstrap.gd.g
const field_4795 = Math.pow(2, 24);
// 822 obf: bootstrap.gd.a
const field_4796 = Math.pow(2, 32);
// 822 obf: bootstrap.gd.c
const field_4797 = Math.pow(2, 40);

// 822 obf: bootstrap.gd.d
