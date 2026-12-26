import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

// 858 obf: bootstrap.bxb.i
const field_4893 = 2;
// 858 obf: bootstrap.bxb.b
const field_4894 = 0;
// 858 obf: bootstrap.bxb.s
const field_4895 = 1;
// 858 obf: bootstrap.bxb.e
const field_4896 = -1;
// 858 obf: bootstrap.bxb.d
let field_4897 = false;
// 858 obf: bootstrap.bxb.r
let field_4898: GWCWorld[] | null = null;
// 858 obf: bootstrap.bxb.g
let field_4899: number;
let field_4900: number;
let field_4901: number;

// 858 obf: bootstrap.bxb.m
// 858 obf: bootstrap.bxb
export class GWCClient {
    // 858 obf: bootstrap.bxb.u
    static #field_4902: { countryCode: number; field_1587: string }[] | null = null;

    // 858 obf: bootstrap.bxb.c
    static #field_4903 = -1;

    private constructor() {}

    // 858 obf: bootstrap.bxb._xgw
    static getMinWorldID(): number {
        return field_4899;
    }

    // 858 obf: bootstrap.bxb._xgy
    static getMaxWorldID(): number {
        return field_4900;
    }

    // 858 obf: bootstrap.bxb._xgz
    static getCount(): number {
        return field_4901;
    }

    // 858 obf: bootstrap.bxb._xhb
    static getWorldListLength(): number {
        return GWCClient.#field_4903;
    }

    // 858 obf: bootstrap.bxb._bf
    static method_7(): void {}

    // 858 obf: bootstrap.bxb._fuf
    static getWorld(arg0: number): GWCWorld | undefined {
        if (!field_4897 || arg0 < field_4899 || arg0 > field_4900) {
            return undefined;
        } else {
            return field_4898![arg0 - field_4899];
        }
    }

    // 858 obf: bootstrap.bxb._bff
    static reset(): void {
        field_4898 = null;
        GWCClient.#field_4902 = null;
        field_4897 = false;
    }

    // 858 obf: bootstrap.bxb.decode
    static decode(arg0: Packet): boolean {
        const var1 = arg0.g1();
        if (var1 !== field_4893) {
            return false;
        }
        const var2 = arg0.g1() === field_4895;
        if (var2) {
            GWCClient.#method_4054(arg0);
        }
        GWCClient.#method_4055(arg0);
        return true;
    }

    // 858 obf: bootstrap.bxb.k
    static #method_4054(arg0: Packet): void {
        const var1 = arg0.gSmart1or2();
        GWCClient.#field_4902 = new Array<{ countryCode: number; field_1587: string }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            GWCClient.#field_4902[var2] = {
                countryCode: arg0.gSmart1or2(),
                field_1587: arg0.gjstr(true)
            };
        }
        field_4899 = arg0.gSmart1or2();
        field_4900 = arg0.gSmart1or2();
        field_4901 = arg0.gSmart1or2();
        field_4898 = new Array<GWCWorld>(field_4900 - field_4899 + 1);
        for (let var3 = 0; var3 < field_4901; var3++) {
            const var4 = arg0.gSmart1or2();
            const var5 = arg0.g1();
            const var6 = arg0.g4();
            const var7 = arg0.gSmart1or2();
            let var8: string | undefined = undefined;
            if (var7 !== 0) {
                var8 = arg0.gjstr(true);
            }
            field_4898[var4] = new GWCWorld(
                var5,
                GWCClient.#field_4902[var5],
                var6,
                var7,
                var8,
                var4 + field_4899,
                arg0.gjstr(true),
                arg0.gjstr(true),
                field_4896
            );
        }
        GWCClient.#field_4903 = arg0.g4();
        field_4897 = true;
    }

    // 858 obf: bootstrap.bxb.a
    static #method_4055(arg0: Packet): void {
        for (let var1 = 0; var1 < field_4901; var1++) {
            const var2 = arg0.gSmart1or2();
            let var3 = arg0.g2();
            if (var3 === 65535) {
                var3 = field_4896;
            }
            if (field_4898![var2] !== undefined) {
                field_4898![var2].setPopulation(var3);
            }
        }
    }
}
