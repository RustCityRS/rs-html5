import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { TransmissionManager } from '../TransmissionManager';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { FriendChatReply } from '../../chat/FriendChatReply';
import { FriendChatUser } from '../../chat/FriendChatUser';

// 858 obf: bootstrap.bqq.x
let field_4991: {
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;

    // 858 obf: bootstrap._cll
    getUserDetails: () => { getDisplayName: () => string };
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };
};
// 858 obf: bootstrap.bqq.g
const field_4992 = false;
// 858 obf: bootstrap.bqq.n
const field_4993 = 100;

// 858 obf: bootstrap.bqq.y
let field_4994: string | undefined;

// 858 obf: bootstrap.bqq.A
let field_4995: string | undefined;

// 858 obf: bootstrap.bqq.b
let field_4996: number;

// 858 obf: bootstrap.bqq.r
let field_4997: number;

// 858 obf: bootstrap.bqq.j
let field_4998: FriendChatUser[] | undefined;

// 858 obf: bootstrap.bqq.h
let field_4999 = 0;

// 858 obf: bootstrap.bqq.B
let field_5000: (() => void) | null = null;

// 858 obf: bootstrap.bqq.z
const method_4090 = (): void => {
    field_4994 = undefined;
    field_4995 = undefined;
    field_4999 = 0;
    field_4998 = undefined;
};

// 858 obf: bootstrap.bqq.o
// 858 obf: bootstrap.bqq
export class FriendChatManager {
    private constructor() {}

    // 858 obf: bootstrap.bqq._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;

        // 858 obf: bootstrap._cll
        getUserDetails: () => { getDisplayName: () => string };
        // 858 obf: bootstrap.clientParameters
        clientParameters: { LANG: { value: { id: number } } };
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () => ServerConnection;
        };
    }): void {
        field_4991 = arg0;
    }

    // 858 obf: bootstrap.bqq._icr
    static method_2016(): string | undefined {
        return field_4994;
    }

    // 858 obf: bootstrap.bqq._ict
    static method_2017(): string | undefined {
        return field_4995;
    }

    // 858 obf: bootstrap.bqq._icu
    static method_2018(): number {
        return field_4996;
    }

    // 858 obf: bootstrap.bqq._icv
    static method_2019(): number {
        return field_4997;
    }

    // 858 obf: bootstrap.bqq._icw
    static method_2020(): FriendChatUser[] | undefined {
        return field_4998;
    }

    // 858 obf: bootstrap.bqq._icx
    static getUserCount(): number {
        return field_4999;
    }

    // 858 obf: bootstrap.bqq._icz
    static method_2789(arg0: (() => void) | null): void {
        field_5000 = arg0;
    }

    // 858 obf: bootstrap.bqq._idb
    static method_2022(): boolean {
        return field_4994 !== undefined;
    }

    // 858 obf: bootstrap.bqq._bff
    static reset: () => void = method_4090;

    // 858 obf: bootstrap.bqq._idd
    static method_2790(
        arg0:
            | ((arg0: {
                  // 858 obf: bootstrap._bxm
                  field_1928: number;
                  // 858 obf: bootstrap._bxo
                  field_860: unknown;
              }) => void)
            | null
    ): void {
        FriendChatManager.#field_5001 = arg0;
    }

    // 858 obf: bootstrap.bqq._idf
    static method_2767(arg0: {
        // 858 obf: bootstrap._bxm
        field_1928: number;
        // 858 obf: bootstrap._bxo
        field_860: string;
    }): void {
        if (FriendChatManager.#field_5001 !== null) {
            FriendChatManager.#field_5001(arg0);
        }
    }

    // 858 obf: bootstrap.bqq._idh
    static method_2791(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_5002 = arg0;
    }

    // 858 obf: bootstrap.bqq._idi
    static method_2768(arg0: unknown): void {
        if (FriendChatManager.#field_5002 !== null) {
            FriendChatManager.#field_5002(arg0);
        }
    }

    // 858 obf: bootstrap.bqq._idl
    static method_2674(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_5003 = arg0;
    }

    // 858 obf: bootstrap.bqq._idm
    static method_2675(arg0: unknown): void {
        if (FriendChatManager.#field_5003 !== null) {
            FriendChatManager.#field_5003(arg0);
        }
    }

    // 858 obf: bootstrap.bqq._ido
    static method_2792(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_5004 = arg0;
    }

    // 858 obf: bootstrap.bqq._idp
    static method_2769(arg0: unknown): void {
        if (FriendChatManager.#field_5004 !== null) {
            FriendChatManager.#field_5004(arg0);
        }
    }

    // 858 obf: bootstrap.bqq._idq
    static method_2793(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_5005 = arg0;
    }

    // 858 obf: bootstrap.bqq._idr
    static method_2770(arg0: unknown): void {
        if (FriendChatManager.#field_5005 !== null) {
            FriendChatManager.#field_5005(arg0);
        }
    }

    // 858 obf: bootstrap.bqq._idu
    // 858 obf: bootstrap.bqq.u
    static joinFriendChat(arg0?: string): void {
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_2767({
                field_1928: FriendChatReply.field_2240.id,
                field_860: LocalisedText._FRIENDS_CHAT_JOIN_NOTEXIST[field_4991.clientParameters.LANG.value.id]
            });
            return;
        }
        const var1 = field_4991.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.CLAN_JOINCHAT_LEAVECHAT);
        var2.packet.p1(Packet.sizejstr(arg0));
        var2.packet.pjstr(arg0);
        var1.sendClientMessage(var2);
    }

    // 858 obf: bootstrap.bqq._idv
    // 858 obf: bootstrap.bqq.t
    static kickFriendChatUser(arg0?: string): void {
        if (!FriendChatManager.#method_4089()) {
            FriendChatManager.method_2769({
                field_1928: FriendChatReply.field_2251.id,
                field_860: LocalisedText._FRIENDS_CHAT_KICK_NOT_FOUND[field_4991.clientParameters.LANG.value.id]
            });
            return;
        }
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_2769({
                field_1928: FriendChatReply._FRIENDS_CHAT_KICK_NOT_FOUND.id,
                field_860: LocalisedText._FRIENDS_CHAT_KICK_NOT_FOUND[field_4991.clientParameters.LANG.value.id]
            });
            return;
        }
        const var1 = field_4991.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.CLAN_KICKUSER);
        var2.packet.p1(Packet.sizejstr(arg0));
        var2.packet.pjstr(arg0);
        var1.sendClientMessage(var2);
    }

    // 858 obf: bootstrap.bqq._idw
    // 858 obf: bootstrap.bqq.q
    static leaveFriendChat(): void {
        const var1 = field_4991.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.CLAN_JOINCHAT_LEAVECHAT);
        var2.packet.p1(0);
        var1.sendClientMessage(var2);
    }

    // 858 obf: bootstrap.bqq.e
    static readonly #method_4089 = FriendChatManager.method_2022;

    // 858 obf: bootstrap.bqq.k
    static #field_5001:
        | ((arg0: {
              // 858 obf: bootstrap._bxm
              field_1928: number;
              // 858 obf: bootstrap._bxo
              field_860: unknown;
          }) => void)
        | null = null;

    // 858 obf: bootstrap.bqq.a
    static #field_5002: ((arg0: unknown) => void) | null = null;

    // 858 obf: bootstrap.bqq.m
    static #field_5003: ((arg0: unknown) => void) | null = null;

    // 858 obf: bootstrap.bqq.i
    static #field_5004: ((arg0: unknown) => void) | null = null;

    // 858 obf: bootstrap.bqq.d
    static #field_5005: ((arg0: unknown) => void) | null = null;
}

// 858 obf: bootstrap.bqq.c
const method_4091 = (arg0: Packet, arg1: number) => {
    field_4991.transmissionManager.method_2392();
    if (arg1 === 0) {
        method_4090();
        return;
    }
    field_4995 = arg0.gjstr();
    if (arg0.g1() === 1) {
        arg0.gjstr();
    }
    field_4994 = arg0.gjstr();
    field_4997 = arg0.g1s();
    const var1 = arg0.g1();
    if (var1 === 255) {
        return;
    }
    field_4999 = var1;
    field_4998 = [];
    for (let var2 = 0; var2 < field_4999; var2++) {
        const var3 = arg0.gjstr();
        if (arg0.g1() == 1) {
            arg0.gjstr();
        }
        const var4 = arg0.g2();
        const var5 = arg0.g1s();
        const var6 = arg0.gjstr();
        field_4998[var2] = new FriendChatUser(var3, var4, var5, var6);
        if (var3 === field_4991.getUserDetails().getDisplayName()) {
            field_4996 = var5;
        }
    }
    (
        field_4998.sort as ((
            arg0: (
                arg0: { method_2788: () => { localeCompare: (arg0: unknown) => unknown } },
                arg1: { method_2788: () => unknown }
            ) => unknown
        ) => FriendChatUser[]) &
            typeof field_4998.sort
    )((arg0, arg1) => {
        return arg0.method_2788().localeCompare(arg1.method_2788());
    });
    if (field_5000 !== null) {
        field_5000();
    }
};
// 858 obf: bootstrap.bih._fhr._bec
ServerProt.UPDATE_FRIENDCHAT_CHANNEL_FULL.handler = method_4091;

// 858 obf: bootstrap.bqq.v
const method_4092 = (arg0: Packet, arg1?: unknown) => {
    field_4991.transmissionManager.method_2392();
    const var1 = arg0.gjstr();
    if (arg0.g1() === 1) {
        arg0.gjstr();
    }
    const var2 = arg0.g2();
    const var3 = arg0.g1s();
    let var4 = false;
    if (var3 === -128) {
        var4 = true;
    }
    if (var4) {
        if (field_4999 === 0) {
            return;
        }
        let var5: number;
        for (var5 = 0; var5 < field_4999; var5++) {
            if (field_4998![var5].getDisplayName() === var1 && field_4998![var5].getWorld() === var2) {
                break;
            }
        }
        if (var5 < field_4999) {
            field_4998!.splice(var5, 1);
            field_4999--;
        }
        if (field_5000 !== null) {
            field_5000();
        }
    } else {
        const var6 = arg0.gjstr();
        const var7 = new FriendChatUser(var1, var2, var3, var6);
        if (var1 === field_4991.getUserDetails().getDisplayName()) {
            field_4996 = var3;
        }
        if (field_4999 === 0) {
            if (field_4998 === undefined) {
                field_4998 = [];
            }
            field_4998[0] = var7;
            field_4999 = 1;
        } else {
            let var8: number;
            for (var8 = 0; var8 < field_4999; var8++) {
                const var9 = (field_4998![var8].method_2788() as { localeCompare: (arg0: unknown) => number }).localeCompare(
                    var7.method_2788()
                );
                if (var9 === 0) {
                    field_4998![var8] = var7;
                    if (field_5000 !== null) {
                        field_5000();
                    }
                    return;
                } else if (var9 > 0) {
                    break;
                }
            }
            if (field_4999 >= field_4993) {
                return;
            }
            field_4998!.splice(var8, 0, var7);
            field_4999++;
        }
        if (field_5000 !== null) {
            field_5000();
        }
    }
};
// 858 obf: bootstrap.bih._fht._bec
ServerProt.UPDATE_FRIENDCHAT_CHANNEL_SINGLEUSER.handler = method_4092;
