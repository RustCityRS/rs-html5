import { Packet } from '../../bytepacking/Packet';

// 783 obf: bootstrap.bvy.a
const field_4369 = 1;
// 783 obf: bootstrap.bvy.g
const field_4370 = {
    // 783 obf: bootstrap.bvy.id
    id: undefined as number | undefined,
    // 783 obf: bootstrap.bvy.crc
    crc: undefined as number | undefined,
    // 783 obf: bootstrap.bvy._izj
    field_592: undefined as number | undefined,
    // 783 obf: bootstrap.bvy.bytes
    bytes: undefined as number | undefined
};
// 783 obf: bootstrap.bvy.m
const field_4371 = 1;
// 783 obf: bootstrap.bvy.i
const field_4372 = 0;
// 783 obf: bootstrap.bvy.c
const field_4373 = 0;
// 783 obf: bootstrap.bvy.n
const field_4374 = field_4373 + 4;
// 783 obf: bootstrap.bvy.k
const field_4375 = field_4374 + 4;
// 783 obf: bootstrap.bvy.d
const field_4376 = field_4375 + 4;
// 783 obf: bootstrap.bvy.f
const field_4377 = field_4376 + 4;
// 783 obf: bootstrap.bvy.j
const field_4378 = field_4377 + 4;
// 783 obf: bootstrap.bvy.e
const field_4379 = field_4378;
// 783 obf: bootstrap.bvy.b
const field_4380 = 2;

// 783 obf: bootstrap.bvy.h
// 783 obf: bootstrap.bvy
export class Js5DiskFileFormat {
    #field_1: number | undefined;
    readonly #field_2: Packet;
    #field_3: number;
    #field_4: number | undefined;
    #field_5;

    // 783 obf: bootstrap.bvy.<init>
    constructor(arg0?: ArrayBuffer, arg1?: number) {
        this.#field_5 = field_4379;
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1800 ');
            }
            this.#field_2 = new Packet((arg1 + field_4380) * field_4378);
            this.#field_2.method_454(field_4369);
            this.#field_2.method_458(0);
            this.#method_7356(field_4379, field_4376, field_4379);
            this.#method_7356(field_4379, field_4377, field_4379);
            this.#field_1 = field_4379;
        } else if (arg1 === undefined) {
            this.#field_2 = new Packet(undefined, arg0);
        } else {
            if (arg1 < arg0.byteLength / field_4378 - field_4380) {
                throw new Error('1801 ');
            }
            this.#field_2 = new Packet((arg1 + field_4380) * field_4378);
            this.#field_2.method_467(arg0, 0, arg0.byteLength);
        }
        this.#field_2.setPos(0);
        const var12 = this.#field_2.g1();
        if (var12 > field_4369) {
            throw new Error('1802 ' + var12);
        }
        if (this.#field_2.getSize() % field_4378 !== 0) {
            throw new Error('1803 ');
        }
        this.#field_3 = this.#field_2.g4();
        this.#field_1 = this.#method_7358(field_4379, field_4376);
        this.#field_4 = this.#field_2.g4();
    }

    // 783 obf: bootstrap.bvy._vuu
    method_545(
        arg0: number
    ): { id: number | undefined; crc: number | undefined; field_592: number | undefined; bytes: number | undefined } | undefined {
        const var1 = (arg0 + field_4380) * field_4378;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1804 ' + arg0);
        }
        const var2_2 = this.#method_7358(var1, field_4376);
        const var3 = this.#field_2.g4();
        if (var2_2 === field_4372 || var3 === field_4372) {
            return undefined;
        }
        const var4 = this.#method_7363(var1);
        this.#method_7362(var1);
        return var4;
    }

    // 783 obf: bootstrap.bvy._vuw
    method_546(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = (arg0 + field_4380) * field_4378;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1805 ' + arg0);
        }
        this.#method_7356(var1, field_4373, arg1);
        this.#field_2.method_458(arg2);
        const var2_2 = this.#field_2.g4();
        this.#field_2.setPos(this.#field_2.getPos() - 4);
        this.#field_2.method_458(arg3);
        const var3_2 = this.#field_2.g4();
        const var4 = this.#field_2.g4();
        if (var3_2 !== field_4372 && var4 !== field_4372) {
            this.#method_7361(this.#field_3 + (arg3 - var2_2));
        } else {
            this.#method_7361(this.#field_3 + arg3);
        }
        this.#method_7362(var1);
    }

    // 783 obf: bootstrap.bvy._vux
    method_547(arg0: number): undefined {
        const var1 = (arg0 + field_4380) * field_4378;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1806 ' + arg0);
        }
        const var2_2 = this.#method_7358(var1, field_4376);
        const var3_2 = this.#field_2.g4();
        if (var2_2 === field_4372 || var3_2 === field_4372) {
            return;
        }
        const var4 = this.#method_7358(var1, field_4375);
        const var5 = this.#field_3 - var4;
        if (var5 < 0) {
            throw new Error('1807 ' + var4 + '1807 ' + this.#field_3 + '1807 ' + var5 + '1807 ' + arg0);
        }
        this.#method_7361(var5);
        this.#method_7359(var1);
    }

    // 783 obf: bootstrap.bvy._bcp
    serialize(): ArrayBuffer | undefined {
        return this.#field_2.getData();
    }

    // 783 obf: bootstrap.bvy._mnn
    method_548(): number {
        return this.#field_2.getSize() / field_4378 - field_4380;
    }

    // 783 obf: bootstrap.bvy.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bvy._blf
    method_386():
        { id: number | undefined; crc: number | undefined; field_592: number | undefined; bytes: number | undefined } | undefined {
        if (this.#method_7358(field_4379, field_4377) === field_4379) {
            return undefined;
        } else {
            const var1 = this.#method_7358(field_4379, field_4377);
            this.#field_5 = this.#method_7358(var1, field_4377);
            return this.#method_7363(var1);
        }
    }

    // 783 obf: bootstrap.bvy._blh
    method_387():
        { id: number | undefined; crc: number | undefined; field_592: number | undefined; bytes: number | undefined } | undefined {
        if (this.#field_5 === field_4379) {
            return undefined;
        } else {
            const var1 = this.#field_5;
            this.#field_5 = this.#method_7358(this.#field_5, field_4377);
            return this.#method_7363(var1);
        }
    }

    #method_7356(arg0: number | undefined, arg1: number, arg2: number | undefined): void {
        if (arg0 === field_4379) {
            if (arg1 === field_4376) {
                this.#field_1 = arg2;
            } else if (arg1 === field_4377) {
                this.#field_4 = arg2;
            } else {
                throw new Error('1795 ');
            }
        }
        this.#field_2.setPos(arg0! + arg1);
        this.#field_2.method_458(arg2!);
    }

    #method_7357(arg0: number, arg1: number): number {
        if (arg0 === field_4379 && arg1 !== field_4377 && arg1 !== field_4376) {
            throw new Error('1796 ');
        }
        this.#field_2.setPos(arg0 + arg1);
        return this.#field_2.g4s();
    }

    #method_7358(arg0: number | undefined, arg1: number): number {
        if (arg0 === field_4379 && arg1 !== field_4377 && arg1 !== field_4376) {
            throw new Error('1797 ');
        }
        this.#field_2.setPos(arg0! + arg1);
        return this.#field_2.g4();
    }

    #method_7359(arg0: number) {
        if (arg0 === field_4379) {
            throw new Error('1798 ');
        }
        const var1 = this.#method_7358(arg0, field_4376);
        const var2_2 = this.#field_2.g4();
        if (var1 === field_4372 || var2_2 === field_4372) {
            return;
        }
        this.#method_7356(arg0, field_4376, field_4372);
        this.#field_2.method_458(field_4372);
        this.#method_7356(var1, field_4377, var2_2);
        this.#method_7356(var2_2, field_4376, var1);
    }

    #method_7360(arg0: number, arg1: number | undefined): void {
        const var1 = this.#method_7358(arg1, field_4377);
        this.#method_7356(arg0, field_4376, arg1);
        this.#field_2.method_458(var1);
        this.#method_7356(var1, field_4376, arg0);
        this.#method_7356(arg1, field_4377, arg0);
    }

    #method_7361(arg0: number): void {
        if (arg0 < 0 || arg0 > 0xffffffff) {
            throw new Error('1799 ');
        }
        this.#field_3 = arg0;
        this.#field_2.setPos(field_4371);
        this.#field_2.method_458(this.#field_3);
    }

    #method_7362(arg0: number): void {
        this.#method_7359(arg0);
        this.#method_7360(arg0, this.#field_1);
    }

    #method_7363(arg0: number) {
        field_4370.id = arg0 / field_4378 - field_4380;
        field_4370.crc = this.#method_7357(arg0, field_4373);
        field_4370.field_592 = this.#field_2.g4s();
        field_4370.bytes = this.#field_2.g4();
        return field_4370;
    }
}
