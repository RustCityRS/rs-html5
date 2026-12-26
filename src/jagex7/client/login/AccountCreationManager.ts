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
import { class_9 } from '../../unidentified/class_9';
import { ClientState } from '../ClientState';
import { UID } from '../logic/player/UID';
import { CreateAccountReply } from './CreateAccountReply';
import { CreateConnectReply } from './CreateConnectReply';
import { CreateEmailValidateReply } from './CreateEmailValidateReply';
import { CreateNameValidateReply } from './CreateNameValidateReply';
import { CreateSuggestNameStatus } from './CreateSuggestNameStatus';

// 822 obf: bootstrap.bhl.B
let method_5065: () => boolean;
// 822 obf: bootstrap.bhl.M
let method_5066: () => void;

// 822 obf: bootstrap.bhl.V
let field_6627: {
    // 822 obf: bootstrap._ckb
    getMainState: () => number;
    // 822 obf: bootstrap._cik
    field_2578: typeof LoginManager;

    // 822 obf: bootstrap._ckc
    method_3022: (arg0: number) => void;
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2086: () =>
            | { method_3139: () => void }
            | { method_2174: () => unknown }
            | { method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_3142: () => void }
            | {
                  method_2174: () => boolean;
                  method_3142: () => void;
                  method_2088: (arg0: { packet: unknown }) => void;
                  method_3141: () => void;
              }
            | ServerConnection;
        method_2343: () =>
            | { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void }
            | { method_2087: (arg0: unknown) => unknown; method_2088: (arg0: unknown) => void };
    };
    // 822 obf: bootstrap.clientParameters
    clientParameters: {
        field_2561: { value: string };
        field_2760: { value: string };
        field_2565: { value: unknown };
        field_2752: { value: number };
        field_2753: { value: number };
        field_2763: { value: string };
        field_2564: { value: { id: number } };
        field_2563: { value: { id: number } };
        field_2754: { value: unknown };
    };
    // 822 obf: bootstrap._clf
    field_3415: typeof WorldSwitcher;

    // 822 obf: bootstrap._cjv
    method_996: () => number;

    // 822 obf: bootstrap._cjw
    method_997: () => number;

    // 822 obf: bootstrap._ckt
    method_3870: () => { serialize: () => Packet };

    // 822 obf: bootstrap._ckg
    method_3871: (arg0: { method_1916: () => void }) => void;
};
// 822 obf: bootstrap.bhl.b
const field_6628 = 3;
// 822 obf: bootstrap.bhl.v
const field_6629 = true;
// 822 obf: bootstrap.bhl.E
const field_6630 = new Uint32Array(4);
// 822 obf: bootstrap.bhl.q
let field_6631 = 0;
// 822 obf: bootstrap.bhl.t
let field_6632 = 0;
// 822 obf: bootstrap.bhl.s
const field_6633 = {
    // 822 obf: bootstrap.bhl.id
    id: 0
};

// 822 obf: bootstrap.bhl.k
const field_6637 = {
    // 822 obf: bootstrap.bhl.id
    id: 30
};
// 822 obf: bootstrap.bhl.R
let field_6638 = field_6633;

// 822 obf: bootstrap.bhl.e
let field_6639: number;
// 822 obf: bootstrap.bhl.u
let field_6640: number;
// 822 obf: bootstrap.bhl.c
let field_6641: number;
// 822 obf: bootstrap.bhl.F
let field_6642: number;
// 822 obf: bootstrap.bhl.T
let field_6643: number;
// 822 obf: bootstrap.bhl.r
let field_6644: string | undefined;
// 822 obf: bootstrap.bhl.I
let field_6645 = false;

// 822 obf: bootstrap.bhl.B
method_5065 = (): boolean => {
    return field_6638.id > field_6633.id && field_6638.id < field_6637.id;
};

// 822 obf: bootstrap.bhl.C
const method_5067 = (): boolean => field_6638 === field_6637;

// 822 obf: bootstrap.bhl.Q
const field_6647 = 99999999;

// 822 obf: bootstrap.bhl.S
const method_5079 = (arg0: {
    // 822 obf: bootstrap._ehr
    packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void };
}) => {
    const var1 = new Packet(518);
    for (let var2 = 0; var2 < 4; var2++) {
        field_6630[var2] = Math.floor(Math.random() * field_6647);
    }
    var1.method_119(10);
    for (let var3 = 0; var3 < 4; var3++) {
        var1.method_120(field_6630[var3]);
    }
    for (let var4 = 0; var4 < 10; var4++) {
        var1.method_120(Math.floor(Math.random() * field_6647));
    }
    var1.method_118(Math.floor(Math.random() * field_6647));
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    arg0.packet.pArrayBuffer(var1.getData(), 0, var1.getPos());
    return field_6630;
};

// 822 obf: bootstrap.bhl.z
const method_5080 = (): void => {
    (field_6627.field_2356.method_2086() as { method_3139: () => void }).method_3139();
    if (field_6632 < field_6628) {
        field_6631 = 0;
        field_6632++;
        field_6638 = field_6634;
    } else {
        field_6638 = field_6633;
        field_6639 = CreateConnectReply.field_4065;
    }
};

// 822 obf: bootstrap.bhl.O
const method_5081 = (): void => {
    const var1 = field_6627.clientParameters.field_2561.value;
    const var2 = Math.floor(Date.now() / 864e5) - 11745;
    (document as typeof document & { field_2566: string }).field_2566 = 'usrdob=' + var2 + '; version=1; path=/; domain=' + var1;
};

// 822 obf: bootstrap.bhl.M
method_5066 = (): void => {
    field_6638 = field_6634;
    field_6639 = CreateConnectReply.field_2918;
    field_6640 = CreateAccountReply.field_1573;
    field_6641 = CreateEmailValidateReply.field_1573;
    field_6643 = CreateSuggestNameStatus.field_1573;
    field_6642 = CreateNameValidateReply.field_1573;
};

// 822 obf: bootstrap.bhl.N
// 822 obf: bootstrap.bhl
export class AccountCreationManager {
    private constructor() {}

    // 822 obf: bootstrap.bhl._lob
    static method_3872(): { id: number } {
        return field_6638;
    }

    // 822 obf: bootstrap.bhl._loe
    static method_3845(): boolean {
        return field_6645;
    }

    // 822 obf: bootstrap.bhl._loh
    static method_3842(arg0: boolean): void {
        field_6645 = arg0;
    }

    // 822 obf: bootstrap.bhl._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._cik
        field_2578: typeof LoginManager;

        // 822 obf: bootstrap._ckc
        method_3022: (arg0: number) => void;
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2086: () =>
                | { method_3139: () => void }
                | { method_2174: () => unknown }
                | { method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_3142: () => void }
                | {
                      method_2174: () => boolean;
                      method_3142: () => void;
                      method_2088: (arg0: { packet: unknown }) => void;
                      method_3141: () => void;
                  }
                | ServerConnection;
            method_2343: () =>
                | { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void }
                | { method_2087: (arg0: unknown) => unknown; method_2088: (arg0: unknown) => void };
        };
        // 822 obf: bootstrap.clientParameters
        clientParameters: {
            field_2561: { value: string };
            field_2760: { value: string };
            field_2565: { value: unknown };
            field_2752: { value: number };
            field_2753: { value: number };
            field_2763: { value: string };
            field_2564: { value: { id: number } };
            field_2563: { value: { id: number } };
            field_2754: { value: unknown };
        };
        // 822 obf: bootstrap._clf
        field_3415: typeof WorldSwitcher;

        // 822 obf: bootstrap._cjv
        method_996: () => number;

        // 822 obf: bootstrap._cjw
        method_997: () => number;

        // 822 obf: bootstrap._ckt
        method_3870: () => { serialize: () => Packet };

        // 822 obf: bootstrap._ckg
        method_3871: (arg0: { method_1916: () => void }) => void;
    }): void {
        field_6627 = arg0;
    }

    // 822 obf: bootstrap.bhl._car
    static method_2255(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_3249) {
            method_5066();
        }
    }

    // 822 obf: bootstrap.bhl._loj
    static method_3840(): void {
        if (field_6627.getMainState() !== ClientState.LOGINSCREEN) {
            return;
        }
        if (field_6627.field_2578.method_3413() || method_5065()) {
            return;
        }
        field_6627.method_3022(ClientState.field_3249);
    }

    // 822 obf: bootstrap.bhl._dyz
    static readonly method_3135: () => boolean = method_5065;

    // 822 obf: bootstrap.bhl._dyy
    static readonly method_2174: () => boolean = method_5067;

    // 822 obf: bootstrap.bhl._lok
    // 822 obf: bootstrap.bhl.n
    static method_3102(arg0: number): void {
        field_6642 = arg0;
    }

    // 822 obf: bootstrap.bhl._lol
    // 822 obf: bootstrap.bhl.m
    static method_3850(arg0?: unknown): number {
        return field_6642;
    }

    // 822 obf: bootstrap.bhl._lon
    // 822 obf: bootstrap.bhl.j
    static method_3103(arg0: number): void {
        field_6643 = arg0;
        field_6644 = undefined;
    }

    // 822 obf: bootstrap.bhl._lop
    // 822 obf: bootstrap.bhl.i
    static method_3104(arg0: string): void {
        field_6643 = CreateSuggestNameStatus.field_2372;
        field_6644 = arg0;
    }

    // 822 obf: bootstrap.bhl._loq
    // 822 obf: bootstrap.bhl.h
    static method_3848(): number {
        return field_6643 ?? CreateSuggestNameStatus.field_1573;
    }

    // 822 obf: bootstrap.bhl._los
    // 822 obf: bootstrap.bhl.g
    static method_3849(): string | undefined {
        return field_6644;
    }

    // 822 obf: bootstrap.bhl._lou
    // 822 obf: bootstrap.bhl.d
    static method_3838(): number {
        return field_6639 ?? CreateConnectReply.field_1573;
    }

    // 822 obf: bootstrap.bhl._low
    // 822 obf: bootstrap.bhl.a
    static method_3836(): number {
        return field_6640 ?? CreateAccountReply.field_1573;
    }

    // 822 obf: bootstrap.bhl._loy
    // 822 obf: bootstrap.bhl.Y
    static method_3837(): number {
        return field_6641 ?? CreateEmailValidateReply.field_1573;
    }

    // 822 obf: bootstrap.bhl._lpa
    // 822 obf: bootstrap.bhl.W
    static method_3101(arg0: number): void {
        field_6640 = arg0;
    }

    // 822 obf: bootstrap.bhl._lpc
    // 822 obf: bootstrap.bhl.U
    static method_3100(arg0: number): void {
        field_6641 = arg0;
    }

    // 822 obf: bootstrap.bhl._lpe
    static readonly method_3873: (arg0: {
        // 822 obf: bootstrap._ehr
        packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void };
    }) => Uint32Array = method_5079;

    // 822 obf: bootstrap.bhl._lpj
    static readonly method_3843: () => void = method_5081;

    // 822 obf: bootstrap.bhl._lpk
    static readonly method_3874: () => void = method_5066;

    // 822 obf: bootstrap.bhl._lpl
    // 822 obf: bootstrap.bhl.L
    static method_3839(arg0: unknown): void {
        if (field_6627.getMainState() !== ClientState.field_3249 || !method_5067()) {
            return;
        }
        const var1 = field_6627.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_2016);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_118: (arg0: number) => void }).method_118(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_825: (arg0: unknown) => void }).method_825(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_851: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_851(
            field_6630,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_828: (arg0: number) => void }).method_828((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2088(var2 as { packet: unknown });
        field_6641 = CreateEmailValidateReply.field_2918;
    }

    // 822 obf: bootstrap.bhl._lpn
    // 822 obf: bootstrap.bhl.K
    static method_3846(arg0: unknown): void {
        if (field_6627.getMainState() !== ClientState.field_3249 || !method_5067()) {
            return;
        }
        const var1 = field_6627.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_2019);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_119: (arg0: number) => void }).method_119(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_825: (arg0: unknown) => void }).method_825(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_851: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_851(
            field_6630,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_827: (arg0: number) => void }).method_827((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2088(var2 as { packet: unknown });
        field_6642 = CreateNameValidateReply.field_2918;
    }

    // 822 obf: bootstrap.bhl._lpo
    // 822 obf: bootstrap.bhl.J
    static method_3847(): void {
        const var1 = field_6627.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_2018);
        var1.method_2088(var2 as { packet: unknown });
        field_6643 = CreateSuggestNameStatus.field_2918;
        field_6644 = undefined;
    }

    // 822 obf: bootstrap.bhl._lpq
    // 822 obf: bootstrap.bhl.H
    static method_3841(arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown): void {
        if (field_6627.getMainState() !== ClientState.field_3249 || !method_5067()) {
            return;
        }
        const var1 = field_6627.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_2015);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_118: (arg0: number) => void }).method_118(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_825: (arg0: unknown) => void }).method_825(arg0);
        (var3 as { method_825: (arg0: unknown) => void }).method_825(arg1);
        (var3 as { method_119: (arg0: number) => void }).method_119(arg2);
        (var3 as { method_119: (arg0: number) => void }).method_119(arg3 ? 1 : 0);
        (var3 as { method_825: (arg0: unknown) => void }).method_825(arg4);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_851: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_851(
            field_6630,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_828: (arg0: number) => void }).method_828((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_2088(var2 as { packet: unknown });
        if (arg2 < 13) {
            field_6645 = true;
            method_5081();
        }
        field_6640 = CreateAccountReply.field_2918;
    }

    // 822 obf: bootstrap.bhl._lpr
    // 822 obf: bootstrap.bhl.G
    static method_3844(arg0: unknown): void {
        if ((field_6627.getMainState as typeof field_6627.getMainState | number) !== ClientState.field_3249 || !method_5067()) {
            return;
        }
        const var1 = field_6627.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_2017);
        (var2 as { packet: { method_119: (arg0: unknown) => void } }).packet.method_119(arg0);
        var1.method_2088(var2 as { packet: unknown });
    }

    // 822 obf: bootstrap.bhl._rt
    // 822 obf: bootstrap.bhl.A
    static method_196(): void {
        if (field_6638 === field_6633) {
            return;
        }
        if (field_6638 === field_6637) {
            if (!(field_6627.field_2356.method_2086() as { method_2174: () => unknown }).method_2174()) {
                field_6638 = field_6633;
            }
            return;
        }
        const var1 = 2e3;
        field_6631++;
        if (field_6631 > var1) {
            method_5080();
        }
        (field_6638 as typeof field_6638 & { execute: () => void }).execute();
    }
}

// 822 obf: bootstrap.bhl.P
const field_6634: {
    // 822 obf: bootstrap.id
    id: number;

    // 822 obf: bootstrap._bcg
    execute: () => void;
} = {
    // 822 obf: bootstrap.bhl.id
    id: 10,

    // 822 obf: bootstrap.bhl._bcg
    execute(): void {
        (field_6627.field_2356.method_2086() as { method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_3133(
            field_6627.field_3415.method_2089()!.method_2080(),

            field_6627.field_3415.method_2089()!.method_2083(),
            (
                GameShell.method_1013() as {
                    method_968: () => unknown;
                    method_970: () => unknown;
                    method_972: () => unknown;
                    method_976: () => unknown;
                    method_980: () => unknown;
                    method_984: () => unknown;
                } & { method_978: () => unknown }
            ).method_978()
        );
        (field_6627.field_2356.method_2086() as { method_3142: () => void }).method_3142();
        field_6638 = field_6635;
    }
};

// 822 obf: bootstrap.bhl.x
const field_6635: {
    // 822 obf: bootstrap.id
    id: number;

    // 822 obf: bootstrap._bcg
    execute: () => undefined;
} = {
    // 822 obf: bootstrap.bhl.id
    id: 15,

    // 822 obf: bootstrap.bhl._bcg
    execute() {
        const var1 = field_6627.field_2356.method_2086();
        if (!(var1 as typeof var1 & { method_2174: () => unknown }).method_2174()) {
            return;
        }
        const var2 = (
            class_9 as ((arg0: {
                field_1611: {
                    // 822 obf: bootstrap._ckb
                    getMainState: () => number;
                    // 822 obf: bootstrap._cik
                    field_2578: typeof LoginManager;

                    // 822 obf: bootstrap._ckc
                    method_3022: (arg0: number) => void;
                    // 822 obf: bootstrap._clv
                    field_2356: {
                        method_2086: () =>
                            | { method_3139: () => void }
                            | { method_2174: () => unknown }
                            | { method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_3142: () => void }
                            | {
                                  method_2174: () => unknown;
                                  method_3142: () => void;
                                  method_2088: (arg0: { packet: unknown }) => void;
                                  method_3141: () => void;
                              }
                            | {
                                  method_2174: () => unknown;
                                  method_3136: () => number;
                                  method_3137: (arg0: number) => { g1: unknown };
                                  method_3134: (arg0: unknown, arg1: unknown) => void;
                                  method_3142: () => void;
                                  method_3141: () => void;
                                  method_3130: () => { setPos: unknown };
                                  method_3139: () => void;
                              };
                        method_2343: () =>
                            | { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void }
                            | { method_2087: (arg0: unknown) => unknown; method_2088: (arg0: unknown) => void };
                    };
                    // 822 obf: bootstrap.clientParameters
                    clientParameters: {
                        field_2561: { value: string };
                        field_2760: { value: string };
                        field_2565: { value: unknown };
                        field_2752: { value: number };
                        field_2753: { value: number };
                        field_2763: { value: string };
                        field_2564: { value: { id: number } };
                        field_2563: { value: { id: number } };
                        field_2754: { value: unknown };
                    };
                    // 822 obf: bootstrap._clf
                    field_3415: typeof WorldSwitcher;

                    // 822 obf: bootstrap._cjv
                    method_996: () => unknown;

                    // 822 obf: bootstrap._cjw
                    method_997: () => unknown;

                    // 822 obf: bootstrap._ckt
                    method_3870: () => { serialize: () => { getData: () => unknown; getPos: () => unknown } };

                    // 822 obf: bootstrap._ckg
                    method_3871: (arg0: { method_1916: () => void }) => void;
                };
            }) => class_9) &
                typeof class_9
        )({ field_1611: field_6627 });
        var2.method_1916();
        (var1 as typeof var1 & { method_3142: () => void }).method_3142();
        const var3 = TcpConnectionMessage.createClientMessage(LoginProt.field_2853.field_1902, LoginProt.field_2853.field_1903, undefined);
        var3.packet.method_118(0);
        const var4 = var3.packet.getPos();
        var3.packet.method_118(Number(field_6627.method_996()));
        var3.packet.method_118(Number(field_6627.method_997()));
        (method_5079 as ((arg0: typeof var3) => Uint32Array<ArrayBuffer>) & typeof method_5079)(var3);
        const var5 = var3.packet.getPos();
        let var6 = field_6627.clientParameters.field_2760.value;
        if (var6 === undefined) {
            var6 = '';
        }
        var3.packet.method_825(var6);
        (var3 as typeof var3 & { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(
            field_6627.clientParameters.field_2565.value
        );
        let var7 = field_6627.clientParameters.field_2752.value;
        let var8 = field_6627.clientParameters.field_2753.value;
        if (var7 === undefined) {
            var7 = 0;
        }
        if (var8 === undefined) {
            var8 = 0;
        }
        var3.packet.method_820({
            low: var7,
            high: var8
        });
        let var9 = field_6627.clientParameters.field_2763.value;
        if (var9 === undefined) {
            var9 = '';
        }
        var3.packet.method_825(var9);
        var3.packet.method_119(field_6627.clientParameters.field_2564.value.id);
        var3.packet.method_119(field_6627.clientParameters.field_2563.value.id);
        const var10 = new UID(LocalStoragePath.method_263('player'));
        var10.method_3044();
        var10.method_3043(var3.packet);
        const var11 = field_6627.clientParameters.field_2754.value !== undefined;
        var3.packet.method_119(var11 ? 1 : 0);
        if (var11) {
            (var3 as typeof var3 & { packet: { method_825: (arg0: unknown) => void } }).packet.method_825(
                field_6627.clientParameters.field_2754.value
            );
        }
        const var12 = field_6627.method_3870().serialize();
        var3.packet.pArrayBuffer(var12.getData(), 0, var12.getPos());
        var3.packet.pos += 7;
        (
            var3 as typeof var3 & { packet: { method_851: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void } }
        ).packet.method_851(field_6630, var5, var3.packet.getPos());
        var3.packet.method_828(var3.packet.getPos() - var4);
        (
            var1 as typeof var1 & {
                method_2088: (arg0: typeof var3) => void;
            }
        ).method_2088(var3);
        (var1 as typeof var1 & { method_3141: () => void }).method_3141();
        field_6627.method_3871(var2);
        field_6638 = field_6636;
    }
};

// 822 obf: bootstrap.bhl.y
const field_6636: {
    // 822 obf: bootstrap.id
    id: number;

    // 822 obf: bootstrap._bcg
    execute: () => undefined;
} = {
    // 822 obf: bootstrap.bhl.id
    id: 20,

    // 822 obf: bootstrap.bhl._bcg
    execute() {
        const var1 = field_6627.field_2356.method_2086();
        if (!(var1 as typeof var1 & { method_2174: () => unknown }).method_2174()) {
            method_5080();
            return;
        }
        if ((var1 as typeof var1 & { method_3136: () => number }).method_3136() < 1) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_3137: (arg0: number) => unknown }).method_3137(1);
        field_6639 = (var2 as { g1: () => number }).g1();
        if (field_6639 === CreateConnectReply.field_2372) {
            const var3 = (Isaac as ((arg0: { field_4062: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_4062: field_6630
            });
            const var4 = new Uint32Array(4);
            for (let var5 = 0; var5 < 4; var5++) {
                var4[var5] = field_6630[var5] + 50;
            }
            const var6 = (Isaac as ((arg0: { field_4062: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_4062: var4
            });
            (var1 as typeof var1 & { method_3134: (arg0: unknown, arg1: unknown) => void }).method_3134(var3, var6);
            field_6638 = field_6637;
            (var1 as typeof var1 & { method_3142: () => void }).method_3142();
            (var1 as typeof var1 & { method_3141: () => void }).method_3141();
            (var1 as typeof var1 & { method_3130: () => { setPos: (arg0: number) => void } }).method_3130().setPos(0);
        } else {
            console.log(field_6639);
            (var1 as typeof var1 & { method_3139: () => void }).method_3139();
            field_6638 = field_6633;
        }
    }
};
