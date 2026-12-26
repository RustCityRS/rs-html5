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
import { class_64 } from '../../unidentified/class_64';
import { ClientState } from '../ClientState';
import { UID } from '../logic/player/UID';
import { CreateAccountReply } from './CreateAccountReply';
import { CreateConnectReply } from './CreateConnectReply';
import { CreateEmailValidateReply } from './CreateEmailValidateReply';
import { CreateNameValidateReply } from './CreateNameValidateReply';
import { CreateSuggestNameStatus } from './CreateSuggestNameStatus';

// 780 obf: bootstrap.hx.o
let method_5141: () => boolean;
// 780 obf: bootstrap.hx.x
let method_5142: () => void;

// 780 obf: bootstrap.hx.a
let field_6704: {
    // 780 obf: bootstrap._cjm
    getMainState: () => number;
    // 780 obf: bootstrap._cia
    field_3755: typeof LoginManager;

    // 780 obf: bootstrap._cjo
    method_3327: (arg0: number) => void;
    // 780 obf: bootstrap._clm
    field_2013: {
        method_3200: () =>
            | { method_2928: () => void }
            | { method_1556: () => unknown }
            | { method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2931: () => void }
            | {
                  method_1556: () => boolean;
                  method_2931: () => void;
                  method_1558: (arg0: { packet: unknown }) => void;
                  method_2930: () => void;
              }
            | ServerConnection;
        method_1555: () =>
            | { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void }
            | { method_1557: (arg0: unknown) => unknown; method_1558: (arg0: unknown) => void };
    };
    // 780 obf: bootstrap.clientParameters
    clientParameters: {
        field_2005: { value: string };
        field_3665: { value: string };
        field_2011: { value: unknown };
        field_3659: { value: number };
        field_3660: { value: number };
        field_3661: { value: string };
        field_2010: { value: { id: number } };
        field_2008: { value: { id: number } };
        field_3662: { value: unknown };
    };
    // 780 obf: bootstrap._ckw
    field_3667: typeof WorldSwitcher;

    // 780 obf: bootstrap._cjh
    method_453: () => number;

    // 780 obf: bootstrap._cjj
    method_454: () => number;

    // 780 obf: bootstrap._cjz
    method_3331: () => { serialize: () => Packet };

    // 780 obf: bootstrap._cjr
    method_3333: (arg0: { method_3290: () => void }) => void;
};
// 780 obf: bootstrap.hx.b
const field_6705 = 3;
// 780 obf: bootstrap.hx.k
const field_6706 = true;
// 780 obf: bootstrap.hx.B
const field_6707 = new Uint32Array(4);
// 780 obf: bootstrap.hx.f
let field_6708 = 0;
// 780 obf: bootstrap.hx.i
let field_6709 = 0;
// 780 obf: bootstrap.hx.h
const field_6710 = {
    // 780 obf: bootstrap.hx.id
    id: 0
};

// 780 obf: bootstrap.hx.e
const field_6714 = {
    // 780 obf: bootstrap.hx.id
    id: 30
};
// 780 obf: bootstrap.hx.Q
let field_6715 = field_6710;

// 780 obf: bootstrap.hx.d
let field_6716: number;
// 780 obf: bootstrap.hx.j
let field_6717: number;
// 780 obf: bootstrap.hx.c
let field_6718: number;
// 780 obf: bootstrap.hx.E
let field_6719: number;
// 780 obf: bootstrap.hx.S
let field_6720: number;
// 780 obf: bootstrap.hx.g
let field_6721: string | undefined;
// 780 obf: bootstrap.hx.G
let field_6722 = false;

// 780 obf: bootstrap.hx.o
method_5141 = (): boolean => {
    return field_6715.id > field_6710.id && field_6715.id < field_6714.id;
};

// 780 obf: bootstrap.hx.s
const method_5143 = (): boolean => field_6715 === field_6714;

// 780 obf: bootstrap.hx.O
const field_6724 = 99999999;

// 780 obf: bootstrap.hx.A
const method_5155 = (arg0: {
    // 780 obf: bootstrap._ecy
    packet: { method_299: (arg0: unknown, arg1: number, arg2: unknown) => void };
}) => {
    const var1 = new Packet(518);
    for (let var2 = 0; var2 < 4; var2++) {
        field_6707[var2] = Math.floor(Math.random() * field_6724);
    }
    var1.method_286(10);
    for (let var3 = 0; var3 < 4; var3++) {
        var1.method_290(field_6707[var3]);
    }
    for (let var4 = 0; var4 < 10; var4++) {
        var1.method_290(Math.floor(Math.random() * field_6724));
    }
    var1.method_288(Math.floor(Math.random() * field_6724));
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    arg0.packet.method_299(var1.getData(), 0, var1.getPos());
    return field_6707;
};

// 780 obf: bootstrap.hx.t
const method_5156 = (): void => {
    (field_6704.field_2013.method_3200() as { method_2928: () => void }).method_2928();
    if (field_6709 < field_6705) {
        field_6708 = 0;
        field_6709++;
        field_6715 = field_6711;
    } else {
        field_6715 = field_6710;
        field_6716 = CreateConnectReply.field_3843;
    }
};

// 780 obf: bootstrap.hx.z
const method_5157 = (): void => {
    const var1 = field_6704.clientParameters.field_2005.value;
    const var2 = Math.floor(Date.now() / 864e5) - 11745;
    (document as typeof document & { field_2012: string }).field_2012 = 'usrdob=' + var2 + '; version=1; path=/; domain=' + var1;
};

// 780 obf: bootstrap.hx.x
method_5142 = (): void => {
    field_6715 = field_6711;
    field_6716 = CreateConnectReply.field_3756;
    field_6717 = CreateAccountReply.field_543;
    field_6718 = CreateEmailValidateReply.field_543;
    field_6720 = CreateSuggestNameStatus.field_543;
    field_6719 = CreateNameValidateReply.field_543;
};

// 780 obf: bootstrap.hx.L
// 780 obf: bootstrap.hx
export class AccountCreationManager {
    private constructor() {}

    // 780 obf: bootstrap.hx._lfr
    static method_3328(): { id: number } {
        return field_6715;
    }

    // 780 obf: bootstrap.hx._lft
    static method_3194(): boolean {
        return field_6722;
    }

    // 780 obf: bootstrap.hx._lfv
    static method_3191(arg0: boolean): void {
        field_6722 = arg0;
    }

    // 780 obf: bootstrap.hx._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cjm
        getMainState: () => number;
        // 780 obf: bootstrap._cia
        field_3755: typeof LoginManager;

        // 780 obf: bootstrap._cjo
        method_3327: (arg0: number) => void;
        // 780 obf: bootstrap._clm
        field_2013: {
            method_3200: () =>
                | { method_2928: () => void }
                | { method_1556: () => unknown }
                | { method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2931: () => void }
                | {
                      method_1556: () => boolean;
                      method_2931: () => void;
                      method_1558: (arg0: { packet: unknown }) => void;
                      method_2930: () => void;
                  }
                | ServerConnection;
            method_1555: () =>
                | { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void }
                | { method_1557: (arg0: unknown) => unknown; method_1558: (arg0: unknown) => void };
        };
        // 780 obf: bootstrap.clientParameters
        clientParameters: {
            field_2005: { value: string };
            field_3665: { value: string };
            field_2011: { value: unknown };
            field_3659: { value: number };
            field_3660: { value: number };
            field_3661: { value: string };
            field_2010: { value: { id: number } };
            field_2008: { value: { id: number } };
            field_3662: { value: unknown };
        };
        // 780 obf: bootstrap._ckw
        field_3667: typeof WorldSwitcher;

        // 780 obf: bootstrap._cjh
        method_453: () => number;

        // 780 obf: bootstrap._cjj
        method_454: () => number;

        // 780 obf: bootstrap._cjz
        method_3331: () => { serialize: () => Packet };

        // 780 obf: bootstrap._cjr
        method_3333: (arg0: { method_3290: () => void }) => void;
    }): void {
        field_6704 = arg0;
    }

    // 780 obf: bootstrap.hx._can
    static method_1549(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_3077) {
            method_5142();
        }
    }

    // 780 obf: bootstrap.hx._lfx
    static method_3189(): void {
        if (field_6704.getMainState() !== ClientState.LOGINSCREEN) {
            return;
        }
        if (field_6704.field_3755.method_3350() || method_5141()) {
            return;
        }
        field_6704.method_3327(ClientState.field_3077);
    }

    // 780 obf: bootstrap.hx._dwg
    static readonly method_2924: () => boolean = method_5141;

    // 780 obf: bootstrap.hx._dwe
    static readonly method_1556: () => boolean = method_5143;

    // 780 obf: bootstrap.hx._lfy
    // 780 obf: bootstrap.hx.V
    static method_3454(arg0: number): void {
        field_6719 = arg0;
    }

    // 780 obf: bootstrap.hx._lfz
    // 780 obf: bootstrap.hx.U
    static method_3199(arg0?: unknown): number {
        return field_6719;
    }

    // 780 obf: bootstrap.hx._lga
    // 780 obf: bootstrap.hx.R
    static method_3455(arg0: number): void {
        field_6720 = arg0;
        field_6721 = undefined;
    }

    // 780 obf: bootstrap.hx._lgc
    // 780 obf: bootstrap.hx.P
    static method_3456(arg0: string): void {
        field_6720 = CreateSuggestNameStatus.field_2371;
        field_6721 = arg0;
    }

    // 780 obf: bootstrap.hx._lgd
    // 780 obf: bootstrap.hx.M
    static method_3197(): number {
        return field_6720 ?? CreateSuggestNameStatus.field_543;
    }

    // 780 obf: bootstrap.hx._lgf
    // 780 obf: bootstrap.hx.K
    static method_3198(): string | undefined {
        return field_6721;
    }

    // 780 obf: bootstrap.hx._lgg
    // 780 obf: bootstrap.hx.J
    static method_3187(): number {
        return field_6716 ?? CreateConnectReply.field_543;
    }

    // 780 obf: bootstrap.hx._lgi
    // 780 obf: bootstrap.hx.I
    static method_3185(): number {
        return field_6717 ?? CreateAccountReply.field_543;
    }

    // 780 obf: bootstrap.hx._lgj
    // 780 obf: bootstrap.hx.H
    static method_3186(): number {
        return field_6718 ?? CreateEmailValidateReply.field_543;
    }

    // 780 obf: bootstrap.hx._lgl
    // 780 obf: bootstrap.hx.F
    static method_3453(arg0: number): void {
        field_6717 = arg0;
    }

    // 780 obf: bootstrap.hx._lgn
    // 780 obf: bootstrap.hx.C
    static method_3452(arg0: number): void {
        field_6718 = arg0;
    }

    // 780 obf: bootstrap.hx._lgp
    static readonly method_3857: (arg0: {
        // 780 obf: bootstrap._ecy
        packet: { method_299: (arg0: unknown, arg1: number, arg2: unknown) => void };
    }) => Uint32Array = method_5155;

    // 780 obf: bootstrap.hx._lgu
    static readonly method_3192: () => void = method_5157;

    // 780 obf: bootstrap.hx._lgw
    static readonly method_3858: () => void = method_5142;

    // 780 obf: bootstrap.hx._lgy
    // 780 obf: bootstrap.hx.v
    static method_3188(arg0: unknown): void {
        if (field_6704.getMainState() !== ClientState.field_3077 || !method_5143()) {
            return;
        }
        const var1 = field_6704.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1838);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_288: (arg0: number) => void }).method_288(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_297: (arg0: unknown) => void }).method_297(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_326: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_326(
            field_6707,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_301: (arg0: number) => void }).method_301((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_1558(var2 as { packet: unknown });
        field_6718 = CreateEmailValidateReply.field_3756;
    }

    // 780 obf: bootstrap.hx._lgz
    // 780 obf: bootstrap.hx.u
    static method_3195(arg0: unknown): void {
        if (field_6704.getMainState() !== ClientState.field_3077 || !method_5143()) {
            return;
        }
        const var1 = field_6704.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1841);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_286: (arg0: number) => void }).method_286(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_297: (arg0: unknown) => void }).method_297(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_326: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_326(
            field_6707,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_300: (arg0: number) => void }).method_300((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_1558(var2 as { packet: unknown });
        field_6719 = CreateNameValidateReply.field_3756;
    }

    // 780 obf: bootstrap.hx._lhb
    // 780 obf: bootstrap.hx.r
    static method_3196(): void {
        const var1 = field_6704.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1840);
        var1.method_1558(var2 as { packet: unknown });
        field_6720 = CreateSuggestNameStatus.field_3756;
        field_6721 = undefined;
    }

    // 780 obf: bootstrap.hx._lhc
    // 780 obf: bootstrap.hx.p
    static method_3190(arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown): void {
        if (field_6704.getMainState() !== ClientState.field_3077 || !method_5143()) {
            return;
        }
        const var1 = field_6704.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1837);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { method_288: (arg0: number) => void }).method_288(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { method_297: (arg0: unknown) => void }).method_297(arg0);
        (var3 as { method_297: (arg0: unknown) => void }).method_297(arg1);
        (var3 as { method_286: (arg0: number) => void }).method_286(arg2);
        (var3 as { method_286: (arg0: number) => void }).method_286(arg3 ? 1 : 0);
        (var3 as { method_297: (arg0: unknown) => void }).method_297(arg4);
        (var3 as { pos: number }).pos += 7;
        (var3 as { method_326: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).method_326(
            field_6707,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { method_301: (arg0: number) => void }).method_301((var3 as { getPos: () => number }).getPos() - var4);
        var1.method_1558(var2 as { packet: unknown });
        if (arg2 < 13) {
            field_6722 = true;
            method_5157();
        }
        field_6717 = CreateAccountReply.field_3756;
    }

    // 780 obf: bootstrap.hx._lhe
    // 780 obf: bootstrap.hx.n
    static method_3193(arg0: unknown): void {
        if ((field_6704.getMainState as typeof field_6704.getMainState | number) !== ClientState.field_3077 || !method_5143()) {
            return;
        }
        const var1 = field_6704.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1839);
        (var2 as { packet: { method_286: (arg0: unknown) => void } }).packet.method_286(arg0);
        var1.method_1558(var2 as { packet: unknown });
    }

    // 780 obf: bootstrap.hx._rn
    // 780 obf: bootstrap.hx.y
    static method_567(): void {
        if (field_6715 === field_6710) {
            return;
        }
        if (field_6715 === field_6714) {
            if (!(field_6704.field_2013.method_3200() as { method_1556: () => unknown }).method_1556()) {
                field_6715 = field_6710;
            }
            return;
        }
        const var1 = 2e3;
        field_6708++;
        if (field_6708 > var1) {
            method_5156();
        }
        (field_6715 as typeof field_6715 & { execute: () => void }).execute();
    }
}

// 780 obf: bootstrap.hx.N
const field_6711: {
    // 780 obf: bootstrap.id
    id: number;

    // 780 obf: bootstrap._bce
    execute: () => void;
} = {
    // 780 obf: bootstrap.hx.id
    id: 10,

    // 780 obf: bootstrap.hx._bce
    execute(): void {
        (field_6704.field_2013.method_3200() as { method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2922(
            field_6704.field_3667.method_3321()!.method_3308(),

            field_6704.field_3667.method_3321()!.method_3311(),
            (
                GameShell.method_470() as {
                    method_406: () => unknown;
                    method_408: () => unknown;
                    method_410: () => unknown;
                    method_414: () => unknown;
                    method_418: () => unknown;
                } & { method_416: () => unknown }
            ).method_416()
        );
        (field_6704.field_2013.method_3200() as { method_2931: () => void }).method_2931();
        field_6715 = field_6712;
    }
};

// 780 obf: bootstrap.hx.m
const field_6712: {
    // 780 obf: bootstrap.id
    id: number;

    // 780 obf: bootstrap._bce
    execute: () => undefined;
} = {
    // 780 obf: bootstrap.hx.id
    id: 15,

    // 780 obf: bootstrap.hx._bce
    execute() {
        const var1 = field_6704.field_2013.method_3200();
        if (!(var1 as typeof var1 & { method_1556: () => unknown }).method_1556()) {
            return;
        }
        const var2 = (
            class_64 as ((arg0: {
                field_1457: {
                    // 780 obf: bootstrap._cjm
                    getMainState: () => number;
                    // 780 obf: bootstrap._cia
                    field_3755: typeof LoginManager;

                    // 780 obf: bootstrap._cjo
                    method_3327: (arg0: number) => void;
                    // 780 obf: bootstrap._clm
                    field_2013: {
                        method_3200: () =>
                            | { method_2928: () => void }
                            | { method_1556: () => unknown }
                            | { method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2931: () => void }
                            | {
                                  method_1556: () => unknown;
                                  method_2931: () => void;
                                  method_1558: (arg0: { packet: unknown }) => void;
                                  method_2930: () => void;
                              }
                            | {
                                  method_1556: () => unknown;
                                  method_2925: () => number;
                                  method_2926: (arg0: number) => { g1: unknown };
                                  method_2923: (arg0: unknown, arg1: unknown) => void;
                                  method_2931: () => void;
                                  method_2930: () => void;
                                  method_2919: () => { setPos: unknown };
                                  method_2928: () => void;
                              };
                        method_1555: () =>
                            | { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void }
                            | { method_1557: (arg0: unknown) => unknown; method_1558: (arg0: unknown) => void };
                    };
                    // 780 obf: bootstrap.clientParameters
                    clientParameters: {
                        field_2005: { value: string };
                        field_3665: { value: string };
                        field_2011: { value: unknown };
                        field_3659: { value: number };
                        field_3660: { value: number };
                        field_3661: { value: string };
                        field_2010: { value: { id: number } };
                        field_2008: { value: { id: number } };
                        field_3662: { value: unknown };
                    };
                    // 780 obf: bootstrap._ckw
                    field_3667: typeof WorldSwitcher;

                    // 780 obf: bootstrap._cjh
                    method_453: () => unknown;

                    // 780 obf: bootstrap._cjj
                    method_454: () => unknown;

                    // 780 obf: bootstrap._cjz
                    method_3331: () => { serialize: () => { getData: () => unknown; getPos: () => unknown } };

                    // 780 obf: bootstrap._cjr
                    method_3333: (arg0: { method_3290: () => void }) => void;
                };
            }) => class_64) &
                typeof class_64
        )({ field_1457: field_6704 });
        var2.method_3290();
        (var1 as typeof var1 & { method_2931: () => void }).method_2931();
        const var3 = TcpConnectionMessage.createClientMessage(LoginProt.field_3590.field_1535, LoginProt.field_3590.field_1477, undefined);
        var3.packet.method_288(0);
        const var4 = var3.packet.getPos();
        var3.packet.method_288(Number(field_6704.method_453()));
        var3.packet.method_288(Number(field_6704.method_454()));
        (method_5155 as ((arg0: typeof var3) => Uint32Array<ArrayBuffer>) & typeof method_5155)(var3);
        const var5 = var3.packet.getPos();
        let var6 = field_6704.clientParameters.field_3665.value;
        if (var6 === undefined) {
            var6 = '';
        }
        var3.packet.method_297(var6);
        (var3 as typeof var3 & { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(
            field_6704.clientParameters.field_2011.value
        );
        let var7 = field_6704.clientParameters.field_3659.value;
        let var8 = field_6704.clientParameters.field_3660.value;
        if (var7 === undefined) {
            var7 = 0;
        }
        if (var8 === undefined) {
            var8 = 0;
        }
        var3.packet.method_291({
            low: var7,
            high: var8
        });
        let var9 = field_6704.clientParameters.field_3661.value;
        if (var9 === undefined) {
            var9 = '';
        }
        var3.packet.method_297(var9);
        var3.packet.method_286(field_6704.clientParameters.field_2010.value.id);
        var3.packet.method_286(field_6704.clientParameters.field_2008.value.id);
        const var10 = new UID(LocalStoragePath.method_441('player'));
        var10.method_3181();
        var10.method_3180(var3.packet);
        const var11 = field_6704.clientParameters.field_3662.value !== undefined;
        var3.packet.method_286(var11 ? 1 : 0);
        if (var11) {
            (var3 as typeof var3 & { packet: { method_297: (arg0: unknown) => void } }).packet.method_297(
                field_6704.clientParameters.field_3662.value
            );
        }
        const var12 = field_6704.method_3331().serialize();
        var3.packet.method_299(var12.getData(), 0, var12.getPos());
        var3.packet.pos += 7;
        (
            var3 as typeof var3 & { packet: { method_326: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void } }
        ).packet.method_326(field_6707, var5, var3.packet.getPos());
        var3.packet.method_301(var3.packet.getPos() - var4);
        (
            var1 as typeof var1 & {
                method_1558: (arg0: typeof var3) => void;
            }
        ).method_1558(var3);
        (var1 as typeof var1 & { method_2930: () => void }).method_2930();
        field_6704.method_3333(var2);
        field_6715 = field_6713;
    }
};

// 780 obf: bootstrap.hx.q
const field_6713: {
    // 780 obf: bootstrap.id
    id: number;

    // 780 obf: bootstrap._bce
    execute: () => undefined;
} = {
    // 780 obf: bootstrap.hx.id
    id: 20,

    // 780 obf: bootstrap.hx._bce
    execute() {
        const var1 = field_6704.field_2013.method_3200();
        if (!(var1 as typeof var1 & { method_1556: () => unknown }).method_1556()) {
            method_5156();
            return;
        }
        if ((var1 as typeof var1 & { method_2925: () => number }).method_2925() < 1) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2926: (arg0: number) => unknown }).method_2926(1);
        field_6716 = (var2 as { g1: () => number }).g1();
        if (field_6716 === CreateConnectReply.field_2371) {
            const var3 = (Isaac as ((arg0: { field_3592: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_3592: field_6707
            });
            const var4 = new Uint32Array(4);
            for (let var5 = 0; var5 < 4; var5++) {
                var4[var5] = field_6707[var5] + 50;
            }
            const var6 = (Isaac as ((arg0: { field_3592: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                field_3592: var4
            });
            (var1 as typeof var1 & { method_2923: (arg0: unknown, arg1: unknown) => void }).method_2923(var3, var6);
            field_6715 = field_6714;
            (var1 as typeof var1 & { method_2931: () => void }).method_2931();
            (var1 as typeof var1 & { method_2930: () => void }).method_2930();
            (var1 as typeof var1 & { method_2919: () => { setPos: (arg0: number) => void } }).method_2919().setPos(0);
        } else {
            console.log(field_6716);
            (var1 as typeof var1 & { method_2928: () => void }).method_2928();
            field_6715 = field_6710;
        }
    }
};
