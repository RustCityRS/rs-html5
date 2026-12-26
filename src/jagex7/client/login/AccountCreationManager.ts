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
import { ClientState } from '../ClientState';
import { UID } from '../logic/player/UID';
import { CreateAccountReply } from './CreateAccountReply';
import { CreateConnectReply } from './CreateConnectReply';
import { CreateEmailValidateReply } from './CreateEmailValidateReply';
import { CreateNameValidateReply } from './CreateNameValidateReply';
import { CreateSuggestNameStatus } from './CreateSuggestNameStatus';
import { UserDetails } from './UserDetails';

// 854 obf: bootstrap.bel.D
let method_5376: () => boolean;
// 854 obf: bootstrap.bel.j
let method_5377: () => void;

// 854 obf: bootstrap.bel.W
let field_7022: {
    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap._civ
    field_3393: typeof LoginManager;

    // 854 obf: bootstrap._ckp
    method_2985: (arg0: number) => void;
    // 854 obf: bootstrap._cmn
    field_3052: {
        getLobbyConnection: () =>
            | { method_3474: () => void }
            | { method_2917: () => unknown }
            | { method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_3477: () => void }
            | {
                  method_2917: () => boolean;
                  method_3477: () => void;
                  method_2436: (arg0: { packet: unknown }) => void;
                  method_3476: () => void;
              }
            | ServerConnection;
        getConnection: () =>
            | { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void }
            | { method_2435: (arg0: unknown) => unknown; method_2436: (arg0: unknown) => void };
    };
    // 854 obf: bootstrap.clientParameters
    clientParameters: {
        field_2606: { value: string };
        field_2618: { value: string };
        field_2598: { value: unknown };
        field_2608: { value: number };
        field_2609: { value: number };
        field_2621: { value: string };
        field_2597: { value: { id: number } };
        field_2586: { value: { id: number } };
        field_2612: { value: unknown };
    };
    // 854 obf: bootstrap._clx
    field_3697: typeof WorldSwitcher;

    // 854 obf: bootstrap._ckh
    method_1202: () => number;

    // 854 obf: bootstrap._cki
    method_1203: () => number;

    // 854 obf: bootstrap._clf
    method_3936: () => { serialize: () => Packet };

    // 854 obf: bootstrap._ckr
    method_3937: (arg0: { method_3915: () => void }) => void;
};
// 854 obf: bootstrap.bel.b
const field_7023 = 3;
// 854 obf: bootstrap.bel.J
const field_7024 = true;
// 854 obf: bootstrap.bel.P
const field_7025 = new Uint32Array(4);
// 854 obf: bootstrap.bel.n
let field_7026 = 0;
// 854 obf: bootstrap.bel.y
let field_7027 = 0;
// 854 obf: bootstrap.bel.x
const field_7028 = {
    // 854 obf: bootstrap.bel.id
    id: 0
};

// 854 obf: bootstrap.bel.m
const field_7032 = {
    // 854 obf: bootstrap.bel.id
    id: 30
};
// 854 obf: bootstrap.bel.V
let field_7033 = field_7028;

// 854 obf: bootstrap.bel.g
let field_7034: number;
// 854 obf: bootstrap.bel.I
let field_7035: number;
// 854 obf: bootstrap.bel.c
let field_7036: number;
// 854 obf: bootstrap.bel.Q
let field_7037: number;
// 854 obf: bootstrap.bel.X
let field_7038: number;
// 854 obf: bootstrap.bel.t
let field_7039: string | undefined;
// 854 obf: bootstrap.bel.R
let field_7040 = false;

// 854 obf: bootstrap.bel.D
method_5376 = (): boolean => {
    return field_7033.id > field_7028.id && field_7033.id < field_7032.id;
};

// 854 obf: bootstrap.bel.F
const method_5378 = (): boolean => field_7033 === field_7032;

// 854 obf: bootstrap.bel.U
const field_7042 = 99999999;

// 854 obf: bootstrap.bel.o
const method_5390 = (arg0: {
    // 854 obf: bootstrap._efe
    packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void };
}) => {
    const var1 = new (Packet as typeof Packet & (new (arg0: number) => unknown))(518);
    for (let var2 = 0; var2 < 4; var2++) {
        field_7025[var2] = Math.floor(Math.random() * field_7042);
    }
    (var1 as { method_149: (arg0: number) => void }).method_149(10);
    for (let var3 = 0; var3 < 4; var3++) {
        (var1 as { method_153: (arg0: number) => void }).method_153(field_7025[var3]);
    }
    for (let var4 = 0; var4 < 10; var4++) {
        (var1 as { method_153: (arg0: number) => void }).method_153(Math.floor(Math.random() * field_7042));
    }
    (var1 as { method_151: (arg0: number) => void }).method_151(Math.floor(Math.random() * field_7042));
    (var1 as { rsaEncrypt: (arg0: number[], arg1: number[]) => void }).rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    arg0.packet.pArrayBuffer((var1 as { getData: () => unknown }).getData(), 0, (var1 as { getPos: () => unknown }).getPos());
    return field_7025;
};

// 854 obf: bootstrap.bel.N
const method_5391 = (): void => {
    (field_7022.field_3052.getLobbyConnection() as { method_3474: () => void }).method_3474();
    if (field_7027 < field_7023) {
        field_7026 = 0;
        field_7027++;
        field_7033 = field_7029;
    } else {
        field_7033 = field_7028;
        field_7034 = CreateConnectReply.field_3527;
    }
};

// 854 obf: bootstrap.bel.k
const method_5392 = (): void => {
    const var1 = field_7022.clientParameters.field_2606.value;
    const var2 = Math.floor(Date.now() / 864e5) - 11745;
    (document as typeof document & { field_3379: string }).field_3379 = 'usrdob=' + var2 + '; version=1; path=/; domain=' + var1;
};

// 854 obf: bootstrap.bel.j
method_5377 = (): void => {
    field_7033 = field_7029;
    field_7034 = CreateConnectReply.field_3439;
    field_7035 = CreateAccountReply.field_648;
    field_7036 = CreateEmailValidateReply.field_648;
    field_7038 = CreateSuggestNameStatus.field_648;
    field_7037 = CreateNameValidateReply.field_648;
};

// 854 obf: bootstrap.bel.S
// 854 obf: bootstrap.bel
export class AccountCreationManager {
    private constructor() {}

    // 854 obf: bootstrap.bel._ltm
    static method_3932(): { id: number } {
        return field_7033;
    }

    // 854 obf: bootstrap.bel._ltn
    static method_3566(): boolean {
        return field_7040;
    }

    // 854 obf: bootstrap.bel._lto
    static method_3563(arg0: boolean): void {
        field_7040 = arg0;
    }

    // 854 obf: bootstrap.bel._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._civ
        field_3393: typeof LoginManager;

        // 854 obf: bootstrap._ckp
        method_2985: (arg0: number) => void;
        // 854 obf: bootstrap._cmn
        field_3052: {
            getLobbyConnection: () =>
                | { method_3474: () => void }
                | { method_2917: () => unknown }
                | { method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_3477: () => void }
                | {
                      method_2917: () => boolean;
                      method_3477: () => void;
                      method_2436: (arg0: { packet: unknown }) => void;
                      method_3476: () => void;
                  }
                | ServerConnection;
            getConnection: () =>
                | { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void }
                | { method_2435: (arg0: unknown) => unknown; method_2436: (arg0: unknown) => void };
        };
        // 854 obf: bootstrap.clientParameters
        clientParameters: {
            field_2606: { value: string };
            field_2618: { value: string };
            field_2598: { value: unknown };
            field_2608: { value: number };
            field_2609: { value: number };
            field_2621: { value: string };
            field_2597: { value: { id: number } };
            field_2586: { value: { id: number } };
            field_2612: { value: unknown };
        };
        // 854 obf: bootstrap._clx
        field_3697: typeof WorldSwitcher;

        // 854 obf: bootstrap._ckh
        method_1202: () => number;

        // 854 obf: bootstrap._cki
        method_1203: () => number;

        // 854 obf: bootstrap._clf
        method_3936: () => { serialize: () => Packet };

        // 854 obf: bootstrap._ckr
        method_3937: (arg0: { method_3915: () => void }) => void;
    }): void {
        field_7022 = arg0;
    }

    // 854 obf: bootstrap.bel._cau
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_3410) {
            method_5377();
        }
    }

    // 854 obf: bootstrap.bel._ltp
    static method_3561(): void {
        if (field_7022.getMainState() !== ClientState.LOGINSCREEN) {
            return;
        }
        if (field_7022.field_3393.method_2909() || method_5376()) {
            return;
        }
        field_7022.method_2985(ClientState.field_3410);
    }

    // 854 obf: bootstrap.bel._dwq
    static readonly method_3470: () => boolean = method_5376;

    // 854 obf: bootstrap.bel._dwo
    static readonly method_2917: () => boolean = method_5378;

    // 854 obf: bootstrap.bel._ltr
    // 854 obf: bootstrap.bel.G
    static method_3790(arg0: number): void {
        field_7037 = arg0;
    }

    // 854 obf: bootstrap.bel._ltt
    // 854 obf: bootstrap.bel.E
    static method_3571(arg0?: unknown): number {
        return field_7037;
    }

    // 854 obf: bootstrap.bel._ltv
    // 854 obf: bootstrap.bel.C
    static method_3791(arg0: number): void {
        field_7038 = arg0;
        field_7039 = undefined;
    }

    // 854 obf: bootstrap.bel._ltw
    // 854 obf: bootstrap.bel.B
    static method_3792(arg0: string): void {
        field_7038 = CreateSuggestNameStatus.field_2027;
        field_7039 = arg0;
    }

    // 854 obf: bootstrap.bel._ltx
    // 854 obf: bootstrap.bel.A
    static method_3569(): number {
        return field_7038 ?? CreateSuggestNameStatus.field_648;
    }

    // 854 obf: bootstrap.bel._ltz
    // 854 obf: bootstrap.bel.z
    static method_3570(): string | undefined {
        return field_7039;
    }

    // 854 obf: bootstrap.bel._lub
    // 854 obf: bootstrap.bel.v
    static method_3559(): number {
        return field_7034 ?? CreateConnectReply.field_648;
    }

    // 854 obf: bootstrap.bel._lud
    // 854 obf: bootstrap.bel.u
    static method_3557(): number {
        return field_7035 ?? CreateAccountReply.field_648;
    }

    // 854 obf: bootstrap.bel._luf
    // 854 obf: bootstrap.bel.s
    static method_3558(): number {
        return field_7036 ?? CreateEmailValidateReply.field_648;
    }

    // 854 obf: bootstrap.bel._luh
    // 854 obf: bootstrap.bel.r
    static method_3789(arg0: number): void {
        field_7035 = arg0;
    }

    // 854 obf: bootstrap.bel._lui
    // 854 obf: bootstrap.bel.q
    static method_3788(arg0: number): void {
        field_7036 = arg0;
    }

    // 854 obf: bootstrap.bel._luk
    static readonly method_4013: (arg0: {
        // 854 obf: bootstrap._efe
        packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void };
    }) => Uint32Array = method_5390;

    // 854 obf: bootstrap.bel._lur
    static readonly method_3564: () => void = method_5392;

    // 854 obf: bootstrap.bel._lus
    static readonly method_4014: () => void = method_5377;

    // 854 obf: bootstrap.bel._lut
    // 854 obf: bootstrap.bel.i
    static method_3560(arg0: unknown): void {
        if (field_7022.getMainState() !== ClientState.field_3410 || !method_5378()) {
            return;
        }
        const var1 = field_7022.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_3045);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_151: (arg0: number) => void }).method_151(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_159: (arg0: unknown) => void }).method_159(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_185: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_185(
            field_7025,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_162: (arg0: number) => void }).method_162((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2436(var2 as { packet: unknown });
        field_7036 = CreateEmailValidateReply.field_3439;
    }

    // 854 obf: bootstrap.bel._luu
    // 854 obf: bootstrap.bel.h
    static method_3567(arg0: unknown): void {
        if (field_7022.getMainState() !== ClientState.field_3410 || !method_5378()) {
            return;
        }
        const var1 = field_7022.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_3048);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_149: (arg0: number) => void }).method_149(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_159: (arg0: unknown) => void }).method_159(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_185: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_185(
            field_7025,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_161: (arg0: number) => void }).method_161((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2436(var2 as { packet: unknown });
        field_7037 = CreateNameValidateReply.field_3439;
    }

    // 854 obf: bootstrap.bel._luw
    // 854 obf: bootstrap.bel.e
    static method_3568(): void {
        const var1 = field_7022.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_3047);
        var1.method_2436(var2 as { packet: unknown });
        field_7038 = CreateSuggestNameStatus.field_3439;
        field_7039 = undefined;
    }

    // 854 obf: bootstrap.bel._lux
    // 854 obf: bootstrap.bel.d
    static method_3562(arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown): void {
        if (field_7022.getMainState() !== ClientState.field_3410 || !method_5378()) {
            return;
        }
        const var1 = field_7022.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_3044);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_151: (arg0: number) => void }).method_151(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_159: (arg0: unknown) => void }).method_159(arg0);
        (var3 as { method_159: (arg0: unknown) => void }).method_159(arg1);
        (var3 as { method_149: (arg0: number) => void }).method_149(arg2);
        (var3 as { method_149: (arg0: number) => void }).method_149(arg3 ? 1 : 0);
        (var3 as { method_159: (arg0: unknown) => void }).method_159(arg4);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_185: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_185(
            field_7025,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_162: (arg0: number) => void }).method_162((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2436(var2 as { packet: unknown });
        if (arg2 < 13) {
            field_7040 = true;
            method_5392();
        }
        field_7035 = CreateAccountReply.field_3439;
    }

    // 854 obf: bootstrap.bel._luz
    // 854 obf: bootstrap.bel.a
    static method_3565(arg0: unknown): void {
        if ((field_7022.getMainState as typeof field_7022.getMainState | number) !== ClientState.field_3410 || !method_5378()) {
            return;
        }
        const var1 = field_7022.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_3046);
        (var2 as { packet: { method_149: (arg0: unknown) => void } }).packet.method_149(arg0);
        var1.method_2436(var2 as { packet: unknown });
    }

    // 854 obf: bootstrap.bel._rz
    // 854 obf: bootstrap.bel.L
    static method_291(): void {
        if (field_7033 === field_7028) {
            return;
        }
        if (field_7033 === field_7032) {
            if (!(field_7022.field_3052.getLobbyConnection() as { method_2917: () => unknown }).method_2917()) {
                field_7033 = field_7028;
            }
            return;
        }
        const var1 = 2e3;
        field_7026++;
        if (field_7026 > var1) {
            method_5391();
        }
        (field_7033 as typeof field_7033 & { execute: () => void }).execute();
    }
}

// 854 obf: bootstrap.bel.T
const field_7029: {
    // 854 obf: bootstrap.id
    id: number;

    // 854 obf: bootstrap._bcb
    execute: () => void;
} = {
    // 854 obf: bootstrap.bel.id
    id: 10,

    // 854 obf: bootstrap.bel._bcb
    execute(): void {
        (field_7022.field_3052.getLobbyConnection() as { method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_3468(
            field_7022.field_3697.method_2882()!.method_2289(),

            field_7022.field_3697.method_2882()!.method_2296(),
            (
                GameShell.method_1219() as {
                    method_1184: () => unknown;
                    method_1186: () => unknown;
                    method_1188: () => unknown;
                    method_1192: () => unknown;
                    method_1196: () => unknown;
                    method_1200: () => unknown;
                } & { method_1194: () => unknown }
            ).method_1194()
        );
        (field_7022.field_3052.getLobbyConnection() as { method_3477: () => void }).method_3477();
        field_7033 = field_7030;
    }
};

// 854 obf: bootstrap.bel.K
const field_7030: {
    // 854 obf: bootstrap.id
    id: number;

    // 854 obf: bootstrap._bcb
    execute: () => undefined;
} = {
    // 854 obf: bootstrap.bel.id
    id: 15,

    // 854 obf: bootstrap.bel._bcb
    execute() {
        const var1 = field_7022.field_3052.getLobbyConnection();
        if (!(var1 as typeof var1 & { method_2917: () => unknown }).method_2917()) {
            return;
        }
        const var2 = (
            UserDetails as ((arg0: {
                field_2833: {
                    // 854 obf: bootstrap._ckn
                    getMainState: () => number;
                    // 854 obf: bootstrap._civ
                    field_3393: typeof LoginManager;

                    // 854 obf: bootstrap._ckp
                    method_2985: (arg0: number) => void;
                    // 854 obf: bootstrap._cmn
                    field_3052: {
                        getLobbyConnection: () =>
                            | { method_3474: () => void }
                            | { method_2917: () => unknown }
                            | { method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_3477: () => void }
                            | {
                                  method_2917: () => unknown;
                                  method_3477: () => void;
                                  method_2436: (arg0: { packet: unknown }) => void;
                                  method_3476: () => void;
                              }
                            | {
                                  method_2917: () => unknown;
                                  method_3471: () => number;
                                  method_3472: (arg0: number) => { g1: unknown };
                                  method_3469: (arg0: unknown, arg1: unknown) => void;
                                  method_3477: () => void;
                                  method_3476: () => void;
                                  method_3465: () => { setPos: unknown };
                                  method_3474: () => void;
                              };
                        getConnection: () =>
                            | { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void }
                            | { method_2435: (arg0: unknown) => unknown; method_2436: (arg0: unknown) => void };
                    };
                    // 854 obf: bootstrap.clientParameters
                    clientParameters: {
                        field_2606: { value: string };
                        field_2618: { value: string };
                        field_2598: { value: unknown };
                        field_2608: { value: number };
                        field_2609: { value: number };
                        field_2621: { value: string };
                        field_2597: { value: { id: number } };
                        field_2586: { value: { id: number } };
                        field_2612: { value: unknown };
                    };
                    // 854 obf: bootstrap._clx
                    field_3697: typeof WorldSwitcher;

                    // 854 obf: bootstrap._ckh
                    method_1202: () => unknown;

                    // 854 obf: bootstrap._cki
                    method_1203: () => unknown;

                    // 854 obf: bootstrap._clf
                    method_3936: () => { serialize: () => { getData: () => unknown; getPos: () => unknown } };

                    // 854 obf: bootstrap._ckr
                    method_3937: (arg0: { method_3915: () => void }) => void;
                };
            }) => UserDetails) &
                typeof UserDetails
        )({ field_2833: field_7022 });
        var2.method_3915();
        (var1 as typeof var1 & { method_3477: () => void }).method_3477();
        const var3 = TcpConnectionMessage.createClientMessage(LoginProt.field_4102.field_2390, LoginProt.field_4102.field_2391, undefined);
        var3.packet.method_151(0);
        const var4 = var3.packet.getPos();
        var3.packet.method_151(Number(field_7022.method_1202()));
        var3.packet.method_151(Number(field_7022.method_1203()));
        (method_5390 as ((arg0: typeof var3) => Uint32Array<ArrayBuffer>) & typeof method_5390)(var3);
        const var5 = var3.packet.getPos();
        let var6 = field_7022.clientParameters.field_2618.value;
        if (var6 === undefined) {
            var6 = '';
        }
        var3.packet.method_159(var6);
        (var3 as typeof var3 & { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(
            field_7022.clientParameters.field_2598.value
        );
        let var7 = field_7022.clientParameters.field_2608.value;
        let var8 = field_7022.clientParameters.field_2609.value;
        if (var7 === undefined) {
            var7 = 0;
        }
        if (var8 === undefined) {
            var8 = 0;
        }
        var3.packet.method_154({
            low: var7,
            high: var8
        });
        let var9 = field_7022.clientParameters.field_2621.value;
        if (var9 === undefined) {
            var9 = '';
        }
        var3.packet.method_159(var9);
        var3.packet.method_149(field_7022.clientParameters.field_2597.value.id);
        var3.packet.method_149(field_7022.clientParameters.field_2586.value.id);
        const var10 = new UID(LocalStoragePath.method_258('player'));
        var10.method_4008();
        var10.method_3935(var3.packet);
        const var11 = field_7022.clientParameters.field_2612.value !== undefined;
        var3.packet.method_149(var11 ? 1 : 0);
        if (var11) {
            (var3 as typeof var3 & { packet: { method_159: (arg0: unknown) => void } }).packet.method_159(
                field_7022.clientParameters.field_2612.value
            );
        }
        const var12 = field_7022.method_3936().serialize();
        var3.packet.pArrayBuffer(var12.getData(), 0, var12.getPos());
        var3.packet.pos += 7;
        (
            var3 as typeof var3 & { packet: { method_185: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void } }
        ).packet.method_185(field_7025, var5, var3.packet.getPos());
        var3.packet.method_162(var3.packet.getPos() - var4);
        (
            var1 as typeof var1 & {
                method_2436: (arg0: typeof var3) => void;
            }
        ).method_2436(var3);
        (var1 as typeof var1 & { method_3476: () => void }).method_3476();
        field_7022.method_3937(var2);
        field_7033 = field_7031;
    }
};

// 854 obf: bootstrap.bel.M
const field_7031: {
    // 854 obf: bootstrap.id
    id: number;

    // 854 obf: bootstrap._bcb
    execute: () => undefined;
} = {
    // 854 obf: bootstrap.bel.id
    id: 20,

    // 854 obf: bootstrap.bel._bcb
    execute() {
        const var1 = field_7022.field_3052.getLobbyConnection();
        if (!(var1 as typeof var1 & { method_2917: () => unknown }).method_2917()) {
            method_5391();
            return;
        }
        if ((var1 as typeof var1 & { method_3471: () => number }).method_3471() < 1) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_3472: (arg0: number) => unknown }).method_3472(1);
        field_7034 = (var2 as { g1: () => number }).g1();
        if (field_7034 === CreateConnectReply.field_2027) {
            const var3 = (Isaac as ((arg0: { field_4053: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_4053: field_7025
            });
            const var4 = new Uint32Array(4);
            for (let var5 = 0; var5 < 4; var5++) {
                var4[var5] = field_7025[var5] + 50;
            }
            const var6 = (Isaac as ((arg0: { field_4053: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_4053: var4
            });
            (var1 as typeof var1 & { method_3469: (arg0: unknown, arg1: unknown) => void }).method_3469(var3, var6);
            field_7033 = field_7032;
            (var1 as typeof var1 & { method_3477: () => void }).method_3477();
            (var1 as typeof var1 & { method_3476: () => void }).method_3476();
            (var1 as typeof var1 & { method_3465: () => { setPos: (arg0: number) => void } }).method_3465().setPos(0);
        } else {
            console.log(field_7034);
            (var1 as typeof var1 & { method_3474: () => void }).method_3474();
            field_7033 = field_7028;
        }
    }
};
