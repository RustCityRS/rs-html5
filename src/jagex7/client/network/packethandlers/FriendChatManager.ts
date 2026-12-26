import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { TransmissionManager } from '../TransmissionManager';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { class_28 } from '../../../unidentified/class_28';
import { FriendChatReply } from '../../chat/FriendChatReply';

// 854 obf: bootstrap.hk.q
let field_6936: {
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;

    // 854 obf: bootstrap._ckq
    method_2311: () => { getDisplayName: () => unknown };
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };
};
// 854 obf: bootstrap.hk.g
const field_6937 = false;
// 854 obf: bootstrap.hk.o
const field_6938 = 100;

// 854 obf: bootstrap.hk.z
let field_6939: string | undefined;

// 854 obf: bootstrap.hk.A
let field_6940: string | undefined;

// 854 obf: bootstrap.hk.b
let field_6941: number;

// 854 obf: bootstrap.hk.t
let field_6942: number;

// 854 obf: bootstrap.hk.j
let field_6943: class_28[] | undefined;

// 854 obf: bootstrap.hk.h
let field_6944 = 0;

// 854 obf: bootstrap.hk.B
let field_6945: (() => void) | null = null;

// 854 obf: bootstrap.hk.m
const method_5342 = (): void => {
    field_6939 = undefined;
    field_6940 = undefined;
    field_6944 = 0;
    field_6943 = undefined;
};

// 854 obf: bootstrap.hk.r
// 854 obf: bootstrap.hk
export class FriendChatManager {
    private constructor() {}

    // 854 obf: bootstrap.hk._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;

        // 854 obf: bootstrap._ckq
        method_2311: () => { getDisplayName: () => unknown };
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2597: { value: { id: number } } };
        // 854 obf: bootstrap._cmn
        field_3052: {
            getConnection: () => ServerConnection;
        };
    }): void {
        field_6936 = arg0;
    }

    // 854 obf: bootstrap.hk._icr
    static method_3575(): string | undefined {
        return field_6939;
    }

    // 854 obf: bootstrap.hk._ics
    static method_3576(): string | undefined {
        return field_6940;
    }

    // 854 obf: bootstrap.hk._ict
    static method_3577(): number {
        return field_6941;
    }

    // 854 obf: bootstrap.hk._icv
    static method_3578(): number {
        return field_6942;
    }

    // 854 obf: bootstrap.hk._icx
    static method_2786(): class_28[] | undefined {
        return field_6943;
    }

    // 854 obf: bootstrap.hk._icz
    static method_2785(): number {
        return field_6944;
    }

    // 854 obf: bootstrap.hk._idb
    static method_3999(arg0: (() => void) | null): void {
        field_6945 = arg0;
    }

    // 854 obf: bootstrap.hk._idc
    static method_2784(): boolean {
        return field_6939 !== undefined;
    }

    // 854 obf: bootstrap.hk._beq
    static method_64: () => void = method_5342;

    // 854 obf: bootstrap.hk._ide
    static method_4000(
        arg0:
            | ((arg0: {
                  // 854 obf: bootstrap._bwq
                  field_3622: number;
                  // 854 obf: bootstrap._bws
                  field_1098: unknown;
              }) => void)
            | null
    ): void {
        FriendChatManager.#field_6946 = arg0;
    }

    // 854 obf: bootstrap.hk._idg
    static method_3961(arg0: {
        // 854 obf: bootstrap._bwq
        field_3622: number;
        // 854 obf: bootstrap._bws
        field_1098: string;
    }): void {
        if (FriendChatManager.#field_6946 !== null) {
            FriendChatManager.#field_6946(arg0);
        }
    }

    // 854 obf: bootstrap.hk._idh
    static method_4001(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6947 = arg0;
    }

    // 854 obf: bootstrap.hk._idi
    static method_3962(arg0: unknown): void {
        if (FriendChatManager.#field_6947 !== null) {
            FriendChatManager.#field_6947(arg0);
        }
    }

    // 854 obf: bootstrap.hk._idj
    static method_4002(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6948 = arg0;
    }

    // 854 obf: bootstrap.hk._idl
    static method_3963(arg0: unknown): void {
        if (FriendChatManager.#field_6948 !== null) {
            FriendChatManager.#field_6948(arg0);
        }
    }

    // 854 obf: bootstrap.hk._idn
    static method_4003(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6949 = arg0;
    }

    // 854 obf: bootstrap.hk._idp
    static method_3964(arg0: unknown): void {
        if (FriendChatManager.#field_6949 !== null) {
            FriendChatManager.#field_6949(arg0);
        }
    }

    // 854 obf: bootstrap.hk._idq
    static method_4004(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6950 = arg0;
    }

    // 854 obf: bootstrap.hk._idr
    static method_3965(arg0: unknown): void {
        if (FriendChatManager.#field_6950 !== null) {
            FriendChatManager.#field_6950(arg0);
        }
    }

    // 854 obf: bootstrap.hk._idt
    // 854 obf: bootstrap.hk.y
    static method_3580(arg0?: string): void {
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3961({
                field_3622: FriendChatReply.field_4176.id,
                field_1098: LocalisedText.field_2087[field_6936.clientParameters.field_2597.value.id]
            });
            return;
        }
        const var1 = field_6936.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_3002);
        var2.packet.method_149((Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(arg0));
        var2.packet.method_159(arg0);
        var1.method_2436(var2);
    }

    // 854 obf: bootstrap.hk._idu
    // 854 obf: bootstrap.hk.v
    static method_3581(arg0?: string): void {
        if (!FriendChatManager.#method_5341()) {
            FriendChatManager.method_3964({
                field_3622: FriendChatReply.field_4187.id,
                field_1098: LocalisedText.field_2103[field_6936.clientParameters.field_2597.value.id]
            });
            return;
        }
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3964({
                field_3622: FriendChatReply.field_2103.id,
                field_1098: LocalisedText.field_2103[field_6936.clientParameters.field_2597.value.id]
            });
            return;
        }
        const var1 = field_6936.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_3003);
        var2.packet.method_149((Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(arg0));
        var2.packet.method_159(arg0);
        var1.method_2436(var2);
    }

    // 854 obf: bootstrap.hk._idv
    // 854 obf: bootstrap.hk.u
    static method_3582(): void {
        const var1 = field_6936.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_3002);
        var2.packet.method_149(0);
        var1.method_2436(var2);
    }

    // 854 obf: bootstrap.hk.e
    static readonly #method_5341 = FriendChatManager.method_2784;

    // 854 obf: bootstrap.hk.k
    static #field_6946:
        | ((arg0: {
              // 854 obf: bootstrap._bwq
              field_3622: number;
              // 854 obf: bootstrap._bws
              field_1098: unknown;
          }) => void)
        | null = null;

    // 854 obf: bootstrap.hk.a
    static #field_6947: ((arg0: unknown) => void) | null = null;

    // 854 obf: bootstrap.hk.n
    static #field_6948: ((arg0: unknown) => void) | null = null;

    // 854 obf: bootstrap.hk.i
    static #field_6949: ((arg0: unknown) => void) | null = null;

    // 854 obf: bootstrap.hk.d
    static #field_6950: ((arg0: unknown) => void) | null = null;
}

// 854 obf: bootstrap.hk.c
const method_5343 = (
    arg0: {
        // 854 obf: bootstrap._jfj
        method_111: () => string;

        // 854 obf: bootstrap._jef
        g1: () => number;

        // 854 obf: bootstrap._jeg
        method_113: () => number;

        // 854 obf: bootstrap._jeh
        method_112: () => number;
    },
    arg1: number
) => {
    field_6936.field_3351.method_3354();
    if (arg1 === 0) {
        method_5342();
        return;
    }
    field_6940 = arg0.method_111();
    if (arg0.g1() === 1) {
        arg0.method_111();
    }
    field_6939 = arg0.method_111();
    field_6942 = arg0.method_113();
    const var1 = arg0.g1();
    if (var1 === 255) {
        return;
    }
    field_6944 = var1;
    field_6943 = [];
    for (let var2 = 0; var2 < field_6944; var2++) {
        const var3 = arg0.method_111();
        if (arg0.g1() == 1) {
            arg0.method_111();
        }
        const var4 = arg0.method_112();
        const var5 = arg0.method_113();
        const var6 = arg0.method_111();
        field_6943[var2] = new class_28(var3, var4, var5, var6);
        if (var3 === field_6936.method_2311().getDisplayName()) {
            field_6941 = var5;
        }
    }
    (
        field_6943.sort as ((
            arg0: (
                arg0: { method_3983: () => { localeCompare: (arg0: unknown) => unknown } },
                arg1: { method_3983: () => unknown }
            ) => unknown
        ) => class_28[]) &
            typeof field_6943.sort
    )((arg0, arg1) => {
        return arg0.method_3983().localeCompare(arg1.method_3983());
    });
    if (field_6945 !== null) {
        field_6945();
    }
};
// 854 obf: bootstrap.vu._fim._bds
ServerProt.field_2430.handler = method_5343;

// 854 obf: bootstrap.hk.x
const method_5344 = (
    arg0: {
        // 854 obf: bootstrap._jfj
        method_111: () => string;

        // 854 obf: bootstrap._jef
        g1: () => number;

        // 854 obf: bootstrap._jeg
        method_113: () => number;

        // 854 obf: bootstrap._jeh
        method_112: () => number;
    },
    arg1?: unknown
) => {
    field_6936.field_3351.method_3354();
    const var1 = arg0.method_111();
    if (arg0.g1() === 1) {
        arg0.method_111();
    }
    const var2 = arg0.method_112();
    const var3 = arg0.method_113();
    let var4 = false;
    if (var3 === -128) {
        var4 = true;
    }
    if (var4) {
        if (field_6944 === 0) {
            return;
        }
        let var5: number;
        for (var5 = 0; var5 < field_6944; var5++) {
            if (field_6943![var5].getDisplayName() === var1 && field_6943![var5].method_1450() === var2) {
                break;
            }
        }
        if (var5 < field_6944) {
            field_6943!.splice(var5, 1);
            field_6944--;
        }
        if (field_6945 !== null) {
            field_6945();
        }
    } else {
        const var6 = arg0.method_111();
        const var7 = new class_28(var1, var2, var3, var6);
        if (var1 === field_6936.method_2311().getDisplayName()) {
            field_6941 = var3;
        }
        if (field_6944 === 0) {
            if (field_6943 === undefined) {
                field_6943 = [];
            }
            field_6943[0] = var7;
            field_6944 = 1;
        } else {
            let var8: number;
            for (var8 = 0; var8 < field_6944; var8++) {
                const var9 = (field_6943![var8].method_3983() as { localeCompare: (arg0: unknown) => number }).localeCompare(
                    var7.method_3983()
                );
                if (var9 === 0) {
                    field_6943![var8] = var7;
                    if (field_6945 !== null) {
                        field_6945();
                    }
                    return;
                } else if (var9 > 0) {
                    break;
                }
            }
            if (field_6944 >= field_6938) {
                return;
            }
            field_6943!.splice(var8, 0, var7);
            field_6944++;
        }
        if (field_6945 !== null) {
            field_6945();
        }
    }
};
// 854 obf: bootstrap.vu._fio._bds
ServerProt.field_2431.handler = method_5344;
