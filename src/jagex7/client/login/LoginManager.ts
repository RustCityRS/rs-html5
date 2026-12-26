import type { VarType } from '../../game/runetek5/config/vartype/VarType';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { ChatHistory } from '../chat/ChatHistory';
import type { ClientWatch } from '../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../logic/MainLogicManager';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { FriendChatManager } from '../network/packethandlers/FriendChatManager';
import type { PlayerGroupManager } from '../network/packethandlers/PlayerGroupManager';
import type { AccountCreationManager } from './AccountCreationManager';
import type { UID } from '../logic/player/UID';
import { Packet, type Int64Parts } from '../../bytepacking/Packet';
import { ModeWhere } from '../../constants/ModeWhere';
import { StringTools } from '../../core/stringtools/StringTools';
import { Isaac } from '../../encryption/Isaac';
import { GameShell } from '../../framework/baseapp/GameShell';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { ServerDetails } from '../../game/runetek5/network/ServerDetails';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { ClientState } from '../ClientState';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { JavascriptFunction } from '../web/JavascriptFunction';
import { LoginReply } from './LoginReply';
import { LoginState } from './LoginState';
import { UserDetails } from './UserDetails';
import { WorldLobbyData } from './WorldLobbyData';

// 858 obf: bootstrap.bnb.H
let method_4173: () => void;
// 858 obf: bootstrap.bnb.C
let method_4174: (arg0: boolean) => void;
// 858 obf: bootstrap.bnb.am
let method_4175: (arg0: boolean, arg1: string, arg2: boolean) => void;
// 858 obf: bootstrap.bnb.a0
let method_4176: (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap._dwy
        method_2002: () => void;

        // 858 obf: bootstrap._dwl
        method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

        // 858 obf: bootstrap._dwo
        isConnected: () => unknown;

        // 858 obf: bootstrap._dxf
        method_2004: () => void;

        // 858 obf: bootstrap._dxd
        sendClientMessage: (arg0: {
            packet: {
                p2: (arg0: number) => void;
                getPos: () => number;
                p4: (arg0: number) => void;
                p1: (arg0: number) => void;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                setPos: (arg0: number) => void;
                pjstr: (arg0: unknown) => void;
                p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
            };
        }) => void;

        // 858 obf: bootstrap._dxe
        flush: () => void;

        // 858 obf: bootstrap._dwq
        method_2005: () => number;

        // 858 obf: bootstrap._dwr
        method_2006: (arg0: number) => unknown;

        // 858 obf: bootstrap._dwm
        setCiphers: (arg0: unknown, arg1: unknown) => void;
        // 858 obf: bootstrap._lkq
        field_2460: number;

        // 858 obf: bootstrap._dxb
        createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

        // 858 obf: bootstrap.setTimeout
        setTimeout: (arg0: number) => void;
    },
    arg2: string,
    arg3: string,
    arg4: string,
    arg5: boolean,
    arg6: boolean,
    arg7: boolean,
    arg8: boolean,
    arg9: Int64Parts
) => void;
// 858 obf: bootstrap.bnb.ao
let method_4177: (arg0: number) => void;
// 858 obf: bootstrap.bnb.aN
let method_4178: () => void;
// 858 obf: bootstrap.bnb.s
let method_4179: () => Packet;
// 858 obf: bootstrap.bnb.aZ
let method_4180: () => Packet;
// 858 obf: bootstrap.bnb.aa
let method_4181: (arg0: Packet, arg1: number) => void;
// 858 obf: bootstrap.bnb.aI
let method_4182: (arg0: {
    g1: () => number;
    gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    setPos: (arg0: number) => void;
    getPos: () => number;
    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    g4s: () => number;
}) => void;
// 858 obf: bootstrap.bnb.aL
let method_4183: () => boolean;
// 858 obf: bootstrap.bnb.e
let method_4184: (arg0: Packet) => void;

// 858 mapped synthetic binding
const timeUntilExpiry = (value: Int64Parts, now: number) => +value - now;

// 858 obf: bootstrap.bnb.aB
let field_5204: {
    // 858 obf: bootstrap._cmp
    worldSwitcher: {
        method_2743: () => unknown;
        method_2741: () => void;
        method_1645: () =>
            | { method_2009: () => unknown }
            | { method_2010: () => unknown }
            | { getWorldID: () => unknown }
            | { equals: (arg0: unknown) => unknown };
        method_2008: () => { method_2009: () => unknown } | { method_2010: () => unknown } | { getWorldID: () => number };
        method_2737: () => unknown;
        method_2736: (arg0: { getWorldID: () => unknown }) => void;
        method_1635: () => unknown;
        autoWorld: () => void;
    };
    // 858 obf: bootstrap._cnd
    connectionManager: { method_2744: () => void; getLobbyConnection: () => unknown; getWorldConnection: () => unknown };

    // 858 obf: bootstrap._clj
    setMainState: (arg0: number) => void;
    // 858 obf: bootstrap._cmw
    accountCreationManager: typeof AccountCreationManager;

    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap.clientParameters
    clientParameters: {
        LANG: { value: { id: number } };
        AFFILIATE_ID: { value: number };
        MODE_GAME: { value: { id: number } };
        SITESETTINGS: { value: string };
        USERFLOW_LSB: { value: unknown };
        USERFLOW_MSB: { value: unknown };
        AUTOMATEDTEST_LSB: { value: unknown };
        AUTOMATEDTEST_MSB: { value: unknown };
        PARAMETER_25: { value: string };
        CREATE_ADDITIONAL_INFO: { value: unknown };
        field_2374: { value: unknown };
        field_2375: { value: number };
        JS5REMOTE_SESSION: { value: unknown };
        OWNER: { value: string };
        MODEWHERE: { value: unknown };
    };
    // 858 obf: bootstrap._cpd
    clientWatch: typeof ClientWatch;
    // 858 obf: bootstrap._bg
    field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };

    // 858 obf: bootstrap._clx
    getOptions: () => { antialiasing: { getValue: () => number } } | { encode$0: () => unknown };

    // 858 obf: bootstrap._cle
    getUID$1: () => UID;

    // 858 obf: bootstrap._clz
    getHostPlatformStats: () => { serialize: () => unknown };

    // 858 obf: bootstrap._clh
    getClientType: () => number;
    // 858 obf: bootstrap._cju
    loginManager$0: { logout: (arg0: boolean) => void };
    // 858 obf: bootstrap._ib
    configProvider: {
        getVarClientTypeList: () => {
            method_645: (arg0: Packet | undefined) => { id: number; value: unknown };
            list: (arg0: number) => unknown;
        };
    };
    // 858 obf: bootstrap._bxu
    field_1434: { method_2603: () => { method_2810: () => { setVarValue: unknown } }; method_1634: () => number };

    // 858 obf: bootstrap._cll
    getUserDetails: () => { method_1932: (arg0: boolean) => void };
    // 858 obf: bootstrap._cod
    playerList: {
        handleAbsolutePlayerPositions: (
            arg0: {
                g1: () => number;
                g2: () => number;
                method_29: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                gjstr: (arg0?: boolean) => string;
                g8: () => Int64Parts;
                g4: () => number;
                setPos: (arg0: number) => void;
                method_28: (arg0: number) => string;
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                getPos: () => number;
                g3s: () => number;
                g6: () => number;
                g1s: () => number;
                g5: () => number;
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                g4s: () => number;
            },
            arg1: number
        ) => void;
    };
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;

    // 858 obf: bootstrap._clm
    setUserDetails: (arg0: {
        setStaffModLevel: (arg0: number) => void;
        setPlayerModLevel: (arg0: number) => void;
        setUnder13$0: (arg0: boolean) => void;
        setQuickChat: (arg0: boolean) => void;
        setSiteMembers: (arg0: boolean) => void;
        setSlotID: (arg0: number) => void;
        setPlayerMember: (arg0: boolean) => void;
        setDOB: (arg0: number) => void;
        method_1998: (arg0: number) => void;
        setGender: (arg0: number) => void;
        setSubscriptionExpiry: (arg0: Int64Parts) => void;
        setActiveSubscription: (arg0: boolean) => void;
        setLobbyJCoinsBalance: (arg0: number) => void;
        setLobbyLoyaltyBalance: (arg0: number) => void;
        setLobbyRecoveryDay: (arg0: number) => void;
        setLobbyUnreadMessages: (arg0: number) => void;
        setLobbyLastLoginDay: (arg0: number) => void;
        method_1991: (arg0: number) => void;
        setLobbyEmailStatus: (arg0: number) => void;
        setLobbyCCExpiry: (arg0: number) => void;
        setLobbyGraceExpiry: (arg0: number) => void;
        method_1982: (arg0: boolean) => void;
        method_649: (arg0: string) => void;
        method_1996: (arg0: number) => void;
        method_1994: (arg0: number) => void;
        method_1970: () => number;
        method_1979: () => boolean;
        method_1984: () => unknown;
        isPlayerMember: () => boolean;
    }) => void;

    // 858 obf: bootstrap._clw
    method_2831: (arg0: { setMapQuickChat: (arg0: boolean) => void; setMapMembers: (arg0: boolean) => void }) => void;
    // 858 obf: bootstrap._cnf
    chatHistory: typeof ChatHistory;
    // 858 obf: bootstrap._cno
    friendChatManager: typeof FriendChatManager;
    // 858 obf: bootstrap._cnj
    clanManager: typeof ClanManager;
    // 858 obf: bootstrap._cnl
    playerGroupManager: typeof PlayerGroupManager;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: { getIndex: (arg0: unknown) => unknown };
};
// 858 obf: bootstrap.bnb.a7
const field_5205 = 100;
// 858 obf: bootstrap.bnb.ag
const field_5206 = 200;
// 858 obf: bootstrap.bnb.al
let field_5207 = -1;
// 858 obf: bootstrap.bnb.n
let field_5208: {
    // 858 obf: bootstrap._dwy
    method_2002: () => void;

    // 858 obf: bootstrap._dwl
    method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 858 obf: bootstrap._dwo
    isConnected: () => unknown;

    // 858 obf: bootstrap._dxf
    method_2004: () => void;

    // 858 obf: bootstrap._dxd
    sendClientMessage: (arg0: {
        packet: {
            p2: (arg0: number) => void;
            getPos: () => number;
            p4: (arg0: number) => void;
            p1: (arg0: number) => void;
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
            setPos: (arg0: number) => void;
            pjstr: (arg0: unknown) => void;
            p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
            tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
        };
    }) => void;

    // 858 obf: bootstrap._dxe
    flush: () => void;

    // 858 obf: bootstrap._dwq
    method_2005: () => number;

    // 858 obf: bootstrap._dwr
    method_2006: (arg0: number) => unknown;

    // 858 obf: bootstrap._dwm
    setCiphers: (arg0: unknown, arg1: unknown) => void;
    // 858 obf: bootstrap._lkq
    field_2460: number;

    // 858 obf: bootstrap._dxb
    createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

    // 858 obf: bootstrap.setTimeout
    setTimeout: (arg0: number) => void;
} | null = null;
// 858 obf: bootstrap.bnb.U
let field_5209 = false;
// 858 obf: bootstrap.bnb.aK
let field_5210: number[] | null = null;
// 858 obf: bootstrap.bnb.bb
let field_5211 = '';
let field_5212 = '';
// 858 obf: bootstrap.bnb.d
let field_5213 = '';
// 858 obf: bootstrap.bnb.aj
let field_5214 = true;
// 858 obf: bootstrap.bnb.a6
let field_5215 = 0;
// 858 obf: bootstrap.bnb.h
let field_5216 = 0;
// 858 obf: bootstrap.bnb.aC
let field_5217 = 0;
// 858 obf: bootstrap.bnb.ab
let field_5218: number;
// 858 obf: bootstrap.bnb.aA
let field_5219: number;
// 858 obf: bootstrap.bnb.a3
let field_5220: number;
// 858 obf: bootstrap.bnb.aw
let field_5221 = 0;
// 858 obf: bootstrap.bnb.ar
let field_5222 = 0;

// 858 obf: bootstrap.bnb.aJ
let field_5224 = false;
// 858 obf: bootstrap.bnb.Z
const field_5225 = 4;
// 858 obf: bootstrap.bnb.aD
const field_5226 = 0;
// 858 obf: bootstrap.bnb.M
const field_5227 = 10;
// 858 obf: bootstrap.bnb.j
const field_5228 = 15;
// 858 obf: bootstrap.bnb.aV
const field_5229 = 30;
// 858 obf: bootstrap.bnb.P
const field_5230 = 40;
// 858 obf: bootstrap.bnb.a
const field_5231 = 50;
// 858 obf: bootstrap.bnb.aO
const field_5232 = 60;
// 858 obf: bootstrap.bnb.u
const field_5233 = 70;
// 858 obf: bootstrap.bnb.q
const field_5234 = 80;
// 858 obf: bootstrap.bnb.a9
const field_5235 = 90;
// 858 obf: bootstrap.bnb.X
const field_5236 = 92;
// 858 obf: bootstrap.bnb.i
const field_5237 = 94;
// 858 obf: bootstrap.bnb.a1
const field_5238 = 96;
// 858 obf: bootstrap.bnb.r
const field_5239 = 100;
// 858 obf: bootstrap.bnb.m
const field_5240 = 110;
// 858 obf: bootstrap.bnb.aG
const field_5241 = 120;
// 858 obf: bootstrap.bnb.aR
const field_5242 = 130;
// 858 obf: bootstrap.bnb.N
const field_5243 = 132;
// 858 obf: bootstrap.bnb.aH
const field_5244 = 134;
// 858 obf: bootstrap.bnb.ak
const field_5245 = 136;
// 858 obf: bootstrap.bnb.O
const field_5246 = 140;
// 858 obf: bootstrap.bnb.an
const field_5247 = 150;
// 858 obf: bootstrap.bnb.a5
const field_5248 = 160;
// 858 obf: bootstrap.bnb.y
const field_5249 = 170;
// 858 obf: bootstrap.bnb.v
const field_5250 = 180;
// 858 obf: bootstrap.bnb.av
const field_5251 = 190;
// 858 obf: bootstrap.bnb.aq
const field_5252 = 200;
// 858 obf: bootstrap.bnb.be
const field_5253 = 210;
// 858 obf: bootstrap.bnb.a4
const field_5254 = 220;
// 858 obf: bootstrap.bnb.B
const field_5255 = 230;
// 858 obf: bootstrap.bnb.aT
const field_5256 = 240;
// 858 obf: bootstrap.bnb.A
const field_5257 = 250;
// 858 obf: bootstrap.bnb.aE
const field_5258 = 260;
// 858 obf: bootstrap.bnb.k
const field_5259 = 270;
// 858 obf: bootstrap.bnb.I
let field_5260 = field_5226;
// 858 obf: bootstrap.bnb.at
const field_5261 = 1e3;
// 858 obf: bootstrap.bnb.ah
let field_5262 = false;
// 858 obf: bootstrap.bnb.ai
let field_5263 = -1;
// 858 obf: bootstrap.bnb.aM
let field_5264 = {
    // 858 obf: bootstrap.bnb._hsq
    high: -1,
    // 858 obf: bootstrap.bnb._hsr
    low: 0
};
// 858 obf: bootstrap.bnb.a2
let field_5265: number;
// 858 obf: bootstrap.bnb.aF
let field_5266 = {
    // 858 obf: bootstrap.bnb._hsq
    high: 0,
    // 858 obf: bootstrap.bnb._hsr
    low: 0
};
// 858 obf: bootstrap.bnb.D
const field_5267 = {
    // 858 obf: bootstrap.bnb._hsq
    high: 0,
    // 858 obf: bootstrap.bnb._hsr
    low: Math.floor(Math.random() * 99999999)
};
// 858 obf: bootstrap.bnb.R
let field_5268: number = LoginReply.field_723;

// 858 obf: bootstrap.bnb.af
const method_4185 = (): number => {
    return field_5268;
};

// 858 obf: bootstrap.bnb.ap
let field_5269 = 0;

// 858 obf: bootstrap.bnb.b
let field_5270 = -1;

// 858 obf: bootstrap.bnb.ae
const method_4186 = (): number => {
    return field_5270;
};

// 858 obf: bootstrap.bnb.o
let field_5271 = -1;

// 858 obf: bootstrap.bnb.ad
const method_4187 = (): number => {
    return field_5271;
};

// 858 obf: bootstrap.bnb.au
let field_5272 = 0;

// 858 obf: bootstrap.bnb.aU
let field_5273 = false;

// 858 obf: bootstrap.bnb.x
let field_5274: number;
// 858 obf: bootstrap.bnb.t
let field_5275: number;
// 858 obf: bootstrap.bnb.az
let field_5276: unknown;
// 858 obf: bootstrap.bnb.L
let field_5277: Packet | undefined = undefined;
// 858 obf: bootstrap.bnb.F
let field_5278: number = LoginReply.field_723;

// 858 obf: bootstrap.bnb.aS
let field_5279: number = LoginReply.field_723;

// 858 obf: bootstrap.bnb.ac
const method_4188 = (arg0: number): void => {
    field_5279 = arg0;
};

// 858 obf: bootstrap.bnb.ay
let field_5280 = -1;

// 858 obf: bootstrap.bnb.Y
const method_4189 = (arg0: number): void => {
    field_5280 = arg0;
};

// 858 obf: bootstrap.bnb.c
let field_5281 = -1;

// 858 obf: bootstrap.bnb.W
const method_4190 = (arg0: number): void => {
    field_5281 = arg0;
};

// 858 obf: bootstrap.bnb.V
const method_4191 = (): boolean => {
    return field_5260 !== field_5226;
};

// 858 obf: bootstrap.bnb.aQ
const method_4192 = (): boolean => {
    if (method_4191()) {
        return false;
    }
    if (field_5204.accountCreationManager.method_2011().id > 0) {
        return false;
    }
    if (field_5204.getMainState() === ClientState.GAME && !field_5224) {
        return false;
    }
    return true;
};

// 858 obf: bootstrap.bnb.T
const method_4193 = (): void => {
    field_5260 = field_5226;
    field_5268 = LoginReply.field_723;
    field_5278 = LoginReply.field_723;
};

// 858 obf: bootstrap.bnb.g
const method_4194 = (): void => {
    field_5264.high = -1;
    field_5264.low = 0;
    field_5266.high = 0;
    field_5266.low = 0;
    field_5263 = -1;
};

// 858 obf: bootstrap.bnb.H
method_4173 = () => {
    field_5224 = true;
    if (!method_4192()) {
        field_5224 = false;
        return;
    }
    method_4175(field_5224, '', false);
};

// 858 obf: bootstrap.bnb.C
method_4174 = (arg0: boolean): void => {
    method_4193();
    if (arg0) {
        field_5204.setMainState(ClientState.field_909);
        (field_5204.connectionManager.getWorldConnection() as { method_2002: () => void }).method_2002();
        method_4176(
            field_5205,
            field_5204.connectionManager.getLobbyConnection() as {
                // 858 obf: bootstrap._dwy
                method_2002: () => void;

                // 858 obf: bootstrap._dwl
                method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 858 obf: bootstrap._dwo
                isConnected: () => unknown;

                // 858 obf: bootstrap._dxf
                method_2004: () => void;

                // 858 obf: bootstrap._dxd
                sendClientMessage: (arg0: {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }) => void;

                // 858 obf: bootstrap._dxe
                flush: () => void;

                // 858 obf: bootstrap._dwq
                method_2005: () => number;

                // 858 obf: bootstrap._dwr
                method_2006: (arg0: number) => unknown;

                // 858 obf: bootstrap._dwm
                setCiphers: (arg0: unknown, arg1: unknown) => void;
                // 858 obf: bootstrap._lkq
                field_2460: number;

                // 858 obf: bootstrap._dxb
                createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

                // 858 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            field_5211,
            field_5212,
            '',
            false,
            false,
            false,
            false,
            field_5264
        );
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex) {}
    } else {
        field_5204.setMainState(ClientState.LOGINSCREEN);
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex_2) {}
    }
};

// 858 obf: bootstrap.bnb.am
method_4175 = (arg0: boolean, arg1: string, arg2: boolean) => {
    if (field_5263 !== -1) {
        method_4176(
            field_5206,
            field_5204.connectionManager.getWorldConnection() as {
                // 858 obf: bootstrap._dwy
                method_2002: () => void;

                // 858 obf: bootstrap._dwl
                method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 858 obf: bootstrap._dwo
                isConnected: () => unknown;

                // 858 obf: bootstrap._dxf
                method_2004: () => void;

                // 858 obf: bootstrap._dxd
                sendClientMessage: (arg0: {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }) => void;

                // 858 obf: bootstrap._dxe
                flush: () => void;

                // 858 obf: bootstrap._dwq
                method_2005: () => number;

                // 858 obf: bootstrap._dwr
                method_2006: (arg0: number) => unknown;

                // 858 obf: bootstrap._dwm
                setCiphers: (arg0: unknown, arg1: unknown) => void;
                // 858 obf: bootstrap._lkq
                field_2460: number;

                // 858 obf: bootstrap._dxb
                createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

                // 858 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            arg0,
            field_5264.high === -1,
            true,
            field_5264
        );
        return;
    }
    method_4194();
    method_4176(
        field_5206,
        field_5204.connectionManager.getWorldConnection() as {
            // 858 obf: bootstrap._dwy
            method_2002: () => void;

            // 858 obf: bootstrap._dwl
            method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

            // 858 obf: bootstrap._dwo
            isConnected: () => unknown;

            // 858 obf: bootstrap._dxf
            method_2004: () => void;

            // 858 obf: bootstrap._dxd
            sendClientMessage: (arg0: {
                packet: {
                    p2: (arg0: number) => void;
                    getPos: () => number;
                    p4: (arg0: number) => void;
                    p1: (arg0: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    setPos: (arg0: number) => void;
                    pjstr: (arg0: unknown) => void;
                    p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                    tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                };
            }) => void;

            // 858 obf: bootstrap._dxe
            flush: () => void;

            // 858 obf: bootstrap._dwq
            method_2005: () => number;

            // 858 obf: bootstrap._dwr
            method_2006: (arg0: number) => unknown;

            // 858 obf: bootstrap._dwm
            setCiphers: (arg0: unknown, arg1: unknown) => void;
            // 858 obf: bootstrap._lkq
            field_2460: number;

            // 858 obf: bootstrap._dxb
            createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

            // 858 obf: bootstrap.setTimeout
            setTimeout: (arg0: number) => void;
        },
        field_5211,
        field_5212,
        arg1,
        arg2,
        arg0,
        false,
        false,
        field_5264
    );
};

// 858 obf: bootstrap.bnb.a0
method_4176 = (
    arg0: number,
    arg1,
    arg2: string,
    arg3: string,
    arg4: string,
    arg5: boolean,
    arg6: boolean,
    arg7: boolean,
    arg8: boolean,
    arg9
) => {
    if (arg2 === undefined || arg3 === undefined) {
        throw new Error('1292 ');
    }
    field_5207 = arg0;
    field_5208 = arg1;
    field_5211 = arg2;
    field_5212 = arg3;
    field_5213 = arg4;
    field_5214 = arg5;
    field_5224 = arg6;
    field_5262 = arg7;
    field_5264 = arg9;
    if (!arg8) {
        field_5264.high = -1;
        field_5264.low = 0;
    }
    field_5209 = arg8;
    if (!field_5209 && (field_5211 === '' || field_5212 === '')) {
        method_4177(LoginReply.field_730);
        method_4178();
        return;
    }
    field_5208.method_2002();
    method_4177(LoginReply.field_724);
    field_5260 = field_5227;
    field_5216 = 0;
    field_5217 = 0;
};

// 858 obf: bootstrap.bnb.ao
method_4177 = (arg0: number): void => {
    if (field_5207 === field_5205) {
        field_5278 = arg0;
    } else {
        field_5268 = arg0;
    }
    if (LoginManager.method_2833 !== null && (arg0 > 0 || arg0 === LoginReply.field_726)) {
        LoginManager.method_2833(arg0);
    }
};

// 858 obf: bootstrap.bnb.aN
method_4178 = (): void => {
    field_5224 = false;
};

// 858 obf: bootstrap.bnb.a8
// 858 obf: bootstrap.bnb
export class LoginManager {
    // 858 obf: bootstrap.bnb.aX
    static #method_4198(): void {
        if (method_4185() !== LoginReply.field_729 && method_4185() !== LoginReply.field_724 && method_4185() !== LoginReply.field_742) {
            field_5204.setMainState(ClientState.field_1585);
        }
    }

    private constructor() {}

    // 858 obf: bootstrap.bnb._liz
    static getBanDuration(): number {
        return field_5222;
    }

    // 858 obf: bootstrap.bnb._lja
    static readonly getLoginReply: () => number = method_4185;

    // 858 obf: bootstrap.bnb._ljc
    static getLoginHopTime(): number {
        return field_5269;
    }

    // 858 obf: bootstrap.bnb._ljd
    static readonly getDisallowTriger: () => number = method_4186;

    // 858 obf: bootstrap.bnb._lje
    static readonly getDisallowResult: () => number = method_4187;

    // 858 obf: bootstrap.bnb._ljf
    static getLoginQueuePosition(): number {
        return field_5272;
    }

    // 858 obf: bootstrap.bnb._ljh
    static method_2782(): boolean {
        return field_5273;
    }

    // 858 obf: bootstrap.bnb._ljj
    static getEnterLobbyReply(): number {
        return field_5278;
    }

    // 858 obf: bootstrap.bnb._ljk
    static method_2586(): number {
        return field_5279;
    }

    // 858 obf: bootstrap.bnb._ljm
    static readonly method_2589: (arg0: number) => void = method_4188;

    // 858 obf: bootstrap.bnb._ljo
    static method_2588(): number {
        return field_5280;
    }

    // 858 obf: bootstrap.bnb._ljq
    static readonly method_2591: (arg0: number) => void = method_4189;

    // 858 obf: bootstrap.bnb._ljr
    static method_2587(): number {
        return field_5281;
    }

    // 858 obf: bootstrap.bnb._ljs
    static readonly method_2590: (arg0: number) => void = method_4190;

    // 858 obf: bootstrap.bnb._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cmp
        worldSwitcher: {
            method_2743: () => boolean;
            method_2741: () => void;
            method_1645: () =>
                | { method_2009: () => unknown }
                | { method_2010: () => unknown }
                | { getWorldID: () => unknown }
                | { equals: (arg0: unknown) => unknown };
            method_2008: () => { method_2009: () => unknown } | { method_2010: () => unknown } | { getWorldID: () => number };
            method_2737: () => WorldLobbyData | null;
            method_2736: (arg0: { getWorldID: () => unknown }) => void;
            method_1635: () => unknown;
            autoWorld: () => void;
        };
        // 858 obf: bootstrap._cnd
        connectionManager: {
            method_2744: () => void;
            getLobbyConnection: () => ServerConnection;
            getWorldConnection: () => ServerConnection;
        };

        // 858 obf: bootstrap._clj
        setMainState: (arg0: number) => void;
        // 858 obf: bootstrap._cmw
        accountCreationManager: typeof AccountCreationManager;

        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap.clientParameters
        clientParameters: {
            LANG: { value: { id: number } };
            AFFILIATE_ID: { value: number };
            MODE_GAME: { value: { id: number } };
            SITESETTINGS: { value: string };
            USERFLOW_LSB: { value: unknown };
            USERFLOW_MSB: { value: unknown };
            AUTOMATEDTEST_LSB: { value: unknown };
            AUTOMATEDTEST_MSB: { value: unknown };
            PARAMETER_25: { value: string };
            CREATE_ADDITIONAL_INFO: { value: unknown };
            field_2374: { value: unknown };
            field_2375: { value: number };
            JS5REMOTE_SESSION: { value: unknown };
            OWNER: { value: string };
            MODEWHERE: { value: unknown };
        };
        // 858 obf: bootstrap._cpd
        clientWatch: typeof ClientWatch;
        // 858 obf: bootstrap._bg
        field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };

        // 858 obf: bootstrap._clx
        getOptions: () => { antialiasing: { getValue: () => number } } | { encode$0: () => unknown };

        // 858 obf: bootstrap._cle
        getUID$1: () => UID;

        // 858 obf: bootstrap._clz
        getHostPlatformStats: () => { serialize: () => unknown };

        // 858 obf: bootstrap._clh
        getClientType: () => number;
        // 858 obf: bootstrap._cju
        loginManager$0: { logout: (arg0: boolean) => void };
        // 858 obf: bootstrap._ib
        configProvider: {
            getVarClientTypeList: () => {
                method_645: (arg0: Packet | undefined) => { id: unknown; value: unknown };
                list: (arg0: number) => VarType | null;
            };
        };
        // 858 obf: bootstrap._bxu
        field_1434: { method_2603: () => { method_2810: () => { setVarValue: unknown } }; method_1634: () => number };

        // 858 obf: bootstrap._cll
        getUserDetails: () => { method_1932: (arg0: boolean) => void };
        // 858 obf: bootstrap._cod
        playerList: {
            handleAbsolutePlayerPositions: (
                arg0: {
                    g1: () => number;
                    g2: () => number;
                    method_29: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    gjstr: (arg0?: boolean) => string;
                    g8: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_28: (arg0: number) => string;
                    gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    g3s: () => number;
                    g6: () => number;
                    g1s: () => number;
                    g5: () => number;
                    gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                arg1: number
            ) => void;
        };
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;

        // 858 obf: bootstrap._clm
        setUserDetails: (arg0: UserDetails) => void;

        // 858 obf: bootstrap._clw
        method_2831: (arg0: ServerDetails) => void;
        // 858 obf: bootstrap._cnf
        chatHistory: typeof ChatHistory;
        // 858 obf: bootstrap._cno
        friendChatManager: typeof FriendChatManager;
        // 858 obf: bootstrap._cnj
        clanManager: typeof ClanManager;
        // 858 obf: bootstrap._cnl
        playerGroupManager: typeof PlayerGroupManager;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: { getIndex: (arg0: unknown) => unknown };
    }): void {
        field_5204 = arg0 as {
            // 858 obf: bootstrap._cmp
            worldSwitcher: {
                method_2743: () => unknown;
                method_2741: () => void;
                method_1645: () =>
                    | { method_2009: () => unknown }
                    | { method_2010: () => unknown }
                    | { getWorldID: () => unknown }
                    | { equals: (arg0: unknown) => unknown };
                method_2008: () => { method_2009: () => unknown } | { method_2010: () => unknown } | { getWorldID: () => number };
                method_2737: () => unknown;
                method_2736: (arg0: { getWorldID: () => unknown }) => void;
                method_1635: () => unknown;
                autoWorld: () => void;
            };
            // 858 obf: bootstrap._cnd
            connectionManager: { method_2744: () => void; getLobbyConnection: () => unknown; getWorldConnection: () => unknown };

            // 858 obf: bootstrap._clj
            setMainState: (arg0: number) => void;
            // 858 obf: bootstrap._cmw
            accountCreationManager: typeof AccountCreationManager;

            // 858 obf: bootstrap._cli
            getMainState: () => number;
            // 858 obf: bootstrap.clientParameters
            clientParameters: {
                LANG: { value: { id: number } };
                AFFILIATE_ID: { value: number };
                MODE_GAME: { value: { id: number } };
                SITESETTINGS: { value: string };
                USERFLOW_LSB: { value: unknown };
                USERFLOW_MSB: { value: unknown };
                AUTOMATEDTEST_LSB: { value: unknown };
                AUTOMATEDTEST_MSB: { value: unknown };
                PARAMETER_25: { value: string };
                CREATE_ADDITIONAL_INFO: { value: unknown };
                field_2374: { value: unknown };
                field_2375: { value: number };
                JS5REMOTE_SESSION: { value: unknown };
                OWNER: { value: string };
                MODEWHERE: { value: unknown };
            };
            // 858 obf: bootstrap._cpd
            clientWatch: typeof ClientWatch;
            // 858 obf: bootstrap._bg
            field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };

            // 858 obf: bootstrap._clx
            getOptions: () => { antialiasing: { getValue: () => number } } | { encode$0: () => unknown };

            // 858 obf: bootstrap._cle
            getUID$1: () => UID;

            // 858 obf: bootstrap._clz
            getHostPlatformStats: () => { serialize: () => unknown };

            // 858 obf: bootstrap._clh
            getClientType: () => number;
            // 858 obf: bootstrap._cju
            loginManager$0: { logout: (arg0: boolean) => void };
            // 858 obf: bootstrap._ib
            configProvider: {
                getVarClientTypeList: () => {
                    method_645: (arg0: Packet | undefined) => { id: number; value: unknown };
                    list: (arg0: number) => unknown;
                };
            };
            // 858 obf: bootstrap._bxu
            field_1434: { method_2603: () => { method_2810: () => { setVarValue: unknown } }; method_1634: () => number };

            // 858 obf: bootstrap._cll
            getUserDetails: () => { method_1932: (arg0: boolean) => void };
            // 858 obf: bootstrap._cod
            playerList: {
                handleAbsolutePlayerPositions: (
                    arg0: {
                        g1: () => number;
                        g2: () => number;
                        method_29: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                        gjstr: (arg0?: boolean) => string;
                        g8: () => Int64Parts;
                        g4: () => number;
                        setPos: (arg0: number) => void;
                        method_28: (arg0: number) => string;
                        gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        getPos: () => number;
                        g3s: () => number;
                        g6: () => number;
                        g1s: () => number;
                        g5: () => number;
                        gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        g4s: () => number;
                    },
                    arg1: number
                ) => void;
            };
            // 858 obf: bootstrap._cpb
            mainLogicManager: typeof MainLogicManager;

            // 858 obf: bootstrap._clm
            setUserDetails: (arg0: {
                setStaffModLevel: (arg0: number) => void;
                setPlayerModLevel: (arg0: number) => void;
                setUnder13$0: (arg0: boolean) => void;
                setQuickChat: (arg0: boolean) => void;
                setSiteMembers: (arg0: boolean) => void;
                setSlotID: (arg0: number) => void;
                setPlayerMember: (arg0: boolean) => void;
                setDOB: (arg0: number) => void;
                method_1998: (arg0: number) => void;
                setGender: (arg0: number) => void;
                setSubscriptionExpiry: (arg0: Int64Parts) => void;
                setActiveSubscription: (arg0: boolean) => void;
                setLobbyJCoinsBalance: (arg0: number) => void;
                setLobbyLoyaltyBalance: (arg0: number) => void;
                setLobbyRecoveryDay: (arg0: number) => void;
                setLobbyUnreadMessages: (arg0: number) => void;
                setLobbyLastLoginDay: (arg0: number) => void;
                method_1991: (arg0: number) => void;
                setLobbyEmailStatus: (arg0: number) => void;
                setLobbyCCExpiry: (arg0: number) => void;
                setLobbyGraceExpiry: (arg0: number) => void;
                method_1982: (arg0: boolean) => void;
                method_649: (arg0: string) => void;
                method_1996: (arg0: number) => void;
                method_1994: (arg0: number) => void;
                method_1970: () => number;
                method_1979: () => boolean;
                method_1984: () => unknown;
                isPlayerMember: () => boolean;
            }) => void;

            // 858 obf: bootstrap._clw
            method_2831: (arg0: { setMapQuickChat: (arg0: boolean) => void; setMapMembers: (arg0: boolean) => void }) => void;
            // 858 obf: bootstrap._cnf
            chatHistory: typeof ChatHistory;
            // 858 obf: bootstrap._cno
            friendChatManager: typeof FriendChatManager;
            // 858 obf: bootstrap._cnj
            clanManager: typeof ClanManager;
            // 858 obf: bootstrap._cnl
            playerGroupManager: typeof PlayerGroupManager;
            // 858 obf: bootstrap._bi
            js5ResourceProvider: { getIndex: (arg0: unknown) => unknown };
        };
    }

    // 858 obf: bootstrap.bnb._cbq
    static changeMainState(arg0: number, arg1: number): void {
        if (arg1 === ClientState.field_1585) {
            if (arg0 === ClientState.GAME) {
                method_4173();
            } else if (arg0 === ClientState.SWITCHWORLD) {
                method_4188(method_4185());
                method_4190(method_4187());
                method_4189(method_4186());
                if (field_5204.worldSwitcher.method_2743()) {
                    field_5204.worldSwitcher.method_2741();
                    field_5204.connectionManager.method_2744();
                    field_5204.setMainState(ClientState.field_1586);
                    method_4173();
                } else {
                    method_4174(field_5273);
                }
            } else {
                method_4174(field_5273);
            }
        } else if (arg1 === ClientState.SWITCHWORLD) {
            method_4173();
        }
    }

    // 858 obf: bootstrap.bnb._ljt
    static readonly isLoginInProgress: () => boolean = method_4191;

    // 858 obf: bootstrap.bnb._ljw
    static readonly resetReply: () => void = method_4193;

    // 858 obf: bootstrap.bnb._ljx
    static cancelLogin(): void {
        if (field_5260 !== field_5226) {
            field_5208!.method_2002();
            method_4193();
            method_4178();
        }
    }

    // 858 obf: bootstrap.bnb._ljz
    static enterLobby(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_4192()) {
            return;
        }
        method_4194();
        method_4176(
            field_5205,
            field_5204.connectionManager.getLobbyConnection() as {
                // 858 obf: bootstrap._dwy
                method_2002: () => void;

                // 858 obf: bootstrap._dwl
                method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 858 obf: bootstrap._dwo
                isConnected: () => unknown;

                // 858 obf: bootstrap._dxf
                method_2004: () => void;

                // 858 obf: bootstrap._dxd
                sendClientMessage: (arg0: {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }) => void;

                // 858 obf: bootstrap._dxe
                flush: () => void;

                // 858 obf: bootstrap._dwq
                method_2005: () => number;

                // 858 obf: bootstrap._dwr
                method_2006: (arg0: number) => unknown;

                // 858 obf: bootstrap._dwm
                setCiphers: (arg0: unknown, arg1: unknown) => void;
                // 858 obf: bootstrap._lkq
                field_2460: number;

                // 858 obf: bootstrap._dxb
                createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

                // 858 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_5264
        );
    }

    // 858 obf: bootstrap.bnb._lka
    static enterLobbySocialNetwork(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_4192()) {
            return;
        }
        if (arg0 !== field_5263) {
            field_5264.high = -1;
            field_5264.low = 0;
        }
        field_5263 = arg0;
        method_4176(
            field_5205,
            field_5204.connectionManager.getLobbyConnection() as {
                // 858 obf: bootstrap._dwy
                method_2002: () => void;

                // 858 obf: bootstrap._dwl
                method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 858 obf: bootstrap._dwo
                isConnected: () => unknown;

                // 858 obf: bootstrap._dxf
                method_2004: () => void;

                // 858 obf: bootstrap._dxd
                sendClientMessage: (arg0: {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }) => void;

                // 858 obf: bootstrap._dxe
                flush: () => void;

                // 858 obf: bootstrap._dwq
                method_2005: () => number;

                // 858 obf: bootstrap._dwr
                method_2006: (arg0: number) => unknown;

                // 858 obf: bootstrap._dwm
                setCiphers: (arg0: unknown, arg1: unknown) => void;
                // 858 obf: bootstrap._lkq
                field_2460: number;

                // 858 obf: bootstrap._dxb
                createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

                // 858 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_5264.high === -1,
            true,
            field_5264
        );
    }

    // 858 obf: bootstrap.bnb._lkc
    static enterGame(arg0: string, arg1: boolean): void {
        if (!method_4192()) {
            return;
        }
        field_5269 = 0;
        field_5271 = -1;
        field_5270 = -1;
        field_5273 = true;
        method_4175(false, arg0, arg1);
    }

    // 858 obf: bootstrap.bnb._lkd
    static readonly method_2832: () => void = method_4173;

    // 858 obf: bootstrap.bnb._lke
    // 858 obf: bootstrap.bnb.G
    static requestLogin(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_4192()) {
            return;
        }
        method_4194();
        (field_5204.connectionManager.getWorldConnection() as { method_2002: () => void }).method_2002();
        field_5269 = 0;
        field_5271 = -1;
        field_5270 = -1;
        field_5273 = false;
        method_4176(
            field_5206,
            field_5204.connectionManager.getWorldConnection() as {
                // 858 obf: bootstrap._dwy
                method_2002: () => void;

                // 858 obf: bootstrap._dwl
                method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 858 obf: bootstrap._dwo
                isConnected: () => unknown;

                // 858 obf: bootstrap._dxf
                method_2004: () => void;

                // 858 obf: bootstrap._dxd
                sendClientMessage: (arg0: {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }) => void;

                // 858 obf: bootstrap._dxe
                flush: () => void;

                // 858 obf: bootstrap._dwq
                method_2005: () => number;

                // 858 obf: bootstrap._dwr
                method_2006: (arg0: number) => unknown;

                // 858 obf: bootstrap._dwm
                setCiphers: (arg0: unknown, arg1: unknown) => void;
                // 858 obf: bootstrap._lkq
                field_2460: number;

                // 858 obf: bootstrap._dxb
                createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

                // 858 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_5264
        );
    }

    // 858 obf: bootstrap.bnb._lkf
    // 858 obf: bootstrap.bnb.E
    static requestSocialNetworkLogin(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_4192()) {
            return;
        }
        (field_5204.connectionManager.getWorldConnection() as { method_2002: () => void }).method_2002();
        field_5269 = 0;
        field_5271 = -1;
        field_5270 = -1;
        if (arg0 !== field_5263) {
            field_5264.high = -1;
            field_5264.low = 0;
        }
        field_5263 = arg0;
        method_4176(
            field_5206,
            field_5204.connectionManager.getWorldConnection() as {
                // 858 obf: bootstrap._dwy
                method_2002: () => void;

                // 858 obf: bootstrap._dwl
                method_2003: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 858 obf: bootstrap._dwo
                isConnected: () => unknown;

                // 858 obf: bootstrap._dxf
                method_2004: () => void;

                // 858 obf: bootstrap._dxd
                sendClientMessage: (arg0: {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }) => void;

                // 858 obf: bootstrap._dxe
                flush: () => void;

                // 858 obf: bootstrap._dwq
                method_2005: () => number;

                // 858 obf: bootstrap._dwr
                method_2006: (arg0: number) => unknown;

                // 858 obf: bootstrap._dwm
                setCiphers: (arg0: unknown, arg1: unknown) => void;
                // 858 obf: bootstrap._lkq
                field_2460: number;

                // 858 obf: bootstrap._dxb
                createGameMessage: (arg0: { protID: number; protSize: number }) => unknown;

                // 858 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_5264.high === -1,
            true,
            field_5264
        );
    }

    // 858 obf: bootstrap.bnb._lkh
    static readonly logout: (arg0: boolean) => void = method_4174;

    // 858 obf: bootstrap.bnb._lkj
    static readonly method_2833: ((arg0: number) => void) | null = null;

    // 858 obf: bootstrap.bnb._lkk
    // 858 obf: bootstrap.bnb.z
    static continueLogin(): void {
        if (field_5260 !== field_5239) {
            return;
        }
        field_5260 = field_5240;
    }

    // 858 obf: bootstrap.bnb._rv
    // 858 obf: bootstrap.bnb.aY
    static mainLogic(): void {
        let var1:
            | ReturnType<typeof TcpConnectionMessage.createClientMessage>
            | {
                  // 858 obf: bootstrap._efb
                  packet: Packet;
              };

        let var2: {
            // 858 obf: bootstrap._jed
            g1: () => number;

            // 858 obf: bootstrap._jeg
            g2: () => number;

            // 858 obf: bootstrap._jgg
            method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

            // 858 obf: bootstrap._jfh
            gjstr: (arg0?: boolean) => string;

            // 858 obf: bootstrap._jeq
            g8: () => Int64Parts;

            // 858 obf: bootstrap._jel
            g4: () => number;

            // 858 obf: bootstrap._jdc
            setPos: (arg0: number) => void;

            // 858 obf: bootstrap._jfj
            method_28: (arg0: number) => string;

            // 858 obf: bootstrap._jfl
            gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 858 obf: bootstrap._jde
            getPos: () => number;

            // 858 obf: bootstrap._jek
            g3s: () => number;

            // 858 obf: bootstrap._jep
            g6: () => number;

            // 858 obf: bootstrap._jef
            g1s: () => number;

            // 858 obf: bootstrap._jeo
            g5: () => number;

            // 858 obf: bootstrap._jfn
            gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 858 obf: bootstrap._jea
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 858 obf: bootstrap._jen
            g4s: () => number;
        };

        let var3: {
            // 858 obf: bootstrap._dwt
            protID: unknown;
            // 858 obf: bootstrap._dws
            protSize: unknown;
        };
        let var4: number;

        if (field_5204.getMainState() === ClientState.SWITCHWORLD) {
            LoginManager.#method_4198();
        }
        if (field_5260 === field_5226 || field_5260 === field_5239) {
            return;
        }
        let var5: number;
        if (field_5217 === 0 && field_5260 < field_5235) {
            var5 = 10 * GameShell.field_916;
        } else {
            var5 = 40 * GameShell.field_916;
        }
        if (field_5262 && field_5260 >= field_5232) {
            var5 = 120 * GameShell.field_916;
        }
        if (field_5207 !== field_5206 || (field_5260 !== field_5253 && field_5268 !== LoginReply.field_769)) {
            field_5216++;
        }
        if (field_5216 > var5) {
            field_5208!.method_2002();
            if (field_5217 < field_5225 - 1) {
                field_5216 = 0;
                field_5217++;
                field_5260 = field_5227;
            } else {
                field_5260 = field_5226;
                method_4177(LoginReply.field_726);
                method_4178();
                method_4174(false);
                return;
            }
        }
        if (field_5260 === field_5227) {
            if (field_5207 === field_5206) {
                field_5208!.method_2003(
                    (
                        field_5204.worldSwitcher.method_1645() as (
                            | { method_2009: () => unknown }
                            | { method_2010: () => unknown }
                            | { getWorldID: () => unknown }
                            | { equals: (arg0: unknown) => unknown }
                        ) & { method_2009: () => unknown }
                    ).method_2009(),
                    (
                        field_5204.worldSwitcher.method_1645() as (
                            | { method_2009: () => unknown }
                            | { method_2010: () => unknown }
                            | { getWorldID: () => unknown }
                            | { equals: (arg0: unknown) => unknown }
                        ) & { method_2010: () => unknown }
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
            } else {
                field_5208!.method_2003(
                    (
                        field_5204.worldSwitcher.method_2008() as (
                            { method_2009: () => unknown } | { method_2010: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_2009: () => unknown;
                        }
                    ).method_2009(),
                    (
                        field_5204.worldSwitcher.method_2008() as (
                            { method_2009: () => unknown } | { method_2010: () => unknown } | { getWorldID: () => number }
                        ) & {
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
            }
            field_5260 = field_5228;
        }
        if (field_5260 === field_5228) {
            if (!field_5208!.isConnected()) {
                return;
            }
            field_5208!.method_2004();

            if (field_5262) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.INIT_SOCIAL_NETWORK_CONNECTION.protID,
                    LoginProt.INIT_SOCIAL_NETWORK_CONNECTION.protSize,
                    undefined
                );
                var1.packet.p2(0);
                const var6 = var1.packet.getPos();
                var1.packet.p4(GameShell.getBuildMajor());
                var1.packet.p4(GameShell.getBuildMinor());
                if (field_5207 === field_5206) {
                    var1.packet.p1(field_5224 ? 1 : 0);
                }
                const var7: Packet = method_4179();
                method_4181(var7, field_5263);
                field_5215 = field_5263;
                var7.p1(field_5263);
                var7.p1(field_5204.clientParameters.LANG.value.id);
                var7.p4(field_5204.clientParameters.AFFILIATE_ID.value);
                for (let var8 = 0; var8 < 5; var8++) {
                    var7.p4(Math.floor(Math.random() * 99999999));
                }
                var7.p8(field_5267);
                var7.p1(field_5204.clientParameters.MODE_GAME.value.id);
                var7.p1(Math.floor(Math.random() * 99999999));
                var7.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);

                var1.packet.pArrayBuffer(var7.getData(), 0, var7.getPos());
                const var9 = var1.packet.getPos() - var6;
                var1.packet.setPos(var6 - 2);
                var1.packet.p2(var9);
                var1.packet.setPos(var6 + var9);
            } else {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.INIT_GAME_CONNECTION.protID,
                    LoginProt.INIT_GAME_CONNECTION.protSize,
                    undefined
                );
            }
            field_5208!.sendClientMessage(
                var1 as typeof var1 & {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }
            );
            field_5208!.flush();
            field_5260 = field_5229;
        }
        if (field_5260 === field_5229) {
            if (field_5208!.method_2005() < 1) {
                return;
            }
            var2 = field_5208!.method_2006(1) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            const var10 = var2.g1();
            if (var10 !== 0) {
                field_5260 = field_5226;
                method_4177(var10);
                field_5208!.method_2002();
                method_4178();
                return;
            }
            if (field_5262) {
                field_5260 = field_5230;
            } else {
                field_5260 = field_5234;
            }
        }
        if (field_5260 === field_5230) {
            if (field_5208!.method_2005() < 2) {
                return;
            }
            var2 = field_5208!.method_2006(2) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5265 = var2.g2();
            field_5260 = field_5231;
        }
        if (field_5260 === field_5231) {
            if (field_5208!.method_2005() < field_5265) {
                return;
            }
            var2 = field_5208!.method_2006(field_5265) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            var2.method_29(field_5210, 0, field_5265);
            const var11 = var2.gjstr(true);
            JavascriptFunction.method_2575(JavascriptFunction.SOCIAL_NETWORK_LOGIN, [var11]);
            field_5260 = field_5232;
        }
        if (field_5260 === field_5232) {
            if (field_5208!.method_2005() < 1) {
                return;
            }
            var2 = field_5208!.method_2006(1) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            if (var2.g1() === 1) {
                field_5260 = field_5233;
            }
        }
        if (field_5260 === field_5233) {
            if (field_5208!.method_2005() < 16) {
                return;
            }
            var2 = field_5208!.method_2006(16) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            var2.method_29(field_5210, 0, 16);
            field_5264 = var2.g8();
            field_5266 = var2.g8();
            if (field_5264.high < 0) {
                field_5260 = field_5226;
                method_4177(LoginReply.field_762);
                method_4178();
                return;
            }
            field_5260 = field_5234;
        }
        if (field_5260 === field_5234) {
            field_5208!.method_2004();

            if (field_5207 == field_5206) {
                if (!method_4183()) {
                    return;
                }
                if (field_5262) {
                    var3 = LoginProt.SOCIAL_NETWORK_LOGIN;
                } else {
                    var3 = LoginProt.GAMELOGIN;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.protID, var3.protSize, undefined);
                var1.packet.p2(0);
                const var12 = var1.packet.getPos();

                if (!field_5262) {
                    var1.packet.p4(GameShell.getBuildMajor());
                    var1.packet.p4(GameShell.getBuildMinor());
                    var1.packet.p1(field_5224 ? 1 : 0);
                    var4 = var1.packet.getPos();
                    const var13: Packet = method_4180();

                    var1.packet.pArrayBuffer(var13.getData(), 0, var13.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.p1(field_5264.high === -1 ? 1 : 0);
                    if (field_5264.high === -1) {
                        var1.packet.pjstr(field_5211);
                    } else {
                        var1.packet.p8(field_5264);
                    }
                } else {
                    var4 = var12;
                }
                var1.packet.p1(field_5204.clientWatch.isFullScreen() ? 3 : 2);
                var1.packet.p2(field_5204.field_33.getCanvasWidth());
                var1.packet.p2(field_5204.field_33.getCanvasHeight());
                var1.packet.p1(
                    (
                        field_5204.getOptions() as ({ antialiasing: { getValue: () => number } } | { encode$0: () => unknown }) & {
                            antialiasing: { getValue: () => number };
                        }
                    ).antialiasing.getValue()
                );
                field_5204.getUID$1().pushUID(var1.packet);
                let var14 = field_5204.clientParameters.SITESETTINGS.value;
                if (var14 === undefined) {
                    var14 = '';
                }
                var1.packet.pjstr(var14);
                var1.packet.p4(field_5204.clientParameters.AFFILIATE_ID.value);
                const var15 = (
                    field_5204.getOptions() as ({ antialiasing: { getValue: () => number } } | { encode$0: () => unknown }) & {
                        encode$0: () => Packet;
                    }
                ).encode$0() as {
                    // 858 obf: bootstrap._jde
                    getPos: () => number;

                    // 858 obf: bootstrap.getData
                    getData: () => ArrayBuffer;
                };
                var1.packet.p1(var15.getPos());

                var1.packet.pArrayBuffer(var15.getData(), 0, var15.getPos());
                field_5204.clientWatch.setDetailsTransmitted(true);
                const var16 = field_5204.getHostPlatformStats().serialize() as {
                    // 858 obf: bootstrap._jde
                    getPos: () => number;

                    // 858 obf: bootstrap.getData
                    getData: () => ArrayBuffer;
                };

                var1.packet.pArrayBuffer(var16.getData(), 0, var16.getPos());
                var1.packet.p4(DelayedStateChange.getVerifyID());
                (var1 as typeof var1 & { packet: { p8: (arg0: { low: unknown; high: unknown }) => void } }).packet.p8({
                    low: field_5204.clientParameters.USERFLOW_LSB.value,
                    high: field_5204.clientParameters.USERFLOW_MSB.value
                });
                (var1 as typeof var1 & { packet: { p8: (arg0: { low: unknown; high: unknown }) => void } }).packet.p8({
                    low: field_5204.clientParameters.AUTOMATEDTEST_LSB.value,
                    high: field_5204.clientParameters.AUTOMATEDTEST_MSB.value
                });
                let var17 = field_5204.clientParameters.PARAMETER_25.value;
                if (var17 === undefined) {
                    var17 = '';
                }
                var1.packet.pjstr(var17);
                const var18 = field_5204.clientParameters.CREATE_ADDITIONAL_INFO.value;
                var1.packet.p1(var18 === undefined ? 0 : 1);
                if (var18 !== undefined) {
                    (var1 as typeof var1 & { packet: { pjstr: (arg0: {} | null) => void } }).packet.pjstr(var18);
                }
                var1.packet.p1(1);
                var1.packet.p1(field_5204.clientParameters.field_2374.value ? 1 : 0);
                var1.packet.p1(field_5204.getClientType());
                var1.packet.p4(field_5204.clientParameters.field_2375.value);
                (var1 as typeof var1 & { packet: { pjstr: (arg0: unknown) => void } }).packet.pjstr(
                    field_5204.clientParameters.JS5REMOTE_SESSION.value
                );
                const var19 = field_5204.worldSwitcher.method_1645();
                const var20: WorldLobbyData = field_5204.worldSwitcher.method_2737() as WorldLobbyData;
                var1.packet.p1(
                    var20 === null || var20.getWorldID() !== (var19 as typeof var19 & { getWorldID: () => unknown }).getWorldID() ? 1 : 0
                );
                const var21 = field_5204.worldSwitcher.method_2008();
                var1.packet.p2(var21 === null ? -1 : (var21 as typeof var21 & { getWorldID: () => number }).getWorldID());
                method_4184(var1.packet);
                (
                    var1 as typeof var1 & { packet: { tinyKeyEncrypt: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.tinyKeyEncrypt(field_5210, var4, var1.packet.getPos());
                const var22 = var1.packet.getPos() - var12;
                var1.packet.setPos(1);
                var1.packet.p2(var22);
                var1.packet.setPos(3 + var22);
            } else {
                if (!method_4183()) {
                    return;
                }
                if (field_5262) {
                    var3 = LoginProt.SOCIAL_NETWORK_LOGIN;
                } else {
                    var3 = LoginProt.LOBBYLOGIN;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.protID, var3.protSize, undefined);
                var1.packet.p2(0);
                const var23 = var1.packet.getPos();

                if (!field_5262) {
                    var1.packet.p4(GameShell.getBuildMajor());
                    var1.packet.p4(GameShell.getBuildMinor());
                    var4 = var1.packet.getPos();
                    const var24: Packet = method_4180();

                    var1.packet.pArrayBuffer(var24.getData(), 0, var24.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.p1(field_5264.high === -1 ? 1 : 0);
                    if (field_5264.high === -1) {
                        var1.packet.pjstr(field_5211);
                    } else {
                        var1.packet.p8(field_5264);
                    }
                } else {
                    var4 = var23;
                }
                var1.packet.p1(field_5204.clientParameters.MODE_GAME.value.id);
                var1.packet.p1(field_5204.clientParameters.LANG.value.id);
                {
                    var1.packet.p1(field_5204.clientWatch.isFullScreen() ? 3 : 2);
                    var1.packet.p2(field_5204.field_33.getCanvasWidth());
                    var1.packet.p2(field_5204.field_33.getCanvasHeight());
                    var1.packet.p1(
                        (
                            field_5204.getOptions() as ({ antialiasing: { getValue: () => number } } | { encode$0: () => unknown }) & {
                                antialiasing: { getValue: () => number };
                            }
                        ).antialiasing.getValue()
                    );
                }
                field_5204.getUID$1().pushUID(var1.packet);
                let var25 = field_5204.clientParameters.SITESETTINGS.value;
                if (var25 === undefined) {
                    var25 = '';
                }
                var1.packet.pjstr(var25);
                const var26 = (
                    field_5204.getOptions() as ({ antialiasing: { getValue: () => number } } | { encode$0: () => unknown }) & {
                        encode$0: () => Packet;
                    }
                ).encode$0() as {
                    // 858 obf: bootstrap._jde
                    getPos: () => number;

                    // 858 obf: bootstrap.getData
                    getData: () => ArrayBuffer;
                };
                var1.packet.p1(var26.getPos());

                var1.packet.pArrayBuffer(var26.getData(), 0, var26.getPos());
                field_5204.clientWatch.setDetailsTransmitted(true);
                const var27 = field_5204.getHostPlatformStats().serialize() as {
                    // 858 obf: bootstrap._jde
                    getPos: () => number;

                    // 858 obf: bootstrap.getData
                    getData: () => ArrayBuffer;
                };

                var1.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
                var1.packet.p4(DelayedStateChange.getVerifyID());
                let var28 = field_5204.clientParameters.PARAMETER_25.value;
                if (var28 === undefined) {
                    var28 = '';
                }
                var1.packet.pjstr(var28);
                var1.packet.p4(field_5204.clientParameters.AFFILIATE_ID.value);
                var1.packet.p4(field_5204.clientParameters.field_2375.value);
                (var1 as typeof var1 & { packet: { pjstr: (arg0: unknown) => void } }).packet.pjstr(
                    field_5204.clientParameters.JS5REMOTE_SESSION.value
                );
                var1.packet.p1(field_5204.getClientType());
                method_4184(var1.packet);
                (
                    var1 as typeof var1 & { packet: { tinyKeyEncrypt: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.tinyKeyEncrypt(field_5210, var4, var1.packet.getPos());
                const var29 = var1.packet.getPos() - var23;
                var1.packet.setPos(1);
                var1.packet.p2(var29);
                var1.packet.setPos(3 + var29);
            }
            field_5208!.sendClientMessage(
                var1 as typeof var1 & {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }
            );
            field_5208!.flush();
            const var30 = (Isaac as ((arg0: { key: number[] | null }) => Isaac) & typeof Isaac)({
                key: field_5210
            });
            for (let var31 = 0; var31 < 4; var31++) {
                field_5210![var31] += 50;
            }
            const var32 = (Isaac as ((arg0: { key: number[] | null }) => Isaac) & typeof Isaac)({
                key: field_5210
            });
            field_5208!.setCiphers(var30, var32);
            field_5210 = null;
            field_5260 = field_5235;
        }
        if (field_5260 === field_5235) {
            if (field_5208!.method_2005() < 1) {
                return;
            }
            var2 = field_5208!.method_2006(1) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5274 = var2.g1();
            field_5260 = field_5238;
        }
        if (field_5260 === field_5238) {
            if (field_5274 === LoginReply.field_748) {
                field_5260 = field_5241;
            } else if (field_5274 === LoginReply.field_728) {
                field_5260 = field_5239;
                method_4177(field_5274);
                return;
            } else if (field_5274 === LoginReply.field_778) {
                field_5220 = field_5274;
                field_5260 = field_5254;
            } else if (field_5274 === LoginReply.field_729) {
                if (field_5207 === field_5206) {
                    if (field_5204.getMainState() === ClientState.field_1585) {
                        field_5204.setMainState(ClientState.field_1586);
                    }
                    field_5260 = field_5257;
                } else {
                    field_5260 = field_5246;
                }
            } else if (field_5274 === LoginReply.field_742) {
                field_5208!.field_2460 = -2;
                field_5260 = field_5252;
            } else if (field_5274 === LoginReply.field_750 && field_5217 < field_5225 - 1) {
                field_5216 = 0;
                field_5217++;
                field_5260 = field_5227;
                field_5208!.method_2002();
                return;
            } else if (field_5274 === LoginReply.field_769) {
                field_5260 = field_5253;
                method_4177(field_5274);
                return;
            } else if (field_5207 === field_5205 && field_5274 === LoginReply.field_775 && field_5204.getMainState() !== ClientState.GAME) {
                if (field_5278 !== LoginReply.field_778) {
                    method_4177(field_5274);
                }
                return;
            } else if (field_5209 && !field_5262 && field_5263 != -1 && field_5274 === LoginReply.field_762) {
                field_5262 = true;
                field_5216 = 0;
                field_5260 = field_5227;
                field_5208!.method_2002();
                return;
            } else {
                field_5260 = field_5226;
                method_4177(field_5274);
                field_5208!.method_2002();
                method_4178();
                return;
            }
        }
        if (field_5260 === field_5240) {
            field_5208!.method_2004();
            var1 = field_5208!.createGameMessage(LoginProt.GAMELOGIN_CONTINUE) as {
                // 858 obf: bootstrap._efb
                packet: Packet;
            };
            field_5208!.sendClientMessage(
                var1 as typeof var1 & {
                    packet: {
                        p2: (arg0: number) => void;
                        getPos: () => number;
                        p4: (arg0: number) => void;
                        p1: (arg0: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        setPos: (arg0: number) => void;
                        pjstr: (arg0: unknown) => void;
                        p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    };
                }
            );
            field_5208!.flush();
            field_5260 = field_5235;
            return;
        }
        if (field_5260 === field_5241) {
            if (field_5208!.method_2005() < 1) {
                return;
            }
            var2 = field_5208!.method_2006(1) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            const var33 = var2.g1();
            field_5269 = var33 * GameShell.field_916;
            field_5260 = field_5226;
            method_4177(LoginReply.field_748);
            field_5208!.method_2002();
            method_4178();
            return;
        }
        if (field_5260 === field_5253) {
            if (field_5208!.method_2005() < 2) {
                return;
            }
            var2 = field_5208!.method_2006(2) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5272 = var2.g2();
            field_5260 = field_5235;
            return;
        }
        if (field_5260 === field_5256) {
            if (field_5208!.method_2005() < 4) {
                return;
            }
            var2 = field_5208!.method_2006(4) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5222 = var2.g4();
            var2.setPos(0);
            field_5260 = field_5226;
            method_4177(LoginReply.TEMPORARILY_BANNED);
            field_5208!.method_2002();
            method_4178();
            return;
        }
        if (field_5260 === field_5251) {
            if (field_5220 === LoginReply.field_756) {
                if (field_5208!.method_2005() < 1) {
                    return;
                }
                var2 = field_5208!.method_2006(1) as {
                    // 858 obf: bootstrap._jed
                    g1: () => number;

                    // 858 obf: bootstrap._jeg
                    g2: () => number;

                    // 858 obf: bootstrap._jgg
                    method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jfh
                    gjstr: (arg0?: boolean) => string;

                    // 858 obf: bootstrap._jeq
                    g8: () => Int64Parts;

                    // 858 obf: bootstrap._jel
                    g4: () => number;

                    // 858 obf: bootstrap._jdc
                    setPos: (arg0: number) => void;

                    // 858 obf: bootstrap._jfj
                    method_28: (arg0: number) => string;

                    // 858 obf: bootstrap._jfl
                    gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jde
                    getPos: () => number;

                    // 858 obf: bootstrap._jek
                    g3s: () => number;

                    // 858 obf: bootstrap._jep
                    g6: () => number;

                    // 858 obf: bootstrap._jef
                    g1s: () => number;

                    // 858 obf: bootstrap._jeo
                    g5: () => number;

                    // 858 obf: bootstrap._jfn
                    gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jea
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jen
                    g4s: () => number;
                };
                field_5271 = var2.g1();
            } else if (field_5220 === LoginReply.NOT_AGREED_TO_NDA) {
                if (field_5208!.method_2005() < 3) {
                    return;
                }
                var2 = field_5208!.method_2006(3) as {
                    // 858 obf: bootstrap._jed
                    g1: () => number;

                    // 858 obf: bootstrap._jeg
                    g2: () => number;

                    // 858 obf: bootstrap._jgg
                    method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jfh
                    gjstr: (arg0?: boolean) => string;

                    // 858 obf: bootstrap._jeq
                    g8: () => Int64Parts;

                    // 858 obf: bootstrap._jel
                    g4: () => number;

                    // 858 obf: bootstrap._jdc
                    setPos: (arg0: number) => void;

                    // 858 obf: bootstrap._jfj
                    method_28: (arg0: number) => string;

                    // 858 obf: bootstrap._jfl
                    gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jde
                    getPos: () => number;

                    // 858 obf: bootstrap._jek
                    g3s: () => number;

                    // 858 obf: bootstrap._jep
                    g6: () => number;

                    // 858 obf: bootstrap._jef
                    g1s: () => number;

                    // 858 obf: bootstrap._jeo
                    g5: () => number;

                    // 858 obf: bootstrap._jfn
                    gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jea
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jen
                    g4s: () => number;
                };
                field_5271 = var2.g1();
                field_5270 = var2.g2();
            } else {
                {
                    throw new Error();
                }
            }

            field_5260 = field_5226;
            method_4177(field_5220);
            field_5208!.method_2002();
            method_4178();
            if (field_5204.getMainState() === ClientState.LOBBY) {
                field_5204.loginManager$0.logout(true);
                field_5268 = field_5220;
            }
            return;
        }
        if (field_5260 === field_5254) {
            if (field_5208!.method_2005() < 2) {
                return;
            }
            var2 = field_5208!.method_2006(2) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5219 = var2.g2();
            field_5260 = field_5255;
            return;
        }
        if (field_5260 === field_5255) {
            if (field_5208!.method_2005() < field_5219) {
                return;
            }
            var2 = field_5208!.method_2006(field_5219) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            const var34 = var2.method_28(field_5219);
            try {
                (window as typeof window & { openjs: (url: string) => void }).openjs(var34);
            } catch ($ex) {}
            method_4177(field_5220);
            if (field_5207 === field_5205 && field_5204.getMainState() !== ClientState.GAME) {
                field_5260 = field_5235;
            } else {
                field_5260 = field_5226;
                field_5208!.method_2002();
                method_4178();
            }
            return;
        }
        if (field_5260 === field_5257) {
            if (field_5208!.method_2005() < 2) {
                return;
            }
            var2 = field_5208!.method_2006(2) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5208!.field_2460 = var2.g2();
            field_5260 = field_5258;
        }
        if (field_5260 === field_5258) {
            if (field_5208!.method_2005() < field_5208!.field_2460) {
                return;
            }
            var2 = field_5208!.method_2006(field_5208!.field_2460) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5277 = new Packet(field_5208!.field_2460);
            var2.gArrayBuffer(field_5277.getData(), 0, field_5208!.field_2460);
            field_5260 = field_5259;
        }
        if (field_5260 === field_5259) {
            field_5277!.setPos(0);
            const var35 = field_5277!.g1() === 1;
            const var36 = field_5204.configProvider.getVarClientTypeList();
            const var37 = field_5204.field_1434.method_2603().method_2810();
            while (field_5277!.getPos() < field_5277!.getSize()) {
                const var38 = var36.method_645(field_5277);
                if (var38 === null) {
                    return;
                }
                const var39 = var36.list(var38.id);
                (var37.setVarValue as (arg0: unknown, arg1: unknown) => void)(var39, var38.value);
            }
            field_5277 = undefined;
            if (var35) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.GAMELOGIN_CONTINUE.protID,
                    LoginProt.GAMELOGIN_CONTINUE.protSize,
                    undefined
                );
                field_5208!.sendClientMessage(
                    var1 as typeof var1 & {
                        packet: {
                            p2: (arg0: number) => void;
                            getPos: () => number;
                            p4: (arg0: number) => void;
                            p1: (arg0: number) => void;
                            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                            setPos: (arg0: number) => void;
                            pjstr: (arg0: unknown) => void;
                            p8: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                            tinyKeyEncrypt: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                        };
                    }
                );
                field_5208!.flush();
                field_5260 = field_5242;
            } else {
                field_5260 = field_5257;
                return;
            }
        }
        if (field_5260 === field_5242) {
            if (field_5208!.method_2005() < 1) {
                return;
            }
            var2 = field_5208!.method_2006(1) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5275 = var2.g1();
            field_5260 = field_5245;
        }
        if (field_5260 === field_5245) {
            if (field_5275 === LoginReply.field_756 || field_5275 === LoginReply.NOT_AGREED_TO_NDA) {
                field_5220 = field_5275;
                field_5260 = field_5251;
            } else if (field_5275 !== LoginReply.field_729) {
                field_5260 = field_5226;
                method_4177(field_5275);
                field_5208!.method_2002();
                method_4178();
                if (field_5204.getMainState() === ClientState.LOBBY) {
                    method_4174(true);
                    field_5268 = field_5275;
                }
                return;
            } else {
                field_5260 = field_5246;
            }
        }
        if (field_5260 === field_5246) {
            if (field_5208!.method_2005() < 1) {
                return;
            }
            var2 = field_5208!.method_2006(1) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5218 = var2.g1();
            field_5260 = field_5247;
            return;
        }
        if (field_5260 === field_5252) {
            if (field_5208!.field_2460 === -2) {
                if (field_5208!.method_2005() < 2) {
                    return;
                }
                var2 = field_5208!.method_2006(2) as {
                    // 858 obf: bootstrap._jed
                    g1: () => number;

                    // 858 obf: bootstrap._jeg
                    g2: () => number;

                    // 858 obf: bootstrap._jgg
                    method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jfh
                    gjstr: (arg0?: boolean) => string;

                    // 858 obf: bootstrap._jeq
                    g8: () => Int64Parts;

                    // 858 obf: bootstrap._jel
                    g4: () => number;

                    // 858 obf: bootstrap._jdc
                    setPos: (arg0: number) => void;

                    // 858 obf: bootstrap._jfj
                    method_28: (arg0: number) => string;

                    // 858 obf: bootstrap._jfl
                    gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jde
                    getPos: () => number;

                    // 858 obf: bootstrap._jek
                    g3s: () => number;

                    // 858 obf: bootstrap._jep
                    g6: () => number;

                    // 858 obf: bootstrap._jef
                    g1s: () => number;

                    // 858 obf: bootstrap._jeo
                    g5: () => number;

                    // 858 obf: bootstrap._jfn
                    gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jea
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 858 obf: bootstrap._jen
                    g4s: () => number;
                };
                var2.setPos(0);
                field_5208!.field_2460 = var2.g2();
            }
            if (field_5208!.method_2005() < field_5208!.field_2460) {
                return;
            }
            var2 = field_5208!.method_2006(field_5208!.field_2460) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            field_5260 = field_5226;
            method_4177(LoginReply.field_742);
            field_5224 = false;
            field_5204.setMainState(ClientState.GAME);
            field_5204.getUserDetails().method_1932(true);
            var2.setPos(0);
            field_5204.playerList.handleAbsolutePlayerPositions(
                var2 as {
                    g1: () => number;
                    g2: () => number;
                    method_29: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    gjstr: (arg0?: boolean) => string;
                    g8: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_28: (arg0: number) => string;
                    gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    g3s: () => number;
                    g6: () => number;
                    g1s: () => number;
                    g5: () => number;
                    gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                field_5208!.field_2460
            );
            if (var2.getPos() !== field_5208!.field_2460) {
                {
                    throw new Error();
                }
            }
            {
                field_5204.mainLogicManager.method_2343().method_2328(field_5204);
            }
            return;
        }
        if (field_5260 === field_5247) {
            if (field_5208!.method_2005() < field_5218) {
                return;
            }
            var2 = field_5208!.method_2006(field_5218) as {
                // 858 obf: bootstrap._jed
                g1: () => number;

                // 858 obf: bootstrap._jeg
                g2: () => number;

                // 858 obf: bootstrap._jgg
                method_29: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jfh
                gjstr: (arg0?: boolean) => string;

                // 858 obf: bootstrap._jeq
                g8: () => Int64Parts;

                // 858 obf: bootstrap._jel
                g4: () => number;

                // 858 obf: bootstrap._jdc
                setPos: (arg0: number) => void;

                // 858 obf: bootstrap._jfj
                method_28: (arg0: number) => string;

                // 858 obf: bootstrap._jfl
                gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jde
                getPos: () => number;

                // 858 obf: bootstrap._jek
                g3s: () => number;

                // 858 obf: bootstrap._jep
                g6: () => number;

                // 858 obf: bootstrap._jef
                g1s: () => number;

                // 858 obf: bootstrap._jeo
                g5: () => number;

                // 858 obf: bootstrap._jfn
                gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jea
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 858 obf: bootstrap._jen
                g4s: () => number;
            };
            const var40 = (
                UserDetails as ((arg0: {
                    field_1686: {
                        // 858 obf: bootstrap._cmp
                        worldSwitcher: {
                            method_2743: () => unknown;
                            method_2741: () => void;
                            method_1645: () =>
                                | { method_2009: () => unknown }
                                | { method_2010: () => unknown }
                                | { getWorldID: () => unknown }
                                | { equals: (arg0: unknown) => unknown };
                            method_2008: () =>
                                { method_2009: () => unknown } | { method_2010: () => unknown } | { getWorldID: () => number };
                            method_2737: () => unknown;
                            method_2736: (arg0: { getWorldID: () => unknown }) => void;
                            method_1635: () => unknown;
                            autoWorld: () => void;
                        };
                        // 858 obf: bootstrap._cnd
                        connectionManager: {
                            method_2744: () => void;
                            getLobbyConnection: () => unknown;
                            getWorldConnection: () => unknown;
                        };

                        // 858 obf: bootstrap._clj
                        setMainState: (arg0: number) => void;
                        // 858 obf: bootstrap._cmw
                        accountCreationManager: typeof AccountCreationManager;

                        // 858 obf: bootstrap._cli
                        getMainState: () => number;
                        // 858 obf: bootstrap.clientParameters
                        clientParameters: {
                            LANG: { value: { id: number } };
                            AFFILIATE_ID: { value: number };
                            MODE_GAME: { value: { id: number } };
                            SITESETTINGS: { value: string };
                            USERFLOW_LSB: { value: unknown };
                            USERFLOW_MSB: { value: unknown };
                            AUTOMATEDTEST_LSB: { value: unknown };
                            AUTOMATEDTEST_MSB: { value: unknown };
                            PARAMETER_25: { value: string };
                            CREATE_ADDITIONAL_INFO: { value: unknown };
                            field_2374: { value: unknown };
                            field_2375: { value: number };
                            JS5REMOTE_SESSION: { value: unknown };
                            OWNER: { value: string };
                            MODEWHERE: { value: unknown };
                        };
                        // 858 obf: bootstrap._cpd
                        clientWatch: typeof ClientWatch;
                        // 858 obf: bootstrap._bg
                        field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };

                        // 858 obf: bootstrap._clx
                        getOptions: () => { antialiasing: { getValue: () => number } } | { encode$0: () => unknown };

                        // 858 obf: bootstrap._cle
                        getUID$1: () => UID;

                        // 858 obf: bootstrap._clz
                        getHostPlatformStats: () => { serialize: () => unknown };

                        // 858 obf: bootstrap._clh
                        getClientType: () => number;
                        // 858 obf: bootstrap._cju
                        loginManager$0: { logout: (arg0: boolean) => void };
                        // 858 obf: bootstrap._ib
                        configProvider: {
                            getVarClientTypeList: () => {
                                method_645: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 858 obf: bootstrap._bxu
                        field_1434: { method_2603: () => { method_2810: () => { setVarValue: unknown } }; method_1634: () => number };

                        // 858 obf: bootstrap._cll
                        getUserDetails: () => { method_1932: (arg0: boolean) => void };
                        // 858 obf: bootstrap._cod
                        playerList: {
                            handleAbsolutePlayerPositions: (
                                arg0: {
                                    g1: () => number;
                                    g2: () => number;
                                    method_29: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                                    gjstr: (arg0?: boolean) => string;
                                    g8: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_28: (arg0: number) => string;
                                    gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    g3s: () => number;
                                    g6: () => number;
                                    g1s: () => number;
                                    g5: () => number;
                                    gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 858 obf: bootstrap._cpb
                        mainLogicManager: typeof MainLogicManager;

                        // 858 obf: bootstrap._clm
                        setUserDetails: (arg0: {
                            setStaffModLevel: (arg0: number) => void;
                            setPlayerModLevel: (arg0: number) => void;
                            setUnder13$0: (arg0: boolean) => void;
                            setQuickChat: (arg0: boolean) => void;
                            setSiteMembers: (arg0: boolean) => void;
                            setSlotID: (arg0: number) => void;
                            setPlayerMember: (arg0: boolean) => void;
                            setDOB: (arg0: number) => void;
                            method_1998: (arg0: number) => void;
                            setGender: (arg0: number) => void;
                            setSubscriptionExpiry: (arg0: Int64Parts) => void;
                            setActiveSubscription: (arg0: boolean) => void;
                            setLobbyJCoinsBalance: (arg0: number) => void;
                            setLobbyLoyaltyBalance: (arg0: number) => void;
                            setLobbyRecoveryDay: (arg0: number) => void;
                            setLobbyUnreadMessages: (arg0: number) => void;
                            setLobbyLastLoginDay: (arg0: number) => void;
                            method_1991: (arg0: number) => void;
                            setLobbyEmailStatus: (arg0: number) => void;
                            setLobbyCCExpiry: (arg0: number) => void;
                            setLobbyGraceExpiry: (arg0: number) => void;
                            method_1982: (arg0: boolean) => void;
                            method_649: (arg0: string) => void;
                            method_1996: (arg0: number) => void;
                            method_1994: (arg0: number) => void;
                            method_1970: () => number;
                            method_1979: () => boolean;
                            method_1984: () => unknown;
                            isPlayerMember: () => boolean;
                        }) => void;

                        // 858 obf: bootstrap._clw
                        method_2831: (arg0: { setMapQuickChat: (arg0: boolean) => void; setMapMembers: (arg0: boolean) => void }) => void;
                        // 858 obf: bootstrap._cnf
                        chatHistory: typeof ChatHistory;
                        // 858 obf: bootstrap._cno
                        friendChatManager: typeof FriendChatManager;
                        // 858 obf: bootstrap._cnj
                        clanManager: typeof ClanManager;
                        // 858 obf: bootstrap._cnl
                        playerGroupManager: typeof PlayerGroupManager;
                        // 858 obf: bootstrap._bi
                        js5ResourceProvider: { getIndex: (arg0: unknown) => unknown };
                    };
                }) => UserDetails) &
                    typeof UserDetails
            )({
                field_1686: field_5204
            });
            field_5204.setUserDetails(var40);
            const var41 = (
                ServerDetails as ((arg0: {
                    field_1686: {
                        // 858 obf: bootstrap._cmp
                        worldSwitcher: {
                            method_2743: () => unknown;
                            method_2741: () => void;
                            method_1645: () =>
                                | { method_2009: () => unknown }
                                | { method_2010: () => unknown }
                                | { getWorldID: () => unknown }
                                | { equals: (arg0: unknown) => unknown };
                            method_2008: () =>
                                { method_2009: () => unknown } | { method_2010: () => unknown } | { getWorldID: () => number };
                            method_2737: () => unknown;
                            method_2736: (arg0: { getWorldID: () => unknown }) => void;
                            method_1635: () => unknown;
                            autoWorld: () => void;
                        };
                        // 858 obf: bootstrap._cnd
                        connectionManager: {
                            method_2744: () => void;
                            getLobbyConnection: () => unknown;
                            getWorldConnection: () => unknown;
                        };

                        // 858 obf: bootstrap._clj
                        setMainState: (arg0: number) => void;
                        // 858 obf: bootstrap._cmw
                        accountCreationManager: typeof AccountCreationManager;

                        // 858 obf: bootstrap._cli
                        getMainState: () => number;
                        // 858 obf: bootstrap.clientParameters
                        clientParameters: {
                            LANG: { value: { id: number } };
                            AFFILIATE_ID: { value: number };
                            MODE_GAME: { value: { id: number } };
                            SITESETTINGS: { value: string };
                            USERFLOW_LSB: { value: unknown };
                            USERFLOW_MSB: { value: unknown };
                            AUTOMATEDTEST_LSB: { value: unknown };
                            AUTOMATEDTEST_MSB: { value: unknown };
                            PARAMETER_25: { value: string };
                            CREATE_ADDITIONAL_INFO: { value: unknown };
                            field_2374: { value: unknown };
                            field_2375: { value: number };
                            JS5REMOTE_SESSION: { value: unknown };
                            OWNER: { value: string };
                            MODEWHERE: { value: unknown };
                        };
                        // 858 obf: bootstrap._cpd
                        clientWatch: typeof ClientWatch;
                        // 858 obf: bootstrap._bg
                        field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };

                        // 858 obf: bootstrap._clx
                        getOptions: () => { antialiasing: { getValue: () => number } } | { encode$0: () => unknown };

                        // 858 obf: bootstrap._cle
                        getUID$1: () => UID;

                        // 858 obf: bootstrap._clz
                        getHostPlatformStats: () => { serialize: () => unknown };

                        // 858 obf: bootstrap._clh
                        getClientType: () => number;
                        // 858 obf: bootstrap._cju
                        loginManager$0: { logout: (arg0: boolean) => void };
                        // 858 obf: bootstrap._ib
                        configProvider: {
                            getVarClientTypeList: () => {
                                method_645: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 858 obf: bootstrap._bxu
                        field_1434: { method_2603: () => { method_2810: () => { setVarValue: unknown } }; method_1634: () => number };

                        // 858 obf: bootstrap._cll
                        getUserDetails: () => { method_1932: (arg0: boolean) => void };
                        // 858 obf: bootstrap._cod
                        playerList: {
                            handleAbsolutePlayerPositions: (
                                arg0: {
                                    g1: () => number;
                                    g2: () => number;
                                    method_29: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                                    gjstr: (arg0?: boolean) => string;
                                    g8: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_28: (arg0: number) => string;
                                    gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    g3s: () => number;
                                    g6: () => number;
                                    g1s: () => number;
                                    g5: () => number;
                                    gdataenc: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 858 obf: bootstrap._cpb
                        mainLogicManager: typeof MainLogicManager;

                        // 858 obf: bootstrap._clm
                        setUserDetails: (arg0: {
                            setStaffModLevel: (arg0: number) => void;
                            setPlayerModLevel: (arg0: number) => void;
                            setUnder13$0: (arg0: boolean) => void;
                            setQuickChat: (arg0: boolean) => void;
                            setSiteMembers: (arg0: boolean) => void;
                            setSlotID: (arg0: number) => void;
                            setPlayerMember: (arg0: boolean) => void;
                            setDOB: (arg0: number) => void;
                            method_1998: (arg0: number) => void;
                            setGender: (arg0: number) => void;
                            setSubscriptionExpiry: (arg0: Int64Parts) => void;
                            setActiveSubscription: (arg0: boolean) => void;
                            setLobbyJCoinsBalance: (arg0: number) => void;
                            setLobbyLoyaltyBalance: (arg0: number) => void;
                            setLobbyRecoveryDay: (arg0: number) => void;
                            setLobbyUnreadMessages: (arg0: number) => void;
                            setLobbyLastLoginDay: (arg0: number) => void;
                            method_1991: (arg0: number) => void;
                            setLobbyEmailStatus: (arg0: number) => void;
                            setLobbyCCExpiry: (arg0: number) => void;
                            setLobbyGraceExpiry: (arg0: number) => void;
                            method_1982: (arg0: boolean) => void;
                            method_649: (arg0: string) => void;
                            method_1996: (arg0: number) => void;
                            method_1994: (arg0: number) => void;
                            method_1970: () => number;
                            method_1979: () => boolean;
                            method_1984: () => unknown;
                            isPlayerMember: () => boolean;
                        }) => void;

                        // 858 obf: bootstrap._clw
                        method_2831: (arg0: { setMapQuickChat: (arg0: boolean) => void; setMapMembers: (arg0: boolean) => void }) => void;
                        // 858 obf: bootstrap._cnf
                        chatHistory: typeof ChatHistory;
                        // 858 obf: bootstrap._cno
                        friendChatManager: typeof FriendChatManager;
                        // 858 obf: bootstrap._cnj
                        clanManager: typeof ClanManager;
                        // 858 obf: bootstrap._cnl
                        playerGroupManager: typeof PlayerGroupManager;
                        // 858 obf: bootstrap._bi
                        js5ResourceProvider: { getIndex: (arg0: unknown) => unknown };
                    };
                }) => ServerDetails) &
                    typeof ServerDetails
            )({ field_1686: field_5204 });
            if (field_5207 === field_5206) {
                method_4182(var2);
                var40.setStaffModLevel(var2.g1());
                var40.setPlayerModLevel(var2.g1());
                var40.setUnder13$0(var2.g1() === 1);
                var40.setQuickChat(var2.g1() === 1);
                var40.setSiteMembers(var2.g1() === 1);
                var41.setMapQuickChat(var2.g1() === 1);
                var40.setSlotID(var2.g2());
                var40.setPlayerMember(var2.g1() === 1);
                var40.setDOB(var2.g3s());
                var41.setMapMembers(var2.g1() === 1);
                field_5204.clientParameters.OWNER.value = var2.gjstr();
                var40.method_1998(var2.g6() - Date.now());
            } else {
                method_4182(var2);
                var40.setStaffModLevel(var2.g1());
                var40.setPlayerModLevel(var2.g1());
                var40.setUnder13$0(var2.g1() === 1);
                var40.setDOB(var2.g3s());
                var40.setGender(var2.g1s());
                var40.setQuickChat(var2.g1() === 1);
                var40.setSiteMembers(var2.g1() === 1);
                const var42 = var2.g8();
                var40.setSubscriptionExpiry(var42);
                var40.method_1998(timeUntilExpiry(var42, Date.now()) - var2.g5());
                const var43 = var2.g1();
                var40.setPlayerMember((var43 & 1) != 0);
                var40.setActiveSubscription((var43 & 2) != 0);
                var40.setLobbyJCoinsBalance(var2.g4());
                var40.setLobbyLoyaltyBalance(var2.g4());
                var40.setLobbyRecoveryDay(var2.g2());
                var40.setLobbyUnreadMessages(var2.g2());
                var40.setLobbyLastLoginDay(var2.g2());
                var40.method_1991(var2.g4());
                var40.setLobbyEmailStatus(var2.g1());
                var40.setLobbyCCExpiry(var2.g2());
                var40.setLobbyGraceExpiry(var2.g2());
                var40.method_1982(var2.g1() === 1);
                var40.method_649(var2.gjstr(true));
                var40.method_1996(var2.g1());
                var40.method_1994(var2.g4());
                let var44 = var2.g2();
                if (var44 === 65535) {
                    var44 = -1;
                }
                const var45 = var2.gjstr(true);
                const var46 = var2.g2();
                const var47 = var2.g2();
                const var48 = field_5204.clientParameters.MODEWHERE.value;
                const var49: WorldLobbyData = WorldLobbyData({
                    worldId: var44,
                    field_2273: var45,
                    port: var46,
                    securePort: var47
                });
                field_5204.worldSwitcher.method_2736(var49);
                if (var48 !== ModeWhere.LOCAL && (var48 !== ModeWhere.WTQA || var40.method_1970() < 2)) {
                    if ((field_5204.worldSwitcher.method_1645() as (| { method_2009: () => unknown } | { method_2010: () => unknown } | { getWorldID: () => unknown } | { equals: (arg0: unknown) => unknown }) & { equals: (arg0: unknown) => unknown }).equals(field_5204.worldSwitcher.method_1635())) {
                        field_5204.worldSwitcher.autoWorld();
                    }
                }
            }
            field_5204.method_2831(var41);
            if ((var40.method_1979() && !var40.method_1984()) || var40.isPlayerMember()) {
                try {
                    (globalThis as typeof globalThis & { zap: () => void }).zap();
                } catch ($ex_2) {}
            } else {
                try {
                    (globalThis as typeof globalThis & { unzap: () => void }).unzap();
                } catch ($ex_3) {}
            }
            if (field_5204.clientParameters.MODEWHERE.value === ModeWhere.LIVE) {
                JavascriptFunction.method_2575(JavascriptFunction.SET_LOGGED_IN_STATE_TRUE);
            }
            field_5208!.setTimeout(0);
            field_5221 = field_5204.field_1434.method_1634();
            field_5204.chatHistory.reset();
            field_5204.friendChatManager.reset();
            field_5204.clanManager.reset();
            field_5204.playerGroupManager.reset();
            {
                field_5204.mainLogicManager.method_2342().method_2325(true);
            }
            if (field_5207 === field_5206) {
                field_5260 = field_5226;
                method_4177(LoginReply.field_729);
                field_5204.setMainState(ClientState.GAME);
                return;
            } else {
                field_5260 = field_5226;
                method_4177(LoginReply.field_729);
                field_5204.setMainState(ClientState.LOBBY);
                return;
            }
        }
    }
}

// 858 obf: bootstrap.bnb.s
method_4179 = () => {
    const var1 = new Packet(518);
    field_5210 = new Array<number>(4);
    field_5210[0] = Math.floor(Math.random() * 99999999);
    field_5210[1] = Math.floor(Math.random() * 99999999);
    field_5210[2] = Math.floor(Math.random() * 99999999);
    field_5210[3] = Math.floor(Math.random() * 99999999);
    var1.p1(10);
    var1.p4(field_5210[0]);
    var1.p4(field_5210[1]);
    var1.p4(field_5210[2]);
    var1.p4(field_5210[3]);
    return var1;
};

// 858 obf: bootstrap.bnb.aZ
method_4180 = () => {
    const var1 = method_4179();
    let var2: number;
    if (field_5263 !== -1) {
        var2 = field_5263;
    } else if (field_5264.high === -1) {
        var2 = StringTools.hash32(field_5211);
    } else {
        var2 = field_5264.high;
    }

    field_5215 = var2;
    method_4181(var1, var2);
    var1.pjstr(field_5212);
    var1.p8(field_5266);
    var1.p8(field_5267);
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return var1;
};

// 858 obf: bootstrap.bnb.aa
method_4181 = (arg0: Packet, arg1: number): void => {
    let var1: number | undefined = undefined;

    let var2: number;
    const var3 = LocalStoragePath.resolve('totp');
    if (field_5213 !== undefined && field_5213.length === 6) {
        if (field_5214) {
            var2 = LoginState.field_1802;
        } else {
            var2 = LoginState.field_1804;
        }
    } else if (localStorage[var3 + '' + arg1] !== undefined) {
        var2 = LoginState.field_1801;
    } else {
        var2 = LoginState.field_1803;
    }

    arg0.p1(var2);
    const selector = var2;
    if (selector === LoginState.field_1801) {
        var1 = parseInt(localStorage[var3 + '' + arg1]);
        arg0.p4(var1);
    } else if (selector === LoginState.field_1802 || selector === LoginState.field_1804) {
        arg0.p3(parseInt(field_5213));
        arg0.setPos(arg0.getPos() + 1);
    } else if (selector === LoginState.field_1803) {
        arg0.setPos(arg0.getPos() + 4);
    }
};

// 858 obf: bootstrap.bnb.aI
method_4182 = (arg0): void => {
    const var1 = arg0.g1() === 1;
    if (var1) {
        let var2 = 0;
        const var3 = new ArrayBuffer(4);
        arg0.gdataenc(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        arg0.pArrayBuffer(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        var2 = arg0.g4s();
        const var4 = LocalStoragePath.resolve('totp');
        localStorage[var4 + '' + field_5215] = var2;
    }
};

// 858 obf: bootstrap.bnb.aL
method_4183 = (): boolean => {
    let var1 = true;
    {
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_ANIMS) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_BASES) === null) {
            var1 = false;
        }
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG) === null) {
        var1 = false;
    }
    {
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_INTERFACES) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_MAPS) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_MODELS) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_SPRITES) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPLABELS) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_TEXTURES_DIFFUSE_PNG) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_TEXTURES_HDR_PNG) === null) {
            var1 = false;
        }
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CLIENTSCRIPTS) === null) {
        var1 = false;
    }
    {
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_FONTMETRICS) === null) {
            var1 = false;
        }
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_LOC) === null) {
        var1 = false;
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_ENUM) === null) {
        var1 = false;
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_NPC) === null) {
        var1 = false;
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_OBJ) === null) {
        var1 = false;
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SEQ) === null) {
        var1 = false;
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SPOT) === null) {
        var1 = false;
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_STRUCT) === null) {
        var1 = false;
    }
    {
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPDATA) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_MATERIALS) === null) {
            var1 = false;
        }
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_PARTICLE) === null) {
            var1 = false;
        }
    }
    if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_DEFAULTS) === null) {
        var1 = false;
    }
    {
        if (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_BILLBOARD) === null) {
            var1 = false;
        }
    }
    return var1;
};

// 858 obf: bootstrap.bnb.e
method_4184 = (arg0): void => {
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (
                  field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_ANIMS) as {
                      method_1009: () => number;
                  }
              ).method_1009()
            : {}
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (
                  field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_BASES) as {
                      method_1009: () => number;
                  }
              ).method_1009()
            : {}
    );
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (
                  field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_INTERFACES) as {
                      method_1009: () => number;
                  }
              ).method_1009()
            : {}
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (
                  field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_MAPS) as {
                      method_1009: () => number;
                  }
              ).method_1009()
            : {}
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (
                  field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_MODELS) as {
                      method_1009: () => number;
                  }
              ).method_1009()
            : {}
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (
                  field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_SPRITES) as {
                      method_1009: () => number;
                  }
              ).method_1009()
            : {}
    );
    arg0.p4(0);
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CLIENTSCRIPTS) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (
                  field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_FONTMETRICS) as {
                      method_1009: () => number;
                  }
              ).method_1009()
            : {}
    );
    arg0.p4(0);
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_LOC) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_ENUM) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_NPC) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_OBJ) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SEQ) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SPOT) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_STRUCT) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true ? (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPDATA) as { method_1009: () => number }).method_1009() : {}
    );
    arg0.p4(0);
    arg0.p4(0);
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (
                  field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_MATERIALS) as {
                      method_1009: () => number;
                  }
              ).method_1009()
            : {}
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true ? (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_PARTICLE) as { method_1009: () => number }).method_1009() : {}
    );
    arg0.p4(
        (
            field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_DEFAULTS) as {
                method_1009: () => number;
            }
        ).method_1009()
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_BILLBOARD) as { method_1009: () => number }).method_1009()
            : {}
    );
    arg0.p4(0);
    arg0.p4(0);
    arg0.p4(0);
    arg0.p4(0);
    arg0.p4(0);
    arg0.p4(0);
    arg0.p4(0);
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true ? (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPLABELS) as { method_1009: () => number }).method_1009() : {}
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_TEXTURES_DIFFUSE_PNG) as { method_1009: () => number }).method_1009()
            : {}
    );
    (arg0.p4 as ((arg0: number | {}) => void) & typeof arg0.p4)(
        true
            ? (field_5204.js5ResourceProvider.getIndex(Js5Archive.JS5_TEXTURES_HDR_PNG) as { method_1009: () => number }).method_1009()
            : {}
    );
    arg0.p4(0);
    arg0.p4(0);
    arg0.p4(0);
};
