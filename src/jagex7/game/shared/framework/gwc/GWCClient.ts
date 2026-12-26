import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

// 854 obf: bootstrap.bh.i
const field_6058 = 2;
// 854 obf: bootstrap.bh.c
const field_6059 = 0;
// 854 obf: bootstrap.bh.t
const field_6060 = 1;
// 854 obf: bootstrap.bh.g
const field_6061 = -1;
// 854 obf: bootstrap.bh.e
let field_6062 = false;
// 854 obf: bootstrap.bh.s
let field_6063: GWCWorld[] | null = null;
// 854 obf: bootstrap.bh.h
let field_6064: number;
let field_6065: number;
let field_6066: number;

// 854 obf: bootstrap.bh.n
// 854 obf: bootstrap.bh
export class GWCClient {
    // 854 obf: bootstrap.bh.u
    static #field_6067: { countryCode: number; field_59: string }[] | null = null;

    // 854 obf: bootstrap.bh.d
    static #field_6068 = -1;

    private constructor() {}

    // 854 obf: bootstrap.bh._xhn
    static method_2875(): number {
        return field_6064;
    }

    // 854 obf: bootstrap.bh._xho
    static method_2876(): number {
        return field_6065;
    }

    // 854 obf: bootstrap.bh._xhq
    static method_2877(): number {
        return field_6066;
    }

    // 854 obf: bootstrap.bh._xhs
    static method_2878(): number {
        return GWCClient.#field_6068;
    }

    // 854 obf: bootstrap.bh._bg
    static method_1(): void {}

    // 854 obf: bootstrap.bh._fuo
    static method_1450(arg0: number): GWCWorld | undefined {
        if (!field_6062 || arg0 < field_6064 || arg0 > field_6065) {
            return undefined;
        } else {
            return field_6063![arg0 - field_6064];
        }
    }

    // 854 obf: bootstrap.bh._beq
    static method_64(): void {
        field_6063 = null;
        GWCClient.#field_6067 = null;
        field_6062 = false;
    }

    // 854 obf: bootstrap.bh.decode
    static decode(arg0: Packet): boolean {
        const var1 = arg0.g1();
        if (var1 !== field_6058) {
            return false;
        }
        const var2 = arg0.g1() === field_6060;
        if (var2) {
            GWCClient.#method_4809(arg0);
        }
        GWCClient.#method_4810(arg0);
        return true;
    }

    // 854 obf: bootstrap.bh.k
    static #method_4809(arg0: Packet): void {
        const var1 = arg0.method_167();
        GWCClient.#field_6067 = new Array(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            GWCClient.#field_6067[var2] = {
                countryCode: arg0.method_167(),
                field_59: arg0.method_111(true)
            };
        }
        field_6064 = arg0.method_167();
        field_6065 = arg0.method_167();
        field_6066 = arg0.method_167();
        field_6063 = new Array<GWCWorld>(field_6065 - field_6064 + 1);
        for (let var3 = 0; var3 < field_6066; var3++) {
            const var4 = arg0.method_167();
            const var5 = arg0.g1();
            const var6 = arg0.g4();
            const var7 = arg0.method_167();
            let var8: string | undefined = undefined;
            if (var7 !== 0) {
                var8 = arg0.method_111(true);
            }
            field_6063[var4] = new GWCWorld(
                var5,
                GWCClient.#field_6067[var5],
                var6,
                var7,
                var8,
                var4 + field_6064,
                arg0.method_111(true),
                arg0.method_111(true),
                field_6061
            );
        }
        GWCClient.#field_6068 = arg0.g4();
        field_6062 = true;
    }

    // 854 obf: bootstrap.bh.b
    static #method_4810(arg0: Packet): void {
        for (let var1 = 0; var1 < field_6066; var1++) {
            const var2 = arg0.method_167();
            let var3 = arg0.method_112();
            if (var3 === 65535) {
                var3 = field_6061;
            }
            if (field_6063![var2] !== undefined) {
                field_6063![var2].method_2859(var3);
            }
        }
    }
}
