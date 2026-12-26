import type { LoginManager } from './LoginManager';
import type { WorldSwitcher_ } from './WorldSwitcher';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { Packet, type Int64Parts } from '../../bytepacking/Packet';
import { Isaac } from '../../encryption/Isaac';
import { GameShell } from '../../framework/baseapp/GameShell';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { ClientState } from '../ClientState';
import { UID } from '../logic/player/UID';
import { CreateAccountReply } from './CreateAccountReply';
import { CreateConnectReply } from './CreateConnectReply';
import { CreateEmailValidateReply } from './CreateEmailValidateReply';
import { CreateNameValidateReply } from './CreateNameValidateReply';
import { CreateSuggestNameStatus } from './CreateSuggestNameStatus';
import { UserDetails } from './UserDetails';

// 855 obf: bootstrap.bnp.M
let method_4797: () => boolean;
// 855 obf: bootstrap.bnp.k
let method_4798: () => void;

// 855 obf: bootstrap.bnp.X
let field_5973: {
    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap._cie
    field_3329: typeof LoginManager;

    // 855 obf: bootstrap._cjz
    method_3122: (arg0: number) => void;
    // 855 obf: bootstrap._clt
    field_1579: {
        method_3123: () =>
            | { method_3124: () => void }
            | { method_2383: () => unknown }
            | { method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_3126: () => void }
            | {
                  method_2383: () => boolean;
                  method_3126: () => void;
                  method_1156: (arg0: { packet: unknown }) => void;
                  method_3127: () => void;
              }
            | ServerConnection;
        method_1256: () =>
            | { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void }
            | { method_1157: (arg0: unknown) => unknown; method_1156: (arg0: unknown) => void };
    };
    // 855 obf: bootstrap.clientParameters
    clientParameters: {
        field_3330: { value: string };
        field_3331: { value: string };
        field_3332: { value: unknown };
        field_2770: { value: number };
        field_2769: { value: number };
        field_3333: { value: string };
        field_1633: { value: { id: number } };
        field_2739: { value: { id: number } };
        field_3334: { value: unknown };
    };
    // 855 obf: bootstrap._cle
    field_2463: typeof WorldSwitcher_;

    // 855 obf: bootstrap._cjo
    method_290: () => number;

    // 855 obf: bootstrap._cjp
    method_291: () => number;

    // 855 obf: bootstrap._cko
    method_3135: () => { serialize: () => Packet };

    // 855 obf: bootstrap._ckc
    method_3136: (arg0: { method_3109: () => void }) => void;
};
// 855 obf: bootstrap.bnp.a
const field_5974 = 3;
// 855 obf: bootstrap.bnp.H
const field_5975 = true;
// 855 obf: bootstrap.bnp.O
const field_5976 = new Uint32Array(4);
// 855 obf: bootstrap.bnp.n
let field_5977 = 0;
// 855 obf: bootstrap.bnp.y
let field_5978 = 0;
// 855 obf: bootstrap.bnp.x
const field_5979 = {
    // 855 obf: bootstrap.bnp.id
    id: 0
};

// 855 obf: bootstrap.bnp.i
const field_5983 = {
    // 855 obf: bootstrap.bnp.id
    id: 30
};
// 855 obf: bootstrap.bnp.V
let field_5984 = field_5979;

// 855 obf: bootstrap.bnp.c
let field_5985: number;
// 855 obf: bootstrap.bnp.G
let field_5986: number;
// 855 obf: bootstrap.bnp.b
let field_5987: number;
// 855 obf: bootstrap.bnp.P
let field_5988: number;
// 855 obf: bootstrap.bnp.W
let field_5989: number;
// 855 obf: bootstrap.bnp.s
let field_5990: string | undefined;
// 855 obf: bootstrap.bnp.Q
let field_5991 = false;

// 855 obf: bootstrap.bnp.M
method_4797 = (): boolean => {
    return field_5984.id > field_5979.id && field_5984.id < field_5983.id;
};

// 855 obf: bootstrap.bnp.N
const method_4799 = (): boolean => field_5984 === field_5983;

// 855 obf: bootstrap.bnp.U
const field_5993 = 99999999;

// 855 obf: bootstrap.bnp.o
const method_4811 = (arg0: {
    // 855 obf: bootstrap._eem
    packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void };
}) => {
    const var1 = new (Packet as typeof Packet & (new (arg0: number) => unknown))(518);
    for (let var2 = 0; var2 < 4; var2++) {
        field_5976[var2] = Math.floor(Math.random() * field_5993);
    }
    (var1 as { method_179: (arg0: number) => void }).method_179(10);
    for (let var3 = 0; var3 < 4; var3++) {
        (var1 as { method_188: (arg0: number) => void }).method_188(field_5976[var3]);
    }
    for (let var4 = 0; var4 < 10; var4++) {
        (var1 as { method_188: (arg0: number) => void }).method_188(Math.floor(Math.random() * field_5993));
    }
    (var1 as { method_178: (arg0: number) => void }).method_178(Math.floor(Math.random() * field_5993));
    (var1 as { rsaEncrypt: (arg0: number[], arg1: number[]) => void }).rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    arg0.packet.pArrayBuffer((var1 as { getData: () => unknown }).getData(), 0, (var1 as { getPos: () => unknown }).getPos());
    return field_5976;
};

// 855 obf: bootstrap.bnp.L
const method_4812 = (): void => {
    (field_5973.field_1579.method_3123() as { method_3124: () => void }).method_3124();
    if (field_5978 < field_5974) {
        field_5977 = 0;
        field_5978++;
        field_5984 = field_5980;
    } else {
        field_5984 = field_5979;
        field_5985 = CreateConnectReply.field_3164;
    }
};

// 855 obf: bootstrap.bnp.m
const method_4813 = (): void => {
    const var1 = field_5973.clientParameters.field_3330.value;
    const var2 = Math.floor(Date.now() / 864e5) - 11745;
    (document as typeof document & { field_3335: string }).field_3335 = 'usrdob=' + var2 + '; version=1; path=/; domain=' + var1;
};

// 855 obf: bootstrap.bnp.k
method_4798 = (): void => {
    field_5984 = field_5980;
    field_5985 = CreateConnectReply.field_3132;
    field_5986 = CreateAccountReply.field_326;
    field_5987 = CreateEmailValidateReply.field_326;
    field_5989 = CreateSuggestNameStatus.field_326;
    field_5988 = CreateNameValidateReply.field_326;
};

// 855 obf: bootstrap.bnp.S
// 855 obf: bootstrap.bnp
export class AccountCreationManager {
    private constructor() {}

    // 855 obf: bootstrap.bnp._ltn
    static method_3137(): { id: number } {
        return field_5984;
    }

    // 855 obf: bootstrap.bnp._lto
    static method_3138(): boolean {
        return field_5991;
    }

    // 855 obf: bootstrap.bnp._ltp
    static method_3139(arg0: boolean): void {
        field_5991 = arg0;
    }

    // 855 obf: bootstrap.bnp._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._cie
        field_3329: typeof LoginManager;

        // 855 obf: bootstrap._cjz
        method_3122: (arg0: number) => void;
        // 855 obf: bootstrap._clt
        field_1579: {
            method_3123: () =>
                | { method_3124: () => void }
                | { method_2383: () => unknown }
                | { method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_3126: () => void }
                | {
                      method_2383: () => boolean;
                      method_3126: () => void;
                      method_1156: (arg0: { packet: unknown }) => void;
                      method_3127: () => void;
                  }
                | ServerConnection;
            method_1256: () =>
                | { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void }
                | { method_1157: (arg0: unknown) => unknown; method_1156: (arg0: unknown) => void };
        };
        // 855 obf: bootstrap.clientParameters
        clientParameters: {
            field_3330: { value: string };
            field_3331: { value: string };
            field_3332: { value: unknown };
            field_2770: { value: number };
            field_2769: { value: number };
            field_3333: { value: string };
            field_1633: { value: { id: number } };
            field_2739: { value: { id: number } };
            field_3334: { value: unknown };
        };
        // 855 obf: bootstrap._cle
        field_2463: typeof WorldSwitcher_;

        // 855 obf: bootstrap._cjo
        method_290: () => number;

        // 855 obf: bootstrap._cjp
        method_291: () => number;

        // 855 obf: bootstrap._cko
        method_3135: () => { serialize: () => Packet };

        // 855 obf: bootstrap._ckc
        method_3136: (arg0: { method_3109: () => void }) => void;
    }): void {
        field_5973 = arg0;
    }

    // 855 obf: bootstrap.bnp._cag
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_786) {
            method_4798();
        }
    }

    // 855 obf: bootstrap.bnp._ltq
    static method_3140(): void {
        if (field_5973.getMainState() !== ClientState.LOGINSCREEN) {
            return;
        }
        if (field_5973.field_3329.method_3121() || method_4797()) {
            return;
        }
        field_5973.method_3122(ClientState.field_786);
    }

    // 855 obf: bootstrap.bnp._dvz
    static readonly method_3141: () => boolean = method_4797;

    // 855 obf: bootstrap.bnp._dvx
    static readonly method_2383: () => boolean = method_4799;

    // 855 obf: bootstrap.bnp._lts
    // 855 obf: bootstrap.bnp.E
    static method_3142(arg0: number): void {
        field_5988 = arg0;
    }

    // 855 obf: bootstrap.bnp._ltu
    // 855 obf: bootstrap.bnp.D
    static method_3143(arg0?: unknown): number {
        return field_5988;
    }

    // 855 obf: bootstrap.bnp._ltv
    // 855 obf: bootstrap.bnp.C
    static method_3144(arg0: number): void {
        field_5989 = arg0;
        field_5990 = undefined;
    }

    // 855 obf: bootstrap.bnp._ltw
    // 855 obf: bootstrap.bnp.B
    static method_3145(arg0: string): void {
        field_5989 = CreateSuggestNameStatus.field_1146;
        field_5990 = arg0;
    }

    // 855 obf: bootstrap.bnp._lty
    // 855 obf: bootstrap.bnp.A
    static method_3146(): number {
        if (field_5989 === undefined) {
            return CreateSuggestNameStatus.field_326;
        }
        return field_5989;
    }

    // 855 obf: bootstrap.bnp._ltz
    // 855 obf: bootstrap.bnp.z
    static method_3147(): string | undefined {
        return field_5990;
    }

    // 855 obf: bootstrap.bnp._lub
    // 855 obf: bootstrap.bnp.v
    static method_3148(): number {
        return field_5985 ?? CreateConnectReply.field_326;
    }

    // 855 obf: bootstrap.bnp._luc
    // 855 obf: bootstrap.bnp.u
    static method_3149(): number {
        if (field_5986 === undefined) {
            return CreateAccountReply.field_326;
        }
        return field_5986;
    }

    // 855 obf: bootstrap.bnp._lud
    // 855 obf: bootstrap.bnp.t
    static method_3150(): number {
        if (field_5987 === undefined) {
            return CreateEmailValidateReply.field_326;
        }
        return field_5987;
    }

    // 855 obf: bootstrap.bnp._luf
    // 855 obf: bootstrap.bnp.r
    static method_3151(arg0: number): void {
        field_5986 = arg0;
    }

    // 855 obf: bootstrap.bnp._luh
    // 855 obf: bootstrap.bnp.q
    static method_3152(arg0: number): void {
        field_5987 = arg0;
    }

    // 855 obf: bootstrap.bnp._luj
    static readonly method_3153: (arg0: {
        // 855 obf: bootstrap._eem
        packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void };
    }) => Uint32Array = method_4811;

    // 855 obf: bootstrap.bnp._lun
    static readonly method_3154: () => void = method_4813;

    // 855 obf: bootstrap.bnp._luo
    static readonly method_3155: () => void = method_4798;

    // 855 obf: bootstrap.bnp._lup
    // 855 obf: bootstrap.bnp.j
    static method_3156(arg0: unknown): void {
        if (field_5973.getMainState() !== ClientState.field_786 || !method_4799()) {
            return;
        }
        const var1 = field_5973.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1549);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_178: (arg0: number) => void }).method_178(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_643: (arg0: unknown) => void }).method_643(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_672: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_672(
            field_5976,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_646: (arg0: number) => void }).method_646((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_1156(var2 as { packet: unknown });
        field_5987 = CreateEmailValidateReply.field_3132;
    }

    // 855 obf: bootstrap.bnp._luq
    // 855 obf: bootstrap.bnp.h
    static method_3157(arg0: unknown): void {
        if (field_5973.getMainState() !== ClientState.field_786 || !method_4799()) {
            return;
        }
        const var1 = field_5973.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1552);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_179: (arg0: number) => void }).method_179(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_643: (arg0: unknown) => void }).method_643(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_672: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_672(
            field_5976,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_645: (arg0: number) => void }).method_645((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_1156(var2 as { packet: unknown });
        field_5988 = CreateNameValidateReply.field_3132;
    }

    // 855 obf: bootstrap.bnp._lus
    // 855 obf: bootstrap.bnp.g
    static method_3158(): void {
        const var1 = field_5973.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1551);
        var1.method_1156(var2 as { packet: unknown });
        field_5989 = CreateSuggestNameStatus.field_3132;
        field_5990 = undefined;
    }

    // 855 obf: bootstrap.bnp._lut
    // 855 obf: bootstrap.bnp.e
    static method_3159(arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown): void {
        if (field_5973.getMainState() !== ClientState.field_786 || !method_4799()) {
            return;
        }
        const var1 = field_5973.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1548);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_178: (arg0: number) => void }).method_178(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_643: (arg0: unknown) => void }).method_643(arg0);
        (var3 as { method_643: (arg0: unknown) => void }).method_643(arg1);
        (var3 as { method_179: (arg0: number) => void }).method_179(arg2);
        (var3 as { method_179: (arg0: number) => void }).method_179(arg3 ? 1 : 0);
        (var3 as { method_643: (arg0: unknown) => void }).method_643(arg4);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_672: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_672(
            field_5976,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_646: (arg0: number) => void }).method_646((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_1156(var2 as { packet: unknown });
        if (arg2 < 13) {
            field_5991 = true;
            method_4813();
        }
        field_5986 = CreateAccountReply.field_3132;
    }

    // 855 obf: bootstrap.bnp._luv
    // 855 obf: bootstrap.bnp.d
    static method_3160(arg0: unknown): void {
        if ((field_5973.getMainState as typeof field_5973.getMainState | number) !== ClientState.field_786 || !method_4799()) {
            return;
        }
        const var1 = field_5973.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1550);
        (var2 as { packet: { method_179: (arg0: unknown) => void } }).packet.method_179(arg0);
        var1.method_1156(var2 as { packet: unknown });
    }

    // 855 obf: bootstrap.bnp._rw
    // 855 obf: bootstrap.bnp.K
    static method_124(): void {
        if (field_5984 === field_5979) {
            return;
        }
        if (field_5984 === field_5983) {
            if (!(field_5973.field_1579.method_3123() as { method_2383: () => unknown }).method_2383()) {
                field_5984 = field_5979;
            }
            return;
        }
        const var1 = 2e3;
        field_5977++;
        if (field_5977 > var1) {
            method_4812();
        }
        (field_5984 as typeof field_5984 & { execute: () => void }).execute();
    }
}

// 855 obf: bootstrap.bnp.T
const field_5980: {
    // 855 obf: bootstrap.id
    id: number;

    // 855 obf: bootstrap._bbz
    execute: () => void;
} = {
    // 855 obf: bootstrap.bnp.id
    id: 10,

    // 855 obf: bootstrap.bnp._bbz
    execute(): void {
        (field_5973.field_1579.method_3123() as { method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_3125(
            field_5973.field_2463.method_3132()!.method_3133(),

            field_5973.field_2463.method_3132()!.method_3134(),
            (
                GameShell.method_307() as {
                    method_256: () => unknown;
                    method_258: () => unknown;
                    method_260: () => unknown;
                    method_264: () => unknown;
                    method_268: () => unknown;
                    method_272: () => unknown;
                } & { method_266: () => unknown }
            ).method_266()
        );
        (field_5973.field_1579.method_3123() as { method_3126: () => void }).method_3126();
        field_5984 = field_5981;
    }
};

// 855 obf: bootstrap.bnp.I
const field_5981: {
    // 855 obf: bootstrap.id
    id: number;

    // 855 obf: bootstrap._bbz
    execute: () => undefined;
} = {
    // 855 obf: bootstrap.bnp.id
    id: 15,

    // 855 obf: bootstrap.bnp._bbz
    execute() {
        const var1 = field_5973.field_1579.method_3123();
        if (!(var1 as typeof var1 & { method_2383: () => unknown }).method_2383()) {
            return;
        }
        const var2 = (
            UserDetails as ((arg0: {
                field_3189: {
                    // 855 obf: bootstrap._cjx
                    getMainState: () => number;
                    // 855 obf: bootstrap._cie
                    field_3329: typeof LoginManager;

                    // 855 obf: bootstrap._cjz
                    method_3122: (arg0: number) => void;
                    // 855 obf: bootstrap._clt
                    field_1579: {
                        method_3123: () =>
                            | { method_3124: () => void }
                            | { method_2383: () => unknown }
                            | { method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_3126: () => void }
                            | {
                                  method_2383: () => unknown;
                                  method_3126: () => void;
                                  method_1156: (arg0: { packet: unknown }) => void;
                                  method_3127: () => void;
                              }
                            | {
                                  method_2383: () => unknown;
                                  method_3128: () => number;
                                  method_3129: (arg0: number) => { g1: unknown };
                                  method_3130: (arg0: unknown, arg1: unknown) => void;
                                  method_3126: () => void;
                                  method_3127: () => void;
                                  method_3131: () => { setPos: unknown };
                                  method_3124: () => void;
                              };
                        method_1256: () =>
                            | { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void }
                            | { method_1157: (arg0: unknown) => unknown; method_1156: (arg0: unknown) => void };
                    };
                    // 855 obf: bootstrap.clientParameters
                    clientParameters: {
                        field_3330: { value: string };
                        field_3331: { value: string };
                        field_3332: { value: unknown };
                        field_2770: { value: number };
                        field_2769: { value: number };
                        field_3333: { value: string };
                        field_1633: { value: { id: number } };
                        field_2739: { value: { id: number } };
                        field_3334: { value: unknown };
                    };
                    // 855 obf: bootstrap._cle
                    field_2463: typeof WorldSwitcher_;

                    // 855 obf: bootstrap._cjo
                    method_290: () => unknown;

                    // 855 obf: bootstrap._cjp
                    method_291: () => unknown;

                    // 855 obf: bootstrap._cko
                    method_3135: () => { serialize: () => { getData: () => unknown; getPos: () => unknown } };

                    // 855 obf: bootstrap._ckc
                    method_3136: (arg0: { method_3109: () => void }) => void;
                };
            }) => UserDetails) &
                typeof UserDetails
        )({ field_3189: field_5973 });
        var2.method_3109();
        (var1 as typeof var1 & { method_3126: () => void }).method_3126();
        const var3 = TcpConnectionMessage.createClientMessage(LoginProt.field_2781.field_1435, LoginProt.field_2781.field_1436, undefined);
        var3.packet.method_178(0);
        const var4 = var3.packet.getPos();
        var3.packet.method_178(Number(field_5973.method_290()));
        var3.packet.method_178(Number(field_5973.method_291()));
        (method_4811 as ((arg0: typeof var3) => Uint32Array<ArrayBuffer>) & typeof method_4811)(var3);
        const var5 = var3.packet.getPos();
        let var6 = field_5973.clientParameters.field_3331.value;
        if (var6 === undefined) {
            var6 = '';
        }
        var3.packet.method_643(var6);
        (var3 as typeof var3 & { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(
            field_5973.clientParameters.field_3332.value
        );
        let var7 = field_5973.clientParameters.field_2770.value;
        let var8 = field_5973.clientParameters.field_2769.value;
        if (var7 === undefined) {
            var7 = 0;
        }
        if (var8 === undefined) {
            var8 = 0;
        }
        var3.packet.method_637({
            low: var7,
            high: var8
        });
        let var9 = field_5973.clientParameters.field_3333.value;
        if (var9 === undefined) {
            var9 = '';
        }
        var3.packet.method_643(var9);
        var3.packet.method_179(field_5973.clientParameters.field_1633.value.id);
        var3.packet.method_179(field_5973.clientParameters.field_2739.value.id);
        const var10 = new UID(LocalStoragePath.method_250('player'));
        var10.method_2913();
        var10.method_2912(var3.packet);
        const var11 = field_5973.clientParameters.field_3334.value !== undefined;
        var3.packet.method_179(var11 ? 1 : 0);
        if (var11) {
            (var3 as typeof var3 & { packet: { method_643: (arg0: unknown) => void } }).packet.method_643(
                field_5973.clientParameters.field_3334.value
            );
        }
        const var12 = field_5973.method_3135().serialize();
        var3.packet.pArrayBuffer(var12.getData(), 0, var12.getPos());
        var3.packet.pos += 7;
        (
            var3 as typeof var3 & { packet: { method_672: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void } }
        ).packet.method_672(field_5976, var5, var3.packet.getPos());
        var3.packet.method_646(var3.packet.getPos() - var4);
        (
            var1 as typeof var1 & {
                method_1156: (arg0: typeof var3) => void;
            }
        ).method_1156(var3);
        (var1 as typeof var1 & { method_3127: () => void }).method_3127();
        field_5973.method_3136(var2);
        field_5984 = field_5982;
    }
};

// 855 obf: bootstrap.bnp.J
const field_5982: {
    // 855 obf: bootstrap.id
    id: number;

    // 855 obf: bootstrap._bbz
    execute: () => undefined;
} = {
    // 855 obf: bootstrap.bnp.id
    id: 20,

    // 855 obf: bootstrap.bnp._bbz
    execute() {
        const var1 = field_5973.field_1579.method_3123();
        if (!(var1 as typeof var1 & { method_2383: () => unknown }).method_2383()) {
            method_4812();
            return;
        }
        if ((var1 as typeof var1 & { method_3128: () => number }).method_3128() < 1) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_3129: (arg0: number) => unknown }).method_3129(1);
        field_5985 = (var2 as { g1: () => number }).g1();
        if (field_5985 === CreateConnectReply.field_1146) {
            const var3 = (Isaac as ((arg0: { field_2495: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_2495: field_5976
            });
            const var4 = new Uint32Array(4);
            for (let var5 = 0; var5 < 4; var5++) {
                var4[var5] = field_5976[var5] + 50;
            }
            const var6 = (Isaac as ((arg0: { field_2495: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_2495: var4
            });
            (var1 as typeof var1 & { method_3130: (arg0: unknown, arg1: unknown) => void }).method_3130(var3, var6);
            field_5984 = field_5983;
            (var1 as typeof var1 & { method_3126: () => void }).method_3126();
            (var1 as typeof var1 & { method_3127: () => void }).method_3127();
            (var1 as typeof var1 & { method_3131: () => { setPos: (arg0: number) => void } }).method_3131().setPos(0);
        } else {
            console.log(field_5985);
            (var1 as typeof var1 & { method_3124: () => void }).method_3124();
            field_5984 = field_5979;
        }
    }
};
