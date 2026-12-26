import { Packet } from '../../bytepacking/Packet';

// 780 obf: bootstrap.ev.a
const field_4313 = 1;
// 780 obf: bootstrap.ev.g
const field_4314 = {
    // 780 obf: bootstrap.ev.id
    id: undefined as number | undefined,
    // 780 obf: bootstrap.ev.crc
    crc: undefined as number | undefined,
    // 780 obf: bootstrap.ev._izu
    field_536: undefined as number | undefined,
    // 780 obf: bootstrap.ev.bytes
    bytes: undefined as number | undefined
};
// 780 obf: bootstrap.ev.m
const field_4315 = 1;
// 780 obf: bootstrap.ev.i
const field_4316 = 0;
// 780 obf: bootstrap.ev.b
const field_4317 = 0;
// 780 obf: bootstrap.ev.n
const field_4318 = field_4317 + 4;
// 780 obf: bootstrap.ev.k
const field_4319 = field_4318 + 4;
// 780 obf: bootstrap.ev.c
const field_4320 = field_4319 + 4;
// 780 obf: bootstrap.ev.e
const field_4321 = field_4320 + 4;
// 780 obf: bootstrap.ev.j
const field_4322 = field_4321 + 4;
// 780 obf: bootstrap.ev.d
const field_4323 = field_4322;
// 780 obf: bootstrap.ev.f
const field_4324 = 2;

// 780 obf: bootstrap.ev.h
// 780 obf: bootstrap.ev
export class Js5DiskFileFormat {
    #field_1: number | undefined;
    readonly #field_2: Packet;
    #field_3: number;
    #field_4: number | undefined;
    #field_5;

    // 780 obf: bootstrap.ev.<init>
    constructor(arg0?: ArrayBuffer, arg1?: number) {
        this.#field_5 = field_4323;
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1515 ');
            }
            this.#field_2 = new Packet((arg1 + field_4324) * field_4322);
            this.#field_2.method_286(field_4313);
            this.#field_2.method_290(0);
            this.#method_7303(field_4323, field_4320, field_4323);
            this.#method_7303(field_4323, field_4321, field_4323);
            this.#field_1 = field_4323;
        } else if (arg1 === undefined) {
            this.#field_2 = new Packet(undefined, arg0);
        } else {
            if (arg1 < arg0.byteLength / field_4322 - field_4324) {
                throw new Error('1516 ');
            }
            this.#field_2 = new Packet((arg1 + field_4324) * field_4322);
            this.#field_2.method_299(arg0, 0, arg0.byteLength);
        }
        this.#field_2.setPos(0);
        const var12 = this.#field_2.g1();
        if (var12 > field_4313) {
            throw new Error('1517 ' + var12);
        }
        if (this.#field_2.getSize() % field_4322 !== 0) {
            throw new Error('1518 ');
        }
        this.#field_3 = this.#field_2.g4();
        this.#field_1 = this.#method_7305(field_4323, field_4320);
        this.#field_4 = this.#field_2.g4();
    }

    // 780 obf: bootstrap.ev._vtv
    method_378(
        arg0: number
    ): { id: number | undefined; crc: number | undefined; field_536: number | undefined; bytes: number | undefined } | undefined {
        const var1 = (arg0 + field_4324) * field_4322;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1519 ' + arg0);
        }
        const var2_2 = this.#method_7305(var1, field_4320);
        const var3 = this.#field_2.g4();
        if (var2_2 === field_4316 || var3 === field_4316) {
            return undefined;
        }
        const var4 = this.#method_7310(var1);
        this.#method_7309(var1);
        return var4;
    }

    // 780 obf: bootstrap.ev._vtw
    method_379(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = (arg0 + field_4324) * field_4322;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1520 ' + arg0);
        }
        this.#method_7303(var1, field_4317, arg1);
        this.#field_2.method_290(arg2);
        const var2_2 = this.#field_2.g4();
        this.#field_2.setPos(this.#field_2.getPos() - 4);
        this.#field_2.method_290(arg3);
        const var3_2 = this.#field_2.g4();
        const var4 = this.#field_2.g4();
        if (var3_2 !== field_4316 && var4 !== field_4316) {
            this.#method_7308(this.#field_3 + (arg3 - var2_2));
        } else {
            this.#method_7308(this.#field_3 + arg3);
        }
        this.#method_7309(var1);
    }

    // 780 obf: bootstrap.ev._vtx
    method_380(arg0: number): undefined {
        const var1 = (arg0 + field_4324) * field_4322;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1521 ' + arg0);
        }
        const var2_2 = this.#method_7305(var1, field_4320);
        const var3_2 = this.#field_2.g4();
        if (var2_2 === field_4316 || var3_2 === field_4316) {
            return;
        }
        const var4 = this.#method_7305(var1, field_4319);
        const var5 = this.#field_3 - var4;
        if (var5 < 0) {
            throw new Error('1522 ' + var4 + '1522 ' + this.#field_3 + '1522 ' + var5 + '1522 ' + arg0);
        }
        this.#method_7308(var5);
        this.#method_7306(var1);
    }

    // 780 obf: bootstrap.ev._bcy
    serialize(): ArrayBuffer | undefined {
        return this.#field_2.getData();
    }

    // 780 obf: bootstrap.ev._moi
    method_381(): number {
        return this.#field_2.getSize() / field_4322 - field_4324;
    }

    // 780 obf: bootstrap.ev.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.ev._blo
    method_382():
        { id: number | undefined; crc: number | undefined; field_536: number | undefined; bytes: number | undefined } | undefined {
        if (this.#method_7305(field_4323, field_4321) === field_4323) {
            return undefined;
        } else {
            const var1 = this.#method_7305(field_4323, field_4321);
            this.#field_5 = this.#method_7305(var1, field_4321);
            return this.#method_7310(var1);
        }
    }

    // 780 obf: bootstrap.ev._blq
    method_383():
        { id: number | undefined; crc: number | undefined; field_536: number | undefined; bytes: number | undefined } | undefined {
        if (this.#field_5 === field_4323) {
            return undefined;
        } else {
            const var1 = this.#field_5;
            this.#field_5 = this.#method_7305(this.#field_5, field_4321);
            return this.#method_7310(var1);
        }
    }

    #method_7303(arg0: number | undefined, arg1: number, arg2: number | undefined): void {
        if (arg0 === field_4323) {
            if (arg1 === field_4320) {
                this.#field_1 = arg2;
            } else if (arg1 === field_4321) {
                this.#field_4 = arg2;
            } else {
                throw new Error('1510 ');
            }
        }
        this.#field_2.setPos(arg0! + arg1);
        this.#field_2.method_290(arg2!);
    }

    #method_7304(arg0: number, arg1: number): number {
        if (arg0 === field_4323 && arg1 !== field_4321 && arg1 !== field_4320) {
            throw new Error('1511 ');
        }
        this.#field_2.setPos(arg0 + arg1);
        return this.#field_2.g4s();
    }

    #method_7305(arg0: number | undefined, arg1: number): number {
        if (arg0 === field_4323 && arg1 !== field_4321 && arg1 !== field_4320) {
            throw new Error('1512 ');
        }
        this.#field_2.setPos(arg0! + arg1);
        return this.#field_2.g4();
    }

    #method_7306(arg0: number) {
        if (arg0 === field_4323) {
            throw new Error('1513 ');
        }
        const var1 = this.#method_7305(arg0, field_4320);
        const var2_2 = this.#field_2.g4();
        if (var1 === field_4316 || var2_2 === field_4316) {
            return;
        }
        this.#method_7303(arg0, field_4320, field_4316);
        this.#field_2.method_290(field_4316);
        this.#method_7303(var1, field_4321, var2_2);
        this.#method_7303(var2_2, field_4320, var1);
    }

    #method_7307(arg0: number, arg1: number | undefined): void {
        const var1 = this.#method_7305(arg1, field_4321);
        this.#method_7303(arg0, field_4320, arg1);
        this.#field_2.method_290(var1);
        this.#method_7303(var1, field_4320, arg0);
        this.#method_7303(arg1, field_4321, arg0);
    }

    #method_7308(arg0: number): void {
        if (arg0 < 0 || arg0 > 0xffffffff) {
            throw new Error('1514 ');
        }
        this.#field_3 = arg0;
        this.#field_2.setPos(field_4315);
        this.#field_2.method_290(this.#field_3);
    }

    #method_7309(arg0: number): void {
        this.#method_7306(arg0);
        this.#method_7307(arg0, this.#field_1);
    }

    #method_7310(arg0: number) {
        field_4314.id = arg0 / field_4322 - field_4324;
        field_4314.crc = this.#method_7304(arg0, field_4317);
        field_4314.field_536 = this.#field_2.g4s();
        field_4314.bytes = this.#field_2.g4();
        return field_4314;
    }
}
