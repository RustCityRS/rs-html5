import { Packet } from '../../bytepacking/Packet';

// 789 obf: bootstrap.bsn.a
const field_4897 = 1;
// 789 obf: bootstrap.bsn.f
const field_4898 = {
    // 789 obf: bootstrap.bsn.id
    id: undefined as number | undefined,
    // 789 obf: bootstrap.bsn.crc
    crc: undefined as number | undefined,
    // 789 obf: bootstrap.bsn._jbn
    field_942: undefined as number | undefined,
    // 789 obf: bootstrap.bsn.bytes
    bytes: undefined as number | undefined
};
// 789 obf: bootstrap.bsn.k
const field_4899 = 1;
// 789 obf: bootstrap.bsn.h
const field_4900 = 0;
// 789 obf: bootstrap.bsn.b
const field_4901 = 0;
// 789 obf: bootstrap.bsn.n
const field_4902 = field_4901 + 4;
// 789 obf: bootstrap.bsn.j
const field_4903 = field_4902 + 4;
// 789 obf: bootstrap.bsn.c
const field_4904 = field_4903 + 4;
// 789 obf: bootstrap.bsn.e
const field_4905 = field_4904 + 4;
// 789 obf: bootstrap.bsn.i
const field_4906 = field_4905 + 4;
// 789 obf: bootstrap.bsn.d
const field_4907 = field_4906;
// 789 obf: bootstrap.bsn.m
const field_4908 = 2;

// 789 obf: bootstrap.bsn.g
// 789 obf: bootstrap.bsn
export class Js5DiskFileFormat {
    #field_1: number | undefined;
    readonly #field_2: Packet;
    #field_3: number;
    #field_4: number | undefined;
    #field_5;

    // 789 obf: bootstrap.bsn.<init>
    constructor(arg0?: ArrayBuffer, arg1?: number) {
        this.#field_5 = field_4907;
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1341 ');
            }
            this.#field_2 = new Packet((arg1 + field_4908) * field_4906);
            this.#field_2.method_187(field_4897);
            this.#field_2.method_196(0);
            this.#method_7504(field_4907, field_4904, field_4907);
            this.#method_7504(field_4907, field_4905, field_4907);
            this.#field_1 = field_4907;
        } else if (arg1 === undefined) {
            this.#field_2 = new Packet(undefined, arg0);
        } else {
            if (arg1 < arg0.byteLength / field_4906 - field_4908) {
                throw new Error('1342 ');
            }
            this.#field_2 = new Packet((arg1 + field_4908) * field_4906);
            this.#field_2.method_289(arg0, 0, arg0.byteLength);
        }
        this.#field_2.setPos(0);
        const var12 = this.#field_2.g1();
        if (var12 > field_4897) {
            throw new Error('1343 ' + var12);
        }
        if (this.#field_2.getSize() % field_4906 !== 0) {
            throw new Error('1344 ');
        }
        this.#field_3 = this.#field_2.g4();
        this.#field_1 = this.#method_7506(field_4907, field_4904);
        this.#field_4 = this.#field_2.g4();
    }

    // 789 obf: bootstrap.bsn._win
    method_1090(
        arg0: number
    ): { id: number | undefined; crc: number | undefined; field_942: number | undefined; bytes: number | undefined } | undefined {
        const var1 = (arg0 + field_4908) * field_4906;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1345 ' + arg0);
        }
        const var2_2 = this.#method_7506(var1, field_4904);
        const var3 = this.#field_2.g4();
        if (var2_2 === field_4900 || var3 === field_4900) {
            return undefined;
        }
        const var4 = this.#method_7511(var1);
        this.#method_7510(var1);
        return var4;
    }

    // 789 obf: bootstrap.bsn._wip
    method_1091(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = (arg0 + field_4908) * field_4906;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1346 ' + arg0);
        }
        this.#method_7504(var1, field_4901, arg1);
        this.#field_2.method_196(arg2);
        const var2_2 = this.#field_2.g4();
        this.#field_2.setPos(this.#field_2.getPos() - 4);
        this.#field_2.method_196(arg3);
        const var3_2 = this.#field_2.g4();
        const var4 = this.#field_2.g4();
        if (var3_2 !== field_4900 && var4 !== field_4900) {
            this.#method_7509(this.#field_3 + (arg3 - var2_2));
        } else {
            this.#method_7509(this.#field_3 + arg3);
        }
        this.#method_7510(var1);
    }

    // 789 obf: bootstrap.bsn._wir
    method_1092(arg0: number): undefined {
        const var1 = (arg0 + field_4908) * field_4906;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1347 ' + arg0);
        }
        const var2_2 = this.#method_7506(var1, field_4904);
        const var3_2 = this.#field_2.g4();
        if (var2_2 === field_4900 || var3_2 === field_4900) {
            return;
        }
        const var4 = this.#method_7506(var1, field_4903);
        const var5 = this.#field_3 - var4;
        if (var5 < 0) {
            throw new Error('1348 ' + var4 + '1348 ' + this.#field_3 + '1348 ' + var5 + '1348 ' + arg0);
        }
        this.#method_7509(var5);
        this.#method_7507(var1);
    }

    // 789 obf: bootstrap.bsn._bch
    serialize(): ArrayBuffer | undefined {
        return this.#field_2.getData();
    }

    // 789 obf: bootstrap.bsn._mvo
    method_1093(): number {
        return this.#field_2.getSize() / field_4906 - field_4908;
    }

    // 789 obf: bootstrap.bsn.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bsn._blg
    method_150():
        { id: number | undefined; crc: number | undefined; field_942: number | undefined; bytes: number | undefined } | undefined {
        if (this.#method_7506(field_4907, field_4905) === field_4907) {
            return undefined;
        } else {
            const var1 = this.#method_7506(field_4907, field_4905);
            this.#field_5 = this.#method_7506(var1, field_4905);
            return this.#method_7511(var1);
        }
    }

    // 789 obf: bootstrap.bsn._blh
    method_151():
        { id: number | undefined; crc: number | undefined; field_942: number | undefined; bytes: number | undefined } | undefined {
        if (this.#field_5 === field_4907) {
            return undefined;
        } else {
            const var1 = this.#field_5;
            this.#field_5 = this.#method_7506(this.#field_5, field_4905);
            return this.#method_7511(var1);
        }
    }

    #method_7504(arg0: number | undefined, arg1: number, arg2: number | undefined): void {
        if (arg0 === field_4907) {
            if (arg1 === field_4904) {
                this.#field_1 = arg2;
            } else if (arg1 === field_4905) {
                this.#field_4 = arg2;
            } else {
                throw new Error('1336 ');
            }
        }
        this.#field_2.setPos(arg0! + arg1);
        this.#field_2.method_196(arg2!);
    }

    #method_7505(arg0: number, arg1: number): number {
        if (arg0 === field_4907 && arg1 !== field_4905 && arg1 !== field_4904) {
            throw new Error('1337 ');
        }
        this.#field_2.setPos(arg0 + arg1);
        return this.#field_2.g4s();
    }

    #method_7506(arg0: number | undefined, arg1: number): number {
        if (arg0 === field_4907 && arg1 !== field_4905 && arg1 !== field_4904) {
            throw new Error('1338 ');
        }
        this.#field_2.setPos(arg0! + arg1);
        return this.#field_2.g4();
    }

    #method_7507(arg0: number) {
        if (arg0 === field_4907) {
            throw new Error('1339 ');
        }
        const var1 = this.#method_7506(arg0, field_4904);
        const var2_2 = this.#field_2.g4();
        if (var1 === field_4900 || var2_2 === field_4900) {
            return;
        }
        this.#method_7504(arg0, field_4904, field_4900);
        this.#field_2.method_196(field_4900);
        this.#method_7504(var1, field_4905, var2_2);
        this.#method_7504(var2_2, field_4904, var1);
    }

    #method_7508(arg0: number, arg1: number | undefined): void {
        const var1 = this.#method_7506(arg1, field_4905);
        this.#method_7504(arg0, field_4904, arg1);
        this.#field_2.method_196(var1);
        this.#method_7504(var1, field_4904, arg0);
        this.#method_7504(arg1, field_4905, arg0);
    }

    #method_7509(arg0: number): void {
        if (arg0 < 0 || arg0 > 0xffffffff) {
            throw new Error('1340 ');
        }
        this.#field_3 = arg0;
        this.#field_2.setPos(field_4899);
        this.#field_2.method_196(this.#field_3);
    }

    #method_7510(arg0: number): void {
        this.#method_7507(arg0);
        this.#method_7508(arg0, this.#field_1);
    }

    #method_7511(arg0: number) {
        field_4898.id = arg0 / field_4906 - field_4908;
        field_4898.crc = this.#method_7505(arg0, field_4901);
        field_4898.field_942 = this.#field_2.g4s();
        field_4898.bytes = this.#field_2.g4();
        return field_4898;
    }
}
