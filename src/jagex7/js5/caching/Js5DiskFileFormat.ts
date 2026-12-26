import { Packet } from '../../bytepacking/Packet';

// 855 obf: bootstrap.cbq.a
const field_5421 = 1;
// 855 obf: bootstrap.cbq.h
const field_5422 = {
    // 855 obf: bootstrap.cbq.id
    id: undefined as number | undefined,
    // 855 obf: bootstrap.cbq.crc
    crc: undefined as number | undefined,
    // 855 obf: bootstrap.cbq.version
    version: undefined as number | undefined,
    // 855 obf: bootstrap.cbq.bytes
    bytes: undefined as number | undefined
};
// 855 obf: bootstrap.cbq.n
const field_5423 = 1;
// 855 obf: bootstrap.cbq.j
const field_5424 = 0;
// 855 obf: bootstrap.cbq.b
const field_5425 = 0;
// 855 obf: bootstrap.cbq.o
const field_5426 = field_5425 + 4;
// 855 obf: bootstrap.cbq.m
const field_5427 = field_5426 + 4;
// 855 obf: bootstrap.cbq.c
const field_5428 = field_5427 + 4;
// 855 obf: bootstrap.cbq.e
const field_5429 = field_5428 + 4;
// 855 obf: bootstrap.cbq.k
const field_5430 = field_5429 + 4;
// 855 obf: bootstrap.cbq.d
const field_5431 = field_5430;
// 855 obf: bootstrap.cbq.g
const field_5432 = 2;

// 855 obf: bootstrap.cbq.i
// 855 obf: bootstrap.cbq
export class Js5DiskFileFormat {
    #field_1: number | undefined;
    readonly #field_2: Packet;
    #field_3: number;
    #field_4: number | undefined;
    #field_5;

    // 855 obf: bootstrap.cbq.<init>
    constructor(arg0?: ArrayBuffer, arg1?: number) {
        this.#field_5 = field_5431;
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1729 ');
            }
            this.#field_2 = Packet((arg1 + field_5432) * field_5430);
            this.#field_2.method_179(field_5421);
            this.#field_2.method_188(0);
            this.#method_7773(field_5431, field_5428, field_5431);
            this.#method_7773(field_5431, field_5429, field_5431);
            this.#field_1 = field_5431;
        } else if (arg1 === undefined) {
            this.#field_2 = Packet(undefined, arg0);
        } else {
            if (arg1 < arg0.byteLength / field_5430 - field_5432) {
                throw new Error('1730 ');
            }
            this.#field_2 = Packet((arg1 + field_5432) * field_5430);
            this.#field_2.pArrayBuffer(arg0, 0, arg0.byteLength);
        }
        this.#field_2.setPos(0);
        const var12 = this.#field_2.g1();
        if (var12 > field_5421) {
            throw new Error('1731 ' + var12);
        }
        if (this.#field_2.getSize() % field_5430 !== 0) {
            throw new Error('1732 ');
        }
        this.#field_3 = this.#field_2.g4();
        this.#field_1 = this.#method_7775(field_5431, field_5428);
        this.#field_4 = this.#field_2.g4();
    }

    // 855 obf: bootstrap.cbq._xpa
    method_1603(
        arg0: number
    ): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        const var1 = (arg0 + field_5432) * field_5430;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1733 ' + arg0);
        }
        const var2_2 = this.#method_7775(var1, field_5428);
        const var3 = this.#field_2.g4();
        if (var2_2 === field_5424 || var3 === field_5424) {
            return undefined;
        }
        const var4 = this.#method_7780(var1);
        this.#method_7779(var1);
        return var4;
    }

    // 855 obf: bootstrap.cbq._xpc
    method_1604(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = (arg0 + field_5432) * field_5430;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1734 ' + arg0);
        }
        this.#method_7773(var1, field_5425, arg1);
        this.#field_2.method_188(arg2);
        const var2_2 = this.#field_2.g4();
        this.#field_2.setPos(this.#field_2.getPos() - 4);
        this.#field_2.method_188(arg3);
        const var3_2 = this.#field_2.g4();
        const var4 = this.#field_2.g4();
        if (var3_2 !== field_5424 && var4 !== field_5424) {
            this.#method_7778(this.#field_3 + (arg3 - var2_2));
        } else {
            this.#method_7778(this.#field_3 + arg3);
        }
        this.#method_7779(var1);
    }

    // 855 obf: bootstrap.cbq._xpd
    method_1605(arg0: number): undefined {
        const var1 = (arg0 + field_5432) * field_5430;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1735 ' + arg0);
        }
        const var2_2 = this.#method_7775(var1, field_5428);
        const var3_2 = this.#field_2.g4();
        if (var2_2 === field_5424 || var3_2 === field_5424) {
            return;
        }
        const var4 = this.#method_7775(var1, field_5427);
        const var5 = this.#field_3 - var4;
        if (var5 < 0) {
            throw new Error('1736 ' + var4 + '1736 ' + this.#field_3 + '1736 ' + var5 + '1736 ' + arg0);
        }
        this.#method_7778(var5);
        this.#method_7776(var1);
    }

    // 855 obf: bootstrap.cbq._bcq
    serialize(): ArrayBuffer | undefined {
        return this.#field_2.getData();
    }

    // 855 obf: bootstrap.cbq._nhx
    method_1590(): number {
        return this.#field_2.getSize() / field_5430 - field_5432;
    }

    // 855 obf: bootstrap.cbq.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.cbq._blk
    getFirst(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#method_7775(field_5431, field_5429) === field_5431) {
            return undefined;
        } else {
            const var1 = this.#method_7775(field_5431, field_5429);
            this.#field_5 = this.#method_7775(var1, field_5429);
            return this.#method_7780(var1);
        }
    }

    // 855 obf: bootstrap.cbq._blm
    getNext(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#field_5 === field_5431) {
            return undefined;
        } else {
            const var1 = this.#field_5;
            this.#field_5 = this.#method_7775(this.#field_5, field_5429);
            return this.#method_7780(var1);
        }
    }

    #method_7773(arg0: number | undefined, arg1: number, arg2: number | undefined): void {
        if (arg0 === field_5431) {
            if (arg1 === field_5428) {
                this.#field_1 = arg2;
            } else if (arg1 === field_5429) {
                this.#field_4 = arg2;
            } else {
                throw new Error('1724 ');
            }
        }
        this.#field_2.setPos(arg0! + arg1);
        this.#field_2.method_188(arg2!);
    }

    #method_7774(arg0: number, arg1: number): number {
        if (arg0 === field_5431 && arg1 !== field_5429 && arg1 !== field_5428) {
            throw new Error('1725 ');
        }
        this.#field_2.setPos(arg0 + arg1);
        return this.#field_2.g4s();
    }

    #method_7775(arg0: number | undefined, arg1: number): number {
        if (arg0 === field_5431 && arg1 !== field_5429 && arg1 !== field_5428) {
            throw new Error('1726 ');
        }
        this.#field_2.setPos(arg0! + arg1);
        return this.#field_2.g4();
    }

    #method_7776(arg0: number) {
        if (arg0 === field_5431) {
            throw new Error('1727 ');
        }
        const var1 = this.#method_7775(arg0, field_5428);
        const var2_2 = this.#field_2.g4();
        if (var1 === field_5424 || var2_2 === field_5424) {
            return;
        }
        this.#method_7773(arg0, field_5428, field_5424);
        this.#field_2.method_188(field_5424);
        this.#method_7773(var1, field_5429, var2_2);
        this.#method_7773(var2_2, field_5428, var1);
    }

    #method_7777(arg0: number, arg1: number | undefined): void {
        const var1 = this.#method_7775(arg1, field_5429);
        this.#method_7773(arg0, field_5428, arg1);
        this.#field_2.method_188(var1);
        this.#method_7773(var1, field_5428, arg0);
        this.#method_7773(arg1, field_5429, arg0);
    }

    #method_7778(arg0: number): void {
        if (arg0 < 0 || arg0 > 0xffffffff) {
            throw new Error('1728 ');
        }
        this.#field_3 = arg0;
        this.#field_2.setPos(field_5423);
        this.#field_2.method_188(this.#field_3);
    }

    #method_7779(arg0: number): void {
        this.#method_7776(arg0);
        this.#method_7777(arg0, this.#field_1);
    }

    #method_7780(arg0: number) {
        field_5422.id = arg0 / field_5430 - field_5432;
        field_5422.crc = this.#method_7774(arg0, field_5425);
        field_5422.version = this.#field_2.g4s();
        field_5422.bytes = this.#field_2.g4();
        return field_5422;
    }
}
