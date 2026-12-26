import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_120 } from '../../../unidentified/class_120';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { class_137 } from '../../../unidentified/class_137';
import { class_29 } from '../../../unidentified/class_29';
import { FriendChatReply } from '../../chat/FriendChatReply';

// 822 obf: bootstrap.sd.q
let field_6328: {
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;

    // 822 obf: bootstrap._cke
    method_1809: () => { getDisplayName: () => unknown };
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () => ServerConnection;
    };
};
// 822 obf: bootstrap.sd.g
const field_6329 = false;
// 822 obf: bootstrap.sd.o
const field_6330 = 100;

// 822 obf: bootstrap.sd.x
let field_6331: string | undefined;

// 822 obf: bootstrap.sd.B
let field_6332: string | undefined;

// 822 obf: bootstrap.sd.b
let field_6333: number;

// 822 obf: bootstrap.sd.t
let field_6334: number;

// 822 obf: bootstrap.sd.j
let field_6335: class_29[] | undefined;

// 822 obf: bootstrap.sd.h
let field_6336 = 0;

// 822 obf: bootstrap.sd.C
let field_6337: (() => void) | null = null;

// 822 obf: bootstrap.sd.d
const field_6338 = 0;

// 822 obf: bootstrap.sd.m
const method_4931 = (): void => {
    field_6331 = undefined;
    field_6332 = undefined;
    field_6336 = 0;
    field_6335 = undefined;
};

// 822 obf: bootstrap.sd.r
// 822 obf: bootstrap.sd
export class FriendChatManager {
    private constructor() {}

    // 822 obf: bootstrap.sd._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;

        // 822 obf: bootstrap._cke
        method_1809: () => { getDisplayName: () => unknown };
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2564: { value: { id: number } } };
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2343: () => ServerConnection;
        };
    }): void {
        field_6328 = arg0;
    }

    // 822 obf: bootstrap.sd._hze
    static method_3510(): string | undefined {
        return field_6331;
    }

    // 822 obf: bootstrap.sd._hzf
    static method_3511(): string | undefined {
        return field_6332;
    }

    // 822 obf: bootstrap.sd._hzg
    static method_3512(): number {
        return field_6333;
    }

    // 822 obf: bootstrap.sd._hzh
    static method_3513(): number {
        return field_6334;
    }

    // 822 obf: bootstrap.sd._hzj
    static method_3514(): class_29[] | undefined {
        return field_6335;
    }

    // 822 obf: bootstrap.sd._hzk
    static method_2185(): number {
        return field_6336;
    }

    // 822 obf: bootstrap.sd._hzm
    static method_3515(arg0: (() => void) | null): void {
        field_6337 = arg0;
    }

    // 822 obf: bootstrap.sd._hzo
    static method_3119(): number {
        return field_6338;
    }

    // 822 obf: bootstrap.sd._hzq
    static method_3516(): boolean {
        return field_6331 !== undefined;
    }

    // 822 obf: bootstrap.sd._bkr
    static method_33: () => void = method_4931;

    // 822 obf: bootstrap.sd._hzs
    static method_3517(
        arg0:
            | ((arg0: {
                  // 822 obf: bootstrap._bwq
                  field_3102: number;
                  // 822 obf: bootstrap._bwr
                  field_970: unknown;
              }) => void)
            | null
    ): void {
        FriendChatManager.#field_6339 = arg0;
    }

    // 822 obf: bootstrap.sd._hzu
    static method_3406(arg0: {
        // 822 obf: bootstrap._bwq
        field_3102: number;
        // 822 obf: bootstrap._bwr
        field_970: string;
    }): void {
        if (FriendChatManager.#field_6339 !== null) {
            FriendChatManager.#field_6339(arg0);
        }
    }

    // 822 obf: bootstrap.sd._hzw
    static method_3518(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6340 = arg0;
    }

    // 822 obf: bootstrap.sd._hzy
    static method_3407(arg0: unknown): void {
        if (FriendChatManager.#field_6340 !== null) {
            FriendChatManager.#field_6340(arg0);
        }
    }

    // 822 obf: bootstrap.sd._iaa
    static method_3519(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6341 = arg0;
    }

    // 822 obf: bootstrap.sd._iab
    static method_3408(arg0: unknown): void {
        if (FriendChatManager.#field_6341 !== null) {
            FriendChatManager.#field_6341(arg0);
        }
    }

    // 822 obf: bootstrap.sd._iad
    static method_3520(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6342 = arg0;
    }

    // 822 obf: bootstrap.sd._iaf
    static method_3409(arg0: unknown): void {
        if (FriendChatManager.#field_6342 !== null) {
            FriendChatManager.#field_6342(arg0);
        }
    }

    // 822 obf: bootstrap.sd._iah
    static method_3521(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6343 = arg0;
    }

    // 822 obf: bootstrap.sd._iai
    static method_3410(arg0: unknown): void {
        if (FriendChatManager.#field_6343 !== null) {
            FriendChatManager.#field_6343(arg0);
        }
    }

    // 822 obf: bootstrap.sd._iaj
    // 822 obf: bootstrap.sd.A
    static method_3522(arg0?: string): void {
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3406({
                field_3102: FriendChatReply.field_3618.id,
                field_970: LocalisedText.field_2432[field_6328.clientParameters.field_2564.value.id]
            });
            return;
        }
        const var1 = field_6328.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_1973);
        var2.packet.method_119((Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(arg0));
        var2.packet.method_825(arg0);
        var1.method_2088(var2);
    }

    // 822 obf: bootstrap.sd._ial
    // 822 obf: bootstrap.sd.z
    static method_3523(arg0?: string): void {
        if (!FriendChatManager.#method_4930()) {
            FriendChatManager.method_3409({
                field_3102: FriendChatReply.field_3629.id,
                field_970: LocalisedText.field_2448[field_6328.clientParameters.field_2564.value.id]
            });
            return;
        }
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3409({
                field_3102: FriendChatReply.field_2448.id,
                field_970: LocalisedText.field_2448[field_6328.clientParameters.field_2564.value.id]
            });
            return;
        }
        const var1 = field_6328.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_1974);
        var2.packet.method_119((Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(arg0));
        var2.packet.method_825(arg0);
        var1.method_2088(var2);
    }

    // 822 obf: bootstrap.sd._iam
    // 822 obf: bootstrap.sd.y
    static method_3524(): void {
        const var1 = field_6328.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_1973);
        var2.packet.method_119(0);
        var1.method_2088(var2);
    }

    // 822 obf: bootstrap.sd.v
    static readonly #method_4930 = FriendChatManager.method_3516;

    // 822 obf: bootstrap.sd.k
    static #field_6339:
        | ((arg0: {
              // 822 obf: bootstrap._bwq
              field_3102: number;
              // 822 obf: bootstrap._bwr
              field_970: unknown;
          }) => void)
        | null = null;

    // 822 obf: bootstrap.sd.a
    static #field_6340: ((arg0: unknown) => void) | null = null;

    // 822 obf: bootstrap.sd.n
    static #field_6341: ((arg0: unknown) => void) | null = null;

    // 822 obf: bootstrap.sd.i
    static #field_6342: ((arg0: unknown) => void) | null = null;

    // 822 obf: bootstrap.sd.e
    static #field_6343: ((arg0: unknown) => void) | null = null;
}

// 822 obf: bootstrap.sd.c
const method_4932 = (
    arg0: {
        // 822 obf: bootstrap._jbw
        method_841: () => string;

        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._jap
        method_131: () => number;

        // 822 obf: bootstrap._jar
        method_116: () => number;
    },
    arg1: number
) => {
    field_6328.field_3103.method_3118();
    if (arg1 === 0) {
        method_4931();
        return;
    }
    field_6332 = arg0.method_841();
    if (arg0.g1() === 1) {
        arg0.method_841();
    }
    field_6331 = arg0.method_841();
    field_6334 = arg0.method_131();
    const var1 = arg0.g1();
    if (var1 === 255) {
        return;
    }
    field_6336 = var1;
    field_6335 = [];
    for (let var2 = 0; var2 < field_6336; var2++) {
        const var3 = arg0.method_841();
        if (arg0.g1() == 1) {
            arg0.method_841();
        }
        const var4 = arg0.method_116();
        const var5 = arg0.method_131();
        const var6 = arg0.method_841();
        field_6335[var2] = new class_29(var3, var4, var5, var6);
        if (var3 === field_6328.method_1809().getDisplayName()) {
            field_6333 = var5;
        }
    }
    (
        field_6335.sort as ((
            arg0: (
                arg0: { method_3508: () => { localeCompare: (arg0: unknown) => unknown } },
                arg1: { method_3508: () => unknown }
            ) => unknown
        ) => class_29[]) &
            typeof field_6335.sort
    )((arg0, arg1) => {
        return arg0.method_3508().localeCompare(arg1.method_3508());
    });
    if (field_6337 !== null) {
        field_6337();
    }
};
// 822 obf: bootstrap.tk._flc._bdy
class_137.field_2220.method_2159 = method_4932;

// 822 obf: bootstrap.sd.u
const method_4933 = (
    arg0: {
        // 822 obf: bootstrap._jbw
        method_841: () => string;

        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._jap
        method_131: () => number;

        // 822 obf: bootstrap._jar
        method_116: () => number;
    },
    arg1?: unknown
) => {
    field_6328.field_3103.method_3118();
    const var1 = arg0.method_841();
    if (arg0.g1() === 1) {
        arg0.method_841();
    }
    const var2 = arg0.method_116();
    const var3 = arg0.method_131();
    let var4 = false;
    if (var3 === -128) {
        var4 = true;
    }
    if (var4) {
        if (field_6336 === 0) {
            return;
        }
        let var5: number;
        for (var5 = 0; var5 < field_6336; var5++) {
            if (field_6335![var5].getDisplayName() === var1 && field_6335![var5].method_1634() === var2) {
                break;
            }
        }
        if (var5 < field_6336) {
            field_6335!.splice(var5, 1);
            field_6336--;
        }
        if (field_6337 !== null) {
            field_6337();
        }
    } else {
        const var6 = arg0.method_841();
        const var7 = new class_29(var1, var2, var3, var6);
        if (var1 === field_6328.method_1809().getDisplayName()) {
            field_6333 = var3;
        }
        if (field_6336 === 0) {
            if (field_6335 === undefined) {
                field_6335 = [];
            }
            field_6335[0] = var7;
            field_6336 = 1;
        } else {
            let var8: number;
            for (var8 = 0; var8 < field_6336; var8++) {
                const var9 = (field_6335![var8].method_3508() as { localeCompare: (arg0: unknown) => number }).localeCompare(
                    var7.method_3508()
                );
                if (var9 === 0) {
                    field_6335![var8] = var7;
                    if (field_6337 !== null) {
                        field_6337();
                    }
                    return;
                } else if (var9 > 0) {
                    break;
                }
            }
            if (field_6336 >= field_6330) {
                return;
            }
            field_6335!.splice(var8, 0, var7);
            field_6336++;
        }
        if (field_6337 !== null) {
            field_6337();
        }
    }
};
// 822 obf: bootstrap.tk._fld._bdy
class_137.field_2221.method_2159 = method_4933;
