import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

// 831 obf: bootstrap.js.i
const field_6489 = 2;
// 831 obf: bootstrap.js.b
const field_6490 = 0;
// 831 obf: bootstrap.js.t
const field_6491 = 1;
// 831 obf: bootstrap.js.e
const field_6492 = -1;
// 831 obf: bootstrap.js.d
let field_6493 = false;
// 831 obf: bootstrap.js.s
let field_6494: GWCWorld[] | null = null;
// 831 obf: bootstrap.js.g
let field_6495: number;
let field_6496: number;
let field_6497: number;

// 831 obf: bootstrap.js.m
// 831 obf: bootstrap.js
export class GWCClient {
    // 831 obf: bootstrap.js.u
    static #field_6498: { countryCode: number; field_2258: string }[] | null = null;

    // 831 obf: bootstrap.js.c
    static #field_6499 = -1;

    private constructor() {}

    // 831 obf: bootstrap.js._xdl
    static method_3669(): number {
        return field_6495;
    }

    // 831 obf: bootstrap.js._xdn
    static method_3670(): number {
        return field_6496;
    }

    // 831 obf: bootstrap.js._xdo
    static method_3671(): number {
        return field_6497;
    }

    // 831 obf: bootstrap.js._xdq
    static method_3672(): number {
        return GWCClient.#field_6499;
    }

    // 831 obf: bootstrap.js._bg
    static method_21(): void {}

    // 831 obf: bootstrap.js._fxh
    static method_1641(arg0: number): GWCWorld | undefined {
        if (!field_6493 || arg0 < field_6495 || arg0 > field_6496) {
            return undefined;
        } else {
            return field_6494![arg0 - field_6495];
        }
    }

    // 831 obf: bootstrap.js._bfn
    static method_154(): void {
        field_6494 = null;
        GWCClient.#field_6498 = null;
        field_6493 = false;
    }

    // 831 obf: bootstrap.js.decode
    static decode(arg0: Packet): boolean {
        const var1 = arg0.g1();
        if (var1 !== field_6489) {
            return false;
        }
        const var2 = arg0.g1() === field_6491;
        if (var2) {
            GWCClient.#method_4977(arg0);
        }
        GWCClient.#method_4978(arg0);
        return true;
    }

    // 831 obf: bootstrap.js.j
    static #method_4977(arg0: Packet): void {
        const var1 = arg0.method_232();
        GWCClient.#field_6498 = new Array(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            GWCClient.#field_6498[var2] = {
                countryCode: arg0.method_232(),
                field_2258: arg0.method_241(true)
            };
        }
        field_6495 = arg0.method_232();
        field_6496 = arg0.method_232();
        field_6497 = arg0.method_232();
        field_6494 = new Array<GWCWorld>(field_6496 - field_6495 + 1);
        for (let var3 = 0; var3 < field_6497; var3++) {
            const var4 = arg0.method_232();
            const var5 = arg0.g1();
            const var6 = arg0.g4();
            const var7 = arg0.method_232();
            let var8: string | undefined = undefined;
            if (var7 !== 0) {
                var8 = arg0.method_241(true);
            }
            field_6494[var4] = new GWCWorld(
                var5,
                GWCClient.#field_6498[var5],
                var6,
                var7,
                var8,
                var4 + field_6495,
                arg0.method_241(true),
                arg0.method_241(true),
                field_6492
            );
        }
        GWCClient.#field_6499 = arg0.g4();
        field_6493 = true;
    }

    // 831 obf: bootstrap.js.a
    static #method_4978(arg0: Packet): void {
        for (let var1 = 0; var1 < field_6497; var1++) {
            const var2 = arg0.method_232();
            let var3 = arg0.method_226();
            if (var3 === 65535) {
                var3 = field_6492;
            }
            if (field_6494![var2] !== undefined) {
                field_6494![var2].method_3653(var3);
            }
        }
    }
}
