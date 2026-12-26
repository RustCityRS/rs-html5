import type { Isaac } from '../encryption/Isaac';
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

// 780 mapped synthetic type
export type Int64Parts = {
    // 780 obf: bootstrap._hlo
    high: number;
    // 780 obf: bootstrap._hlp
    low: number;
};

// 780 obf: bootstrap.bwl

// Candidate method: _gcf = p2
// Candidate method: _isq = p3
// Candidate method: _isr = p4
// Candidate method: _isz = pFloat
// Candidate method: _itc = pjstr
// Candidate method: _itf = pArrayBuffer
// Candidate method: _itj = psize2
// Candidate method: _ito = g2
// Candidate method: _itq = g2s
// Candidate method: _its = g3s
// Candidate method: _itw = g5
// Candidate method: _ity = gSmart1or2
// Candidate method: _iuc = gSmart1or2s
// Candidate method: _iud = gSmart1or2null
// Candidate method: _iuf = gSmart1or2enc
// Candidate method: _iug = checkSmart1or2enc
// Candidate method: _iup = gFloatArray
// Candidate method: _iuu = gArrayBuffer
// Candidate method: _ivi = tinyKeyEncrypt
// Candidate method: _ivy = p2_alt1
// Candidate method: _ivz = p2_alt2
// Candidate method: _iwb = p2_alt3
// Candidate method: _iwd = g2_alt1
// Candidate method: _iwf = g2_alt2
// Candidate method: _iwg = g2_alt3
// Candidate method: _iwi = g2s_alt1
// Candidate method: _iwj = g2s_alt2
// Candidate method: _iwl = g2s_alt3
// Candidate method: _iwn = p3_alt1
// Candidate method: _iwo = p3_alt2
// Candidate method: _iwp = p3_alt3
// Candidate method: _iwr = g3_alt1
// Candidate method: _iws = g3_alt2
// Candidate method: _iwu = g3_alt3
// Candidate method: _iwv = g3_alt1s
// Candidate method: _iww = g3_alt2s
// Candidate method: _iwy = g3_alt3s
// Candidate method: _iwz = p4_alt1
// Candidate method: _ixb = p4_alt2
// Candidate method: _ixc = p4_alt3
// Candidate method: _ixe = g4_alt1
// Candidate method: _ixg = g4_alt2
// Candidate method: _ixi = g4_alt3
// Candidate method: _ixj = g4s_alt1
// Candidate method: _ixl = g4s_alt2
// Candidate method: _ixn = g4s_alt3
// Candidate method: _ixy = pdata_alt1
// Candidate method: _iya = pdata_alt2
// Candidate method: _iyb = pdata_alt3
// Candidate method: _iyd = gdata_alt1
// Candidate method: _iye = gdata_alt2
// Candidate method: _iyg = gdata_alt3

// 780 obf: bootstrap.bwl.b
const field_4308 = 0;
// 780 obf: bootstrap.bwl.f
const field_4309 = [
    0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535, 131071, 262143, 524287, 0xfffff, 2097151, 4194303,
    8388607, 0xffffff, 33554431, 67108863, 0x7ffffff, 0xfffffff, 536870911, 0x3fffffff, 0x7fffffff, -1
];
// 780 obf: bootstrap.bwl
export class Packet {
    // 780 obf: bootstrap.bwl._isc
    pos: number;
    // 780 obf: bootstrap.bwl._ise
    private field_534: Isaac | undefined;
    // 780 obf: bootstrap.bwl._ivc
    field_535!: number;

    // 780 obf: bootstrap.bwl.data
    data: ArrayBuffer;
    // 780 obf: bootstrap.bwl._isa
    readonly field_533: Uint8Array;

    // 780 obf: bootstrap.bwl.<init>
    constructor(arg0?: number, arg1?: ArrayBuffer, arg2?: Isaac) {
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('922 ');
            } else {
                this.data = arg1;
                this.field_533 = new Uint8Array(this.data);
            }
        } else {
            this.data = new ArrayBuffer(arg0);
            this.field_533 = new Uint8Array(this.data);
        }
        this.pos = 0;
        this.field_534 = arg2;
    }

    // 780 obf: bootstrap.bwl.getSize
    getSize(): number {
        return this.data.byteLength;
    }

    // 780 obf: bootstrap.bwl._isg
    method_282(): number {
        return this.data.byteLength - this.pos;
    }

    // 780 obf: bootstrap.bwl._isi
    setPos(arg0: number): void {
        this.pos = arg0;
    }

    // 780 obf: bootstrap.bwl._isj
    getPos(): number {
        return this.pos;
    }

    // 780 obf: bootstrap.bwl.getData
    getData(): ArrayBuffer {
        return this.data;
    }

    // 780 obf: bootstrap.bwl._isl
    method_283(): Uint8Array {
        return this.field_533;
    }

    // 780 obf: bootstrap.bwl._ism
    method_284(arg0: Isaac | undefined): void {
        this.field_534 = arg0;
    }

    // 780 obf: bootstrap.bwl._isn
    method_285(arg0: number): void {
        for (let var1 = arg0; var1 < this.pos; var1++) {
            if (var1 >= this.data.byteLength) {
                break;
            }
            this.field_533[var1 - arg0] = this.field_533[var1];
        }
        this.pos -= arg0;
    }

    // 780 obf: bootstrap.bwl._gcd
    method_286(arg0: number): void {
        this.field_533[this.pos++] = arg0 & 255;
    }

    // 780 obf: bootstrap.bwl._isp
    method_287(arg0: number): void {
        this.field_533[this.pos++] = (arg0 + this.field_534!.method_376()) & 255;
    }

    // 780 obf: bootstrap.bwl._gcf
    method_288(arg0: number): void {
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
        this.field_533[this.pos++] = arg0 & 255;
    }

    // 780 obf: bootstrap.bwl._isq
    method_289(arg0: number): void {
        this.field_533[this.pos++] = (arg0 >> 16) & 255;
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
        this.field_533[this.pos++] = arg0 & 255;
    }

    // 780 obf: bootstrap.bwl._isr
    method_290(arg0: number): void {
        this.field_533[this.pos++] = (arg0 >> 24) & 255;
        this.field_533[this.pos++] = (arg0 >> 16) & 255;
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
        this.field_533[this.pos++] = arg0 & 255;
    }

    // 780 obf: bootstrap.bwl._ist
    method_291(arg0: Int64Parts): void {
        this.method_290(arg0.high);
        this.method_290(arg0.low);
    }

    // 780 obf: bootstrap.bwl._isv
    method_292(arg0: number): undefined {
        if (arg0 >= 0 && arg0 < 128) {
            this.method_286(arg0);
            return;
        }
        if (arg0 >= 0 && arg0 < 32768) {
            this.method_288(arg0 + 32768);
            return;
        }
        throw new Error('923 ' + arg0);
    }

    // 780 obf: bootstrap.bwl._isw
    method_293(arg0: number): undefined {
        if (arg0 < 64 && arg0 >= -64) {
            this.method_286(arg0 + 64);
            return;
        }
        if (arg0 < 16384 && arg0 >= 16384) {
            this.method_288(arg0 + 49152);
            return;
        }
        throw new Error('924 ' + arg0);
    }

    // 780 obf: bootstrap.bwl._isx
    method_294(arg0: number, arg1: number): void {
        if (arg1 < 1 || arg1 > 4) {
            throw new Error('925 ' + arg1);
        }
        arg1--;
        let var1 = arg1 * 8;
        while (var1 >= 0) {
            this.field_533[this.pos++] = arg0 >> var1;
            var1 -= 8;
        }
    }

    // 780 obf: bootstrap.bwl._isz
    method_295(arg0: number): void {
        const var1 = new DataView(this.data);
        var1.setFloat32(this.pos, arg0);
        this.pos += 4;
    }

    // 780 obf: bootstrap.bwl._itb
    method_296(arg0: number[], arg1?: number, arg2?: number): void {
        if (arg1 === undefined) {
            arg1 = 0;
        }
        if (arg2 === undefined) {
            arg2 = arg0.length - arg1;
        }
        if (arg1 + arg2 > arg0.length) {
            throw new Error('926 ');
        }
        const var1 = new DataView(this.data);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            var1.setFloat32(this.pos, arg0[var2]);
            this.pos += 4;
        }
    }

    // 780 obf: bootstrap.bwl._itc
    method_297(arg0: string, arg1?: boolean): void {
        if (arg1) {
            this.field_533[this.pos++] = field_4308;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_533[this.pos++] = arg0.charCodeAt(var1) & 255;
        }
        this.field_533[this.pos++] = 0;
    }

    // 780 obf: bootstrap.bwl._itd
    method_298(arg0: string): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charCodeAt(var1);
            this.field_533[this.pos++] = (var2 >> 8) & 255;
            this.field_533[this.pos++] = var2 & 255;
        }
        this.field_533[this.pos++] = 0;
        this.field_533[this.pos++] = 0;
    }

    // 780 obf: bootstrap.bwl._itf
    method_299(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        this.field_533.set(var1, this.pos);
        this.pos += arg2;
    }

    // 780 obf: bootstrap.bwl._ith
    method_300(arg0: number): void {
        this.field_533[this.pos - arg0 - 1] = arg0;
    }

    // 780 obf: bootstrap.bwl._itj
    method_301(arg0: number): void {
        this.field_533[this.pos - arg0 - 2] = (arg0 >> 8) & 255;
        this.field_533[this.pos - arg0 - 1] = arg0 & 255;
    }

    // 780 obf: bootstrap.bwl._itl
    g1(): number {
        return this.field_533[this.pos++];
    }

    // 780 obf: bootstrap.bwl._itm
    method_70(): number {
        const var1 = this.field_533[this.pos++];
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._ito
    method_69(): number {
        this.pos += 2;
        return (this.field_533[this.pos - 2] << 8) + this.field_533[this.pos - 1];
    }

    // 780 obf: bootstrap.bwl._itq
    method_302(): number {
        this.pos += 2;
        const var1 = (this.field_533[this.pos - 2] << 8) + this.field_533[this.pos - 1];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl.g3
    g3(): number {
        this.pos += 3;
        return (this.field_533[this.pos - 3] << 16) + (this.field_533[this.pos - 2] << 8) + this.field_533[this.pos - 1];
    }

    // 780 obf: bootstrap.bwl._its
    method_303(): number {
        this.pos += 3;
        const var1 = (this.field_533[this.pos - 3] << 16) + (this.field_533[this.pos - 2] << 8) + this.field_533[this.pos - 1];
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._itu
    g4(): number {
        this.pos += 4;
        return (
            this.field_533[this.pos - 4] * field_4310 +
            (this.field_533[this.pos - 3] << 16) +
            (this.field_533[this.pos - 2] << 8) +
            this.field_533[this.pos - 1]
        );
    }

    // 780 obf: bootstrap.bwl._itv
    g4s(): number {
        this.pos += 4;
        const var1 =
            this.field_533[this.pos - 4] * field_4310 +
            (this.field_533[this.pos - 3] << 16) +
            (this.field_533[this.pos - 2] << 8) +
            this.field_533[this.pos - 1];
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._itw
    method_304(): number {
        this.pos += 5;
        return (
            this.field_533[this.pos - 5] * field_4311 +
            this.field_533[this.pos - 4] * field_4310 +
            (this.field_533[this.pos - 3] << 16) +
            (this.field_533[this.pos - 2] << 8) +
            this.field_533[this.pos - 1]
        );
    }

    // 780 obf: bootstrap.bwl._itx
    method_305(): Int64Parts {
        return {
            high: this.g4(),
            low: this.g4()
        };
    }

    // 780 obf: bootstrap.bwl._ity
    method_306(): number {
        const var1 = this.field_533[this.pos];
        if (var1 < 128) {
            return this.g1();
        } else {
            return this.method_69() - 32768;
        }
    }

    // 780 obf: bootstrap.bwl._iua
    method_307(): boolean {
        const var1 = this.field_533[this.pos] & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.bwl._iuc
    method_308(): number {
        const var1 = this.field_533[this.pos];
        if (var1 < 128) {
            return this.g1() - 64;
        } else {
            return this.method_69() - 49152;
        }
    }

    // 780 obf: bootstrap.bwl._iud
    method_309(): number {
        const var1 = this.field_533[this.pos] & 255;
        if (var1 < 128) {
            return this.g1() - 1;
        } else {
            return this.method_69() - 32769;
        }
    }

    // 780 obf: bootstrap.bwl._iuf
    method_310(): number {
        const var1 = (this.field_533[this.pos++] - this.field_534!.method_376()) & 255;
        if (var1 < 128) {
            return var1;
        }
        return ((var1 - 128) << 8) + ((this.field_533[this.pos++] - this.field_534!.method_376()) & 255);
    }

    // 780 obf: bootstrap.bwl._iug
    method_311(): boolean {
        const var1 = (this.field_533[this.pos] - this.field_534!.method_377()) & 255;
        if (var1 < 128) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.bwl._iui
    method_312(): number {
        if (this.field_533[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        } else {
            return this.method_69();
        }
    }

    // 780 obf: bootstrap.bwl._iuk
    gSmart2or4null(): number {
        if (this.field_533[this.pos] > 127) {
            return this.g4() & 0x7fffffff;
        }
        const var1 = this.method_69();
        if (var1 === 32767) {
            return -1;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._iul
    method_313(arg0: number): number {
        if (arg0 < 1 || arg0 > 4) {
            throw new Error('927 ' + arg0);
        }
        arg0--;
        let var1 = arg0 * 8;
        let var2 = 0;
        while (var1 >= 0) {
            var2 += (this.field_533[this.pos++] & 255) << var1;
            var1 -= 8;
        }
        return var2;
    }

    // 780 obf: bootstrap.bwl._iun
    method_20(): number {
        const var1 = new DataView(this.data);
        const var2 = var1.getFloat32(this.pos);
        this.pos += 4;
        return var2;
    }

    // 780 obf: bootstrap.bwl._iup
    method_314(arg0: number[] | Float32Array, arg1?: number, arg2?: number): void {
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

    // 780 obf: bootstrap.bwl._iur
    method_315(arg0?: boolean): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4308) {
                throw new Error('928 ' + var1);
            }
        }
        const var2 = this.pos;
        while (true) {
            if (this.g1() === 0) {
                break;
            }
        }
        return CP1252.method_223(new Uint8Array(this.data, var2, this.pos - var2 - 1));
    }

    // 780 obf: bootstrap.bwl._ius
    method_316(arg0: unknown): string {
        if (arg0) {
            const var1 = this.g1();
            if (var1 !== field_4308) {
                throw new Error('929 ' + var1);
            }
        }
        const var2 = this.pos;
        let var3 = 0;
        while (true) {
            if (this.method_69() === 0) {
                break;
            } else {
                var3++;
            }
        }
        this.pos = var2;
        const var4 = new Array<string>(var3);
        for (let var5 = 0; var5 < var3; var5++) {
            var4[var5] = String.fromCharCode(CP1252.method_221(this.method_69()));
        }
        this.pos += 2;
        return var4.join('');
    }

    // 780 obf: bootstrap.bwl._iut
    method_317(arg0: number): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0; var2++) {
            const var3 = (this.g1() - this.field_534!.method_376()) & 255;
            if (var3 === 0) {
                return var1;
            }
            var1 = var1 + String.fromCharCode(CP1252.method_221(var3));
        }
        return var1;
    }

    // 780 obf: bootstrap.bwl._iuu
    method_318(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        var1.set(new Uint8Array(this.data, this.pos, arg2));
        this.pos += arg2;
    }

    // 780 obf: bootstrap.bwl._iuw
    method_319(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[arg1 + var2] = (this.g1() - this.field_534!.method_376()) & 255;
        }
        this.pos += arg2;
    }

    // 780 obf: bootstrap.bwl._iux
    method_320(): number {
        return this.g1();
    }

    // 780 obf: bootstrap.bwl._iuz
    method_321(): number {
        return this.method_69();
    }

    // 780 obf: bootstrap.bwl._ivb
    method_322(): void {
        this.field_535 = this.pos * 8;
    }

    // 780 obf: bootstrap.bwl._ive
    method_323(arg0: number): number {
        if (arg0 > 31) {
            throw new Error('930 ');
        }
        let var1 = this.field_535 >> 3;
        let var2 = 8 - (this.field_535 & 7);
        let var3 = 0;
        this.field_535 += arg0;
        while (arg0 > var2) {
            var3 += (this.field_533[var1++] & field_4309[var2]) << (arg0 - var2);
            arg0 -= var2;
            var2 = 8;
        }
        if (arg0 === var2) {
            var3 += this.field_533[var1] & field_4309[var2];
        } else {
            var3 += (this.field_533[var1] >> (var2 - arg0)) & field_4309[arg0];
        }
        return var3;
    }

    // 780 obf: bootstrap.bwl._ivf
    method_324(arg0: number): number {
        return arg0 * 8 - this.field_535;
    }

    // 780 obf: bootstrap.bwl._ivg
    method_325(): void {
        this.pos = Math.floor((this.field_535 + 7) / 8);
    }

    // 780 obf: bootstrap.bwl._ivh
    rsaEncrypt(arg0: unknown, arg1: unknown): void;
    rsaEncrypt(this: Packet, arg0: number[], arg1: number[]): void {
        let var1 = '';
        for (let var2 = 0; var2 < this.pos; var2++) {
            var1 += ((this.field_533[var2] >> 4) & 15).toString(16);
            var1 += (this.field_533[var2] & 15).toString(16);
        }
        const var3 = BigInt.str2bigInt(var1, 16, 0);
        const var4 = BigInt.method_278(var3, arg0, arg1);
        let var5 = BigInt.method_279(var4, 16);
        this.pos = 0;
        if (var5.length % 2 !== 0) {
            var5 = '0' + var5;
        } else if (var5.length > 0 && parseInt(var5[0], 16) >= 8) {
            var5 = '00' + var5;
        }

        const var6 = var5.length / 2;
        this.method_288(var6);
        for (let var7 = 0; var7 < var6; var7++) {
            const var8 = var5.charAt(var7 * 2);
            const var9 = var5.charAt(var7 * 2 + 1);
            this.method_286((parseInt(var8, 16) << 4) | parseInt(var9, 16));
        }
    }

    // 780 obf: bootstrap.bwl._ivi
    method_326(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_290(var4);
            this.method_290(var5);
        }
        this.pos = var1;
    }

    // 780 obf: bootstrap.bwl._ivj
    method_327(arg0: number[], arg1: number, arg2: number): void {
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
            this.method_290(var4);
            this.method_290(var5);
        }
        this.pos = var1;
    }

    // 780 obf: bootstrap.bwl.print
    print(): void {
        for (let var1 = 0; var1 < this.pos; var1++) {
            console.log(var1 + ': ' + this.field_533[var1]);
        }
    }

    // 780 obf: bootstrap.bwl._ivl
    method_328(arg0: number): void {
        this.field_533[this.pos++] = (arg0 + 128) & 255;
    }

    // 780 obf: bootstrap.bwl._ivm
    method_329(arg0: number): void {
        this.field_533[this.pos++] = (0 - arg0) & 255;
    }

    // 780 obf: bootstrap.bwl._ivo
    method_330(arg0: number): void {
        this.field_533[this.pos++] = (128 - arg0) & 255;
    }

    // 780 obf: bootstrap.bwl._ivp
    method_331(): number {
        return (this.field_533[this.pos++] - 128) & 255;
    }

    // 780 obf: bootstrap.bwl._ivr
    method_332(): number {
        return (0 - this.field_533[this.pos++]) & 255;
    }

    // 780 obf: bootstrap.bwl._ivs
    method_333(): number {
        return (128 - this.field_533[this.pos++]) & 255;
    }

    // 780 obf: bootstrap.bwl._ivt
    method_334(): number {
        const var1 = (this.field_533[this.pos++] - 128) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._ivu
    method_335(): number {
        const var1 = (0 - this.field_533[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._ivw
    method_336(): number {
        const var1 = (128 - this.field_533[this.pos++]) & 255;
        if (var1 > 127) {
            return var1 - 256;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._ivy
    method_337(arg0: number): void {
        this.field_533[this.pos++] = arg0 & 255;
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
    }

    // 780 obf: bootstrap.bwl._ivz
    method_338(arg0: number): void {
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
        this.field_533[this.pos++] = (arg0 + 128) & 255;
    }

    // 780 obf: bootstrap.bwl._iwb
    method_339(arg0: number): void {
        this.field_533[this.pos++] = (arg0 + 128) & 255;
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
    }

    // 780 obf: bootstrap.bwl._iwd
    method_340(): number {
        this.pos += 2;
        return (this.field_533[this.pos - 1] << 8) + this.field_533[this.pos - 2];
    }

    // 780 obf: bootstrap.bwl._iwf
    method_341(): number {
        this.pos += 2;
        return (this.field_533[this.pos - 2] << 8) + ((this.field_533[this.pos - 1] - 128) & 255);
    }

    // 780 obf: bootstrap.bwl._iwg
    method_342(): number {
        this.pos += 2;
        return (this.field_533[this.pos - 1] << 8) + ((this.field_533[this.pos - 2] - 128) & 255);
    }

    // 780 obf: bootstrap.bwl._iwi
    method_343(): number {
        this.pos += 2;
        const var1 = (this.field_533[this.pos - 1] << 8) + this.field_533[this.pos - 2];
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._iwj
    method_344(): number {
        this.pos += 2;
        const var1 = (this.field_533[this.pos - 2] << 8) + ((this.field_533[this.pos - 1] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._iwl
    method_345(): number {
        this.pos += 2;
        const var1 = (this.field_533[this.pos - 1] << 8) + ((this.field_533[this.pos - 2] - 128) & 255);
        if (var1 > 32767) {
            return var1 - 65536;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._iwn
    method_346(arg0: number): void {
        this.field_533[this.pos++] = arg0 & 255;
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
        this.field_533[this.pos++] = (arg0 >> 16) & 255;
    }

    // 780 obf: bootstrap.bwl._iwo
    method_347(arg0: number): void {
        this.field_533[this.pos++] = (arg0 >> 16) & 255;
        this.field_533[this.pos++] = arg0 & 255;
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
    }

    // 780 obf: bootstrap.bwl._iwp
    method_348(arg0: number): void {
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
        this.field_533[this.pos++] = (arg0 >> 16) & 255;
        this.field_533[this.pos++] = arg0 & 255;
    }

    // 780 obf: bootstrap.bwl._iwr
    method_349(): number {
        this.pos += 3;
        return (
            ((this.field_533[this.pos - 1] & 255) << 16) +
            ((this.field_533[this.pos - 2] & 255) << 8) +
            (this.field_533[this.pos - 3] & 255)
        );
    }

    // 780 obf: bootstrap.bwl._iws
    method_350(): number {
        this.pos += 3;
        return (
            ((this.field_533[this.pos - 3] & 255) << 16) +
            ((this.field_533[this.pos - 1] & 255) << 8) +
            (this.field_533[this.pos - 2] & 255)
        );
    }

    // 780 obf: bootstrap.bwl._iwu
    method_351(): number {
        this.pos += 3;
        return (
            ((this.field_533[this.pos - 2] & 255) << 16) +
            ((this.field_533[this.pos - 3] & 255) << 8) +
            (this.field_533[this.pos - 1] & 255)
        );
    }

    // 780 obf: bootstrap.bwl._iwv
    method_352(): number {
        this.pos += 3;
        const var1 =
            ((this.field_533[this.pos - 1] & 255) << 16) +
            ((this.field_533[this.pos - 2] & 255) << 8) +
            (this.field_533[this.pos - 3] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._iww
    method_353(): number {
        this.pos += 3;
        const var1 =
            ((this.field_533[this.pos - 3] & 255) << 16) +
            ((this.field_533[this.pos - 1] & 255) << 8) +
            (this.field_533[this.pos - 2] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._iwy
    method_354(): number {
        this.pos += 3;
        const var1 =
            ((this.field_533[this.pos - 2] & 255) << 16) +
            ((this.field_533[this.pos - 3] & 255) << 8) +
            (this.field_533[this.pos - 1] & 255);
        if (var1 > 0xffffff) {
            return var1 - 16777216;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._iwz
    method_355(arg0: number): void {
        this.field_533[this.pos++] = arg0 & 255;
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
        this.field_533[this.pos++] = (arg0 >> 16) & 255;
        this.field_533[this.pos++] = (arg0 >> 24) & 255;
    }

    // 780 obf: bootstrap.bwl._ixb
    method_356(arg0: number): void {
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
        this.field_533[this.pos++] = arg0 & 255;
        this.field_533[this.pos++] = (arg0 >> 24) & 255;
        this.field_533[this.pos++] = (arg0 >> 16) & 255;
    }

    // 780 obf: bootstrap.bwl._ixc
    method_357(arg0: number): void {
        this.field_533[this.pos++] = (arg0 >> 16) & 255;
        this.field_533[this.pos++] = (arg0 >> 24) & 255;
        this.field_533[this.pos++] = arg0 & 255;
        this.field_533[this.pos++] = (arg0 >> 8) & 255;
    }

    // 780 obf: bootstrap.bwl._ixe
    method_358(): number {
        this.pos += 4;
        return (
            ((this.field_533[this.pos - 1] & 255) << 24) +
            ((this.field_533[this.pos - 2] & 255) << 16) +
            ((this.field_533[this.pos - 3] & 255) << 8) +
            (this.field_533[this.pos - 4] & 255)
        );
    }

    // 780 obf: bootstrap.bwl._ixg
    method_359(): number {
        this.pos += 4;
        return (
            ((this.field_533[this.pos - 2] & 255) << 24) +
            ((this.field_533[this.pos - 1] & 255) << 16) +
            ((this.field_533[this.pos - 4] & 255) << 8) +
            (this.field_533[this.pos - 3] & 255)
        );
    }

    // 780 obf: bootstrap.bwl._ixi
    method_360(): number {
        this.pos += 4;
        return (
            ((this.field_533[this.pos - 3] & 255) << 24) +
            ((this.field_533[this.pos - 4] & 255) << 16) +
            ((this.field_533[this.pos - 1] & 255) << 8) +
            (this.field_533[this.pos - 2] & 255)
        );
    }

    // 780 obf: bootstrap.bwl._ixj
    method_361(): number {
        this.pos += 4;
        const var1 =
            ((this.field_533[this.pos - 1] & 255) << 24) +
            ((this.field_533[this.pos - 2] & 255) << 16) +
            ((this.field_533[this.pos - 3] & 255) << 8) +
            (this.field_533[this.pos - 4] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._ixl
    method_362(): number {
        this.pos += 4;
        const var1 =
            ((this.field_533[this.pos - 2] & 255) << 24) +
            ((this.field_533[this.pos - 1] & 255) << 16) +
            ((this.field_533[this.pos - 4] & 255) << 8) +
            (this.field_533[this.pos - 3] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._ixn
    method_363(): number {
        this.pos += 4;
        const var1 =
            ((this.field_533[this.pos - 3] & 255) << 24) +
            ((this.field_533[this.pos - 4] & 255) << 16) +
            ((this.field_533[this.pos - 1] & 255) << 8) +
            (this.field_533[this.pos - 2] & 255);
        if (var1 > 0x7fffffff) {
            return var1 - 4294967296;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bwl._ixp
    method_364(arg0: Int64Parts): void {
        this.method_355(arg0.high);
        this.method_355(arg0.low);
    }

    // 780 obf: bootstrap.bwl._ixq
    method_365(arg0: Int64Parts): void {
        this.method_356(arg0.high);
        this.method_356(arg0.low);
    }

    // 780 obf: bootstrap.bwl._ixs
    method_366(arg0: Int64Parts): void {
        this.method_357(arg0.high);
        this.method_357(arg0.low);
    }

    // 780 obf: bootstrap.bwl._ixu
    method_367(): Int64Parts {
        return {
            high: this.method_358(),
            low: this.method_358()
        };
    }

    // 780 obf: bootstrap.bwl._ixv
    method_368(): Int64Parts {
        return {
            high: this.method_359(),
            low: this.method_359()
        };
    }

    // 780 obf: bootstrap.bwl._ixw
    method_369(): Int64Parts {
        return {
            high: this.method_360(),
            low: this.method_360()
        };
    }

    // 780 obf: bootstrap.bwl._ixy
    method_370(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_533[this.pos++] = var1[var2];
        }
    }

    // 780 obf: bootstrap.bwl._iya
    method_371(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1; var2 < arg1 + arg2; var2++) {
            this.field_533[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 780 obf: bootstrap.bwl._iyb
    method_372(arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number, arg2: number): void {
        const var1 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
        for (let var2 = arg1 + arg2 - 1; var2 >= arg1; var2--) {
            this.field_533[this.pos++] = (var1[var2] + 128) & 255;
        }
    }

    // 780 obf: bootstrap.bwl._iyd
    method_373(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = this.field_533[this.pos++];
        }
    }

    // 780 obf: bootstrap.bwl._iye
    method_374(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = 0; var2 < arg2; var2++) {
            var1[var2] = (this.field_533[this.pos++] - 128) & 255;
        }
    }

    // 780 obf: bootstrap.bwl._iyg
    method_375(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        const var1 = new Uint8Array(arg0, arg1, arg2);
        for (let var2 = arg2 - 1; var2 >= 0; var2--) {
            var1[var2] = (this.field_533[this.pos++] - 128) & 255;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
    // 780 obf: bootstrap.bwl._iyh
    static readonly method_280: (
        arg0: {
            // 780 obf: bootstrap.length
            length: number;
        },
        arg1?: boolean
    ) => number = (arg0, arg1?: boolean): number => arg0.length + (arg1 ? 1 : 0) + 1;
    // 780 obf: bootstrap.bwl._iyi
    static readonly method_281: (arg0: {
        // 780 obf: bootstrap.length
        length: number;
    }) => number = (arg0): number => {
        return arg0.length * 2 + 2;
    };
}

// 780 obf: bootstrap.bwl.e
const field_4310 = Math.pow(2, 24);
// 780 obf: bootstrap.bwl.a
const field_4311 = Math.pow(2, 32);

// 780 obf: bootstrap.bwl.c
