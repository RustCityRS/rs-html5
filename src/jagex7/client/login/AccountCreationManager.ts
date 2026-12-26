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
import { class_48 } from '../../unidentified/class_48';
import { ClientState } from '../ClientState';
import { UID } from '../logic/player/UID';
import { CreateAccountReply } from './CreateAccountReply';
import { CreateConnectReply } from './CreateConnectReply';
import { CreateEmailValidateReply } from './CreateEmailValidateReply';
import { CreateNameValidateReply } from './CreateNameValidateReply';
import { CreateSuggestNameStatus } from './CreateSuggestNameStatus';

// 831 obf: bootstrap.hq.C
let method_4836: () => boolean;
// 831 obf: bootstrap.hq.R
let method_4837: () => void;

// 831 obf: bootstrap.hq.V
let field_6206: {
    // 831 obf: bootstrap._cky
    getMainState: () => number;
    // 831 obf: bootstrap._cjn
    field_3591: typeof LoginManager;

    // 831 obf: bootstrap._ckz
    method_3179: (arg0: number) => void;
    // 831 obf: bootstrap._cms
    field_3318: {
        method_3180: () =>
            | { method_2382: () => void }
            | { method_2376: () => unknown }
            | { method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2387: () => void }
            | {
                  method_2376: () => boolean;
                  method_2387: () => void;
                  method_2385: (arg0: { packet: unknown }) => void;
                  method_2386: () => void;
              }
            | ServerConnection;
        method_2754: () =>
            | { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void }
            | { method_2384: (arg0: unknown) => unknown; method_2385: (arg0: unknown) => void };
    };
    // 831 obf: bootstrap.clientParameters
    clientParameters: {
        field_3592: { value: string };
        field_3593: { value: string };
        field_3594: { value: unknown };
        field_3595: { value: number };
        field_3596: { value: number };
        field_3597: { value: string };
        field_2699: { value: { id: number } };
        field_2698: { value: { id: number } };
        field_3598: { value: unknown };
    };
    // 831 obf: bootstrap._cmd
    field_2697: typeof WorldSwitcher_;

    // 831 obf: bootstrap._ckr
    method_121: () => number;

    // 831 obf: bootstrap._cks
    method_122: () => number;

    // 831 obf: bootstrap._cll
    method_3184: () => { serialize: () => Packet };

    // 831 obf: bootstrap._clc
    method_3185: (arg0: { method_3158: () => void }) => void;
};
// 831 obf: bootstrap.hq.a
const field_6207 = 3;
// 831 obf: bootstrap.hq.A
const field_6208 = true;
// 831 obf: bootstrap.hq.G
const field_6209 = new Uint32Array(4);
// 831 obf: bootstrap.hq.q
let field_6210 = 0;
// 831 obf: bootstrap.hq.v
let field_6211 = 0;
// 831 obf: bootstrap.hq.u
const field_6212 = {
    // 831 obf: bootstrap.hq.id
    id: 0
};

// 831 obf: bootstrap.hq.m
const field_6216 = {
    // 831 obf: bootstrap.hq.id
    id: 30
};
// 831 obf: bootstrap.hq.S
let field_6217 = field_6212;

// 831 obf: bootstrap.hq.e
let field_6218: number;
// 831 obf: bootstrap.hq.z
let field_6219: number;
// 831 obf: bootstrap.hq.b
let field_6220: number;
// 831 obf: bootstrap.hq.H
let field_6221: number;
// 831 obf: bootstrap.hq.U
let field_6222: number;
// 831 obf: bootstrap.hq.t
let field_6223: string | undefined;
// 831 obf: bootstrap.hq.I
let field_6224 = false;

// 831 obf: bootstrap.hq.C
method_4836 = (): boolean => {
    return field_6217.id > field_6212.id && field_6217.id < field_6216.id;
};

// 831 obf: bootstrap.hq.D
const method_4838 = (): boolean => field_6217 === field_6216;

// 831 obf: bootstrap.hq.Q
const field_6226 = 99999999;

// 831 obf: bootstrap.hq.X
const method_4850 = (arg0: {
    // 831 obf: bootstrap._eib
    packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void };
}) => {
    const var1 = new Packet(518);
    for (let var2 = 0; var2 < 4; var2++) {
        field_6209[var2] = Math.floor(Math.random() * field_6226);
    }
    var1.method_210(10);
    for (let var3 = 0; var3 < 4; var3++) {
        var1.method_214(field_6209[var3]);
    }
    for (let var4 = 0; var4 < 10; var4++) {
        var1.method_214(Math.floor(Math.random() * field_6226));
    }
    var1.method_212(Math.floor(Math.random() * field_6226));
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    arg0.packet.pArrayBuffer(var1.getData(), 0, var1.getPos());
    return field_6209;
};

// 831 obf: bootstrap.hq.F
const method_4851 = (): void => {
    (field_6206.field_3318.method_3180() as { method_2382: () => void }).method_2382();
    if (field_6211 < field_6207) {
        field_6210 = 0;
        field_6211++;
        field_6217 = field_6213;
    } else {
        field_6217 = field_6212;
        field_6218 = CreateConnectReply.field_3567;
    }
};

// 831 obf: bootstrap.hq.T
const method_4852 = (): void => {
    const var1 = field_6206.clientParameters.field_3592.value;
    const var2 = Math.floor(Date.now() / 864e5) - 11745;
    (document as typeof document & { field_3599: string }).field_3599 = 'usrdob=' + var2 + '; version=1; path=/; domain=' + var1;
};

// 831 obf: bootstrap.hq.R
method_4837 = (): void => {
    field_6217 = field_6213;
    field_6218 = CreateConnectReply.field_3561;
    field_6219 = CreateAccountReply.field_288;
    field_6220 = CreateEmailValidateReply.field_288;
    field_6222 = CreateSuggestNameStatus.field_288;
    field_6221 = CreateNameValidateReply.field_288;
};

// 831 obf: bootstrap.hq.N
// 831 obf: bootstrap.hq
export class AccountCreationManager {
    private constructor() {}

    // 831 obf: bootstrap.hq._luh
    static method_3186(): { id: number } {
        return field_6217;
    }

    // 831 obf: bootstrap.hq._luj
    static method_3187(): boolean {
        return field_6224;
    }

    // 831 obf: bootstrap.hq._luk
    static method_3188(arg0: boolean): void {
        field_6224 = arg0;
    }

    // 831 obf: bootstrap.hq._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._cjn
        field_3591: typeof LoginManager;

        // 831 obf: bootstrap._ckz
        method_3179: (arg0: number) => void;
        // 831 obf: bootstrap._cms
        field_3318: {
            method_3180: () =>
                | { method_2382: () => void }
                | { method_2376: () => unknown }
                | { method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2387: () => void }
                | {
                      method_2376: () => boolean;
                      method_2387: () => void;
                      method_2385: (arg0: { packet: unknown }) => void;
                      method_2386: () => void;
                  }
                | ServerConnection;
            method_2754: () =>
                | { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void }
                | { method_2384: (arg0: unknown) => unknown; method_2385: (arg0: unknown) => void };
        };
        // 831 obf: bootstrap.clientParameters
        clientParameters: {
            field_3592: { value: string };
            field_3593: { value: string };
            field_3594: { value: unknown };
            field_3595: { value: number };
            field_3596: { value: number };
            field_3597: { value: string };
            field_2699: { value: { id: number } };
            field_2698: { value: { id: number } };
            field_3598: { value: unknown };
        };
        // 831 obf: bootstrap._cmd
        field_2697: typeof WorldSwitcher_;

        // 831 obf: bootstrap._ckr
        method_121: () => number;

        // 831 obf: bootstrap._cks
        method_122: () => number;

        // 831 obf: bootstrap._cll
        method_3184: () => { serialize: () => Packet };

        // 831 obf: bootstrap._clc
        method_3185: (arg0: { method_3158: () => void }) => void;
    }): void {
        field_6206 = arg0;
    }

    // 831 obf: bootstrap.hq._cbr
    static method_1898(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_556) {
            method_4837();
        }
    }

    // 831 obf: bootstrap.hq._lul
    static method_3189(): void {
        if (field_6206.getMainState() !== ClientState.LOGINSCREEN) {
            return;
        }
        if (field_6206.field_3591.method_3178() || method_4836()) {
            return;
        }
        field_6206.method_3179(ClientState.field_556);
    }

    // 831 obf: bootstrap.hq._dzj
    static readonly method_2377: () => boolean = method_4836;

    // 831 obf: bootstrap.hq._dzh
    static readonly method_2376: () => boolean = method_4838;

    // 831 obf: bootstrap.hq._lum
    // 831 obf: bootstrap.hq.r
    static method_3190(arg0: number): void {
        field_6221 = arg0;
    }

    // 831 obf: bootstrap.hq._lun
    // 831 obf: bootstrap.hq.o
    static method_3191(arg0?: unknown): number {
        return field_6221;
    }

    // 831 obf: bootstrap.hq._lup
    // 831 obf: bootstrap.hq.n
    static method_3192(arg0: number): void {
        field_6222 = arg0;
        field_6223 = undefined;
    }

    // 831 obf: bootstrap.hq._lur
    // 831 obf: bootstrap.hq.k
    static method_3193(arg0: string): void {
        field_6222 = CreateSuggestNameStatus.field_2516;
        field_6223 = arg0;
    }

    // 831 obf: bootstrap.hq._lus
    // 831 obf: bootstrap.hq.j
    static method_3194(): number {
        if (field_6222 === undefined) {
            return CreateSuggestNameStatus.field_288;
        }
        return field_6222;
    }

    // 831 obf: bootstrap.hq._lut
    // 831 obf: bootstrap.hq.i
    static method_3195(): string | undefined {
        return field_6223;
    }

    // 831 obf: bootstrap.hq._luu
    // 831 obf: bootstrap.hq.h
    static method_3196(): number {
        return field_6218 ?? CreateConnectReply.field_288;
    }

    // 831 obf: bootstrap.hq._luv
    // 831 obf: bootstrap.hq.g
    static method_3197(): number {
        if (field_6219 === undefined) {
            return CreateAccountReply.field_288;
        }
        return field_6219;
    }

    // 831 obf: bootstrap.hq._lux
    // 831 obf: bootstrap.hq.d
    static method_3198(): number {
        if (field_6220 === undefined) {
            return CreateEmailValidateReply.field_288;
        }
        return field_6220;
    }

    // 831 obf: bootstrap.hq._luy
    // 831 obf: bootstrap.hq.c
    static method_3199(arg0: number): void {
        field_6219 = arg0;
    }

    // 831 obf: bootstrap.hq._lva
    // 831 obf: bootstrap.hq.Y
    static method_3200(arg0: number): void {
        field_6220 = arg0;
    }

    // 831 obf: bootstrap.hq._lvc
    static readonly method_3201: (arg0: {
        // 831 obf: bootstrap._eib
        packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void };
    }) => Uint32Array = method_4850;

    // 831 obf: bootstrap.hq._lvj
    static readonly method_3202: () => void = method_4852;

    // 831 obf: bootstrap.hq._lvl
    static readonly method_3203: () => void = method_4837;

    // 831 obf: bootstrap.hq._lvn
    // 831 obf: bootstrap.hq.O
    static method_3204(arg0: unknown): void {
        if (field_6206.getMainState() !== ClientState.field_556 || !method_4838()) {
            return;
        }
        const var1 = field_6206.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3310);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_212: (arg0: number) => void }).method_212(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_221: (arg0: unknown) => void }).method_221(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_252: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_252(
            field_6209,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_224: (arg0: number) => void }).method_224((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2385(var2 as { packet: unknown });
        field_6220 = CreateEmailValidateReply.field_3561;
    }

    // 831 obf: bootstrap.hq._lvo
    // 831 obf: bootstrap.hq.M
    static method_3205(arg0: unknown): void {
        if (field_6206.getMainState() !== ClientState.field_556 || !method_4838()) {
            return;
        }
        const var1 = field_6206.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3313);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_210: (arg0: number) => void }).method_210(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_221: (arg0: unknown) => void }).method_221(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_252: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_252(
            field_6209,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_223: (arg0: number) => void }).method_223((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2385(var2 as { packet: unknown });
        field_6221 = CreateNameValidateReply.field_3561;
    }

    // 831 obf: bootstrap.hq._lvq
    // 831 obf: bootstrap.hq.L
    static method_3206(): void {
        const var1 = field_6206.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3312);
        var1.method_2385(var2 as { packet: unknown });
        field_6222 = CreateSuggestNameStatus.field_3561;
        field_6223 = undefined;
    }

    // 831 obf: bootstrap.hq._lvr
    // 831 obf: bootstrap.hq.K
    static method_3207(arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown): void {
        if (field_6206.getMainState() !== ClientState.field_556 || !method_4838()) {
            return;
        }
        const var1 = field_6206.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3309);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_212: (arg0: number) => void }).method_212(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_221: (arg0: unknown) => void }).method_221(arg0);
        (var3 as { method_221: (arg0: unknown) => void }).method_221(arg1);
        (var3 as { method_210: (arg0: number) => void }).method_210(arg2);
        (var3 as { method_210: (arg0: number) => void }).method_210(arg3 ? 1 : 0);
        (var3 as { method_221: (arg0: unknown) => void }).method_221(arg4);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_252: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_252(
            field_6209,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_224: (arg0: number) => void }).method_224((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2385(var2 as { packet: unknown });
        if (arg2 < 13) {
            field_6224 = true;
            method_4852();
        }
        field_6219 = CreateAccountReply.field_3561;
    }

    // 831 obf: bootstrap.hq._lvt
    // 831 obf: bootstrap.hq.J
    static method_3208(arg0: unknown): void {
        if ((field_6206.getMainState as typeof field_6206.getMainState | number) !== ClientState.field_556 || !method_4838()) {
            return;
        }
        const var1 = field_6206.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3311);
        (var2 as { packet: { method_210: (arg0: unknown) => void } }).packet.method_210(arg0);
        var1.method_2385(var2 as { packet: unknown });
    }

    // 831 obf: bootstrap.hq._sg
    // 831 obf: bootstrap.hq.y
    static method_434(): void {
        if (field_6217 === field_6212) {
            return;
        }
        if (field_6217 === field_6216) {
            if (!(field_6206.field_3318.method_3180() as { method_2376: () => unknown }).method_2376()) {
                field_6217 = field_6212;
            }
            return;
        }
        const var1 = 2e3;
        field_6210++;
        if (field_6210 > var1) {
            method_4851();
        }
        (field_6217 as typeof field_6217 & { execute: () => void }).execute();
    }
}

// 831 obf: bootstrap.hq.P
const field_6213: {
    // 831 obf: bootstrap.id
    id: number;

    // 831 obf: bootstrap._bcq
    execute: () => void;
} = {
    // 831 obf: bootstrap.hq.id
    id: 10,

    // 831 obf: bootstrap.hq._bcq
    execute(): void {
        (field_6206.field_3318.method_3180() as { method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2374(
            field_6206.field_2697.method_3181()!.method_3182(),

            field_6206.field_2697.method_3181()!.method_3183(),
            (
                GameShell.method_138() as {
                    method_70: () => unknown;
                    method_72: () => unknown;
                    method_74: () => unknown;
                    method_78: () => unknown;
                    method_82: () => unknown;
                    method_86: () => unknown;
                } & { method_80: () => unknown }
            ).method_80()
        );
        (field_6206.field_3318.method_3180() as { method_2387: () => void }).method_2387();
        field_6217 = field_6214;
    }
};

// 831 obf: bootstrap.hq.B
const field_6214: {
    // 831 obf: bootstrap.id
    id: number;

    // 831 obf: bootstrap._bcq
    execute: () => undefined;
} = {
    // 831 obf: bootstrap.hq.id
    id: 15,

    // 831 obf: bootstrap.hq._bcq
    execute() {
        const var1 = field_6206.field_3318.method_3180();
        if (!(var1 as typeof var1 & { method_2376: () => unknown }).method_2376()) {
            return;
        }
        const var2 = (
            class_48 as ((arg0: {
                field_2118: {
                    // 831 obf: bootstrap._cky
                    getMainState: () => number;
                    // 831 obf: bootstrap._cjn
                    field_3591: typeof LoginManager;

                    // 831 obf: bootstrap._ckz
                    method_3179: (arg0: number) => void;
                    // 831 obf: bootstrap._cms
                    field_3318: {
                        method_3180: () =>
                            | { method_2382: () => void }
                            | { method_2376: () => unknown }
                            | { method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2387: () => void }
                            | {
                                  method_2376: () => unknown;
                                  method_2387: () => void;
                                  method_2385: (arg0: { packet: unknown }) => void;
                                  method_2386: () => void;
                              }
                            | {
                                  method_2376: () => unknown;
                                  method_2378: () => number;
                                  method_2379: (arg0: number) => { g1: unknown };
                                  method_2375: (arg0: unknown, arg1: unknown) => void;
                                  method_2387: () => void;
                                  method_2386: () => void;
                                  method_2371: () => { setPos: unknown };
                                  method_2382: () => void;
                              };
                        method_2754: () =>
                            | { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void }
                            | { method_2384: (arg0: unknown) => unknown; method_2385: (arg0: unknown) => void };
                    };
                    // 831 obf: bootstrap.clientParameters
                    clientParameters: {
                        field_3592: { value: string };
                        field_3593: { value: string };
                        field_3594: { value: unknown };
                        field_3595: { value: number };
                        field_3596: { value: number };
                        field_3597: { value: string };
                        field_2699: { value: { id: number } };
                        field_2698: { value: { id: number } };
                        field_3598: { value: unknown };
                    };
                    // 831 obf: bootstrap._cmd
                    field_2697: typeof WorldSwitcher_;

                    // 831 obf: bootstrap._ckr
                    method_121: () => unknown;

                    // 831 obf: bootstrap._cks
                    method_122: () => unknown;

                    // 831 obf: bootstrap._cll
                    method_3184: () => { serialize: () => { getData: () => unknown; getPos: () => unknown } };

                    // 831 obf: bootstrap._clc
                    method_3185: (arg0: { method_3158: () => void }) => void;
                };
            }) => class_48) &
                typeof class_48
        )({ field_2118: field_6206 });
        var2.method_3158();
        (var1 as typeof var1 & { method_2387: () => void }).method_2387();
        const var3 = TcpConnectionMessage.createClientMessage(LoginProt.field_3343.field_105, LoginProt.field_3343.field_106, undefined);
        var3.packet.method_212(0);
        const var4 = var3.packet.getPos();
        var3.packet.method_212(Number(field_6206.method_121()));
        var3.packet.method_212(Number(field_6206.method_122()));
        (method_4850 as ((arg0: typeof var3) => Uint32Array<ArrayBuffer>) & typeof method_4850)(var3);
        const var5 = var3.packet.getPos();
        let var6 = field_6206.clientParameters.field_3593.value;
        if (var6 === undefined) {
            var6 = '';
        }
        var3.packet.method_221(var6);
        (var3 as typeof var3 & { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(
            field_6206.clientParameters.field_3594.value
        );
        let var7 = field_6206.clientParameters.field_3595.value;
        let var8 = field_6206.clientParameters.field_3596.value;
        if (var7 === undefined) {
            var7 = 0;
        }
        if (var8 === undefined) {
            var8 = 0;
        }
        var3.packet.method_215({
            low: var7,
            high: var8
        });
        let var9 = field_6206.clientParameters.field_3597.value;
        if (var9 === undefined) {
            var9 = '';
        }
        var3.packet.method_221(var9);
        var3.packet.method_210(field_6206.clientParameters.field_2699.value.id);
        var3.packet.method_210(field_6206.clientParameters.field_2698.value.id);
        const var10 = new UID(LocalStoragePath.method_61('player'));
        var10.method_3177();
        var10.method_3176(var3.packet);
        const var11 = field_6206.clientParameters.field_3598.value !== undefined;
        var3.packet.method_210(var11 ? 1 : 0);
        if (var11) {
            (var3 as typeof var3 & { packet: { method_221: (arg0: unknown) => void } }).packet.method_221(
                field_6206.clientParameters.field_3598.value
            );
        }
        const var12 = field_6206.method_3184().serialize();
        var3.packet.pArrayBuffer(var12.getData(), 0, var12.getPos());
        var3.packet.pos += 7;
        (
            var3 as typeof var3 & { packet: { method_252: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void } }
        ).packet.method_252(field_6209, var5, var3.packet.getPos());
        var3.packet.method_224(var3.packet.getPos() - var4);
        (
            var1 as typeof var1 & {
                method_2385: (arg0: typeof var3) => void;
            }
        ).method_2385(var3);
        (var1 as typeof var1 & { method_2386: () => void }).method_2386();
        field_6206.method_3185(var2);
        field_6217 = field_6215;
    }
};

// 831 obf: bootstrap.hq.E
const field_6215: {
    // 831 obf: bootstrap.id
    id: number;

    // 831 obf: bootstrap._bcq
    execute: () => undefined;
} = {
    // 831 obf: bootstrap.hq.id
    id: 20,

    // 831 obf: bootstrap.hq._bcq
    execute() {
        const var1 = field_6206.field_3318.method_3180();
        if (!(var1 as typeof var1 & { method_2376: () => unknown }).method_2376()) {
            method_4851();
            return;
        }
        if ((var1 as typeof var1 & { method_2378: () => number }).method_2378() < 1) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2379: (arg0: number) => unknown }).method_2379(1);
        field_6218 = (var2 as { g1: () => number }).g1();
        if (field_6218 === CreateConnectReply.field_2516) {
            const var3 = (Isaac as ((arg0: { field_3590: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_3590: field_6209
            });
            const var4 = new Uint32Array(4);
            for (let var5 = 0; var5 < 4; var5++) {
                var4[var5] = field_6209[var5] + 50;
            }
            const var6 = (Isaac as ((arg0: { field_3590: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_3590: var4
            });
            (var1 as typeof var1 & { method_2375: (arg0: unknown, arg1: unknown) => void }).method_2375(var3, var6);
            field_6217 = field_6216;
            (var1 as typeof var1 & { method_2387: () => void }).method_2387();
            (var1 as typeof var1 & { method_2386: () => void }).method_2386();
            (var1 as typeof var1 & { method_2371: () => { setPos: (arg0: number) => void } }).method_2371().setPos(0);
        } else {
            console.log(field_6218);
            (var1 as typeof var1 & { method_2382: () => void }).method_2382();
            field_6217 = field_6212;
        }
    }
};
