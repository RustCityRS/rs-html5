import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { VarTypeList } from '../../game/runetek5/config/vartype/VarTypeList';
import type { ChatHistory } from '../chat/ChatHistory';
import type { ClientWatch } from '../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../logic/MainLogicManager';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { FriendChatManager } from '../network/packethandlers/FriendChatManager';
import type { PlayerGroupManager } from '../network/packethandlers/PlayerGroupManager';
import type { AccountCreationManager } from './AccountCreationManager';
import { Packet, type Int64Parts } from '../../bytepacking/Packet';
import { ModeWhere } from '../../constants/ModeWhere';
import { StringTools } from '../../core/stringtools/StringTools';
import { Isaac } from '../../encryption/Isaac';
import { GameShell } from '../../framework/baseapp/GameShell';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { class_48 } from '../../unidentified/class_48';
import { class_21 } from '../../unidentified/class_21';
import { class_100 } from '../../unidentified/class_100';
import { class_106 } from '../../unidentified/class_106';
import { ClientState } from '../ClientState';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { JavascriptFunction } from '../web/JavascriptFunction';
import { LoginReply } from './LoginReply';
import { LoginState } from './LoginState';

// 831 obf: bootstrap.yd.bg
let method_5239: () => void;
// 831 obf: bootstrap.yd.a6
let method_5240: (arg0: boolean) => void;
// 831 obf: bootstrap.yd.ah
let method_5241: (arg0: boolean, arg1: string, arg2: boolean) => void;
// 831 obf: bootstrap.yd.aW
let method_5242: (
    arg0: number,
    arg1: {
        // 831 obf: bootstrap._dzu
        method_2382: () => void;

        // 831 obf: bootstrap._dze
        method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

        // 831 obf: bootstrap._dzh
        method_2376: () => unknown;

        // 831 obf: bootstrap._eaa
        method_2387: () => void;

        // 831 obf: bootstrap._dzy
        method_2385: (arg0: {
            packet: {
                method_212: (arg0: unknown) => void;
                getPos: () => unknown;
                method_214: (arg0: unknown) => void;
                method_210: (arg0: unknown) => void;
                pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                setPos: (arg0: number) => void;
                method_221: (arg0: unknown) => void;
                method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
            };
        }) => void;

        // 831 obf: bootstrap._dzz
        method_2386: () => void;

        // 831 obf: bootstrap._dzk
        method_2378: () => number;

        // 831 obf: bootstrap._dzm
        method_2379: (arg0: number) => unknown;

        // 831 obf: bootstrap._dzg
        method_2375: (arg0: unknown, arg1: unknown) => void;
        // 831 obf: bootstrap._llz
        field_4300: number;

        // 831 obf: bootstrap._dzx
        method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

        // 831 obf: bootstrap.setTimeout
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
// 831 obf: bootstrap.yd.aj
let method_5243: (arg0: number) => void;
// 831 obf: bootstrap.yd.aI
let method_5244: () => void;
// 831 obf: bootstrap.yd.D
let method_5245: () => Packet;
// 831 obf: bootstrap.yd.aV
let method_5246: () => Packet;
// 831 obf: bootstrap.yd.Z
let method_5247: (arg0: Packet, arg1: number) => void;
// 831 obf: bootstrap.yd.aD
let method_5248: (arg0: {
    g1: () => number;
    method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    setPos: (arg0: number) => void;
    getPos: () => number;
    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    g4s: () => number;
}) => void;
// 831 obf: bootstrap.yd.aG
let method_5249: () => boolean;
// 831 obf: bootstrap.yd.k
let method_5250: (arg0: {
    // 831 obf: bootstrap._jfw
    method_214: (arg0: unknown) => void;
}) => void;

// 831 mapped synthetic binding
const timeUntilExpiry = (value: Int64Parts, now: number) => +value - now;

// 831 obf: bootstrap.yd.aq
let field_6953: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: {
        field_3959: { value: unknown };
        field_2699: { value: { id: number } };
        field_3594: { value: number };
        field_2698: { value: { id: number } };
        field_3841: { value: string };
        field_3595: { value: unknown };
        field_3596: { value: unknown };
        field_3597: { value: string };
        field_3598: { value: unknown };
        field_3961: { value: unknown };
        field_3962: { value: unknown };
        field_3593: { value: unknown };
        field_2341: { value: unknown };
        field_2326: { value: unknown };
    };
    // 831 obf: bootstrap._cmd
    field_2697: {
        method_3690: () => unknown;
        method_3688: () => void;
        method_2076: () =>
            | { method_3182: () => unknown }
            | { method_3183: () => unknown }
            | { getWorldID: () => unknown }
            | { method_336: (arg0: unknown) => unknown };
        method_3181: () => { method_3182: () => unknown } | { method_3183: () => unknown } | { getWorldID: () => number };
        method_3681: () => unknown;
        method_3677: () => { getWorldID: () => number };
        method_3680: (arg0: {
            // 831 obf: bootstrap._ore
            getWorldID: () => unknown;
        }) => void;
        method_2567: () => unknown;
        method_3588: () => void;
    };
    // 831 obf: bootstrap._cms
    field_3318: { method_3698: () => void; method_3180: () => unknown; method_3069: () => unknown };

    // 831 obf: bootstrap._ckz
    method_3179: (arg0: number) => void;
    // 831 obf: bootstrap._cml
    field_4053: typeof AccountCreationManager;

    // 831 obf: bootstrap._cky
    getMainState: () => number;
    // 831 obf: bootstrap._cpb
    field_3196: typeof ClientWatch;
    // 831 obf: bootstrap._bh
    field_936: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

    // 831 obf: bootstrap._clk
    method_2743: () => { field_1880: { getValue: () => unknown } } | { method_1421: () => unknown };

    // 831 obf: bootstrap._ckt
    method_3571: () => {
        method_3176: (arg0: {
            method_212: (arg0: unknown) => unknown;
            getPos: () => unknown;
            method_214: (arg0: unknown) => unknown;
            method_210: (arg0: unknown) => unknown;
            pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            setPos: (arg0: unknown) => unknown;
            method_221: (arg0: unknown) => unknown;
            method_215: (arg0: unknown) => unknown;
            method_252: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        }) => void;
    };

    // 831 obf: bootstrap._cll
    method_3184: () => { serialize: () => unknown };

    // 831 obf: bootstrap._ckw
    method_3978: () => unknown;
    // 831 obf: bootstrap._cjn
    field_3591: { method_3922: (arg0: boolean) => void };
    // 831 obf: bootstrap._il
    field_1946: {
        method_3876: () => { method_3296: (arg0: Packet | undefined) => { id: number; value: unknown }; list: (arg0: number) => unknown };
    };
    // 831 obf: bootstrap._bxs
    field_2119: { method_3608: () => { method_3878: () => { setVarValue: unknown } }; method_1607: () => number };

    // 831 obf: bootstrap._clb
    method_1810: () => { method_1826: (arg0: boolean) => void };
    // 831 obf: bootstrap._cnv
    field_2178: {
        method_1903: (
            arg0: {
                g1: () => number;
                method_226: () => unknown;
                method_253: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                method_241: (arg0?: boolean) => unknown;
                method_231: () => Int64Parts;
                g4: () => number;
                setPos: (arg0: number) => void;
                method_243: (arg0: unknown) => unknown;
                method_244: (arg0: unknown, arg1: number, arg2: number) => void;
                getPos: () => number;
                method_228: () => unknown;
                method_230: () => number;
                method_225: () => unknown;
                method_229: () => number;
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                g4s: () => number;
            },
            arg1: number
        ) => void;
    };
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;

    // 831 obf: bootstrap._clc
    method_3185: (arg0: {
        method_3124: (arg0: number) => void;
        method_3126: (arg0: number) => void;
        method_3129: (arg0: boolean) => void;
        method_3135: (arg0: boolean) => void;
        method_3137: (arg0: boolean) => void;
        method_3157: (arg0: unknown) => void;
        method_3144: (arg0: boolean) => void;
        method_3131: (arg0: unknown) => void;
        method_3170: (arg0: number) => void;
        method_3168: (arg0: unknown) => void;
        method_3148: (arg0: Int64Parts) => void;
        method_3146: (arg0: boolean) => void;
        method_3154: (arg0: number) => void;
        method_3156: (arg0: number) => void;
        method_3139: (arg0: unknown) => void;
        method_3141: (arg0: unknown) => void;
        method_3161: (arg0: unknown) => void;
        method_3162: (arg0: number) => void;
        method_3143: (arg0: number) => void;
        method_3150: (arg0: unknown) => void;
        method_3152: (arg0: unknown) => void;
        method_3133: (arg0: boolean) => void;
        method_1741: (arg0: unknown) => void;
        method_3167: (arg0: number) => void;
        method_3165: (arg0: number) => void;
        method_1870: () => number;
        method_3128: () => boolean;
        method_3136: () => unknown;
        method_2753: () => boolean;
    }) => void;

    // 831 obf: bootstrap._clj
    method_3979: (arg0: { method_3805: (arg0: boolean) => void; method_3808: (arg0: boolean) => void }) => void;
    // 831 obf: bootstrap._cmv
    field_2325: typeof ChatHistory;
    // 831 obf: bootstrap._cnf
    field_2815: typeof FriendChatManager;
    // 831 obf: bootstrap._cmz
    field_4143: typeof ClanManager;
    // 831 obf: bootstrap._cnc
    field_2816: typeof PlayerGroupManager;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: { method_669: (arg0: unknown) => unknown };
};
// 831 obf: bootstrap.yd.a5
const field_6954 = 100;
// 831 obf: bootstrap.yd.ab
const field_6955 = 200;
// 831 obf: bootstrap.yd.ag
let field_6956 = -1;
// 831 obf: bootstrap.yd.y
let field_6957: {
    // 831 obf: bootstrap._dzu
    method_2382: () => void;

    // 831 obf: bootstrap._dze
    method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 831 obf: bootstrap._dzh
    method_2376: () => unknown;

    // 831 obf: bootstrap._eaa
    method_2387: () => void;

    // 831 obf: bootstrap._dzy
    method_2385: (arg0: {
        packet: {
            method_212: (arg0: unknown) => void;
            getPos: () => unknown;
            method_214: (arg0: unknown) => void;
            method_210: (arg0: unknown) => void;
            pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
            setPos: (arg0: number) => void;
            method_221: (arg0: unknown) => void;
            method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
            method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
        };
    }) => void;

    // 831 obf: bootstrap._dzz
    method_2386: () => void;

    // 831 obf: bootstrap._dzk
    method_2378: () => number;

    // 831 obf: bootstrap._dzm
    method_2379: (arg0: number) => unknown;

    // 831 obf: bootstrap._dzg
    method_2375: (arg0: unknown, arg1: unknown) => void;
    // 831 obf: bootstrap._llz
    field_4300: number;

    // 831 obf: bootstrap._dzx
    method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

    // 831 obf: bootstrap.setTimeout
    setTimeout: (arg0: number) => void;
} | null = null;
// 831 obf: bootstrap.yd.W
let field_6958 = false;
// 831 obf: bootstrap.yd.aF
let field_6959: number[] | null = null;
// 831 obf: bootstrap.yd.bd
let field_6960 = '';
let field_6961 = '';
// 831 obf: bootstrap.yd.j
let field_6962 = '';
// 831 obf: bootstrap.yd.ae
let field_6963 = true;
// 831 obf: bootstrap.yd.a3
let field_6964 = 0;
// 831 obf: bootstrap.yd.o
let field_6965 = 0;
// 831 obf: bootstrap.yd.ax
let field_6966 = 0;
// 831 obf: bootstrap.yd.aa
let field_6967: number;
// 831 obf: bootstrap.yd.aw
let field_6968: number;
// 831 obf: bootstrap.yd.a0
let field_6969: number;
// 831 obf: bootstrap.yd.at
let field_6970 = 0;
// 831 obf: bootstrap.yd.am
let field_6971 = 0;

// 831 obf: bootstrap.yd.aE
let field_6972 = false;
// 831 obf: bootstrap.yd.Y
const field_6973 = 4;
// 831 obf: bootstrap.yd.ay
const field_6974 = 0;
// 831 obf: bootstrap.yd.R
const field_6975 = 10;
// 831 obf: bootstrap.yd.s
const field_6976 = 15;
// 831 obf: bootstrap.yd.aS
const field_6977 = 30;
// 831 obf: bootstrap.yd.U
const field_6978 = 40;
// 831 obf: bootstrap.yd.c
const field_6979 = 50;
// 831 obf: bootstrap.yd.aJ
const field_6980 = 60;
// 831 obf: bootstrap.yd.F
const field_6981 = 70;
// 831 obf: bootstrap.yd.A
const field_6982 = 80;
// 831 obf: bootstrap.yd.bb
const field_6983 = 90;
// 831 obf: bootstrap.yd.X
const field_6984 = 92;
// 831 obf: bootstrap.yd.r
const field_6985 = 94;
// 831 obf: bootstrap.yd.aX
const field_6986 = 96;
// 831 obf: bootstrap.yd.B
const field_6987 = 100;
// 831 obf: bootstrap.yd.x
const field_6988 = 110;
// 831 obf: bootstrap.yd.aB
const field_6989 = 120;
// 831 obf: bootstrap.yd.aO
const field_6990 = 130;
// 831 obf: bootstrap.yd.S
const field_6991 = 132;
// 831 obf: bootstrap.yd.aC
const field_6992 = 134;
// 831 obf: bootstrap.yd.af
const field_6993 = 136;
// 831 obf: bootstrap.yd.T
const field_6994 = 140;
// 831 obf: bootstrap.yd.ai
const field_6995 = 150;
// 831 obf: bootstrap.yd.a2
const field_6996 = 160;
// 831 obf: bootstrap.yd.J
const field_6997 = 170;
// 831 obf: bootstrap.yd.G
const field_6998 = 180;
// 831 obf: bootstrap.yd.ap
const field_6999 = 190;
// 831 obf: bootstrap.yd.al
const field_7000 = 200;
// 831 obf: bootstrap.yd.bj
const field_7001 = 210;
// 831 obf: bootstrap.yd.a1
const field_7002 = 220;
// 831 obf: bootstrap.yd.M
const field_7003 = 230;
// 831 obf: bootstrap.yd.aQ
const field_7004 = 240;
// 831 obf: bootstrap.yd.L
const field_7005 = 250;
// 831 obf: bootstrap.yd.az
const field_7006 = 260;
// 831 obf: bootstrap.yd.t
const field_7007 = 270;
// 831 obf: bootstrap.yd.P
let field_7008 = field_6974;
// 831 obf: bootstrap.yd.an
const field_7009 = 1e3;
// 831 obf: bootstrap.yd.ac
let field_7010 = false;
// 831 obf: bootstrap.yd.ad
let field_7011 = -1;
// 831 obf: bootstrap.yd.aH
let field_7012 = {
    // 831 obf: bootstrap.yd._hut
    high: -1,
    // 831 obf: bootstrap.yd._huv
    low: 0
};
// 831 obf: bootstrap.yd.aZ
let field_7013: number;
// 831 obf: bootstrap.yd.aY
let field_7014:
    | {
          // 831 obf: bootstrap.buffer
          buffer: unknown;
      }
    | undefined = undefined;

// 831 obf: bootstrap.yd.aA
let field_7016 = {
    // 831 obf: bootstrap.yd._hut
    high: 0,
    // 831 obf: bootstrap.yd._huv
    low: 0
};
// 831 obf: bootstrap.yd.N
const field_7017 = {
    // 831 obf: bootstrap.yd._hut
    high: 0,
    // 831 obf: bootstrap.yd._huv
    low: Math.floor(Math.random() * 99999999)
};
// 831 obf: bootstrap.yd.V
let field_7018: number = LoginReply.field_3976;

// 831 obf: bootstrap.yd.K
const method_5251 = (): number => {
    return field_7018;
};

// 831 obf: bootstrap.yd.ak
let field_7019 = 0;

// 831 obf: bootstrap.yd.d
let field_7020 = -1;

// 831 obf: bootstrap.yd.H
const method_5252 = (): number => {
    return field_7020;
};

// 831 obf: bootstrap.yd.z
let field_7021 = -1;

// 831 obf: bootstrap.yd.C
const method_5253 = (): number => {
    return field_7021;
};

// 831 obf: bootstrap.yd.ao
let field_7022 = 0;

// 831 obf: bootstrap.yd.aR
let field_7023 = false;

// 831 obf: bootstrap.yd.I
let field_7024: number;
// 831 obf: bootstrap.yd.E
let field_7025: number;
// 831 obf: bootstrap.yd.av
let field_7026: unknown;
// 831 obf: bootstrap.yd.Q
let field_7027: Packet | undefined = undefined;
// 831 obf: bootstrap.yd.O
let field_7028: number = LoginReply.field_3976;

// 831 obf: bootstrap.yd.aP
let field_7029: number = LoginReply.field_3976;

// 831 obf: bootstrap.yd.v
const method_5254 = (arg0: number): void => {
    field_7029 = arg0;
};

// 831 obf: bootstrap.yd.au
let field_7030 = -1;

// 831 obf: bootstrap.yd.u
const method_5255 = (arg0: number): void => {
    field_7030 = arg0;
};

// 831 obf: bootstrap.yd.i
let field_7031 = -1;

// 831 obf: bootstrap.yd.q
const method_5256 = (arg0: number): void => {
    field_7031 = arg0;
};

// 831 obf: bootstrap.yd.n
const method_5257 = (): boolean => {
    return field_7008 !== field_6974;
};

// 831 obf: bootstrap.yd.aN
const method_5258 = (): boolean => {
    if (method_5257()) {
        return false;
    }
    if (field_6953.field_4053.method_3186().id > 0) {
        return false;
    }
    if (field_6953.getMainState() === ClientState.field_557 && !field_6972) {
        return false;
    }
    return true;
};

// 831 obf: bootstrap.yd.h
const method_5259 = (): void => {
    field_7008 = field_6974;
    field_7018 = LoginReply.field_3976;
    field_7028 = LoginReply.field_3976;
};

// 831 obf: bootstrap.yd.aM
const method_5260 = (): void => {
    if (field_7014 !== undefined) {
        const var1 = new Int32Array(field_7014.buffer as Iterable<number>);
        field_7012.high = var1[0];
        field_7012.low = var1[1];
        field_7016.high = var1[2];
        field_7016.low = var1[3];
    }
};

// 831 obf: bootstrap.yd.m
const method_5261 = (): void => {
    field_7012.high = -1;
    field_7012.low = 0;
    field_7016.high = 0;
    field_7016.low = 0;
    field_7011 = -1;
};

// 831 obf: bootstrap.yd.bg
method_5239 = () => {
    field_6972 = true;
    if (!method_5258()) {
        field_6972 = false;
        return;
    }
    method_5241(field_6972, '', false);
};

// 831 obf: bootstrap.yd.a6
method_5240 = (arg0: boolean): void => {
    method_5259();
    if (arg0) {
        field_6953.method_3179(ClientState.field_391);
        (field_6953.field_3318.method_3069() as { method_2382: () => void }).method_2382();
        method_5242(
            field_6954,
            field_6953.field_3318.method_3180() as {
                // 831 obf: bootstrap._dzu
                method_2382: () => void;

                // 831 obf: bootstrap._dze
                method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 831 obf: bootstrap._dzh
                method_2376: () => unknown;

                // 831 obf: bootstrap._eaa
                method_2387: () => void;

                // 831 obf: bootstrap._dzy
                method_2385: (arg0: {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 831 obf: bootstrap._dzz
                method_2386: () => void;

                // 831 obf: bootstrap._dzk
                method_2378: () => number;

                // 831 obf: bootstrap._dzm
                method_2379: (arg0: number) => unknown;

                // 831 obf: bootstrap._dzg
                method_2375: (arg0: unknown, arg1: unknown) => void;
                // 831 obf: bootstrap._llz
                field_4300: number;

                // 831 obf: bootstrap._dzx
                method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

                // 831 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            field_6960,
            field_6961,
            '',
            false,
            false,
            false,
            false,
            field_7012
        );
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex) {}
    } else {
        field_6953.method_3179(ClientState.LOGINSCREEN);
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex_2) {}
    }
};

// 831 obf: bootstrap.yd.ah
method_5241 = (arg0: boolean, arg1: string, arg2: boolean) => {
    if (field_7014 !== undefined) {
        method_5260();
        method_5242(
            field_6955,
            field_6953.field_3318.method_3069() as {
                // 831 obf: bootstrap._dzu
                method_2382: () => void;

                // 831 obf: bootstrap._dze
                method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 831 obf: bootstrap._dzh
                method_2376: () => unknown;

                // 831 obf: bootstrap._eaa
                method_2387: () => void;

                // 831 obf: bootstrap._dzy
                method_2385: (arg0: {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 831 obf: bootstrap._dzz
                method_2386: () => void;

                // 831 obf: bootstrap._dzk
                method_2378: () => number;

                // 831 obf: bootstrap._dzm
                method_2379: (arg0: number) => unknown;

                // 831 obf: bootstrap._dzg
                method_2375: (arg0: unknown, arg1: unknown) => void;
                // 831 obf: bootstrap._llz
                field_4300: number;

                // 831 obf: bootstrap._dzx
                method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

                // 831 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            arg0,
            false,
            true,
            field_7012
        );
        return;
    }
    if (field_7011 !== -1) {
        method_5242(
            field_6955,
            field_6953.field_3318.method_3069() as {
                // 831 obf: bootstrap._dzu
                method_2382: () => void;

                // 831 obf: bootstrap._dze
                method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 831 obf: bootstrap._dzh
                method_2376: () => unknown;

                // 831 obf: bootstrap._eaa
                method_2387: () => void;

                // 831 obf: bootstrap._dzy
                method_2385: (arg0: {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 831 obf: bootstrap._dzz
                method_2386: () => void;

                // 831 obf: bootstrap._dzk
                method_2378: () => number;

                // 831 obf: bootstrap._dzm
                method_2379: (arg0: number) => unknown;

                // 831 obf: bootstrap._dzg
                method_2375: (arg0: unknown, arg1: unknown) => void;
                // 831 obf: bootstrap._llz
                field_4300: number;

                // 831 obf: bootstrap._dzx
                method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

                // 831 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            arg0,
            field_7012.high === -1,
            true,
            field_7012
        );
        return;
    }
    method_5261();
    method_5242(
        field_6955,
        field_6953.field_3318.method_3069() as {
            // 831 obf: bootstrap._dzu
            method_2382: () => void;

            // 831 obf: bootstrap._dze
            method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

            // 831 obf: bootstrap._dzh
            method_2376: () => unknown;

            // 831 obf: bootstrap._eaa
            method_2387: () => void;

            // 831 obf: bootstrap._dzy
            method_2385: (arg0: {
                packet: {
                    method_212: (arg0: unknown) => void;
                    getPos: () => unknown;
                    method_214: (arg0: unknown) => void;
                    method_210: (arg0: unknown) => void;
                    pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                    setPos: (arg0: number) => void;
                    method_221: (arg0: unknown) => void;
                    method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                    method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                };
            }) => void;

            // 831 obf: bootstrap._dzz
            method_2386: () => void;

            // 831 obf: bootstrap._dzk
            method_2378: () => number;

            // 831 obf: bootstrap._dzm
            method_2379: (arg0: number) => unknown;

            // 831 obf: bootstrap._dzg
            method_2375: (arg0: unknown, arg1: unknown) => void;
            // 831 obf: bootstrap._llz
            field_4300: number;

            // 831 obf: bootstrap._dzx
            method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

            // 831 obf: bootstrap.setTimeout
            setTimeout: (arg0: number) => void;
        },
        field_6960,
        field_6961,
        arg1,
        arg2,
        arg0,
        false,
        false,
        field_7012
    );
};

// 831 obf: bootstrap.yd.aW
method_5242 = (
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
        throw new Error('427 ');
    }
    field_6956 = arg0;
    field_6957 = arg1;
    field_6960 = arg2;
    field_6961 = arg3;
    field_6962 = arg4;
    field_6963 = arg5;
    field_6972 = arg6;
    field_7010 = arg7;
    field_7012 = arg9;
    if (!arg8) {
        field_7012.high = -1;
        field_7012.low = 0;
    }
    field_6958 = arg8;
    if (!field_6958 && (field_6960 === '' || field_6961 === '')) {
        method_5243(LoginReply.field_3983);
        method_5244();
        return;
    }
    field_6957.method_2382();
    method_5243(LoginReply.field_3977);
    field_7008 = field_6975;
    field_6965 = 0;
    field_6966 = 0;
};

// 831 obf: bootstrap.yd.aj
method_5243 = (arg0: number): void => {
    if (field_6956 === field_6954) {
        field_7028 = arg0;
    } else {
        field_7018 = arg0;
    }
    if (LoginManager.method_4000 !== null && (arg0 > 0 || arg0 === LoginReply.field_3979)) {
        LoginManager.method_4000(arg0);
    }
};

// 831 obf: bootstrap.yd.aI
method_5244 = (): void => {
    field_6972 = false;
};

// 831 obf: bootstrap.yd.a7
// 831 obf: bootstrap.yd
export class LoginManager {
    // 831 obf: bootstrap.yd.aU
    static #method_5265(): void {
        if (method_5251() !== LoginReply.field_3982 && method_5251() !== LoginReply.field_3977 && method_5251() !== LoginReply.field_3995) {
            field_6953.method_3179(ClientState.field_558);
        }
    }

    private constructor() {}

    // 831 obf: bootstrap.yd._lkj
    static method_3980(): number {
        return field_6971;
    }

    // 831 obf: bootstrap.yd._lkk
    static method_3981(): boolean {
        return field_7014 !== undefined;
    }

    // 831 obf: bootstrap.yd._lkl
    static readonly method_3982: () => number = method_5251;

    // 831 obf: bootstrap.yd._lkm
    static method_3983(): number {
        return field_7019;
    }

    // 831 obf: bootstrap.yd._lkn
    static readonly method_3984: () => number = method_5252;

    // 831 obf: bootstrap.yd._lko
    static readonly method_3985: () => number = method_5253;

    // 831 obf: bootstrap.yd._lkp
    static method_3986(): number {
        return field_7022;
    }

    // 831 obf: bootstrap.yd._lkq
    static method_3923(): boolean {
        return field_7023;
    }

    // 831 obf: bootstrap.yd._lks
    static method_3987(): number {
        return field_7028;
    }

    // 831 obf: bootstrap.yd._lku
    static method_3988(): number {
        return field_7029;
    }

    // 831 obf: bootstrap.yd._lkv
    static readonly method_3989: (arg0: number) => void = method_5254;

    // 831 obf: bootstrap.yd._lkw
    static method_3990(): number {
        return field_7030;
    }

    // 831 obf: bootstrap.yd._lky
    static readonly method_3991: (arg0: number) => void = method_5255;

    // 831 obf: bootstrap.yd._lkz
    static method_3992(): number {
        return field_7031;
    }

    // 831 obf: bootstrap.yd._lla
    static readonly method_3993: (arg0: number) => void = method_5256;

    // 831 obf: bootstrap.yd._bg
    static method_21(arg0: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: {
            field_3959: { value: unknown };
            field_2699: { value: { id: number } };
            field_3594: { value: unknown };
            field_2698: { value: { id: number } };
            field_3841: { value: string };
            field_3595: { value: unknown };
            field_3596: { value: unknown };
            field_3597: { value: string };
            field_3598: { value: unknown };
            field_3961: { value: unknown };
            field_3962: { value: unknown };
            field_3593: { value: unknown };
            field_2341: { value: unknown };
            field_2326: { value: unknown };
        };
        // 831 obf: bootstrap._cmd
        field_2697: {
            method_3690: () => boolean;
            method_3688: () => void;
            method_2076: () =>
                | { method_3182: () => unknown }
                | { method_3183: () => unknown }
                | { getWorldID: () => unknown }
                | { method_336: (arg0: unknown) => unknown };
            method_3181: () => { method_3182: () => unknown } | { method_3183: () => unknown } | { getWorldID: () => number };
            method_3681: () => class_21 | null;
            method_3677: () => { getWorldID: () => number };
            method_3680: (arg0: {
                // 831 obf: bootstrap._ore
                getWorldID: () => number;
            }) => void;
            method_2567: () => unknown;
            method_3588: () => void;
        };
        // 831 obf: bootstrap._cms
        field_3318: { method_3698: () => void; method_3180: () => ServerConnection; method_3069: () => ServerConnection };

        // 831 obf: bootstrap._ckz
        method_3179: (arg0: number) => void;
        // 831 obf: bootstrap._cml
        field_4053: typeof AccountCreationManager;

        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._cpb
        field_3196: typeof ClientWatch;
        // 831 obf: bootstrap._bh
        field_936: { getCanvasWidth: () => number; getCanvasHeight: () => number };

        // 831 obf: bootstrap._clk
        method_2743: () => { field_1880: { getValue: () => unknown } } | { method_1421: () => unknown };

        // 831 obf: bootstrap._ckt
        method_3571: () => {
            method_3176: (arg0: {
                method_212: (arg0: number) => unknown;
                getPos: () => number;
                method_214: (arg0: number) => unknown;
                method_210: (arg0: number) => unknown;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => unknown;
                setPos: (arg0: number) => unknown;
                method_221: (arg0: string) => unknown;
                method_215: (arg0: Int64Parts) => unknown;
                method_252: (arg0: unknown, arg1: number, arg2: number) => unknown;
            }) => void;
        };

        // 831 obf: bootstrap._cll
        method_3184: () => { serialize: () => unknown };

        // 831 obf: bootstrap._ckw
        method_3978: () => number;
        // 831 obf: bootstrap._cjn
        field_3591: { method_3922: (arg0: boolean) => void };
        // 831 obf: bootstrap._il
        field_1946: {
            method_3876: () => VarTypeList;
        };
        // 831 obf: bootstrap._bxs
        field_2119: { method_3608: () => { method_3878: () => { setVarValue: unknown } }; method_1607: () => number };

        // 831 obf: bootstrap._clb
        method_1810: () => { method_1826: (arg0: boolean) => void };
        // 831 obf: bootstrap._cnv
        field_2178: {
            method_1903: (
                arg0: {
                    g1: () => number;
                    method_226: () => number;
                    method_253: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    method_241: (arg0?: boolean) => string;
                    method_231: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_243: (arg0: number) => string;
                    method_244: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_228: () => number;
                    method_230: () => number;
                    method_225: () => number;
                    method_229: () => number;
                    method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                arg1: number
            ) => void;
        };
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;

        // 831 obf: bootstrap._clc
        method_3185: (arg0: {
            method_3124: (arg0: number) => void;
            method_3126: (arg0: number) => void;
            method_3129: (arg0: boolean) => void;
            method_3135: (arg0: boolean) => void;
            method_3137: (arg0: boolean) => void;
            method_3157: (arg0: number) => void;
            method_3144: (arg0: boolean) => void;
            method_3131: (arg0: number) => void;
            method_3170: (arg0: number) => void;
            method_3168: (arg0: number) => void;
            method_3148: (arg0: Int64Parts) => void;
            method_3146: (arg0: boolean) => void;
            method_3154: (arg0: number) => void;
            method_3156: (arg0: number) => void;
            method_3139: (arg0: number) => void;
            method_3141: (arg0: number) => void;
            method_3161: (arg0: number) => void;
            method_3162: (arg0: number) => void;
            method_3143: (arg0: number) => void;
            method_3150: (arg0: number) => void;
            method_3152: (arg0: number) => void;
            method_3133: (arg0: boolean) => void;
            method_1741: (arg0: string) => void;
            method_3167: (arg0: number) => void;
            method_3165: (arg0: number) => void;
            method_1870: () => number;
            method_3128: () => boolean;
            method_3136: () => boolean;
            method_2753: () => boolean;
        }) => void;

        // 831 obf: bootstrap._clj
        method_3979: (arg0: { method_3805: (arg0: boolean) => void; method_3808: (arg0: boolean) => void }) => void;
        // 831 obf: bootstrap._cmv
        field_2325: typeof ChatHistory;
        // 831 obf: bootstrap._cnf
        field_2815: typeof FriendChatManager;
        // 831 obf: bootstrap._cmz
        field_4143: typeof ClanManager;
        // 831 obf: bootstrap._cnc
        field_2816: typeof PlayerGroupManager;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: { method_669: (arg0: unknown) => unknown };
    }): void {
        field_6953 = arg0 as {
            // 831 obf: bootstrap.clientParameters
            clientParameters: {
                field_3959: { value: unknown };
                field_2699: { value: { id: number } };
                field_3594: { value: number };
                field_2698: { value: { id: number } };
                field_3841: { value: string };
                field_3595: { value: unknown };
                field_3596: { value: unknown };
                field_3597: { value: string };
                field_3598: { value: unknown };
                field_3961: { value: unknown };
                field_3962: { value: unknown };
                field_3593: { value: unknown };
                field_2341: { value: unknown };
                field_2326: { value: unknown };
            };
            // 831 obf: bootstrap._cmd
            field_2697: {
                method_3690: () => unknown;
                method_3688: () => void;
                method_2076: () =>
                    | { method_3182: () => unknown }
                    | { method_3183: () => unknown }
                    | { getWorldID: () => unknown }
                    | { method_336: (arg0: unknown) => unknown };
                method_3181: () => { method_3182: () => unknown } | { method_3183: () => unknown } | { getWorldID: () => number };
                method_3681: () => unknown;
                method_3677: () => { getWorldID: () => number };
                method_3680: (arg0: {
                    // 831 obf: bootstrap._ore
                    getWorldID: () => unknown;
                }) => void;
                method_2567: () => unknown;
                method_3588: () => void;
            };
            // 831 obf: bootstrap._cms
            field_3318: { method_3698: () => void; method_3180: () => unknown; method_3069: () => unknown };

            // 831 obf: bootstrap._ckz
            method_3179: (arg0: number) => void;
            // 831 obf: bootstrap._cml
            field_4053: typeof AccountCreationManager;

            // 831 obf: bootstrap._cky
            getMainState: () => number;
            // 831 obf: bootstrap._cpb
            field_3196: typeof ClientWatch;
            // 831 obf: bootstrap._bh
            field_936: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

            // 831 obf: bootstrap._clk
            method_2743: () => { field_1880: { getValue: () => unknown } } | { method_1421: () => unknown };

            // 831 obf: bootstrap._ckt
            method_3571: () => {
                method_3176: (arg0: {
                    method_212: (arg0: unknown) => unknown;
                    getPos: () => unknown;
                    method_214: (arg0: unknown) => unknown;
                    method_210: (arg0: unknown) => unknown;
                    pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    setPos: (arg0: unknown) => unknown;
                    method_221: (arg0: unknown) => unknown;
                    method_215: (arg0: unknown) => unknown;
                    method_252: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                }) => void;
            };

            // 831 obf: bootstrap._cll
            method_3184: () => { serialize: () => unknown };

            // 831 obf: bootstrap._ckw
            method_3978: () => unknown;
            // 831 obf: bootstrap._cjn
            field_3591: { method_3922: (arg0: boolean) => void };
            // 831 obf: bootstrap._il
            field_1946: {
                method_3876: () => {
                    method_3296: (arg0: Packet | undefined) => { id: number; value: unknown };
                    list: (arg0: number) => unknown;
                };
            };
            // 831 obf: bootstrap._bxs
            field_2119: { method_3608: () => { method_3878: () => { setVarValue: unknown } }; method_1607: () => number };

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1826: (arg0: boolean) => void };
            // 831 obf: bootstrap._cnv
            field_2178: {
                method_1903: (
                    arg0: {
                        g1: () => number;
                        method_226: () => unknown;
                        method_253: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        method_241: (arg0?: boolean) => unknown;
                        method_231: () => Int64Parts;
                        g4: () => number;
                        setPos: (arg0: number) => void;
                        method_243: (arg0: unknown) => unknown;
                        method_244: (arg0: unknown, arg1: number, arg2: number) => void;
                        getPos: () => number;
                        method_228: () => unknown;
                        method_230: () => number;
                        method_225: () => unknown;
                        method_229: () => number;
                        method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        g4s: () => number;
                    },
                    arg1: number
                ) => void;
            };
            // 831 obf: bootstrap._coy
            field_2255: typeof MainLogicManager;

            // 831 obf: bootstrap._clc
            method_3185: (arg0: {
                method_3124: (arg0: number) => void;
                method_3126: (arg0: number) => void;
                method_3129: (arg0: boolean) => void;
                method_3135: (arg0: boolean) => void;
                method_3137: (arg0: boolean) => void;
                method_3157: (arg0: unknown) => void;
                method_3144: (arg0: boolean) => void;
                method_3131: (arg0: unknown) => void;
                method_3170: (arg0: number) => void;
                method_3168: (arg0: unknown) => void;
                method_3148: (arg0: Int64Parts) => void;
                method_3146: (arg0: boolean) => void;
                method_3154: (arg0: number) => void;
                method_3156: (arg0: number) => void;
                method_3139: (arg0: unknown) => void;
                method_3141: (arg0: unknown) => void;
                method_3161: (arg0: unknown) => void;
                method_3162: (arg0: number) => void;
                method_3143: (arg0: number) => void;
                method_3150: (arg0: unknown) => void;
                method_3152: (arg0: unknown) => void;
                method_3133: (arg0: boolean) => void;
                method_1741: (arg0: unknown) => void;
                method_3167: (arg0: number) => void;
                method_3165: (arg0: number) => void;
                method_1870: () => number;
                method_3128: () => boolean;
                method_3136: () => unknown;
                method_2753: () => boolean;
            }) => void;

            // 831 obf: bootstrap._clj
            method_3979: (arg0: { method_3805: (arg0: boolean) => void; method_3808: (arg0: boolean) => void }) => void;
            // 831 obf: bootstrap._cmv
            field_2325: typeof ChatHistory;
            // 831 obf: bootstrap._cnf
            field_2815: typeof FriendChatManager;
            // 831 obf: bootstrap._cmz
            field_4143: typeof ClanManager;
            // 831 obf: bootstrap._cnc
            field_2816: typeof PlayerGroupManager;
            // 831 obf: bootstrap._bi
            js5ResourceProvider: { method_669: (arg0: unknown) => unknown };
        };
        field_7014 = field_6953.clientParameters.field_3959.value as
            | {
                  // 831 obf: bootstrap.buffer
                  buffer: unknown;
              }
            | undefined;
    }

    // 831 obf: bootstrap.yd._cbr
    static method_1898(arg0: number, arg1: number): void {
        if (arg1 === ClientState.field_558) {
            if (arg0 === ClientState.field_557) {
                method_5239();
            } else if (arg0 === ClientState.field_560) {
                method_5254(method_5251());
                method_5256(method_5253());
                method_5255(method_5252());
                if (field_6953.field_2697.method_3690()) {
                    field_6953.field_2697.method_3688();
                    field_6953.field_3318.method_3698();
                    field_6953.method_3179(ClientState.field_559);
                    method_5239();
                } else {
                    method_5240(field_7023);
                }
            } else {
                method_5240(field_7023);
            }
        } else if (arg1 === ClientState.field_560) {
            method_5239();
        }
    }

    // 831 obf: bootstrap.yd._llb
    static readonly method_3178: () => boolean = method_5257;

    // 831 obf: bootstrap.yd._lle
    static readonly method_3994: () => void = method_5259;

    // 831 obf: bootstrap.yd._llg
    static method_3695(): void {
        if (field_7008 !== field_6974) {
            field_6957!.method_2382();
            method_5259();
            method_5244();
        }
    }

    // 831 obf: bootstrap.yd._llh
    static method_3995(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_5258()) {
            return;
        }
        method_5261();
        method_5242(
            field_6954,
            field_6953.field_3318.method_3180() as {
                // 831 obf: bootstrap._dzu
                method_2382: () => void;

                // 831 obf: bootstrap._dze
                method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 831 obf: bootstrap._dzh
                method_2376: () => unknown;

                // 831 obf: bootstrap._eaa
                method_2387: () => void;

                // 831 obf: bootstrap._dzy
                method_2385: (arg0: {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 831 obf: bootstrap._dzz
                method_2386: () => void;

                // 831 obf: bootstrap._dzk
                method_2378: () => number;

                // 831 obf: bootstrap._dzm
                method_2379: (arg0: number) => unknown;

                // 831 obf: bootstrap._dzg
                method_2375: (arg0: unknown, arg1: unknown) => void;
                // 831 obf: bootstrap._llz
                field_4300: number;

                // 831 obf: bootstrap._dzx
                method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

                // 831 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_7012
        );
    }

    // 831 obf: bootstrap.yd._llj
    static method_3996(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_5258()) {
            return;
        }
        if (arg0 !== field_7011) {
            field_7012.high = -1;
            field_7012.low = 0;
        }
        field_7011 = arg0;
        method_5260();
        method_5242(
            field_6954,
            field_6953.field_3318.method_3180() as {
                // 831 obf: bootstrap._dzu
                method_2382: () => void;

                // 831 obf: bootstrap._dze
                method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 831 obf: bootstrap._dzh
                method_2376: () => unknown;

                // 831 obf: bootstrap._eaa
                method_2387: () => void;

                // 831 obf: bootstrap._dzy
                method_2385: (arg0: {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 831 obf: bootstrap._dzz
                method_2386: () => void;

                // 831 obf: bootstrap._dzk
                method_2378: () => number;

                // 831 obf: bootstrap._dzm
                method_2379: (arg0: number) => unknown;

                // 831 obf: bootstrap._dzg
                method_2375: (arg0: unknown, arg1: unknown) => void;
                // 831 obf: bootstrap._llz
                field_4300: number;

                // 831 obf: bootstrap._dzx
                method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

                // 831 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_7012.high === -1,
            true,
            field_7012
        );
    }

    // 831 obf: bootstrap.yd._llk
    static method_3997(arg0: string, arg1: boolean): void {
        if (!method_5258()) {
            return;
        }
        field_7019 = 0;
        field_7021 = -1;
        field_7020 = -1;
        field_7023 = true;
        method_5241(false, arg0, arg1);
    }

    // 831 obf: bootstrap.yd._lll
    static readonly method_3998: () => void = method_5239;

    // 831 obf: bootstrap.yd._llm
    // 831 obf: bootstrap.yd.a9
    static method_3696(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_5258()) {
            return;
        }
        method_5261();
        (field_6953.field_3318.method_3069() as { method_2382: () => void }).method_2382();
        field_7019 = 0;
        field_7021 = -1;
        field_7020 = -1;
        field_7023 = false;
        method_5242(
            field_6955,
            field_6953.field_3318.method_3069() as {
                // 831 obf: bootstrap._dzu
                method_2382: () => void;

                // 831 obf: bootstrap._dze
                method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 831 obf: bootstrap._dzh
                method_2376: () => unknown;

                // 831 obf: bootstrap._eaa
                method_2387: () => void;

                // 831 obf: bootstrap._dzy
                method_2385: (arg0: {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 831 obf: bootstrap._dzz
                method_2386: () => void;

                // 831 obf: bootstrap._dzk
                method_2378: () => number;

                // 831 obf: bootstrap._dzm
                method_2379: (arg0: number) => unknown;

                // 831 obf: bootstrap._dzg
                method_2375: (arg0: unknown, arg1: unknown) => void;
                // 831 obf: bootstrap._llz
                field_4300: number;

                // 831 obf: bootstrap._dzx
                method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

                // 831 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_7012
        );
    }

    // 831 obf: bootstrap.yd._lln
    // 831 obf: bootstrap.yd.a8
    static method_3999(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_5258()) {
            return;
        }
        (field_6953.field_3318.method_3069() as { method_2382: () => void }).method_2382();
        field_7019 = 0;
        field_7021 = -1;
        field_7020 = -1;
        if (arg0 !== field_7011) {
            field_7012.high = -1;
            field_7012.low = 0;
        }
        field_7011 = arg0;
        method_5260();
        method_5242(
            field_6955,
            field_6953.field_3318.method_3069() as {
                // 831 obf: bootstrap._dzu
                method_2382: () => void;

                // 831 obf: bootstrap._dze
                method_2374: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 831 obf: bootstrap._dzh
                method_2376: () => unknown;

                // 831 obf: bootstrap._eaa
                method_2387: () => void;

                // 831 obf: bootstrap._dzy
                method_2385: (arg0: {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 831 obf: bootstrap._dzz
                method_2386: () => void;

                // 831 obf: bootstrap._dzk
                method_2378: () => number;

                // 831 obf: bootstrap._dzm
                method_2379: (arg0: number) => unknown;

                // 831 obf: bootstrap._dzg
                method_2375: (arg0: unknown, arg1: unknown) => void;
                // 831 obf: bootstrap._llz
                field_4300: number;

                // 831 obf: bootstrap._dzx
                method_2384: (arg0: { field_105: number; field_106: number }) => unknown;

                // 831 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_7012.high === -1,
            true,
            field_7012
        );
    }

    // 831 obf: bootstrap.yd._llp
    static readonly method_3922: (arg0: boolean) => void = method_5240;

    // 831 obf: bootstrap.yd._llq
    static readonly method_4000: ((arg0: number) => void) | null = null;

    // 831 obf: bootstrap.yd._llr
    // 831 obf: bootstrap.yd.a4
    static method_4001(): void {
        if (field_7008 !== field_6987) {
            return;
        }
        field_7008 = field_6988;
    }

    // 831 obf: bootstrap.yd._sg
    // 831 obf: bootstrap.yd.aK
    static method_434(): void {
        let var1:
            | ReturnType<typeof TcpConnectionMessage.createClientMessage>
            | {
                  // 831 obf: bootstrap._eib
                  packet: Packet;
              };

        let var2: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jij
            method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

            // 831 obf: bootstrap._jhn
            method_241: (arg0?: boolean) => string;

            // 831 obf: bootstrap._jgz
            method_231: () => Int64Parts;

            // 831 obf: bootstrap._jgs
            g4: () => number;

            // 831 obf: bootstrap._jfk
            setPos: (arg0: number) => void;

            // 831 obf: bootstrap._jhq
            method_243: (arg0: unknown) => string;

            // 831 obf: bootstrap._jhr
            method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 831 obf: bootstrap._jfm
            getPos: () => number;

            // 831 obf: bootstrap._jgr
            method_228: () => number;

            // 831 obf: bootstrap._jgx
            method_230: () => number;

            // 831 obf: bootstrap._jgo
            method_225: () => number;

            // 831 obf: bootstrap._jgv
            method_229: () => number;

            // 831 obf: bootstrap._jht
            method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 831 obf: bootstrap._jgj
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 831 obf: bootstrap._jgt
            g4s: () => number;
        };

        let var3: {
            // 831 obf: bootstrap._dzq
            field_105: unknown;
            // 831 obf: bootstrap._dzo
            field_106: unknown;
        };
        let var4: number;

        if (field_6953.getMainState() === ClientState.field_560) {
            LoginManager.#method_5265();
        }
        if (field_7008 === field_6974 || field_7008 === field_6987) {
            return;
        }
        let var5: number;
        if (field_6966 === 0 && field_7008 < field_6983) {
            var5 = 10 * GameShell.field_553;
        } else {
            var5 = 40 * GameShell.field_553;
        }
        if (field_7010 && field_7008 >= field_6980) {
            var5 = 120 * GameShell.field_553;
        }
        if (field_6956 !== field_6955 || (field_7008 !== field_7001 && field_7018 !== LoginReply.field_4022)) {
            field_6965++;
        }
        if (field_6965 > var5) {
            field_6957!.method_2382();
            if (field_6966 < field_6973 - 1) {
                field_6965 = 0;
                field_6966++;
                field_7008 = field_6975;
            } else {
                field_7008 = field_6974;
                method_5243(LoginReply.field_3979);
                method_5244();
                method_5240(false);
                return;
            }
        }
        if (field_7008 === field_6975) {
            if (field_6956 === field_6955) {
                field_6957!.method_2374(
                    (
                        field_6953.field_2697.method_2076() as (
                            | { method_3182: () => unknown }
                            | { method_3183: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_336: (arg0: unknown) => unknown }
                        ) & { method_3182: () => unknown }
                    ).method_3182(),
                    (
                        field_6953.field_2697.method_2076() as (
                            | { method_3182: () => unknown }
                            | { method_3183: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_336: (arg0: unknown) => unknown }
                        ) & { method_3183: () => unknown }
                    ).method_3183(),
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
            } else {
                field_6957!.method_2374(
                    (
                        field_6953.field_2697.method_3181() as (
                            { method_3182: () => unknown } | { method_3183: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_3182: () => unknown;
                        }
                    ).method_3182(),
                    (
                        field_6953.field_2697.method_3181() as (
                            { method_3182: () => unknown } | { method_3183: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_3183: () => unknown;
                        }
                    ).method_3183(),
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
            }
            field_7008 = field_6976;
        }
        if (field_7008 === field_6976) {
            if (!field_6957!.method_2376()) {
                return;
            }
            field_6957!.method_2387();

            if (field_7010) {
                var1 = TcpConnectionMessage.createClientMessage(LoginProt.field_3344.field_105, LoginProt.field_3344.field_106, undefined);
                var1.packet.method_212(0);
                const var6 = var1.packet.getPos();
                var1.packet.method_214(GameShell.method_121());
                var1.packet.method_214(GameShell.method_122());
                if (field_6956 === field_6955) {
                    var1.packet.method_210(field_6972 ? 1 : 0);
                }
                const var7: Packet = method_5245();
                method_5247(var7, field_7011);
                field_6964 = field_7011;
                var7.method_210(field_7011);
                var7.method_210(field_6953.clientParameters.field_2699.value.id);
                var7.method_214(field_6953.clientParameters.field_3594.value);
                for (let var8 = 0; var8 < 5; var8++) {
                    var7.method_214(Math.floor(Math.random() * 99999999));
                }
                var7.method_215(field_7017);
                var7.method_210(field_6953.clientParameters.field_2698.value.id);
                var7.method_210(Math.floor(Math.random() * 99999999));
                var7.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);

                var1.packet.pArrayBuffer(var7.getData(), 0, var7.getPos());
                const var9 = var1.packet.getPos() - var6;
                var1.packet.setPos(var6 - 2);
                var1.packet.method_212(var9);
                var1.packet.setPos(var6 + var9);
            } else {
                var1 = TcpConnectionMessage.createClientMessage(LoginProt.field_3337.field_105, LoginProt.field_3337.field_106, undefined);
            }
            field_6957!.method_2385(
                var1 as typeof var1 & {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6957!.method_2386();
            field_7008 = field_6977;
        }
        if (field_7008 === field_6977) {
            if (field_6957!.method_2378() < 1) {
                return;
            }
            var2 = field_6957!.method_2379(1) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            const var10 = var2.g1();
            if (var10 !== 0) {
                field_7008 = field_6974;
                method_5243(var10);
                field_6957!.method_2382();
                method_5244();
                return;
            }
            if (field_7010) {
                field_7008 = field_6978;
            } else {
                field_7008 = field_6982;
            }
        }
        if (field_7008 === field_6978) {
            if (field_6957!.method_2378() < 2) {
                return;
            }
            var2 = field_6957!.method_2379(2) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_7013 = var2.method_226();
            field_7008 = field_6979;
        }
        if (field_7008 === field_6979) {
            if (field_6957!.method_2378() < field_7013) {
                return;
            }
            var2 = field_6957!.method_2379(field_7013) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            var2.method_253(field_6959, 0, field_7013);
            const var11 = var2.method_241(true);
            JavascriptFunction.method_88(JavascriptFunction.field_498, [var11]);
            field_7008 = field_6980;
        }
        if (field_7008 === field_6980) {
            if (field_6957!.method_2378() < 1) {
                return;
            }
            var2 = field_6957!.method_2379(1) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            if (var2.g1() === 1) {
                field_7008 = field_6981;
            }
        }
        if (field_7008 === field_6981) {
            if (field_6957!.method_2378() < 16) {
                return;
            }
            var2 = field_6957!.method_2379(16) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            var2.method_253(field_6959, 0, 16);
            field_7012 = var2.method_231();
            field_7016 = var2.method_231();
            if (field_7012.high < 0) {
                field_7008 = field_6974;
                method_5243(LoginReply.field_4015);
                method_5244();
                return;
            }
            field_7008 = field_6982;
        }
        if (field_7008 === field_6982) {
            field_6957!.method_2387();

            if (field_6956 == field_6955) {
                if (!method_5249()) {
                    return;
                }
                if (field_7010) {
                    var3 = LoginProt.field_498;
                } else {
                    var3 = LoginProt.field_3339;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_105, var3.field_106, undefined);
                var1.packet.method_212(0);
                const var12 = var1.packet.getPos();

                if (!field_7010) {
                    var1.packet.method_214(GameShell.method_121());
                    var1.packet.method_214(GameShell.method_122());
                    var1.packet.method_210(field_6972 ? 1 : 0);
                    var4 = var1.packet.getPos();
                    const var13: Packet = method_5246();

                    var1.packet.pArrayBuffer(var13.getData(), 0, var13.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_210(field_7012.high === -1 ? 1 : 0);
                    if (field_7012.high === -1) {
                        var1.packet.method_221(field_6960);
                    } else {
                        var1.packet.method_215(field_7012);
                    }
                } else {
                    var4 = var12;
                }
                var1.packet.method_210(field_6953.field_3196.method_3889() ? 3 : 2);
                (var1 as typeof var1 & { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(
                    field_6953.field_936.getCanvasWidth()
                );
                (var1 as typeof var1 & { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(
                    field_6953.field_936.getCanvasHeight()
                );
                (var1 as typeof var1 & { packet: { method_210: (arg0: unknown) => void } }).packet.method_210(
                    (
                        field_6953.method_2743() as ({ field_1880: { getValue: () => unknown } } | { method_1421: () => unknown }) & {
                            field_1880: { getValue: () => unknown };
                        }
                    ).field_1880.getValue()
                );
                field_6953.method_3571().method_3176(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_212: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_214: (arg0: unknown) => unknown;
                                method_210: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_221: (arg0: unknown) => unknown;
                                method_215: (arg0: unknown) => unknown;
                                method_252: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var14 = field_6953.clientParameters.field_3841.value;
                if (var14 === undefined) {
                    var14 = '';
                }
                var1.packet.method_221(var14);
                var1.packet.method_214(field_6953.clientParameters.field_3594.value);
                const var15: Packet = (
                    field_6953.method_2743() as ({ field_1880: { getValue: () => unknown } } | { method_1421: () => unknown }) & {
                        method_1421: () => Packet;
                    }
                ).method_1421() as Packet;
                var1.packet.method_210(var15.getPos());

                var1.packet.pArrayBuffer(var15.getData(), 0, var15.getPos());
                field_6953.field_3196.method_2746(true);
                const var16: Packet = field_6953.method_3184().serialize() as Packet;

                var1.packet.pArrayBuffer(var16.getData(), 0, var16.getPos());
                var1.packet.method_214(DelayedStateChange.method_3901());
                (var1 as typeof var1 & { packet: { method_215: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_215({
                    low: field_6953.clientParameters.field_3595.value,
                    high: field_6953.clientParameters.field_3596.value
                });
                let var17 = field_6953.clientParameters.field_3597.value;
                if (var17 === undefined) {
                    var17 = '';
                }
                var1.packet.method_221(var17);
                const var18 = field_6953.clientParameters.field_3598.value;
                var1.packet.method_210(var18 === undefined ? 0 : 1);
                if (var18 !== undefined) {
                    (var1 as typeof var1 & { packet: { method_221: (arg0: {} | null) => void } }).packet.method_221(var18);
                }
                var1.packet.method_210(1);
                var1.packet.method_210(field_6953.clientParameters.field_3961.value ? 1 : 0);
                (var1 as typeof var1 & { packet: { method_210: (arg0: unknown) => void } }).packet.method_210(field_6953.method_3978());
                (var1 as typeof var1 & { packet: { method_214: (arg0: unknown) => void } }).packet.method_214(
                    field_6953.clientParameters.field_3962.value
                );
                (var1 as typeof var1 & { packet: { method_221: (arg0: unknown) => void } }).packet.method_221(
                    field_6953.clientParameters.field_3593.value
                );
                const var19 = field_6953.field_2697.method_2076();
                const var20 = field_6953.field_2697.method_3681() as {
                    // 831 obf: bootstrap._ore
                    getWorldID: () => unknown;
                };
                var1.packet.method_210(
                    var20 === null || var20.getWorldID() !== (var19 as typeof var19 & { getWorldID: () => unknown }).getWorldID() ? 1 : 0
                );
                const var21 = field_6953.field_2697.method_3181();
                (var1 as typeof var1 & { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(
                    var21 === null ? -1 : (var21 as typeof var21 & { getWorldID: () => unknown }).getWorldID()
                );
                const var22 = field_6953.field_2697.method_3677();
                var1.packet.method_212(var22 === null ? -1 : var22.getWorldID());
                method_5250(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 831 obf: bootstrap._jfw
                                method_214: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_252: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_252(field_6959, var4, var1.packet.getPos());
                const var23 = var1.packet.getPos() - var12;
                var1.packet.setPos(1);
                var1.packet.method_212(var23);
                var1.packet.setPos(3 + var23);
            } else {
                if (!method_5249()) {
                    return;
                }
                if (field_7010) {
                    var3 = LoginProt.field_498;
                } else {
                    var3 = LoginProt.field_3340;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_105, var3.field_106, undefined);
                var1.packet.method_212(0);
                const var24 = var1.packet.getPos();

                if (!field_7010) {
                    var1.packet.method_214(GameShell.method_121());
                    var1.packet.method_214(GameShell.method_122());
                    var4 = var1.packet.getPos();
                    const var25: Packet = method_5246();

                    var1.packet.pArrayBuffer(var25.getData(), 0, var25.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_210(field_7012.high === -1 ? 1 : 0);
                    if (field_7012.high === -1) {
                        var1.packet.method_221(field_6960);
                    } else {
                        var1.packet.method_215(field_7012);
                    }
                } else {
                    var4 = var24;
                }
                var1.packet.method_210(field_6953.clientParameters.field_2698.value.id);
                var1.packet.method_210(field_6953.clientParameters.field_2699.value.id);
                {
                    var1.packet.method_210(field_6953.field_3196.method_3889() ? 3 : 2);
                    (var1 as typeof var1 & { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(
                        field_6953.field_936.getCanvasWidth()
                    );
                    (var1 as typeof var1 & { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(
                        field_6953.field_936.getCanvasHeight()
                    );
                    (var1 as typeof var1 & { packet: { method_210: (arg0: unknown) => void } }).packet.method_210(
                        (
                            field_6953.method_2743() as ({ field_1880: { getValue: () => unknown } } | { method_1421: () => unknown }) & {
                                field_1880: { getValue: () => unknown };
                            }
                        ).field_1880.getValue()
                    );
                }
                field_6953.method_3571().method_3176(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_212: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_214: (arg0: unknown) => unknown;
                                method_210: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_221: (arg0: unknown) => unknown;
                                method_215: (arg0: unknown) => unknown;
                                method_252: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var26 = field_6953.clientParameters.field_3841.value;
                if (var26 === undefined) {
                    var26 = '';
                }
                var1.packet.method_221(var26);
                const var27: Packet = (
                    field_6953.method_2743() as ({ field_1880: { getValue: () => unknown } } | { method_1421: () => unknown }) & {
                        method_1421: () => Packet;
                    }
                ).method_1421() as Packet;
                var1.packet.method_210(var27.getPos());

                var1.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
                field_6953.field_3196.method_2746(true);
                const var28: Packet = field_6953.method_3184().serialize() as Packet;

                var1.packet.pArrayBuffer(var28.getData(), 0, var28.getPos());
                var1.packet.method_214(DelayedStateChange.method_3901());
                let var29 = field_6953.clientParameters.field_3597.value;
                if (var29 === undefined) {
                    var29 = '';
                }
                var1.packet.method_221(var29);
                var1.packet.method_214(field_6953.clientParameters.field_3594.value);
                (var1 as typeof var1 & { packet: { method_214: (arg0: unknown) => void } }).packet.method_214(
                    field_6953.clientParameters.field_3962.value
                );
                (var1 as typeof var1 & { packet: { method_221: (arg0: unknown) => void } }).packet.method_221(
                    field_6953.clientParameters.field_3593.value
                );
                (var1 as typeof var1 & { packet: { method_210: (arg0: unknown) => void } }).packet.method_210(field_6953.method_3978());
                method_5250(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 831 obf: bootstrap._jfw
                                method_214: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_252: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_252(field_6959, var4, var1.packet.getPos());
                const var30 = var1.packet.getPos() - var24;
                var1.packet.setPos(1);
                var1.packet.method_212(var30);
                var1.packet.setPos(3 + var30);
            }
            field_6957!.method_2385(
                var1 as typeof var1 & {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6957!.method_2386();
            const var31 = (Isaac as ((arg0: { field_3590: number[] | null }) => Isaac) & typeof Isaac)({
                field_3590: field_6959
            });
            for (let var32 = 0; var32 < 4; var32++) {
                field_6959![var32] += 50;
            }
            const var33 = (Isaac as ((arg0: { field_3590: number[] | null }) => Isaac) & typeof Isaac)({
                field_3590: field_6959
            });
            field_6957!.method_2375(var31, var33);
            field_6959 = null;
            field_7008 = field_6983;
        }
        if (field_7008 === field_6983) {
            if (field_6957!.method_2378() < 1) {
                return;
            }
            var2 = field_6957!.method_2379(1) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_7024 = var2.g1();
            field_7008 = field_6986;
        }
        if (field_7008 === field_6986) {
            if (field_7024 === LoginReply.field_4001) {
                field_7008 = field_6989;
            } else if (field_7024 === LoginReply.field_3981) {
                field_7008 = field_6987;
                method_5243(field_7024);
                return;
            } else if (field_7024 === LoginReply.field_4032) {
                field_6969 = field_7024;
                field_7008 = field_7002;
            } else if (field_7024 === LoginReply.field_3982) {
                if (field_6956 === field_6955) {
                    if (field_6953.getMainState() === ClientState.field_558) {
                        field_6953.method_3179(ClientState.field_559);
                    }
                    field_7008 = field_7005;
                } else {
                    field_7008 = field_6994;
                }
            } else if (field_7024 === LoginReply.field_3995) {
                field_6957!.field_4300 = -2;
                field_7008 = field_7000;
            } else if (field_7024 === LoginReply.field_4003 && field_6966 < field_6973 - 1) {
                field_6965 = 0;
                field_6966++;
                field_7008 = field_6975;
                field_6957!.method_2382();
                return;
            } else if (field_7024 === LoginReply.field_4022) {
                field_7008 = field_7001;
                method_5243(field_7024);
                return;
            } else if (field_6956 === field_6954 && field_7024 === LoginReply.field_4029 && field_6953.getMainState() !== ClientState.field_557) {
                if (field_7028 !== LoginReply.field_4032) {
                    method_5243(field_7024);
                }
                return;
            } else if (field_6958 && !field_7010 && field_7011 != -1 && field_7024 === LoginReply.field_4015) {
                field_7010 = true;
                field_6965 = 0;
                field_7008 = field_6975;
                field_6957!.method_2382();
                return;
            } else {
                field_7008 = field_6974;
                method_5243(field_7024);
                field_6957!.method_2382();
                method_5244();
                return;
            }
        }
        if (field_7008 === field_6988) {
            field_6957!.method_2387();
            var1 = field_6957!.method_2384(LoginProt.field_3341) as {
                // 831 obf: bootstrap._eib
                packet: Packet;
            };
            field_6957!.method_2385(
                var1 as typeof var1 & {
                    packet: {
                        method_212: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_214: (arg0: unknown) => void;
                        method_210: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_221: (arg0: unknown) => void;
                        method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6957!.method_2386();
            field_7008 = field_6983;
            return;
        }
        if (field_7008 === field_6989) {
            if (field_6957!.method_2378() < 1) {
                return;
            }
            var2 = field_6957!.method_2379(1) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            const var34 = var2.g1();
            field_7019 = var34 * GameShell.field_553;
            field_7008 = field_6974;
            method_5243(LoginReply.field_4001);
            field_6957!.method_2382();
            method_5244();
            return;
        }
        if (field_7008 === field_7001) {
            if (field_6957!.method_2378() < 2) {
                return;
            }
            var2 = field_6957!.method_2379(2) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_7022 = var2.method_226();
            field_7008 = field_6983;
            return;
        }
        if (field_7008 === field_7004) {
            if (field_6957!.method_2378() < 4) {
                return;
            }
            var2 = field_6957!.method_2379(4) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_6971 = var2.g4();
            var2.setPos(0);
            field_7008 = field_6974;
            method_5243(LoginReply.field_4033);
            field_6957!.method_2382();
            method_5244();
            return;
        }
        if (field_7008 === field_6999) {
            if (field_6969 === LoginReply.field_4009) {
                if (field_6957!.method_2378() < 1) {
                    return;
                }
                var2 = field_6957!.method_2379(1) as {
                    // 831 obf: bootstrap._jgn
                    g1: () => number;

                    // 831 obf: bootstrap._jgp
                    method_226: () => number;

                    // 831 obf: bootstrap._jij
                    method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jhn
                    method_241: (arg0?: boolean) => string;

                    // 831 obf: bootstrap._jgz
                    method_231: () => Int64Parts;

                    // 831 obf: bootstrap._jgs
                    g4: () => number;

                    // 831 obf: bootstrap._jfk
                    setPos: (arg0: number) => void;

                    // 831 obf: bootstrap._jhq
                    method_243: (arg0: unknown) => string;

                    // 831 obf: bootstrap._jhr
                    method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jfm
                    getPos: () => number;

                    // 831 obf: bootstrap._jgr
                    method_228: () => number;

                    // 831 obf: bootstrap._jgx
                    method_230: () => number;

                    // 831 obf: bootstrap._jgo
                    method_225: () => number;

                    // 831 obf: bootstrap._jgv
                    method_229: () => number;

                    // 831 obf: bootstrap._jht
                    method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jgj
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jgt
                    g4s: () => number;
                };
                field_7021 = var2.g1();
            } else if (field_6969 === LoginReply.field_4025) {
                if (field_6957!.method_2378() < 3) {
                    return;
                }
                var2 = field_6957!.method_2379(3) as {
                    // 831 obf: bootstrap._jgn
                    g1: () => number;

                    // 831 obf: bootstrap._jgp
                    method_226: () => number;

                    // 831 obf: bootstrap._jij
                    method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jhn
                    method_241: (arg0?: boolean) => string;

                    // 831 obf: bootstrap._jgz
                    method_231: () => Int64Parts;

                    // 831 obf: bootstrap._jgs
                    g4: () => number;

                    // 831 obf: bootstrap._jfk
                    setPos: (arg0: number) => void;

                    // 831 obf: bootstrap._jhq
                    method_243: (arg0: unknown) => string;

                    // 831 obf: bootstrap._jhr
                    method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jfm
                    getPos: () => number;

                    // 831 obf: bootstrap._jgr
                    method_228: () => number;

                    // 831 obf: bootstrap._jgx
                    method_230: () => number;

                    // 831 obf: bootstrap._jgo
                    method_225: () => number;

                    // 831 obf: bootstrap._jgv
                    method_229: () => number;

                    // 831 obf: bootstrap._jht
                    method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jgj
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jgt
                    g4s: () => number;
                };
                field_7021 = var2.g1();
                field_7020 = var2.method_226();
            } else {
                {
                    throw new Error();
                }
            }

            field_7008 = field_6974;
            method_5243(field_6969);
            field_6957!.method_2382();
            method_5244();
            if (field_6953.getMainState() === ClientState.field_555) {
                field_6953.field_3591.method_3922(true);
                field_7018 = field_6969;
            }
            return;
        }
        if (field_7008 === field_7002) {
            if (field_6957!.method_2378() < 2) {
                return;
            }
            var2 = field_6957!.method_2379(2) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_6968 = var2.method_226();
            field_7008 = field_7003;
            return;
        }
        if (field_7008 === field_7003) {
            if (field_6957!.method_2378() < field_6968) {
                return;
            }
            var2 = field_6957!.method_2379(field_6968) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            const var35 = var2.method_243(field_6968);
            try {
                (window as typeof window & { openjs: (url: string) => void }).openjs(var35);
            } catch ($ex) {}
            method_5243(field_6969);
            if (field_6956 === field_6954 && field_6953.getMainState() !== ClientState.field_557) {
                field_7008 = field_6983;
            } else {
                field_7008 = field_6974;
                field_6957!.method_2382();
                method_5244();
            }
            return;
        }
        if (field_7008 === field_7005) {
            if (field_6957!.method_2378() < 2) {
                return;
            }
            var2 = field_6957!.method_2379(2) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_6957!.field_4300 = var2.method_226();
            field_7008 = field_7006;
        }
        if (field_7008 === field_7006) {
            if (field_6957!.method_2378() < field_6957!.field_4300) {
                return;
            }
            var2 = field_6957!.method_2379(field_6957!.field_4300) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_7027 = new Packet(field_6957!.field_4300);
            var2.method_244(field_7027.getData(), 0, field_6957!.field_4300);
            field_7008 = field_7007;
        }
        if (field_7008 === field_7007) {
            field_7027!.setPos(0);
            const var36 = field_7027!.g1() === 1;
            const var37 = field_6953.field_1946.method_3876();
            const var38 = field_6953.field_2119.method_3608().method_3878();
            while (field_7027!.getPos() < field_7027!.getSize()) {
                const var39 = var37.method_3296(field_7027);
                if (var39 === null) {
                    return;
                }
                const var40 = var37.list(var39.id);
                (var38.setVarValue as (arg0: unknown, arg1: unknown) => void)(var40, var39.value);
            }
            field_7027 = undefined;
            if (var36) {
                var1 = TcpConnectionMessage.createClientMessage(LoginProt.field_3341.field_105, LoginProt.field_3341.field_106, undefined);
                field_6957!.method_2385(
                    var1 as typeof var1 & {
                        packet: {
                            method_212: (arg0: unknown) => void;
                            getPos: () => unknown;
                            method_214: (arg0: unknown) => void;
                            method_210: (arg0: unknown) => void;
                            pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                            setPos: (arg0: number) => void;
                            method_221: (arg0: unknown) => void;
                            method_215: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                            method_252: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        };
                    }
                );
                field_6957!.method_2386();
                field_7008 = field_6990;
            } else {
                field_7008 = field_7005;
                return;
            }
        }
        if (field_7008 === field_6990) {
            if (field_6957!.method_2378() < 1) {
                return;
            }
            var2 = field_6957!.method_2379(1) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_7025 = var2.g1();
            field_7008 = field_6993;
        }
        if (field_7008 === field_6993) {
            if (field_7025 === LoginReply.field_4009 || field_7025 === LoginReply.field_4025) {
                field_6969 = field_7025;
                field_7008 = field_6999;
            } else if (field_7025 !== LoginReply.field_3982) {
                field_7008 = field_6974;
                method_5243(field_7025);
                field_6957!.method_2382();
                method_5244();
                if (field_6953.getMainState() === ClientState.field_555) {
                    method_5240(true);
                    field_7018 = field_7025;
                }
                return;
            } else {
                field_7008 = field_6994;
            }
        }
        if (field_7008 === field_6994) {
            if (field_6957!.method_2378() < 1) {
                return;
            }
            var2 = field_6957!.method_2379(1) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_6967 = var2.g1();
            field_7008 = field_6995;
            return;
        }
        if (field_7008 === field_7000) {
            if (field_6957!.field_4300 === -2) {
                if (field_6957!.method_2378() < 2) {
                    return;
                }
                var2 = field_6957!.method_2379(2) as {
                    // 831 obf: bootstrap._jgn
                    g1: () => number;

                    // 831 obf: bootstrap._jgp
                    method_226: () => number;

                    // 831 obf: bootstrap._jij
                    method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jhn
                    method_241: (arg0?: boolean) => string;

                    // 831 obf: bootstrap._jgz
                    method_231: () => Int64Parts;

                    // 831 obf: bootstrap._jgs
                    g4: () => number;

                    // 831 obf: bootstrap._jfk
                    setPos: (arg0: number) => void;

                    // 831 obf: bootstrap._jhq
                    method_243: (arg0: unknown) => string;

                    // 831 obf: bootstrap._jhr
                    method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jfm
                    getPos: () => number;

                    // 831 obf: bootstrap._jgr
                    method_228: () => number;

                    // 831 obf: bootstrap._jgx
                    method_230: () => number;

                    // 831 obf: bootstrap._jgo
                    method_225: () => number;

                    // 831 obf: bootstrap._jgv
                    method_229: () => number;

                    // 831 obf: bootstrap._jht
                    method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jgj
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 831 obf: bootstrap._jgt
                    g4s: () => number;
                };
                var2.setPos(0);
                field_6957!.field_4300 = var2.method_226();
            }
            if (field_6957!.method_2378() < field_6957!.field_4300) {
                return;
            }
            var2 = field_6957!.method_2379(field_6957!.field_4300) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            field_7008 = field_6974;
            method_5243(LoginReply.field_3995);
            field_6972 = false;
            field_6953.method_3179(ClientState.field_557);
            field_6953.method_1810().method_1826(true);
            var2.setPos(0);
            field_6953.field_2178.method_1903(
                var2 as {
                    g1: () => number;
                    method_226: () => unknown;
                    method_253: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_241: (arg0?: boolean) => unknown;
                    method_231: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_243: (arg0: unknown) => unknown;
                    method_244: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_228: () => unknown;
                    method_230: () => number;
                    method_225: () => unknown;
                    method_229: () => number;
                    method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                field_6957!.field_4300
            );
            if (var2.getPos() !== field_6957!.field_4300) {
                {
                    throw new Error();
                }
            }
            {
                field_6953.field_2255.method_2740().method_3061(field_6953);
            }
            return;
        }
        if (field_7008 === field_6995) {
            if (field_6957!.method_2378() < field_6967) {
                return;
            }
            var2 = field_6957!.method_2379(field_6967) as {
                // 831 obf: bootstrap._jgn
                g1: () => number;

                // 831 obf: bootstrap._jgp
                method_226: () => number;

                // 831 obf: bootstrap._jij
                method_253: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jhn
                method_241: (arg0?: boolean) => string;

                // 831 obf: bootstrap._jgz
                method_231: () => Int64Parts;

                // 831 obf: bootstrap._jgs
                g4: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jhq
                method_243: (arg0: unknown) => string;

                // 831 obf: bootstrap._jhr
                method_244: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jgr
                method_228: () => number;

                // 831 obf: bootstrap._jgx
                method_230: () => number;

                // 831 obf: bootstrap._jgo
                method_225: () => number;

                // 831 obf: bootstrap._jgv
                method_229: () => number;

                // 831 obf: bootstrap._jht
                method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 831 obf: bootstrap._jgt
                g4s: () => number;
            };
            const var41 = (
                class_48 as ((arg0: {
                    field_2118: {
                        // 831 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_3959: { value: unknown };
                            field_2699: { value: { id: number } };
                            field_3594: { value: number };
                            field_2698: { value: { id: number } };
                            field_3841: { value: string };
                            field_3595: { value: unknown };
                            field_3596: { value: unknown };
                            field_3597: { value: string };
                            field_3598: { value: unknown };
                            field_3961: { value: unknown };
                            field_3962: { value: unknown };
                            field_3593: { value: unknown };
                            field_2341: { value: unknown };
                            field_2326: { value: unknown };
                        };
                        // 831 obf: bootstrap._cmd
                        field_2697: {
                            method_3690: () => unknown;
                            method_3688: () => void;
                            method_2076: () =>
                                | { method_3182: () => unknown }
                                | { method_3183: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_336: (arg0: unknown) => unknown };
                            method_3181: () =>
                                { method_3182: () => unknown } | { method_3183: () => unknown } | { getWorldID: () => number };
                            method_3681: () => unknown;
                            method_3677: () => { getWorldID: () => number };
                            method_3680: (arg0: {
                                // 831 obf: bootstrap._ore
                                getWorldID: () => unknown;
                            }) => void;
                            method_2567: () => unknown;
                            method_3588: () => void;
                        };
                        // 831 obf: bootstrap._cms
                        field_3318: { method_3698: () => void; method_3180: () => unknown; method_3069: () => unknown };

                        // 831 obf: bootstrap._ckz
                        method_3179: (arg0: number) => void;
                        // 831 obf: bootstrap._cml
                        field_4053: typeof AccountCreationManager;

                        // 831 obf: bootstrap._cky
                        getMainState: () => number;
                        // 831 obf: bootstrap._cpb
                        field_3196: typeof ClientWatch;
                        // 831 obf: bootstrap._bh
                        field_936: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 831 obf: bootstrap._clk
                        method_2743: () => { field_1880: { getValue: () => unknown } } | { method_1421: () => unknown };

                        // 831 obf: bootstrap._ckt
                        method_3571: () => {
                            method_3176: (arg0: {
                                method_212: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_214: (arg0: unknown) => unknown;
                                method_210: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_221: (arg0: unknown) => unknown;
                                method_215: (arg0: unknown) => unknown;
                                method_252: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 831 obf: bootstrap._cll
                        method_3184: () => { serialize: () => unknown };

                        // 831 obf: bootstrap._ckw
                        method_3978: () => unknown;
                        // 831 obf: bootstrap._cjn
                        field_3591: { method_3922: (arg0: boolean) => void };
                        // 831 obf: bootstrap._il
                        field_1946: {
                            method_3876: () => {
                                method_3296: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 831 obf: bootstrap._bxs
                        field_2119: { method_3608: () => { method_3878: () => { setVarValue: unknown } }; method_1607: () => number };

                        // 831 obf: bootstrap._clb
                        method_1810: () => { method_1826: (arg0: boolean) => void };
                        // 831 obf: bootstrap._cnv
                        field_2178: {
                            method_1903: (
                                arg0: {
                                    g1: () => number;
                                    method_226: () => unknown;
                                    method_253: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_241: (arg0?: boolean) => unknown;
                                    method_231: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_243: (arg0: unknown) => unknown;
                                    method_244: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_228: () => unknown;
                                    method_230: () => number;
                                    method_225: () => unknown;
                                    method_229: () => number;
                                    method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 831 obf: bootstrap._coy
                        field_2255: typeof MainLogicManager;

                        // 831 obf: bootstrap._clc
                        method_3185: (arg0: {
                            method_3124: (arg0: number) => void;
                            method_3126: (arg0: number) => void;
                            method_3129: (arg0: boolean) => void;
                            method_3135: (arg0: boolean) => void;
                            method_3137: (arg0: boolean) => void;
                            method_3157: (arg0: unknown) => void;
                            method_3144: (arg0: boolean) => void;
                            method_3131: (arg0: unknown) => void;
                            method_3170: (arg0: number) => void;
                            method_3168: (arg0: unknown) => void;
                            method_3148: (arg0: Int64Parts) => void;
                            method_3146: (arg0: boolean) => void;
                            method_3154: (arg0: number) => void;
                            method_3156: (arg0: number) => void;
                            method_3139: (arg0: unknown) => void;
                            method_3141: (arg0: unknown) => void;
                            method_3161: (arg0: unknown) => void;
                            method_3162: (arg0: number) => void;
                            method_3143: (arg0: number) => void;
                            method_3150: (arg0: unknown) => void;
                            method_3152: (arg0: unknown) => void;
                            method_3133: (arg0: boolean) => void;
                            method_1741: (arg0: unknown) => void;
                            method_3167: (arg0: number) => void;
                            method_3165: (arg0: number) => void;
                            method_1870: () => number;
                            method_3128: () => boolean;
                            method_3136: () => unknown;
                            method_2753: () => boolean;
                        }) => void;

                        // 831 obf: bootstrap._clj
                        method_3979: (arg0: { method_3805: (arg0: boolean) => void; method_3808: (arg0: boolean) => void }) => void;
                        // 831 obf: bootstrap._cmv
                        field_2325: typeof ChatHistory;
                        // 831 obf: bootstrap._cnf
                        field_2815: typeof FriendChatManager;
                        // 831 obf: bootstrap._cmz
                        field_4143: typeof ClanManager;
                        // 831 obf: bootstrap._cnc
                        field_2816: typeof PlayerGroupManager;
                        // 831 obf: bootstrap._bi
                        js5ResourceProvider: { method_669: (arg0: unknown) => unknown };
                    };
                }) => class_48) &
                    typeof class_48
            )({
                field_2118: field_6953
            });
            (field_6953.method_3185 as ((arg0: typeof var41) => void) & typeof field_6953.method_3185)(var41);
            const var42 = (
                class_106 as ((arg0: {
                    field_2118: {
                        // 831 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_3959: { value: unknown };
                            field_2699: { value: { id: number } };
                            field_3594: { value: number };
                            field_2698: { value: { id: number } };
                            field_3841: { value: string };
                            field_3595: { value: unknown };
                            field_3596: { value: unknown };
                            field_3597: { value: string };
                            field_3598: { value: unknown };
                            field_3961: { value: unknown };
                            field_3962: { value: unknown };
                            field_3593: { value: unknown };
                            field_2341: { value: unknown };
                            field_2326: { value: unknown };
                        };
                        // 831 obf: bootstrap._cmd
                        field_2697: {
                            method_3690: () => unknown;
                            method_3688: () => void;
                            method_2076: () =>
                                | { method_3182: () => unknown }
                                | { method_3183: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_336: (arg0: unknown) => unknown };
                            method_3181: () =>
                                { method_3182: () => unknown } | { method_3183: () => unknown } | { getWorldID: () => number };
                            method_3681: () => unknown;
                            method_3677: () => { getWorldID: () => number };
                            method_3680: (arg0: {
                                // 831 obf: bootstrap._ore
                                getWorldID: () => unknown;
                            }) => void;
                            method_2567: () => unknown;
                            method_3588: () => void;
                        };
                        // 831 obf: bootstrap._cms
                        field_3318: { method_3698: () => void; method_3180: () => unknown; method_3069: () => unknown };

                        // 831 obf: bootstrap._ckz
                        method_3179: (arg0: number) => void;
                        // 831 obf: bootstrap._cml
                        field_4053: typeof AccountCreationManager;

                        // 831 obf: bootstrap._cky
                        getMainState: () => number;
                        // 831 obf: bootstrap._cpb
                        field_3196: typeof ClientWatch;
                        // 831 obf: bootstrap._bh
                        field_936: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 831 obf: bootstrap._clk
                        method_2743: () => { field_1880: { getValue: () => unknown } } | { method_1421: () => unknown };

                        // 831 obf: bootstrap._ckt
                        method_3571: () => {
                            method_3176: (arg0: {
                                method_212: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_214: (arg0: unknown) => unknown;
                                method_210: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_221: (arg0: unknown) => unknown;
                                method_215: (arg0: unknown) => unknown;
                                method_252: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 831 obf: bootstrap._cll
                        method_3184: () => { serialize: () => unknown };

                        // 831 obf: bootstrap._ckw
                        method_3978: () => unknown;
                        // 831 obf: bootstrap._cjn
                        field_3591: { method_3922: (arg0: boolean) => void };
                        // 831 obf: bootstrap._il
                        field_1946: {
                            method_3876: () => {
                                method_3296: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 831 obf: bootstrap._bxs
                        field_2119: { method_3608: () => { method_3878: () => { setVarValue: unknown } }; method_1607: () => number };

                        // 831 obf: bootstrap._clb
                        method_1810: () => { method_1826: (arg0: boolean) => void };
                        // 831 obf: bootstrap._cnv
                        field_2178: {
                            method_1903: (
                                arg0: {
                                    g1: () => number;
                                    method_226: () => unknown;
                                    method_253: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_241: (arg0?: boolean) => unknown;
                                    method_231: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_243: (arg0: unknown) => unknown;
                                    method_244: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_228: () => unknown;
                                    method_230: () => number;
                                    method_225: () => unknown;
                                    method_229: () => number;
                                    method_245: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 831 obf: bootstrap._coy
                        field_2255: typeof MainLogicManager;

                        // 831 obf: bootstrap._clc
                        method_3185: (arg0: {
                            method_3124: (arg0: number) => void;
                            method_3126: (arg0: number) => void;
                            method_3129: (arg0: boolean) => void;
                            method_3135: (arg0: boolean) => void;
                            method_3137: (arg0: boolean) => void;
                            method_3157: (arg0: unknown) => void;
                            method_3144: (arg0: boolean) => void;
                            method_3131: (arg0: unknown) => void;
                            method_3170: (arg0: number) => void;
                            method_3168: (arg0: unknown) => void;
                            method_3148: (arg0: Int64Parts) => void;
                            method_3146: (arg0: boolean) => void;
                            method_3154: (arg0: number) => void;
                            method_3156: (arg0: number) => void;
                            method_3139: (arg0: unknown) => void;
                            method_3141: (arg0: unknown) => void;
                            method_3161: (arg0: unknown) => void;
                            method_3162: (arg0: number) => void;
                            method_3143: (arg0: number) => void;
                            method_3150: (arg0: unknown) => void;
                            method_3152: (arg0: unknown) => void;
                            method_3133: (arg0: boolean) => void;
                            method_1741: (arg0: unknown) => void;
                            method_3167: (arg0: number) => void;
                            method_3165: (arg0: number) => void;
                            method_1870: () => number;
                            method_3128: () => boolean;
                            method_3136: () => unknown;
                            method_2753: () => boolean;
                        }) => void;

                        // 831 obf: bootstrap._clj
                        method_3979: (arg0: { method_3805: (arg0: boolean) => void; method_3808: (arg0: boolean) => void }) => void;
                        // 831 obf: bootstrap._cmv
                        field_2325: typeof ChatHistory;
                        // 831 obf: bootstrap._cnf
                        field_2815: typeof FriendChatManager;
                        // 831 obf: bootstrap._cmz
                        field_4143: typeof ClanManager;
                        // 831 obf: bootstrap._cnc
                        field_2816: typeof PlayerGroupManager;
                        // 831 obf: bootstrap._bi
                        js5ResourceProvider: { method_669: (arg0: unknown) => unknown };
                    };
                }) => class_106) &
                    typeof class_106
            )({
                field_2118: field_6953
            });
            if (field_6956 === field_6955) {
                method_5248(var2);
                var41.method_3124(var2.g1());
                var41.method_3126(var2.g1());
                var41.method_3129(var2.g1() === 1);
                var41.method_3135(var2.g1() === 1);
                var41.method_3137(var2.g1() === 1);
                var42.method_3805(var2.g1() === 1);
                var41.method_3157(var2.method_226());
                var41.method_3144(var2.g1() === 1);
                var41.method_3131(var2.method_228());
                var42.method_3808(var2.g1() === 1);
                field_6953.clientParameters.field_2341.value = var2.method_241();
                var41.method_3170(var2.method_230() - Date.now());
            } else {
                method_5248(var2);
                var41.method_3124(var2.g1());
                var41.method_3126(var2.g1());
                var41.method_3129(var2.g1() === 1);
                var41.method_3131(var2.method_228());
                var41.method_3168(var2.method_225());
                var41.method_3135(var2.g1() === 1);
                var41.method_3137(var2.g1() === 1);
                const var43 = var2.method_231();
                var41.method_3148(var43);
                var41.method_3170(timeUntilExpiry(var43, Date.now()) - var2.method_229());
                const var44 = var2.g1();
                var41.method_3144((var44 & 1) != 0);
                var41.method_3146((var44 & 2) != 0);
                var41.method_3154(var2.g4());
                var41.method_3156(var2.g4());
                var41.method_3139(var2.method_226());
                var41.method_3141(var2.method_226());
                var41.method_3161(var2.method_226());
                var41.method_3162(var2.g4());
                var41.method_3143(var2.g1());
                var41.method_3150(var2.method_226());
                var41.method_3152(var2.method_226());
                var41.method_3133(var2.g1() === 1);
                var41.method_1741(var2.method_241(true));
                var41.method_3167(var2.g1());
                var41.method_3165(var2.g4());
                let var45 = var2.method_226();
                if (var45 === 65535) {
                    var45 = -1;
                }
                const var46 = var2.method_241(true);
                const var47 = field_6953.clientParameters.field_2326.value;
                const var48: {
                    // 831 obf: bootstrap._ore
                    getWorldID: () => number;
                } = new class_21({
                    worldId: var45,
                    field_4061: var46,
                    method_3673: false
                });
                field_6953.field_2697.method_3680(var48);
                if (var47 !== ModeWhere.field_361 && (var47 !== ModeWhere.field_365 || var41.method_1870() < 2)) {
                    if ((field_6953.field_2697.method_2076() as (| { method_3182: () => unknown } | { method_3183: () => unknown } | { getWorldID: () => unknown } | { method_336: (arg0: unknown) => unknown }) & { method_336: (arg0: unknown) => unknown }).method_336(field_6953.field_2697.method_2567())) {
                        field_6953.field_2697.method_3588();
                    }
                }
            }
            field_6953.method_3979(var42);
            if ((var41.method_3128() && !var41.method_3136()) || var41.method_2753()) {
                try {
                    (globalThis as typeof globalThis & { zap: () => void }).zap();
                } catch ($ex_2) {}
            } else {
                try {
                    (globalThis as typeof globalThis & { unzap: () => void }).unzap();
                } catch ($ex_3) {}
            }
            if (field_6953.clientParameters.field_2326.value === ModeWhere.field_368) {
                JavascriptFunction.method_88(JavascriptFunction.field_490);
            }
            field_6957!.setTimeout(0);
            field_6970 = field_6953.field_2119.method_1607();
            field_6953.field_2325.method_154();
            field_6953.field_2815.method_154();
            field_6953.field_4143.method_154();
            field_6953.field_2816.method_154();
            {
                field_6953.field_2255.method_2734().method_3058(true);
            }
            if (field_6956 === field_6955) {
                field_7008 = field_6974;
                method_5243(LoginReply.field_3982);
                field_6953.method_3179(ClientState.field_557);
                return;
            } else {
                field_7008 = field_6974;
                method_5243(LoginReply.field_3982);
                field_6953.method_3179(ClientState.field_555);
                return;
            }
        }
    }
}

// 831 obf: bootstrap.yd.D
method_5245 = () => {
    const var1 = new Packet(518);
    field_6959 = new Array<number>(4);
    field_6959[0] = Math.floor(Math.random() * 99999999);
    field_6959[1] = Math.floor(Math.random() * 99999999);
    field_6959[2] = Math.floor(Math.random() * 99999999);
    field_6959[3] = Math.floor(Math.random() * 99999999);
    var1.method_210(10);
    var1.method_214(field_6959[0]);
    var1.method_214(field_6959[1]);
    var1.method_214(field_6959[2]);
    var1.method_214(field_6959[3]);
    return var1;
};

// 831 obf: bootstrap.yd.aV
method_5246 = () => {
    const var1 = method_5245();
    let var2: number;
    if (field_7011 !== -1) {
        var2 = field_7011;
    } else if (field_7012.high === -1) {
        var2 = StringTools.method_44(field_6960);
    } else {
        var2 = field_7012.high;
    }

    field_6964 = var2;
    method_5247(var1, var2);
    var1.method_221(field_6961);
    var1.method_215(field_7016);
    var1.method_215(field_7017);
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return var1;
};

// 831 obf: bootstrap.yd.Z
method_5247 = (arg0: Packet, arg1: number): void => {
    let var1: number | undefined = undefined;

    let var2: number;
    const var3 = LocalStoragePath.method_61('totp');
    if (field_6962 !== undefined && field_6962.length === 6) {
        if (field_6963) {
            var2 = LoginState.field_3898;
        } else {
            var2 = LoginState.field_3900;
        }
    } else if (localStorage[var3 + '' + arg1] !== undefined) {
        var2 = LoginState.field_3897;
    } else {
        var2 = LoginState.field_3899;
    }

    arg0.method_210(var2);
    const selector = var2;
    if (selector === LoginState.field_3897) {
        var1 = parseInt(localStorage[var3 + '' + arg1]);
        arg0.method_214(var1);
    } else if (selector === LoginState.field_3898 || selector === LoginState.field_3900) {
        arg0.method_213(parseInt(field_6962));
        arg0.setPos(arg0.getPos() + 1);
    } else if (selector === LoginState.field_3899) {
        arg0.setPos(arg0.getPos() + 4);
    }
};

// 831 obf: bootstrap.yd.aD
method_5248 = (arg0): void => {
    const var1 = arg0.g1() === 1;
    if (var1) {
        let var2 = 0;
        const var3 = new ArrayBuffer(4);
        arg0.method_245(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        arg0.pArrayBuffer(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        var2 = arg0.g4s();
        const var4 = LocalStoragePath.method_61('totp');
        localStorage[var4 + '' + field_6964] = var2;
    }
};

// 831 obf: bootstrap.yd.aG
method_5249 = (): boolean => {
    let var1 = true;
    {
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1058) === null) {
            var1 = false;
        }
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1059) === null) {
            var1 = false;
        }
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1060) === null) {
        var1 = false;
    }
    {
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1061) === null) {
            var1 = false;
        }
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1062) === null) {
            var1 = false;
        }
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1063) === null) {
            var1 = false;
        }
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.JS5_SPRITES) === null) {
            var1 = false;
        }
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1064) === null) {
            var1 = false;
        }
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1066) === null) {
        var1 = false;
    }
    {
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1067) === null) {
            var1 = false;
        }
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1069) === null) {
        var1 = false;
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1070) === null) {
        var1 = false;
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1071) === null) {
        var1 = false;
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1072) === null) {
        var1 = false;
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1073) === null) {
        var1 = false;
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1074) === null) {
        var1 = false;
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1075) === null) {
        var1 = false;
    }
    {
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1076) === null) {
            var1 = false;
        }
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1079) === null) {
            var1 = false;
        }
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1080) === null) {
            var1 = false;
        }
    }
    if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1081) === null) {
        var1 = false;
    }
    {
        if (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1082) === null) {
            var1 = false;
        }
    }
    return var1;
};

// 831 obf: bootstrap.yd.k
method_5250 = (arg0): void => {
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1058) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1059) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1060) as { method_1250: () => unknown }).method_1250());
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1061) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1062) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1063) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214(
        true
            ? (
                  field_6953.js5ResourceProvider.method_669(Js5Archive.JS5_SPRITES) as {
                      method_1250: () => unknown;
                  }
              ).method_1250()
            : {}
    );
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1064) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214(0);
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1066) as { method_1250: () => unknown }).method_1250());
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1067) as { method_1250: () => unknown }).method_1250() : {}
    );
    if (!class_100.field_4064) {
        arg0.method_214(0);
    }
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1069) as { method_1250: () => unknown }).method_1250());
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1070) as { method_1250: () => unknown }).method_1250());
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1071) as { method_1250: () => unknown }).method_1250());
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1072) as { method_1250: () => unknown }).method_1250());
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1073) as { method_1250: () => unknown }).method_1250());
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1074) as { method_1250: () => unknown }).method_1250());
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1075) as { method_1250: () => unknown }).method_1250());
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1076) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214(0);
    arg0.method_214(0);
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1079) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1080) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214((field_6953.js5ResourceProvider.method_669(Js5Archive.field_1081) as { method_1250: () => unknown }).method_1250());
    arg0.method_214(
        true ? (field_6953.js5ResourceProvider.method_669(Js5Archive.field_1082) as { method_1250: () => unknown }).method_1250() : {}
    );
    arg0.method_214(0);
    arg0.method_214(0);
    arg0.method_214(0);
    arg0.method_214(0);
    arg0.method_214(0);
};
