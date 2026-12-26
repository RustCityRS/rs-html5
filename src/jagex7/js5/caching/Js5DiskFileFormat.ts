import { Packet } from '../../bytepacking/Packet';

// 822 obf: bootstrap.pi.a
const field_5185 = 1;
// 822 obf: bootstrap.pi.h
const field_5186 = {
    // 822 obf: bootstrap.pi.id
    id: undefined as number | undefined,
    // 822 obf: bootstrap.pi.crc
    crc: undefined as number | undefined,
    // 822 obf: bootstrap.pi.version
    version: undefined as number | undefined,
    // 822 obf: bootstrap.pi.bytes
    bytes: undefined as number | undefined
};
// 822 obf: bootstrap.pi.n
const field_5187 = 1;
// 822 obf: bootstrap.pi.j
const field_5188 = 0;
// 822 obf: bootstrap.pi.b
const field_5189 = 0;
// 822 obf: bootstrap.pi.o
const field_5190 = field_5189 + 4;
// 822 obf: bootstrap.pi.m
const field_5191 = field_5190 + 4;
// 822 obf: bootstrap.pi.d
const field_5192 = field_5191 + 4;
// 822 obf: bootstrap.pi.g
const field_5193 = field_5192 + 4;
// 822 obf: bootstrap.pi.k
const field_5194 = field_5193 + 4;
// 822 obf: bootstrap.pi.e
const field_5195 = field_5194;
// 822 obf: bootstrap.pi.c
const field_5196 = 2;

// 822 obf: bootstrap.pi.i
// 822 obf: bootstrap.pi
export class Js5DiskFileFormat {
    #field_1: number | undefined;
    readonly #field_2: Packet;
    #field_3: number;
    #field_4: number | undefined;
    #field_5;

    // 822 obf: bootstrap.pi.<init>
    constructor(arg0?: ArrayBuffer, arg1?: number) {
        this.#field_5 = field_5195;
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1659 ');
            }
            this.#field_2 = new Packet((arg1 + field_5196) * field_5194);
            this.#field_2.method_119(field_5185);
            this.#field_2.method_120(0);
            this.#method_7684(field_5195, field_5192, field_5195);
            this.#method_7684(field_5195, field_5193, field_5195);
            this.#field_1 = field_5195;
        } else if (arg1 === undefined) {
            this.#field_2 = new Packet(undefined, arg0);
        } else {
            if (arg1 < arg0.byteLength / field_5194 - field_5196) {
                throw new Error('1660 ');
            }
            this.#field_2 = new Packet((arg1 + field_5196) * field_5194);
            this.#field_2.pArrayBuffer(arg0, 0, arg0.byteLength);
        }
        this.#field_2.setPos(0);
        const var12 = this.#field_2.g1();
        if (var12 > field_5185) {
            throw new Error('1661 ' + var12);
        }
        if (this.#field_2.getSize() % field_5194 !== 0) {
            throw new Error('1662 ');
        }
        this.#field_3 = this.#field_2.g4();
        this.#field_1 = this.#method_7686(field_5195, field_5192);
        this.#field_4 = this.#field_2.g4();
    }

    // 822 obf: bootstrap.pi._xaf
    method_1282(
        arg0: number
    ): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        const var1 = (arg0 + field_5196) * field_5194;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1663 ' + arg0);
        }
        const var2_2 = this.#method_7686(var1, field_5192);
        const var3 = this.#field_2.g4();
        if (var2_2 === field_5188 || var3 === field_5188) {
            return undefined;
        }
        const var4 = this.#method_7691(var1);
        this.#method_7690(var1);
        return var4;
    }

    // 822 obf: bootstrap.pi._xah
    method_1283(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = (arg0 + field_5196) * field_5194;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1664 ' + arg0);
        }
        this.#method_7684(var1, field_5189, arg1);
        this.#field_2.method_120(arg2);
        const var2_2 = this.#field_2.g4();
        this.#field_2.setPos(this.#field_2.getPos() - 4);
        this.#field_2.method_120(arg3);
        const var3_2 = this.#field_2.g4();
        const var4 = this.#field_2.g4();
        if (var3_2 !== field_5188 && var4 !== field_5188) {
            this.#method_7689(this.#field_3 + (arg3 - var2_2));
        } else {
            this.#method_7689(this.#field_3 + arg3);
        }
        this.#method_7690(var1);
    }

    // 822 obf: bootstrap.pi._xaj
    method_1284(arg0: number): undefined {
        const var1 = (arg0 + field_5196) * field_5194;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1665 ' + arg0);
        }
        const var2_2 = this.#method_7686(var1, field_5192);
        const var3_2 = this.#field_2.g4();
        if (var2_2 === field_5188 || var3_2 === field_5188) {
            return;
        }
        const var4 = this.#method_7686(var1, field_5191);
        const var5 = this.#field_3 - var4;
        if (var5 < 0) {
            throw new Error('1666 ' + var4 + '1666 ' + this.#field_3 + '1666 ' + var5 + '1666 ' + arg0);
        }
        this.#method_7689(var5);
        this.#method_7687(var1);
    }

    // 822 obf: bootstrap.pi._bdd
    serialize(): ArrayBuffer | undefined {
        return this.#field_2.getData();
    }

    // 822 obf: bootstrap.pi._nci
    method_1285(): number {
        return this.#field_2.getSize() / field_5194 - field_5196;
    }

    // 822 obf: bootstrap.pi.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.pi._bls
    method_474(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#method_7686(field_5195, field_5193) === field_5195) {
            return undefined;
        } else {
            const var1 = this.#method_7686(field_5195, field_5193);
            this.#field_5 = this.#method_7686(var1, field_5193);
            return this.#method_7691(var1);
        }
    }

    // 822 obf: bootstrap.pi._blt
    method_475(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#field_5 === field_5195) {
            return undefined;
        } else {
            const var1 = this.#field_5;
            this.#field_5 = this.#method_7686(this.#field_5, field_5193);
            return this.#method_7691(var1);
        }
    }

    #method_7684(arg0: number | undefined, arg1: number, arg2: number | undefined): void {
        if (arg0 === field_5195) {
            if (arg1 === field_5192) {
                this.#field_1 = arg2;
            } else if (arg1 === field_5193) {
                this.#field_4 = arg2;
            } else {
                throw new Error('1654 ');
            }
        }
        this.#field_2.setPos(arg0! + arg1);
        this.#field_2.method_120(arg2!);
    }

    #method_7685(arg0: number, arg1: number): number {
        if (arg0 === field_5195 && arg1 !== field_5193 && arg1 !== field_5192) {
            throw new Error('1655 ');
        }
        this.#field_2.setPos(arg0 + arg1);
        return this.#field_2.g4s();
    }

    #method_7686(arg0: number | undefined, arg1: number): number {
        if (arg0 === field_5195 && arg1 !== field_5193 && arg1 !== field_5192) {
            throw new Error('1656 ');
        }
        this.#field_2.setPos(arg0! + arg1);
        return this.#field_2.g4();
    }

    #method_7687(arg0: number) {
        if (arg0 === field_5195) {
            throw new Error('1657 ');
        }
        const var1 = this.#method_7686(arg0, field_5192);
        const var2_2 = this.#field_2.g4();
        if (var1 === field_5188 || var2_2 === field_5188) {
            return;
        }
        this.#method_7684(arg0, field_5192, field_5188);
        this.#field_2.method_120(field_5188);
        this.#method_7684(var1, field_5193, var2_2);
        this.#method_7684(var2_2, field_5192, var1);
    }

    #method_7688(arg0: number, arg1: number | undefined): void {
        const var1 = this.#method_7686(arg1, field_5193);
        this.#method_7684(arg0, field_5192, arg1);
        this.#field_2.method_120(var1);
        this.#method_7684(var1, field_5192, arg0);
        this.#method_7684(arg1, field_5193, arg0);
    }

    #method_7689(arg0: number): void {
        if (arg0 < 0 || arg0 > 0xffffffff) {
            throw new Error('1658 ');
        }
        this.#field_3 = arg0;
        this.#field_2.setPos(field_5187);
        this.#field_2.method_120(this.#field_3);
    }

    #method_7690(arg0: number): void {
        this.#method_7687(arg0);
        this.#method_7688(arg0, this.#field_1);
    }

    #method_7691(arg0: number) {
        field_5186.id = arg0 / field_5194 - field_5196;
        field_5186.crc = this.#method_7685(arg0, field_5189);
        field_5186.version = this.#field_2.g4s();
        field_5186.bytes = this.#field_2.g4();
        return field_5186;
    }
}
