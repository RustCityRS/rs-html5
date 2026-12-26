import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

// 789 obf: bootstrap.bmz.g
const field_6647 = 2;
// 789 obf: bootstrap.bmz.b
const field_6648 = 0;
// 789 obf: bootstrap.bmz.q
const field_6649 = 1;
// 789 obf: bootstrap.bmz.e
const field_6650 = -1;
// 789 obf: bootstrap.bmz.d
let field_6651 = false;
// 789 obf: bootstrap.bmz.o
let field_6652: GWCWorld[] | null = null;
// 789 obf: bootstrap.bmz.f
let field_6653: number;
let field_6654: number;
let field_6655: number;

// 789 obf: bootstrap.bmz.k
// 789 obf: bootstrap.bmz
export class GWCClient {
    // 789 obf: bootstrap.bmz.r
    static #field_6656: { countryCode: number; field_1709: string }[] | null = null;

    // 789 obf: bootstrap.bmz.c
    static #field_6657 = -1;

    private constructor() {}

    // 789 obf: bootstrap.bmz._wcd
    static method_3917(): number {
        return field_6653;
    }

    // 789 obf: bootstrap.bmz._wcf
    static method_3918(): number {
        return field_6654;
    }

    // 789 obf: bootstrap.bmz._wch
    static method_3919(): number {
        return field_6655;
    }

    // 789 obf: bootstrap.bmz._wci
    static method_3920(): number {
        return GWCClient.#field_6657;
    }

    // 789 obf: bootstrap.bmz._bi
    static method_27(): void {}

    // 789 obf: bootstrap.bmz._ftb
    static method_1397(arg0: number): GWCWorld | undefined {
        if (!field_6651 || arg0 < field_6653 || arg0 > field_6654) {
            return undefined;
        } else {
            return field_6652![arg0 - field_6653];
        }
    }

    // 789 obf: bootstrap.bmz._bkh
    static method_444(): void {
        field_6652 = null;
        GWCClient.#field_6656 = null;
        field_6651 = false;
    }

    // 789 obf: bootstrap.bmz.decode
    static decode(arg0: Packet): boolean {
        const var1 = arg0.g1();
        if (var1 !== field_6647) {
            return false;
        }
        const var2 = arg0.g1() === field_6649;
        if (var2) {
            GWCClient.#method_5191(arg0);
        }
        GWCClient.#method_5192(arg0);
        return true;
    }

    // 789 obf: bootstrap.bmz.s
    static #method_5191(arg0: Packet): void {
        const var1 = arg0.method_296();
        GWCClient.#field_6656 = new Array(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            GWCClient.#field_6656[var2] = {
                countryCode: arg0.method_296(),
                field_1709: arg0.method_305(true)
            };
        }
        field_6653 = arg0.method_296();
        field_6654 = arg0.method_296();
        field_6655 = arg0.method_296();
        field_6652 = new Array<GWCWorld>(field_6654 - field_6653 + 1);
        for (let var3 = 0; var3 < field_6655; var3++) {
            const var4 = arg0.method_296();
            const var5 = arg0.g1();
            const var6 = arg0.g4();
            const var7 = arg0.method_296();
            let var8: string | undefined = undefined;
            if (var7 !== 0) {
                var8 = arg0.method_305(true);
            }
            field_6652[var4] = new GWCWorld(
                var5,
                GWCClient.#field_6656[var5],
                var6,
                var7,
                var8,
                var4 + field_6653,
                arg0.method_305(true),
                arg0.method_305(true),
                field_6650
            );
        }
        GWCClient.#field_6657 = arg0.g4();
        field_6651 = true;
    }

    // 789 obf: bootstrap.bmz.a
    static #method_5192(arg0: Packet): void {
        for (let var1 = 0; var1 < field_6655; var1++) {
            const var2 = arg0.method_296();
            let var3 = arg0.method_46();
            if (var3 === 65535) {
                var3 = field_6650;
            }
            if (field_6652![var2] !== undefined) {
                field_6652![var2].method_3901(var3);
            }
        }
    }
}
