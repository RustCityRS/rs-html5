import type { Isaac } from '../encryption/Isaac';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 855 mapped synthetic type
export type Int64Parts = {
    // 855 obf: bootstrap._htl
    high: number;
    // 855 obf: bootstrap._htm
    low: number;
};

// 855 obf: bootstrap.bxr

// 855 obf: bootstrap.bxr
export type Packet = PacketImpl;

// Candidate method: _ghs = p2
// Candidate method: _jdl = p3
// Candidate method: _jdn = p4
// Candidate method: _jdw = pFloat
// Candidate method: _jdy = pjstr
// Candidate method: _jee = psize2
// Candidate method: _jei = g2
// Candidate method: _jej = g2s
// Candidate method: _jek = g3s
// Candidate method: _jep = g5
// Candidate method: _jeq = g6
// Candidate method: _jes = gSmart1or2
// Candidate method: _jev = gSmart1or2s
// Candidate method: _jew = gSmart1or2null
// Candidate method: _jey = gSmart1or2enc
// Candidate method: _jfa = checkSmart1or2enc
// Candidate method: _jfi = gFloatArray
// Candidate method: _jfo = gArrayBuffer
// Candidate method: _jfp = gdataenc
// Candidate method: _jgd = tinyKeyEncrypt
// Candidate method: _jgw = p2_alt1
// Candidate method: _jgx = p2_alt2
// Candidate method: _jgz = p2_alt3
// Candidate method: _jha = g2_alt1
// Candidate method: _jhb = g2_alt2
// Candidate method: _jhc = g2_alt3
// Candidate method: _jhd = g2s_alt1
// Candidate method: _jhe = g2s_alt2
// Candidate method: _jhf = g2s_alt3
// Candidate method: _jhg = p3_alt1
// Candidate method: _jhh = p3_alt2
// Candidate method: _jhi = p3_alt3
// Candidate method: _jhj = g3_alt1
// Candidate method: _jhl = g3_alt2
// Candidate method: _jhn = g3_alt3
// Candidate method: _jhp = g3_alt1s
// Candidate method: _jhq = g3_alt2s
// Candidate method: _jhr = g3_alt3s
// Candidate method: _jht = p4_alt1
// Candidate method: _jhv = p4_alt2
// Candidate method: _jhx = p4_alt3
// Candidate method: _jhz = g4_alt1
// Candidate method: _jia = g4_alt2
// Candidate method: _jic = g4_alt3
// Candidate method: _jie = g4s_alt1
// Candidate method: _jig = g4s_alt2
// Candidate method: _jih = g4s_alt3
// Candidate method: _jit = pdata_alt1
// Candidate method: _jiv = pdata_alt2
// Candidate method: _jiw = pdata_alt3
// Candidate method: _jiy = gdata_alt1
// Candidate method: _jiz = gdata_alt2
// Candidate method: _jjb = gdata_alt3

// 855 obf: bootstrap.bxr.b
const field_4724 = 0;
// 855 obf: bootstrap.bxr.h
const field_4725 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 855 obf: bootstrap.bxr
class PacketImpl {
    // 855 obf: bootstrap.bxr._jda
    pos: number;
    // 855 obf: bootstrap.bxr._jdb
    private field_841: Isaac | undefined;
    // 855 obf: bootstrap.bxr._jfv
    field_842!: number;

    // 855 obf: bootstrap.bxr.data
    data: ArrayBuffer;
    // 855 obf: bootstrap.bxr._jcz
    readonly field_840: Uint8Array;

    // 855 obf: bootstrap.bxr.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1099 ');
            } else {
                this.data = arg1;
                this.field_840 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_840 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_841 = arg2;
    }

    // 855 obf: bootstrap.bxr.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 855 obf: bootstrap.bxr._jdc
    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    // 855 obf: bootstrap.bxr._jde
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 855 obf: bootstrap.bxr._jdf
    getPos(): number {
        return this.pos;
    }

    // 855 obf: bootstrap.bxr.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 855 obf: bootstrap.bxr._jdg
    method_632(): Uint8Array {
        return this.field_840;
    }

    // 855 obf: bootstrap.bxr._jdh
    method_633(arg0: Isaac | undefined): void {
        this.field_841 = arg0;
    }

    // 855 obf: bootstrap.bxr._jdi
    method_634(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_840[var1 - arg0] = this.field_840[var1];
        }
        this.pos -= arg0;
    }

    // 855 obf: bootstrap.bxr._ghr
    method_179(arg0: number): void {
        this.field_840[this.pos++] = arg0 & 255;
    }

    // 855 obf: bootstrap.bxr._jdj
    method_635(arg0: number): void {
        this.field_840[this.pos++] = (arg0 + this.field_841!.method_722()) & 255;
    }

    // 855 obf: bootstrap.bxr._ghs
    method_178(arg0: number): void {
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
        this.field_840[this.pos++] = arg0 & 255;
    }

    // 855 obf: bootstrap.bxr._jdl
    method_636(arg0: number): void {
        this.field_840[this.pos++] = (arg0 >> 16) & 255;
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
        this.field_840[this.pos++] = arg0 & 255;
    }

    // 855 obf: bootstrap.bxr._jdn
    method_188(arg0: number): void {
        this.field_840[this.pos++] = (arg0 >> 24) & 255;
        this.field_840[this.pos++] = (arg0 >> 16) & 255;
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
        this.field_840[this.pos++] = arg0 & 255;
    }

    // 855 obf: bootstrap.bxr._jdp
    method_637(arg0: Int64Parts): void {
        this.method_188(arg0.high);
        this.method_188(arg0.low);
    }

    // 855 obf: bootstrap.bxr._jdr
    method_638(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_179(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_178(arg0 + 32768);
            return;
        }
        throw new Error('1100 ' + arg0);
    }

    // 855 obf: bootstrap.bxr._jds
    method_639(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_179(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_178(arg0 + 49152);
            return;
        }
        throw new Error('1101 ' + arg0);
    }

    // 855 obf: bootstrap.bxr._jdu
    method_640(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('1102 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_840[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 855 obf: bootstrap.bxr._jdw
    method_641(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 855 obf: bootstrap.bxr._jdx
    method_642(arg0: number[], arg1?: number, arg2?: number): void {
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

    // 855 obf: bootstrap.bxr._jdy
    method_643(arg0: string, arg1?: unknown): void {
        if (arg1) {
            this.field_840[this.pos++] = field_4724;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_840[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_840[this.pos++] = 0;
    }

    // 855 obf: bootstrap.bxr._jea
    method_644(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_840[this.pos++] = (var2 >> 8) & 255;
            this.field_840[this.pos++] = var2 & 255;
        }
        this.field_840[this.pos++] = 0;
        this.field_840[this.pos++] = 0;
    }

    // 855 obf: bootstrap.bxr._jeb
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_840.set(var1, this.pos);
        this.pos += arg2;
    }

    // 855 obf: bootstrap.bxr._jed
    method_645(arg0: number): void {
        this.field_840[this.pos - arg0 - 1] = arg0;
    }

    // 855 obf: bootstrap.bxr._jee
    method_646(arg0: number): void {
        this.field_840[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_840[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 855 obf: bootstrap.bxr._jeg
    g1(): number {
        return this.field_840[this.pos++];
    }

    // 855 obf: bootstrap.bxr._jeh
    method_145(): number {
        const var1 = this.field_840[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jei
    method_142(): number {
        this.pos += 2;
        return (this.field_840[this.pos - 2] << 8) + this.field_840[this.pos - 1];
    }

    // 855 obf: bootstrap.bxr._jej
    method_647(): number {
        this.pos += 2;
        const var1 = (this.field_840[this.pos - 2] << 8) + this.field_840[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr.g3
    g3(): number {
        this.pos += 3;
        return (this.field_840[this.pos - 3] << 16) + (this.field_840[this.pos - 2] << 8) + this.field_840[this.pos - 1];
    }

    // 855 obf: bootstrap.bxr._jek
    method_648(): number {
        this.pos += 3;
        const var1 = (this.field_840[this.pos - 3] << 16) + (this.field_840[this.pos - 2] << 8) + this.field_840[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jem
    g4(): number {
        this.pos += 4;
        return (
            this.field_840[this.pos - 4] * field_4726 +
            (this.field_840[this.pos - 3] << 16) +
            (this.field_840[this.pos - 2] << 8) +
            this.field_840[this.pos - 1]
        );
    }

    // 855 obf: bootstrap.bxr._jeo
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_840[this.pos - 4] * field_4726 +
            (this.field_840[this.pos - 3] << 16) +
            (this.field_840[this.pos - 2] << 8) +
            this.field_840[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jep
    method_649(): number {
        this.pos += 5;
        return (
            this.field_840[this.pos - 5] * field_4727 +
            this.field_840[this.pos - 4] * field_4726 +
            (this.field_840[this.pos - 3] << 16) +
            (this.field_840[this.pos - 2] << 8) +
            this.field_840[this.pos - 1]
        );
    }

    // 855 obf: bootstrap.bxr._jeq
    method_650(): number {
        this.pos += 6;
        return (
            this.field_840[this.pos - 6] * field_4728 +
            this.field_840[this.pos - 5] * field_4727 +
            this.field_840[this.pos - 4] * field_4726 +
            (this.field_840[this.pos - 3] << 16) +
            (this.field_840[this.pos - 2] << 8) +
            this.field_840[this.pos - 1]
        );
    }

    // 855 obf: bootstrap.bxr._jer
    method_651(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 855 obf: bootstrap.bxr._jes
    method_652(): number {
        const var1 = this.field_840[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_142() - 32768;
        }
    }

    // 855 obf: bootstrap.bxr._jeu
    method_653(): boolean {
        const var1 = this.field_840[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.bxr._jev
    method_654(): number {
        const var1 = this.field_840[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_142() - 49152;
        }
    }

    // 855 obf: bootstrap.bxr._jew
    method_655(): number {
        const var1 = this.field_840[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_142() - 32769;
        }
    }

    // 855 obf: bootstrap.bxr._jey
    method_656(): number {
        const var1 = (this.field_840[this.pos++] - this.field_841!.method_722()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_840[this.pos++] - this.field_841!.method_722()) & 255);
    }

    // 855 obf: bootstrap.bxr._jfa
    method_657(): boolean {
        const var1 = (this.field_840[this.pos] - this.field_841!.method_723()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.bxr._jfc
    method_658(): number {
        if (this.field_840[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.method_142();
        }
    }

    // 855 obf: bootstrap.bxr._jfd
    gSmart2or4null(): number {
        if (this.field_840[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        }
        const var1 = this.method_142();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jfe
    method_659(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('1104 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_840[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 855 obf: bootstrap.bxr._jfg
    method_144(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 855 obf: bootstrap.bxr._jfi
    method_660(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 855 obf: bootstrap.bxr._jfk
    method_661(arg0?: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4724) {
                throw new Error('1105 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_625(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 855 obf: bootstrap.bxr._jfl
    method_662(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4724) {
                throw new Error('1106 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_142() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_623(this.method_142()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 855 obf: bootstrap.bxr._jfm
    method_663(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_841!.method_722()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_623(var3));
        }
        return var1;
    }

    // 855 obf: bootstrap.bxr._jfo
    method_664(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 855 obf: bootstrap.bxr._jfp
    method_665(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_841!.method_722()) & 255;
        }
    }

    // 855 obf: bootstrap.bxr._jfq
    method_666(): number {
        return this.g1();
    }

    // 855 obf: bootstrap.bxr._jfr
    method_667(): number {
        return this.method_142();
    }

    // 855 obf: bootstrap.bxr._jft
    method_668(): void {
        this.field_842 = this.pos * 8;
    }

    // 855 obf: bootstrap.bxr._jfx
    method_669(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('1107 ');
        }
        let var1 = this.field_842 >> 3;
        let var2 = 8 - (this.field_842 & 7);
        let var3 = 0;
        this.field_842 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_840[var1++] & field_4725[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_840[var1] & field_4725[var2];
        } else {
            var3 += (this.field_840[var1] >> (var2 - arg0)) & field_4725[arg0];
        }
        return var3;
    }

    // 855 obf: bootstrap.bxr._jfz
    method_670(arg0: number): number {
        return arg0 * 8 - this.field_842;
    }

    // 855 obf: bootstrap.bxr._jgb
    method_671(): void {
        this.pos = Math.floor((this.field_842 + 7) / 8);
    }

    // 855 obf: bootstrap.bxr._jgc
    rsaEncrypt(arg0: number[], arg1: unknown): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_840[var2] >> 4) & 15).toString(16);
            var1 += (this.field_840[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = (
            BigInt.method_628 as ((arg0: typeof var3, arg1_2: number[], arg2: typeof arg1) => number[]) & typeof BigInt.method_628
        )(var3, arg0, arg1);
        let var5 = BigInt.method_629(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_178(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_179((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 855 obf: bootstrap.bxr._jgd
    method_672(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_188(var4);
            this.method_188(var5);
        }
        this.pos = var1;
    }

    // 855 obf: bootstrap.bxr._jgf
    method_673(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_188(var4);
            this.method_188(var5);
        }
        this.pos = var1;
    }

    // 855 obf: bootstrap.bxr.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_840[var1]);
        }
    }

    // 855 obf: bootstrap.bxr._jgg
    method_674(arg0: number): void {
        this.field_840[this.pos++] = (arg0 + 128) & 255;
    }

    // 855 obf: bootstrap.bxr._jgi
    method_675(arg0: number): void {
        this.field_840[this.pos++] = (0 - arg0) & 255;
    }

    // 855 obf: bootstrap.bxr._jgk
    method_676(arg0: number): void {
        this.field_840[this.pos++] = (128 - arg0) & 255;
    }

    // 855 obf: bootstrap.bxr._jgm
    method_677(): number {
        return (this.field_840[this.pos++] - 128) & 255;
    }

    // 855 obf: bootstrap.bxr._jgo
    method_678(): number {
        return (0 - this.field_840[this.pos++]) & 255;
    }

    // 855 obf: bootstrap.bxr._jgq
    method_679(): number {
        return (128 - this.field_840[this.pos++]) & 255;
    }

    // 855 obf: bootstrap.bxr._jgr
    method_680(): number {
        const var1 = (this.field_840[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jgs
    method_681(): number {
        const var1 = (0 - this.field_840[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jgu
    method_682(): number {
        const var1 = (128 - this.field_840[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jgw
    method_683(arg0: number): void {
        this.field_840[this.pos++] = arg0 & 255;
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
    }

    // 855 obf: bootstrap.bxr._jgx
    method_684(arg0: number): void {
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
        this.field_840[this.pos++] = (arg0 + 128) & 255;
    }

    // 855 obf: bootstrap.bxr._jgz
    method_685(arg0: number): void {
        this.field_840[this.pos++] = (arg0 + 128) & 255;
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
    }

    // 855 obf: bootstrap.bxr._jha
    method_686(): number {
        this.pos += 2;
        return (this.field_840[this.pos - 1] << 8) + this.field_840[this.pos - 2];
    }

    // 855 obf: bootstrap.bxr._jhb
    method_687(): number {
        this.pos += 2;
        return (this.field_840[this.pos - 2] << 8) + ((this.field_840[this.pos - 1] - 128) & 255);
    }

    // 855 obf: bootstrap.bxr._jhc
    method_688(): number {
        this.pos += 2;
        return (this.field_840[this.pos - 1] << 8) + ((this.field_840[this.pos - 2] - 128) & 255);
    }

    // 855 obf: bootstrap.bxr._jhd
    method_689(): number {
        this.pos += 2;
        const var1 = (this.field_840[this.pos - 1] << 8) + this.field_840[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jhe
    method_690(): number {
        this.pos += 2;
        const var1 = (this.field_840[this.pos - 2] << 8) + ((this.field_840[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jhf
    method_691(): number {
        this.pos += 2;
        const var1 = (this.field_840[this.pos - 1] << 8) + ((this.field_840[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jhg
    method_692(arg0: number): void {
        this.field_840[this.pos++] = arg0 & 255;
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
        this.field_840[this.pos++] = (arg0 >> 16) & 255;
    }

    // 855 obf: bootstrap.bxr._jhh
    method_693(arg0: number): void {
        this.field_840[this.pos++] = (arg0 >> 16) & 255;
        this.field_840[this.pos++] = arg0 & 255;
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
    }

    // 855 obf: bootstrap.bxr._jhi
    method_694(arg0: number): void {
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
        this.field_840[this.pos++] = (arg0 >> 16) & 255;
        this.field_840[this.pos++] = arg0 & 255;
    }

    // 855 obf: bootstrap.bxr._jhj
    method_695(): number {
        this.pos += 3;
        return (
            ((this.field_840[this.pos - 1] & 255) << 16) +
            ((this.field_840[this.pos - 2] & 255) << 8) +
            (this.field_840[this.pos - 3] & 255)
        );
    }

    // 855 obf: bootstrap.bxr._jhl
    method_696(): number {
        this.pos += 3;
        return (
            ((this.field_840[this.pos - 3] & 255) << 16) +
            ((this.field_840[this.pos - 1] & 255) << 8) +
            (this.field_840[this.pos - 2] & 255)
        );
    }

    // 855 obf: bootstrap.bxr._jhn
    method_697(): number {
        this.pos += 3;
        return (
            ((this.field_840[this.pos - 2] & 255) << 16) +
            ((this.field_840[this.pos - 3] & 255) << 8) +
            (this.field_840[this.pos - 1] & 255)
        );
    }

    // 855 obf: bootstrap.bxr._jhp
    method_698(): number {
        this.pos += 3;
        const var1 =
            ((this.field_840[this.pos - 1] & 255) << 16) +
            ((this.field_840[this.pos - 2] & 255) << 8) +
            (this.field_840[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jhq
    method_699(): number {
        this.pos += 3;
        const var1 =
            ((this.field_840[this.pos - 3] & 255) << 16) +
            ((this.field_840[this.pos - 1] & 255) << 8) +
            (this.field_840[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jhr
    method_700(): number {
        this.pos += 3;
        const var1 =
            ((this.field_840[this.pos - 2] & 255) << 16) +
            ((this.field_840[this.pos - 3] & 255) << 8) +
            (this.field_840[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jht
    method_701(arg0: number): void {
        this.field_840[this.pos++] = arg0 & 255;
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
        this.field_840[this.pos++] = (arg0 >> 16) & 255;
        this.field_840[this.pos++] = (arg0 >> 24) & 255;
    }

    // 855 obf: bootstrap.bxr._jhv
    method_702(arg0: number): void {
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
        this.field_840[this.pos++] = arg0 & 255;
        this.field_840[this.pos++] = (arg0 >> 24) & 255;
        this.field_840[this.pos++] = (arg0 >> 16) & 255;
    }

    // 855 obf: bootstrap.bxr._jhx
    method_703(arg0: number): void {
        this.field_840[this.pos++] = (arg0 >> 16) & 255;
        this.field_840[this.pos++] = (arg0 >> 24) & 255;
        this.field_840[this.pos++] = arg0 & 255;
        this.field_840[this.pos++] = (arg0 >> 8) & 255;
    }

    // 855 obf: bootstrap.bxr._jhz
    method_704(): number {
        this.pos += 4;
        return (
            ((this.field_840[this.pos - 1] & 255) << 24) +
            ((this.field_840[this.pos - 2] & 255) << 16) +
            ((this.field_840[this.pos - 3] & 255) << 8) +
            (this.field_840[this.pos - 4] & 255)
        );
    }

    // 855 obf: bootstrap.bxr._jia
    method_705(): number {
        this.pos += 4;
        return (
            ((this.field_840[this.pos - 2] & 255) << 24) +
            ((this.field_840[this.pos - 1] & 255) << 16) +
            ((this.field_840[this.pos - 4] & 255) << 8) +
            (this.field_840[this.pos - 3] & 255)
        );
    }

    // 855 obf: bootstrap.bxr._jic
    method_706(): number {
        this.pos += 4;
        return (
            ((this.field_840[this.pos - 3] & 255) << 24) +
            ((this.field_840[this.pos - 4] & 255) << 16) +
            ((this.field_840[this.pos - 1] & 255) << 8) +
            (this.field_840[this.pos - 2] & 255)
        );
    }

    // 855 obf: bootstrap.bxr._jie
    method_707(): number {
        this.pos += 4;
        const var1 =
            ((this.field_840[this.pos - 1] & 255) << 24) +
            ((this.field_840[this.pos - 2] & 255) << 16) +
            ((this.field_840[this.pos - 3] & 255) << 8) +
            (this.field_840[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jig
    method_708(): number {
        this.pos += 4;
        const var1 =
            ((this.field_840[this.pos - 2] & 255) << 24) +
            ((this.field_840[this.pos - 1] & 255) << 16) +
            ((this.field_840[this.pos - 4] & 255) << 8) +
            (this.field_840[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jih
    method_709(): number {
        this.pos += 4;
        const var1 =
            ((this.field_840[this.pos - 3] & 255) << 24) +
            ((this.field_840[this.pos - 4] & 255) << 16) +
            ((this.field_840[this.pos - 1] & 255) << 8) +
            (this.field_840[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.bxr._jii
    method_710(arg0: Int64Parts): void {
        this.method_701(arg0.high);
        this.method_701(arg0.low);
    }

    // 855 obf: bootstrap.bxr._jik
    method_711(arg0: Int64Parts): void {
        this.method_702(arg0.high);
        this.method_702(arg0.low);
    }

    // 855 obf: bootstrap.bxr._jim
    method_712(arg0: Int64Parts): void {
        this.method_703(arg0.high);
        this.method_703(arg0.low);
    }

    // 855 obf: bootstrap.bxr._jio
    method_713(): Int64Parts {
        return {
            high: this.method_704(),
            low: this.method_704()
        };
    }

    // 855 obf: bootstrap.bxr._jiq
    method_714(): Int64Parts {
        return {
            high: this.method_705(),
            low: this.method_705()
        };
    }

    // 855 obf: bootstrap.bxr._jir
    method_715(): Int64Parts {
        return {
            high: this.method_706(),
            low: this.method_706()
        };
    }

    // 855 obf: bootstrap.bxr._jit
    method_716(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_840[this.pos++] = var1[var2];
        }
    }

    // 855 obf: bootstrap.bxr._jiv
    method_717(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_840[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 855 obf: bootstrap.bxr._jiw
    method_718(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_840[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 855 obf: bootstrap.bxr._jiy
    method_719(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_840[this.pos++];
        }
    }

    // 855 obf: bootstrap.bxr._jiz
    method_720(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_840[this.pos++] - 128) & 255;
        }
    }

    // 855 obf: bootstrap.bxr._jjb
    method_721(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_840[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bxr.g
const field_4726 = Math.pow(2, 24);
// 855 obf: bootstrap.bxr.a
const field_4727 = Math.pow(2, 32);
// 855 obf: bootstrap.bxr.c
const field_4728 = Math.pow(2, 40);

// 855 obf: bootstrap.bxr.d
// 855 obf: bootstrap.bxr
export const Packet = function method_4347(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
    return new PacketImpl(arg0, arg1, arg2);
} as ((arg0?: number, arg1?: ArrayBuffer, arg2?: unknown) => Packet) & {
    // 855 obf: bootstrap.bxr._jjc
    method_630: (
        arg0: {
            // 855 obf: bootstrap.length
            length: number;
        },
        arg1: unknown
    ) => number;

    // 855 obf: bootstrap.bxr._jjd
    method_631: (arg0: {
        // 855 obf: bootstrap.length
        length: number;
    }) => number;
};

// 855 obf: bootstrap.bxr._jjc
Packet.method_630 = (arg0, arg1: unknown): number => arg0.length + (arg1 ? 1 : 0) + 1;

// 855 obf: bootstrap.bxr._jjd
Packet.method_631 = (arg0): number => {
    return arg0.length * 2 + 2;
};
