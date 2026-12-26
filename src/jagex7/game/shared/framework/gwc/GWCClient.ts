import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

// 855 obf: bootstrap.bye.i
const field_6816 = 2;
// 855 obf: bootstrap.bye.b
const field_6817 = 0;
// 855 obf: bootstrap.bye.s
const field_6818 = 1;
// 855 obf: bootstrap.bye.e
const field_6819 = -1;
// 855 obf: bootstrap.bye.d
let field_6820 = false;
// 855 obf: bootstrap.bye.r
let field_6821: GWCWorld[] | null = null;
// 855 obf: bootstrap.bye.h
let field_6822: number;
let field_6823: number;
let field_6824: number;

// 855 obf: bootstrap.bye.m
// 855 obf: bootstrap.bye
export class GWCClient {
    // 855 obf: bootstrap.bye.t
    static #field_6825: { countryCode: number; field_2734: string }[] | null = null;

    // 855 obf: bootstrap.bye.c
    static #field_6826 = -1;

    private constructor() {}

    // 855 obf: bootstrap.bye._xhp
    static method_3965(): number {
        return field_6822;
    }

    // 855 obf: bootstrap.bye._xhq
    static method_3966(): number {
        return field_6823;
    }

    // 855 obf: bootstrap.bye._xhr
    static method_3967(): number {
        return field_6824;
    }

    // 855 obf: bootstrap.bye._xht
    static method_3968(): number {
        return GWCClient.#field_6826;
    }

    // 855 obf: bootstrap.bye._bg
    static method_1(): void {}

    // 855 obf: bootstrap.bye._fut
    static method_1814(arg0: number): GWCWorld | undefined {
        if (!field_6820 || arg0 < field_6822 || arg0 > field_6823) {
            return undefined;
        } else {
            return field_6821![arg0 - field_6822];
        }
    }

    // 855 obf: bootstrap.bye._bel
    static method_380(): void {
        field_6821 = null;
        GWCClient.#field_6825 = null;
        field_6820 = false;
    }

    // 855 obf: bootstrap.bye.decode
    static decode(arg0: Packet): boolean {
        const var1 = arg0.g1();
        if (var1 !== field_6816) {
            return false;
        }
        const var2 = arg0.g1() === field_6818;
        if (var2) {
            GWCClient.#method_5327(arg0);
        }
        GWCClient.#method_5328(arg0);
        return true;
    }

    // 855 obf: bootstrap.bye.g
    static #method_5327(arg0: Packet): void {
        const var1 = arg0.method_652();
        GWCClient.#field_6825 = new Array(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            GWCClient.#field_6825[var2] = {
                countryCode: arg0.method_652(),
                field_2734: arg0.method_661(true)
            };
        }
        field_6822 = arg0.method_652();
        field_6823 = arg0.method_652();
        field_6824 = arg0.method_652();
        field_6821 = new Array<GWCWorld>(field_6823 - field_6822 + 1);
        for (let var3 = 0; var3 < field_6824; var3++) {
            const var4 = arg0.method_652();
            const var5 = arg0.g1();
            const var6 = arg0.g4();
            const var7 = arg0.method_652();
            let var8: string | undefined = undefined;
            if (var7 !== 0) {
                var8 = arg0.method_661(true);
            }
            field_6821[var4] = new GWCWorld(
                var5,
                GWCClient.#field_6825[var5],
                var6,
                var7,
                var8,
                var4 + field_6822,
                arg0.method_661(true),
                arg0.method_661(true),
                field_6819
            );
        }
        GWCClient.#field_6826 = arg0.g4();
        field_6820 = true;
    }

    // 855 obf: bootstrap.bye.a
    static #method_5328(arg0: Packet): void {
        for (let var1 = 0; var1 < field_6824; var1++) {
            const var2 = arg0.method_652();
            let var3 = arg0.method_142();
            if (var3 === 65535) {
                var3 = field_6819;
            }
            if (field_6821![var2] !== undefined) {
                field_6821![var2].method_3354(var3);
            }
        }
    }
}
