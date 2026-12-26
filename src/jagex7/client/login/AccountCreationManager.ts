import type { LoginManager } from './LoginManager';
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

// 858 obf: bootstrap.bqa.z
let method_3655: () => boolean;
// 858 obf: bootstrap.bqa.m
let method_3656: () => void;

// 858 obf: bootstrap.bqa.Y
let field_4119: {
    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap._cju
    loginManager$0: typeof LoginManager;

    // 858 obf: bootstrap._clj
    setMainState: (arg0: number) => void;
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getLobbyConnection: () =>
            | { method_2002: () => void }
            | { isConnected: () => unknown }
            | { method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2004: () => void }
            | {
                  isConnected: () => boolean;
                  method_2004: () => void;
                  sendClientMessage: (arg0: { packet: unknown }) => void;
                  flush: () => void;
              }
            | ServerConnection;
        getConnection: () =>
            | { createGameMessage: (arg0: unknown) => { packet: unknown }; sendClientMessage: (arg0: { packet: unknown }) => void }
            | { createGameMessage: (arg0: unknown) => unknown; sendClientMessage: (arg0: unknown) => void };
    };
    // 858 obf: bootstrap.clientParameters
    clientParameters: {
        COOKIE_HOST: { value: string };
        JS5REMOTE_SESSION: { value: string };
        AFFILIATE_ID: { value: number };
        USERFLOW_LSB: { value: number };
        USERFLOW_MSB: { value: number };
        PARAMETER_25: { value: string };
        LANG: { value: { id: number } };
        MODE_GAME: { value: { id: number } };
        CREATE_ADDITIONAL_INFO: { value: unknown };
    };
    // 858 obf: bootstrap._cmp
    worldSwitcher: { method_2008: () => { method_2009: () => unknown } | { method_2010: () => unknown } };

    // 858 obf: bootstrap._clc
    getBuildMajor: () => number;

    // 858 obf: bootstrap._cld
    getBuildMinor: () => number;

    // 858 obf: bootstrap._clz
    getHostPlatformStats: () => { serialize: () => Packet };

    // 858 obf: bootstrap._clm
    setUserDetails: (arg0: { method_1989: () => void }) => void;
};
// 858 obf: bootstrap.bqa.a
const field_4120 = 3;
// 858 obf: bootstrap.bqa.G
const field_4121 = true;
// 858 obf: bootstrap.bqa.P
const field_4122 = new Uint32Array(4);
// 858 obf: bootstrap.bqa.h
let field_4123 = 0;
// 858 obf: bootstrap.bqa.s
let field_4124 = 0;
// 858 obf: bootstrap.bqa.r
const field_4125 = {
    // 858 obf: bootstrap.bqa.id
    id: 0
};

// 858 obf: bootstrap.bqa.d
const field_4129 = {
    // 858 obf: bootstrap.bqa.id
    id: 30
};
// 858 obf: bootstrap.bqa.V
let field_4130 = field_4125;

// 858 obf: bootstrap.bqa.c
let field_4131: number;
// 858 obf: bootstrap.bqa.E
let field_4132: number;
// 858 obf: bootstrap.bqa.b
let field_4133: number;
// 858 obf: bootstrap.bqa.Q
let field_4134: number;
// 858 obf: bootstrap.bqa.W
let field_4135: number;
// 858 obf: bootstrap.bqa.o
let field_4136: string | undefined;
// 858 obf: bootstrap.bqa.R
let field_4137 = false;

// 858 obf: bootstrap.bqa.z
method_3655 = (): boolean => {
    return field_4130.id > field_4125.id && field_4130.id < field_4129.id;
};

// 858 obf: bootstrap.bqa.A
const method_3657 = (): boolean => {
    return field_4130 === field_4129;
};

// 858 obf: bootstrap.bqa.U
const field_4139 = 99999999;

// 858 obf: bootstrap.bqa.q
const method_3669 = (arg0: {
    // 858 obf: bootstrap._efb
    packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: number) => void };
}) => {
    const var1 = new Packet(518);
    for (let var2 = 0; var2 < 4; var2++) {
        field_4122[var2] = Math.floor(Math.random() * field_4139);
    }
    var1.p1(10);
    for (let var3 = 0; var3 < 4; var3++) {
        var1.p4(field_4122[var3]);
    }
    for (let var4 = 0; var4 < 10; var4++) {
        var1.p4(Math.floor(Math.random() * field_4139));
    }
    var1.p2(Math.floor(Math.random() * field_4139));
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    arg0.packet.pArrayBuffer(var1.getData(), 0, var1.getPos());
    return field_4122;
};

// 858 obf: bootstrap.bqa.O
const method_3670 = (): void => {
    (field_4119.connectionManager.getLobbyConnection() as { method_2002: () => void }).method_2002();
    if (field_4124 < field_4120) {
        field_4123 = 0;
        field_4124++;
        field_4130 = field_4126;
    } else {
        field_4130 = field_4125;
        field_4131 = CreateConnectReply.TIMEOUT$1;
    }
};

// 858 obf: bootstrap.bqa.n
const method_3671 = (): void => {
    const var1 = field_4119.clientParameters.COOKIE_HOST.value;
    const var2 = Math.floor(Date.now() / 864e5) - 11745;
    (document as typeof document & { field_1773: string }).field_1773 = 'usrdob=' + var2 + '; version=1; path=/; domain=' + var1;
};

// 858 obf: bootstrap.bqa.m
method_3656 = (): void => {
    field_4130 = field_4126;
    field_4131 = CreateConnectReply.INPROGRESS;
    field_4132 = CreateAccountReply.NONE;
    field_4133 = CreateEmailValidateReply.NONE;
    field_4135 = CreateSuggestNameStatus.NONE;
    field_4134 = CreateNameValidateReply.NONE;
};

// 858 obf: bootstrap.bqa.S
// 858 obf: bootstrap.bqa
export class AccountCreationManager {
    private constructor() {}

    // 858 obf: bootstrap.bqa._lte
    static method_2011(): { id: number } {
        return field_4130;
    }

    // 858 obf: bootstrap.bqa._ltg
    static isUnder13(): boolean {
        return field_4137;
    }

    // 858 obf: bootstrap.bqa._lth
    static setUnder13$1(arg0: boolean): void {
        field_4137 = arg0;
    }

    // 858 obf: bootstrap.bqa._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap._cju
        loginManager$0: typeof LoginManager;

        // 858 obf: bootstrap._clj
        setMainState: (arg0: number) => void;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getLobbyConnection: () =>
                | { method_2002: () => void }
                | { isConnected: () => unknown }
                | { method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2004: () => void }
                | {
                      isConnected: () => boolean;
                      method_2004: () => void;
                      sendClientMessage: (arg0: { packet: unknown }) => void;
                      flush: () => void;
                  }
                | ServerConnection;
            getConnection: () =>
                | { createGameMessage: (arg0: unknown) => { packet: unknown }; sendClientMessage: (arg0: { packet: unknown }) => void }
                | { createGameMessage: (arg0: unknown) => unknown; sendClientMessage: (arg0: unknown) => void };
        };
        // 858 obf: bootstrap.clientParameters
        clientParameters: {
            COOKIE_HOST: { value: string };
            JS5REMOTE_SESSION: { value: string };
            AFFILIATE_ID: { value: number };
            USERFLOW_LSB: { value: number };
            USERFLOW_MSB: { value: number };
            PARAMETER_25: { value: string };
            LANG: { value: { id: number } };
            MODE_GAME: { value: { id: number } };
            CREATE_ADDITIONAL_INFO: { value: unknown };
        };
        // 858 obf: bootstrap._cmp
        worldSwitcher: { method_2008: () => { method_2009: () => unknown } | { method_2010: () => unknown } };

        // 858 obf: bootstrap._clc
        getBuildMajor: () => number;

        // 858 obf: bootstrap._cld
        getBuildMinor: () => number;

        // 858 obf: bootstrap._clz
        getHostPlatformStats: () => { serialize: () => Packet };

        // 858 obf: bootstrap._clm
        setUserDetails: (arg0: { method_1989: () => void }) => void;
    }): void {
        field_4119 = arg0;
    }

    // 858 obf: bootstrap.bqa._cbq
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.ACCOUNT_CREATION) {
            method_3656();
        }
    }

    // 858 obf: bootstrap.bqa._ltj
    static requestConnect(): void {
        if (field_4119.getMainState() !== ClientState.LOGINSCREEN) {
            return;
        }
        if (field_4119.loginManager$0.isLoginInProgress() || method_3655()) {
            return;
        }
        field_4119.setMainState(ClientState.ACCOUNT_CREATION);
    }

    // 858 obf: bootstrap.bqa._dwp
    static readonly method_2012: () => boolean = method_3655;

    // 858 obf: bootstrap.bqa._dwo
    static readonly isConnected: () => boolean = method_3657;

    // 858 obf: bootstrap.bqa._ltl
    // 858 obf: bootstrap.bqa.K
    static setCheckNameReply(arg0: number): void {
        field_4134 = arg0;
    }

    // 858 obf: bootstrap.bqa._ltm
    // 858 obf: bootstrap.bqa.J
    static getCheckNameReply(arg0?: unknown): number {
        return field_4134;
    }

    // 858 obf: bootstrap.bqa._ltn
    // 858 obf: bootstrap.bqa.I
    static setSuggestNameError(arg0: number): void {
        field_4135 = arg0;
        field_4136 = undefined;
    }

    // 858 obf: bootstrap.bqa._lto
    // 858 obf: bootstrap.bqa.F
    static setSuggestNameReply(arg0: string): void {
        field_4135 = CreateSuggestNameStatus.OK;
        field_4136 = arg0;
    }

    // 858 obf: bootstrap.bqa._ltp
    // 858 obf: bootstrap.bqa.D
    static getSuggestNameStatus(): number {
        if (field_4135 === undefined) {
            return CreateSuggestNameStatus.NONE;
        }
        return field_4135;
    }

    // 858 obf: bootstrap.bqa._ltq
    // 858 obf: bootstrap.bqa.C
    static getSuggestNameReply(): string | undefined {
        return field_4136;
    }

    // 858 obf: bootstrap.bqa._lts
    // 858 obf: bootstrap.bqa.B
    static getConnectReply(): number {
        return field_4131 ?? CreateConnectReply.NONE;
    }

    // 858 obf: bootstrap.bqa._ltu
    // 858 obf: bootstrap.bqa.y
    static getCreateAccountReply(): number {
        if (field_4132 === undefined) {
            return CreateAccountReply.NONE;
        }
        return field_4132;
    }

    // 858 obf: bootstrap.bqa._ltw
    // 858 obf: bootstrap.bqa.x
    static getCheckEmailReply(): number {
        if (field_4133 === undefined) {
            return CreateEmailValidateReply.NONE;
        }
        return field_4133;
    }

    // 858 obf: bootstrap.bqa._lty
    // 858 obf: bootstrap.bqa.v
    static setCreateAccountReply(arg0: number): void {
        field_4132 = arg0;
    }

    // 858 obf: bootstrap.bqa._ltz
    // 858 obf: bootstrap.bqa.t
    static setCheckEmailReply(arg0: number): void {
        field_4133 = arg0;
    }

    // 858 obf: bootstrap.bqa._lua
    static readonly method_2013: (arg0: {
        // 858 obf: bootstrap._efb
        packet: { pArrayBuffer: (arg0: unknown, arg1: number, arg2: number) => void };
    }) => Uint32Array = method_3669;

    // 858 obf: bootstrap.bqa._lug
    static readonly method_2014: () => void = method_3671;

    // 858 obf: bootstrap.bqa._luh
    static readonly method_2015: () => void = method_3656;

    // 858 obf: bootstrap.bqa._lui
    // 858 obf: bootstrap.bqa.k
    static checkEmail(arg0: unknown): void {
        if (field_4119.getMainState() !== ClientState.ACCOUNT_CREATION || !method_3657()) {
            return;
        }
        const var1 = field_4119.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.CREATE_CHECK_EMAIL);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { p2: (arg0: number) => void }).p2(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { pjstr: (arg0: unknown) => void }).pjstr(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { tinyKeyEncrypt: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).tinyKeyEncrypt(
            field_4122,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { psize2: (arg0: number) => void }).psize2((var3 as { getPos: () => number }).getPos() - var4);
        var1.sendClientMessage(var2 as { packet: unknown });
        field_4133 = CreateEmailValidateReply.INPROGRESS;
    }

    // 858 obf: bootstrap.bqa._luk
    // 858 obf: bootstrap.bqa.j
    static checkName(arg0: unknown): void {
        if (field_4119.getMainState() !== ClientState.ACCOUNT_CREATION || !method_3657()) {
            return;
        }
        const var1 = field_4119.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.CREATE_CHECK_NAME);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { p1: (arg0: number) => void }).p1(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { pjstr: (arg0: unknown) => void }).pjstr(arg0);
        (var3 as { pos: number }).pos += 7;
        (var3 as { tinyKeyEncrypt: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).tinyKeyEncrypt(
            field_4122,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { psize1: (arg0: number) => void }).psize1((var3 as { getPos: () => number }).getPos() - var4);
        var1.sendClientMessage(var2 as { packet: unknown });
        field_4134 = CreateNameValidateReply.INPROGRESS;
    }

    // 858 obf: bootstrap.bqa._lul
    // 858 obf: bootstrap.bqa.i
    static suggestNames(): void {
        const var1 = field_4119.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.CREATE_SUGGEST_NAMES);
        var1.sendClientMessage(var2 as { packet: unknown });
        field_4135 = CreateSuggestNameStatus.INPROGRESS;
        field_4136 = undefined;
    }

    // 858 obf: bootstrap.bqa._lun
    // 858 obf: bootstrap.bqa.g
    static createAccount(arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown): void {
        if (field_4119.getMainState() !== ClientState.ACCOUNT_CREATION || !method_3657()) {
            return;
        }
        const var1 = field_4119.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.CREATE_ACCOUNT);
        const var3 = (var2 as { packet: unknown }).packet;
        (var3 as { p2: (arg0: number) => void }).p2(0);
        const var4 = (var3 as { getPos: () => number }).getPos();
        (var3 as { pjstr: (arg0: unknown) => void }).pjstr(arg0);
        (var3 as { pjstr: (arg0: unknown) => void }).pjstr(arg1);
        (var3 as { p1: (arg0: number) => void }).p1(arg2);
        (var3 as { p1: (arg0: number) => void }).p1(arg3 ? 1 : 0);
        (var3 as { pjstr: (arg0: unknown) => void }).pjstr(arg4);
        (var3 as { pos: number }).pos += 7;
        (var3 as { tinyKeyEncrypt: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void }).tinyKeyEncrypt(
            field_4122,
            var4,
            (var3 as { getPos: () => unknown }).getPos()
        );
        (var3 as { psize2: (arg0: number) => void }).psize2((var3 as { getPos: () => number }).getPos() - var4);
        var1.sendClientMessage(var2 as { packet: unknown });
        if (arg2 < 13) {
            field_4137 = true;
            method_3671();
        }
        field_4132 = CreateAccountReply.INPROGRESS;
    }

    // 858 obf: bootstrap.bqa._luo
    // 858 obf: bootstrap.bqa.e
    static logProgress(arg0: number): void {
        if ((field_4119.getMainState as typeof field_4119.getMainState | number) !== ClientState.ACCOUNT_CREATION || !method_3657()) {
            return;
        }
        const var1 = field_4119.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.CREATE_LOG_PROGRESS);
        (var2 as { packet: { p1: (arg0: number) => void } }).packet.p1(arg0);
        var1.sendClientMessage(var2 as { packet: unknown });
    }

    // 858 obf: bootstrap.bqa._rv
    // 858 obf: bootstrap.bqa.N
    static mainLogic(): void {
        if (field_4130 === field_4125) {
            return;
        }
        if (field_4130 === field_4129) {
            if (!(field_4119.connectionManager.getLobbyConnection() as { isConnected: () => unknown }).isConnected()) {
                field_4130 = field_4125;
            }
            return;
        }
        const var1 = 2e3;
        field_4123++;
        if (field_4123 > var1) {
            method_3670();
        }
        (field_4130 as typeof field_4130 & { execute: () => void }).execute();
    }
}

// 858 obf: bootstrap.bqa.T
const field_4126: {
    // 858 obf: bootstrap.id
    id: number;

    // 858 obf: bootstrap._bcc
    execute: () => void;
} = {
    // 858 obf: bootstrap.bqa.id
    id: 10,

    // 858 obf: bootstrap.bqa._bcc
    execute(): void {
        (
            field_4119.connectionManager.getLobbyConnection() as { method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
        ).method_2003(
            (
                field_4119.worldSwitcher.method_2008() as ({ method_2009: () => unknown } | { method_2010: () => unknown }) & {
                    method_2009: () => unknown;
                }
            ).method_2009(),
            (
                field_4119.worldSwitcher.method_2008() as ({ method_2009: () => unknown } | { method_2010: () => unknown }) & {
                    method_2010: () => unknown;
                }
            ).method_2010(),
            (
                GameShell.method_874() as {
                    getMaxDiskCacheSizeMB: () => unknown;
                    getWorkerPrefix: () => unknown;
                    getGameLogSpecs: () => unknown;
                    getModeGame: () => unknown;
                    method_841: () => unknown;
                    method_843: () => unknown;
                } & { isSecure: () => unknown }
            ).isSecure()
        );
        (field_4119.connectionManager.getLobbyConnection() as { method_2004: () => void }).method_2004();
        field_4130 = field_4127;
    }
};

// 858 obf: bootstrap.bqa.H
const field_4127: {
    // 858 obf: bootstrap.id
    id: number;

    // 858 obf: bootstrap._bcc
    execute: () => undefined;
} = {
    // 858 obf: bootstrap.bqa.id
    id: 15,

    // 858 obf: bootstrap.bqa._bcc
    execute() {
        const var1 = field_4119.connectionManager.getLobbyConnection();
        if (!(var1 as typeof var1 & { isConnected: () => unknown }).isConnected()) {
            return;
        }
        const var2 = (
            UserDetails as ((arg0: {
                field_1686: {
                    // 858 obf: bootstrap._cli
                    getMainState: () => number;
                    // 858 obf: bootstrap._cju
                    loginManager$0: typeof LoginManager;

                    // 858 obf: bootstrap._clj
                    setMainState: (arg0: number) => void;
                    // 858 obf: bootstrap._cnd
                    connectionManager: {
                        getLobbyConnection: () =>
                            | { method_2002: () => void }
                            | { isConnected: () => unknown }
                            | { method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2004: () => void }
                            | {
                                  isConnected: () => unknown;
                                  method_2004: () => void;
                                  sendClientMessage: (arg0: { packet: unknown }) => void;
                                  flush: () => void;
                              }
                            | {
                                  isConnected: () => unknown;
                                  method_2005: () => number;
                                  method_2006: (arg0: number) => { g1: unknown };
                                  setCiphers: (arg0: unknown, arg1: unknown) => void;
                                  method_2004: () => void;
                                  flush: () => void;
                                  method_2007: () => { setPos: unknown };
                                  method_2002: () => void;
                              };
                        getConnection: () =>
                            | {
                                  createGameMessage: (arg0: unknown) => { packet: unknown };
                                  sendClientMessage: (arg0: { packet: unknown }) => void;
                              }
                            | { createGameMessage: (arg0: unknown) => unknown; sendClientMessage: (arg0: unknown) => void };
                    };
                    // 858 obf: bootstrap.clientParameters
                    clientParameters: {
                        COOKIE_HOST: { value: string };
                        JS5REMOTE_SESSION: { value: string };
                        AFFILIATE_ID: { value: number };
                        USERFLOW_LSB: { value: number };
                        USERFLOW_MSB: { value: number };
                        PARAMETER_25: { value: string };
                        LANG: { value: { id: number } };
                        MODE_GAME: { value: { id: number } };
                        CREATE_ADDITIONAL_INFO: { value: unknown };
                    };
                    // 858 obf: bootstrap._cmp
                    worldSwitcher: { method_2008: () => { method_2009: () => unknown } | { method_2010: () => unknown } };

                    // 858 obf: bootstrap._clc
                    getBuildMajor: () => unknown;

                    // 858 obf: bootstrap._cld
                    getBuildMinor: () => unknown;

                    // 858 obf: bootstrap._clz
                    getHostPlatformStats: () => { serialize: () => { getData: () => unknown; getPos: () => unknown } };

                    // 858 obf: bootstrap._clm
                    setUserDetails: (arg0: { method_1989: () => void }) => void;
                };
            }) => UserDetails) &
                typeof UserDetails
        )({ field_1686: field_4119 });
        var2.method_1989();
        (var1 as typeof var1 & { method_2004: () => void }).method_2004();
        const var3 = TcpConnectionMessage.createClientMessage(
            LoginProt.CREATE_ACCOUNT_CONNECT.protID,
            LoginProt.CREATE_ACCOUNT_CONNECT.protSize,
            undefined
        );
        var3.packet.p2(0);
        const var4 = var3.packet.getPos();
        var3.packet.p2(Number(field_4119.getBuildMajor()));
        var3.packet.p2(Number(field_4119.getBuildMinor()));
        (method_3669 as ((arg0: typeof var3) => Uint32Array<ArrayBuffer>) & typeof method_3669)(var3);
        const var5 = var3.packet.getPos();
        let var6 = field_4119.clientParameters.JS5REMOTE_SESSION.value;
        if (var6 === undefined) {
            var6 = '';
        }
        var3.packet.pjstr(var6);
        var3.packet.p2(field_4119.clientParameters.AFFILIATE_ID.value);
        let var7 = field_4119.clientParameters.USERFLOW_LSB.value;
        let var8 = field_4119.clientParameters.USERFLOW_MSB.value;
        if (var7 === undefined) {
            var7 = 0;
        }
        if (var8 === undefined) {
            var8 = 0;
        }
        var3.packet.p8({
            low: var7,
            high: var8
        });
        let var9 = field_4119.clientParameters.PARAMETER_25.value;
        if (var9 === undefined) {
            var9 = '';
        }
        var3.packet.pjstr(var9);
        var3.packet.p1(field_4119.clientParameters.LANG.value.id);
        var3.packet.p1(field_4119.clientParameters.MODE_GAME.value.id);
        const var10 = new UID(LocalStoragePath.resolve('player'));
        var10.initUID();
        var10.pushUID(var3.packet);
        const var11 = field_4119.clientParameters.CREATE_ADDITIONAL_INFO.value !== undefined;
        var3.packet.p1(var11 ? 1 : 0);
        if (var11) {
            (var3 as typeof var3 & { packet: { pjstr: (arg0: unknown) => void } }).packet.pjstr(
                field_4119.clientParameters.CREATE_ADDITIONAL_INFO.value
            );
        }
        const var12 = field_4119.getHostPlatformStats().serialize();
        var3.packet.pArrayBuffer(var12.getData(), 0, var12.getPos());
        var3.packet.pos += 7;
        (
            var3 as typeof var3 & { packet: { tinyKeyEncrypt: (arg0: Uint32Array<ArrayBuffer>, arg1: unknown, arg2: unknown) => void } }
        ).packet.tinyKeyEncrypt(field_4122, var5, var3.packet.getPos());
        var3.packet.psize2(var3.packet.getPos() - var4);
        (
            var1 as typeof var1 & {
                sendClientMessage: (arg0: typeof var3) => void;
            }
        ).sendClientMessage(var3);
        (var1 as typeof var1 & { flush: () => void }).flush();
        field_4119.setUserDetails(var2);
        field_4130 = field_4128;
    }
};

// 858 obf: bootstrap.bqa.L
const field_4128: {
    // 858 obf: bootstrap.id
    id: number;

    // 858 obf: bootstrap._bcc
    execute: () => undefined;
} = {
    // 858 obf: bootstrap.bqa.id
    id: 20,

    // 858 obf: bootstrap.bqa._bcc
    execute() {
        const var1 = field_4119.connectionManager.getLobbyConnection();
        if (!(var1 as typeof var1 & { isConnected: () => unknown }).isConnected()) {
            method_3670();
            return;
        }
        if ((var1 as typeof var1 & { method_2005: () => number }).method_2005() < 1) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2006: (arg0: number) => unknown }).method_2006(1);
        field_4131 = (var2 as { g1: () => number }).g1();
        if (field_4131 === CreateConnectReply.OK) {
            const var3 = (Isaac as ((arg0: { key: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                key: field_4122
            });
            const var4 = new Uint32Array(4);
            for (let var5 = 0; var5 < 4; var5++) {
                var4[var5] = field_4122[var5] + 50;
            }
            const var6 = (Isaac as ((arg0: { key: Uint32Array<ArrayBuffer> }) => Isaac) & typeof Isaac)({
                key: var4
            });
            (var1 as typeof var1 & { setCiphers: (arg0: unknown, arg1: unknown) => void }).setCiphers(var3, var6);
            field_4130 = field_4129;
            (var1 as typeof var1 & { method_2004: () => void }).method_2004();
            (var1 as typeof var1 & { flush: () => void }).flush();
            (var1 as typeof var1 & { method_2007: () => { setPos: (arg0: number) => void } }).method_2007().setPos(0);
        } else {
            console.log(field_4131);
            (var1 as typeof var1 & { method_2002: () => void }).method_2002();
            field_4130 = field_4125;
        }
    }
};
