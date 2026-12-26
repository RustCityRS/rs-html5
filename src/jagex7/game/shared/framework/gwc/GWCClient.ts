import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

// 783 obf: bootstrap.vh.g
const field_5459 = 2;
// 783 obf: bootstrap.vh.b
const field_5460 = 0;
// 783 obf: bootstrap.vh.s
const field_5461 = 1;
// 783 obf: bootstrap.vh.e
const field_5462 = -1;
// 783 obf: bootstrap.vh.d
let field_5463 = false;
// 783 obf: bootstrap.vh.q
let field_5464: GWCWorld[] | null = null;
// 783 obf: bootstrap.vh.f
let field_5465: number;
let field_5466: number;
let field_5467: number;

// 783 obf: bootstrap.vh.k
// 783 obf: bootstrap.vh
export class GWCClient {
    // 783 obf: bootstrap.vh.t
    static #field_5468: { countryCode: number; field_2586: string }[] | null = null;

    // 783 obf: bootstrap.vh.c
    static #field_5469 = -1;

    private constructor() {}

    // 783 obf: bootstrap.vh._vou
    static method_2139(): number {
        return field_5465;
    }

    // 783 obf: bootstrap.vh._vov
    static method_2140(): number {
        return field_5466;
    }

    // 783 obf: bootstrap.vh._vow
    static method_2141(): number {
        return field_5467;
    }

    // 783 obf: bootstrap.vh._vox
    static method_2142(): number {
        return GWCClient.#field_5469;
    }

    // 783 obf: bootstrap.vh._bg
    static method_1(): void {}

    // 783 obf: bootstrap.vh._fqo
    static method_1632(arg0: number): GWCWorld | undefined {
        if (!field_5463 || arg0 < field_5465 || arg0 > field_5466) {
            return undefined;
        } else {
            return field_5464![arg0 - field_5465];
        }
    }

    // 783 obf: bootstrap.vh._bki
    static method_388(): void {
        field_5464 = null;
        GWCClient.#field_5468 = null;
        field_5463 = false;
    }

    // 783 obf: bootstrap.vh.decode
    static decode(arg0: Packet): boolean {
        const var1 = arg0.g1();
        if (var1 !== field_5459) {
            return false;
        }
        const var2 = arg0.g1() === field_5461;
        if (var2) {
            GWCClient.#method_4466(arg0);
        }
        GWCClient.#method_4467(arg0);
        return true;
    }

    // 783 obf: bootstrap.vh.r
    static #method_4466(arg0: Packet): void {
        const var1 = arg0.method_473();
        GWCClient.#field_5468 = new Array(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            GWCClient.#field_5468[var2] = {
                countryCode: arg0.method_473(),
                field_2586: arg0.method_190(true)
            };
        }
        field_5465 = arg0.method_473();
        field_5466 = arg0.method_473();
        field_5467 = arg0.method_473();
        field_5464 = new Array<GWCWorld>(field_5466 - field_5465 + 1);
        for (let var3 = 0; var3 < field_5467; var3++) {
            const var4 = arg0.method_473();
            const var5 = arg0.g1();
            const var6 = arg0.g4();
            const var7 = arg0.method_473();
            let var8: string | undefined = undefined;
            if (var7 !== 0) {
                var8 = arg0.method_190(true);
            }
            field_5464[var4] = new GWCWorld(
                var5,
                GWCClient.#field_5468[var5],
                var6,
                var7,
                var8,
                var4 + field_5465,
                arg0.method_190(true),
                arg0.method_190(true),
                field_5462
            );
        }
        GWCClient.#field_5469 = arg0.g4();
        field_5463 = true;
    }

    // 783 obf: bootstrap.vh.a
    static #method_4467(arg0: Packet): void {
        for (let var1 = 0; var1 < field_5467; var1++) {
            const var2 = arg0.method_473();
            let var3 = arg0.method_171();
            if (var3 === 65535) {
                var3 = field_5462;
            }
            if (field_5464![var2] !== undefined) {
                field_5464![var2].method_2123(var3);
            }
        }
    }
}
