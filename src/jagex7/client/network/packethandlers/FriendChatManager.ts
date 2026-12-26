import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { TransmissionManager } from '../TransmissionManager';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { class_105 } from '../../../unidentified/class_105';
import { FriendChatReply } from '../../chat/FriendChatReply';

// 831 obf: bootstrap.beg.r
let field_6887: {
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;

    // 831 obf: bootstrap._clb
    method_1810: () => { getDisplayName: () => unknown };
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => ServerConnection;
    };
};
// 831 obf: bootstrap.beg.e
const field_6888 = false;
// 831 obf: bootstrap.beg.q
const field_6889 = 100;

// 831 obf: bootstrap.beg.z
let field_6890: string | undefined;

// 831 obf: bootstrap.beg.A
let field_6891: string | undefined;

// 831 obf: bootstrap.beg.b
let field_6892: number;

// 831 obf: bootstrap.beg.v
let field_6893: number;

// 831 obf: bootstrap.beg.j
let field_6894: class_105[] | undefined;

// 831 obf: bootstrap.beg.h
let field_6895 = 0;

// 831 obf: bootstrap.beg.B
let field_6896: (() => void) | null = null;

// 831 obf: bootstrap.beg.x
const method_5208 = (): void => {
    field_6890 = undefined;
    field_6891 = undefined;
    field_6895 = 0;
    field_6894 = undefined;
};

// 831 obf: bootstrap.beg.s
// 831 obf: bootstrap.beg
export class FriendChatManager {
    private constructor() {}

    // 831 obf: bootstrap.beg._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;

        // 831 obf: bootstrap._clb
        method_1810: () => { getDisplayName: () => unknown };
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2699: { value: { id: number } } };
        // 831 obf: bootstrap._cms
        field_3318: {
            method_2754: () => ServerConnection;
        };
    }): void {
        field_6887 = arg0;
    }

    // 831 obf: bootstrap.beg._iew
    static method_3625(): string | undefined {
        return field_6890;
    }

    // 831 obf: bootstrap.beg._iey
    static method_3626(): string | undefined {
        return field_6891;
    }

    // 831 obf: bootstrap.beg._iez
    static method_3627(): number {
        return field_6892;
    }

    // 831 obf: bootstrap.beg._ifa
    static method_3628(): number {
        return field_6893;
    }

    // 831 obf: bootstrap.beg._ifc
    static method_2363(): class_105[] | undefined {
        return field_6894;
    }

    // 831 obf: bootstrap.beg._ife
    static method_2362(): number {
        return field_6895;
    }

    // 831 obf: bootstrap.beg._ifg
    static method_3962(arg0: (() => void) | null): void {
        field_6896 = arg0;
    }

    // 831 obf: bootstrap.beg._ifi
    static method_2361(): boolean {
        return field_6890 !== undefined;
    }

    // 831 obf: bootstrap.beg._bfn
    static method_154: () => void = method_5208;

    // 831 obf: bootstrap.beg._ifj
    static method_3963(
        arg0:
            | ((arg0: {
                  // 831 obf: bootstrap._bxj
                  field_3317: number;
                  // 831 obf: bootstrap._bxl
                  field_387: unknown;
              }) => void)
            | null
    ): void {
        FriendChatManager.#field_6897 = arg0;
    }

    // 831 obf: bootstrap.beg._ifl
    static method_3810(arg0: {
        // 831 obf: bootstrap._bxj
        field_3317: number;
        // 831 obf: bootstrap._bxl
        field_387: string;
    }): void {
        if (FriendChatManager.#field_6897 !== null) {
            FriendChatManager.#field_6897(arg0);
        }
    }

    // 831 obf: bootstrap.beg._ifn
    static method_3964(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6898 = arg0;
    }

    // 831 obf: bootstrap.beg._ifo
    static method_3811(arg0: unknown): void {
        if (FriendChatManager.#field_6898 !== null) {
            FriendChatManager.#field_6898(arg0);
        }
    }

    // 831 obf: bootstrap.beg._ifp
    static method_3965(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6899 = arg0;
    }

    // 831 obf: bootstrap.beg._ifr
    static method_3812(arg0: unknown): void {
        if (FriendChatManager.#field_6899 !== null) {
            FriendChatManager.#field_6899(arg0);
        }
    }

    // 831 obf: bootstrap.beg._ifs
    static method_3966(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6900 = arg0;
    }

    // 831 obf: bootstrap.beg._ift
    static method_3813(arg0: unknown): void {
        if (FriendChatManager.#field_6900 !== null) {
            FriendChatManager.#field_6900(arg0);
        }
    }

    // 831 obf: bootstrap.beg._ifu
    static method_3967(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6901 = arg0;
    }

    // 831 obf: bootstrap.beg._ifv
    static method_3814(arg0: unknown): void {
        if (FriendChatManager.#field_6901 !== null) {
            FriendChatManager.#field_6901(arg0);
        }
    }

    // 831 obf: bootstrap.beg._ifx
    // 831 obf: bootstrap.beg.n
    static method_3630(arg0?: string): void {
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3810({
                field_3317: FriendChatReply.field_3395.id,
                field_387: LocalisedText.field_2575[field_6887.clientParameters.field_2699.value.id]
            });
            return;
        }
        const var1 = field_6887.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3268);
        var2.packet.method_210((Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(arg0));
        var2.packet.method_221(arg0);
        var1.method_2385(var2);
    }

    // 831 obf: bootstrap.beg._ify
    // 831 obf: bootstrap.beg.m
    static method_3631(arg0?: string): void {
        if (!FriendChatManager.#method_5207()) {
            FriendChatManager.method_3813({
                field_3317: FriendChatReply.field_3406.id,
                field_387: LocalisedText.field_2591[field_6887.clientParameters.field_2699.value.id]
            });
            return;
        }
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3813({
                field_3317: FriendChatReply.field_2591.id,
                field_387: LocalisedText.field_2591[field_6887.clientParameters.field_2699.value.id]
            });
            return;
        }
        const var1 = field_6887.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3269);
        var2.packet.method_210((Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(arg0));
        var2.packet.method_221(arg0);
        var1.method_2385(var2);
    }

    // 831 obf: bootstrap.beg._iga
    // 831 obf: bootstrap.beg.g
    static method_3632(): void {
        const var1 = field_6887.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3268);
        var2.packet.method_210(0);
        var1.method_2385(var2);
    }

    // 831 obf: bootstrap.beg.t
    static readonly #method_5207 = FriendChatManager.method_2361;

    // 831 obf: bootstrap.beg.k
    static #field_6897:
        | ((arg0: {
              // 831 obf: bootstrap._bxj
              field_3317: number;
              // 831 obf: bootstrap._bxl
              field_387: unknown;
          }) => void)
        | null = null;

    // 831 obf: bootstrap.beg.a
    static #field_6898: ((arg0: unknown) => void) | null = null;

    // 831 obf: bootstrap.beg.o
    static #field_6899: ((arg0: unknown) => void) | null = null;

    // 831 obf: bootstrap.beg.i
    static #field_6900: ((arg0: unknown) => void) | null = null;

    // 831 obf: bootstrap.beg.d
    static #field_6901: ((arg0: unknown) => void) | null = null;
}

// 831 obf: bootstrap.beg.c
const method_5209 = (
    arg0: {
        // 831 obf: bootstrap._jhn
        method_241: () => string;

        // 831 obf: bootstrap._jgn
        g1: () => number;

        // 831 obf: bootstrap._jgo
        method_225: () => number;

        // 831 obf: bootstrap._jgp
        method_226: () => number;
    },
    arg1: number
) => {
    field_6887.field_2485.method_3831();
    if (arg1 === 0) {
        method_5208();
        return;
    }
    field_6891 = arg0.method_241();
    if (arg0.g1() === 1) {
        arg0.method_241();
    }
    field_6890 = arg0.method_241();
    field_6893 = arg0.method_225();
    const var1 = arg0.g1();
    if (var1 === 255) {
        return;
    }
    field_6895 = var1;
    field_6894 = [];
    for (let var2 = 0; var2 < field_6895; var2++) {
        const var3 = arg0.method_241();
        if (arg0.g1() == 1) {
            arg0.method_241();
        }
        const var4 = arg0.method_226();
        const var5 = arg0.method_225();
        const var6 = arg0.method_241();
        field_6894[var2] = new class_105(var3, var4, var5, var6);
        if (var3 === field_6887.method_1810().getDisplayName()) {
            field_6892 = var5;
        }
    }
    (
        field_6894.sort as ((
            arg0: (
                arg0: { method_3961: () => { localeCompare: (arg0: unknown) => unknown } },
                arg1: { method_3961: () => unknown }
            ) => unknown
        ) => class_105[]) &
            typeof field_6894.sort
    )((arg0, arg1) => {
        return arg0.method_3961().localeCompare(arg1.method_3961());
    });
    if (field_6896 !== null) {
        field_6896();
    }
};
// 831 obf: bootstrap.cbl._flo._bel
ServerProt.field_147.handler = method_5209;

// 831 obf: bootstrap.beg.y
const method_5210 = (
    arg0: {
        // 831 obf: bootstrap._jhn
        method_241: () => string;

        // 831 obf: bootstrap._jgn
        g1: () => number;

        // 831 obf: bootstrap._jgo
        method_225: () => number;

        // 831 obf: bootstrap._jgp
        method_226: () => number;
    },
    arg1?: unknown
) => {
    field_6887.field_2485.method_3831();
    const var1 = arg0.method_241();
    if (arg0.g1() === 1) {
        arg0.method_241();
    }
    const var2 = arg0.method_226();
    const var3 = arg0.method_225();
    let var4 = false;
    if (var3 === -128) {
        var4 = true;
    }
    if (var4) {
        if (field_6895 === 0) {
            return;
        }
        let var5: number;
        for (var5 = 0; var5 < field_6895; var5++) {
            if (field_6894![var5].getDisplayName() === var1 && field_6894![var5].method_1641() === var2) {
                break;
            }
        }
        if (var5 < field_6895) {
            field_6894!.splice(var5, 1);
            field_6895--;
        }
        if (field_6896 !== null) {
            field_6896();
        }
    } else {
        const var6 = arg0.method_241();
        const var7 = new class_105(var1, var2, var3, var6);
        if (var1 === field_6887.method_1810().getDisplayName()) {
            field_6892 = var3;
        }
        if (field_6895 === 0) {
            if (field_6894 === undefined) {
                field_6894 = [];
            }
            field_6894[0] = var7;
            field_6895 = 1;
        } else {
            let var8: number;
            for (var8 = 0; var8 < field_6895; var8++) {
                const var9 = (field_6894![var8].method_3961() as { localeCompare: (arg0: unknown) => number }).localeCompare(
                    var7.method_3961()
                );
                if (var9 === 0) {
                    field_6894![var8] = var7;
                    if (field_6896 !== null) {
                        field_6896();
                    }
                    return;
                } else if (var9 > 0) {
                    break;
                }
            }
            if (field_6895 >= field_6889) {
                return;
            }
            field_6894!.splice(var8, 0, var7);
            field_6895++;
        }
        if (field_6896 !== null) {
            field_6896();
        }
    }
};
// 831 obf: bootstrap.cbl._flq._bel
ServerProt.field_148.handler = method_5210;
