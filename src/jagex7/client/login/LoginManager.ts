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
import { class_9 } from '../../unidentified/class_9';
import { class_58 } from '../../unidentified/class_58';
import { class_94 } from '../../unidentified/class_94';
import { class_53 } from '../../unidentified/class_53';
import { ClientState } from '../ClientState';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { JavascriptFunction } from '../web/JavascriptFunction';
import { LoginReply } from './LoginReply';
import { LoginState } from './LoginState';

// 822 obf: bootstrap.bnv.a4
let method_5365: () => void;
// 822 obf: bootstrap.bnv.aY
let method_5366: (arg0: boolean) => void;
// 822 obf: bootstrap.bnv.ae
let method_5367: (arg0: boolean, arg1: string, arg2: boolean) => void;
// 822 obf: bootstrap.bnv.aS
let method_5368: (
    arg0: number,
    arg1: {
        // 822 obf: bootstrap._dzk
        method_3139: () => void;

        // 822 obf: bootstrap._dyv
        method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

        // 822 obf: bootstrap._dyy
        method_2174: () => unknown;

        // 822 obf: bootstrap._dzq
        method_3142: () => void;

        // 822 obf: bootstrap._dzo
        method_2088: (arg0: {
            packet: {
                method_118: (arg0: unknown) => void;
                getPos: () => unknown;
                method_120: (arg0: unknown) => void;
                method_119: (arg0: unknown) => void;
                pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                setPos: (arg0: number) => void;
                method_825: (arg0: unknown) => void;
                method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
            };
        }) => void;

        // 822 obf: bootstrap._dzp
        method_3141: () => void;

        // 822 obf: bootstrap._dzb
        method_3136: () => number;

        // 822 obf: bootstrap._dzd
        method_3137: (arg0: number) => unknown;

        // 822 obf: bootstrap._dyw
        method_3134: (arg0: unknown, arg1: unknown) => void;
        // 822 obf: bootstrap._lga
        field_4245: number;

        // 822 obf: bootstrap._dzn
        method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

        // 822 obf: bootstrap.setTimeout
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
// 822 obf: bootstrap.bnv.ag
let method_5369: (arg0: number) => void;
// 822 obf: bootstrap.bnv.aF
let method_5370: () => void;
// 822 obf: bootstrap.bnv.A
let method_5371: () => Packet;
// 822 obf: bootstrap.bnv.aQ
let method_5372: () => Packet;
// 822 obf: bootstrap.bnv.W
let method_5373: (arg0: Packet, arg1: number) => void;
// 822 obf: bootstrap.bnv.aA
let method_5374: (arg0: {
    g1: () => number;
    method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    setPos: (arg0: number) => void;
    getPos: () => number;
    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    g4s: () => number;
}) => void;
// 822 obf: bootstrap.bnv.aD
let method_5375: () => boolean;
// 822 obf: bootstrap.bnv.j
let method_5376: (arg0: {
    // 822 obf: bootstrap._izy
    method_120: (arg0: unknown) => void;
}) => void;

// 822 mapped synthetic binding
const timeUntilExpiry = (value: Int64Parts, now: number) => +value - now;

// 822 obf: bootstrap.bnv.an
let field_6942: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: {
        field_2751: { value: unknown };
        field_2564: { value: { id: number } };
        field_2565: { value: number };
        field_2563: { value: { id: number } };
        field_2562: { value: string };
        field_2752: { value: unknown };
        field_2753: { value: unknown };
        field_2763: { value: string };
        field_2754: { value: unknown };
        field_2758: { value: unknown };
        field_2759: { value: unknown };
        field_2760: { value: unknown };
        field_2757: { value: unknown };
        field_1821: { value: unknown };
    };
    // 822 obf: bootstrap._clf
    field_3415: {
        method_2112: () => unknown;
        method_2110: () => void;
        method_2090: () =>
            | { method_2080: () => unknown }
            | { method_2083: () => unknown }
            | { getWorldID: () => unknown }
            | { method_1124: (arg0: unknown) => unknown };
        method_2089: () => { method_2080: () => unknown } | { method_2083: () => unknown } | { getWorldID: () => number };
        method_2096: () => unknown;
        method_2091: () => { getWorldID: () => number };
        method_2095: (arg0: {
            // 822 obf: bootstrap._okr
            getWorldID: () => unknown;
        }) => void;
        method_2092: () => unknown;
        method_2103: () => void;
    };
    // 822 obf: bootstrap._clv
    field_2356: { method_2175: () => void; method_2086: () => unknown; method_2173: () => unknown };

    // 822 obf: bootstrap._ckc
    method_3022: (arg0: number) => void;
    // 822 obf: bootstrap._cln
    field_3363: typeof AccountCreationManager;

    // 822 obf: bootstrap._ckb
    getMainState: () => number;
    // 822 obf: bootstrap._cog
    field_2876: typeof ClientWatch;
    // 822 obf: bootstrap._bi
    field_236: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

    // 822 obf: bootstrap._ckr
    method_2034: () => { field_1028: { getValue: () => unknown } } | { method_1026: () => unknown };

    // 822 obf: bootstrap._cjx
    method_3405: () => {
        method_3043: (arg0: {
            method_118: (arg0: unknown) => unknown;
            getPos: () => unknown;
            method_120: (arg0: unknown) => unknown;
            method_119: (arg0: unknown) => unknown;
            pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            setPos: (arg0: unknown) => unknown;
            method_825: (arg0: unknown) => unknown;
            method_820: (arg0: unknown) => unknown;
            method_851: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        }) => void;
    };

    // 822 obf: bootstrap._ckt
    method_3870: () => { serialize: () => unknown };

    // 822 obf: bootstrap._cjz
    method_4031: () => unknown;
    // 822 obf: bootstrap._cik
    field_2578: { method_3372: (arg0: boolean) => void };
    // 822 obf: bootstrap._ir
    field_1488: {
        method_2982: () => { method_3244: (arg0: Packet | undefined) => { id: number; value: unknown }; list: (arg0: number) => unknown };
    };
    // 822 obf: bootstrap._bwx
    field_1612: { method_3031: () => { method_2985: () => { method_1699: unknown } }; method_1681: () => number };

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1825: (arg0: boolean) => void };
    // 822 obf: bootstrap._cnc
    field_1592: {
        method_3376: (
            arg0: {
                g1: () => number;
                method_116: () => unknown;
                method_852: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                method_841: (arg0?: boolean) => unknown;
                method_832: () => Int64Parts;
                g4: () => number;
                setPos: (arg0: number) => void;
                method_843: (arg0: unknown) => unknown;
                method_584: (arg0: unknown, arg1: number, arg2: number) => void;
                getPos: () => number;
                method_829: () => unknown;
                method_831: () => number;
                method_131: () => unknown;
                method_830: () => number;
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                g4s: () => number;
            },
            arg1: number
        ) => void;
    };
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;

    // 822 obf: bootstrap._ckg
    method_3871: (arg0: {
        method_1881: (arg0: number) => void;
        method_1883: (arg0: number) => void;
        method_1886: (arg0: boolean) => void;
        method_1892: (arg0: boolean) => void;
        method_1894: (arg0: boolean) => void;
        method_1915: (arg0: unknown) => void;
        method_1902: (arg0: boolean) => void;
        method_1888: (arg0: unknown) => void;
        method_1929: (arg0: number) => void;
        method_1927: (arg0: unknown) => void;
        method_1906: (arg0: Int64Parts) => void;
        method_1904: (arg0: boolean) => void;
        method_1912: (arg0: number) => void;
        method_1914: (arg0: number) => void;
        method_1896: (arg0: unknown) => void;
        method_1898: (arg0: unknown) => void;
        method_1919: (arg0: unknown) => void;
        method_1920: (arg0: number) => void;
        method_1900: (arg0: number) => void;
        method_1908: (arg0: unknown) => void;
        method_1910: (arg0: unknown) => void;
        method_1890: (arg0: boolean) => void;
        method_1740: (arg0: unknown) => void;
        method_1925: (arg0: number) => void;
        method_1923: (arg0: number) => void;
        method_1855: () => number;
        method_1885: () => boolean;
        method_1893: () => unknown;
        method_1901: () => boolean;
    }) => void;

    // 822 obf: bootstrap._ckp
    method_4032: (arg0: { method_2663: (arg0: boolean) => void; method_2666: (arg0: boolean) => void }) => void;
    // 822 obf: bootstrap._cly
    field_1820: typeof ChatHistory;
    // 822 obf: bootstrap._cml
    field_3504: typeof FriendChatManager;
    // 822 obf: bootstrap._cme
    field_3505: typeof ClanManager;
    // 822 obf: bootstrap._cmh
    field_3507: typeof PlayerGroupManager;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: { method_146: (arg0: unknown) => unknown };
};
// 822 obf: bootstrap.bnv.a5
const field_6943 = 100;
// 822 obf: bootstrap.bnv.Y
const field_6944 = 200;
// 822 obf: bootstrap.bnv.ad
let field_6945 = -1;
// 822 obf: bootstrap.bnv.u
let field_6946: {
    // 822 obf: bootstrap._dzk
    method_3139: () => void;

    // 822 obf: bootstrap._dyv
    method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 822 obf: bootstrap._dyy
    method_2174: () => unknown;

    // 822 obf: bootstrap._dzq
    method_3142: () => void;

    // 822 obf: bootstrap._dzo
    method_2088: (arg0: {
        packet: {
            method_118: (arg0: unknown) => void;
            getPos: () => unknown;
            method_120: (arg0: unknown) => void;
            method_119: (arg0: unknown) => void;
            pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
            setPos: (arg0: number) => void;
            method_825: (arg0: unknown) => void;
            method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
            method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
        };
    }) => void;

    // 822 obf: bootstrap._dzp
    method_3141: () => void;

    // 822 obf: bootstrap._dzb
    method_3136: () => number;

    // 822 obf: bootstrap._dzd
    method_3137: (arg0: number) => unknown;

    // 822 obf: bootstrap._dyw
    method_3134: (arg0: unknown, arg1: unknown) => void;
    // 822 obf: bootstrap._lga
    field_4245: number;

    // 822 obf: bootstrap._dzn
    method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

    // 822 obf: bootstrap.setTimeout
    setTimeout: (arg0: number) => void;
} | null = null;
// 822 obf: bootstrap.bnv.T
let field_6947 = false;
// 822 obf: bootstrap.bnv.aC
let field_6948: number[] | null = null;
// 822 obf: bootstrap.bnv.bc
let field_6949 = '';
let field_6950 = '';
// 822 obf: bootstrap.bnv.i
let field_6951 = '';
// 822 obf: bootstrap.bnv.ab
let field_6952 = true;
// 822 obf: bootstrap.bnv.a3
let field_6953 = 0;
// 822 obf: bootstrap.bnv.m
let field_6954 = 0;
// 822 obf: bootstrap.bnv.au
let field_6955 = 0;
// 822 obf: bootstrap.bnv.X
let field_6956: number;
// 822 obf: bootstrap.bnv.at
let field_6957: number;
// 822 obf: bootstrap.bnv.aW
let field_6958: number;
// 822 obf: bootstrap.bnv.ap
let field_6959 = 0;
// 822 obf: bootstrap.bnv.aj
let field_6960 = 0;

// 822 obf: bootstrap.bnv.aB
let field_6961 = false;
// 822 obf: bootstrap.bnv.V
const field_6962 = 4;
// 822 obf: bootstrap.bnv.av
const field_6963 = 0;
// 822 obf: bootstrap.bnv.O
const field_6964 = 10;
// 822 obf: bootstrap.bnv.o
const field_6965 = 15;
// 822 obf: bootstrap.bnv.aO
const field_6966 = 30;
// 822 obf: bootstrap.bnv.R
const field_6967 = 40;
// 822 obf: bootstrap.bnv.b
const field_6968 = 50;
// 822 obf: bootstrap.bnv.aG
const field_6969 = 60;
// 822 obf: bootstrap.bnv.C
const field_6970 = 70;
// 822 obf: bootstrap.bnv.x
const field_6971 = 80;
// 822 obf: bootstrap.bnv.bb
const field_6972 = 90;
// 822 obf: bootstrap.bnv.U
const field_6973 = 92;
// 822 obf: bootstrap.bnv.n
const field_6974 = 94;
// 822 obf: bootstrap.bnv.aT
const field_6975 = 96;
// 822 obf: bootstrap.bnv.y
const field_6976 = 100;
// 822 obf: bootstrap.bnv.t
const field_6977 = 110;
// 822 obf: bootstrap.bnv.ay
const field_6978 = 120;
// 822 obf: bootstrap.bnv.aK
const field_6979 = 130;
// 822 obf: bootstrap.bnv.P
const field_6980 = 132;
// 822 obf: bootstrap.bnv.az
const field_6981 = 134;
// 822 obf: bootstrap.bnv.ac
const field_6982 = 136;
// 822 obf: bootstrap.bnv.Q
const field_6983 = 140;
// 822 obf: bootstrap.bnv.af
const field_6984 = 150;
// 822 obf: bootstrap.bnv.a2
const field_6985 = 160;
// 822 obf: bootstrap.bnv.G
const field_6986 = 170;
// 822 obf: bootstrap.bnv.D
const field_6987 = 180;
// 822 obf: bootstrap.bnv.am
const field_6988 = 190;
// 822 obf: bootstrap.bnv.ai
const field_6989 = 200;
// 822 obf: bootstrap.bnv.bh
const field_6990 = 210;
// 822 obf: bootstrap.bnv.aZ
const field_6991 = 220;
// 822 obf: bootstrap.bnv.J
const field_6992 = 230;
// 822 obf: bootstrap.bnv.aM
const field_6993 = 240;
// 822 obf: bootstrap.bnv.I
const field_6994 = 250;
// 822 obf: bootstrap.bnv.aw
const field_6995 = 260;
// 822 obf: bootstrap.bnv.r
const field_6996 = 270;
// 822 obf: bootstrap.bnv.M
let field_6997 = field_6963;
// 822 obf: bootstrap.bnv.ak
const field_6998 = 1e3;
// 822 obf: bootstrap.bnv.Z
let field_6999 = false;
// 822 obf: bootstrap.bnv.aa
let field_7000 = -1;
// 822 obf: bootstrap.bnv.aE
let field_7001 = {
    // 822 obf: bootstrap.bnv._hri
    high: -1,
    // 822 obf: bootstrap.bnv._hrk
    low: 0
};
// 822 obf: bootstrap.bnv.aV
let field_7002: number;
// 822 obf: bootstrap.bnv.aU
let field_7003:
    | {
          // 822 obf: bootstrap.buffer
          buffer: unknown;
      }
    | undefined = undefined;

// 822 obf: bootstrap.bnv.ax
let field_7005 = {
    // 822 obf: bootstrap.bnv._hri
    high: 0,
    // 822 obf: bootstrap.bnv._hrk
    low: 0
};
// 822 obf: bootstrap.bnv.K
const field_7006 = {
    // 822 obf: bootstrap.bnv._hri
    high: 0,
    // 822 obf: bootstrap.bnv._hrk
    low: Math.floor(Math.random() * 99999999)
};
// 822 obf: bootstrap.bnv.S
let field_7007: number = LoginReply.field_3862;

// 822 obf: bootstrap.bnv.H
const method_5377 = (): number => {
    return field_7007;
};

// 822 obf: bootstrap.bnv.ah
let field_7008 = 0;

// 822 obf: bootstrap.bnv.c
let field_7009 = -1;

// 822 obf: bootstrap.bnv.E
const method_5378 = (): number => {
    return field_7009;
};

// 822 obf: bootstrap.bnv.v
let field_7010 = -1;

// 822 obf: bootstrap.bnv.z
const method_5379 = (): number => {
    return field_7010;
};

// 822 obf: bootstrap.bnv.al
let field_7011 = 0;

// 822 obf: bootstrap.bnv.aN
let field_7012 = false;

// 822 obf: bootstrap.bnv.F
let field_7013: number;
// 822 obf: bootstrap.bnv.B
let field_7014: number;
// 822 obf: bootstrap.bnv.ar
let field_7015: unknown;
// 822 obf: bootstrap.bnv.N
let field_7016: Packet | undefined = undefined;
// 822 obf: bootstrap.bnv.L
let field_7017: number = LoginReply.field_3862;

// 822 obf: bootstrap.bnv.aL
let field_7018: number = LoginReply.field_3862;

// 822 obf: bootstrap.bnv.s
const method_5380 = (arg0: number): void => {
    field_7018 = arg0;
};

// 822 obf: bootstrap.bnv.aq
let field_7019 = -1;

// 822 obf: bootstrap.bnv.q
const method_5381 = (arg0: number): void => {
    field_7019 = arg0;
};

// 822 obf: bootstrap.bnv.h
let field_7020 = -1;

// 822 obf: bootstrap.bnv.e
const method_5382 = (arg0: number): void => {
    field_7020 = arg0;
};

// 822 obf: bootstrap.bnv.d
const method_5383 = (): boolean => {
    return field_6997 !== field_6963;
};

// 822 obf: bootstrap.bnv.aJ
const method_5384 = (): boolean => {
    if (method_5383()) {
        return false;
    }
    if (field_6942.field_3363.method_3872().id > 0) {
        return false;
    }
    if (field_6942.getMainState() === ClientState.field_3250 && !field_6961) {
        return false;
    }
    return true;
};

// 822 obf: bootstrap.bnv.a
const method_5385 = (): void => {
    field_6997 = field_6963;
    field_7007 = LoginReply.field_3862;
    field_7017 = LoginReply.field_3862;
};

// 822 obf: bootstrap.bnv.aI
const method_5386 = (): void => {
    if (field_7003 !== undefined) {
        const var1 = new Int32Array(field_7003.buffer as Iterable<number>);
        field_7001.high = var1[0];
        field_7001.low = var1[1];
        field_7005.high = var1[2];
        field_7005.low = var1[3];
    }
};

// 822 obf: bootstrap.bnv.k
const method_5387 = (): void => {
    field_7001.high = -1;
    field_7001.low = 0;
    field_7005.high = 0;
    field_7005.low = 0;
    field_7000 = -1;
};

// 822 obf: bootstrap.bnv.a4
method_5365 = () => {
    field_6961 = true;
    if (!method_5384()) {
        field_6961 = false;
        return;
    }
    method_5367(field_6961, '', false);
};

// 822 obf: bootstrap.bnv.aY
method_5366 = (arg0: boolean): void => {
    method_5385();
    if (arg0) {
        field_6942.method_3022(ClientState.field_959);
        (field_6942.field_2356.method_2173() as { method_3139: () => void }).method_3139();
        method_5368(
            field_6943,
            field_6942.field_2356.method_2086() as {
                // 822 obf: bootstrap._dzk
                method_3139: () => void;

                // 822 obf: bootstrap._dyv
                method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 822 obf: bootstrap._dyy
                method_2174: () => unknown;

                // 822 obf: bootstrap._dzq
                method_3142: () => void;

                // 822 obf: bootstrap._dzo
                method_2088: (arg0: {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 822 obf: bootstrap._dzp
                method_3141: () => void;

                // 822 obf: bootstrap._dzb
                method_3136: () => number;

                // 822 obf: bootstrap._dzd
                method_3137: (arg0: number) => unknown;

                // 822 obf: bootstrap._dyw
                method_3134: (arg0: unknown, arg1: unknown) => void;
                // 822 obf: bootstrap._lga
                field_4245: number;

                // 822 obf: bootstrap._dzn
                method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

                // 822 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            field_6949,
            field_6950,
            '',
            false,
            false,
            false,
            false,
            field_7001
        );
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex) {}
    } else {
        field_6942.method_3022(ClientState.LOGINSCREEN);
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex_2) {}
    }
};

// 822 obf: bootstrap.bnv.ae
method_5367 = (arg0: boolean, arg1: string, arg2: boolean) => {
    if (field_7003 !== undefined) {
        method_5386();
        method_5368(
            field_6944,
            field_6942.field_2356.method_2173() as {
                // 822 obf: bootstrap._dzk
                method_3139: () => void;

                // 822 obf: bootstrap._dyv
                method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 822 obf: bootstrap._dyy
                method_2174: () => unknown;

                // 822 obf: bootstrap._dzq
                method_3142: () => void;

                // 822 obf: bootstrap._dzo
                method_2088: (arg0: {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 822 obf: bootstrap._dzp
                method_3141: () => void;

                // 822 obf: bootstrap._dzb
                method_3136: () => number;

                // 822 obf: bootstrap._dzd
                method_3137: (arg0: number) => unknown;

                // 822 obf: bootstrap._dyw
                method_3134: (arg0: unknown, arg1: unknown) => void;
                // 822 obf: bootstrap._lga
                field_4245: number;

                // 822 obf: bootstrap._dzn
                method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

                // 822 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            arg0,
            false,
            true,
            field_7001
        );
        return;
    }
    if (field_7000 !== -1) {
        method_5368(
            field_6944,
            field_6942.field_2356.method_2173() as {
                // 822 obf: bootstrap._dzk
                method_3139: () => void;

                // 822 obf: bootstrap._dyv
                method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 822 obf: bootstrap._dyy
                method_2174: () => unknown;

                // 822 obf: bootstrap._dzq
                method_3142: () => void;

                // 822 obf: bootstrap._dzo
                method_2088: (arg0: {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 822 obf: bootstrap._dzp
                method_3141: () => void;

                // 822 obf: bootstrap._dzb
                method_3136: () => number;

                // 822 obf: bootstrap._dzd
                method_3137: (arg0: number) => unknown;

                // 822 obf: bootstrap._dyw
                method_3134: (arg0: unknown, arg1: unknown) => void;
                // 822 obf: bootstrap._lga
                field_4245: number;

                // 822 obf: bootstrap._dzn
                method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

                // 822 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            arg0,
            field_7001.high === -1,
            true,
            field_7001
        );
        return;
    }
    method_5387();
    method_5368(
        field_6944,
        field_6942.field_2356.method_2173() as {
            // 822 obf: bootstrap._dzk
            method_3139: () => void;

            // 822 obf: bootstrap._dyv
            method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

            // 822 obf: bootstrap._dyy
            method_2174: () => unknown;

            // 822 obf: bootstrap._dzq
            method_3142: () => void;

            // 822 obf: bootstrap._dzo
            method_2088: (arg0: {
                packet: {
                    method_118: (arg0: unknown) => void;
                    getPos: () => unknown;
                    method_120: (arg0: unknown) => void;
                    method_119: (arg0: unknown) => void;
                    pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                    setPos: (arg0: number) => void;
                    method_825: (arg0: unknown) => void;
                    method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                    method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                };
            }) => void;

            // 822 obf: bootstrap._dzp
            method_3141: () => void;

            // 822 obf: bootstrap._dzb
            method_3136: () => number;

            // 822 obf: bootstrap._dzd
            method_3137: (arg0: number) => unknown;

            // 822 obf: bootstrap._dyw
            method_3134: (arg0: unknown, arg1: unknown) => void;
            // 822 obf: bootstrap._lga
            field_4245: number;

            // 822 obf: bootstrap._dzn
            method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

            // 822 obf: bootstrap.setTimeout
            setTimeout: (arg0: number) => void;
        },
        field_6949,
        field_6950,
        arg1,
        arg2,
        arg0,
        false,
        false,
        field_7001
    );
};

// 822 obf: bootstrap.bnv.aS
method_5368 = (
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
        throw new Error('1164 ');
    }
    field_6945 = arg0;
    field_6946 = arg1;
    field_6949 = arg2;
    field_6950 = arg3;
    field_6951 = arg4;
    field_6952 = arg5;
    field_6961 = arg6;
    field_6999 = arg7;
    field_7001 = arg9;
    if (!arg8) {
        field_7001.high = -1;
        field_7001.low = 0;
    }
    field_6947 = arg8;
    if (!field_6947 && (field_6949 === '' || field_6950 === '')) {
        method_5369(LoginReply.field_3869);
        method_5370();
        return;
    }
    field_6946.method_3139();
    method_5369(LoginReply.field_3863);
    field_6997 = field_6964;
    field_6954 = 0;
    field_6955 = 0;
};

// 822 obf: bootstrap.bnv.ag
method_5369 = (arg0: number): void => {
    if (field_6945 === field_6943) {
        field_7017 = arg0;
    } else {
        field_7007 = arg0;
    }
    if (LoginManager.method_4034 !== null && (arg0 > 0 || arg0 === LoginReply.field_3865)) {
        LoginManager.method_4034(arg0);
    }
};

// 822 obf: bootstrap.bnv.aF
method_5370 = (): void => {
    field_6961 = false;
};

// 822 obf: bootstrap.bnv.a8
// 822 obf: bootstrap.bnv
export class LoginManager {
    // 822 obf: bootstrap.bnv.aP
    static #method_5391(): void {
        if (method_5377() !== LoginReply.field_3868 && method_5377() !== LoginReply.field_3863 && method_5377() !== LoginReply.field_3881) {
            field_6942.method_3022(ClientState.field_3251);
        }
    }

    private constructor() {}

    // 822 obf: bootstrap.bnv._lec
    static method_3916(): number {
        return field_6960;
    }

    // 822 obf: bootstrap.bnv._led
    static method_3904(): boolean {
        return field_7003 !== undefined;
    }

    // 822 obf: bootstrap.bnv._lef
    static readonly method_3907: () => number = method_5377;

    // 822 obf: bootstrap.bnv._leh
    static method_3908(): number {
        return field_7008;
    }

    // 822 obf: bootstrap.bnv._lei
    static readonly method_3906: () => number = method_5378;

    // 822 obf: bootstrap.bnv._lej
    static readonly method_3905: () => number = method_5379;

    // 822 obf: bootstrap.bnv._lek
    static method_3913(): number {
        return field_7011;
    }

    // 822 obf: bootstrap.bnv._lem
    static method_3373(): boolean {
        return field_7012;
    }

    // 822 obf: bootstrap.bnv._lep
    static method_3911(): number {
        return field_7017;
    }

    // 822 obf: bootstrap.bnv._ler
    static method_3898(): number {
        return field_7018;
    }

    // 822 obf: bootstrap.bnv._leu
    static readonly method_3901: (arg0: number) => void = method_5380;

    // 822 obf: bootstrap.bnv._lev
    static method_3900(): number {
        return field_7019;
    }

    // 822 obf: bootstrap.bnv._lew
    static readonly method_3903: (arg0: number) => void = method_5381;

    // 822 obf: bootstrap.bnv._ley
    static method_3899(): number {
        return field_7020;
    }

    // 822 obf: bootstrap.bnv._lfa
    static readonly method_3902: (arg0: number) => void = method_5382;

    // 822 obf: bootstrap.bnv._bg
    static method_1(arg0: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: {
            field_2751: { value: unknown };
            field_2564: { value: { id: number } };
            field_2565: { value: unknown };
            field_2563: { value: { id: number } };
            field_2562: { value: string };
            field_2752: { value: unknown };
            field_2753: { value: unknown };
            field_2763: { value: string };
            field_2754: { value: unknown };
            field_2758: { value: unknown };
            field_2759: { value: unknown };
            field_2760: { value: unknown };
            field_2757: { value: unknown };
            field_1821: { value: unknown };
        };
        // 822 obf: bootstrap._clf
        field_3415: {
            method_2112: () => boolean;
            method_2110: () => void;
            method_2090: () =>
                | { method_2080: () => unknown }
                | { method_2083: () => unknown }
                | { getWorldID: () => unknown }
                | { method_1124: (arg0: unknown) => unknown };
            method_2089: () => { method_2080: () => unknown } | { method_2083: () => unknown } | { getWorldID: () => number };
            method_2096: () => class_58 | null;
            method_2091: () => { getWorldID: () => number };
            method_2095: (arg0: {
                // 822 obf: bootstrap._okr
                getWorldID: () => number;
            }) => void;
            method_2092: () => unknown;
            method_2103: () => void;
        };
        // 822 obf: bootstrap._clv
        field_2356: { method_2175: () => void; method_2086: () => ServerConnection; method_2173: () => ServerConnection };

        // 822 obf: bootstrap._ckc
        method_3022: (arg0: number) => void;
        // 822 obf: bootstrap._cln
        field_3363: typeof AccountCreationManager;

        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._cog
        field_2876: typeof ClientWatch;
        // 822 obf: bootstrap._bi
        field_236: { getCanvasWidth: () => number; getCanvasHeight: () => number };

        // 822 obf: bootstrap._ckr
        method_2034: () => { field_1028: { getValue: () => unknown } } | { method_1026: () => unknown };

        // 822 obf: bootstrap._cjx
        method_3405: () => {
            method_3043: (arg0: {
                method_118: (arg0: number) => unknown;
                getPos: () => number;
                method_120: (arg0: number) => unknown;
                method_119: (arg0: number) => unknown;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => unknown;
                setPos: (arg0: number) => unknown;
                method_825: (arg0: string) => unknown;
                method_820: (arg0: Int64Parts) => unknown;
                method_851: (arg0: unknown, arg1: number, arg2: number) => unknown;
            }) => void;
        };

        // 822 obf: bootstrap._ckt
        method_3870: () => { serialize: () => unknown };

        // 822 obf: bootstrap._cjz
        method_4031: () => number;
        // 822 obf: bootstrap._cik
        field_2578: { method_3372: (arg0: boolean) => void };
        // 822 obf: bootstrap._ir
        field_1488: {
            method_2982: () => VarTypeList;
        };
        // 822 obf: bootstrap._bwx
        field_1612: { method_3031: () => { method_2985: () => { method_1699: unknown } }; method_1681: () => number };

        // 822 obf: bootstrap._cke
        method_1809: () => { method_1825: (arg0: boolean) => void };
        // 822 obf: bootstrap._cnc
        field_1592: {
            method_3376: (
                arg0: {
                    g1: () => number;
                    method_116: () => number;
                    method_852: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    method_841: (arg0?: boolean) => string;
                    method_832: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_843: (arg0: number) => string;
                    method_584: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_829: () => number;
                    method_831: () => number;
                    method_131: () => number;
                    method_830: () => number;
                    method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                arg1: number
            ) => void;
        };
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;

        // 822 obf: bootstrap._ckg
        method_3871: (arg0: {
            method_1881: (arg0: number) => void;
            method_1883: (arg0: number) => void;
            method_1886: (arg0: boolean) => void;
            method_1892: (arg0: boolean) => void;
            method_1894: (arg0: boolean) => void;
            method_1915: (arg0: number) => void;
            method_1902: (arg0: boolean) => void;
            method_1888: (arg0: number) => void;
            method_1929: (arg0: number) => void;
            method_1927: (arg0: number) => void;
            method_1906: (arg0: Int64Parts) => void;
            method_1904: (arg0: boolean) => void;
            method_1912: (arg0: number) => void;
            method_1914: (arg0: number) => void;
            method_1896: (arg0: number) => void;
            method_1898: (arg0: number) => void;
            method_1919: (arg0: number) => void;
            method_1920: (arg0: number) => void;
            method_1900: (arg0: number) => void;
            method_1908: (arg0: number) => void;
            method_1910: (arg0: number) => void;
            method_1890: (arg0: boolean) => void;
            method_1740: (arg0: string) => void;
            method_1925: (arg0: number) => void;
            method_1923: (arg0: number) => void;
            method_1855: () => number;
            method_1885: () => boolean;
            method_1893: () => boolean;
            method_1901: () => boolean;
        }) => void;

        // 822 obf: bootstrap._ckp
        method_4032: (arg0: { method_2663: (arg0: boolean) => void; method_2666: (arg0: boolean) => void }) => void;
        // 822 obf: bootstrap._cly
        field_1820: typeof ChatHistory;
        // 822 obf: bootstrap._cml
        field_3504: typeof FriendChatManager;
        // 822 obf: bootstrap._cme
        field_3505: typeof ClanManager;
        // 822 obf: bootstrap._cmh
        field_3507: typeof PlayerGroupManager;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: { method_146: (arg0: unknown) => unknown };
    }): void {
        field_6942 = arg0 as {
            // 822 obf: bootstrap.clientParameters
            clientParameters: {
                field_2751: { value: unknown };
                field_2564: { value: { id: number } };
                field_2565: { value: number };
                field_2563: { value: { id: number } };
                field_2562: { value: string };
                field_2752: { value: unknown };
                field_2753: { value: unknown };
                field_2763: { value: string };
                field_2754: { value: unknown };
                field_2758: { value: unknown };
                field_2759: { value: unknown };
                field_2760: { value: unknown };
                field_2757: { value: unknown };
                field_1821: { value: unknown };
            };
            // 822 obf: bootstrap._clf
            field_3415: {
                method_2112: () => unknown;
                method_2110: () => void;
                method_2090: () =>
                    | { method_2080: () => unknown }
                    | { method_2083: () => unknown }
                    | { getWorldID: () => unknown }
                    | { method_1124: (arg0: unknown) => unknown };
                method_2089: () => { method_2080: () => unknown } | { method_2083: () => unknown } | { getWorldID: () => number };
                method_2096: () => unknown;
                method_2091: () => { getWorldID: () => number };
                method_2095: (arg0: {
                    // 822 obf: bootstrap._okr
                    getWorldID: () => unknown;
                }) => void;
                method_2092: () => unknown;
                method_2103: () => void;
            };
            // 822 obf: bootstrap._clv
            field_2356: { method_2175: () => void; method_2086: () => unknown; method_2173: () => unknown };

            // 822 obf: bootstrap._ckc
            method_3022: (arg0: number) => void;
            // 822 obf: bootstrap._cln
            field_3363: typeof AccountCreationManager;

            // 822 obf: bootstrap._ckb
            getMainState: () => number;
            // 822 obf: bootstrap._cog
            field_2876: typeof ClientWatch;
            // 822 obf: bootstrap._bi
            field_236: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

            // 822 obf: bootstrap._ckr
            method_2034: () => { field_1028: { getValue: () => unknown } } | { method_1026: () => unknown };

            // 822 obf: bootstrap._cjx
            method_3405: () => {
                method_3043: (arg0: {
                    method_118: (arg0: unknown) => unknown;
                    getPos: () => unknown;
                    method_120: (arg0: unknown) => unknown;
                    method_119: (arg0: unknown) => unknown;
                    pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    setPos: (arg0: unknown) => unknown;
                    method_825: (arg0: unknown) => unknown;
                    method_820: (arg0: unknown) => unknown;
                    method_851: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                }) => void;
            };

            // 822 obf: bootstrap._ckt
            method_3870: () => { serialize: () => unknown };

            // 822 obf: bootstrap._cjz
            method_4031: () => unknown;
            // 822 obf: bootstrap._cik
            field_2578: { method_3372: (arg0: boolean) => void };
            // 822 obf: bootstrap._ir
            field_1488: {
                method_2982: () => {
                    method_3244: (arg0: Packet | undefined) => { id: number; value: unknown };
                    list: (arg0: number) => unknown;
                };
            };
            // 822 obf: bootstrap._bwx
            field_1612: { method_3031: () => { method_2985: () => { method_1699: unknown } }; method_1681: () => number };

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1825: (arg0: boolean) => void };
            // 822 obf: bootstrap._cnc
            field_1592: {
                method_3376: (
                    arg0: {
                        g1: () => number;
                        method_116: () => unknown;
                        method_852: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        method_841: (arg0?: boolean) => unknown;
                        method_832: () => Int64Parts;
                        g4: () => number;
                        setPos: (arg0: number) => void;
                        method_843: (arg0: unknown) => unknown;
                        method_584: (arg0: unknown, arg1: number, arg2: number) => void;
                        getPos: () => number;
                        method_829: () => unknown;
                        method_831: () => number;
                        method_131: () => unknown;
                        method_830: () => number;
                        method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        g4s: () => number;
                    },
                    arg1: number
                ) => void;
            };
            // 822 obf: bootstrap._coc
            field_1653: typeof MainLogicManager;

            // 822 obf: bootstrap._ckg
            method_3871: (arg0: {
                method_1881: (arg0: number) => void;
                method_1883: (arg0: number) => void;
                method_1886: (arg0: boolean) => void;
                method_1892: (arg0: boolean) => void;
                method_1894: (arg0: boolean) => void;
                method_1915: (arg0: unknown) => void;
                method_1902: (arg0: boolean) => void;
                method_1888: (arg0: unknown) => void;
                method_1929: (arg0: number) => void;
                method_1927: (arg0: unknown) => void;
                method_1906: (arg0: Int64Parts) => void;
                method_1904: (arg0: boolean) => void;
                method_1912: (arg0: number) => void;
                method_1914: (arg0: number) => void;
                method_1896: (arg0: unknown) => void;
                method_1898: (arg0: unknown) => void;
                method_1919: (arg0: unknown) => void;
                method_1920: (arg0: number) => void;
                method_1900: (arg0: number) => void;
                method_1908: (arg0: unknown) => void;
                method_1910: (arg0: unknown) => void;
                method_1890: (arg0: boolean) => void;
                method_1740: (arg0: unknown) => void;
                method_1925: (arg0: number) => void;
                method_1923: (arg0: number) => void;
                method_1855: () => number;
                method_1885: () => boolean;
                method_1893: () => unknown;
                method_1901: () => boolean;
            }) => void;

            // 822 obf: bootstrap._ckp
            method_4032: (arg0: { method_2663: (arg0: boolean) => void; method_2666: (arg0: boolean) => void }) => void;
            // 822 obf: bootstrap._cly
            field_1820: typeof ChatHistory;
            // 822 obf: bootstrap._cml
            field_3504: typeof FriendChatManager;
            // 822 obf: bootstrap._cme
            field_3505: typeof ClanManager;
            // 822 obf: bootstrap._cmh
            field_3507: typeof PlayerGroupManager;
            // 822 obf: bootstrap._bj
            js5ResourceProvider: { method_146: (arg0: unknown) => unknown };
        };
        field_7003 = field_6942.clientParameters.field_2751.value as
            | {
                  // 822 obf: bootstrap.buffer
                  buffer: unknown;
              }
            | undefined;
    }

    // 822 obf: bootstrap.bnv._car
    static method_2255(arg0: number, arg1: number): void {
        if (arg1 === ClientState.field_3251) {
            if (arg0 === ClientState.field_3250) {
                method_5365();
            } else if (arg0 === ClientState.field_3253) {
                method_5380(method_5377());
                method_5382(method_5379());
                method_5381(method_5378());
                if (field_6942.field_3415.method_2112()) {
                    field_6942.field_3415.method_2110();
                    field_6942.field_2356.method_2175();
                    field_6942.method_3022(ClientState.field_3252);
                    method_5365();
                } else {
                    method_5366(field_7012);
                }
            } else {
                method_5366(field_7012);
            }
        } else if (arg1 === ClientState.field_3253) {
            method_5365();
        }
    }

    // 822 obf: bootstrap.bnv._lfb
    static readonly method_3413: () => boolean = method_5383;

    // 822 obf: bootstrap.bnv._lfe
    static readonly method_3897: () => void = method_5385;

    // 822 obf: bootstrap.bnv._lfg
    static method_3912(): void {
        if (field_6997 !== field_6963) {
            field_6946!.method_3139();
            method_5385();
            method_5370();
        }
    }

    // 822 obf: bootstrap.bnv._lfi
    static method_3910(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_5384()) {
            return;
        }
        method_5387();
        method_5368(
            field_6943,
            field_6942.field_2356.method_2086() as {
                // 822 obf: bootstrap._dzk
                method_3139: () => void;

                // 822 obf: bootstrap._dyv
                method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 822 obf: bootstrap._dyy
                method_2174: () => unknown;

                // 822 obf: bootstrap._dzq
                method_3142: () => void;

                // 822 obf: bootstrap._dzo
                method_2088: (arg0: {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 822 obf: bootstrap._dzp
                method_3141: () => void;

                // 822 obf: bootstrap._dzb
                method_3136: () => number;

                // 822 obf: bootstrap._dzd
                method_3137: (arg0: number) => unknown;

                // 822 obf: bootstrap._dyw
                method_3134: (arg0: unknown, arg1: unknown) => void;
                // 822 obf: bootstrap._lga
                field_4245: number;

                // 822 obf: bootstrap._dzn
                method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

                // 822 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_7001
        );
    }

    // 822 obf: bootstrap.bnv._lfk
    static method_3915(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_5384()) {
            return;
        }
        if (arg0 !== field_7000) {
            field_7001.high = -1;
            field_7001.low = 0;
        }
        field_7000 = arg0;
        method_5386();
        method_5368(
            field_6943,
            field_6942.field_2356.method_2086() as {
                // 822 obf: bootstrap._dzk
                method_3139: () => void;

                // 822 obf: bootstrap._dyv
                method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 822 obf: bootstrap._dyy
                method_2174: () => unknown;

                // 822 obf: bootstrap._dzq
                method_3142: () => void;

                // 822 obf: bootstrap._dzo
                method_2088: (arg0: {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 822 obf: bootstrap._dzp
                method_3141: () => void;

                // 822 obf: bootstrap._dzb
                method_3136: () => number;

                // 822 obf: bootstrap._dzd
                method_3137: (arg0: number) => unknown;

                // 822 obf: bootstrap._dyw
                method_3134: (arg0: unknown, arg1: unknown) => void;
                // 822 obf: bootstrap._lga
                field_4245: number;

                // 822 obf: bootstrap._dzn
                method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

                // 822 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_7001.high === -1,
            true,
            field_7001
        );
    }

    // 822 obf: bootstrap.bnv._lfl
    static method_3909(arg0: string, arg1: boolean): void {
        if (!method_5384()) {
            return;
        }
        field_7008 = 0;
        field_7010 = -1;
        field_7009 = -1;
        field_7012 = true;
        method_5367(false, arg0, arg1);
    }

    // 822 obf: bootstrap.bnv._lfn
    static readonly method_4033: () => void = method_5365;

    // 822 obf: bootstrap.bnv._lfp
    // 822 obf: bootstrap.bnv.a1
    static method_2165(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_5384()) {
            return;
        }
        method_5387();
        (field_6942.field_2356.method_2173() as { method_3139: () => void }).method_3139();
        field_7008 = 0;
        field_7010 = -1;
        field_7009 = -1;
        field_7012 = false;
        method_5368(
            field_6944,
            field_6942.field_2356.method_2173() as {
                // 822 obf: bootstrap._dzk
                method_3139: () => void;

                // 822 obf: bootstrap._dyv
                method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 822 obf: bootstrap._dyy
                method_2174: () => unknown;

                // 822 obf: bootstrap._dzq
                method_3142: () => void;

                // 822 obf: bootstrap._dzo
                method_2088: (arg0: {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 822 obf: bootstrap._dzp
                method_3141: () => void;

                // 822 obf: bootstrap._dzb
                method_3136: () => number;

                // 822 obf: bootstrap._dzd
                method_3137: (arg0: number) => unknown;

                // 822 obf: bootstrap._dyw
                method_3134: (arg0: unknown, arg1: unknown) => void;
                // 822 obf: bootstrap._lga
                field_4245: number;

                // 822 obf: bootstrap._dzn
                method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

                // 822 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_7001
        );
    }

    // 822 obf: bootstrap.bnv._lfr
    // 822 obf: bootstrap.bnv.a0
    static method_3914(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_5384()) {
            return;
        }
        (field_6942.field_2356.method_2173() as { method_3139: () => void }).method_3139();
        field_7008 = 0;
        field_7010 = -1;
        field_7009 = -1;
        if (arg0 !== field_7000) {
            field_7001.high = -1;
            field_7001.low = 0;
        }
        field_7000 = arg0;
        method_5386();
        method_5368(
            field_6944,
            field_6942.field_2356.method_2173() as {
                // 822 obf: bootstrap._dzk
                method_3139: () => void;

                // 822 obf: bootstrap._dyv
                method_3133: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 822 obf: bootstrap._dyy
                method_2174: () => unknown;

                // 822 obf: bootstrap._dzq
                method_3142: () => void;

                // 822 obf: bootstrap._dzo
                method_2088: (arg0: {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 822 obf: bootstrap._dzp
                method_3141: () => void;

                // 822 obf: bootstrap._dzb
                method_3136: () => number;

                // 822 obf: bootstrap._dzd
                method_3137: (arg0: number) => unknown;

                // 822 obf: bootstrap._dyw
                method_3134: (arg0: unknown, arg1: unknown) => void;
                // 822 obf: bootstrap._lga
                field_4245: number;

                // 822 obf: bootstrap._dzn
                method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown;

                // 822 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_7001.high === -1,
            true,
            field_7001
        );
    }

    // 822 obf: bootstrap.bnv._lfs
    static readonly method_3372: (arg0: boolean) => void = method_5366;

    // 822 obf: bootstrap.bnv._lft
    static readonly method_4034: ((arg0: number) => void) | null = null;

    // 822 obf: bootstrap.bnv._lfu
    // 822 obf: bootstrap.bnv.aX
    static method_3917(): void {
        if (field_6997 !== field_6976) {
            return;
        }
        field_6997 = field_6977;
    }

    // 822 obf: bootstrap.bnv._rt
    // 822 obf: bootstrap.bnv.aR
    static method_196(): void {
        let var1:
            | ReturnType<typeof TcpConnectionMessage.createClientMessage>
            | {
                  // 822 obf: bootstrap._ehr
                  packet: Packet;
              };

        let var2: {
            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jcr
            method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

            // 822 obf: bootstrap._jbw
            method_841: (arg0?: boolean) => string;

            // 822 obf: bootstrap._jbc
            method_832: () => Int64Parts;

            // 822 obf: bootstrap._jaw
            g4: () => number;

            // 822 obf: bootstrap._izn
            setPos: (arg0: number) => void;

            // 822 obf: bootstrap._jby
            method_843: (arg0: unknown) => string;

            // 822 obf: bootstrap._jca
            method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 822 obf: bootstrap._izp
            getPos: () => number;

            // 822 obf: bootstrap._jau
            method_829: () => number;

            // 822 obf: bootstrap._jbb
            method_831: () => number;

            // 822 obf: bootstrap._jap
            method_131: () => number;

            // 822 obf: bootstrap._jaz
            method_830: () => number;

            // 822 obf: bootstrap._jcb
            method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 822 obf: bootstrap._jaj
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 822 obf: bootstrap._jax
            g4s: () => number;
        };

        let var3: {
            // 822 obf: bootstrap._dzh
            field_1902: unknown;
            // 822 obf: bootstrap._dzf
            field_1903: unknown;
        };
        let var4: number;

        if (field_6942.getMainState() === ClientState.field_3253) {
            LoginManager.#method_5391();
        }
        if (field_6997 === field_6963 || field_6997 === field_6976) {
            return;
        }
        let var5: number;
        if (field_6955 === 0 && field_6997 < field_6972) {
            var5 = 10 * GameShell.field_1006;
        } else {
            var5 = 40 * GameShell.field_1006;
        }
        if (field_6999 && field_6997 >= field_6969) {
            var5 = 120 * GameShell.field_1006;
        }
        if (field_6945 !== field_6944 || (field_6997 !== field_6990 && field_7007 !== LoginReply.field_3908)) {
            field_6954++;
        }
        if (field_6954 > var5) {
            field_6946!.method_3139();
            if (field_6955 < field_6962 - 1) {
                field_6954 = 0;
                field_6955++;
                field_6997 = field_6964;
            } else {
                field_6997 = field_6963;
                method_5369(LoginReply.field_3865);
                method_5370();
                method_5366(false);
                return;
            }
        }
        if (field_6997 === field_6964) {
            if (field_6945 === field_6944) {
                field_6946!.method_3133(
                    (
                        field_6942.field_3415.method_2090() as (
                            | { method_2080: () => unknown }
                            | { method_2083: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_1124: (arg0: unknown) => unknown }
                        ) & { method_2080: () => unknown }
                    ).method_2080(),
                    (
                        field_6942.field_3415.method_2090() as (
                            | { method_2080: () => unknown }
                            | { method_2083: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_1124: (arg0: unknown) => unknown }
                        ) & { method_2083: () => unknown }
                    ).method_2083(),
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
            } else {
                field_6946!.method_3133(
                    (
                        field_6942.field_3415.method_2089() as (
                            { method_2080: () => unknown } | { method_2083: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_2080: () => unknown;
                        }
                    ).method_2080(),
                    (
                        field_6942.field_3415.method_2089() as (
                            { method_2080: () => unknown } | { method_2083: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_2083: () => unknown;
                        }
                    ).method_2083(),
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
            }
            field_6997 = field_6965;
        }
        if (field_6997 === field_6965) {
            if (!field_6946!.method_2174()) {
                return;
            }
            field_6946!.method_3142();

            if (field_6999) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2854.field_1902,
                    LoginProt.field_2854.field_1903,
                    undefined
                );
                var1.packet.method_118(0);
                const var6 = var1.packet.getPos();
                var1.packet.method_120(GameShell.method_996());
                var1.packet.method_120(GameShell.method_997());
                if (field_6945 === field_6944) {
                    var1.packet.method_119(field_6961 ? 1 : 0);
                }
                const var7: Packet = method_5371();
                method_5373(var7, field_7000);
                field_6953 = field_7000;
                var7.method_119(field_7000);
                var7.method_119(field_6942.clientParameters.field_2564.value.id);
                var7.method_120(field_6942.clientParameters.field_2565.value);
                for (let var8 = 0; var8 < 5; var8++) {
                    var7.method_120(Math.floor(Math.random() * 99999999));
                }
                var7.method_820(field_7006);
                var7.method_119(field_6942.clientParameters.field_2563.value.id);
                var7.method_119(Math.floor(Math.random() * 99999999));
                var7.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);

                var1.packet.pArrayBuffer(var7.getData(), 0, var7.getPos());
                const var9 = var1.packet.getPos() - var6;
                var1.packet.setPos(var6 - 2);
                var1.packet.method_118(var9);
                var1.packet.setPos(var6 + var9);
            } else {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2847.field_1902,
                    LoginProt.field_2847.field_1903,
                    undefined
                );
            }
            field_6946!.method_2088(
                var1 as typeof var1 & {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6946!.method_3141();
            field_6997 = field_6966;
        }
        if (field_6997 === field_6966) {
            if (field_6946!.method_3136() < 1) {
                return;
            }
            var2 = field_6946!.method_3137(1) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            const var10 = var2.g1();
            if (var10 !== 0) {
                field_6997 = field_6963;
                method_5369(var10);
                field_6946!.method_3139();
                method_5370();
                return;
            }
            if (field_6999) {
                field_6997 = field_6967;
            } else {
                field_6997 = field_6971;
            }
        }
        if (field_6997 === field_6967) {
            if (field_6946!.method_3136() < 2) {
                return;
            }
            var2 = field_6946!.method_3137(2) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_7002 = var2.method_116();
            field_6997 = field_6968;
        }
        if (field_6997 === field_6968) {
            if (field_6946!.method_3136() < field_7002) {
                return;
            }
            var2 = field_6946!.method_3137(field_7002) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            var2.method_852(field_6948, 0, field_7002);
            const var11 = var2.method_841(true);
            JavascriptFunction.method_2038(JavascriptFunction.field_2091, [var11]);
            field_6997 = field_6969;
        }
        if (field_6997 === field_6969) {
            if (field_6946!.method_3136() < 1) {
                return;
            }
            var2 = field_6946!.method_3137(1) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            if (var2.g1() === 1) {
                field_6997 = field_6970;
            }
        }
        if (field_6997 === field_6970) {
            if (field_6946!.method_3136() < 16) {
                return;
            }
            var2 = field_6946!.method_3137(16) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            var2.method_852(field_6948, 0, 16);
            field_7001 = var2.method_832();
            field_7005 = var2.method_832();
            if (field_7001.high < 0) {
                field_6997 = field_6963;
                method_5369(LoginReply.field_3901);
                method_5370();
                return;
            }
            field_6997 = field_6971;
        }
        if (field_6997 === field_6971) {
            field_6946!.method_3142();

            if (field_6945 == field_6944) {
                if (!method_5375()) {
                    return;
                }
                if (field_6999) {
                    var3 = LoginProt.field_2091;
                } else {
                    var3 = LoginProt.field_2849;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_1902, var3.field_1903, undefined);
                var1.packet.method_118(0);
                const var12 = var1.packet.getPos();

                if (!field_6999) {
                    var1.packet.method_120(GameShell.method_996());
                    var1.packet.method_120(GameShell.method_997());
                    var1.packet.method_119(field_6961 ? 1 : 0);
                    var4 = var1.packet.getPos();
                    const var13: Packet = method_5372();

                    var1.packet.pArrayBuffer(var13.getData(), 0, var13.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_119(field_7001.high === -1 ? 1 : 0);
                    if (field_7001.high === -1) {
                        var1.packet.method_825(field_6949);
                    } else {
                        var1.packet.method_820(field_7001);
                    }
                } else {
                    var4 = var12;
                }
                var1.packet.method_119(field_6942.field_2876.method_2929() ? 3 : 2);
                (var1 as typeof var1 & { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(
                    field_6942.field_236.getCanvasWidth()
                );
                (var1 as typeof var1 & { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(
                    field_6942.field_236.getCanvasHeight()
                );
                (var1 as typeof var1 & { packet: { method_119: (arg0: unknown) => void } }).packet.method_119(
                    (
                        field_6942.method_2034() as ({ field_1028: { getValue: () => unknown } } | { method_1026: () => unknown }) & {
                            field_1028: { getValue: () => unknown };
                        }
                    ).field_1028.getValue()
                );
                field_6942.method_3405().method_3043(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_118: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_120: (arg0: unknown) => unknown;
                                method_119: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_825: (arg0: unknown) => unknown;
                                method_820: (arg0: unknown) => unknown;
                                method_851: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var14 = field_6942.clientParameters.field_2562.value;
                if (var14 === undefined) {
                    var14 = '';
                }
                var1.packet.method_825(var14);
                var1.packet.method_120(field_6942.clientParameters.field_2565.value);
                const var15: Packet = (
                    field_6942.method_2034() as ({ field_1028: { getValue: () => unknown } } | { method_1026: () => unknown }) & {
                        method_1026: () => Packet;
                    }
                ).method_1026() as Packet;
                var1.packet.method_119(var15.getPos());

                var1.packet.pArrayBuffer(var15.getData(), 0, var15.getPos());
                field_6942.field_2876.method_2355(true);
                const var16: Packet = field_6942.method_3870().serialize() as Packet;

                var1.packet.pArrayBuffer(var16.getData(), 0, var16.getPos());
                var1.packet.method_120(DelayedStateChange.method_4028());
                (var1 as typeof var1 & { packet: { method_820: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_820({
                    low: field_6942.clientParameters.field_2752.value,
                    high: field_6942.clientParameters.field_2753.value
                });
                let var17 = field_6942.clientParameters.field_2763.value;
                if (var17 === undefined) {
                    var17 = '';
                }
                var1.packet.method_825(var17);
                const var18 = field_6942.clientParameters.field_2754.value;
                var1.packet.method_119(var18 === undefined ? 0 : 1);
                if (var18 !== undefined) {
                    (var1 as typeof var1 & { packet: { method_825: (arg0: {} | null) => void } }).packet.method_825(var18);
                }
                var1.packet.method_119(1);
                var1.packet.method_119(field_6942.clientParameters.field_2758.value ? 1 : 0);
                (var1 as typeof var1 & { packet: { method_119: (arg0: unknown) => void } }).packet.method_119(field_6942.method_4031());
                (var1 as typeof var1 & { packet: { method_120: (arg0: unknown) => void } }).packet.method_120(
                    field_6942.clientParameters.field_2759.value
                );
                (var1 as typeof var1 & { packet: { method_825: (arg0: unknown) => void } }).packet.method_825(
                    field_6942.clientParameters.field_2760.value
                );
                const var19 = field_6942.field_3415.method_2090();
                const var20 = field_6942.field_3415.method_2096() as {
                    // 822 obf: bootstrap._okr
                    getWorldID: () => unknown;
                };
                var1.packet.method_119(
                    var20 === null || var20.getWorldID() !== (var19 as typeof var19 & { getWorldID: () => unknown }).getWorldID() ? 1 : 0
                );
                const var21 = field_6942.field_3415.method_2089();
                (var1 as typeof var1 & { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(
                    var21 === null ? -1 : (var21 as typeof var21 & { getWorldID: () => unknown }).getWorldID()
                );
                const var22 = field_6942.field_3415.method_2091();
                var1.packet.method_118(var22 === null ? -1 : var22.getWorldID());
                method_5376(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 822 obf: bootstrap._izy
                                method_120: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_851: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_851(field_6948, var4, var1.packet.getPos());
                const var23 = var1.packet.getPos() - var12;
                var1.packet.setPos(1);
                var1.packet.method_118(var23);
                var1.packet.setPos(3 + var23);
            } else {
                if (!method_5375()) {
                    return;
                }
                if (field_6999) {
                    var3 = LoginProt.field_2091;
                } else {
                    var3 = LoginProt.field_2850;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_1902, var3.field_1903, undefined);
                var1.packet.method_118(0);
                const var24 = var1.packet.getPos();

                if (!field_6999) {
                    var1.packet.method_120(GameShell.method_996());
                    var1.packet.method_120(GameShell.method_997());
                    var4 = var1.packet.getPos();
                    const var25: Packet = method_5372();

                    var1.packet.pArrayBuffer(var25.getData(), 0, var25.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_119(field_7001.high === -1 ? 1 : 0);
                    if (field_7001.high === -1) {
                        var1.packet.method_825(field_6949);
                    } else {
                        var1.packet.method_820(field_7001);
                    }
                } else {
                    var4 = var24;
                }
                var1.packet.method_119(field_6942.clientParameters.field_2563.value.id);
                var1.packet.method_119(field_6942.clientParameters.field_2564.value.id);
                {
                    var1.packet.method_119(field_6942.field_2876.method_2929() ? 3 : 2);
                    (var1 as typeof var1 & { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(
                        field_6942.field_236.getCanvasWidth()
                    );
                    (var1 as typeof var1 & { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(
                        field_6942.field_236.getCanvasHeight()
                    );
                    (var1 as typeof var1 & { packet: { method_119: (arg0: unknown) => void } }).packet.method_119(
                        (
                            field_6942.method_2034() as ({ field_1028: { getValue: () => unknown } } | { method_1026: () => unknown }) & {
                                field_1028: { getValue: () => unknown };
                            }
                        ).field_1028.getValue()
                    );
                }
                field_6942.method_3405().method_3043(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_118: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_120: (arg0: unknown) => unknown;
                                method_119: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_825: (arg0: unknown) => unknown;
                                method_820: (arg0: unknown) => unknown;
                                method_851: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var26 = field_6942.clientParameters.field_2562.value;
                if (var26 === undefined) {
                    var26 = '';
                }
                var1.packet.method_825(var26);
                const var27: Packet = (
                    field_6942.method_2034() as ({ field_1028: { getValue: () => unknown } } | { method_1026: () => unknown }) & {
                        method_1026: () => Packet;
                    }
                ).method_1026() as Packet;
                var1.packet.method_119(var27.getPos());

                var1.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
                field_6942.field_2876.method_2355(true);
                const var28: Packet = field_6942.method_3870().serialize() as Packet;

                var1.packet.pArrayBuffer(var28.getData(), 0, var28.getPos());
                var1.packet.method_120(DelayedStateChange.method_4028());
                let var29 = field_6942.clientParameters.field_2763.value;
                if (var29 === undefined) {
                    var29 = '';
                }
                var1.packet.method_825(var29);
                var1.packet.method_120(field_6942.clientParameters.field_2565.value);
                (var1 as typeof var1 & { packet: { method_120: (arg0: unknown) => void } }).packet.method_120(
                    field_6942.clientParameters.field_2759.value
                );
                (var1 as typeof var1 & { packet: { method_825: (arg0: unknown) => void } }).packet.method_825(
                    field_6942.clientParameters.field_2760.value
                );
                (var1 as typeof var1 & { packet: { method_119: (arg0: unknown) => void } }).packet.method_119(field_6942.method_4031());
                method_5376(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 822 obf: bootstrap._izy
                                method_120: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_851: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_851(field_6948, var4, var1.packet.getPos());
                const var30 = var1.packet.getPos() - var24;
                var1.packet.setPos(1);
                var1.packet.method_118(var30);
                var1.packet.setPos(3 + var30);
            }
            field_6946!.method_2088(
                var1 as typeof var1 & {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6946!.method_3141();
            const var31 = (Isaac as ((arg0: { field_4062: number[] | null }) => Isaac) & typeof Isaac)({
                field_4062: field_6948
            });
            for (let var32 = 0; var32 < 4; var32++) {
                field_6948![var32] += 50;
            }
            const var33 = (Isaac as ((arg0: { field_4062: number[] | null }) => Isaac) & typeof Isaac)({
                field_4062: field_6948
            });
            field_6946!.method_3134(var31, var33);
            field_6948 = null;
            field_6997 = field_6972;
        }
        if (field_6997 === field_6972) {
            if (field_6946!.method_3136() < 1) {
                return;
            }
            var2 = field_6946!.method_3137(1) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_7013 = var2.g1();
            field_6997 = field_6975;
        }
        if (field_6997 === field_6975) {
            if (field_7013 === LoginReply.field_3887) {
                field_6997 = field_6978;
            } else if (field_7013 === LoginReply.field_3867) {
                field_6997 = field_6976;
                method_5369(field_7013);
                return;
            } else if (field_7013 === LoginReply.field_3918) {
                field_6958 = field_7013;
                field_6997 = field_6991;
            } else if (field_7013 === LoginReply.field_3868) {
                if (field_6945 === field_6944) {
                    if (field_6942.getMainState() === ClientState.field_3251) {
                        field_6942.method_3022(ClientState.field_3252);
                    }
                    field_6997 = field_6994;
                } else {
                    field_6997 = field_6983;
                }
            } else if (field_7013 === LoginReply.field_3881) {
                field_6946!.field_4245 = -2;
                field_6997 = field_6989;
            } else if (field_7013 === LoginReply.field_3889 && field_6955 < field_6962 - 1) {
                field_6954 = 0;
                field_6955++;
                field_6997 = field_6964;
                field_6946!.method_3139();
                return;
            } else if (field_7013 === LoginReply.field_3908) {
                field_6997 = field_6990;
                method_5369(field_7013);
                return;
            } else if (field_6945 === field_6943 && field_7013 === LoginReply.field_3915 && field_6942.getMainState() !== ClientState.field_3250) {
                if (field_7017 !== LoginReply.field_3918) {
                    method_5369(field_7013);
                }
                return;
            } else if (field_6947 && !field_6999 && field_7000 != -1 && field_7013 === LoginReply.field_3901) {
                field_6999 = true;
                field_6954 = 0;
                field_6997 = field_6964;
                field_6946!.method_3139();
                return;
            } else {
                field_6997 = field_6963;
                method_5369(field_7013);
                field_6946!.method_3139();
                method_5370();
                return;
            }
        }
        if (field_6997 === field_6977) {
            field_6946!.method_3142();
            var1 = field_6946!.method_2087(LoginProt.field_2851) as {
                // 822 obf: bootstrap._ehr
                packet: Packet;
            };
            field_6946!.method_2088(
                var1 as typeof var1 & {
                    packet: {
                        method_118: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_120: (arg0: unknown) => void;
                        method_119: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_825: (arg0: unknown) => void;
                        method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6946!.method_3141();
            field_6997 = field_6972;
            return;
        }
        if (field_6997 === field_6978) {
            if (field_6946!.method_3136() < 1) {
                return;
            }
            var2 = field_6946!.method_3137(1) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            const var34 = var2.g1();
            field_7008 = var34 * GameShell.field_1006;
            field_6997 = field_6963;
            method_5369(LoginReply.field_3887);
            field_6946!.method_3139();
            method_5370();
            return;
        }
        if (field_6997 === field_6990) {
            if (field_6946!.method_3136() < 2) {
                return;
            }
            var2 = field_6946!.method_3137(2) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_7011 = var2.method_116();
            field_6997 = field_6972;
            return;
        }
        if (field_6997 === field_6993) {
            if (field_6946!.method_3136() < 4) {
                return;
            }
            var2 = field_6946!.method_3137(4) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_6960 = var2.g4();
            var2.setPos(0);
            field_6997 = field_6963;
            method_5369(LoginReply.field_3919);
            field_6946!.method_3139();
            method_5370();
            return;
        }
        if (field_6997 === field_6988) {
            if (field_6958 === LoginReply.field_3895) {
                if (field_6946!.method_3136() < 1) {
                    return;
                }
                var2 = field_6946!.method_3137(1) as {
                    // 822 obf: bootstrap._jao
                    g1: () => number;

                    // 822 obf: bootstrap._jar
                    method_116: () => number;

                    // 822 obf: bootstrap._jcr
                    method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jbw
                    method_841: (arg0?: boolean) => string;

                    // 822 obf: bootstrap._jbc
                    method_832: () => Int64Parts;

                    // 822 obf: bootstrap._jaw
                    g4: () => number;

                    // 822 obf: bootstrap._izn
                    setPos: (arg0: number) => void;

                    // 822 obf: bootstrap._jby
                    method_843: (arg0: unknown) => string;

                    // 822 obf: bootstrap._jca
                    method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._izp
                    getPos: () => number;

                    // 822 obf: bootstrap._jau
                    method_829: () => number;

                    // 822 obf: bootstrap._jbb
                    method_831: () => number;

                    // 822 obf: bootstrap._jap
                    method_131: () => number;

                    // 822 obf: bootstrap._jaz
                    method_830: () => number;

                    // 822 obf: bootstrap._jcb
                    method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jaj
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jax
                    g4s: () => number;
                };
                field_7010 = var2.g1();
            } else if (field_6958 === LoginReply.field_3911) {
                if (field_6946!.method_3136() < 3) {
                    return;
                }
                var2 = field_6946!.method_3137(3) as {
                    // 822 obf: bootstrap._jao
                    g1: () => number;

                    // 822 obf: bootstrap._jar
                    method_116: () => number;

                    // 822 obf: bootstrap._jcr
                    method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jbw
                    method_841: (arg0?: boolean) => string;

                    // 822 obf: bootstrap._jbc
                    method_832: () => Int64Parts;

                    // 822 obf: bootstrap._jaw
                    g4: () => number;

                    // 822 obf: bootstrap._izn
                    setPos: (arg0: number) => void;

                    // 822 obf: bootstrap._jby
                    method_843: (arg0: unknown) => string;

                    // 822 obf: bootstrap._jca
                    method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._izp
                    getPos: () => number;

                    // 822 obf: bootstrap._jau
                    method_829: () => number;

                    // 822 obf: bootstrap._jbb
                    method_831: () => number;

                    // 822 obf: bootstrap._jap
                    method_131: () => number;

                    // 822 obf: bootstrap._jaz
                    method_830: () => number;

                    // 822 obf: bootstrap._jcb
                    method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jaj
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jax
                    g4s: () => number;
                };
                field_7010 = var2.g1();
                field_7009 = var2.method_116();
            } else {
                {
                    throw new Error();
                }
            }

            field_6997 = field_6963;
            method_5369(field_6958);
            field_6946!.method_3139();
            method_5370();
            if (field_6942.getMainState() === ClientState.field_3248) {
                field_6942.field_2578.method_3372(true);
                field_7007 = field_6958;
            }
            return;
        }
        if (field_6997 === field_6991) {
            if (field_6946!.method_3136() < 2) {
                return;
            }
            var2 = field_6946!.method_3137(2) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_6957 = var2.method_116();
            field_6997 = field_6992;
            return;
        }
        if (field_6997 === field_6992) {
            if (field_6946!.method_3136() < field_6957) {
                return;
            }
            var2 = field_6946!.method_3137(field_6957) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            const var35 = var2.method_843(field_6957);
            try {
                (window as typeof window & { openjs: (url: string) => void }).openjs(var35);
            } catch ($ex) {}
            method_5369(field_6958);
            if (field_6945 === field_6943 && field_6942.getMainState() !== ClientState.field_3250) {
                field_6997 = field_6972;
            } else {
                field_6997 = field_6963;
                field_6946!.method_3139();
                method_5370();
            }
            return;
        }
        if (field_6997 === field_6994) {
            if (field_6946!.method_3136() < 2) {
                return;
            }
            var2 = field_6946!.method_3137(2) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_6946!.field_4245 = var2.method_116();
            field_6997 = field_6995;
        }
        if (field_6997 === field_6995) {
            if (field_6946!.method_3136() < field_6946!.field_4245) {
                return;
            }
            var2 = field_6946!.method_3137(field_6946!.field_4245) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_7016 = new Packet(field_6946!.field_4245);
            var2.method_584(field_7016.getData(), 0, field_6946!.field_4245);
            field_6997 = field_6996;
        }
        if (field_6997 === field_6996) {
            field_7016!.setPos(0);
            const var36 = field_7016!.g1() === 1;
            const var37 = field_6942.field_1488.method_2982();
            const var38 = field_6942.field_1612.method_3031().method_2985();
            while (field_7016!.getPos() < field_7016!.getSize()) {
                const var39 = var37.method_3244(field_7016);
                if (var39 === null) {
                    return;
                }
                const var40 = var37.list(var39.id);
                (var38.method_1699 as (arg0: unknown, arg1: unknown) => void)(var40, var39.value);
            }
            field_7016 = undefined;
            if (var36) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2851.field_1902,
                    LoginProt.field_2851.field_1903,
                    undefined
                );
                field_6946!.method_2088(
                    var1 as typeof var1 & {
                        packet: {
                            method_118: (arg0: unknown) => void;
                            getPos: () => unknown;
                            method_120: (arg0: unknown) => void;
                            method_119: (arg0: unknown) => void;
                            pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                            setPos: (arg0: number) => void;
                            method_825: (arg0: unknown) => void;
                            method_820: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                            method_851: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        };
                    }
                );
                field_6946!.method_3141();
                field_6997 = field_6979;
            } else {
                field_6997 = field_6994;
                return;
            }
        }
        if (field_6997 === field_6979) {
            if (field_6946!.method_3136() < 1) {
                return;
            }
            var2 = field_6946!.method_3137(1) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_7014 = var2.g1();
            field_6997 = field_6982;
        }
        if (field_6997 === field_6982) {
            if (field_7014 === LoginReply.field_3895 || field_7014 === LoginReply.field_3911) {
                field_6958 = field_7014;
                field_6997 = field_6988;
            } else if (field_7014 !== LoginReply.field_3868) {
                field_6997 = field_6963;
                method_5369(field_7014);
                field_6946!.method_3139();
                method_5370();
                if (field_6942.getMainState() === ClientState.field_3248) {
                    method_5366(true);
                    field_7007 = field_7014;
                }
                return;
            } else {
                field_6997 = field_6983;
            }
        }
        if (field_6997 === field_6983) {
            if (field_6946!.method_3136() < 1) {
                return;
            }
            var2 = field_6946!.method_3137(1) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_6956 = var2.g1();
            field_6997 = field_6984;
            return;
        }
        if (field_6997 === field_6989) {
            if (field_6946!.field_4245 === -2) {
                if (field_6946!.method_3136() < 2) {
                    return;
                }
                var2 = field_6946!.method_3137(2) as {
                    // 822 obf: bootstrap._jao
                    g1: () => number;

                    // 822 obf: bootstrap._jar
                    method_116: () => number;

                    // 822 obf: bootstrap._jcr
                    method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jbw
                    method_841: (arg0?: boolean) => string;

                    // 822 obf: bootstrap._jbc
                    method_832: () => Int64Parts;

                    // 822 obf: bootstrap._jaw
                    g4: () => number;

                    // 822 obf: bootstrap._izn
                    setPos: (arg0: number) => void;

                    // 822 obf: bootstrap._jby
                    method_843: (arg0: unknown) => string;

                    // 822 obf: bootstrap._jca
                    method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._izp
                    getPos: () => number;

                    // 822 obf: bootstrap._jau
                    method_829: () => number;

                    // 822 obf: bootstrap._jbb
                    method_831: () => number;

                    // 822 obf: bootstrap._jap
                    method_131: () => number;

                    // 822 obf: bootstrap._jaz
                    method_830: () => number;

                    // 822 obf: bootstrap._jcb
                    method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jaj
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 822 obf: bootstrap._jax
                    g4s: () => number;
                };
                var2.setPos(0);
                field_6946!.field_4245 = var2.method_116();
            }
            if (field_6946!.method_3136() < field_6946!.field_4245) {
                return;
            }
            var2 = field_6946!.method_3137(field_6946!.field_4245) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            field_6997 = field_6963;
            method_5369(LoginReply.field_3881);
            field_6961 = false;
            field_6942.method_3022(ClientState.field_3250);
            field_6942.method_1809().method_1825(true);
            var2.setPos(0);
            field_6942.field_1592.method_3376(
                var2 as {
                    g1: () => number;
                    method_116: () => unknown;
                    method_852: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_841: (arg0?: boolean) => unknown;
                    method_832: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_843: (arg0: unknown) => unknown;
                    method_584: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_829: () => unknown;
                    method_831: () => number;
                    method_131: () => unknown;
                    method_830: () => number;
                    method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                field_6946!.field_4245
            );
            if (var2.getPos() !== field_6946!.field_4245) {
                {
                    throw new Error();
                }
            }
            {
                field_6942.field_1653.method_3019().method_2642(field_6942);
            }
            return;
        }
        if (field_6997 === field_6984) {
            if (field_6946!.method_3136() < field_6956) {
                return;
            }
            var2 = field_6946!.method_3137(field_6956) as {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jcr
                method_852: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jbw
                method_841: (arg0?: boolean) => string;

                // 822 obf: bootstrap._jbc
                method_832: () => Int64Parts;

                // 822 obf: bootstrap._jaw
                g4: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._jby
                method_843: (arg0: unknown) => string;

                // 822 obf: bootstrap._jca
                method_584: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._jau
                method_829: () => number;

                // 822 obf: bootstrap._jbb
                method_831: () => number;

                // 822 obf: bootstrap._jap
                method_131: () => number;

                // 822 obf: bootstrap._jaz
                method_830: () => number;

                // 822 obf: bootstrap._jcb
                method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jaj
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 822 obf: bootstrap._jax
                g4s: () => number;
            };
            const var41 = (
                class_9 as ((arg0: {
                    field_1611: {
                        // 822 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_2751: { value: unknown };
                            field_2564: { value: { id: number } };
                            field_2565: { value: number };
                            field_2563: { value: { id: number } };
                            field_2562: { value: string };
                            field_2752: { value: unknown };
                            field_2753: { value: unknown };
                            field_2763: { value: string };
                            field_2754: { value: unknown };
                            field_2758: { value: unknown };
                            field_2759: { value: unknown };
                            field_2760: { value: unknown };
                            field_2757: { value: unknown };
                            field_1821: { value: unknown };
                        };
                        // 822 obf: bootstrap._clf
                        field_3415: {
                            method_2112: () => unknown;
                            method_2110: () => void;
                            method_2090: () =>
                                | { method_2080: () => unknown }
                                | { method_2083: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_1124: (arg0: unknown) => unknown };
                            method_2089: () =>
                                { method_2080: () => unknown } | { method_2083: () => unknown } | { getWorldID: () => number };
                            method_2096: () => unknown;
                            method_2091: () => { getWorldID: () => number };
                            method_2095: (arg0: {
                                // 822 obf: bootstrap._okr
                                getWorldID: () => unknown;
                            }) => void;
                            method_2092: () => unknown;
                            method_2103: () => void;
                        };
                        // 822 obf: bootstrap._clv
                        field_2356: { method_2175: () => void; method_2086: () => unknown; method_2173: () => unknown };

                        // 822 obf: bootstrap._ckc
                        method_3022: (arg0: number) => void;
                        // 822 obf: bootstrap._cln
                        field_3363: typeof AccountCreationManager;

                        // 822 obf: bootstrap._ckb
                        getMainState: () => number;
                        // 822 obf: bootstrap._cog
                        field_2876: typeof ClientWatch;
                        // 822 obf: bootstrap._bi
                        field_236: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 822 obf: bootstrap._ckr
                        method_2034: () => { field_1028: { getValue: () => unknown } } | { method_1026: () => unknown };

                        // 822 obf: bootstrap._cjx
                        method_3405: () => {
                            method_3043: (arg0: {
                                method_118: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_120: (arg0: unknown) => unknown;
                                method_119: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_825: (arg0: unknown) => unknown;
                                method_820: (arg0: unknown) => unknown;
                                method_851: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 822 obf: bootstrap._ckt
                        method_3870: () => { serialize: () => unknown };

                        // 822 obf: bootstrap._cjz
                        method_4031: () => unknown;
                        // 822 obf: bootstrap._cik
                        field_2578: { method_3372: (arg0: boolean) => void };
                        // 822 obf: bootstrap._ir
                        field_1488: {
                            method_2982: () => {
                                method_3244: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 822 obf: bootstrap._bwx
                        field_1612: { method_3031: () => { method_2985: () => { method_1699: unknown } }; method_1681: () => number };

                        // 822 obf: bootstrap._cke
                        method_1809: () => { method_1825: (arg0: boolean) => void };
                        // 822 obf: bootstrap._cnc
                        field_1592: {
                            method_3376: (
                                arg0: {
                                    g1: () => number;
                                    method_116: () => unknown;
                                    method_852: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_841: (arg0?: boolean) => unknown;
                                    method_832: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_843: (arg0: unknown) => unknown;
                                    method_584: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_829: () => unknown;
                                    method_831: () => number;
                                    method_131: () => unknown;
                                    method_830: () => number;
                                    method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 822 obf: bootstrap._coc
                        field_1653: typeof MainLogicManager;

                        // 822 obf: bootstrap._ckg
                        method_3871: (arg0: {
                            method_1881: (arg0: number) => void;
                            method_1883: (arg0: number) => void;
                            method_1886: (arg0: boolean) => void;
                            method_1892: (arg0: boolean) => void;
                            method_1894: (arg0: boolean) => void;
                            method_1915: (arg0: unknown) => void;
                            method_1902: (arg0: boolean) => void;
                            method_1888: (arg0: unknown) => void;
                            method_1929: (arg0: number) => void;
                            method_1927: (arg0: unknown) => void;
                            method_1906: (arg0: Int64Parts) => void;
                            method_1904: (arg0: boolean) => void;
                            method_1912: (arg0: number) => void;
                            method_1914: (arg0: number) => void;
                            method_1896: (arg0: unknown) => void;
                            method_1898: (arg0: unknown) => void;
                            method_1919: (arg0: unknown) => void;
                            method_1920: (arg0: number) => void;
                            method_1900: (arg0: number) => void;
                            method_1908: (arg0: unknown) => void;
                            method_1910: (arg0: unknown) => void;
                            method_1890: (arg0: boolean) => void;
                            method_1740: (arg0: unknown) => void;
                            method_1925: (arg0: number) => void;
                            method_1923: (arg0: number) => void;
                            method_1855: () => number;
                            method_1885: () => boolean;
                            method_1893: () => unknown;
                            method_1901: () => boolean;
                        }) => void;

                        // 822 obf: bootstrap._ckp
                        method_4032: (arg0: { method_2663: (arg0: boolean) => void; method_2666: (arg0: boolean) => void }) => void;
                        // 822 obf: bootstrap._cly
                        field_1820: typeof ChatHistory;
                        // 822 obf: bootstrap._cml
                        field_3504: typeof FriendChatManager;
                        // 822 obf: bootstrap._cme
                        field_3505: typeof ClanManager;
                        // 822 obf: bootstrap._cmh
                        field_3507: typeof PlayerGroupManager;
                        // 822 obf: bootstrap._bj
                        js5ResourceProvider: { method_146: (arg0: unknown) => unknown };
                    };
                }) => class_9) &
                    typeof class_9
            )({
                field_1611: field_6942
            });
            (field_6942.method_3871 as ((arg0: typeof var41) => void) & typeof field_6942.method_3871)(var41);
            const var42 = (
                class_94 as ((arg0: {
                    field_1611: {
                        // 822 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_2751: { value: unknown };
                            field_2564: { value: { id: number } };
                            field_2565: { value: number };
                            field_2563: { value: { id: number } };
                            field_2562: { value: string };
                            field_2752: { value: unknown };
                            field_2753: { value: unknown };
                            field_2763: { value: string };
                            field_2754: { value: unknown };
                            field_2758: { value: unknown };
                            field_2759: { value: unknown };
                            field_2760: { value: unknown };
                            field_2757: { value: unknown };
                            field_1821: { value: unknown };
                        };
                        // 822 obf: bootstrap._clf
                        field_3415: {
                            method_2112: () => unknown;
                            method_2110: () => void;
                            method_2090: () =>
                                | { method_2080: () => unknown }
                                | { method_2083: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_1124: (arg0: unknown) => unknown };
                            method_2089: () =>
                                { method_2080: () => unknown } | { method_2083: () => unknown } | { getWorldID: () => number };
                            method_2096: () => unknown;
                            method_2091: () => { getWorldID: () => number };
                            method_2095: (arg0: {
                                // 822 obf: bootstrap._okr
                                getWorldID: () => unknown;
                            }) => void;
                            method_2092: () => unknown;
                            method_2103: () => void;
                        };
                        // 822 obf: bootstrap._clv
                        field_2356: { method_2175: () => void; method_2086: () => unknown; method_2173: () => unknown };

                        // 822 obf: bootstrap._ckc
                        method_3022: (arg0: number) => void;
                        // 822 obf: bootstrap._cln
                        field_3363: typeof AccountCreationManager;

                        // 822 obf: bootstrap._ckb
                        getMainState: () => number;
                        // 822 obf: bootstrap._cog
                        field_2876: typeof ClientWatch;
                        // 822 obf: bootstrap._bi
                        field_236: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 822 obf: bootstrap._ckr
                        method_2034: () => { field_1028: { getValue: () => unknown } } | { method_1026: () => unknown };

                        // 822 obf: bootstrap._cjx
                        method_3405: () => {
                            method_3043: (arg0: {
                                method_118: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_120: (arg0: unknown) => unknown;
                                method_119: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_825: (arg0: unknown) => unknown;
                                method_820: (arg0: unknown) => unknown;
                                method_851: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 822 obf: bootstrap._ckt
                        method_3870: () => { serialize: () => unknown };

                        // 822 obf: bootstrap._cjz
                        method_4031: () => unknown;
                        // 822 obf: bootstrap._cik
                        field_2578: { method_3372: (arg0: boolean) => void };
                        // 822 obf: bootstrap._ir
                        field_1488: {
                            method_2982: () => {
                                method_3244: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 822 obf: bootstrap._bwx
                        field_1612: { method_3031: () => { method_2985: () => { method_1699: unknown } }; method_1681: () => number };

                        // 822 obf: bootstrap._cke
                        method_1809: () => { method_1825: (arg0: boolean) => void };
                        // 822 obf: bootstrap._cnc
                        field_1592: {
                            method_3376: (
                                arg0: {
                                    g1: () => number;
                                    method_116: () => unknown;
                                    method_852: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_841: (arg0?: boolean) => unknown;
                                    method_832: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_843: (arg0: unknown) => unknown;
                                    method_584: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_829: () => unknown;
                                    method_831: () => number;
                                    method_131: () => unknown;
                                    method_830: () => number;
                                    method_844: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 822 obf: bootstrap._coc
                        field_1653: typeof MainLogicManager;

                        // 822 obf: bootstrap._ckg
                        method_3871: (arg0: {
                            method_1881: (arg0: number) => void;
                            method_1883: (arg0: number) => void;
                            method_1886: (arg0: boolean) => void;
                            method_1892: (arg0: boolean) => void;
                            method_1894: (arg0: boolean) => void;
                            method_1915: (arg0: unknown) => void;
                            method_1902: (arg0: boolean) => void;
                            method_1888: (arg0: unknown) => void;
                            method_1929: (arg0: number) => void;
                            method_1927: (arg0: unknown) => void;
                            method_1906: (arg0: Int64Parts) => void;
                            method_1904: (arg0: boolean) => void;
                            method_1912: (arg0: number) => void;
                            method_1914: (arg0: number) => void;
                            method_1896: (arg0: unknown) => void;
                            method_1898: (arg0: unknown) => void;
                            method_1919: (arg0: unknown) => void;
                            method_1920: (arg0: number) => void;
                            method_1900: (arg0: number) => void;
                            method_1908: (arg0: unknown) => void;
                            method_1910: (arg0: unknown) => void;
                            method_1890: (arg0: boolean) => void;
                            method_1740: (arg0: unknown) => void;
                            method_1925: (arg0: number) => void;
                            method_1923: (arg0: number) => void;
                            method_1855: () => number;
                            method_1885: () => boolean;
                            method_1893: () => unknown;
                            method_1901: () => boolean;
                        }) => void;

                        // 822 obf: bootstrap._ckp
                        method_4032: (arg0: { method_2663: (arg0: boolean) => void; method_2666: (arg0: boolean) => void }) => void;
                        // 822 obf: bootstrap._cly
                        field_1820: typeof ChatHistory;
                        // 822 obf: bootstrap._cml
                        field_3504: typeof FriendChatManager;
                        // 822 obf: bootstrap._cme
                        field_3505: typeof ClanManager;
                        // 822 obf: bootstrap._cmh
                        field_3507: typeof PlayerGroupManager;
                        // 822 obf: bootstrap._bj
                        js5ResourceProvider: { method_146: (arg0: unknown) => unknown };
                    };
                }) => class_94) &
                    typeof class_94
            )({
                field_1611: field_6942
            });
            if (field_6945 === field_6944) {
                method_5374(var2);
                var41.method_1881(var2.g1());
                var41.method_1883(var2.g1());
                var41.method_1886(var2.g1() === 1);
                var41.method_1892(var2.g1() === 1);
                var41.method_1894(var2.g1() === 1);
                var42.method_2663(var2.g1() === 1);
                var41.method_1915(var2.method_116());
                var41.method_1902(var2.g1() === 1);
                var41.method_1888(var2.method_829());
                var42.method_2666(var2.g1() === 1);
                field_6942.clientParameters.field_2757.value = var2.method_841();
                var41.method_1929(var2.method_831() - Date.now());
            } else {
                method_5374(var2);
                var41.method_1881(var2.g1());
                var41.method_1883(var2.g1());
                var41.method_1886(var2.g1() === 1);
                var41.method_1888(var2.method_829());
                var41.method_1927(var2.method_131());
                var41.method_1892(var2.g1() === 1);
                var41.method_1894(var2.g1() === 1);
                const var43 = var2.method_832();
                var41.method_1906(var43);
                var41.method_1929(timeUntilExpiry(var43, Date.now()) - var2.method_830());
                const var44 = var2.g1();
                var41.method_1902((var44 & 1) != 0);
                var41.method_1904((var44 & 2) != 0);
                var41.method_1912(var2.g4());
                var41.method_1914(var2.g4());
                var41.method_1896(var2.method_116());
                var41.method_1898(var2.method_116());
                var41.method_1919(var2.method_116());
                var41.method_1920(var2.g4());
                var41.method_1900(var2.g1());
                var41.method_1908(var2.method_116());
                var41.method_1910(var2.method_116());
                var41.method_1890(var2.g1() === 1);
                var41.method_1740(var2.method_841(true));
                var41.method_1925(var2.g1());
                var41.method_1923(var2.g4());
                let var45 = var2.method_116();
                if (var45 === 65535) {
                    var45 = -1;
                }
                const var46 = var2.method_841(true);
                const var47 = field_6942.clientParameters.field_1821.value;
                const var48: {
                    // 822 obf: bootstrap._okr
                    getWorldID: () => number;
                } = new class_58({
                    worldId: var45,
                    field_2355: var46,
                    method_2079: false
                });
                field_6942.field_3415.method_2095(var48);
                if (var47 !== ModeWhere.field_1291 && (var47 !== ModeWhere.field_1295 || var41.method_1855() < 2)) {
                    if ((field_6942.field_3415.method_2090() as (| { method_2080: () => unknown } | { method_2083: () => unknown } | { getWorldID: () => unknown } | { method_1124: (arg0: unknown) => unknown }) & { method_1124: (arg0: unknown) => unknown }).method_1124(field_6942.field_3415.method_2092())) {
                        field_6942.field_3415.method_2103();
                    }
                }
            }
            field_6942.method_4032(var42);
            if ((var41.method_1885() && !var41.method_1893()) || var41.method_1901()) {
                try {
                    (globalThis as typeof globalThis & { zap: () => void }).zap();
                } catch ($ex_2) {}
            } else {
                try {
                    (globalThis as typeof globalThis & { unzap: () => void }).unzap();
                } catch ($ex_3) {}
            }
            if (field_6942.clientParameters.field_1821.value === ModeWhere.field_1298) {
                JavascriptFunction.method_2038(JavascriptFunction.field_2083);
            }
            field_6946!.setTimeout(0);
            field_6959 = field_6942.field_1612.method_1681();
            field_6942.field_1820.method_33();
            field_6942.field_3504.method_33();
            field_6942.field_3505.method_33();
            field_6942.field_3507.method_33();
            {
                field_6942.field_1653.method_2170().method_2639(true);
            }
            if (field_6945 === field_6944) {
                field_6997 = field_6963;
                method_5369(LoginReply.field_3868);
                field_6942.method_3022(ClientState.field_3250);
                return;
            } else {
                field_6997 = field_6963;
                method_5369(LoginReply.field_3868);
                field_6942.method_3022(ClientState.field_3248);
                return;
            }
        }
    }
}

// 822 obf: bootstrap.bnv.A
method_5371 = () => {
    const var1 = new Packet(518);
    field_6948 = new Array<number>(4);
    field_6948[0] = Math.floor(Math.random() * 99999999);
    field_6948[1] = Math.floor(Math.random() * 99999999);
    field_6948[2] = Math.floor(Math.random() * 99999999);
    field_6948[3] = Math.floor(Math.random() * 99999999);
    var1.method_119(10);
    var1.method_120(field_6948[0]);
    var1.method_120(field_6948[1]);
    var1.method_120(field_6948[2]);
    var1.method_120(field_6948[3]);
    return var1;
};

// 822 obf: bootstrap.bnv.aQ
method_5372 = () => {
    const var1 = method_5371();
    let var2: number;
    if (field_7000 !== -1) {
        var2 = field_7000;
    } else if (field_7001.high === -1) {
        var2 = StringTools.method_1428(field_6949);
    } else {
        var2 = field_7001.high;
    }

    field_6953 = var2;
    method_5373(var1, var2);
    var1.method_825(field_6950);
    var1.method_820(field_7005);
    var1.method_820(field_7006);
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return var1;
};

// 822 obf: bootstrap.bnv.W
method_5373 = (arg0: Packet, arg1: number): void => {
    let var1: number | undefined = undefined;

    let var2: number;
    const var3 = LocalStoragePath.method_263('totp');
    if (field_6951 !== undefined && field_6951.length === 6) {
        if (field_6952) {
            var2 = LoginState.field_4171;
        } else {
            var2 = LoginState.field_4173;
        }
    } else if (localStorage[var3 + '' + arg1] !== undefined) {
        var2 = LoginState.field_4170;
    } else {
        var2 = LoginState.field_4172;
    }

    arg0.method_119(var2);
    const selector = var2;
    if (selector === LoginState.field_4170) {
        var1 = parseInt(localStorage[var3 + '' + arg1]);
        arg0.method_120(var1);
    } else if (selector === LoginState.field_4171 || selector === LoginState.field_4173) {
        arg0.method_819(parseInt(field_6951));
        arg0.setPos(arg0.getPos() + 1);
    } else if (selector === LoginState.field_4172) {
        arg0.setPos(arg0.getPos() + 4);
    }
};

// 822 obf: bootstrap.bnv.aA
method_5374 = (arg0): void => {
    const var1 = arg0.g1() === 1;
    if (var1) {
        let var2 = 0;
        const var3 = new ArrayBuffer(4);
        arg0.method_844(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        arg0.pArrayBuffer(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        var2 = arg0.g4s();
        const var4 = LocalStoragePath.method_263('totp');
        localStorage[var4 + '' + field_6953] = var2;
    }
};

// 822 obf: bootstrap.bnv.aD
method_5375 = (): boolean => {
    let var1 = true;
    {
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_563) === null) {
            var1 = false;
        }
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_564) === null) {
            var1 = false;
        }
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_565) === null) {
        var1 = false;
    }
    {
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_566) === null) {
            var1 = false;
        }
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_567) === null) {
            var1 = false;
        }
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_568) === null) {
            var1 = false;
        }
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.JS5_SPRITES) === null) {
            var1 = false;
        }
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_569) === null) {
            var1 = false;
        }
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_571) === null) {
        var1 = false;
    }
    {
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_572) === null) {
            var1 = false;
        }
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_574) === null) {
        var1 = false;
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_575) === null) {
        var1 = false;
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_576) === null) {
        var1 = false;
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_577) === null) {
        var1 = false;
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_578) === null) {
        var1 = false;
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_579) === null) {
        var1 = false;
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_580) === null) {
        var1 = false;
    }
    {
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_581) === null) {
            var1 = false;
        }
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_584) === null) {
            var1 = false;
        }
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_585) === null) {
            var1 = false;
        }
    }
    if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_586) === null) {
        var1 = false;
    }
    {
        if (field_6942.js5ResourceProvider.method_146(Js5Archive.field_587) === null) {
            var1 = false;
        }
    }
    return var1;
};

// 822 obf: bootstrap.bnv.j
method_5376 = (arg0): void => {
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_563) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_564) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_565) as { method_1444: () => unknown }).method_1444());
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_566) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_567) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_568) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120(
        true
            ? (
                  field_6942.js5ResourceProvider.method_146(Js5Archive.JS5_SPRITES) as {
                      method_1444: () => unknown;
                  }
              ).method_1444()
            : {}
    );
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_569) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120(0);
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_571) as { method_1444: () => unknown }).method_1444());
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_572) as { method_1444: () => unknown }).method_1444() : {}
    );
    if (!class_53.field_4196) {
        arg0.method_120(0);
    }
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_574) as { method_1444: () => unknown }).method_1444());
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_575) as { method_1444: () => unknown }).method_1444());
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_576) as { method_1444: () => unknown }).method_1444());
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_577) as { method_1444: () => unknown }).method_1444());
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_578) as { method_1444: () => unknown }).method_1444());
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_579) as { method_1444: () => unknown }).method_1444());
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_580) as { method_1444: () => unknown }).method_1444());
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_581) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120(0);
    arg0.method_120(0);
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_584) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_585) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120((field_6942.js5ResourceProvider.method_146(Js5Archive.field_586) as { method_1444: () => unknown }).method_1444());
    arg0.method_120(
        true ? (field_6942.js5ResourceProvider.method_146(Js5Archive.field_587) as { method_1444: () => unknown }).method_1444() : {}
    );
    arg0.method_120(0);
    arg0.method_120(0);
    arg0.method_120(0);
    arg0.method_120(0);
    arg0.method_120(0);
};
