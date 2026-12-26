import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { VarTypeList } from '../../game/runetek5/config/vartype/VarTypeList';
import type { ChatHistory } from '../chat/ChatHistory';
import type { ClientWatch } from '../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../logic/MainLogicManager';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { FriendChatManager } from '../network/packethandlers/FriendChatManager';
import type { AccountCreationManager } from './AccountCreationManager';
import { Packet, type Int64Parts } from '../../bytepacking/Packet';
import { ModeWhere } from '../../constants/ModeWhere';
import { Isaac } from '../../encryption/Isaac';
import { GameShell } from '../../framework/baseapp/GameShell';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { class_118 } from '../../unidentified/class_118';
import { class_122 } from '../../unidentified/class_122';
import { class_96 } from '../../unidentified/class_96';
import { class_49 } from '../../unidentified/class_49';
import { ClientState } from '../ClientState';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { JavascriptFunction } from '../web/JavascriptFunction';
import { LoginReply } from './LoginReply';

// 789 obf: bootstrap.bsu.au
let method_4628: () => void;
// 789 obf: bootstrap.bsu.an
let method_4629: (arg0: boolean) => void;
// 789 obf: bootstrap.bsu.S
let method_4630: (arg0: boolean) => void;
// 789 obf: bootstrap.bsu.aO
let method_4631: (
    arg0: number,
    arg1: {
        // 789 obf: bootstrap._dxd
        method_2248: () => void;

        // 789 obf: bootstrap._dwo
        method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

        // 789 obf: bootstrap._dwr
        method_2250: () => unknown;

        // 789 obf: bootstrap._dxj
        method_2251: () => void;

        // 789 obf: bootstrap._dxg
        method_2083: (arg0: {
            packet: {
                method_186: (arg0: unknown) => void;
                getPos: () => unknown;
                method_196: (arg0: unknown) => void;
                method_187: (arg0: unknown) => void;
                method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                setPos: (arg0: number) => void;
                method_287: (arg0: unknown) => void;
                method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
            };
        }) => void;

        // 789 obf: bootstrap._dxh
        method_2252: () => void;

        // 789 obf: bootstrap._dwu
        method_2253: () => number;

        // 789 obf: bootstrap._dwv
        method_2254: (arg0: number) => unknown;

        // 789 obf: bootstrap._dwp
        method_2255: (arg0: unknown, arg1: unknown) => void;
        // 789 obf: bootstrap._lbj
        field_2515: number;

        // 789 obf: bootstrap._dxf
        method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

        // 789 obf: bootstrap.setTimeout
        setTimeout: (arg0: number) => void;
    },
    arg2: string,
    arg3: string,
    arg4: boolean,
    arg5: boolean,
    arg6: boolean,
    arg7: Int64Parts
) => void;
// 789 obf: bootstrap.bsu.U
let method_4632: (arg0: number) => void;
// 789 obf: bootstrap.bsu.az
let method_4633: () => void;
// 789 obf: bootstrap.bsu.r
let method_4634: () => Packet;
// 789 obf: bootstrap.bsu.aN
let method_4635: () => Packet;
// 789 obf: bootstrap.bsu.av
let method_4636: () => boolean;
// 789 obf: bootstrap.bsu.e
let method_4637: (arg0: {
    // 789 obf: bootstrap._iuv
    method_196: (arg0: unknown) => void;
}) => void;

// 789 obf: bootstrap.bsu.ad
let field_5482: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: {
        field_2497: { value: unknown };
        field_2498: { value: { id: number } };
        field_2499: { value: number };
        field_2500: { value: { id: number } };
        field_2501: { value: string };
        field_2502: { value: unknown };
        field_2503: { value: unknown };
        field_2504: { value: string };
        field_2505: { value: unknown };
        field_2506: { value: unknown };
        field_2507: { value: unknown };
        field_2508: { value: unknown };
        field_2509: { value: unknown };
        field_1817: { value: unknown };
    };
    // 789 obf: bootstrap._ckz
    field_2510: {
        method_2218: () => unknown;
        method_2219: () => void;
        method_2220: () =>
            | { method_2206: () => unknown }
            | { method_2209: () => unknown }
            | { getWorldID: () => unknown }
            | { method_41: (arg0: unknown) => unknown };
        method_2221: () => { method_2206: () => unknown } | { method_2209: () => unknown };
        method_2222: () => unknown;
        method_2223: (arg0: {
            // 789 obf: bootstrap._ode
            getWorldID: () => unknown;
        }) => void;
        method_2224: () => unknown;
        method_2225: () => void;
    };
    // 789 obf: bootstrap._clq
    field_2370: { method_2226: () => void; method_2227: () => unknown; method_2228: () => unknown };

    // 789 obf: bootstrap._cka
    method_2229: (arg0: number) => void;
    // 789 obf: bootstrap._clh
    field_2511: typeof AccountCreationManager;

    // 789 obf: bootstrap._cjz
    getMainState: () => number;
    // 789 obf: bootstrap._cns
    field_2512: typeof ClientWatch;
    // 789 obf: bootstrap._bj
    field_259: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

    // 789 obf: bootstrap._cki
    method_2233: () => { field_1112: { getValue: () => unknown } } | { method_1046: () => unknown };

    // 789 obf: bootstrap._cju
    method_2234: () => {
        method_2235: (arg0: {
            method_186: (arg0: unknown) => unknown;
            getPos: () => unknown;
            method_196: (arg0: unknown) => unknown;
            method_187: (arg0: unknown) => unknown;
            method_289: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            setPos: (arg0: unknown) => unknown;
            method_287: (arg0: unknown) => unknown;
            method_281: (arg0: unknown) => unknown;
            method_316: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        }) => void;
    };

    // 789 obf: bootstrap._ckk
    method_2236: () => { serialize: () => unknown };

    // 789 obf: bootstrap._cjx
    method_2237: () => unknown;
    // 789 obf: bootstrap._ih
    field_1523: {
        method_2238: () => { method_2239: (arg0: Packet | undefined) => { id: number; value: unknown }; list: (arg0: number) => unknown };
    };
    // 789 obf: bootstrap._bxb
    field_1482: { method_2084: () => { method_2240: () => { method_1644: unknown } }; method_1492: () => number };

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1800: (arg0: boolean) => void };
    // 789 obf: bootstrap._cms
    field_1663: {
        method_2241: (
            arg0: {
                g1: () => number;
                method_46: () => unknown;
                method_317: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                method_305: (arg0?: boolean) => unknown;
                method_295: () => Int64Parts;
                g4: () => number;
                setPos: (arg0: number) => void;
                method_307: (arg0: unknown) => unknown;
                method_308: (arg0: unknown, arg1: number, arg2: number) => void;
                getPos: () => number;
                method_293: () => unknown;
                method_48: () => unknown;
                method_294: () => void;
            },
            arg1: number
        ) => void;
    };
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;

    // 789 obf: bootstrap._ckd
    method_2244: (arg0: {
        method_2145: (arg0: number) => void;
        method_2147: (arg0: number) => void;
        method_2149: (arg0: boolean) => void;
        method_2155: (arg0: boolean) => void;
        method_2157: (arg0: boolean) => void;
        method_2178: (arg0: unknown) => void;
        method_2165: (arg0: boolean) => void;
        method_2151: (arg0: unknown) => void;
        method_2190: (arg0: unknown) => void;
        method_2169: (arg0: Int64Parts) => void;
        method_2167: (arg0: boolean) => void;
        method_2175: (arg0: number) => void;
        method_2177: (arg0: number) => void;
        method_2159: (arg0: unknown) => void;
        method_2161: (arg0: unknown) => void;
        method_2182: (arg0: unknown) => void;
        method_2183: (arg0: number) => void;
        method_2163: (arg0: number) => void;
        method_2171: (arg0: unknown) => void;
        method_2173: (arg0: unknown) => void;
        method_2153: (arg0: boolean) => void;
        method_1715: (arg0: unknown) => void;
        method_2188: (arg0: number) => void;
        method_2186: (arg0: number) => void;
        method_1825: () => number;
        method_2148: () => boolean;
        method_2156: () => unknown;
        method_2164: () => boolean;
    }) => void;

    // 789 obf: bootstrap._ckh
    method_2245: (arg0: { method_2200: (arg0: boolean) => void; method_2204: (arg0: boolean) => void }) => void;
    // 789 obf: bootstrap._clt
    field_1816: typeof ChatHistory;
    // 789 obf: bootstrap._clz
    field_2513: typeof FriendChatManager;
    // 789 obf: bootstrap._clx
    field_2514: typeof ClanManager;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: { method_131: (arg0: unknown) => unknown };
};
// 789 obf: bootstrap.bsu.aW
const field_5483 = 100;
// 789 obf: bootstrap.bsu.N
const field_5484 = 200;
// 789 obf: bootstrap.bsu.R
let field_5485 = -1;
// 789 obf: bootstrap.bsu.m
let field_5486: {
    // 789 obf: bootstrap._dxd
    method_2248: () => void;

    // 789 obf: bootstrap._dwo
    method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 789 obf: bootstrap._dwr
    method_2250: () => unknown;

    // 789 obf: bootstrap._dxj
    method_2251: () => void;

    // 789 obf: bootstrap._dxg
    method_2083: (arg0: {
        packet: {
            method_186: (arg0: unknown) => void;
            getPos: () => unknown;
            method_196: (arg0: unknown) => void;
            method_187: (arg0: unknown) => void;
            method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
            setPos: (arg0: number) => void;
            method_287: (arg0: unknown) => void;
            method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
            method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
        };
    }) => void;

    // 789 obf: bootstrap._dxh
    method_2252: () => void;

    // 789 obf: bootstrap._dwu
    method_2253: () => number;

    // 789 obf: bootstrap._dwv
    method_2254: (arg0: number) => unknown;

    // 789 obf: bootstrap._dwp
    method_2255: (arg0: unknown, arg1: unknown) => void;
    // 789 obf: bootstrap._lbj
    field_2515: number;

    // 789 obf: bootstrap._dxf
    method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

    // 789 obf: bootstrap.setTimeout
    setTimeout: (arg0: number) => void;
} | null = null;
// 789 obf: bootstrap.bsu.J
let field_5487 = false;
// 789 obf: bootstrap.bsu.at
let field_5488: number[] | null = null;
// 789 obf: bootstrap.bsu.aZ
let field_5489 = '';
let field_5490 = '';
// 789 obf: bootstrap.bsu.g
let field_5491 = 0;
// 789 obf: bootstrap.bsu.ah
let field_5492 = 0;
// 789 obf: bootstrap.bsu.M
let field_5493: number;
// 789 obf: bootstrap.bsu.ag
let field_5494: number;
// 789 obf: bootstrap.bsu.aS
let field_5495: number;
// 789 obf: bootstrap.bsu.ac
let field_5496 = 0;
// 789 obf: bootstrap.bsu.X
let field_5497 = 0;

// 789 obf: bootstrap.bsu.ar
let field_5498 = false;
// 789 obf: bootstrap.bsu.L
const field_5499 = 4;
// 789 obf: bootstrap.bsu.ai
const field_5500 = 0;
// 789 obf: bootstrap.bsu.E
const field_5501 = 10;
// 789 obf: bootstrap.bsu.i
const field_5502 = 15;
// 789 obf: bootstrap.bsu.aL
const field_5503 = 30;
// 789 obf: bootstrap.bsu.H
const field_5504 = 40;
// 789 obf: bootstrap.bsu.a
const field_5505 = 50;
// 789 obf: bootstrap.bsu.aD
const field_5506 = 60;
// 789 obf: bootstrap.bsu.s
const field_5507 = 70;
// 789 obf: bootstrap.bsu.o
const field_5508 = 80;
// 789 obf: bootstrap.bsu.aY
const field_5509 = 90;
// 789 obf: bootstrap.bsu.K
const field_5510 = 92;
// 789 obf: bootstrap.bsu.h
const field_5511 = 94;
// 789 obf: bootstrap.bsu.aP
const field_5512 = 96;
// 789 obf: bootstrap.bsu.q
const field_5513 = 100;
// 789 obf: bootstrap.bsu.k
const field_5514 = 110;
// 789 obf: bootstrap.bsu.am
const field_5515 = 120;
// 789 obf: bootstrap.bsu.aI
const field_5516 = 130;
// 789 obf: bootstrap.bsu.F
const field_5517 = 132;
// 789 obf: bootstrap.bsu.ao
const field_5518 = 134;
// 789 obf: bootstrap.bsu.Q
const field_5519 = 136;
// 789 obf: bootstrap.bsu.G
const field_5520 = 140;
// 789 obf: bootstrap.bsu.T
const field_5521 = 150;
// 789 obf: bootstrap.bsu.aV
const field_5522 = 160;
// 789 obf: bootstrap.bsu.v
const field_5523 = 170;
// 789 obf: bootstrap.bsu.t
const field_5524 = 180;
// 789 obf: bootstrap.bsu.aa
const field_5525 = 190;
// 789 obf: bootstrap.bsu.W
const field_5526 = 200;
// 789 obf: bootstrap.bsu.a0
const field_5527 = 210;
// 789 obf: bootstrap.bsu.aT
const field_5528 = 220;
// 789 obf: bootstrap.bsu.z
const field_5529 = 230;
// 789 obf: bootstrap.bsu.aK
const field_5530 = 240;
// 789 obf: bootstrap.bsu.y
const field_5531 = 250;
// 789 obf: bootstrap.bsu.aj
const field_5532 = 260;
// 789 obf: bootstrap.bsu.j
const field_5533 = 270;
// 789 obf: bootstrap.bsu.C
let field_5534 = field_5500;
// 789 obf: bootstrap.bsu.Y
const field_5535 = 1e3;
// 789 obf: bootstrap.bsu.O
let field_5536 = false;
// 789 obf: bootstrap.bsu.P
let field_5537 = -1;
// 789 obf: bootstrap.bsu.ax
let field_5538 = {
    // 789 obf: bootstrap.bsu._hnq
    high: -1,
    // 789 obf: bootstrap.bsu._hns
    low: 0
};
// 789 obf: bootstrap.bsu.aR
let field_5539: number;
// 789 obf: bootstrap.bsu.aQ
let field_5540:
    | {
          // 789 obf: bootstrap.buffer
          buffer: unknown;
      }
    | undefined = undefined;

// 789 obf: bootstrap.bsu.al
let field_5541 = {
    // 789 obf: bootstrap.bsu._hnq
    high: 0,
    // 789 obf: bootstrap.bsu._hns
    low: 0
};
// 789 obf: bootstrap.bsu.A
const field_5542 = {
    // 789 obf: bootstrap.bsu._hnq
    high: 0,
    // 789 obf: bootstrap.bsu._hns
    low: Math.floor(Math.random() * 99999999)
};
// 789 obf: bootstrap.bsu.I
let field_5543: number = LoginReply.field_2379;

// 789 obf: bootstrap.bsu.V
let field_5544 = 0;

// 789 obf: bootstrap.bsu.b
let field_5545 = -1;

// 789 obf: bootstrap.bsu.n
let field_5546 = -1;

// 789 obf: bootstrap.bsu.Z
let field_5547 = 0;

// 789 obf: bootstrap.bsu.aM
let field_5548 = false;

// 789 obf: bootstrap.bsu.x
let field_5549: number;
// 789 obf: bootstrap.bsu.u
let field_5550: number;
// 789 obf: bootstrap.bsu.af
let field_5551: unknown;
// 789 obf: bootstrap.bsu.D
let field_5552: Packet | undefined = undefined;
// 789 obf: bootstrap.bsu.B
let field_5553: number = LoginReply.field_2379;

// 789 obf: bootstrap.bsu.aJ
let field_5554: number = LoginReply.field_2379;

// 789 obf: bootstrap.bsu.ae
let field_5555 = -1;

// 789 obf: bootstrap.bsu.d
let field_5556 = -1;

// 789 obf: bootstrap.bsu.aE
const method_4638 = (): boolean => {
    return field_5534 !== field_5500;
};

// 789 obf: bootstrap.bsu.aH
const method_4639 = (): boolean => {
    if (method_4638()) {
        return false;
    }
    if (field_5482.field_2511.method_2230().id > 0) {
        return false;
    }
    if (field_5482.getMainState() === ClientState.field_2241 && !field_5498) {
        return false;
    }
    return true;
};

// 789 obf: bootstrap.bsu.aC
const method_4640 = (): void => {
    field_5534 = field_5500;
    field_5543 = LoginReply.field_2379;
    field_5553 = LoginReply.field_2379;
};

// 789 obf: bootstrap.bsu.aG
const method_4641 = (): void => {
    if (field_5540 !== undefined) {
        const var1 = new Int32Array(field_5540.buffer as Iterable<number>);
        field_5538.high = var1[0];
        field_5538.low = var1[1];
        field_5541.high = var1[2];
        field_5541.low = var1[3];
    }
};

// 789 obf: bootstrap.bsu.f
const method_4642 = (): void => {
    field_5538.high = -1;
    field_5538.low = 0;
    field_5541.high = 0;
    field_5541.low = 0;
    field_5537 = -1;
};

// 789 obf: bootstrap.bsu.au
method_4628 = () => {
    field_5498 = true;
    if (!method_4639()) {
        field_5498 = false;
        return;
    }
    method_4630(field_5498);
};

// 789 obf: bootstrap.bsu.an
method_4629 = (arg0: boolean): void => {
    method_4640();
    if (arg0) {
        field_5482.method_2229(ClientState.field_939);
        (field_5482.field_2370.method_2228() as { method_2248: () => void }).method_2248();
        method_4631(
            field_5483,
            field_5482.field_2370.method_2227() as {
                // 789 obf: bootstrap._dxd
                method_2248: () => void;

                // 789 obf: bootstrap._dwo
                method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 789 obf: bootstrap._dwr
                method_2250: () => unknown;

                // 789 obf: bootstrap._dxj
                method_2251: () => void;

                // 789 obf: bootstrap._dxg
                method_2083: (arg0: {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 789 obf: bootstrap._dxh
                method_2252: () => void;

                // 789 obf: bootstrap._dwu
                method_2253: () => number;

                // 789 obf: bootstrap._dwv
                method_2254: (arg0: number) => unknown;

                // 789 obf: bootstrap._dwp
                method_2255: (arg0: unknown, arg1: unknown) => void;
                // 789 obf: bootstrap._lbj
                field_2515: number;

                // 789 obf: bootstrap._dxf
                method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

                // 789 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            field_5489,
            field_5490,
            false,
            false,
            false,
            field_5538
        );
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex) {}
    } else {
        field_5482.method_2229(ClientState.LOGINSCREEN);
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex_2) {}
    }
};

// 789 obf: bootstrap.bsu.S
method_4630 = (arg0: boolean) => {
    if (field_5540 !== undefined) {
        method_4641();
        method_4631(
            field_5484,
            field_5482.field_2370.method_2228() as {
                // 789 obf: bootstrap._dxd
                method_2248: () => void;

                // 789 obf: bootstrap._dwo
                method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 789 obf: bootstrap._dwr
                method_2250: () => unknown;

                // 789 obf: bootstrap._dxj
                method_2251: () => void;

                // 789 obf: bootstrap._dxg
                method_2083: (arg0: {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 789 obf: bootstrap._dxh
                method_2252: () => void;

                // 789 obf: bootstrap._dwu
                method_2253: () => number;

                // 789 obf: bootstrap._dwv
                method_2254: (arg0: number) => unknown;

                // 789 obf: bootstrap._dwp
                method_2255: (arg0: unknown, arg1: unknown) => void;
                // 789 obf: bootstrap._lbj
                field_2515: number;

                // 789 obf: bootstrap._dxf
                method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

                // 789 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg0,
            false,
            true,
            field_5538
        );
        return;
    }
    if (field_5537 !== -1) {
        method_4631(
            field_5484,
            field_5482.field_2370.method_2228() as {
                // 789 obf: bootstrap._dxd
                method_2248: () => void;

                // 789 obf: bootstrap._dwo
                method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 789 obf: bootstrap._dwr
                method_2250: () => unknown;

                // 789 obf: bootstrap._dxj
                method_2251: () => void;

                // 789 obf: bootstrap._dxg
                method_2083: (arg0: {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 789 obf: bootstrap._dxh
                method_2252: () => void;

                // 789 obf: bootstrap._dwu
                method_2253: () => number;

                // 789 obf: bootstrap._dwv
                method_2254: (arg0: number) => unknown;

                // 789 obf: bootstrap._dwp
                method_2255: (arg0: unknown, arg1: unknown) => void;
                // 789 obf: bootstrap._lbj
                field_2515: number;

                // 789 obf: bootstrap._dxf
                method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

                // 789 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg0,
            field_5538.high === -1,
            true,
            field_5538
        );
        return;
    }
    method_4642();
    method_4631(
        field_5484,
        field_5482.field_2370.method_2228() as {
            // 789 obf: bootstrap._dxd
            method_2248: () => void;

            // 789 obf: bootstrap._dwo
            method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

            // 789 obf: bootstrap._dwr
            method_2250: () => unknown;

            // 789 obf: bootstrap._dxj
            method_2251: () => void;

            // 789 obf: bootstrap._dxg
            method_2083: (arg0: {
                packet: {
                    method_186: (arg0: unknown) => void;
                    getPos: () => unknown;
                    method_196: (arg0: unknown) => void;
                    method_187: (arg0: unknown) => void;
                    method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                    setPos: (arg0: number) => void;
                    method_287: (arg0: unknown) => void;
                    method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                    method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                };
            }) => void;

            // 789 obf: bootstrap._dxh
            method_2252: () => void;

            // 789 obf: bootstrap._dwu
            method_2253: () => number;

            // 789 obf: bootstrap._dwv
            method_2254: (arg0: number) => unknown;

            // 789 obf: bootstrap._dwp
            method_2255: (arg0: unknown, arg1: unknown) => void;
            // 789 obf: bootstrap._lbj
            field_2515: number;

            // 789 obf: bootstrap._dxf
            method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

            // 789 obf: bootstrap.setTimeout
            setTimeout: (arg0: number) => void;
        },
        field_5489,
        field_5490,
        arg0,
        false,
        false,
        field_5538
    );
};

// 789 obf: bootstrap.bsu.aO
method_4631 = (arg0: number, arg1, arg2: string, arg3: string, arg4: boolean, arg5: boolean, arg6: boolean, arg7) => {
    field_5485 = arg0;
    field_5486 = arg1;
    field_5489 = arg2;
    field_5490 = arg3;
    field_5498 = arg4;
    field_5536 = arg5;
    field_5538 = arg7;
    if (!arg6) {
        field_5538.high = -1;
        field_5538.low = 0;
    }
    field_5487 = arg6;
    if (!field_5487 && (field_5489 === '' || field_5490 === '')) {
        method_4632(LoginReply.field_2386);
        method_4633();
        return;
    }
    field_5486.method_2248();
    method_4632(LoginReply.field_2380);
    field_5534 = field_5501;
    field_5491 = 0;
    field_5492 = 0;
};

// 789 obf: bootstrap.bsu.U
method_4632 = (arg0: number): void => {
    if (field_5485 === field_5483) {
        field_5553 = arg0;
    } else {
        field_5543 = arg0;
    }
    if (LoginManager.method_2281 !== null && (arg0 > 0 || arg0 === LoginReply.field_2382)) {
        LoginManager.method_2281(arg0);
    }
};

// 789 obf: bootstrap.bsu.az
method_4633 = (): void => {
    field_5498 = false;
};

// 789 obf: bootstrap.bsu.aX
// 789 obf: bootstrap.bsu
export class LoginManager {
    private constructor() {}

    // 789 obf: bootstrap.bsu._kzp
    static method_2256(): number {
        return field_5497;
    }

    // 789 obf: bootstrap.bsu._kzq
    static method_2257(): boolean {
        return field_5540 !== undefined;
    }

    // 789 obf: bootstrap.bsu._kzr
    static method_2258(): number {
        return field_5543;
    }

    // 789 obf: bootstrap.bsu._kzs
    static method_2259(): number {
        return field_5544;
    }

    // 789 obf: bootstrap.bsu._kzu
    static method_2260(): number {
        return field_5545;
    }

    // 789 obf: bootstrap.bsu._kzv
    static method_2261(): number {
        return field_5546;
    }

    // 789 obf: bootstrap.bsu._kzw
    static method_2262(): number {
        return field_5547;
    }

    // 789 obf: bootstrap.bsu._kzy
    static method_2263(): boolean {
        return field_5548;
    }

    // 789 obf: bootstrap.bsu._kzz
    static method_2264(): number {
        return field_5553;
    }

    // 789 obf: bootstrap.bsu._laa
    static method_2265(): number {
        return field_5554;
    }

    // 789 obf: bootstrap.bsu._lab
    static method_2266(arg0: number): void {
        field_5554 = arg0;
    }

    // 789 obf: bootstrap.bsu._lac
    static method_2267(): number {
        return field_5555;
    }

    // 789 obf: bootstrap.bsu._lae
    static method_2268(arg0: number): void {
        field_5555 = arg0;
    }

    // 789 obf: bootstrap.bsu._lag
    static method_2269(): number {
        return field_5556;
    }

    // 789 obf: bootstrap.bsu._lah
    static method_2270(arg0: number): void {
        field_5556 = arg0;
    }

    // 789 obf: bootstrap.bsu._bi
    static method_27(arg0: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: {
            field_2497: { value: unknown };
            field_2498: { value: { id: number } };
            field_2499: { value: unknown };
            field_2500: { value: { id: number } };
            field_2501: { value: string };
            field_2502: { value: unknown };
            field_2503: { value: unknown };
            field_2504: { value: string };
            field_2505: { value: unknown };
            field_2506: { value: unknown };
            field_2507: { value: unknown };
            field_2508: { value: unknown };
            field_2509: { value: unknown };
            field_1817: { value: unknown };
        };
        // 789 obf: bootstrap._ckz
        field_2510: {
            method_2218: () => boolean;
            method_2219: () => void;
            method_2220: () =>
                | { method_2206: () => unknown }
                | { method_2209: () => unknown }
                | { getWorldID: () => unknown }
                | { method_41: (arg0: unknown) => unknown };
            method_2221: () => { method_2206: () => unknown } | { method_2209: () => unknown };
            method_2222: () => class_49 | null;
            method_2223: (arg0: {
                // 789 obf: bootstrap._ode
                getWorldID: () => number;
            }) => void;
            method_2224: () => class_49 | null;
            method_2225: () => void;
        };
        // 789 obf: bootstrap._clq
        field_2370: { method_2226: () => void; method_2227: () => ServerConnection; method_2228: () => ServerConnection };

        // 789 obf: bootstrap._cka
        method_2229: (arg0: number) => void;
        // 789 obf: bootstrap._clh
        field_2511: typeof AccountCreationManager;

        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._cns
        field_2512: typeof ClientWatch;
        // 789 obf: bootstrap._bj
        field_259: { getCanvasWidth: () => number; getCanvasHeight: () => number };

        // 789 obf: bootstrap._cki
        method_2233: () => { field_1112: { getValue: () => unknown } } | { method_1046: () => unknown };

        // 789 obf: bootstrap._cju
        method_2234: () => {
            method_2235: (arg0: {
                method_186: (arg0: number) => unknown;
                getPos: () => number;
                method_196: (arg0: number) => unknown;
                method_187: (arg0: number) => unknown;
                method_289: (arg0: ArrayBuffer, arg1: number, arg2: number) => unknown;
                setPos: (arg0: number) => unknown;
                method_287: (arg0: string) => unknown;
                method_281: (arg0: Int64Parts) => unknown;
                method_316: (arg0: unknown, arg1: number, arg2: number) => unknown;
            }) => void;
        };

        // 789 obf: bootstrap._ckk
        method_2236: () => { serialize: () => unknown };

        // 789 obf: bootstrap._cjx
        method_2237: () => number;
        // 789 obf: bootstrap._ih
        field_1523: {
            method_2238: () => VarTypeList;
        };
        // 789 obf: bootstrap._bxb
        field_1482: { method_2084: () => { method_2240: () => { method_1644: unknown } }; method_1492: () => number };

        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1800: (arg0: boolean) => void };
        // 789 obf: bootstrap._cms
        field_1663: {
            method_2241: (
                arg0: {
                    g1: () => number;
                    method_46: () => number;
                    method_317: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    method_305: (arg0?: boolean) => string;
                    method_295: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_307: (arg0: number) => string;
                    method_308: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_293: () => number;
                    method_48: () => number;
                    method_294: () => void;
                },
                arg1: number
            ) => void;
        };
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;

        // 789 obf: bootstrap._ckd
        method_2244: (arg0: {
            method_2145: (arg0: number) => void;
            method_2147: (arg0: number) => void;
            method_2149: (arg0: boolean) => void;
            method_2155: (arg0: boolean) => void;
            method_2157: (arg0: boolean) => void;
            method_2178: (arg0: number) => void;
            method_2165: (arg0: boolean) => void;
            method_2151: (arg0: number) => void;
            method_2190: (arg0: number) => void;
            method_2169: (arg0: Int64Parts) => void;
            method_2167: (arg0: boolean) => void;
            method_2175: (arg0: number) => void;
            method_2177: (arg0: number) => void;
            method_2159: (arg0: number) => void;
            method_2161: (arg0: number) => void;
            method_2182: (arg0: number) => void;
            method_2183: (arg0: number) => void;
            method_2163: (arg0: number) => void;
            method_2171: (arg0: number) => void;
            method_2173: (arg0: number) => void;
            method_2153: (arg0: boolean) => void;
            method_1715: (arg0: string) => void;
            method_2188: (arg0: number) => void;
            method_2186: (arg0: number) => void;
            method_1825: () => number;
            method_2148: () => boolean;
            method_2156: () => boolean;
            method_2164: () => boolean;
        }) => void;

        // 789 obf: bootstrap._ckh
        method_2245: (arg0: { method_2200: (arg0: boolean) => void; method_2204: (arg0: boolean) => void }) => void;
        // 789 obf: bootstrap._clt
        field_1816: typeof ChatHistory;
        // 789 obf: bootstrap._clz
        field_2513: typeof FriendChatManager;
        // 789 obf: bootstrap._clx
        field_2514: typeof ClanManager;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: { method_131: (arg0: unknown) => unknown };
    }): void {
        field_5482 = arg0 as {
            // 789 obf: bootstrap.clientParameters
            clientParameters: {
                field_2497: { value: unknown };
                field_2498: { value: { id: number } };
                field_2499: { value: number };
                field_2500: { value: { id: number } };
                field_2501: { value: string };
                field_2502: { value: unknown };
                field_2503: { value: unknown };
                field_2504: { value: string };
                field_2505: { value: unknown };
                field_2506: { value: unknown };
                field_2507: { value: unknown };
                field_2508: { value: unknown };
                field_2509: { value: unknown };
                field_1817: { value: unknown };
            };
            // 789 obf: bootstrap._ckz
            field_2510: {
                method_2218: () => unknown;
                method_2219: () => void;
                method_2220: () =>
                    | { method_2206: () => unknown }
                    | { method_2209: () => unknown }
                    | { getWorldID: () => unknown }
                    | { method_41: (arg0: unknown) => unknown };
                method_2221: () => { method_2206: () => unknown } | { method_2209: () => unknown };
                method_2222: () => unknown;
                method_2223: (arg0: {
                    // 789 obf: bootstrap._ode
                    getWorldID: () => unknown;
                }) => void;
                method_2224: () => unknown;
                method_2225: () => void;
            };
            // 789 obf: bootstrap._clq
            field_2370: { method_2226: () => void; method_2227: () => unknown; method_2228: () => unknown };

            // 789 obf: bootstrap._cka
            method_2229: (arg0: number) => void;
            // 789 obf: bootstrap._clh
            field_2511: typeof AccountCreationManager;

            // 789 obf: bootstrap._cjz
            getMainState: () => number;
            // 789 obf: bootstrap._cns
            field_2512: typeof ClientWatch;
            // 789 obf: bootstrap._bj
            field_259: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

            // 789 obf: bootstrap._cki
            method_2233: () => { field_1112: { getValue: () => unknown } } | { method_1046: () => unknown };

            // 789 obf: bootstrap._cju
            method_2234: () => {
                method_2235: (arg0: {
                    method_186: (arg0: unknown) => unknown;
                    getPos: () => unknown;
                    method_196: (arg0: unknown) => unknown;
                    method_187: (arg0: unknown) => unknown;
                    method_289: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    setPos: (arg0: unknown) => unknown;
                    method_287: (arg0: unknown) => unknown;
                    method_281: (arg0: unknown) => unknown;
                    method_316: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                }) => void;
            };

            // 789 obf: bootstrap._ckk
            method_2236: () => { serialize: () => unknown };

            // 789 obf: bootstrap._cjx
            method_2237: () => unknown;
            // 789 obf: bootstrap._ih
            field_1523: {
                method_2238: () => {
                    method_2239: (arg0: Packet | undefined) => { id: number; value: unknown };
                    list: (arg0: number) => unknown;
                };
            };
            // 789 obf: bootstrap._bxb
            field_1482: { method_2084: () => { method_2240: () => { method_1644: unknown } }; method_1492: () => number };

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1800: (arg0: boolean) => void };
            // 789 obf: bootstrap._cms
            field_1663: {
                method_2241: (
                    arg0: {
                        g1: () => number;
                        method_46: () => unknown;
                        method_317: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        method_305: (arg0?: boolean) => unknown;
                        method_295: () => Int64Parts;
                        g4: () => number;
                        setPos: (arg0: number) => void;
                        method_307: (arg0: unknown) => unknown;
                        method_308: (arg0: unknown, arg1: number, arg2: number) => void;
                        getPos: () => number;
                        method_293: () => unknown;
                        method_48: () => unknown;
                        method_294: () => void;
                    },
                    arg1: number
                ) => void;
            };
            // 789 obf: bootstrap._cnp
            field_1706: typeof MainLogicManager;

            // 789 obf: bootstrap._ckd
            method_2244: (arg0: {
                method_2145: (arg0: number) => void;
                method_2147: (arg0: number) => void;
                method_2149: (arg0: boolean) => void;
                method_2155: (arg0: boolean) => void;
                method_2157: (arg0: boolean) => void;
                method_2178: (arg0: unknown) => void;
                method_2165: (arg0: boolean) => void;
                method_2151: (arg0: unknown) => void;
                method_2190: (arg0: unknown) => void;
                method_2169: (arg0: Int64Parts) => void;
                method_2167: (arg0: boolean) => void;
                method_2175: (arg0: number) => void;
                method_2177: (arg0: number) => void;
                method_2159: (arg0: unknown) => void;
                method_2161: (arg0: unknown) => void;
                method_2182: (arg0: unknown) => void;
                method_2183: (arg0: number) => void;
                method_2163: (arg0: number) => void;
                method_2171: (arg0: unknown) => void;
                method_2173: (arg0: unknown) => void;
                method_2153: (arg0: boolean) => void;
                method_1715: (arg0: unknown) => void;
                method_2188: (arg0: number) => void;
                method_2186: (arg0: number) => void;
                method_1825: () => number;
                method_2148: () => boolean;
                method_2156: () => unknown;
                method_2164: () => boolean;
            }) => void;

            // 789 obf: bootstrap._ckh
            method_2245: (arg0: { method_2200: (arg0: boolean) => void; method_2204: (arg0: boolean) => void }) => void;
            // 789 obf: bootstrap._clt
            field_1816: typeof ChatHistory;
            // 789 obf: bootstrap._clz
            field_2513: typeof FriendChatManager;
            // 789 obf: bootstrap._clx
            field_2514: typeof ClanManager;
            // 789 obf: bootstrap._bk
            js5ResourceProvider: { method_131: (arg0: unknown) => unknown };
        };
        field_5540 = field_5482.clientParameters.field_2497.value as
            | {
                  // 789 obf: bootstrap.buffer
                  buffer: unknown;
              }
            | undefined;
    }

    // 789 obf: bootstrap.bsu._cav
    static method_1923(arg0: number, arg1: number): void {
        if (arg1 === ClientState.field_2242) {
            if (arg0 === ClientState.field_2241) {
                method_4628();
            } else if (arg0 === ClientState.field_2244) {
                (globalThis as typeof globalThis & { method_2266: (arg0: unknown) => void }).method_2266(
                    (globalThis as typeof globalThis & { method_2258: () => unknown }).method_2258()
                );
                (globalThis as typeof globalThis & { method_2270: (arg0: unknown) => void }).method_2270(
                    (globalThis as typeof globalThis & { method_2261: () => unknown }).method_2261()
                );
                (globalThis as typeof globalThis & { method_2268: (arg0: unknown) => void }).method_2268(
                    (globalThis as typeof globalThis & { method_2260: () => unknown }).method_2260()
                );
                if (field_5482.field_2510.method_2218()) {
                    field_5482.field_2510.method_2219();
                    field_5482.field_2370.method_2226();
                    field_5482.method_2229(ClientState.field_2243);
                } else {
                    method_4629(field_5548);
                }
            } else {
                method_4629(field_5548);
            }
        } else if (arg1 === ClientState.field_2244) {
            method_4628();
        }
    }

    // 789 obf: bootstrap.bsu._laj
    static readonly method_2271: () => boolean = method_4638;

    // 789 obf: bootstrap.bsu._lam
    static readonly method_2272: () => void = method_4640;

    // 789 obf: bootstrap.bsu._lan
    static method_2273(): void {
        if (field_5534 !== field_5500) {
            field_5486!.method_2248();
            method_4640();
            method_4633();
        }
    }

    // 789 obf: bootstrap.bsu._lap
    static method_2274(arg0: string, arg1: string): void {
        if (!method_4639()) {
            return;
        }
        method_4642();
        method_4631(
            field_5483,
            field_5482.field_2370.method_2227() as {
                // 789 obf: bootstrap._dxd
                method_2248: () => void;

                // 789 obf: bootstrap._dwo
                method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 789 obf: bootstrap._dwr
                method_2250: () => unknown;

                // 789 obf: bootstrap._dxj
                method_2251: () => void;

                // 789 obf: bootstrap._dxg
                method_2083: (arg0: {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 789 obf: bootstrap._dxh
                method_2252: () => void;

                // 789 obf: bootstrap._dwu
                method_2253: () => number;

                // 789 obf: bootstrap._dwv
                method_2254: (arg0: number) => unknown;

                // 789 obf: bootstrap._dwp
                method_2255: (arg0: unknown, arg1: unknown) => void;
                // 789 obf: bootstrap._lbj
                field_2515: number;

                // 789 obf: bootstrap._dxf
                method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

                // 789 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            false,
            false,
            false,
            field_5538
        );
    }

    // 789 obf: bootstrap.bsu._lar
    static method_2275(arg0: number): void {
        if (!method_4639()) {
            return;
        }
        if (arg0 !== field_5537) {
            field_5538.high = -1;
            field_5538.low = 0;
        }
        field_5537 = arg0;
        method_4641();
        method_4631(
            field_5483,
            field_5482.field_2370.method_2227() as {
                // 789 obf: bootstrap._dxd
                method_2248: () => void;

                // 789 obf: bootstrap._dwo
                method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 789 obf: bootstrap._dwr
                method_2250: () => unknown;

                // 789 obf: bootstrap._dxj
                method_2251: () => void;

                // 789 obf: bootstrap._dxg
                method_2083: (arg0: {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 789 obf: bootstrap._dxh
                method_2252: () => void;

                // 789 obf: bootstrap._dwu
                method_2253: () => number;

                // 789 obf: bootstrap._dwv
                method_2254: (arg0: number) => unknown;

                // 789 obf: bootstrap._dwp
                method_2255: (arg0: unknown, arg1: unknown) => void;
                // 789 obf: bootstrap._lbj
                field_2515: number;

                // 789 obf: bootstrap._dxf
                method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

                // 789 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            false,
            field_5538.high === -1,
            true,
            field_5538
        );
    }

    // 789 obf: bootstrap.bsu._las
    static method_2276(): void {
        if (!method_4639()) {
            return;
        }
        field_5544 = 0;
        field_5546 = -1;
        field_5545 = -1;
        field_5548 = true;
        method_4630(false);
    }

    // 789 obf: bootstrap.bsu._lat
    static readonly method_2277: () => void = method_4628;

    // 789 obf: bootstrap.bsu._lav
    // 789 obf: bootstrap.bsu.aq
    static method_2278(arg0: string, arg1: string): void {
        if (!method_4639()) {
            return;
        }
        method_4642();
        (field_5482.field_2370.method_2228() as { method_2248: () => void }).method_2248();
        field_5544 = 0;
        field_5546 = -1;
        field_5545 = -1;
        field_5548 = false;
        method_4631(
            field_5484,
            field_5482.field_2370.method_2228() as {
                // 789 obf: bootstrap._dxd
                method_2248: () => void;

                // 789 obf: bootstrap._dwo
                method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 789 obf: bootstrap._dwr
                method_2250: () => unknown;

                // 789 obf: bootstrap._dxj
                method_2251: () => void;

                // 789 obf: bootstrap._dxg
                method_2083: (arg0: {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 789 obf: bootstrap._dxh
                method_2252: () => void;

                // 789 obf: bootstrap._dwu
                method_2253: () => number;

                // 789 obf: bootstrap._dwv
                method_2254: (arg0: number) => unknown;

                // 789 obf: bootstrap._dwp
                method_2255: (arg0: unknown, arg1: unknown) => void;
                // 789 obf: bootstrap._lbj
                field_2515: number;

                // 789 obf: bootstrap._dxf
                method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

                // 789 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            false,
            false,
            false,
            field_5538
        );
    }

    // 789 obf: bootstrap.bsu._lax
    // 789 obf: bootstrap.bsu.ap
    static method_2279(arg0: number): void {
        if (!method_4639()) {
            return;
        }
        (field_5482.field_2370.method_2228() as { method_2248: () => void }).method_2248();
        field_5544 = 0;
        field_5546 = -1;
        field_5545 = -1;
        if (arg0 !== field_5537) {
            field_5538.high = -1;
            field_5538.low = 0;
        }
        field_5537 = arg0;
        method_4641();
        method_4631(
            field_5484,
            field_5482.field_2370.method_2228() as {
                // 789 obf: bootstrap._dxd
                method_2248: () => void;

                // 789 obf: bootstrap._dwo
                method_2249: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 789 obf: bootstrap._dwr
                method_2250: () => unknown;

                // 789 obf: bootstrap._dxj
                method_2251: () => void;

                // 789 obf: bootstrap._dxg
                method_2083: (arg0: {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 789 obf: bootstrap._dxh
                method_2252: () => void;

                // 789 obf: bootstrap._dwu
                method_2253: () => number;

                // 789 obf: bootstrap._dwv
                method_2254: (arg0: number) => unknown;

                // 789 obf: bootstrap._dwp
                method_2255: (arg0: unknown, arg1: unknown) => void;
                // 789 obf: bootstrap._lbj
                field_2515: number;

                // 789 obf: bootstrap._dxf
                method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown;

                // 789 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            false,
            field_5538.high === -1,
            true,
            field_5538
        );
    }

    // 789 obf: bootstrap.bsu._laz
    static readonly method_2280: (arg0: boolean) => void = method_4629;

    // 789 obf: bootstrap.bsu._lba
    static readonly method_2281: ((arg0: number) => void) | null = null;

    // 789 obf: bootstrap.bsu._lbc
    // 789 obf: bootstrap.bsu.ak
    static method_2282(): void {
        if (field_5534 !== field_5513) {
            return;
        }
        field_5534 = field_5514;
    }

    // 789 obf: bootstrap.bsu._rm
    // 789 obf: bootstrap.bsu.aU
    static method_142(): void {
        let var1:
            | ReturnType<typeof TcpConnectionMessage.createClientMessage>
            | {
                  // 789 obf: bootstrap._efg
                  packet: Packet;
              };

        let var2: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ixk
            method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

            // 789 obf: bootstrap._iwq
            method_305: (arg0?: boolean) => string;

            // 789 obf: bootstrap._ivy
            method_295: () => Int64Parts;

            // 789 obf: bootstrap._ivt
            g4: () => number;

            // 789 obf: bootstrap._iun
            setPos: (arg0: number) => void;

            // 789 obf: bootstrap._iwt
            method_307: (arg0: unknown) => string;

            // 789 obf: bootstrap._iwu
            method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 789 obf: bootstrap._iuo
            getPos: () => number;

            // 789 obf: bootstrap._ivs
            method_293: () => number;

            // 789 obf: bootstrap._ivp
            method_48: () => number;

            // 789 obf: bootstrap._ivx
            method_294: () => void;
        };

        let var3: {
            // 789 obf: bootstrap._dwz
            field_2251: unknown;
            // 789 obf: bootstrap._dwx
            field_2252: unknown;
        };
        let var4: number;

        if (field_5534 === field_5500 || field_5534 === field_5513) {
            return;
        }
        let var5: number;
        if (field_5492 === 0 && field_5534 < field_5509) {
            var5 = 10 * GameShell.field_1030;
        } else {
            var5 = 40 * GameShell.field_1030;
        }
        if (field_5536 && field_5534 >= field_5506) {
            var5 = 120 * GameShell.field_1030;
        }
        if (field_5485 !== field_5484 || (field_5534 !== field_5527 && field_5543 !== LoginReply.field_2425)) {
            field_5491++;
        }
        if (field_5491 > var5) {
            field_5486!.method_2248();
            if (field_5492 < field_5499 - 1) {
                field_5491 = 0;
                field_5492++;
                field_5534 = field_5501;
            } else {
                field_5534 = field_5500;
                method_4632(LoginReply.field_2382);
                method_4633();
                method_4629(false);
                return;
            }
        }
        if (field_5534 === field_5501) {
            if (field_5485 === field_5484) {
                field_5486!.method_2249(
                    (
                        field_5482.field_2510.method_2220() as (
                            | { method_2206: () => unknown }
                            | { method_2209: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_41: (arg0: unknown) => unknown }
                        ) & { method_2206: () => unknown }
                    ).method_2206(),
                    (
                        field_5482.field_2510.method_2220() as (
                            | { method_2206: () => unknown }
                            | { method_2209: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_41: (arg0: unknown) => unknown }
                        ) & { method_2209: () => unknown }
                    ).method_2209(),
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
            } else {
                field_5486!.method_2249(
                    (
                        field_5482.field_2510.method_2221() as ({ method_2206: () => unknown } | { method_2209: () => unknown }) & {
                            method_2206: () => unknown;
                        }
                    ).method_2206(),
                    (
                        field_5482.field_2510.method_2221() as ({ method_2206: () => unknown } | { method_2209: () => unknown }) & {
                            method_2209: () => unknown;
                        }
                    ).method_2209(),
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
            }
            field_5534 = field_5502;
        }
        if (field_5534 === field_5502) {
            if (!field_5486!.method_2250()) {
                return;
            }
            field_5486!.method_2251();

            if (field_5536) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2496.field_2251,
                    LoginProt.field_2496.field_2252,
                    undefined
                );
                var1.packet.method_186(0);
                const var6 = var1.packet.getPos();
                var1.packet.method_196(GameShell.method_945());
                var1.packet.method_196(GameShell.method_946());
                if (field_5485 === field_5484) {
                    var1.packet.method_187(field_5498 ? 1 : 0);
                }
                const var7: Packet = method_4634();
                var7.method_187(field_5537);
                var7.method_186(Math.floor(Math.random() * 99999999));
                var7.method_187(field_5482.clientParameters.field_2498.value.id);
                var7.method_196(field_5482.clientParameters.field_2499.value);
                for (let var8 = 0; var8 < 6; var8++) {
                    var7.method_196(Math.floor(Math.random() * 99999999));
                }
                var7.method_281(field_5542);
                var7.method_187(field_5482.clientParameters.field_2500.value.id);
                var7.method_187(Math.floor(Math.random() * 99999999));
                var7.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);

                var1.packet.method_289(var7.getData(), 0, var7.getPos());
                const var9 = var1.packet.getPos() - var6;
                var1.packet.setPos(var6 - 2);
                var1.packet.method_186(var9);
                var1.packet.setPos(var6 + var9);
            } else {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2489.field_2251,
                    LoginProt.field_2489.field_2252,
                    undefined
                );
            }
            field_5486!.method_2083(
                var1 as typeof var1 & {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5486!.method_2252();
            field_5534 = field_5503;
        }
        if (field_5534 === field_5503) {
            if (field_5486!.method_2253() < 1) {
                return;
            }
            var2 = field_5486!.method_2254(1) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            const var10 = var2.g1();
            if (var10 !== 0) {
                field_5534 = field_5500;
                method_4632(var10);
                field_5486!.method_2248();
                method_4633();
                return;
            }
            if (field_5536) {
                field_5534 = field_5504;
            } else {
                field_5534 = field_5508;
            }
        }
        if (field_5534 === field_5504) {
            if (field_5486!.method_2253() < 2) {
                return;
            }
            var2 = field_5486!.method_2254(2) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5539 = var2.method_46();
            field_5534 = field_5505;
        }
        if (field_5534 === field_5505) {
            if (field_5486!.method_2253() < field_5539) {
                return;
            }
            var2 = field_5486!.method_2254(field_5539) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            var2.method_317(field_5488, 0, field_5539);
            const var11 = var2.method_305(true);
            JavascriptFunction.method_2212(JavascriptFunction.field_2468, [var11]);
            field_5534 = field_5506;
        }
        if (field_5534 === field_5506) {
            if (field_5486!.method_2253() < 1) {
                return;
            }
            var2 = field_5486!.method_2254(1) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            if (var2.g1() === 1) {
                field_5534 = field_5507;
            }
        }
        if (field_5534 === field_5507) {
            if (field_5486!.method_2253() < 16) {
                return;
            }
            var2 = field_5486!.method_2254(16) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            var2.method_317(field_5488, 0, 16);
            field_5538 = var2.method_295();
            field_5541 = var2.method_295();
            if (field_5538.high < 0) {
                field_5534 = field_5500;
                method_4632(LoginReply.field_2418);
                method_4633();
                return;
            }
            field_5534 = field_5508;
        }
        if (field_5534 === field_5508) {
            field_5486!.method_2251();

            if (field_5485 == field_5484) {
                if (!method_4636()) {
                    return;
                }
                if (field_5536) {
                    var3 = LoginProt.field_2468;
                } else {
                    var3 = LoginProt.field_2491;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_2251, var3.field_2252, undefined);
                var1.packet.method_186(0);
                const var12 = var1.packet.getPos();

                if (!field_5536) {
                    var1.packet.method_196(GameShell.method_945());
                    var1.packet.method_196(GameShell.method_946());
                    var1.packet.method_187(field_5498 ? 1 : 0);
                    var4 = var1.packet.getPos();
                    const var13: Packet = method_4635();

                    var1.packet.method_289(var13.getData(), 0, var13.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_187(field_5538.high === -1 ? 1 : 0);
                    if (field_5538.high === -1) {
                        var1.packet.method_287(field_5489);
                    } else {
                        var1.packet.method_281(field_5538);
                    }
                } else {
                    var4 = var12;
                }
                var1.packet.method_187(field_5482.field_2512.method_2231() ? 3 : 2);
                (var1 as typeof var1 & { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(
                    field_5482.field_259.getCanvasWidth()
                );
                (var1 as typeof var1 & { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(
                    field_5482.field_259.getCanvasHeight()
                );
                (var1 as typeof var1 & { packet: { method_187: (arg0: unknown) => void } }).packet.method_187(
                    (
                        field_5482.method_2233() as ({ field_1112: { getValue: () => unknown } } | { method_1046: () => unknown }) & {
                            field_1112: { getValue: () => unknown };
                        }
                    ).field_1112.getValue()
                );
                field_5482.method_2234().method_2235(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_186: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_196: (arg0: unknown) => unknown;
                                method_187: (arg0: unknown) => unknown;
                                method_289: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_287: (arg0: unknown) => unknown;
                                method_281: (arg0: unknown) => unknown;
                                method_316: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var14 = field_5482.clientParameters.field_2501.value;
                if (var14 === undefined) {
                    var14 = '';
                }
                var1.packet.method_287(var14);
                var1.packet.method_196(field_5482.clientParameters.field_2499.value);
                const var15: Packet = (
                    field_5482.method_2233() as ({ field_1112: { getValue: () => unknown } } | { method_1046: () => unknown }) & {
                        method_1046: () => Packet;
                    }
                ).method_1046() as Packet;
                var1.packet.method_187(var15.getPos());
                var1.packet.method_289(var15.getData(), 0, var15.getPos());
                field_5482.field_2512.method_2232(true);
                const var16: Packet = field_5482.method_2236().serialize() as Packet;
                var1.packet.method_289(var16.getData(), 0, var16.getPos());
                var1.packet.method_196(DelayedStateChange.method_2088());
                (var1 as typeof var1 & { packet: { method_281: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_281({
                    low: field_5482.clientParameters.field_2502.value,
                    high: field_5482.clientParameters.field_2503.value
                });
                let var17 = field_5482.clientParameters.field_2504.value;
                if (var17 === undefined) {
                    var17 = '';
                }
                var1.packet.method_287(var17);
                const var18 = field_5482.clientParameters.field_2505.value;
                var1.packet.method_187(var18 === undefined ? 0 : 1);
                if (var18 !== undefined) {
                    (var1 as typeof var1 & { packet: { method_287: (arg0: {} | null) => void } }).packet.method_287(var18);
                }
                var1.packet.method_187(0);
                var1.packet.method_187(1);
                var1.packet.method_187(field_5482.clientParameters.field_2506.value ? 1 : 0);
                (var1 as typeof var1 & { packet: { method_187: (arg0: unknown) => void } }).packet.method_187(field_5482.method_2237());
                (var1 as typeof var1 & { packet: { method_196: (arg0: unknown) => void } }).packet.method_196(
                    field_5482.clientParameters.field_2507.value
                );
                (var1 as typeof var1 & { packet: { method_287: (arg0: unknown) => void } }).packet.method_287(
                    field_5482.clientParameters.field_2508.value
                );
                const var19 = field_5482.field_2510.method_2220();
                const var20 = field_5482.field_2510.method_2222() as {
                    // 789 obf: bootstrap._ode
                    getWorldID: () => unknown;
                };
                var1.packet.method_187(
                    var20 === null || var20.getWorldID() !== (var19 as typeof var19 & { getWorldID: () => unknown }).getWorldID() ? 1 : 0
                );
                method_4637(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 789 obf: bootstrap._iuv
                                method_196: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_316: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_316(field_5488, var4, var1.packet.getPos());
                const var21 = var1.packet.getPos() - var12;
                var1.packet.setPos(1);
                var1.packet.method_186(var21);
                var1.packet.setPos(3 + var21);
            } else {
                if (!method_4636()) {
                    return;
                }
                if (field_5536) {
                    var3 = LoginProt.field_2468;
                } else {
                    var3 = LoginProt.field_2492;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_2251, var3.field_2252, undefined);
                var1.packet.method_186(0);
                const var22 = var1.packet.getPos();

                if (!field_5536) {
                    var1.packet.method_196(GameShell.method_945());
                    var1.packet.method_196(GameShell.method_946());
                    var4 = var1.packet.getPos();
                    const var23: Packet = method_4635();

                    var1.packet.method_289(var23.getData(), 0, var23.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_187(field_5538.high === -1 ? 1 : 0);
                    if (field_5538.high === -1) {
                        var1.packet.method_287(field_5489);
                    } else {
                        var1.packet.method_281(field_5538);
                    }
                } else {
                    var4 = var22;
                }
                var1.packet.method_187(field_5482.clientParameters.field_2500.value.id);
                var1.packet.method_187(field_5482.clientParameters.field_2498.value.id);
                field_5482.method_2234().method_2235(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_186: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_196: (arg0: unknown) => unknown;
                                method_187: (arg0: unknown) => unknown;
                                method_289: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_287: (arg0: unknown) => unknown;
                                method_281: (arg0: unknown) => unknown;
                                method_316: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var24 = field_5482.clientParameters.field_2501.value;
                if (var24 === undefined) {
                    var24 = '';
                }
                var1.packet.method_287(var24);
                const var25: Packet = (
                    field_5482.method_2233() as ({ field_1112: { getValue: () => unknown } } | { method_1046: () => unknown }) & {
                        method_1046: () => Packet;
                    }
                ).method_1046() as Packet;
                var1.packet.method_187(var25.getPos());
                var1.packet.method_289(var25.getData(), 0, var25.getPos());
                field_5482.field_2512.method_2232(true);
                const var26: Packet = field_5482.method_2236().serialize() as Packet;
                var1.packet.method_289(var26.getData(), 0, var26.getPos());
                var1.packet.method_196(DelayedStateChange.method_2088());
                let var27 = field_5482.clientParameters.field_2504.value;
                if (var27 === undefined) {
                    var27 = '';
                }
                var1.packet.method_287(var27);
                var1.packet.method_196(field_5482.clientParameters.field_2499.value);
                (var1 as typeof var1 & { packet: { method_196: (arg0: unknown) => void } }).packet.method_196(
                    field_5482.clientParameters.field_2507.value
                );
                (var1 as typeof var1 & { packet: { method_287: (arg0: unknown) => void } }).packet.method_287(
                    field_5482.clientParameters.field_2508.value
                );
                (var1 as typeof var1 & { packet: { method_187: (arg0: unknown) => void } }).packet.method_187(field_5482.method_2237());
                method_4637(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 789 obf: bootstrap._iuv
                                method_196: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_316: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_316(field_5488, var4, var1.packet.getPos());
                const var28 = var1.packet.getPos() - var22;
                var1.packet.setPos(1);
                var1.packet.method_186(var28);
                var1.packet.setPos(3 + var28);
            }
            field_5486!.method_2083(
                var1 as typeof var1 & {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5486!.method_2252();
            const var29 = (Isaac as ((arg0: { field_2476: number[] | null }) => Isaac) & typeof Isaac)({
                field_2476: field_5488
            });
            for (let var30 = 0; var30 < 4; var30++) {
                field_5488![var30] += 50;
            }
            const var31 = (Isaac as ((arg0: { field_2476: number[] | null }) => Isaac) & typeof Isaac)({
                field_2476: field_5488
            });
            field_5486!.method_2255(var29, var31);
            field_5488 = null;
            field_5534 = field_5509;
        }
        if (field_5534 === field_5509) {
            if (field_5486!.method_2253() < 1) {
                return;
            }
            var2 = field_5486!.method_2254(1) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5549 = var2.g1();
            field_5534 = field_5512;
        }
        if (field_5534 === field_5512) {
            if (field_5549 === LoginReply.field_2404) {
                field_5534 = field_5515;
            } else if (field_5549 === LoginReply.field_2384) {
                field_5534 = field_5513;
                method_4632(field_5549);
                return;
            } else if (field_5549 === LoginReply.field_2435) {
                field_5495 = field_5549;
                field_5534 = field_5528;
            } else if (field_5549 === LoginReply.field_2385) {
                if (field_5485 === field_5484) {
                    if (field_5482.getMainState() === ClientState.field_2242) {
                        field_5482.method_2229(ClientState.field_2243);
                    }
                    field_5534 = field_5531;
                } else {
                    field_5534 = field_5520;
                }
            } else if (field_5549 === LoginReply.field_2398) {
                field_5486!.field_2515 = -2;
                field_5534 = field_5526;
            } else if (field_5549 === LoginReply.field_2406 && field_5492 < field_5499 - 1) {
                field_5491 = 0;
                field_5492++;
                field_5534 = field_5501;
                field_5486!.method_2248();
                return;
            } else if (field_5549 === LoginReply.field_2425) {
                field_5534 = field_5527;
                method_4632(field_5549);
                return;
            } else if (field_5485 === field_5483 && field_5549 === LoginReply.field_2432 && field_5482.getMainState() !== ClientState.field_2241) {
                if (field_5553 !== LoginReply.field_2435) {
                    method_4632(field_5549);
                }
                return;
            } else if (field_5487 && !field_5536 && field_5537 != -1 && field_5549 === LoginReply.field_2418) {
                field_5536 = true;
                field_5491 = 0;
                field_5534 = field_5501;
                field_5486!.method_2248();
                return;
            } else {
                field_5534 = field_5500;
                method_4632(field_5549);
                field_5486!.method_2248();
                method_4633();
                return;
            }
        }
        if (field_5534 === field_5514) {
            field_5486!.method_2251();
            var1 = field_5486!.method_2082(LoginProt.field_2493) as {
                // 789 obf: bootstrap._efg
                packet: Packet;
            };
            field_5486!.method_2083(
                var1 as typeof var1 & {
                    packet: {
                        method_186: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_196: (arg0: unknown) => void;
                        method_187: (arg0: unknown) => void;
                        method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_287: (arg0: unknown) => void;
                        method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5486!.method_2252();
            field_5534 = field_5509;
            return;
        }
        if (field_5534 === field_5515) {
            if (field_5486!.method_2253() < 1) {
                return;
            }
            var2 = field_5486!.method_2254(1) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            const var32 = var2.g1();
            field_5544 = var32 * GameShell.field_1030;
            field_5534 = field_5500;
            method_4632(LoginReply.field_2404);
            field_5486!.method_2248();
            method_4633();
            return;
        }
        if (field_5534 === field_5527) {
            if (field_5486!.method_2253() < 2) {
                return;
            }
            var2 = field_5486!.method_2254(2) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5547 = var2.method_46();
            field_5534 = field_5509;
            return;
        }
        if (field_5534 === field_5530) {
            if (field_5486!.method_2253() < 4) {
                return;
            }
            var2 = field_5486!.method_2254(4) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5497 = var2.g4();
            var2.setPos(0);
            field_5534 = field_5500;
            method_4632(LoginReply.field_2436);
            field_5486!.method_2248();
            method_4633();
            return;
        }
        if (field_5534 === field_5525) {
            if (field_5495 === LoginReply.field_2412) {
                if (field_5486!.method_2253() < 1) {
                    return;
                }
                var2 = field_5486!.method_2254(1) as {
                    // 789 obf: bootstrap._ivn
                    g1: () => number;

                    // 789 obf: bootstrap._ivq
                    method_46: () => number;

                    // 789 obf: bootstrap._ixk
                    method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._iwq
                    method_305: (arg0?: boolean) => string;

                    // 789 obf: bootstrap._ivy
                    method_295: () => Int64Parts;

                    // 789 obf: bootstrap._ivt
                    g4: () => number;

                    // 789 obf: bootstrap._iun
                    setPos: (arg0: number) => void;

                    // 789 obf: bootstrap._iwt
                    method_307: (arg0: unknown) => string;

                    // 789 obf: bootstrap._iwu
                    method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._iuo
                    getPos: () => number;

                    // 789 obf: bootstrap._ivs
                    method_293: () => number;

                    // 789 obf: bootstrap._ivp
                    method_48: () => number;

                    // 789 obf: bootstrap._ivx
                    method_294: () => void;
                };
                field_5546 = var2.g1();
            } else if (field_5495 === LoginReply.field_2428) {
                if (field_5486!.method_2253() < 3) {
                    return;
                }
                var2 = field_5486!.method_2254(3) as {
                    // 789 obf: bootstrap._ivn
                    g1: () => number;

                    // 789 obf: bootstrap._ivq
                    method_46: () => number;

                    // 789 obf: bootstrap._ixk
                    method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._iwq
                    method_305: (arg0?: boolean) => string;

                    // 789 obf: bootstrap._ivy
                    method_295: () => Int64Parts;

                    // 789 obf: bootstrap._ivt
                    g4: () => number;

                    // 789 obf: bootstrap._iun
                    setPos: (arg0: number) => void;

                    // 789 obf: bootstrap._iwt
                    method_307: (arg0: unknown) => string;

                    // 789 obf: bootstrap._iwu
                    method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._iuo
                    getPos: () => number;

                    // 789 obf: bootstrap._ivs
                    method_293: () => number;

                    // 789 obf: bootstrap._ivp
                    method_48: () => number;

                    // 789 obf: bootstrap._ivx
                    method_294: () => void;
                };
                field_5546 = var2.g1();
                field_5545 = var2.method_46();
            } else {
                {
                    throw new Error();
                }
            }

            field_5534 = field_5500;
            method_4632(field_5495);
            field_5486!.method_2248();
            method_4633();
            return;
        }
        if (field_5534 === field_5528) {
            if (field_5486!.method_2253() < 2) {
                return;
            }
            var2 = field_5486!.method_2254(2) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5494 = var2.method_46();
            field_5534 = field_5529;
            return;
        }
        if (field_5534 === field_5529) {
            if (field_5486!.method_2253() < field_5494) {
                return;
            }
            var2 = field_5486!.method_2254(field_5494) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            const var33 = var2.method_307(field_5494);
            try {
                (window as typeof window & { openjs: (url: string) => void }).openjs(var33);
            } catch ($ex) {}
            method_4632(field_5495);
            if (field_5485 === field_5483 && field_5482.getMainState() !== ClientState.field_2241) {
                field_5534 = field_5509;
            } else {
                field_5534 = field_5500;
                field_5486!.method_2248();
                method_4633();
            }
            return;
        }
        if (field_5534 === field_5531) {
            if (field_5486!.method_2253() < 2) {
                return;
            }
            var2 = field_5486!.method_2254(2) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5486!.field_2515 = var2.method_46();
            field_5534 = field_5532;
        }
        if (field_5534 === field_5532) {
            if (field_5486!.method_2253() < field_5486!.field_2515) {
                return;
            }
            var2 = field_5486!.method_2254(field_5486!.field_2515) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5552 = new Packet(field_5486!.field_2515);
            var2.method_308(field_5552.getData(), 0, field_5486!.field_2515);
            field_5534 = field_5533;
        }
        if (field_5534 === field_5533) {
            field_5552!.setPos(0);
            const var34 = field_5552!.g1() === 1;
            const var35 = field_5482.field_1523.method_2238();
            const var36 = field_5482.field_1482.method_2084().method_2240();
            while (field_5552!.getPos() < field_5552!.getSize()) {
                const var37 = var35.method_2239(field_5552);
                if (var37 === null) {
                    return;
                }
                const var38 = var35.list(var37.id);
                (var36.method_1644 as (arg0: unknown, arg1: unknown) => void)(var38, var37.value);
            }
            field_5552 = undefined;
            if (var34) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2493.field_2251,
                    LoginProt.field_2493.field_2252,
                    undefined
                );
                field_5486!.method_2083(
                    var1 as typeof var1 & {
                        packet: {
                            method_186: (arg0: unknown) => void;
                            getPos: () => unknown;
                            method_196: (arg0: unknown) => void;
                            method_187: (arg0: unknown) => void;
                            method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                            setPos: (arg0: number) => void;
                            method_287: (arg0: unknown) => void;
                            method_281: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                            method_316: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        };
                    }
                );
                field_5486!.method_2252();
                field_5534 = field_5516;
            } else {
                field_5534 = field_5531;
                return;
            }
        }
        if (field_5534 === field_5516) {
            if (field_5486!.method_2253() < 1) {
                return;
            }
            var2 = field_5486!.method_2254(1) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5550 = var2.g1();
            field_5534 = field_5519;
        }
        if (field_5534 === field_5519) {
            if (field_5550 === LoginReply.field_2412 || field_5550 === LoginReply.field_2428) {
                field_5495 = field_5550;
                field_5534 = field_5525;
            } else if (field_5550 !== LoginReply.field_2385) {
                field_5534 = field_5500;
                method_4632(field_5550);
                field_5486!.method_2248();
                method_4633();
                return;
            } else {
                field_5534 = field_5520;
            }
        }
        if (field_5534 === field_5520) {
            if (field_5486!.method_2253() < 1) {
                return;
            }
            var2 = field_5486!.method_2254(1) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5493 = var2.g1();
            field_5534 = field_5521;
            return;
        }
        if (field_5534 === field_5526) {
            if (field_5486!.field_2515 === -2) {
                if (field_5486!.method_2253() < 2) {
                    return;
                }
                var2 = field_5486!.method_2254(2) as {
                    // 789 obf: bootstrap._ivn
                    g1: () => number;

                    // 789 obf: bootstrap._ivq
                    method_46: () => number;

                    // 789 obf: bootstrap._ixk
                    method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._iwq
                    method_305: (arg0?: boolean) => string;

                    // 789 obf: bootstrap._ivy
                    method_295: () => Int64Parts;

                    // 789 obf: bootstrap._ivt
                    g4: () => number;

                    // 789 obf: bootstrap._iun
                    setPos: (arg0: number) => void;

                    // 789 obf: bootstrap._iwt
                    method_307: (arg0: unknown) => string;

                    // 789 obf: bootstrap._iwu
                    method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 789 obf: bootstrap._iuo
                    getPos: () => number;

                    // 789 obf: bootstrap._ivs
                    method_293: () => number;

                    // 789 obf: bootstrap._ivp
                    method_48: () => number;

                    // 789 obf: bootstrap._ivx
                    method_294: () => void;
                };
                var2.setPos(0);
                field_5486!.field_2515 = var2.method_46();
            }
            if (field_5486!.method_2253() < field_5486!.field_2515) {
                return;
            }
            var2 = field_5486!.method_2254(field_5486!.field_2515) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            field_5534 = field_5500;
            method_4632(LoginReply.field_2398);
            field_5498 = false;
            field_5482.method_2229(ClientState.field_2241);
            field_5482.method_1784().method_1800(true);
            var2.setPos(0);
            field_5482.field_1663.method_2241(
                var2 as {
                    g1: () => number;
                    method_46: () => unknown;
                    method_317: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_305: (arg0?: boolean) => unknown;
                    method_295: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_307: (arg0: unknown) => unknown;
                    method_308: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_293: () => unknown;
                    method_48: () => unknown;
                    method_294: () => void;
                },
                field_5486!.field_2515
            );
            if (var2.getPos() !== field_5486!.field_2515) {
                {
                    throw new Error();
                }
            }
            {
                field_5482.field_1706.method_2242().method_2243(field_5482);
            }
            return;
        }
        if (field_5534 === field_5521) {
            if (field_5486!.method_2253() < field_5493) {
                return;
            }
            var2 = field_5486!.method_2254(field_5493) as {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;

                // 789 obf: bootstrap._ixk
                method_317: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iwq
                method_305: (arg0?: boolean) => string;

                // 789 obf: bootstrap._ivy
                method_295: () => Int64Parts;

                // 789 obf: bootstrap._ivt
                g4: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iwt
                method_307: (arg0: unknown) => string;

                // 789 obf: bootstrap._iwu
                method_308: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._ivs
                method_293: () => number;

                // 789 obf: bootstrap._ivp
                method_48: () => number;

                // 789 obf: bootstrap._ivx
                method_294: () => void;
            };
            const var39 = (
                class_118 as ((arg0: {
                    field_1481: {
                        // 789 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_2497: { value: unknown };
                            field_2498: { value: { id: number } };
                            field_2499: { value: number };
                            field_2500: { value: { id: number } };
                            field_2501: { value: string };
                            field_2502: { value: unknown };
                            field_2503: { value: unknown };
                            field_2504: { value: string };
                            field_2505: { value: unknown };
                            field_2506: { value: unknown };
                            field_2507: { value: unknown };
                            field_2508: { value: unknown };
                            field_2509: { value: unknown };
                            field_1817: { value: unknown };
                        };
                        // 789 obf: bootstrap._ckz
                        field_2510: {
                            method_2218: () => unknown;
                            method_2219: () => void;
                            method_2220: () =>
                                | { method_2206: () => unknown }
                                | { method_2209: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_41: (arg0: unknown) => unknown };
                            method_2221: () => { method_2206: () => unknown } | { method_2209: () => unknown };
                            method_2222: () => unknown;
                            method_2223: (arg0: {
                                // 789 obf: bootstrap._ode
                                getWorldID: () => unknown;
                            }) => void;
                            method_2224: () => unknown;
                            method_2225: () => void;
                        };
                        // 789 obf: bootstrap._clq
                        field_2370: { method_2226: () => void; method_2227: () => unknown; method_2228: () => unknown };

                        // 789 obf: bootstrap._cka
                        method_2229: (arg0: number) => void;
                        // 789 obf: bootstrap._clh
                        field_2511: typeof AccountCreationManager;

                        // 789 obf: bootstrap._cjz
                        getMainState: () => number;
                        // 789 obf: bootstrap._cns
                        field_2512: typeof ClientWatch;
                        // 789 obf: bootstrap._bj
                        field_259: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 789 obf: bootstrap._cki
                        method_2233: () => { field_1112: { getValue: () => unknown } } | { method_1046: () => unknown };

                        // 789 obf: bootstrap._cju
                        method_2234: () => {
                            method_2235: (arg0: {
                                method_186: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_196: (arg0: unknown) => unknown;
                                method_187: (arg0: unknown) => unknown;
                                method_289: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_287: (arg0: unknown) => unknown;
                                method_281: (arg0: unknown) => unknown;
                                method_316: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 789 obf: bootstrap._ckk
                        method_2236: () => { serialize: () => unknown };

                        // 789 obf: bootstrap._cjx
                        method_2237: () => unknown;
                        // 789 obf: bootstrap._ih
                        field_1523: {
                            method_2238: () => {
                                method_2239: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 789 obf: bootstrap._bxb
                        field_1482: { method_2084: () => { method_2240: () => { method_1644: unknown } }; method_1492: () => number };

                        // 789 obf: bootstrap._ckb
                        method_1784: () => { method_1800: (arg0: boolean) => void };
                        // 789 obf: bootstrap._cms
                        field_1663: {
                            method_2241: (
                                arg0: {
                                    g1: () => number;
                                    method_46: () => unknown;
                                    method_317: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_305: (arg0?: boolean) => unknown;
                                    method_295: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_307: (arg0: unknown) => unknown;
                                    method_308: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_293: () => unknown;
                                    method_48: () => unknown;
                                    method_294: () => void;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 789 obf: bootstrap._cnp
                        field_1706: typeof MainLogicManager;

                        // 789 obf: bootstrap._ckd
                        method_2244: (arg0: {
                            method_2145: (arg0: number) => void;
                            method_2147: (arg0: number) => void;
                            method_2149: (arg0: boolean) => void;
                            method_2155: (arg0: boolean) => void;
                            method_2157: (arg0: boolean) => void;
                            method_2178: (arg0: unknown) => void;
                            method_2165: (arg0: boolean) => void;
                            method_2151: (arg0: unknown) => void;
                            method_2190: (arg0: unknown) => void;
                            method_2169: (arg0: Int64Parts) => void;
                            method_2167: (arg0: boolean) => void;
                            method_2175: (arg0: number) => void;
                            method_2177: (arg0: number) => void;
                            method_2159: (arg0: unknown) => void;
                            method_2161: (arg0: unknown) => void;
                            method_2182: (arg0: unknown) => void;
                            method_2183: (arg0: number) => void;
                            method_2163: (arg0: number) => void;
                            method_2171: (arg0: unknown) => void;
                            method_2173: (arg0: unknown) => void;
                            method_2153: (arg0: boolean) => void;
                            method_1715: (arg0: unknown) => void;
                            method_2188: (arg0: number) => void;
                            method_2186: (arg0: number) => void;
                            method_1825: () => number;
                            method_2148: () => boolean;
                            method_2156: () => unknown;
                            method_2164: () => boolean;
                        }) => void;

                        // 789 obf: bootstrap._ckh
                        method_2245: (arg0: { method_2200: (arg0: boolean) => void; method_2204: (arg0: boolean) => void }) => void;
                        // 789 obf: bootstrap._clt
                        field_1816: typeof ChatHistory;
                        // 789 obf: bootstrap._clz
                        field_2513: typeof FriendChatManager;
                        // 789 obf: bootstrap._clx
                        field_2514: typeof ClanManager;
                        // 789 obf: bootstrap._bk
                        js5ResourceProvider: { method_131: (arg0: unknown) => unknown };
                    };
                }) => class_118) &
                    typeof class_118
            )({
                field_1481: field_5482
            });
            (field_5482.method_2244 as ((arg0: typeof var39) => void) & typeof field_5482.method_2244)(var39);
            const var40 = (
                class_96 as ((arg0: {
                    field_1481: {
                        // 789 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_2497: { value: unknown };
                            field_2498: { value: { id: number } };
                            field_2499: { value: number };
                            field_2500: { value: { id: number } };
                            field_2501: { value: string };
                            field_2502: { value: unknown };
                            field_2503: { value: unknown };
                            field_2504: { value: string };
                            field_2505: { value: unknown };
                            field_2506: { value: unknown };
                            field_2507: { value: unknown };
                            field_2508: { value: unknown };
                            field_2509: { value: unknown };
                            field_1817: { value: unknown };
                        };
                        // 789 obf: bootstrap._ckz
                        field_2510: {
                            method_2218: () => unknown;
                            method_2219: () => void;
                            method_2220: () =>
                                | { method_2206: () => unknown }
                                | { method_2209: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_41: (arg0: unknown) => unknown };
                            method_2221: () => { method_2206: () => unknown } | { method_2209: () => unknown };
                            method_2222: () => unknown;
                            method_2223: (arg0: {
                                // 789 obf: bootstrap._ode
                                getWorldID: () => unknown;
                            }) => void;
                            method_2224: () => unknown;
                            method_2225: () => void;
                        };
                        // 789 obf: bootstrap._clq
                        field_2370: { method_2226: () => void; method_2227: () => unknown; method_2228: () => unknown };

                        // 789 obf: bootstrap._cka
                        method_2229: (arg0: number) => void;
                        // 789 obf: bootstrap._clh
                        field_2511: typeof AccountCreationManager;

                        // 789 obf: bootstrap._cjz
                        getMainState: () => number;
                        // 789 obf: bootstrap._cns
                        field_2512: typeof ClientWatch;
                        // 789 obf: bootstrap._bj
                        field_259: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 789 obf: bootstrap._cki
                        method_2233: () => { field_1112: { getValue: () => unknown } } | { method_1046: () => unknown };

                        // 789 obf: bootstrap._cju
                        method_2234: () => {
                            method_2235: (arg0: {
                                method_186: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_196: (arg0: unknown) => unknown;
                                method_187: (arg0: unknown) => unknown;
                                method_289: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_287: (arg0: unknown) => unknown;
                                method_281: (arg0: unknown) => unknown;
                                method_316: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 789 obf: bootstrap._ckk
                        method_2236: () => { serialize: () => unknown };

                        // 789 obf: bootstrap._cjx
                        method_2237: () => unknown;
                        // 789 obf: bootstrap._ih
                        field_1523: {
                            method_2238: () => {
                                method_2239: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 789 obf: bootstrap._bxb
                        field_1482: { method_2084: () => { method_2240: () => { method_1644: unknown } }; method_1492: () => number };

                        // 789 obf: bootstrap._ckb
                        method_1784: () => { method_1800: (arg0: boolean) => void };
                        // 789 obf: bootstrap._cms
                        field_1663: {
                            method_2241: (
                                arg0: {
                                    g1: () => number;
                                    method_46: () => unknown;
                                    method_317: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_305: (arg0?: boolean) => unknown;
                                    method_295: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_307: (arg0: unknown) => unknown;
                                    method_308: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_293: () => unknown;
                                    method_48: () => unknown;
                                    method_294: () => void;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 789 obf: bootstrap._cnp
                        field_1706: typeof MainLogicManager;

                        // 789 obf: bootstrap._ckd
                        method_2244: (arg0: {
                            method_2145: (arg0: number) => void;
                            method_2147: (arg0: number) => void;
                            method_2149: (arg0: boolean) => void;
                            method_2155: (arg0: boolean) => void;
                            method_2157: (arg0: boolean) => void;
                            method_2178: (arg0: unknown) => void;
                            method_2165: (arg0: boolean) => void;
                            method_2151: (arg0: unknown) => void;
                            method_2190: (arg0: unknown) => void;
                            method_2169: (arg0: Int64Parts) => void;
                            method_2167: (arg0: boolean) => void;
                            method_2175: (arg0: number) => void;
                            method_2177: (arg0: number) => void;
                            method_2159: (arg0: unknown) => void;
                            method_2161: (arg0: unknown) => void;
                            method_2182: (arg0: unknown) => void;
                            method_2183: (arg0: number) => void;
                            method_2163: (arg0: number) => void;
                            method_2171: (arg0: unknown) => void;
                            method_2173: (arg0: unknown) => void;
                            method_2153: (arg0: boolean) => void;
                            method_1715: (arg0: unknown) => void;
                            method_2188: (arg0: number) => void;
                            method_2186: (arg0: number) => void;
                            method_1825: () => number;
                            method_2148: () => boolean;
                            method_2156: () => unknown;
                            method_2164: () => boolean;
                        }) => void;

                        // 789 obf: bootstrap._ckh
                        method_2245: (arg0: { method_2200: (arg0: boolean) => void; method_2204: (arg0: boolean) => void }) => void;
                        // 789 obf: bootstrap._clt
                        field_1816: typeof ChatHistory;
                        // 789 obf: bootstrap._clz
                        field_2513: typeof FriendChatManager;
                        // 789 obf: bootstrap._clx
                        field_2514: typeof ClanManager;
                        // 789 obf: bootstrap._bk
                        js5ResourceProvider: { method_131: (arg0: unknown) => unknown };
                    };
                }) => class_96) &
                    typeof class_96
            )({
                field_1481: field_5482
            });
            if (field_5485 === field_5484) {
                var39.method_2145(var2.g1());
                var39.method_2147(var2.g1());
                var39.method_2149(var2.g1() === 1);
                var39.method_2155(var2.g1() === 1);
                var39.method_2157(var2.g1() === 1);
                var40.method_2200(var2.g1() === 1);
                var39.method_2178(var2.method_46());
                var39.method_2165(var2.g1() === 1);
                var39.method_2151(var2.method_293());
                var40.method_2204(var2.g1() === 1);
                field_5482.clientParameters.field_2509.value = var2.method_305();
            } else {
                var39.method_2145(var2.g1());
                var39.method_2147(var2.g1());
                var39.method_2149(var2.g1() === 1);
                var39.method_2151(var2.method_293());
                var39.method_2190(var2.method_48());
                var39.method_2155(var2.g1() === 1);
                var39.method_2157(var2.g1() === 1);
                const var41 = var2.method_295();
                var39.method_2169(var41);
                var2.method_294();
                const var42 = var2.g1();
                var39.method_2165((var42 & 1) != 0);
                var39.method_2167((var42 & 2) != 0);
                var39.method_2175(var2.g4());
                var39.method_2177(var2.g4());
                var39.method_2159(var2.method_46());
                var39.method_2161(var2.method_46());
                var39.method_2182(var2.method_46());
                var39.method_2183(var2.g4());
                var39.method_2163(var2.g1());
                var39.method_2171(var2.method_46());
                var39.method_2173(var2.method_46());
                var39.method_2153(var2.g1() === 1);
                var39.method_1715(var2.method_305(true));
                var39.method_2188(var2.g1());
                var39.method_2186(var2.g4());
                let var43 = var2.method_46();
                if (var43 === 65535) {
                    var43 = -1;
                }
                const var44 = var2.method_305(true);
                const var45 = field_5482.clientParameters.field_1817.value;
                const var46: {
                    // 789 obf: bootstrap._ode
                    getWorldID: () => number;
                } = class_49({
                    worldId: var43,
                    field_2441: var44,
                    method_2205: false
                });
                field_5482.field_2510.method_2223(var46);
                if (var45 !== ModeWhere.field_1167 && (var45 !== ModeWhere.field_1171 || var39.method_1825() < 2)) {
                    if ((field_5482.field_2510.method_2220() as (| { method_2206: () => unknown } | { method_2209: () => unknown } | { getWorldID: () => unknown } | { method_41: (arg0: unknown) => unknown }) & { method_41: (arg0: unknown) => unknown }).method_41(field_5482.field_2510.method_2224())) {
                        field_5482.field_2510.method_2225();
                    }
                }
            }
            field_5482.method_2245(var40);
            if ((var39.method_2148() && !var39.method_2156()) || var39.method_2164()) {
                try {
                    (globalThis as typeof globalThis & { zap: () => void }).zap();
                } catch ($ex_2) {}
            } else {
                try {
                    (globalThis as typeof globalThis & { unzap: () => void }).unzap();
                } catch ($ex_3) {}
            }
            if (field_5482.clientParameters.field_1817.value === ModeWhere.field_1174) {
                JavascriptFunction.method_2212(JavascriptFunction.field_2460);
            }
            field_5486!.setTimeout(0);
            field_5496 = field_5482.field_1482.method_1492();
            field_5482.field_1816.method_444();
            field_5482.field_2513.method_444();
            field_5482.field_2514.method_444();
            {
                field_5482.field_1706.method_2246().method_2247(true);
            }
            if (field_5485 === field_5484) {
                field_5534 = field_5500;
                method_4632(LoginReply.field_2385);
                field_5482.method_2229(ClientState.field_2241);
                return;
            } else {
                field_5534 = field_5500;
                method_4632(LoginReply.field_2385);
                field_5482.method_2229(ClientState.field_2239);
                return;
            }
        }
    }
}

// 789 obf: bootstrap.bsu.r
method_4634 = () => {
    const var1 = new Packet(518);
    field_5488 = new Array<number>(4);
    field_5488[0] = Math.floor(Math.random() * 99999999);
    field_5488[1] = Math.floor(Math.random() * 99999999);
    field_5488[2] = Math.floor(Math.random() * 99999999);
    field_5488[3] = Math.floor(Math.random() * 99999999);
    var1.method_187(10);
    var1.method_196(field_5488[0]);
    var1.method_196(field_5488[1]);
    var1.method_196(field_5488[2]);
    var1.method_196(field_5488[3]);
    return var1;
};

// 789 obf: bootstrap.bsu.aN
method_4635 = () => {
    const var1 = method_4634();
    var1.method_196(0);
    var1.method_196(0);
    var1.method_287(field_5490);
    var1.method_281(field_5541);
    var1.method_281(field_5542);
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return var1;
};

// 789 obf: bootstrap.bsu.av
method_4636 = (): boolean => {
    let var1 = true;
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_273) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_274) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.JS5_CONFIG) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_275) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_276) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_277) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.JS5_SPRITES) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_278) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_280) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_281) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_283) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_284) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_285) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_286) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_287) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_288) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_289) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_290) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_293) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_294) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_295) === null) {
        var1 = false;
    }
    if (field_5482.js5ResourceProvider.method_131(Js5Archive.field_296) === null) {
        var1 = false;
    }
    return var1;
};

// 789 obf: bootstrap.bsu.e
method_4637 = (arg0): void => {
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_273) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_274) as { method_1163: () => unknown }).method_1163());
    arg0.method_196(
        (
            field_5482.js5ResourceProvider.method_131(Js5Archive.JS5_CONFIG) as {
                method_1163: () => unknown;
            }
        ).method_1163()
    );
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_275) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_276) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_277) as { method_1163: () => unknown }).method_1163());
    arg0.method_196(
        (
            field_5482.js5ResourceProvider.method_131(Js5Archive.JS5_SPRITES) as {
                method_1163: () => unknown;
            }
        ).method_1163()
    );
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_278) as { method_1163: () => unknown }).method_1163());
    arg0.method_196(0);
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_280) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_281) as { method_1163: () => unknown }).method_1163());
    if (!class_122.field_2440) {
        arg0.method_196(0);
    }
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_283) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_284) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_285) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_286) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_287) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_288) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_289) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_290) as { method_1163: () => unknown }).method_1163());
    arg0.method_196(0);
    arg0.method_196(0);
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_293) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_294) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_295) as { method_1163: () => unknown }).method_1163());
    arg0.method_196((field_5482.js5ResourceProvider.method_131(Js5Archive.field_296) as { method_1163: () => unknown }).method_1163());
    arg0.method_196(0);
    arg0.method_196(0);
    arg0.method_196(0);
    arg0.method_196(0);
    arg0.method_196(0);
    arg0.method_196(0);
};
