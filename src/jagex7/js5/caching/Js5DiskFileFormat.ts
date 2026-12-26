import { Packet } from '../../bytepacking/Packet';

// 854 obf: bootstrap.fk.a
const field_4906 = 1;
// 854 obf: bootstrap.fk.g
const field_4907 = {
    // 854 obf: bootstrap.fk.id
    id: undefined as number | undefined,
    // 854 obf: bootstrap.fk.crc
    crc: undefined as number | undefined,
    // 854 obf: bootstrap.fk.version
    version: undefined as number | undefined,
    // 854 obf: bootstrap.fk.bytes
    bytes: undefined as number | undefined
};
// 854 obf: bootstrap.fk.m
const field_4908 = 1;
// 854 obf: bootstrap.fk.i
const field_4909 = 0;
// 854 obf: bootstrap.fk.b
const field_4910 = 0;
// 854 obf: bootstrap.fk.o
const field_4911 = field_4910 + 4;
// 854 obf: bootstrap.fk.k
const field_4912 = field_4911 + 4;
// 854 obf: bootstrap.fk.c
const field_4913 = field_4912 + 4;
// 854 obf: bootstrap.fk.e
const field_4914 = field_4913 + 4;
// 854 obf: bootstrap.fk.j
const field_4915 = field_4914 + 4;
// 854 obf: bootstrap.fk.d
const field_4916 = field_4915;
// 854 obf: bootstrap.fk.n
const field_4917 = 2;

// 854 obf: bootstrap.fk.h
// 854 obf: bootstrap.fk
export class Js5DiskFileFormat {
    #field_1: number | undefined;
    readonly #field_2: Packet;
    #field_3: number;
    #field_4: number | undefined;
    #field_5;

    // 854 obf: bootstrap.fk.<init>
    constructor(arg0?: ArrayBuffer, arg1?: number) {
        this.#field_5 = field_4916;
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1938 ');
            }
            this.#field_2 = Packet((arg1 + field_4917) * field_4915);
            this.#field_2.method_149(field_4906);
            this.#field_2.method_153(0);
            this.#method_7720(field_4916, field_4913, field_4916);
            this.#method_7720(field_4916, field_4914, field_4916);
            this.#field_1 = field_4916;
        } else if (arg1 === undefined) {
            this.#field_2 = Packet(undefined, arg0);
        } else {
            if (arg1 < arg0.byteLength / field_4915 - field_4917) {
                throw new Error('1939 ');
            }
            this.#field_2 = Packet((arg1 + field_4917) * field_4915);
            this.#field_2.pArrayBuffer(arg0, 0, arg0.byteLength);
        }
        this.#field_2.setPos(0);
        const var12 = this.#field_2.g1();
        if (var12 > field_4906) {
            throw new Error('1940 ' + var12);
        }
        if (this.#field_2.getSize() % field_4915 !== 0) {
            throw new Error('1941 ');
        }
        this.#field_3 = this.#field_2.g4();
        this.#field_1 = this.#method_7722(field_4916, field_4913);
        this.#field_4 = this.#field_2.g4();
    }

    // 854 obf: bootstrap.fk._xor
    method_1150(
        arg0: number
    ): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        const var1 = (arg0 + field_4917) * field_4915;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1942 ' + arg0);
        }
        const var2_2 = this.#method_7722(var1, field_4913);
        const var3 = this.#field_2.g4();
        if (var2_2 === field_4909 || var3 === field_4909) {
            return undefined;
        }
        const var4 = this.#method_7727(var1);
        this.#method_7726(var1);
        return var4;
    }

    // 854 obf: bootstrap.fk._xot
    method_1151(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = (arg0 + field_4917) * field_4915;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1943 ' + arg0);
        }
        this.#method_7720(var1, field_4910, arg1);
        this.#field_2.method_153(arg2);
        const var2_2 = this.#field_2.g4();
        this.#field_2.setPos(this.#field_2.getPos() - 4);
        this.#field_2.method_153(arg3);
        const var3_2 = this.#field_2.g4();
        const var4 = this.#field_2.g4();
        if (var3_2 !== field_4909 && var4 !== field_4909) {
            this.#method_7725(this.#field_3 + (arg3 - var2_2));
        } else {
            this.#method_7725(this.#field_3 + arg3);
        }
        this.#method_7726(var1);
    }

    // 854 obf: bootstrap.fk._xov
    method_1152(arg0: number): undefined {
        const var1 = (arg0 + field_4917) * field_4915;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1944 ' + arg0);
        }
        const var2_2 = this.#method_7722(var1, field_4913);
        const var3_2 = this.#field_2.g4();
        if (var2_2 === field_4909 || var3_2 === field_4909) {
            return;
        }
        const var4 = this.#method_7722(var1, field_4912);
        const var5 = this.#field_3 - var4;
        if (var5 < 0) {
            throw new Error('1945 ' + var4 + '1945 ' + this.#field_3 + '1945 ' + var5 + '1945 ' + arg0);
        }
        this.#method_7725(var5);
        this.#method_7723(var1);
    }

    // 854 obf: bootstrap.fk._bcw
    serialize(): ArrayBuffer | undefined {
        return this.#field_2.getData();
    }

    // 854 obf: bootstrap.fk._nib
    method_1006(): number {
        return this.#field_2.getSize() / field_4915 - field_4917;
    }

    // 854 obf: bootstrap.fk.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.fk._blp
    method_517(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#method_7722(field_4916, field_4914) === field_4916) {
            return undefined;
        } else {
            const var1 = this.#method_7722(field_4916, field_4914);
            this.#field_5 = this.#method_7722(var1, field_4914);
            return this.#method_7727(var1);
        }
    }

    // 854 obf: bootstrap.fk._blr
    method_518(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#field_5 === field_4916) {
            return undefined;
        } else {
            const var1 = this.#field_5;
            this.#field_5 = this.#method_7722(this.#field_5, field_4914);
            return this.#method_7727(var1);
        }
    }

    #method_7720(arg0: number | undefined, arg1: number, arg2: number | undefined): void {
        if (arg0 === field_4916) {
            if (arg1 === field_4913) {
                this.#field_1 = arg2;
            } else if (arg1 === field_4914) {
                this.#field_4 = arg2;
            } else {
                throw new Error('1933 ');
            }
        }
        this.#field_2.setPos(arg0! + arg1);
        this.#field_2.method_153(arg2!);
    }

    #method_7721(arg0: number, arg1: number): number {
        if (arg0 === field_4916 && arg1 !== field_4914 && arg1 !== field_4913) {
            throw new Error('1934 ');
        }
        this.#field_2.setPos(arg0 + arg1);
        return this.#field_2.g4s();
    }

    #method_7722(arg0: number | undefined, arg1: number): number {
        if (arg0 === field_4916 && arg1 !== field_4914 && arg1 !== field_4913) {
            throw new Error('1935 ');
        }
        this.#field_2.setPos(arg0! + arg1);
        return this.#field_2.g4();
    }

    #method_7723(arg0: number) {
        if (arg0 === field_4916) {
            throw new Error('1936 ');
        }
        const var1 = this.#method_7722(arg0, field_4913);
        const var2_2 = this.#field_2.g4();
        if (var1 === field_4909 || var2_2 === field_4909) {
            return;
        }
        this.#method_7720(arg0, field_4913, field_4909);
        this.#field_2.method_153(field_4909);
        this.#method_7720(var1, field_4914, var2_2);
        this.#method_7720(var2_2, field_4913, var1);
    }

    #method_7724(arg0: number, arg1: number | undefined): void {
        const var1 = this.#method_7722(arg1, field_4914);
        this.#method_7720(arg0, field_4913, arg1);
        this.#field_2.method_153(var1);
        this.#method_7720(var1, field_4913, arg0);
        this.#method_7720(arg1, field_4914, arg0);
    }

    #method_7725(arg0: number): void {
        if (arg0 < 0 || arg0 > 0xffffffff) {
            throw new Error('1937 ');
        }
        this.#field_3 = arg0;
        this.#field_2.setPos(field_4908);
        this.#field_2.method_153(this.#field_3);
    }

    #method_7726(arg0: number): void {
        this.#method_7723(arg0);
        this.#method_7724(arg0, this.#field_1);
    }

    #method_7727(arg0: number) {
        field_4907.id = arg0 / field_4915 - field_4917;
        field_4907.crc = this.#method_7721(arg0, field_4910);
        field_4907.version = this.#field_2.g4s();
        field_4907.bytes = this.#field_2.g4();
        return field_4907;
    }
}
