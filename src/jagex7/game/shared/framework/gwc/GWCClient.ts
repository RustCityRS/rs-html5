import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

// 822 obf: bootstrap.jh.h
const field_5478 = 2;
// 822 obf: bootstrap.jh.b
const field_5479 = 0;
// 822 obf: bootstrap.jh.t
const field_5480 = 1;
// 822 obf: bootstrap.jh.e
const field_5481 = -1;
// 822 obf: bootstrap.jh.d
let field_5482 = false;
// 822 obf: bootstrap.jh.s
let field_5483: GWCWorld[] | null = null;
// 822 obf: bootstrap.jh.g
let field_5484: number;
let field_5485: number;
let field_5486: number;

// 822 obf: bootstrap.jh.m
// 822 obf: bootstrap.jh
export class GWCClient {
    // 822 obf: bootstrap.jh.u
    static #field_5487: { countryCode: number; field_1656: string }[] | null = null;

    // 822 obf: bootstrap.jh.c
    static #field_5488 = -1;

    private constructor() {}

    // 822 obf: bootstrap.jh._wst
    static method_2039(): number {
        return field_5484;
    }

    // 822 obf: bootstrap.jh._wsv
    static method_2040(): number {
        return field_5485;
    }

    // 822 obf: bootstrap.jh._wsx
    static method_2041(): number {
        return field_5486;
    }

    // 822 obf: bootstrap.jh._wsy
    static method_2042(): number {
        return GWCClient.#field_5488;
    }

    // 822 obf: bootstrap.jh._bg
    static method_1(): void {}

    // 822 obf: bootstrap.jh._fwk
    static method_1634(arg0: number): GWCWorld | undefined {
        if (!field_5482 || arg0 < field_5484 || arg0 > field_5485) {
            return undefined;
        } else {
            return field_5483![arg0 - field_5484];
        }
    }

    // 822 obf: bootstrap.jh._bkr
    static method_33(): void {
        field_5483 = null;
        GWCClient.#field_5487 = null;
        field_5482 = false;
    }

    // 822 obf: bootstrap.jh.decode
    static decode(arg0: Packet): boolean {
        const var1 = arg0.g1();
        if (var1 !== field_5478) {
            return false;
        }
        const var2 = arg0.g1() === field_5480;
        if (var2) {
            GWCClient.#method_4674(arg0);
        }
        GWCClient.#method_4675(arg0);
        return true;
    }

    // 822 obf: bootstrap.jh.k
    static #method_4674(arg0: Packet): void {
        const var1 = arg0.method_833();
        GWCClient.#field_5487 = new Array(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            GWCClient.#field_5487[var2] = {
                countryCode: arg0.method_833(),
                field_1656: arg0.method_841(true)
            };
        }
        field_5484 = arg0.method_833();
        field_5485 = arg0.method_833();
        field_5486 = arg0.method_833();
        field_5483 = new Array<GWCWorld>(field_5485 - field_5484 + 1);
        for (let var3 = 0; var3 < field_5486; var3++) {
            const var4 = arg0.method_833();
            const var5 = arg0.g1();
            const var6 = arg0.g4();
            const var7 = arg0.method_833();
            let var8: string | undefined = undefined;
            if (var7 !== 0) {
                var8 = arg0.method_841(true);
            }
            field_5483[var4] = new GWCWorld(
                var5,
                GWCClient.#field_5487[var5],
                var6,
                var7,
                var8,
                var4 + field_5484,
                arg0.method_841(true),
                arg0.method_841(true),
                field_5481
            );
        }
        GWCClient.#field_5488 = arg0.g4();
        field_5482 = true;
    }

    // 822 obf: bootstrap.jh.a
    static #method_4675(arg0: Packet): void {
        for (let var1 = 0; var1 < field_5486; var1++) {
            const var2 = arg0.method_833();
            let var3 = arg0.method_116();
            if (var3 === 65535) {
                var3 = field_5481;
            }
            if (field_5483![var2] !== undefined) {
                field_5483![var2].method_1943(var3);
            }
        }
    }
}
