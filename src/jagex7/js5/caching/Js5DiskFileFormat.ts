import { Packet } from '../../bytepacking/Packet';

// 858 obf: bootstrap.bpk.a
const field_3263 = 1;
// 858 obf: bootstrap.bpk.h
const field_3264 = {
    // 858 obf: bootstrap.bpk.id
    id: undefined as number | undefined,
    // 858 obf: bootstrap.bpk.crc
    crc: undefined as number | undefined,
    // 858 obf: bootstrap.bpk.version
    version: undefined as number | undefined,
    // 858 obf: bootstrap.bpk.bytes
    bytes: undefined as number | undefined
};
// 858 obf: bootstrap.bpk.n
const field_3265 = 1;
// 858 obf: bootstrap.bpk.j
const field_3266 = 0;
// 858 obf: bootstrap.bpk.b
const field_3267 = 0;
// 858 obf: bootstrap.bpk.o
const field_3268 = field_3267 + 4;
// 858 obf: bootstrap.bpk.m
const field_3269 = field_3268 + 4;
// 858 obf: bootstrap.bpk.c
const field_3270 = field_3269 + 4;
// 858 obf: bootstrap.bpk.e
const field_3271 = field_3270 + 4;
// 858 obf: bootstrap.bpk.k
const field_3272 = field_3271 + 4;
// 858 obf: bootstrap.bpk.d
const field_3273 = field_3272;
// 858 obf: bootstrap.bpk.g
const field_3274 = 2;

// 858 obf: bootstrap.bpk.i
// 858 obf: bootstrap.bpk
export class Js5DiskFileFormat {
    #field_1: number | undefined;
    readonly #field_2: Packet;
    #field_3: number;
    #field_4: number | undefined;
    #field_5;

    // 858 obf: bootstrap.bpk.<init>
    constructor(arg0?: ArrayBuffer, arg1?: number) {
        this.#field_5 = field_3273;
        if (arg0 === undefined) {
            if (arg1 === undefined) {
                throw new Error('1804 ');
            }
            this.#field_2 = new Packet((arg1 + field_3274) * field_3272);
            this.#field_2.p1(field_3263);
            this.#field_2.p4(0);
            this.#method_6456(field_3273, field_3270, field_3273);
            this.#method_6456(field_3273, field_3271, field_3273);
            this.#field_1 = field_3273;
        } else if (arg1 === undefined) {
            this.#field_2 = new Packet(undefined, arg0);
        } else {
            if (arg1 < arg0.byteLength / field_3272 - field_3274) {
                throw new Error('1805 ');
            }
            this.#field_2 = new Packet((arg1 + field_3274) * field_3272);
            this.#field_2.pArrayBuffer(arg0, 0, arg0.byteLength);
        }
        this.#field_2.setPos(0);
        const var12 = this.#field_2.g1();
        if (var12 > field_3263) {
            throw new Error('1806 ' + var12);
        }
        if (this.#field_2.getSize() % field_3272 !== 0) {
            throw new Error('1807 ');
        }
        this.#field_3 = this.#field_2.g4();
        this.#field_1 = this.#method_6458(field_3273, field_3270);
        this.#field_4 = this.#field_2.g4();
    }

    // 858 obf: bootstrap.bpk._xod
    method_958(
        arg0: number
    ): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        const var1 = (arg0 + field_3274) * field_3272;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1808 ' + arg0);
        }
        const var2_2 = this.#method_6458(var1, field_3270);
        const var3 = this.#field_2.g4();
        if (var2_2 === field_3266 || var3 === field_3266) {
            return undefined;
        }
        const var4 = this.#method_6463(var1);
        this.#method_6462(var1);
        return var4;
    }

    // 858 obf: bootstrap.bpk._xof
    method_959(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = (arg0 + field_3274) * field_3272;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1809 ' + arg0);
        }
        this.#method_6456(var1, field_3267, arg1);
        this.#field_2.p4(arg2);
        const var2_2 = this.#field_2.g4();
        this.#field_2.setPos(this.#field_2.getPos() - 4);
        this.#field_2.p4(arg3);
        const var3_2 = this.#field_2.g4();
        const var4 = this.#field_2.g4();
        if (var3_2 !== field_3266 && var4 !== field_3266) {
            this.#method_6461(this.#field_3 + (arg3 - var2_2));
        } else {
            this.#method_6461(this.#field_3 + arg3);
        }
        this.#method_6462(var1);
    }

    // 858 obf: bootstrap.bpk._xog
    method_960(arg0: number): undefined {
        const var1 = (arg0 + field_3274) * field_3272;
        if (var1 > this.#field_2.getSize() || var1 < 0) {
            throw new Error('1810 ' + arg0);
        }
        const var2_2 = this.#method_6458(var1, field_3270);
        const var3_2 = this.#field_2.g4();
        if (var2_2 === field_3266 || var3_2 === field_3266) {
            return;
        }
        const var4 = this.#method_6458(var1, field_3269);
        const var5 = this.#field_3 - var4;
        if (var5 < 0) {
            throw new Error('1811 ' + var4 + '1811 ' + this.#field_3 + '1811 ' + var5 + '1811 ' + arg0);
        }
        this.#method_6461(var5);
        this.#method_6459(var1);
    }

    // 858 obf: bootstrap.bpk._bdb
    serialize(): ArrayBuffer | undefined {
        return this.#field_2.getData();
    }

    // 858 obf: bootstrap.bpk._nhh
    getGroupCount(): number {
        return this.#field_2.getSize() / field_3272 - field_3274;
    }

    // 858 obf: bootstrap.bpk.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bpk._bmi
    getFirst(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#method_6458(field_3273, field_3271) === field_3273) {
            return undefined;
        } else {
            const var1 = this.#method_6458(field_3273, field_3271);
            this.#field_5 = this.#method_6458(var1, field_3271);
            return this.#method_6463(var1);
        }
    }

    // 858 obf: bootstrap.bpk._bmk
    getNext(): { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } | undefined {
        if (this.#field_5 === field_3273) {
            return undefined;
        } else {
            const var1 = this.#field_5;
            this.#field_5 = this.#method_6458(this.#field_5, field_3271);
            return this.#method_6463(var1);
        }
    }

    #method_6456(arg0: number | undefined, arg1: number, arg2: number | undefined): void {
        if (arg0 === field_3273) {
            if (arg1 === field_3270) {
                this.#field_1 = arg2;
            } else if (arg1 === field_3271) {
                this.#field_4 = arg2;
            } else {
                throw new Error('1799 ');
            }
        }
        this.#field_2.setPos(arg0! + arg1);
        this.#field_2.p4(arg2!);
    }

    #method_6457(arg0: number, arg1: number): number {
        if (arg0 === field_3273 && arg1 !== field_3271 && arg1 !== field_3270) {
            throw new Error('1800 ');
        }
        this.#field_2.setPos(arg0 + arg1);
        return this.#field_2.g4s();
    }

    #method_6458(arg0: number | undefined, arg1: number): number {
        if (arg0 === field_3273 && arg1 !== field_3271 && arg1 !== field_3270) {
            throw new Error('1801 ');
        }
        this.#field_2.setPos(arg0! + arg1);
        return this.#field_2.g4();
    }

    #method_6459(arg0: number) {
        if (arg0 === field_3273) {
            throw new Error('1802 ');
        }
        const var1 = this.#method_6458(arg0, field_3270);
        const var2_2 = this.#field_2.g4();
        if (var1 === field_3266 || var2_2 === field_3266) {
            return;
        }
        this.#method_6456(arg0, field_3270, field_3266);
        this.#field_2.p4(field_3266);
        this.#method_6456(var1, field_3271, var2_2);
        this.#method_6456(var2_2, field_3270, var1);
    }

    #method_6460(arg0: number, arg1: number | undefined): void {
        const var1 = this.#method_6458(arg1, field_3271);
        this.#method_6456(arg0, field_3270, arg1);
        this.#field_2.p4(var1);
        this.#method_6456(var1, field_3270, arg0);
        this.#method_6456(arg1, field_3271, arg0);
    }

    #method_6461(arg0: number): void {
        if (arg0 < 0 || arg0 > 0xffffffff) {
            throw new Error('1803 ');
        }
        this.#field_3 = arg0;
        this.#field_2.setPos(field_3265);
        this.#field_2.p4(this.#field_3);
    }

    #method_6462(arg0: number): void {
        this.#method_6459(arg0);
        this.#method_6460(arg0, this.#field_1);
    }

    #method_6463(arg0: number) {
        field_3264.id = arg0 / field_3272 - field_3274;
        field_3264.crc = this.#method_6457(arg0, field_3267);
        field_3264.version = this.#field_2.g4s();
        field_3264.bytes = this.#field_2.g4();
        return field_3264;
    }
}
