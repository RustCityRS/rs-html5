// 858 f.dig, g.emz, h.hdo, bootstrap.bcv (module 124)
import { CP1252 } from '../core/stringtools/CP1252';
import { BigInt } from '../math/BigInt';

/** 858 represents a long as two words so that no bits are lost to rounding. */
export interface PacketLong {
    high: number;
    low: number;
}

export interface PacketCipher {
    next(): number;
    peek(): number;
}

function signedByte(value: number): number {
    return value > 0x7f ? value - 0x100 : value;
}

function signedShort(value: number): number {
    return value > 0x7fff ? value - 0x10000 : value;
}

/** Big-endian packet buffer shared by the client, archive readers and workers. */
export class Packet {
    readonly data: ArrayBuffer;
    readonly arr: Uint8Array;

    pos = 0;
    bitpos = 0;
    cipher: PacketCipher | undefined;

    constructor(size?: number, data?: ArrayBuffer, cipher?: PacketCipher) {
        if (size !== undefined) {
            this.data = new ArrayBuffer(size);
        } else if (data !== undefined) {
            this.data = data;
        } else {
            throw new Error('1172 ');
        }
        this.arr = new Uint8Array(this.data);
        this.cipher = cipher;
    }

    static sizejstr(value: string, prefixed = false): number {
        return value.length + (prefixed ? 2 : 1);
    }

    static sizeWideString(value: string): number {
        return value.length * 2 + 2;
    }

    getSize(): number {
        return this.data.byteLength;
    }

    getRemaining(): number {
        return this.data.byteLength - this.pos;
    }

    setPos(pos: number): void {
        this.pos = pos;
    }

    getPos(): number {
        return this.pos;
    }

    getData(): ArrayBuffer {
        return this.data;
    }

    getArray(): Uint8Array {
        return this.arr;
    }

    setCipher(cipher: PacketCipher | undefined): void {
        this.cipher = cipher;
    }

    discardPrefix(length: number): void {
        this.arr.copyWithin(0, length, this.pos);
        this.pos -= length;
    }

    p1(value: number): void {
        this.arr[this.pos++] = value;
    }

    p1enc(value: number): void {
        this.arr[this.pos++] = value + this.cipher!.next();
    }

    p2(value: number): void {
        this.arr[this.pos++] = value >> 8;
        this.arr[this.pos++] = value;
    }

    p3(value: number): void {
        this.arr[this.pos++] = value >> 16;
        this.arr[this.pos++] = value >> 8;
        this.arr[this.pos++] = value;
    }

    p4(value: number): void {
        this.arr[this.pos++] = value >> 24;
        this.arr[this.pos++] = value >> 16;
        this.arr[this.pos++] = value >> 8;
        this.arr[this.pos++] = value;
    }

    p8(value: PacketLong): void {
        this.p4(value.high);
        this.p4(value.low);
    }

    pSmart1or2(value: number): void {
        if (value >= 0 && value < 128) {
            this.p1(value);
        } else if (value >= 0 && value < 32768) {
            this.p2(value + 32768);
        } else {
            throw new Error('1173 ' + value);
        }
    }

    pSmart1or2s(value: number): void {
        if (value >= -64 && value < 64) {
            this.p1(value + 64);
        } else if (value >= -16384 && value < 16384) {
            this.p2(value + 49152);
        } else {
            throw new Error('1174 ' + value);
        }
    }

    pVarIntBytes(value: number, bytes: number): void {
        if (bytes < 1 || bytes > 4) {
            throw new Error('1175 ' + bytes);
        }
        for (let shift = (bytes - 1) * 8; shift >= 0; shift -= 8) {
            this.arr[this.pos++] = value >> shift;
        }
    }

    pFloat(value: number): void {
        new DataView(this.data).setFloat32(this.pos, value);
        this.pos += 4;
    }

    pFloatArray(values: ArrayLike<number>, offset = 0, length = values.length - offset): void {
        if (offset + length > values.length) {
            throw new Error('1176 ');
        }
        const view = new DataView(this.data);
        for (let i = offset; i < offset + length; i++) {
            view.setFloat32(this.pos, values[i]);
            this.pos += 4;
        }
    }

    pjstr(value: string, prefixed = false): void {
        if (prefixed) {
            this.p1(0);
        }
        // The HTML5 writer takes the low byte of each code unit.
        for (let i = 0; i < value.length; i++) {
            this.arr[this.pos++] = value.charCodeAt(i);
        }
        this.p1(0);
    }

    pWideString(value: string): void {
        for (let i = 0; i < value.length; i++) {
            this.p2(value.charCodeAt(i));
        }
        this.p2(0);
    }

    pArrayBuffer(source: ArrayBufferLike, offset: number, length: number): void {
        this.arr.set(new Uint8Array(source, offset, length), this.pos);
        this.pos += length;
    }

    psize1(size: number): void {
        this.arr[this.pos - size - 1] = size;
    }

    psize2(size: number): void {
        this.arr[this.pos - size - 2] = size >> 8;
        this.arr[this.pos - size - 1] = size;
    }

    g1(): number {
        return this.arr[this.pos++];
    }

    g1s(): number {
        return signedByte(this.g1());
    }

    g2(): number {
        const offset = this.pos;
        this.pos += 2;
        return (this.arr[offset] << 8) + this.arr[offset + 1];
    }

    g2s(): number {
        return signedShort(this.g2());
    }

    g3(): number {
        const offset = this.pos;
        this.pos += 3;
        return (this.arr[offset] << 16) + (this.arr[offset + 1] << 8) + this.arr[offset + 2];
    }

    g3s(): number {
        // The signed 24-bit readers in 858 also return the unsigned value.
        return this.g3();
    }

    g4(): number {
        const offset = this.pos;
        this.pos += 4;
        return this.arr[offset] * 0x1000000 + (this.arr[offset + 1] << 16) + (this.arr[offset + 2] << 8) + this.arr[offset + 3];
    }

    g4s(): number {
        const value = this.g4();
        return value > 0x7fffffff ? value - 0x100000000 : value;
    }

    g5(): number {
        return this.g1() * 0x100000000 + this.g4();
    }

    g6(): number {
        return this.g2() * 0x100000000 + this.g4();
    }

    g8(): PacketLong {
        return { high: this.g4(), low: this.g4() };
    }

    gSmart1or2(): number {
        return this.arr[this.pos] < 128 ? this.g1() : this.g2() - 32768;
    }

    checkSmart1or2(): boolean {
        return this.arr[this.pos] >= 128;
    }

    gSmart1or2s(): number {
        return this.arr[this.pos] < 128 ? this.g1() - 64 : this.g2() - 49152;
    }

    gSmart1or2null(): number {
        return this.checkSmart1or2() ? this.g2() - 32769 : this.g1() - 1;
    }

    gSmart1or2enc(): number {
        const first = (this.g1() - this.cipher!.next()) & 0xff;
        if (first < 128) {
            return first;
        }
        return ((first - 128) << 8) + ((this.g1() - this.cipher!.next()) & 0xff);
    }

    checkSmart1or2enc(): boolean {
        return ((this.arr[this.pos] - this.cipher!.peek()) & 0xff) >= 128;
    }

    gSmart2or4(): number {
        return this.checkSmart1or2() ? this.g4() & 0x7fffffff : this.g2();
    }

    gSmart2or4null(): number {
        if (this.checkSmart1or2()) {
            return this.g4() & 0x7fffffff;
        }
        const value = this.g2();
        return value === 32767 ? -1 : value;
    }

    gVarIntBytes(bytes: number): number {
        if (bytes < 1 || bytes > 4) {
            throw new Error('1177 ' + bytes);
        }
        let value = 0;
        for (let shift = (bytes - 1) * 8; shift >= 0; shift -= 8) {
            value += (this.arr[this.pos++] & 0xff) << shift;
        }
        return value;
    }

    gFloat(): number {
        const value = new DataView(this.data).getFloat32(this.pos);
        this.pos += 4;
        return value;
    }

    gFloatArray(values: Float32Array | number[], offset = 0, length = values.length - offset): void {
        const view = new DataView(this.data);
        for (let i = offset; i < offset + length; i++) {
            values[i] = view.getFloat32(this.pos);
            this.pos += 4;
        }
    }

    gjstr(prefixed = false): string {
        if (prefixed) {
            const prefix = this.g1();
            if (prefix !== 0) {
                throw new Error('1178 ' + prefix);
            }
        }
        const start = this.pos;
        const end = this.arr.indexOf(0, start);
        if (end < 0) {
            throw new RangeError('Unterminated packet string');
        }
        this.pos = end + 1;
        return CP1252.decodeString(this.arr.subarray(start, end));
    }

    gWideString(prefixed = false): string {
        if (prefixed) {
            const prefix = this.g1();
            if (prefix !== 0) {
                throw new Error('1179 ' + prefix);
            }
        }
        let value = '';
        while (this.getRemaining() >= 2) {
            const code = this.g2();
            if (code === 0) {
                return value;
            }
            value += String.fromCharCode(CP1252.decodeChar(code));
        }
        throw new RangeError('Unterminated wide packet string');
    }

    gjstrenc(length: number): string {
        let value = '';
        for (let i = 0; i < length; i++) {
            const code = (this.g1() - this.cipher!.next()) & 0xff;
            if (code === 0) {
                break;
            }
            value += String.fromCharCode(CP1252.decodeChar(code));
        }
        return value;
    }

    gArrayBuffer(destination: ArrayBuffer, offset: number, length: number): void {
        const bytes = new Uint8Array(destination, offset, length);
        bytes.set(new Uint8Array(this.data, this.pos, length));
        this.pos += length;
    }

    gdataenc(destination: ArrayBuffer, offset: number, length: number): void {
        const bytes = new Uint8Array(destination, offset, length);
        for (let i = 0; i < length; i++) {
            bytes[i] = this.g1() - this.cipher!.next();
        }
    }

    gsize1(): number {
        return this.g1();
    }

    gsize2(): number {
        return this.g2();
    }

    enterBitMode(): void {
        this.bitpos = this.pos * 8;
    }

    gBit(count: number): number {
        if (count > 31) {
            throw new Error('1180 ');
        }
        let index = this.bitpos >> 3;
        let available = 8 - (this.bitpos & 7);
        this.bitpos += count;
        let value = 0;
        while (count > available) {
            count -= available;
            value += (this.arr[index++] & ((1 << available) - 1)) << count;
            available = 8;
        }
        return value + ((this.arr[index] >> (available - count)) & ((1 << count) - 1));
    }

    getRemainingBits(length: number): number {
        return length * 8 - this.bitpos;
    }

    leaveBitMode(): void {
        this.pos = Math.floor((this.bitpos + 7) / 8);
    }

    rsaEncrypt(exponent: number[], modulus: number[]): void {
        let input = '';
        for (let i = 0; i < this.pos; i++) {
            input += this.arr[i].toString(16).padStart(2, '0');
        }
        const value = BigInt.str2bigInt(input, 16, 0);
        const encrypted = BigInt.powMod(value, exponent, modulus);
        let hex = BigInt.bigInt2str(encrypted, 16);
        // The wire format includes a leading zero for a positive signed integer.
        if (hex.length % 2 !== 0) {
            hex = '0' + hex;
        } else if (hex.length > 0 && parseInt(hex[0], 16) >= 8) {
            hex = '00' + hex;
        }
        this.pos = 0;
        this.p2(hex.length / 2);
        for (let i = 0; i < hex.length; i += 2) {
            this.p1(parseInt(hex.slice(i, i + 2), 16));
        }
    }

    tinyKeyEncrypt(key: ArrayLike<number>, start: number, end: number): void {
        const saved = this.pos;
        this.pos = start;
        while (this.pos + 8 <= end) {
            let left = this.g4s();
            let right = this.g4s();
            let sum = 0;
            for (let i = 0; i < 32; i++) {
                left += (((right << 4) ^ (right >>> 5)) + right) ^ (sum + key[sum & 3]);
                sum += 0x9e3779b9;
                right += (((left << 4) ^ (left >>> 5)) + left) ^ (sum + key[(sum >>> 11) & 3]);
            }
            this.pos -= 8;
            this.p4(left);
            this.p4(right);
        }
        this.pos = saved;
    }

    tinyKeyDecrypt(key: ArrayLike<number>, start: number, end: number): void {
        const saved = this.pos;
        this.pos = start;
        while (this.pos + 8 <= end) {
            let left = this.g4s();
            let right = this.g4s();
            let sum = 0xc6ef3720;
            for (let i = 0; i < 32; i++) {
                right -= (((left << 4) ^ (left >>> 5)) + left) ^ (sum + key[(sum >>> 11) & 3]);
                sum -= 0x9e3779b9;
                left -= (((right << 4) ^ (right >>> 5)) + right) ^ (sum + key[sum & 3]);
            }
            this.pos -= 8;
            this.p4(left);
            this.p4(right);
        }
        this.pos = saved;
    }

    print(): void {
        for (let i = 0; i < this.pos; i++) {
            console.log(i + ': ' + this.arr[i]);
        }
    }

    p1_alt1(value: number): void {
        this.p1(value + 128);
    }

    p1_alt2(value: number): void {
        this.p1(-value);
    }

    p1_alt3(value: number): void {
        this.p1(128 - value);
    }

    g1_alt1(): number {
        return (this.g1() - 128) & 0xff;
    }

    g1_alt2(): number {
        return -this.g1() & 0xff;
    }

    g1_alt3(): number {
        return (128 - this.g1()) & 0xff;
    }

    g1s_alt1(): number {
        return signedByte(this.g1_alt1());
    }

    g1s_alt2(): number {
        return signedByte(this.g1_alt2());
    }

    g1s_alt3(): number {
        return signedByte(this.g1_alt3());
    }

    p2_alt1(value: number): void {
        this.p1(value);
        this.p1(value >> 8);
    }

    p2_alt2(value: number): void {
        this.p1(value >> 8);
        this.p1_alt1(value);
    }

    p2_alt3(value: number): void {
        this.p1_alt1(value);
        this.p1(value >> 8);
    }

    g2_alt1(): number {
        const low = this.g1();
        return (this.g1() << 8) + low;
    }

    g2_alt2(): number {
        return (this.g1() << 8) + this.g1_alt1();
    }

    g2_alt3(): number {
        const low = this.g1_alt1();
        return (this.g1() << 8) + low;
    }

    g2s_alt1(): number {
        return signedShort(this.g2_alt1());
    }

    g2s_alt2(): number {
        return signedShort(this.g2_alt2());
    }

    g2s_alt3(): number {
        return signedShort(this.g2_alt3());
    }

    p3_alt1(value: number): void {
        this.p1(value);
        this.p1(value >> 8);
        this.p1(value >> 16);
    }

    p3_alt2(value: number): void {
        this.p1(value >> 16);
        this.p1(value);
        this.p1(value >> 8);
    }

    p3_alt3(value: number): void {
        this.p1(value >> 8);
        this.p1(value >> 16);
        this.p1(value);
    }

    g3_alt1(): number {
        const offset = this.pos;
        this.pos += 3;
        return (this.arr[offset + 2] << 16) | (this.arr[offset + 1] << 8) | this.arr[offset];
    }

    g3_alt2(): number {
        const offset = this.pos;
        this.pos += 3;
        return (this.arr[offset] << 16) | (this.arr[offset + 2] << 8) | this.arr[offset + 1];
    }

    g3_alt3(): number {
        const offset = this.pos;
        this.pos += 3;
        return (this.arr[offset + 1] << 16) | (this.arr[offset] << 8) | this.arr[offset + 2];
    }

    g3_alt1s(): number {
        return this.g3_alt1();
    }

    g3_alt2s(): number {
        return this.g3_alt2();
    }

    g3_alt3s(): number {
        return this.g3_alt3();
    }

    p4_alt1(value: number): void {
        this.p2_alt1(value);
        this.p2_alt1(value >> 16);
    }

    p4_alt2(value: number): void {
        this.p2(value);
        this.p2(value >> 16);
    }

    p4_alt3(value: number): void {
        this.p2_alt1(value >> 16);
        this.p2_alt1(value);
    }

    g4_alt1(): number {
        const low = this.g2_alt1();
        return (this.g2_alt1() << 16) | low;
    }

    g4_alt2(): number {
        const low = this.g2();
        return (this.g2() << 16) | low;
    }

    g4_alt3(): number {
        return (this.g2_alt1() << 16) | this.g2_alt1();
    }

    // The alternate word orders in 858 use a signed 32-bit high shift in both forms.
    g4s_alt1(): number {
        return this.g4_alt1();
    }

    g4s_alt2(): number {
        return this.g4_alt2();
    }

    g4s_alt3(): number {
        return this.g4_alt3();
    }

    p8_alt1(value: PacketLong): void {
        this.p4_alt1(value.high);
        this.p4_alt1(value.low);
    }

    p8_alt2(value: PacketLong): void {
        this.p4_alt2(value.high);
        this.p4_alt2(value.low);
    }

    p8_alt3(value: PacketLong): void {
        this.p4_alt3(value.high);
        this.p4_alt3(value.low);
    }

    g8_alt1(): PacketLong {
        return { high: this.g4_alt1(), low: this.g4_alt1() };
    }

    g8_alt2(): PacketLong {
        return { high: this.g4_alt2(), low: this.g4_alt2() };
    }

    g8_alt3(): PacketLong {
        return { high: this.g4_alt3(), low: this.g4_alt3() };
    }

    pdata_alt1(source: ArrayBuffer, offset: number, length: number): void {
        const bytes = new Uint8Array(source);
        for (let i = offset + length - 1; i >= offset; i--) {
            this.p1(bytes[i]);
        }
    }

    pdata_alt2(source: ArrayBuffer, offset: number, length: number): void {
        const bytes = new Uint8Array(source);
        for (let i = offset; i < offset + length; i++) {
            this.p1_alt1(bytes[i]);
        }
    }

    pdata_alt3(source: ArrayBuffer, offset: number, length: number): void {
        const bytes = new Uint8Array(source);
        for (let i = offset + length - 1; i >= offset; i--) {
            this.p1_alt1(bytes[i]);
        }
    }

    gdata_alt1(destination: ArrayBuffer, offset: number, length: number): void {
        const bytes = new Uint8Array(destination, offset, length);
        for (let i = length - 1; i >= 0; i--) {
            bytes[i] = this.g1();
        }
    }

    gdata_alt2(destination: ArrayBuffer, offset: number, length: number): void {
        const bytes = new Uint8Array(destination, offset, length);
        for (let i = 0; i < length; i++) {
            bytes[i] = this.g1_alt1();
        }
    }

    gdata_alt3(destination: ArrayBuffer, offset: number, length: number): void {
        const bytes = new Uint8Array(destination, offset, length);
        for (let i = length - 1; i >= 0; i--) {
            bytes[i] = this.g1_alt1();
        }
    }
}
