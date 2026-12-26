import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { TransmissionManager } from '../TransmissionManager';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { class_96 } from '../../../unidentified/class_96';
import { FriendChatReply } from '../../chat/FriendChatReply';

// 855 obf: bootstrap.mb.s
let field_7010: {
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;

    // 855 obf: bootstrap._cka
    method_1149: () => { getDisplayName: () => unknown };
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };
};
// 855 obf: bootstrap.mb.e
const field_7011 = false;
// 855 obf: bootstrap.mb.r
const field_7012 = 100;

// 855 obf: bootstrap.mb.y
let field_7013: string | undefined;

// 855 obf: bootstrap.mb.A
let field_7014: string | undefined;

// 855 obf: bootstrap.mb.b
let field_7015: number;

// 855 obf: bootstrap.mb.v
let field_7016: number;

// 855 obf: bootstrap.mb.i
let field_7017: class_96[] | undefined;

// 855 obf: bootstrap.mb.g
let field_7018 = 0;

// 855 obf: bootstrap.mb.B
let field_7019: (() => void) | null = null;

// 855 obf: bootstrap.mb.m
const method_5403 = (): void => {
    field_7013 = undefined;
    field_7014 = undefined;
    field_7018 = 0;
    field_7017 = undefined;
};

// 855 obf: bootstrap.mb.t
// 855 obf: bootstrap.mb
export class FriendChatManager {
    private constructor() {}

    // 855 obf: bootstrap.mb._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;

        // 855 obf: bootstrap._cka
        method_1149: () => { getDisplayName: () => unknown };
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_1633: { value: { id: number } } };
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1256: () => ServerConnection;
        };
    }): void {
        field_7010 = arg0;
    }

    // 855 obf: bootstrap.mb._icy
    static method_3671(): string | undefined {
        return field_7013;
    }

    // 855 obf: bootstrap.mb._ida
    static method_3672(): string | undefined {
        return field_7014;
    }

    // 855 obf: bootstrap.mb._idc
    static method_3673(): number {
        return field_7015;
    }

    // 855 obf: bootstrap.mb._ide
    static method_3674(): number {
        return field_7016;
    }

    // 855 obf: bootstrap.mb._idg
    static method_3675(): class_96[] | undefined {
        return field_7017;
    }

    // 855 obf: bootstrap.mb._idi
    static method_3506(): number {
        return field_7018;
    }

    // 855 obf: bootstrap.mb._idj
    static method_4013(arg0: (() => void) | null): void {
        field_7019 = arg0;
    }

    // 855 obf: bootstrap.mb._idm
    static method_3677(): boolean {
        return field_7013 !== undefined;
    }

    // 855 obf: bootstrap.mb._bel
    static method_380: () => void = method_5403;

    // 855 obf: bootstrap.mb._idn
    static method_4014(
        arg0:
            | ((arg0: {
                  // 855 obf: bootstrap._bwi
                  field_3586: number;
                  // 855 obf: bootstrap._bwk
                  field_581: unknown;
              }) => void)
            | null
    ): void {
        FriendChatManager.#field_7020 = arg0;
    }

    // 855 obf: bootstrap.mb._idp
    static method_3645(arg0: {
        // 855 obf: bootstrap._bwi
        field_3586: number;
        // 855 obf: bootstrap._bwk
        field_581: string;
    }): void {
        if (FriendChatManager.#field_7020 !== null) {
            FriendChatManager.#field_7020(arg0);
        }
    }

    // 855 obf: bootstrap.mb._idq
    static method_4015(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_7021 = arg0;
    }

    // 855 obf: bootstrap.mb._idr
    static method_3646(arg0: unknown): void {
        if (FriendChatManager.#field_7021 !== null) {
            FriendChatManager.#field_7021(arg0);
        }
    }

    // 855 obf: bootstrap.mb._idt
    static method_3514(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_7022 = arg0;
    }

    // 855 obf: bootstrap.mb._idu
    static method_3515(arg0: unknown): void {
        if (FriendChatManager.#field_7022 !== null) {
            FriendChatManager.#field_7022(arg0);
        }
    }

    // 855 obf: bootstrap.mb._idw
    static method_4016(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_7023 = arg0;
    }

    // 855 obf: bootstrap.mb._idy
    static method_3647(arg0: unknown): void {
        if (FriendChatManager.#field_7023 !== null) {
            FriendChatManager.#field_7023(arg0);
        }
    }

    // 855 obf: bootstrap.mb._idz
    static method_4017(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_7024 = arg0;
    }

    // 855 obf: bootstrap.mb._iea
    static method_3648(arg0: unknown): void {
        if (FriendChatManager.#field_7024 !== null) {
            FriendChatManager.#field_7024(arg0);
        }
    }

    // 855 obf: bootstrap.mb._ieb
    // 855 obf: bootstrap.mb.q
    static method_3678(arg0?: string): void {
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3645({
                field_3586: FriendChatReply.field_4069.id,
                field_581: LocalisedText.field_1206[field_7010.clientParameters.field_1633.value.id]
            });
            return;
        }
        const var1 = field_7010.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1504);
        var2.packet.method_179((Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(arg0));
        var2.packet.method_643(arg0);
        var1.method_1156(var2);
    }

    // 855 obf: bootstrap.mb._iec
    // 855 obf: bootstrap.mb.o
    static method_3679(arg0?: string): void {
        if (!FriendChatManager.#method_5402()) {
            FriendChatManager.method_3647({
                field_3586: FriendChatReply.field_4080.id,
                field_581: LocalisedText.field_1222[field_7010.clientParameters.field_1633.value.id]
            });
            return;
        }
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3647({
                field_3586: FriendChatReply.field_1222.id,
                field_581: LocalisedText.field_1222[field_7010.clientParameters.field_1633.value.id]
            });
            return;
        }
        const var1 = field_7010.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1505);
        var2.packet.method_179((Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(arg0));
        var2.packet.method_643(arg0);
        var1.method_1156(var2);
    }

    // 855 obf: bootstrap.mb._iee
    // 855 obf: bootstrap.mb.n
    static method_3680(): void {
        const var1 = field_7010.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1504);
        var2.packet.method_179(0);
        var1.method_1156(var2);
    }

    // 855 obf: bootstrap.mb.z
    static readonly #method_5402 = FriendChatManager.method_3677;

    // 855 obf: bootstrap.mb.j
    static #field_7020:
        | ((arg0: {
              // 855 obf: bootstrap._bwi
              field_3586: number;
              // 855 obf: bootstrap._bwk
              field_581: unknown;
          }) => void)
        | null = null;

    // 855 obf: bootstrap.mb.a
    static #field_7021: ((arg0: unknown) => void) | null = null;

    // 855 obf: bootstrap.mb.k
    static #field_7022: ((arg0: unknown) => void) | null = null;

    // 855 obf: bootstrap.mb.h
    static #field_7023: ((arg0: unknown) => void) | null = null;

    // 855 obf: bootstrap.mb.d
    static #field_7024: ((arg0: unknown) => void) | null = null;
}

// 855 obf: bootstrap.mb.c
const method_5404 = (
    arg0: {
        // 855 obf: bootstrap._jfk
        method_661: () => string;

        // 855 obf: bootstrap._jeg
        g1: () => number;

        // 855 obf: bootstrap._jeh
        method_145: () => number;

        // 855 obf: bootstrap._jei
        method_142: () => number;
    },
    arg1: number
) => {
    field_7010.field_2489.method_3285();
    if (arg1 === 0) {
        method_5403();
        return;
    }
    field_7014 = arg0.method_661();
    if (arg0.g1() === 1) {
        arg0.method_661();
    }
    field_7013 = arg0.method_661();
    field_7016 = arg0.method_145();
    const var1 = arg0.g1();
    if (var1 === 255) {
        return;
    }
    field_7018 = var1;
    field_7017 = [];
    for (let var2 = 0; var2 < field_7018; var2++) {
        const var3 = arg0.method_661();
        if (arg0.g1() == 1) {
            arg0.method_661();
        }
        const var4 = arg0.method_142();
        const var5 = arg0.method_145();
        const var6 = arg0.method_661();
        field_7017[var2] = new class_96(var3, var4, var5, var6);
        if (var3 === field_7010.method_1149().getDisplayName()) {
            field_7015 = var5;
        }
    }
    (
        field_7017.sort as ((
            arg0: (
                arg0: { method_4012: () => { localeCompare: (arg0: unknown) => unknown } },
                arg1: { method_4012: () => unknown }
            ) => unknown
        ) => class_96[]) &
            typeof field_7017.sort
    )((arg0, arg1) => {
        return arg0.method_4012().localeCompare(arg1.method_4012());
    });
    if (field_7019 !== null) {
        field_7019();
    }
};
// 855 obf: bootstrap.zs._fht._bdo
ServerProt.field_2539.handler = method_5404;

// 855 obf: bootstrap.mb.x
const method_5405 = (
    arg0: {
        // 855 obf: bootstrap._jfk
        method_661: () => string;

        // 855 obf: bootstrap._jeg
        g1: () => number;

        // 855 obf: bootstrap._jeh
        method_145: () => number;

        // 855 obf: bootstrap._jei
        method_142: () => number;
    },
    arg1?: unknown
) => {
    field_7010.field_2489.method_3285();
    const var1 = arg0.method_661();
    if (arg0.g1() === 1) {
        arg0.method_661();
    }
    const var2 = arg0.method_142();
    const var3 = arg0.method_145();
    let var4 = false;
    if (var3 === -128) {
        var4 = true;
    }
    if (var4) {
        if (field_7018 === 0) {
            return;
        }
        let var5: number;
        for (var5 = 0; var5 < field_7018; var5++) {
            if (field_7017![var5].getDisplayName() === var1 && field_7017![var5].method_1814() === var2) {
                break;
            }
        }
        if (var5 < field_7018) {
            field_7017!.splice(var5, 1);
            field_7018--;
        }
        if (field_7019 !== null) {
            field_7019();
        }
    } else {
        const var6 = arg0.method_661();
        const var7 = new class_96(var1, var2, var3, var6);
        if (var1 === field_7010.method_1149().getDisplayName()) {
            field_7015 = var3;
        }
        if (field_7018 === 0) {
            if (field_7017 === undefined) {
                field_7017 = [];
            }
            field_7017[0] = var7;
            field_7018 = 1;
        } else {
            let var8: number;
            for (var8 = 0; var8 < field_7018; var8++) {
                const var9 = (field_7017![var8].method_4012() as { localeCompare: (arg0: unknown) => number }).localeCompare(
                    var7.method_4012()
                );
                if (var9 === 0) {
                    field_7017![var8] = var7;
                    if (field_7019 !== null) {
                        field_7019();
                    }
                    return;
                } else if (var9 > 0) {
                    break;
                }
            }
            if (field_7018 >= field_7012) {
                return;
            }
            field_7017!.splice(var8, 0, var7);
            field_7018++;
        }
        if (field_7019 !== null) {
            field_7019();
        }
    }
};
// 855 obf: bootstrap.zs._fhv._bdo
ServerProt.field_2540.handler = method_5405;
