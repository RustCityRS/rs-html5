import { Packet } from '../../bytepacking/Packet';

// 831 obf: bootstrap.bnw.a
const field_5136 = 1;
// 831 obf: bootstrap.bnw.h
const field_5137 = {
    // 831 obf: bootstrap.bnw.id
    id: undefined as number | undefined,
    // 831 obf: bootstrap.bnw.crc
    crc: undefined as number | undefined,
    // 831 obf: bootstrap.bnw.version
    version: undefined as number | undefined,
    // 831 obf: bootstrap.bnw.bytes
    bytes: undefined as number | undefined
};
// 831 obf: bootstrap.bnw.n
const field_5138 = 1;
// 831 obf: bootstrap.bnw.j
const field_5139 = 0;
// 831 obf: bootstrap.bnw.b
const field_5140 = 0;
// 831 obf: bootstrap.bnw.o
const field_5141 = field_5140 + 4;
// 831 obf: bootstrap.bnw.m
const field_5142 = field_5141 + 4;
// 831 obf: bootstrap.bnw.c
const field_5143 = field_5142 + 4;
// 831 obf: bootstrap.bnw.g
const field_5144 = field_5143 + 4;
// 831 obf: bootstrap.bnw.k
const field_5145 = field_5144 + 4;
// 831 obf: bootstrap.bnw.e
const field_5146 = field_5145;
// 831 obf: bootstrap.bnw.d
const field_5147 = 2;

// 831 obf: bootstrap.bnw.i
// 831 obf: bootstrap.bnw
export class Js5DiskFileFormat {
    #field_1: number | undefined;
    readonly #field_2: Packet;
    #field_3: number;
    #field_4: number | undefined;
    #field_5;

    // 831 obf: bootstrap.bnw.<init>
    constructor(arg0?: ArrayBuffer, arg1?: number) {
        this.#field_5 = field_5146;
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('921 ');
            }
            this.#field_2 = new Packet((arg1 + field_5147) * field_5145);
            this.#field_2.method_210(field_5136);
            this.#field_2.method_214(0);
            this.#method_7625(field_5146, field_5143, field_5146);
            this.#method_7625(field_5146, field_5144, field_5146);
            this.#field_1 = field_5146;
        } else if (arg1 === undefined) {
            this.#field_2 = new Packet(undefined, arg0);
        } else {
            if (arg1 < arg0.byteLength / field_5145 - field_5147) {
                throw new Error('922 ');
            }
            this.#field_2 = new Packet((arg1 + field_5147) * field_5145);
            this.#field_2.pArrayBuffer(arg0, 0, arg0.byteLength);
        }
        this.#field_2.setPos(0);
        const var12 = this.#field_2.g1();
        if (var12 > field_5136) {
            throw new Error('923 ' + var12);
        }
        if (this.#field_2.getSize() % field_5145 !== 0) {
            throw new Error('924 ');
        }
        this.#field_3 = this.#field_2.g4();
        this.#field_1 = this.#method_7627(field_5146, field_5143);
        this.#field_4 = this.#field_2.g4();
    }

    // 831 obf: bootstrap.bnw._xkp
    method_1141(
        arg0: number
    ): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        const var1 = (arg0 + field_5147) * field_5145;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('925 ' + arg0);
        }
        const var2_2 = this.#method_7627(var1, field_5143);
        const var3 = this.#field_2.g4();
        if (var2_2 === field_5139 || var3 === field_5139) {
            return undefined;
        }
        const var4 = this.#method_7632(var1);
        this.#method_7631(var1);
        return var4;
    }

    // 831 obf: bootstrap.bnw._xkq
    method_1142(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = (arg0 + field_5147) * field_5145;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('926 ' + arg0);
        }
        this.#method_7625(var1, field_5140, arg1);
        this.#field_2.method_214(arg2);
        const var2_2 = this.#field_2.g4();
        this.#field_2.setPos(this.#field_2.getPos() - 4);
        this.#field_2.method_214(arg3);
        const var3_2 = this.#field_2.g4();
        const var4 = this.#field_2.g4();
        if (var3_2 !== field_5139 && var4 !== field_5139) {
            this.#method_7630(this.#field_3 + (arg3 - var2_2));
        } else {
            this.#method_7630(this.#field_3 + arg3);
        }
        this.#method_7631(var1);
    }

    // 831 obf: bootstrap.bnw._xkr
    method_1143(arg0: number): undefined {
        const var1 = (arg0 + field_5147) * field_5145;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('927 ' + arg0);
        }
        const var2_2 = this.#method_7627(var1, field_5143);
        const var3_2 = this.#field_2.g4();
        if (var2_2 === field_5139 || var3_2 === field_5139) {
            return;
        }
        const var4 = this.#method_7627(var1, field_5142);
        const var5 = this.#field_3 - var4;
        if (var5 < 0) {
            throw new Error('928 ' + var4 + '928 ' + this.#field_3 + '928 ' + var5 + '928 ' + arg0);
        }
        this.#method_7630(var5);
        this.#method_7628(var1);
    }

    // 831 obf: bootstrap.bnw._bdo
    serialize(): ArrayBuffer | undefined {
        return this.#field_2.getData();
    }

    // 831 obf: bootstrap.bnw._njb
    method_1144(): number {
        return this.#field_2.getSize() / field_5145 - field_5147;
    }

    // 831 obf: bootstrap.bnw.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.bnw._bmn
    getFirst(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#method_7627(field_5146, field_5144) === field_5146) {
            return undefined;
        } else {
            const var1 = this.#method_7627(field_5146, field_5144);
            this.#field_5 = this.#method_7627(var1, field_5144);
            return this.#method_7632(var1);
        }
    }

    // 831 obf: bootstrap.bnw._bmo
    getNext(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#field_5 === field_5146) {
            return undefined;
        } else {
            const var1 = this.#field_5;
            this.#field_5 = this.#method_7627(this.#field_5, field_5144);
            return this.#method_7632(var1);
        }
    }

    #method_7625(arg0: number | undefined, arg1: number, arg2: number | undefined): void {
        if (arg0 === field_5146) {
            if (arg1 === field_5143) {
                this.#field_1 = arg2;
            } else if (arg1 === field_5144) {
                this.#field_4 = arg2;
            } else {
                throw new Error('916 ');
            }
        }
        this.#field_2.setPos(arg0! + arg1);
        this.#field_2.method_214(arg2!);
    }

    #method_7626(arg0: number, arg1: number): number {
        if (arg0 === field_5146 && arg1 !== field_5144 && arg1 !== field_5143) {
            throw new Error('917 ');
        }
        this.#field_2.setPos(arg0 + arg1);
        return this.#field_2.g4s();
    }

    #method_7627(arg0: number | undefined, arg1: number): number {
        if (arg0 === field_5146 && arg1 !== field_5144 && arg1 !== field_5143) {
            throw new Error('918 ');
        }
        this.#field_2.setPos(arg0! + arg1);
        return this.#field_2.g4();
    }

    #method_7628(arg0: number) {
        if (arg0 === field_5146) {
            throw new Error('919 ');
        }
        const var1 = this.#method_7627(arg0, field_5143);
        const var2_2 = this.#field_2.g4();
        if (var1 === field_5139 || var2_2 === field_5139) {
            return;
        }
        this.#method_7625(arg0, field_5143, field_5139);
        this.#field_2.method_214(field_5139);
        this.#method_7625(var1, field_5144, var2_2);
        this.#method_7625(var2_2, field_5143, var1);
    }

    #method_7629(arg0: number, arg1: number | undefined): void {
        const var1 = this.#method_7627(arg1, field_5144);
        this.#method_7625(arg0, field_5143, arg1);
        this.#field_2.method_214(var1);
        this.#method_7625(var1, field_5143, arg0);
        this.#method_7625(arg1, field_5144, arg0);
    }

    #method_7630(arg0: number): void {
        if (arg0 < 0 || arg0 > 0xffffffff) {
            throw new Error('920 ');
        }
        this.#field_3 = arg0;
        this.#field_2.setPos(field_5138);
        this.#field_2.method_214(this.#field_3);
    }

    #method_7631(arg0: number): void {
        this.#method_7628(arg0);
        this.#method_7629(arg0, this.#field_1);
    }

    #method_7632(arg0: number) {
        field_5137.id = arg0 / field_5145 - field_5147;
        field_5137.crc = this.#method_7626(arg0, field_5140);
        field_5137.version = this.#field_2.g4s();
        field_5137.bytes = this.#field_2.g4();
        return field_5137;
    }
}
