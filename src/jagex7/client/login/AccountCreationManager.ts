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
import { class_118 } from '../../unidentified/class_118';
import { ClientState } from '../ClientState';
import { UID } from '../logic/player/UID';
import { CreateAccountReply } from './CreateAccountReply';
import { CreateConnectReply } from './CreateConnectReply';
import { CreateEmailValidateReply } from './CreateEmailValidateReply';
import { CreateNameValidateReply } from './CreateNameValidateReply';
import { CreateSuggestNameStatus } from './CreateSuggestNameStatus';

// 789 obf: bootstrap.bmu.r
let method_5097: () => boolean;
// 789 obf: bootstrap.bmu.n
let method_5098: () => void;

// 789 obf: bootstrap.bmu.X
let field_6445: {
    // 789 obf: bootstrap._cjz
    getMainState: () => number;
    // 789 obf: bootstrap._cig
    field_3255: typeof LoginManager;

    // 789 obf: bootstrap._cka
    method_2229: (arg0: number) => void;
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2227: () =>
            | { method_2248: () => void }
            | { method_2250: () => unknown }
            | { method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2251: () => void }
            | {
                  method_2250: () => boolean;
                  method_2251: () => void;
                  method_2083: (arg0: { packet: unknown }) => void;
                  method_2252: () => void;
              }
            | ServerConnection;
        method_2081: () =>
            | { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void }
            | { method_2082: (arg0: unknown) => unknown; method_2083: (arg0: unknown) => void };
    };
    // 789 obf: bootstrap.clientParameters
    clientParameters: {
        field_3392: { value: string };
        field_2508: { value: string };
        field_2499: { value: unknown };
        field_2502: { value: number };
        field_2503: { value: number };
        field_2504: { value: string };
        field_2498: { value: { id: number } };
        field_2500: { value: { id: number } };
        field_2505: { value: unknown };
    };
    // 789 obf: bootstrap._ckz
    field_2510: typeof WorldSwitcher_;

    // 789 obf: bootstrap._cjq
    method_945: () => number;

    // 789 obf: bootstrap._cjs
    method_946: () => number;

    // 789 obf: bootstrap._ckk
    method_2236: () => { serialize: () => Packet };

    // 789 obf: bootstrap._ckd
    method_2244: (arg0: { method_2179: () => void }) => void;
};
// 789 obf: bootstrap.bmu.a
const field_6446 = 3;
// 789 obf: bootstrap.bmu.z
const field_6447 = true;
// 789 obf: bootstrap.bmu.O
const field_6448 = new Uint32Array(4);
// 789 obf: bootstrap.bmu.e
let field_6449 = 0;
// 789 obf: bootstrap.bmu.o
let field_6450 = 0;
// 789 obf: bootstrap.bmu.m
const field_6451 = {
    // 789 obf: bootstrap.bmu.id
    id: 0
};

// 789 obf: bootstrap.bmu.d
const field_6455 = {
    // 789 obf: bootstrap.bmu.id
    id: 30
};
// 789 obf: bootstrap.bmu.U
let field_6456 = field_6451;

// 789 obf: bootstrap.bmu.c
let field_6457: number;
// 789 obf: bootstrap.bmu.x
let field_6458: number;
// 789 obf: bootstrap.bmu.b
let field_6459: number;
// 789 obf: bootstrap.bmu.P
let field_6460: number;
// 789 obf: bootstrap.bmu.V
let field_6461: number;
// 789 obf: bootstrap.bmu.j
let field_6462: string | undefined;
// 789 obf: bootstrap.bmu.Q
let field_6463 = false;

// 789 obf: bootstrap.bmu.r
method_5097 = (): boolean => {
    return field_6456.id > field_6451.id && field_6456.id < field_6455.id;
};

// 789 obf: bootstrap.bmu.s
const method_5099 = (): boolean => field_6456 === field_6455;

// 789 obf: bootstrap.bmu.T
const field_6465 = 99999999;

// 789 obf: bootstrap.bmu.t
const method_5111 = (arg0: {
    // 789 obf: bootstrap._efg
    packet: { method_289: (arg0: unknown, arg1: number, arg2: unknown) => void };
}) => {
    const var1 = new Packet(518);
    for (let var2 = 0; var2 < 4; var2++) {
        field_6448[var2] = Math.floor(Math.random() * field_6465);
    }
    var1.method_187(10);
    for (let var3 = 0; var3 < 4; var3++) {
        var1.method_196(field_6448[var3]);
    }
    for (let var4 = 0; var4 < 10; var4++) {
        var1.method_196(Math.floor(Math.random() * field_6465));
    }
    var1.method_186(Math.floor(Math.random() * field_6465));
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    arg0.packet.method_289(var1.getData(), 0, var1.getPos());
    return field_6448;
};

// 789 obf: bootstrap.bmu.F
const method_5112 = (): void => {
    (field_6445.field_2370.method_2227() as { method_2248: () => void }).method_2248();
    if (field_6450 < field_6446) {
        field_6449 = 0;
        field_6450++;
        field_6456 = field_6452;
    } else {
        field_6456 = field_6451;
        field_6457 = CreateConnectReply.field_4110;
    }
};

// 789 obf: bootstrap.bmu.q
const method_5113 = (): void => {
    const var1 = field_6445.clientParameters.field_3392.value;
    const var2 = Math.floor(Date.now() / 864e5) - 11745;
    (document as typeof document & { field_3393: string }).field_3393 = 'usrdob=' + var2 + '; version=1; path=/; domain=' + var1;
};

// 789 obf: bootstrap.bmu.n
method_5098 = (): void => {
    field_6456 = field_6452;
    field_6457 = CreateConnectReply.field_3752;
    field_6458 = CreateAccountReply.field_1405;
    field_6459 = CreateEmailValidateReply.field_1405;
    field_6461 = CreateSuggestNameStatus.field_1405;
    field_6460 = CreateNameValidateReply.field_1405;
};

// 789 obf: bootstrap.bmu.R
// 789 obf: bootstrap.bmu
export class AccountCreationManager {
    private constructor() {}

    // 789 obf: bootstrap.bmu._ljo
    static method_2230(): { id: number } {
        return field_6456;
    }

    // 789 obf: bootstrap.bmu._ljq
    static method_3686(): boolean {
        return field_6463;
    }

    // 789 obf: bootstrap.bmu._ljr
    static method_3683(arg0: boolean): void {
        field_6463 = arg0;
    }

    // 789 obf: bootstrap.bmu._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._cig
        field_3255: typeof LoginManager;

        // 789 obf: bootstrap._cka
        method_2229: (arg0: number) => void;
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2227: () =>
                | { method_2248: () => void }
                | { method_2250: () => unknown }
                | { method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2251: () => void }
                | {
                      method_2250: () => boolean;
                      method_2251: () => void;
                      method_2083: (arg0: { packet: unknown }) => void;
                      method_2252: () => void;
                  }
                | ServerConnection;
            method_2081: () =>
                | { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void }
                | { method_2082: (arg0: unknown) => unknown; method_2083: (arg0: unknown) => void };
        };
        // 789 obf: bootstrap.clientParameters
        clientParameters: {
            field_3392: { value: string };
            field_2508: { value: string };
            field_2499: { value: unknown };
            field_2502: { value: number };
            field_2503: { value: number };
            field_2504: { value: string };
            field_2498: { value: { id: number } };
            field_2500: { value: { id: number } };
            field_2505: { value: unknown };
        };
        // 789 obf: bootstrap._ckz
        field_2510: typeof WorldSwitcher_;

        // 789 obf: bootstrap._cjq
        method_945: () => number;

        // 789 obf: bootstrap._cjs
        method_946: () => number;

        // 789 obf: bootstrap._ckk
        method_2236: () => { serialize: () => Packet };

        // 789 obf: bootstrap._ckd
        method_2244: (arg0: { method_2179: () => void }) => void;
    }): void {
        field_6445 = arg0;
    }

    // 789 obf: bootstrap.bmu._cav
    static method_1923(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_2240) {
            method_5098();
        }
    }

    // 789 obf: bootstrap.bmu._ljs
    static method_3681(): void {
        if (field_6445.getMainState() !== ClientState.LOGINSCREEN) {
            return;
        }
        if (field_6445.field_3255.method_2271() || method_5097()) {
            return;
        }
        field_6445.method_2229(ClientState.field_2240);
    }

    // 789 obf: bootstrap.bmu._dwt
    static readonly method_3782: () => boolean = method_5097;

    // 789 obf: bootstrap.bmu._dwr
    static readonly method_2250: () => boolean = method_5099;

    // 789 obf: bootstrap.bmu._ljt
    // 789 obf: bootstrap.bmu.M
    static method_3810(arg0: number): void {
        field_6460 = arg0;
    }

    // 789 obf: bootstrap.bmu._ljv
    // 789 obf: bootstrap.bmu.L
    static method_3691(arg0?: unknown): number {
        return field_6460;
    }

    // 789 obf: bootstrap.bmu._ljx
    // 789 obf: bootstrap.bmu.J
    static method_3811(arg0: number): void {
        field_6461 = arg0;
        field_6462 = undefined;
    }

    // 789 obf: bootstrap.bmu._ljz
    // 789 obf: bootstrap.bmu.H
    static method_3812(arg0: string): void {
        field_6461 = CreateSuggestNameStatus.field_2774;
        field_6462 = arg0;
    }

    // 789 obf: bootstrap.bmu._lka
    // 789 obf: bootstrap.bmu.G
    static method_3689(): number {
        return field_6461 ?? CreateSuggestNameStatus.field_1405;
    }

    // 789 obf: bootstrap.bmu._lkc
    // 789 obf: bootstrap.bmu.E
    static method_3690(): string | undefined {
        return field_6462;
    }

    // 789 obf: bootstrap.bmu._lke
    // 789 obf: bootstrap.bmu.D
    static method_3679(): number {
        return field_6457 ?? CreateConnectReply.field_1405;
    }

    // 789 obf: bootstrap.bmu._lkg
    // 789 obf: bootstrap.bmu.B
    static method_3677(): number {
        return field_6458 ?? CreateAccountReply.field_1405;
    }

    // 789 obf: bootstrap.bmu._lki
    // 789 obf: bootstrap.bmu.y
    static method_3678(): number {
        return field_6459 ?? CreateEmailValidateReply.field_1405;
    }

    // 789 obf: bootstrap.bmu._lkk
    // 789 obf: bootstrap.bmu.v
    static method_3813(arg0: number): void {
        field_6458 = arg0;
    }

    // 789 obf: bootstrap.bmu._lkm
    // 789 obf: bootstrap.bmu.u
    static method_3814(arg0: number): void {
        field_6459 = arg0;
    }

    // 789 obf: bootstrap.bmu._lko
    static readonly method_3815: (arg0: {
        // 789 obf: bootstrap._efg
        packet: { method_289: (arg0: unknown, arg1: number, arg2: unknown) => void };
    }) => Uint32Array = method_5111;

    // 789 obf: bootstrap.bmu._lkv
    static readonly method_3684: () => void = method_5113;

    // 789 obf: bootstrap.bmu._lkx
    static readonly method_3816: () => void = method_5098;

    // 789 obf: bootstrap.bmu._lkz
    // 789 obf: bootstrap.bmu.k
    static method_3680(arg0: unknown): void {
        if (field_6445.getMainState() !== ClientState.field_2240 || !method_5099()) {
            return;
        }
        const var1 = field_6445.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2364);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_186: (arg0: number) => void }).method_186(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_287: (arg0: unknown) => void }).method_287(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_316: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_316(
            field_6448,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_291: (arg0: number) => void }).method_291((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2083(var2 as { packet: unknown });
        field_6459 = CreateEmailValidateReply.field_3752;
    }

    // 789 obf: bootstrap.bmu._llb
    // 789 obf: bootstrap.bmu.i
    static method_3687(arg0: unknown): void {
        if (field_6445.getMainState() !== ClientState.field_2240 || !method_5099()) {
            return;
        }
        const var1 = field_6445.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2367);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_187: (arg0: number) => void }).method_187(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_287: (arg0: unknown) => void }).method_287(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_316: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_316(
            field_6448,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_290: (arg0: number) => void }).method_290((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2083(var2 as { packet: unknown });
        field_6460 = CreateNameValidateReply.field_3752;
    }

    // 789 obf: bootstrap.bmu._llc
    // 789 obf: bootstrap.bmu.h
    static method_3688(): void {
        const var1 = field_6445.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2366);
        var1.method_2083(var2 as { packet: unknown });
        field_6461 = CreateSuggestNameStatus.field_3752;
        field_6462 = undefined;
    }

    // 789 obf: bootstrap.bmu._lld
    // 789 obf: bootstrap.bmu.g
    static method_3682(arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown): void {
        if (field_6445.getMainState() !== ClientState.field_2240 || !method_5099()) {
            return;
        }
        const var1 = field_6445.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2363);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_186: (arg0: number) => void }).method_186(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_287: (arg0: unknown) => void }).method_287(arg0);
        (var3 as { method_287: (arg0: unknown) => void }).method_287(arg1);
        (var3 as { method_187: (arg0: number) => void }).method_187(arg2);
        (var3 as { method_187: (arg0: number) => void }).method_187(arg3 ? 1 : 0);
        (var3 as { method_287: (arg0: unknown) => void }).method_287(arg4);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_316: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_316(
            field_6448,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_291: (arg0: number) => void }).method_291((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2083(var2 as { packet: unknown });
        if (arg2 < 13) {
            field_6463 = true;
            method_5113();
        }
        field_6458 = CreateAccountReply.field_3752;
    }

    // 789 obf: bootstrap.bmu._llf
    // 789 obf: bootstrap.bmu.f
    static method_3685(arg0: unknown): void {
        if ((field_6445.getMainState as typeof field_6445.getMainState | number) !== ClientState.field_2240 || !method_5099()) {
            return;
        }
        const var1 = field_6445.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2365);
        (var2 as { packet: { method_187: (arg0: unknown) => void } }).packet.method_187(arg0);
        var1.method_2083(var2 as { packet: unknown });
    }

    // 789 obf: bootstrap.bmu._rm
    // 789 obf: bootstrap.bmu.K
    static method_142(): void {
        if (field_6456 === field_6451) {
            return;
        }
        if (field_6456 === field_6455) {
            if (!(field_6445.field_2370.method_2227() as { method_2250: () => unknown }).method_2250()) {
                field_6456 = field_6451;
            }
            return;
        }
        const var1 = 2e3;
        field_6449++;
        if (field_6449 > var1) {
            method_5112();
        }
        (field_6456 as typeof field_6456 & { execute: () => void }).execute();
    }
}

// 789 obf: bootstrap.bmu.S
const field_6452: {
    // 789 obf: bootstrap.id
    id: number;

    // 789 obf: bootstrap._bbn
    execute: () => void;
} = {
    // 789 obf: bootstrap.bmu.id
    id: 10,

    // 789 obf: bootstrap.bmu._bbn
    execute(): void {
        (field_6445.field_2370.method_2227() as { method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2249(
            field_6445.field_2510.method_2221()!.method_2206(),

            field_6445.field_2510.method_2221()!.method_2209(),
            (
                GameShell.method_962() as {
                    method_834: () => unknown;
                    method_836: () => unknown;
                    method_838: () => unknown;
                    method_842: () => unknown;
                    method_846: () => unknown;
                    method_850: () => unknown;
                } & { method_844: () => unknown }
            ).method_844()
        );
        (field_6445.field_2370.method_2227() as { method_2251: () => void }).method_2251();
        field_6456 = field_6453;
    }
};

// 789 obf: bootstrap.bmu.A
const field_6453: {
    // 789 obf: bootstrap.id
    id: number;

    // 789 obf: bootstrap._bbn
    execute: () => undefined;
} = {
    // 789 obf: bootstrap.bmu.id
    id: 15,

    // 789 obf: bootstrap.bmu._bbn
    execute() {
        const var1 = field_6445.field_2370.method_2227();
        if (!(var1 as typeof var1 & { method_2250: () => unknown }).method_2250()) {
            return;
        }
        const var2 = (
            class_118 as ((arg0: {
                field_1481: {
                    // 789 obf: bootstrap._cjz
                    getMainState: () => number;
                    // 789 obf: bootstrap._cig
                    field_3255: typeof LoginManager;

                    // 789 obf: bootstrap._cka
                    method_2229: (arg0: number) => void;
                    // 789 obf: bootstrap._clq
                    field_2370: {
                        method_2227: () =>
                            | { method_2248: () => void }
                            | { method_2250: () => unknown }
                            | { method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2251: () => void }
                            | {
                                  method_2250: () => unknown;
                                  method_2251: () => void;
                                  method_2083: (arg0: { packet: unknown }) => void;
                                  method_2252: () => void;
                              }
                            | {
                                  method_2250: () => unknown;
                                  method_2253: () => number;
                                  method_2254: (arg0: number) => { g1: unknown };
                                  method_2255: (arg0: unknown, arg1: unknown) => void;
                                  method_2251: () => void;
                                  method_2252: () => void;
                                  method_3779: () => { setPos: unknown };
                                  method_2248: () => void;
                              };
                        method_2081: () =>
                            | { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void }
                            | { method_2082: (arg0: unknown) => unknown; method_2083: (arg0: unknown) => void };
                    };
                    // 789 obf: bootstrap.clientParameters
                    clientParameters: {
                        field_3392: { value: string };
                        field_2508: { value: string };
                        field_2499: { value: unknown };
                        field_2502: { value: number };
                        field_2503: { value: number };
                        field_2504: { value: string };
                        field_2498: { value: { id: number } };
                        field_2500: { value: { id: number } };
                        field_2505: { value: unknown };
                    };
                    // 789 obf: bootstrap._ckz
                    field_2510: typeof WorldSwitcher_;

                    // 789 obf: bootstrap._cjq
                    method_945: () => unknown;

                    // 789 obf: bootstrap._cjs
                    method_946: () => unknown;

                    // 789 obf: bootstrap._ckk
                    method_2236: () => { serialize: () => { getData: () => unknown; getPos: () => unknown } };

                    // 789 obf: bootstrap._ckd
                    method_2244: (arg0: { method_2179: () => void }) => void;
                };
            }) => class_118) &
                typeof class_118
        )({ field_1481: field_6445 });
        var2.method_2179();
        (var1 as typeof var1 & { method_2251: () => void }).method_2251();
        const var3 = TcpConnectionMessage.createClientMessage(LoginProt.field_2495.field_2251, LoginProt.field_2495.field_2252, undefined);
        var3.packet.method_186(0);
        const var4 = var3.packet.getPos();
        var3.packet.method_186(Number(field_6445.method_945()));
        var3.packet.method_186(Number(field_6445.method_946()));
        (method_5111 as ((arg0: typeof var3) => Uint32Array<ArrayBuffer>) & typeof method_5111)(var3);
        const var5 = var3.packet.getPos();
        let var6 = field_6445.clientParameters.field_2508.value;
        if (var6 === undefined) {
            var6 = '';
        }
        var3.packet.method_287(var6);
        (var3 as typeof var3 & { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(
            field_6445.clientParameters.field_2499.value
        );
        let var7 = field_6445.clientParameters.field_2502.value;
        let var8 = field_6445.clientParameters.field_2503.value;
        if (var7 === undefined) {
            var7 = 0;
        }
        if (var8 === undefined) {
            var8 = 0;
        }
        var3.packet.method_281({
            low: var7,
            high: var8
        });
        let var9 = field_6445.clientParameters.field_2504.value;
        if (var9 === undefined) {
            var9 = '';
        }
        var3.packet.method_287(var9);
        var3.packet.method_187(field_6445.clientParameters.field_2498.value.id);
        var3.packet.method_187(field_6445.clientParameters.field_2500.value.id);
        const var10 = new UID(LocalStoragePath.method_472('player'));
        var10.method_3809();
        var10.method_2235(var3.packet);
        const var11 = field_6445.clientParameters.field_2505.value !== undefined;
        var3.packet.method_187(var11 ? 1 : 0);
        if (var11) {
            (var3 as typeof var3 & { packet: { method_287: (arg0: unknown) => void } }).packet.method_287(
                field_6445.clientParameters.field_2505.value
            );
        }
        const var12 = field_6445.method_2236().serialize();
        var3.packet.method_289(var12.getData(), 0, var12.getPos());
        var3.packet.pos += 7;
        (
            var3 as typeof var3 & { packet: { method_316: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void } }
        ).packet.method_316(field_6448, var5, var3.packet.getPos());
        var3.packet.method_291(var3.packet.getPos() - var4);
        (
            var1 as typeof var1 & {
                method_2083: (arg0: typeof var3) => void;
            }
        ).method_2083(var3);
        (var1 as typeof var1 & { method_2252: () => void }).method_2252();
        field_6445.method_2244(var2);
        field_6456 = field_6454;
    }
};

// 789 obf: bootstrap.bmu.C
const field_6454: {
    // 789 obf: bootstrap.id
    id: number;

    // 789 obf: bootstrap._bbn
    execute: () => undefined;
} = {
    // 789 obf: bootstrap.bmu.id
    id: 20,

    // 789 obf: bootstrap.bmu._bbn
    execute() {
        const var1 = field_6445.field_2370.method_2227();
        if (!(var1 as typeof var1 & { method_2250: () => unknown }).method_2250()) {
            method_5112();
            return;
        }
        if ((var1 as typeof var1 & { method_2253: () => number }).method_2253() < 1) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2254: (arg0: number) => unknown }).method_2254(1);
        field_6457 = (var2 as { g1: () => number }).g1();
        if (field_6457 === CreateConnectReply.field_2774) {
            const var3 = (Isaac as ((arg0: { field_2476: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_2476: field_6448
            });
            const var4 = new Uint32Array(4);
            for (let var5 = 0; var5 < 4; var5++) {
                var4[var5] = field_6448[var5] + 50;
            }
            const var6 = (Isaac as ((arg0: { field_2476: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_2476: var4
            });
            (var1 as typeof var1 & { method_2255: (arg0: unknown, arg1: unknown) => void }).method_2255(var3, var6);
            field_6456 = field_6455;
            (var1 as typeof var1 & { method_2251: () => void }).method_2251();
            (var1 as typeof var1 & { method_2252: () => void }).method_2252();
            (var1 as typeof var1 & { method_3779: () => { setPos: (arg0: number) => void } }).method_3779().setPos(0);
        } else {
            console.log(field_6457);
            (var1 as typeof var1 & { method_2248: () => void }).method_2248();
            field_6456 = field_6451;
        }
    }
};
