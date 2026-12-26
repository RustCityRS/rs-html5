import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

// 780 obf: bootstrap.bku.g
const field_6209 = 2;
// 780 obf: bootstrap.bku.b
const field_6210 = 0;
// 780 obf: bootstrap.bku.r
const field_6211 = 1;
// 780 obf: bootstrap.bku.e
const field_6212 = -1;
// 780 obf: bootstrap.bku.d
let field_6213 = false;
// 780 obf: bootstrap.bku.q
let field_6214: GWCWorld[] | null = null;
// 780 obf: bootstrap.bku.f
let field_6215: number;
let field_6216: number;
let field_6217: number;

// 780 obf: bootstrap.bku.n
// 780 obf: bootstrap.bku
export class GWCClient {
    // 780 obf: bootstrap.bku.s
    static #field_6218: { countryCode: number; field_3144: string }[] | null = null;

    // 780 obf: bootstrap.bku.c
    static #field_6219 = -1;

    private constructor() {}

    // 780 obf: bootstrap.bku._vnj
    static method_3537(): number {
        return field_6215;
    }

    // 780 obf: bootstrap.bku._vnl
    static method_3538(): number {
        return field_6216;
    }

    // 780 obf: bootstrap.bku._vnm
    static method_3539(): number {
        return field_6217;
    }

    // 780 obf: bootstrap.bku._vnn
    static method_3540(): number {
        return GWCClient.#field_6219;
    }

    // 780 obf: bootstrap.bku._bi
    static method_7(): void {}

    // 780 obf: bootstrap.bku._fqu
    static method_1398(arg0: number): GWCWorld | undefined {
        if (!field_6213 || arg0 < field_6215 || arg0 > field_6216) {
            return undefined;
        } else {
            return field_6214![arg0 - field_6215];
        }
    }

    // 780 obf: bootstrap.bku._bkr
    static method_179(): void {
        field_6214 = null;
        GWCClient.#field_6218 = null;
        field_6213 = false;
    }

    // 780 obf: bootstrap.bku.decode
    static decode(arg0: Packet): boolean {
        const var1 = arg0.g1();
        if (var1 !== field_6209) {
            return false;
        }
        const var2 = arg0.g1() === field_6211;
        if (var2) {
            GWCClient.#method_4752(arg0);
        }
        GWCClient.#method_4753(arg0);
        return true;
    }

    // 780 obf: bootstrap.bku.i
    static #method_4752(arg0: Packet): void {
        const var1 = arg0.method_306();
        GWCClient.#field_6218 = new Array(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            GWCClient.#field_6218[var2] = {
                countryCode: arg0.method_306(),
                field_3144: arg0.method_315(true)
            };
        }
        field_6215 = arg0.method_306();
        field_6216 = arg0.method_306();
        field_6217 = arg0.method_306();
        field_6214 = new Array<GWCWorld>(field_6216 - field_6215 + 1);
        for (let var3 = 0; var3 < field_6217; var3++) {
            const var4 = arg0.method_306();
            const var5 = arg0.g1();
            const var6 = arg0.g4();
            const var7 = arg0.method_306();
            let var8: string | undefined = undefined;
            if (var7 !== 0) {
                var8 = arg0.method_315(true);
            }
            field_6214[var4] = new GWCWorld(
                var5,
                GWCClient.#field_6218[var5],
                var6,
                var7,
                var8,
                var4 + field_6215,
                arg0.method_315(true),
                arg0.method_315(true),
                field_6212
            );
        }
        GWCClient.#field_6219 = arg0.g4();
        field_6213 = true;
    }

    // 780 obf: bootstrap.bku.a
    static #method_4753(arg0: Packet): void {
        for (let var1 = 0; var1 < field_6217; var1++) {
            const var2 = arg0.method_306();
            let var3 = arg0.method_69();
            if (var3 === 65535) {
                var3 = field_6212;
            }
            if (field_6214![var2] !== undefined) {
                field_6214![var2].method_3521(var3);
            }
        }
    }
}
