import type { LoginManager } from './LoginManager';
import type { WorldSwitcher } from './WorldSwitcher';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { Packet, type Int64Parts } from '../../bytepacking/Packet';
import { Isaac } from '../../encryption/Isaac';
import { GameShell } from '../../framework/baseapp/GameShell';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { class_1 } from '../../unidentified/class_1';
import { ClientState } from '../ClientState';
import { UID } from '../logic/player/UID';
import { CreateAccountReply } from './CreateAccountReply';
import { CreateConnectReply } from './CreateConnectReply';
import { CreateEmailValidateReply } from './CreateEmailValidateReply';
import { CreateNameValidateReply } from './CreateNameValidateReply';
import { CreateSuggestNameStatus } from './CreateSuggestNameStatus';

// 783 obf: bootstrap.ly.E
let method_5171: () => boolean;
// 783 obf: bootstrap.ly.A
let method_5172: () => void;

// 783 obf: bootstrap.ly.T
let field_6722: {
    // 783 obf: bootstrap._cjb
    getMainState: () => number;
    // 783 obf: bootstrap._chp
    field_2675: typeof LoginManager;

    // 783 obf: bootstrap._cjc
    method_2668: (arg0: number) => void;
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2171: () =>
            | { method_2856: () => void }
            | { method_2259: () => unknown }
            | { method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2858: () => void }
            | {
                  method_2259: () => boolean;
                  method_2858: () => void;
                  method_2173: (arg0: { packet: unknown }) => void;
                  method_2859: () => void;
              }
            | ServerConnection;
        method_2620: () =>
            | { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void }
            | { method_2172: (arg0: unknown) => unknown; method_2173: (arg0: unknown) => void };
    };
    // 783 obf: bootstrap.clientParameters
    clientParameters: {
        field_2267: { value: string };
        field_3222: { value: string };
        field_2272: { value: unknown };
        field_3216: { value: number };
        field_3217: { value: number };
        field_3218: { value: string };
        field_2271: { value: { id: number } };
        field_2270: { value: { id: number } };
        field_3219: { value: unknown };
    };
    // 783 obf: bootstrap._ckm
    field_3224: typeof WorldSwitcher;

    // 783 obf: bootstrap._ciw
    method_365: () => number;

    // 783 obf: bootstrap._cix
    method_366: () => number;

    // 783 obf: bootstrap._cjn
    method_2851: () => { serialize: () => Packet };

    // 783 obf: bootstrap._cje
    method_2853: (arg0: { method_2785: () => void }) => void;
};
// 783 obf: bootstrap.ly.c
const field_6723 = 3;
// 783 obf: bootstrap.ly.n
const field_6724 = true;
// 783 obf: bootstrap.ly.z
const field_6725 = new Uint32Array(4);
// 783 obf: bootstrap.ly.h
let field_6726 = 0;
// 783 obf: bootstrap.ly.k
let field_6727 = 0;
// 783 obf: bootstrap.ly.j
const field_6728 = {
    // 783 obf: bootstrap.ly.id
    id: 0
};

// 783 obf: bootstrap.ly.g
const field_6732 = {
    // 783 obf: bootstrap.ly.id
    id: 30
};
// 783 obf: bootstrap.ly.P
let field_6733 = field_6728;

// 783 obf: bootstrap.ly.f
let field_6734: number;
// 783 obf: bootstrap.ly.m
let field_6735: number;
// 783 obf: bootstrap.ly.d
let field_6736: number;
// 783 obf: bootstrap.ly.C
let field_6737: number;
// 783 obf: bootstrap.ly.R
let field_6738: number;
// 783 obf: bootstrap.ly.i
let field_6739: string | undefined;
// 783 obf: bootstrap.ly.D
let field_6740 = false;

// 783 obf: bootstrap.ly.E
method_5171 = (): boolean => {
    return field_6733.id > field_6728.id && field_6733.id < field_6732.id;
};

// 783 obf: bootstrap.ly.G
const method_5173 = (): boolean => field_6733 === field_6732;

// 783 obf: bootstrap.ly.M
const field_6742 = 99999999;

// 783 obf: bootstrap.ly.F
const method_5185 = (arg0: {
    // 783 obf: bootstrap._eci
    packet: { method_467: (arg0: unknown, arg1: number, arg2: unknown) => void };
}) => {
    const var1 = new Packet(518);
    for (let var2 = 0; var2 < 4; var2++) {
        field_6725[var2] = Math.floor(Math.random() * field_6742);
    }
    var1.method_454(10);
    for (let var3 = 0; var3 < 4; var3++) {
        var1.method_458(field_6725[var3]);
    }
    for (let var4 = 0; var4 < 10; var4++) {
        var1.method_458(Math.floor(Math.random() * field_6742));
    }
    var1.method_456(Math.floor(Math.random() * field_6742));
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    arg0.packet.method_467(var1.getData(), 0, var1.getPos());
    return field_6725;
};

// 783 obf: bootstrap.ly.r
const method_5186 = (): void => {
    (field_6722.field_2649.method_2171() as { method_2856: () => void }).method_2856();
    if (field_6727 < field_6723) {
        field_6726 = 0;
        field_6727++;
        field_6733 = field_6729;
    } else {
        field_6733 = field_6728;
        field_6734 = CreateConnectReply.field_4106;
    }
};

// 783 obf: bootstrap.ly.B
const method_5187 = (): void => {
    const var1 = field_6722.clientParameters.field_2267.value;
    const var2 = Math.floor(Date.now() / 864e5) - 11745;
    (document as typeof document & { field_2273: string }).field_2273 = 'usrdob=' + var2 + '; version=1; path=/; domain=' + var1;
};

// 783 obf: bootstrap.ly.A
method_5172 = (): void => {
    field_6733 = field_6729;
    field_6734 = CreateConnectReply.field_3682;
    field_6735 = CreateAccountReply.field_1522;
    field_6736 = CreateEmailValidateReply.field_1522;
    field_6738 = CreateSuggestNameStatus.field_1522;
    field_6737 = CreateNameValidateReply.field_1522;
};

// 783 obf: bootstrap.ly.J
// 783 obf: bootstrap.ly
export class AccountCreationManager {
    private constructor() {}

    // 783 obf: bootstrap.ly._lfj
    static method_2847(): { id: number } {
        return field_6733;
    }

    // 783 obf: bootstrap.ly._lfk
    static method_3784(): boolean {
        return field_6740;
    }

    // 783 obf: bootstrap.ly._lfm
    static method_3781(arg0: boolean): void {
        field_6740 = arg0;
    }

    // 783 obf: bootstrap.ly._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjb
        getMainState: () => number;
        // 783 obf: bootstrap._chp
        field_2675: typeof LoginManager;

        // 783 obf: bootstrap._cjc
        method_2668: (arg0: number) => void;
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2171: () =>
                | { method_2856: () => void }
                | { method_2259: () => unknown }
                | { method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2858: () => void }
                | {
                      method_2259: () => boolean;
                      method_2858: () => void;
                      method_2173: (arg0: { packet: unknown }) => void;
                      method_2859: () => void;
                  }
                | ServerConnection;
            method_2620: () =>
                | { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void }
                | { method_2172: (arg0: unknown) => unknown; method_2173: (arg0: unknown) => void };
        };
        // 783 obf: bootstrap.clientParameters
        clientParameters: {
            field_2267: { value: string };
            field_3222: { value: string };
            field_2272: { value: unknown };
            field_3216: { value: number };
            field_3217: { value: number };
            field_3218: { value: string };
            field_2271: { value: { id: number } };
            field_2270: { value: { id: number } };
            field_3219: { value: unknown };
        };
        // 783 obf: bootstrap._ckm
        field_3224: typeof WorldSwitcher;

        // 783 obf: bootstrap._ciw
        method_365: () => number;

        // 783 obf: bootstrap._cix
        method_366: () => number;

        // 783 obf: bootstrap._cjn
        method_2851: () => { serialize: () => Packet };

        // 783 obf: bootstrap._cje
        method_2853: (arg0: { method_2785: () => void }) => void;
    }): void {
        field_6722 = arg0;
    }

    // 783 obf: bootstrap.ly._cag
    static method_2501(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_3066) {
            method_5172();
        }
    }

    // 783 obf: bootstrap.ly._lfn
    static method_3779(): void {
        if (field_6722.getMainState() !== ClientState.LOGINSCREEN) {
            return;
        }
        if (field_6722.field_2675.method_2878() || method_5171()) {
            return;
        }
        field_6722.method_2668(ClientState.field_3066);
    }

    // 783 obf: bootstrap.ly._dvm
    static readonly method_3267: () => boolean = method_5171;

    // 783 obf: bootstrap.ly._dvk
    static readonly method_2259: () => boolean = method_5173;

    // 783 obf: bootstrap.ly._lfp
    // 783 obf: bootstrap.ly.b
    static method_3865(arg0: number): void {
        field_6737 = arg0;
    }

    // 783 obf: bootstrap.ly._lfr
    // 783 obf: bootstrap.ly.a
    static method_3789(arg0?: unknown): number {
        return field_6737;
    }

    // 783 obf: bootstrap.ly._lft
    // 783 obf: bootstrap.ly.X
    static method_3866(arg0: number): void {
        field_6738 = arg0;
        field_6739 = undefined;
    }

    // 783 obf: bootstrap.ly._lfu
    // 783 obf: bootstrap.ly.W
    static method_3867(arg0: string): void {
        field_6738 = CreateSuggestNameStatus.field_1891;
        field_6739 = arg0;
    }

    // 783 obf: bootstrap.ly._lfw
    // 783 obf: bootstrap.ly.V
    static method_3787(): number {
        if (field_6738 === undefined) {
            return CreateSuggestNameStatus.field_1522;
        }
        return field_6738;
    }

    // 783 obf: bootstrap.ly._lfy
    // 783 obf: bootstrap.ly.U
    static method_3788(): string | undefined {
        return field_6739;
    }

    // 783 obf: bootstrap.ly._lga
    // 783 obf: bootstrap.ly.Q
    static method_3777(): number {
        return field_6734 ?? CreateConnectReply.field_1522;
    }

    // 783 obf: bootstrap.ly._lgb
    // 783 obf: bootstrap.ly.O
    static method_3775(): number {
        if (field_6735 === undefined) {
            return CreateAccountReply.field_1522;
        }
        return field_6735;
    }

    // 783 obf: bootstrap.ly._lgc
    // 783 obf: bootstrap.ly.N
    static method_3776(): number {
        if (field_6736 === undefined) {
            return CreateEmailValidateReply.field_1522;
        }
        return field_6736;
    }

    // 783 obf: bootstrap.ly._lgd
    // 783 obf: bootstrap.ly.K
    static method_3864(arg0: number): void {
        field_6735 = arg0;
    }

    // 783 obf: bootstrap.ly._lgf
    // 783 obf: bootstrap.ly.I
    static method_3863(arg0: number): void {
        field_6736 = arg0;
    }

    // 783 obf: bootstrap.ly._lgh
    static readonly method_3883: (arg0: {
        // 783 obf: bootstrap._eci
        packet: { method_467: (arg0: unknown, arg1: number, arg2: unknown) => void };
    }) => Uint32Array = method_5185;

    // 783 obf: bootstrap.ly._lgm
    static readonly method_3782: () => void = method_5187;

    // 783 obf: bootstrap.ly._lgn
    static readonly method_3884: () => void = method_5172;

    // 783 obf: bootstrap.ly._lgo
    // 783 obf: bootstrap.ly.y
    static method_3778(arg0: unknown): void {
        if (field_6722.getMainState() !== ClientState.field_3066 || !method_5173()) {
            return;
        }
        const var1 = field_6722.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2480);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_456: (arg0: number) => void }).method_456(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_465: (arg0: unknown) => void }).method_465(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_493: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_493(
            field_6725,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_469: (arg0: number) => void }).method_469((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2173(var2 as { packet: unknown });
        field_6736 = CreateEmailValidateReply.field_3682;
    }

    // 783 obf: bootstrap.ly._lgq
    // 783 obf: bootstrap.ly.x
    static method_3785(arg0: unknown): void {
        if (field_6722.getMainState() !== ClientState.field_3066 || !method_5173()) {
            return;
        }
        const var1 = field_6722.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2483);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_454: (arg0: number) => void }).method_454(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_465: (arg0: unknown) => void }).method_465(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_493: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_493(
            field_6725,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_468: (arg0: number) => void }).method_468((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2173(var2 as { packet: unknown });
        field_6737 = CreateNameValidateReply.field_3682;
    }

    // 783 obf: bootstrap.ly._lgr
    // 783 obf: bootstrap.ly.v
    static method_3786(): void {
        const var1 = field_6722.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2482);
        var1.method_2173(var2 as { packet: unknown });
        field_6738 = CreateSuggestNameStatus.field_3682;
        field_6739 = undefined;
    }

    // 783 obf: bootstrap.ly._lgs
    // 783 obf: bootstrap.ly.u
    static method_3780(arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown): void {
        if (field_6722.getMainState() !== ClientState.field_3066 || !method_5173()) {
            return;
        }
        const var1 = field_6722.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2479);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_456: (arg0: number) => void }).method_456(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_465: (arg0: unknown) => void }).method_465(arg0);
        (var3 as { method_465: (arg0: unknown) => void }).method_465(arg1);
        (var3 as { method_454: (arg0: number) => void }).method_454(arg2);
        (var3 as { method_454: (arg0: number) => void }).method_454(arg3 ? 1 : 0);
        (var3 as { method_465: (arg0: unknown) => void }).method_465(arg4);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_493: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_493(
            field_6725,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_469: (arg0: number) => void }).method_469((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2173(var2 as { packet: unknown });
        if (arg2 < 13) {
            field_6740 = true;
            method_5187();
        }
        field_6735 = CreateAccountReply.field_3682;
    }

    // 783 obf: bootstrap.ly._lgu
    // 783 obf: bootstrap.ly.t
    static method_3783(arg0: unknown): void {
        if ((field_6722.getMainState as typeof field_6722.getMainState | number) !== ClientState.field_3066 || !method_5173()) {
            return;
        }
        const var1 = field_6722.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2481);
        (var2 as { packet: { method_454: (arg0: unknown) => void } }).packet.method_454(arg0);
        var1.method_2173(var2 as { packet: unknown });
    }

    // 783 obf: bootstrap.ly._rq
    // 783 obf: bootstrap.ly.s
    static method_698(): void {
        if (field_6733 === field_6728) {
            return;
        }
        if (field_6733 === field_6732) {
            if (!(field_6722.field_2649.method_2171() as { method_2259: () => unknown }).method_2259()) {
                field_6733 = field_6728;
            }
            return;
        }
        const var1 = 2e3;
        field_6726++;
        if (field_6726 > var1) {
            method_5186();
        }
        (field_6733 as typeof field_6733 & { execute: () => void }).execute();
    }
}

// 783 obf: bootstrap.ly.L
const field_6729: {
    // 783 obf: bootstrap.id
    id: number;

    // 783 obf: bootstrap._bbq
    execute: () => void;
} = {
    // 783 obf: bootstrap.ly.id
    id: 10,

    // 783 obf: bootstrap.ly._bbq
    execute(): void {
        (field_6722.field_2649.method_2171() as { method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2857(
            field_6722.field_3224.method_2174()!.method_1755(),

            field_6722.field_3224.method_2174()!.method_1758(),
            (
                GameShell.method_382() as {
                    method_346: () => unknown;
                    method_348: () => unknown;
                    method_350: () => unknown;
                    method_354: () => unknown;
                    method_358: () => unknown;
                } & { method_356: () => unknown }
            ).method_356()
        );
        (field_6722.field_2649.method_2171() as { method_2858: () => void }).method_2858();
        field_6733 = field_6730;
    }
};

// 783 obf: bootstrap.ly.o
const field_6730: {
    // 783 obf: bootstrap.id
    id: number;

    // 783 obf: bootstrap._bbq
    execute: () => undefined;
} = {
    // 783 obf: bootstrap.ly.id
    id: 15,

    // 783 obf: bootstrap.ly._bbq
    execute() {
        const var1 = field_6722.field_2649.method_2171();
        if (!(var1 as typeof var1 & { method_2259: () => unknown }).method_2259()) {
            return;
        }
        const var2 = (
            class_1 as ((arg0: {
                field_2814: {
                    // 783 obf: bootstrap._cjb
                    getMainState: () => number;
                    // 783 obf: bootstrap._chp
                    field_2675: typeof LoginManager;

                    // 783 obf: bootstrap._cjc
                    method_2668: (arg0: number) => void;
                    // 783 obf: bootstrap._clb
                    field_2649: {
                        method_2171: () =>
                            | { method_2856: () => void }
                            | { method_2259: () => unknown }
                            | { method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2858: () => void }
                            | {
                                  method_2259: () => unknown;
                                  method_2858: () => void;
                                  method_2173: (arg0: { packet: unknown }) => void;
                                  method_2859: () => void;
                              }
                            | {
                                  method_2259: () => unknown;
                                  method_2860: () => number;
                                  method_2861: (arg0: number) => { g1: unknown };
                                  method_2862: (arg0: unknown, arg1: unknown) => void;
                                  method_2858: () => void;
                                  method_2859: () => void;
                                  method_3264: () => { setPos: unknown };
                                  method_2856: () => void;
                              };
                        method_2620: () =>
                            | { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void }
                            | { method_2172: (arg0: unknown) => unknown; method_2173: (arg0: unknown) => void };
                    };
                    // 783 obf: bootstrap.clientParameters
                    clientParameters: {
                        field_2267: { value: string };
                        field_3222: { value: string };
                        field_2272: { value: unknown };
                        field_3216: { value: number };
                        field_3217: { value: number };
                        field_3218: { value: string };
                        field_2271: { value: { id: number } };
                        field_2270: { value: { id: number } };
                        field_3219: { value: unknown };
                    };
                    // 783 obf: bootstrap._ckm
                    field_3224: typeof WorldSwitcher;

                    // 783 obf: bootstrap._ciw
                    method_365: () => unknown;

                    // 783 obf: bootstrap._cix
                    method_366: () => unknown;

                    // 783 obf: bootstrap._cjn
                    method_2851: () => { serialize: () => { getData: () => unknown; getPos: () => unknown } };

                    // 783 obf: bootstrap._cje
                    method_2853: (arg0: { method_2785: () => void }) => void;
                };
            }) => class_1) &
                typeof class_1
        )({ field_2814: field_6722 });
        var2.method_2785();
        (var1 as typeof var1 & { method_2858: () => void }).method_2858();
        const var3 = TcpConnectionMessage.createClientMessage(LoginProt.field_3212.field_2066, LoginProt.field_3212.field_2067, undefined);
        var3.packet.method_456(0);
        const var4 = var3.packet.getPos();
        var3.packet.method_456(Number(field_6722.method_365()));
        var3.packet.method_456(Number(field_6722.method_366()));
        (method_5185 as ((arg0: typeof var3) => Uint32Array<ArrayBuffer>) & typeof method_5185)(var3);
        const var5 = var3.packet.getPos();
        let var6 = field_6722.clientParameters.field_3222.value;
        if (var6 === undefined) {
            var6 = '';
        }
        var3.packet.method_465(var6);
        (var3 as typeof var3 & { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(
            field_6722.clientParameters.field_2272.value
        );
        let var7 = field_6722.clientParameters.field_3216.value;
        let var8 = field_6722.clientParameters.field_3217.value;
        if (var7 === undefined) {
            var7 = 0;
        }
        if (var8 === undefined) {
            var8 = 0;
        }
        var3.packet.method_459({
            low: var7,
            high: var8
        });
        let var9 = field_6722.clientParameters.field_3218.value;
        if (var9 === undefined) {
            var9 = '';
        }
        var3.packet.method_465(var9);
        var3.packet.method_454(field_6722.clientParameters.field_2271.value.id);
        var3.packet.method_454(field_6722.clientParameters.field_2270.value.id);
        const var10 = new UID(LocalStoragePath.method_340('player'));
        var10.method_3797();
        var10.method_2850(var3.packet);
        const var11 = field_6722.clientParameters.field_3219.value !== undefined;
        var3.packet.method_454(var11 ? 1 : 0);
        if (var11) {
            (var3 as typeof var3 & { packet: { method_465: (arg0: unknown) => void } }).packet.method_465(
                field_6722.clientParameters.field_3219.value
            );
        }
        const var12 = field_6722.method_2851().serialize();
        var3.packet.method_467(var12.getData(), 0, var12.getPos());
        var3.packet.pos += 7;
        (
            var3 as typeof var3 & { packet: { method_493: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void } }
        ).packet.method_493(field_6725, var5, var3.packet.getPos());
        var3.packet.method_469(var3.packet.getPos() - var4);
        (
            var1 as typeof var1 & {
                method_2173: (arg0: typeof var3) => void;
            }
        ).method_2173(var3);
        (var1 as typeof var1 & { method_2859: () => void }).method_2859();
        field_6722.method_2853(var2);
        field_6733 = field_6731;
    }
};

// 783 obf: bootstrap.ly.q
const field_6731: {
    // 783 obf: bootstrap.id
    id: number;

    // 783 obf: bootstrap._bbq
    execute: () => undefined;
} = {
    // 783 obf: bootstrap.ly.id
    id: 20,

    // 783 obf: bootstrap.ly._bbq
    execute() {
        const var1 = field_6722.field_2649.method_2171();
        if (!(var1 as typeof var1 & { method_2259: () => unknown }).method_2259()) {
            method_5186();
            return;
        }
        if ((var1 as typeof var1 & { method_2860: () => number }).method_2860() < 1) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2861: (arg0: number) => unknown }).method_2861(1);
        field_6734 = (var2 as { g1: () => number }).g1();
        if (field_6734 === CreateConnectReply.field_1891) {
            const var3 = (Isaac as ((arg0: { field_3195: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_3195: field_6725
            });
            const var4 = new Uint32Array(4);
            for (let var5 = 0; var5 < 4; var5++) {
                var4[var5] = field_6725[var5] + 50;
            }
            const var6 = (Isaac as ((arg0: { field_3195: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_3195: var4
            });
            (var1 as typeof var1 & { method_2862: (arg0: unknown, arg1: unknown) => void }).method_2862(var3, var6);
            field_6733 = field_6732;
            (var1 as typeof var1 & { method_2858: () => void }).method_2858();
            (var1 as typeof var1 & { method_2859: () => void }).method_2859();
            (var1 as typeof var1 & { method_3264: () => { setPos: (arg0: number) => void } }).method_3264().setPos(0);
        } else {
            console.log(field_6734);
            (var1 as typeof var1 & { method_2856: () => void }).method_2856();
            field_6733 = field_6728;
        }
    }
};
