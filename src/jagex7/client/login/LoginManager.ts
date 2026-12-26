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
import { class_34 } from '../../unidentified/class_34';
import { ClientState } from '../ClientState';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { JavascriptFunction } from '../web/JavascriptFunction';
import { LoginReply } from './LoginReply';
import { LoginState } from './LoginState';
import { UserDetails } from './UserDetails';
import { WorldLobbyData } from './WorldLobbyData';

// 854 obf: bootstrap.caw.H
let method_5237: () => void;
// 854 obf: bootstrap.caw.B
let method_5238: (arg0: boolean) => void;
// 854 obf: bootstrap.caw.an
let method_5239: (arg0: boolean, arg1: string, arg2: boolean) => void;
// 854 obf: bootstrap.caw.a0
let method_5240: (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap._dwz
        method_3474: () => void;

        // 854 obf: bootstrap._dwl
        method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

        // 854 obf: bootstrap._dwo
        method_2917: () => unknown;

        // 854 obf: bootstrap._dxh
        method_3477: () => void;

        // 854 obf: bootstrap._dxe
        method_2436: (arg0: {
            packet: {
                method_151: (arg0: unknown) => void;
                getPos: () => unknown;
                method_153: (arg0: unknown) => void;
                method_149: (arg0: unknown) => void;
                pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                setPos: (arg0: number) => void;
                method_159: (arg0: unknown) => void;
                method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
            };
        }) => void;

        // 854 obf: bootstrap._dxg
        method_3476: () => void;

        // 854 obf: bootstrap._dwr
        method_3471: () => number;

        // 854 obf: bootstrap._dws
        method_3472: (arg0: number) => unknown;

        // 854 obf: bootstrap._dwm
        method_3469: (arg0: unknown, arg1: unknown) => void;
        // 854 obf: bootstrap._lkw
        field_4104: number;

        // 854 obf: bootstrap._dxc
        method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

        // 854 obf: bootstrap.setTimeout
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
// 854 obf: bootstrap.caw.ap
let method_5241: (arg0: number) => void;
// 854 obf: bootstrap.caw.aO
let method_5242: () => void;
// 854 obf: bootstrap.caw.u
let method_5243: () => Packet;
// 854 obf: bootstrap.caw.aZ
let method_5244: () => Packet;
// 854 obf: bootstrap.caw.ab
let method_5245: (arg0: Packet, arg1: number) => void;
// 854 obf: bootstrap.caw.aJ
let method_5246: (arg0: {
    g1: () => number;
    method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    setPos: (arg0: number) => void;
    getPos: () => number;
    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    g4s: () => number;
}) => void;
// 854 obf: bootstrap.caw.aM
let method_5247: () => boolean;
// 854 obf: bootstrap.caw.g
let method_5248: (arg0: {
    // 854 obf: bootstrap._jdn
    method_153: (arg0: unknown) => void;
}) => void;

// 854 mapped synthetic binding
const timeUntilExpiry = (value: Int64Parts, now: number) => +value - now;

// 854 obf: bootstrap.caw.av
let field_6661: {
    // 854 obf: bootstrap._clx
    field_3697: {
        method_2904: () => unknown;
        method_2902: () => void;
        method_2883: () =>
            | { method_2289: () => unknown }
            | { method_2296: () => unknown }
            | { getWorldID: () => unknown }
            | { method_1494: (arg0: unknown) => unknown };
        method_2882: () => { method_2289: () => unknown } | { method_2296: () => unknown } | { getWorldID: () => number };
        method_2889: () => unknown;
        method_2888: (arg0: {
            // 854 obf: bootstrap._oqb
            getWorldID: () => unknown;
        }) => void;
        method_2885: () => unknown;
        method_2895: () => void;
    };
    // 854 obf: bootstrap._cmn
    field_3052: { method_2918: () => void; getLobbyConnection: () => unknown; getWorldConnection: () => unknown };

    // 854 obf: bootstrap._ckp
    method_2985: (arg0: number) => void;
    // 854 obf: bootstrap._cmd
    field_3417: typeof AccountCreationManager;

    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap.clientParameters
    clientParameters: {
        field_2597: { value: { id: number } };
        field_2598: { value: number };
        field_2586: { value: { id: number } };
        field_2601: { value: string };
        field_2608: { value: unknown };
        field_2609: { value: unknown };
        field_2610: { value: unknown };
        field_2611: { value: unknown };
        field_2621: { value: string };
        field_2612: { value: unknown };
        field_2616: { value: unknown };
        field_2617: { value: unknown };
        field_2618: { value: unknown };
        field_2615: { value: unknown };
        field_2584: { value: unknown };
    };
    // 854 obf: bootstrap._cou
    field_2904: typeof ClientWatch;
    // 854 obf: bootstrap._bi
    field_261: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

    // 854 obf: bootstrap._cld
    method_1704: () => { field_1410: { getValue: () => unknown } } | { encode$0: () => unknown };

    // 854 obf: bootstrap._ckk
    method_3934: () => {
        method_3935: (arg0: {
            method_151: (arg0: unknown) => unknown;
            getPos: () => unknown;
            method_153: (arg0: unknown) => unknown;
            method_149: (arg0: unknown) => unknown;
            pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            setPos: (arg0: unknown) => unknown;
            method_159: (arg0: unknown) => unknown;
            method_154: (arg0: unknown) => unknown;
            method_185: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        }) => void;
    };

    // 854 obf: bootstrap._clf
    method_3936: () => { serialize: () => unknown };

    // 854 obf: bootstrap._ckm
    method_3506: () => unknown;
    // 854 obf: bootstrap._civ
    field_3393: { method_3450: (arg0: boolean) => void };
    // 854 obf: bootstrap._iv
    field_1662: {
        method_2964: () => { method_2813: (arg0: Packet | undefined) => { id: number; value: unknown }; list: (arg0: number) => unknown };
    };
    // 854 obf: bootstrap._bwz
    field_2329: { method_2993: () => { method_2968: () => { setVarValue: unknown } }; method_2107: () => number };

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_3870: (arg0: boolean) => void };
    // 854 obf: bootstrap._cns
    field_2342: {
        method_3454: (
            arg0: {
                g1: () => number;
                method_112: () => unknown;
                method_186: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                method_111: (arg0?: boolean) => unknown;
                method_114: () => Int64Parts;
                g4: () => number;
                setPos: (arg0: number) => void;
                method_176: (arg0: unknown) => unknown;
                method_177: (arg0: unknown, arg1: number, arg2: number) => void;
                getPos: () => number;
                method_164: () => unknown;
                method_166: () => number;
                method_113: () => unknown;
                method_165: () => number;
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                g4s: () => number;
            },
            arg1: number
        ) => void;
    };
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;

    // 854 obf: bootstrap._ckr
    method_3937: (arg0: {
        method_3898: (arg0: number) => void;
        method_3899: (arg0: number) => void;
        method_3900: (arg0: boolean) => void;
        method_3903: (arg0: boolean) => void;
        method_3905: (arg0: boolean) => void;
        method_3914: (arg0: unknown) => void;
        method_3909: (arg0: boolean) => void;
        method_3901: (arg0: unknown) => void;
        method_3922: (arg0: number) => void;
        method_3921: (arg0: unknown) => void;
        method_3911: (arg0: Int64Parts) => void;
        method_3910: (arg0: boolean) => void;
        method_3462: (arg0: number) => void;
        method_3464: (arg0: number) => void;
        method_3906: (arg0: unknown) => void;
        method_3907: (arg0: unknown) => void;
        method_3917: (arg0: unknown) => void;
        method_3918: (arg0: number) => void;
        method_3908: (arg0: number) => void;
        method_3912: (arg0: unknown) => void;
        method_3913: (arg0: unknown) => void;
        method_3902: (arg0: boolean) => void;
        method_2789: (arg0: unknown) => void;
        method_3920: (arg0: number) => void;
        method_3919: (arg0: number) => void;
        method_2912: () => number;
        method_2334: () => boolean;
        method_3904: () => unknown;
        method_3311: () => boolean;
    }) => void;

    // 854 obf: bootstrap._clb
    method_3938: (arg0: { method_3930: (arg0: boolean) => void; method_3931: (arg0: boolean) => void }) => void;
    // 854 obf: bootstrap._cmr
    field_2900: typeof ChatHistory;
    // 854 obf: bootstrap._cnd
    field_3341: typeof FriendChatManager;
    // 854 obf: bootstrap._cmw
    field_2902: typeof ClanManager;
    // 854 obf: bootstrap._cna
    field_2903: typeof PlayerGroupManager;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: { method_403: (arg0: unknown) => unknown };
};
// 854 obf: bootstrap.caw.a7
const field_6662 = 100;
// 854 obf: bootstrap.caw.ag
const field_6663 = 200;
// 854 obf: bootstrap.caw.am
let field_6664 = -1;
// 854 obf: bootstrap.caw.o
let field_6665: {
    // 854 obf: bootstrap._dwz
    method_3474: () => void;

    // 854 obf: bootstrap._dwl
    method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 854 obf: bootstrap._dwo
    method_2917: () => unknown;

    // 854 obf: bootstrap._dxh
    method_3477: () => void;

    // 854 obf: bootstrap._dxe
    method_2436: (arg0: {
        packet: {
            method_151: (arg0: unknown) => void;
            getPos: () => unknown;
            method_153: (arg0: unknown) => void;
            method_149: (arg0: unknown) => void;
            pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
            setPos: (arg0: number) => void;
            method_159: (arg0: unknown) => void;
            method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
            method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
        };
    }) => void;

    // 854 obf: bootstrap._dxg
    method_3476: () => void;

    // 854 obf: bootstrap._dwr
    method_3471: () => number;

    // 854 obf: bootstrap._dws
    method_3472: (arg0: number) => unknown;

    // 854 obf: bootstrap._dwm
    method_3469: (arg0: unknown, arg1: unknown) => void;
    // 854 obf: bootstrap._lkw
    field_4104: number;

    // 854 obf: bootstrap._dxc
    method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

    // 854 obf: bootstrap.setTimeout
    setTimeout: (arg0: number) => void;
} | null = null;
// 854 obf: bootstrap.caw.V
let field_6666 = false;
// 854 obf: bootstrap.caw.aL
let field_6667: number[] | null = null;
// 854 obf: bootstrap.caw.bb
let field_6668 = '';
let field_6669 = '';
// 854 obf: bootstrap.caw.e
let field_6670 = '';
// 854 obf: bootstrap.caw.ak
let field_6671 = true;
// 854 obf: bootstrap.caw.a6
let field_6672 = 0;
// 854 obf: bootstrap.caw.i
let field_6673 = 0;
// 854 obf: bootstrap.caw.aD
let field_6674 = 0;
// 854 obf: bootstrap.caw.ac
let field_6675: number;
// 854 obf: bootstrap.caw.aC
let field_6676: number;
// 854 obf: bootstrap.caw.a3
let field_6677: number;
// 854 obf: bootstrap.caw.az
let field_6678 = 0;
// 854 obf: bootstrap.caw.at
let field_6679 = 0;

// 854 obf: bootstrap.caw.aK
let field_6681 = false;
// 854 obf: bootstrap.caw.aa
const field_6682 = 4;
// 854 obf: bootstrap.caw.aE
const field_6683 = 0;
// 854 obf: bootstrap.caw.O
const field_6684 = 10;
// 854 obf: bootstrap.caw.k
const field_6685 = 15;
// 854 obf: bootstrap.caw.aW
const field_6686 = 30;
// 854 obf: bootstrap.caw.R
const field_6687 = 40;
// 854 obf: bootstrap.caw.a
const field_6688 = 50;
// 854 obf: bootstrap.caw.aP
const field_6689 = 60;
// 854 obf: bootstrap.caw.x
const field_6690 = 70;
// 854 obf: bootstrap.caw.r
const field_6691 = 80;
// 854 obf: bootstrap.caw.a9
const field_6692 = 90;
// 854 obf: bootstrap.caw.Y
const field_6693 = 92;
// 854 obf: bootstrap.caw.j
const field_6694 = 94;
// 854 obf: bootstrap.caw.a1
const field_6695 = 96;
// 854 obf: bootstrap.caw.s
const field_6696 = 100;
// 854 obf: bootstrap.caw.n
const field_6697 = 110;
// 854 obf: bootstrap.caw.aH
const field_6698 = 120;
// 854 obf: bootstrap.caw.aS
const field_6699 = 130;
// 854 obf: bootstrap.caw.P
const field_6700 = 132;
// 854 obf: bootstrap.caw.aI
const field_6701 = 134;
// 854 obf: bootstrap.caw.al
const field_6702 = 136;
// 854 obf: bootstrap.caw.Q
const field_6703 = 140;
// 854 obf: bootstrap.caw.ao
const field_6704 = 150;
// 854 obf: bootstrap.caw.a5
const field_6705 = 160;
// 854 obf: bootstrap.caw.A
const field_6706 = 170;
// 854 obf: bootstrap.caw.y
const field_6707 = 180;
// 854 obf: bootstrap.caw.ax
const field_6708 = 190;
// 854 obf: bootstrap.caw.ar
const field_6709 = 200;
// 854 obf: bootstrap.caw.bd
const field_6710 = 210;
// 854 obf: bootstrap.caw.a4
const field_6711 = 220;
// 854 obf: bootstrap.caw.E
const field_6712 = 230;
// 854 obf: bootstrap.caw.aU
const field_6713 = 240;
// 854 obf: bootstrap.caw.D
const field_6714 = 250;
// 854 obf: bootstrap.caw.aF
const field_6715 = 260;
// 854 obf: bootstrap.caw.m
const field_6716 = 270;
// 854 obf: bootstrap.caw.K
let field_6717 = field_6683;
// 854 obf: bootstrap.caw.au
const field_6718 = 1e3;
// 854 obf: bootstrap.caw.ah
let field_6719 = false;
// 854 obf: bootstrap.caw.ai
let field_6720 = -1;
// 854 obf: bootstrap.caw.aN
let field_6721 = {
    // 854 obf: bootstrap.caw._hta
    high: -1,
    // 854 obf: bootstrap.caw._htb
    low: 0
};
// 854 obf: bootstrap.caw.a2
let field_6722: number;
// 854 obf: bootstrap.caw.aG
let field_6723 = {
    // 854 obf: bootstrap.caw._hta
    high: 0,
    // 854 obf: bootstrap.caw._htb
    low: 0
};
// 854 obf: bootstrap.caw.G
const field_6724 = {
    // 854 obf: bootstrap.caw._hta
    high: 0,
    // 854 obf: bootstrap.caw._htb
    low: Math.floor(Math.random() * 99999999)
};
// 854 obf: bootstrap.caw.T
let field_6725: number = LoginReply.field_3750;

// 854 obf: bootstrap.caw.aj
const method_5249 = (): number => {
    return field_6725;
};

// 854 obf: bootstrap.caw.aq
let field_6726 = 0;

// 854 obf: bootstrap.caw.b
let field_6727 = -1;

// 854 obf: bootstrap.caw.af
const method_5250 = (): number => {
    return field_6727;
};

// 854 obf: bootstrap.caw.q
let field_6728 = -1;

// 854 obf: bootstrap.caw.ae
const method_5251 = (): number => {
    return field_6728;
};

// 854 obf: bootstrap.caw.aw
let field_6729 = 0;

// 854 obf: bootstrap.caw.aV
let field_6730 = false;

// 854 obf: bootstrap.caw.z
let field_6731: number;
// 854 obf: bootstrap.caw.v
let field_6732: number;
// 854 obf: bootstrap.caw.aB
let field_6733: unknown;
// 854 obf: bootstrap.caw.N
let field_6734: Packet | undefined = undefined;
// 854 obf: bootstrap.caw.I
let field_6735: number = LoginReply.field_3750;

// 854 obf: bootstrap.caw.aT
let field_6736: number = LoginReply.field_3750;

// 854 obf: bootstrap.caw.ad
const method_5252 = (arg0: number): void => {
    field_6736 = arg0;
};

// 854 obf: bootstrap.caw.aA
let field_6737 = -1;

// 854 obf: bootstrap.caw.Z
const method_5253 = (arg0: number): void => {
    field_6737 = arg0;
};

// 854 obf: bootstrap.caw.d
let field_6738 = -1;

// 854 obf: bootstrap.caw.X
const method_5254 = (arg0: number): void => {
    field_6738 = arg0;
};

// 854 obf: bootstrap.caw.W
const method_5255 = (): boolean => {
    return field_6717 !== field_6683;
};

// 854 obf: bootstrap.caw.aR
const method_5256 = (): boolean => {
    if (method_5255()) {
        return false;
    }
    if (field_6661.field_3417.method_3932().id > 0) {
        return false;
    }
    if (field_6661.getMainState() === ClientState.field_3411 && !field_6681) {
        return false;
    }
    return true;
};

// 854 obf: bootstrap.caw.U
const method_5257 = (): void => {
    field_6717 = field_6683;
    field_6725 = LoginReply.field_3750;
    field_6735 = LoginReply.field_3750;
};

// 854 obf: bootstrap.caw.h
const method_5258 = (): void => {
    field_6721.high = -1;
    field_6721.low = 0;
    field_6723.high = 0;
    field_6723.low = 0;
    field_6720 = -1;
};

// 854 obf: bootstrap.caw.H
method_5237 = () => {
    field_6681 = true;
    if (!method_5256()) {
        field_6681 = false;
        return;
    }
    method_5239(field_6681, '', false);
};

// 854 obf: bootstrap.caw.B
method_5238 = (arg0: boolean): void => {
    method_5257();
    if (arg0) {
        field_6661.method_2985(ClientState.field_944);
        (field_6661.field_3052.getWorldConnection() as { method_3474: () => void }).method_3474();
        method_5240(
            field_6662,
            field_6661.field_3052.getLobbyConnection() as {
                // 854 obf: bootstrap._dwz
                method_3474: () => void;

                // 854 obf: bootstrap._dwl
                method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 854 obf: bootstrap._dwo
                method_2917: () => unknown;

                // 854 obf: bootstrap._dxh
                method_3477: () => void;

                // 854 obf: bootstrap._dxe
                method_2436: (arg0: {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 854 obf: bootstrap._dxg
                method_3476: () => void;

                // 854 obf: bootstrap._dwr
                method_3471: () => number;

                // 854 obf: bootstrap._dws
                method_3472: (arg0: number) => unknown;

                // 854 obf: bootstrap._dwm
                method_3469: (arg0: unknown, arg1: unknown) => void;
                // 854 obf: bootstrap._lkw
                field_4104: number;

                // 854 obf: bootstrap._dxc
                method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

                // 854 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            field_6668,
            field_6669,
            '',
            false,
            false,
            false,
            false,
            field_6721
        );
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex) {}
    } else {
        field_6661.method_2985(ClientState.LOGINSCREEN);
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex_2) {}
    }
};

// 854 obf: bootstrap.caw.an
method_5239 = (arg0: boolean, arg1: string, arg2: boolean) => {
    if (field_6720 !== -1) {
        method_5240(
            field_6663,
            field_6661.field_3052.getWorldConnection() as {
                // 854 obf: bootstrap._dwz
                method_3474: () => void;

                // 854 obf: bootstrap._dwl
                method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 854 obf: bootstrap._dwo
                method_2917: () => unknown;

                // 854 obf: bootstrap._dxh
                method_3477: () => void;

                // 854 obf: bootstrap._dxe
                method_2436: (arg0: {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 854 obf: bootstrap._dxg
                method_3476: () => void;

                // 854 obf: bootstrap._dwr
                method_3471: () => number;

                // 854 obf: bootstrap._dws
                method_3472: (arg0: number) => unknown;

                // 854 obf: bootstrap._dwm
                method_3469: (arg0: unknown, arg1: unknown) => void;
                // 854 obf: bootstrap._lkw
                field_4104: number;

                // 854 obf: bootstrap._dxc
                method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

                // 854 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            arg0,
            field_6721.high === -1,
            true,
            field_6721
        );
        return;
    }
    method_5258();
    method_5240(
        field_6663,
        field_6661.field_3052.getWorldConnection() as {
            // 854 obf: bootstrap._dwz
            method_3474: () => void;

            // 854 obf: bootstrap._dwl
            method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

            // 854 obf: bootstrap._dwo
            method_2917: () => unknown;

            // 854 obf: bootstrap._dxh
            method_3477: () => void;

            // 854 obf: bootstrap._dxe
            method_2436: (arg0: {
                packet: {
                    method_151: (arg0: unknown) => void;
                    getPos: () => unknown;
                    method_153: (arg0: unknown) => void;
                    method_149: (arg0: unknown) => void;
                    pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                    setPos: (arg0: number) => void;
                    method_159: (arg0: unknown) => void;
                    method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                    method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                };
            }) => void;

            // 854 obf: bootstrap._dxg
            method_3476: () => void;

            // 854 obf: bootstrap._dwr
            method_3471: () => number;

            // 854 obf: bootstrap._dws
            method_3472: (arg0: number) => unknown;

            // 854 obf: bootstrap._dwm
            method_3469: (arg0: unknown, arg1: unknown) => void;
            // 854 obf: bootstrap._lkw
            field_4104: number;

            // 854 obf: bootstrap._dxc
            method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

            // 854 obf: bootstrap.setTimeout
            setTimeout: (arg0: number) => void;
        },
        field_6668,
        field_6669,
        arg1,
        arg2,
        arg0,
        false,
        false,
        field_6721
    );
};

// 854 obf: bootstrap.caw.a0
method_5240 = (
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
        throw new Error('1428 ');
    }
    field_6664 = arg0;
    field_6665 = arg1;
    field_6668 = arg2;
    field_6669 = arg3;
    field_6670 = arg4;
    field_6671 = arg5;
    field_6681 = arg6;
    field_6719 = arg7;
    field_6721 = arg9;
    if (!arg8) {
        field_6721.high = -1;
        field_6721.low = 0;
    }
    field_6666 = arg8;
    if (!field_6666 && (field_6668 === '' || field_6669 === '')) {
        method_5241(LoginReply.field_3757);
        method_5242();
        return;
    }
    field_6665.method_3474();
    method_5241(LoginReply.field_3751);
    field_6717 = field_6684;
    field_6673 = 0;
    field_6674 = 0;
};

// 854 obf: bootstrap.caw.ap
method_5241 = (arg0: number): void => {
    if (field_6664 === field_6662) {
        field_6735 = arg0;
    } else {
        field_6725 = arg0;
    }
    if (LoginManager.method_3940 !== null && (arg0 > 0 || arg0 === LoginReply.field_3753)) {
        LoginManager.method_3940(arg0);
    }
};

// 854 obf: bootstrap.caw.aO
method_5242 = (): void => {
    field_6681 = false;
};

// 854 obf: bootstrap.caw.a8
// 854 obf: bootstrap.caw
export class LoginManager {
    // 854 obf: bootstrap.caw.aY
    static #method_5262(): void {
        if (method_5249() !== LoginReply.field_3756 && method_5249() !== LoginReply.field_3751 && method_5249() !== LoginReply.field_3769) {
            field_6661.method_2985(ClientState.field_3412);
        }
    }

    private constructor() {}

    // 854 obf: bootstrap.caw._lix
    static method_3607(): number {
        return field_6679;
    }

    // 854 obf: bootstrap.caw._liz
    static readonly method_3599: () => number = method_5249;

    // 854 obf: bootstrap.caw._ljb
    static method_3600(): number {
        return field_6726;
    }

    // 854 obf: bootstrap.caw._ljd
    static readonly method_3598: () => number = method_5250;

    // 854 obf: bootstrap.caw._ljf
    static readonly method_3597: () => number = method_5251;

    // 854 obf: bootstrap.caw._ljh
    static method_3604(): number {
        return field_6729;
    }

    // 854 obf: bootstrap.caw._lji
    static method_3451(): boolean {
        return field_6730;
    }

    // 854 obf: bootstrap.caw._ljj
    static method_3603(): number {
        return field_6735;
    }

    // 854 obf: bootstrap.caw._ljk
    static method_3591(): number {
        return field_6736;
    }

    // 854 obf: bootstrap.caw._ljm
    static readonly method_3594: (arg0: number) => void = method_5252;

    // 854 obf: bootstrap.caw._ljo
    static method_3593(): number {
        return field_6737;
    }

    // 854 obf: bootstrap.caw._ljp
    static readonly method_3596: (arg0: number) => void = method_5253;

    // 854 obf: bootstrap.caw._ljr
    static method_3592(): number {
        return field_6738;
    }

    // 854 obf: bootstrap.caw._ljs
    static readonly method_3595: (arg0: number) => void = method_5254;

    // 854 obf: bootstrap.caw._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._clx
        field_3697: {
            method_2904: () => boolean;
            method_2902: () => void;
            method_2883: () =>
                | { method_2289: () => unknown }
                | { method_2296: () => unknown }
                | { getWorldID: () => unknown }
                | { method_1494: (arg0: unknown) => unknown };
            method_2882: () => { method_2289: () => unknown } | { method_2296: () => unknown } | { getWorldID: () => number };
            method_2889: () => WorldLobbyData | null;
            method_2888: (arg0: {
                // 854 obf: bootstrap._oqb
                getWorldID: () => number;
            }) => void;
            method_2885: () => unknown;
            method_2895: () => void;
        };
        // 854 obf: bootstrap._cmn
        field_3052: { method_2918: () => void; getLobbyConnection: () => ServerConnection; getWorldConnection: () => ServerConnection };

        // 854 obf: bootstrap._ckp
        method_2985: (arg0: number) => void;
        // 854 obf: bootstrap._cmd
        field_3417: typeof AccountCreationManager;

        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap.clientParameters
        clientParameters: {
            field_2597: { value: { id: number } };
            field_2598: { value: unknown };
            field_2586: { value: { id: number } };
            field_2601: { value: string };
            field_2608: { value: unknown };
            field_2609: { value: unknown };
            field_2610: { value: unknown };
            field_2611: { value: unknown };
            field_2621: { value: string };
            field_2612: { value: unknown };
            field_2616: { value: unknown };
            field_2617: { value: unknown };
            field_2618: { value: unknown };
            field_2615: { value: unknown };
            field_2584: { value: unknown };
        };
        // 854 obf: bootstrap._cou
        field_2904: typeof ClientWatch;
        // 854 obf: bootstrap._bi
        field_261: { getCanvasWidth: () => number; getCanvasHeight: () => number };

        // 854 obf: bootstrap._cld
        method_1704: () => { field_1410: { getValue: () => unknown } } | { encode$0: () => unknown };

        // 854 obf: bootstrap._ckk
        method_3934: () => {
            method_3935: (arg0: {
                method_151: (arg0: number) => unknown;
                getPos: () => number;
                method_153: (arg0: number) => unknown;
                method_149: (arg0: number) => unknown;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => unknown;
                setPos: (arg0: number) => unknown;
                method_159: (arg0: string) => unknown;
                method_154: (arg0: Int64Parts) => unknown;
                method_185: (arg0: unknown, arg1: number, arg2: number) => unknown;
            }) => void;
        };

        // 854 obf: bootstrap._clf
        method_3936: () => { serialize: () => unknown };

        // 854 obf: bootstrap._ckm
        method_3506: () => number;
        // 854 obf: bootstrap._civ
        field_3393: { method_3450: (arg0: boolean) => void };
        // 854 obf: bootstrap._iv
        field_1662: {
            method_2964: () => VarTypeList;
        };
        // 854 obf: bootstrap._bwz
        field_2329: { method_2993: () => { method_2968: () => { setVarValue: unknown } }; method_2107: () => number };

        // 854 obf: bootstrap._ckq
        method_2311: () => { method_3870: (arg0: boolean) => void };
        // 854 obf: bootstrap._cns
        field_2342: {
            method_3454: (
                arg0: {
                    g1: () => number;
                    method_112: () => number;
                    method_186: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    method_111: (arg0?: boolean) => string;
                    method_114: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_176: (arg0: number) => string;
                    method_177: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_164: () => number;
                    method_166: () => number;
                    method_113: () => number;
                    method_165: () => number;
                    method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                arg1: number
            ) => void;
        };
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;

        // 854 obf: bootstrap._ckr
        method_3937: (arg0: {
            method_3898: (arg0: number) => void;
            method_3899: (arg0: number) => void;
            method_3900: (arg0: boolean) => void;
            method_3903: (arg0: boolean) => void;
            method_3905: (arg0: boolean) => void;
            method_3914: (arg0: number) => void;
            method_3909: (arg0: boolean) => void;
            method_3901: (arg0: number) => void;
            method_3922: (arg0: number) => void;
            method_3921: (arg0: number) => void;
            method_3911: (arg0: Int64Parts) => void;
            method_3910: (arg0: boolean) => void;
            method_3462: (arg0: number) => void;
            method_3464: (arg0: number) => void;
            method_3906: (arg0: number) => void;
            method_3907: (arg0: number) => void;
            method_3917: (arg0: number) => void;
            method_3918: (arg0: number) => void;
            method_3908: (arg0: number) => void;
            method_3912: (arg0: number) => void;
            method_3913: (arg0: number) => void;
            method_3902: (arg0: boolean) => void;
            method_2789: (arg0: string) => void;
            method_3920: (arg0: number) => void;
            method_3919: (arg0: number) => void;
            method_2912: () => number;
            method_2334: () => boolean;
            method_3904: () => boolean;
            method_3311: () => boolean;
        }) => void;

        // 854 obf: bootstrap._clb
        method_3938: (arg0: { method_3930: (arg0: boolean) => void; method_3931: (arg0: boolean) => void }) => void;
        // 854 obf: bootstrap._cmr
        field_2900: typeof ChatHistory;
        // 854 obf: bootstrap._cnd
        field_3341: typeof FriendChatManager;
        // 854 obf: bootstrap._cmw
        field_2902: typeof ClanManager;
        // 854 obf: bootstrap._cna
        field_2903: typeof PlayerGroupManager;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: { method_403: (arg0: unknown) => unknown };
    }): void {
        field_6661 = arg0 as {
            // 854 obf: bootstrap._clx
            field_3697: {
                method_2904: () => unknown;
                method_2902: () => void;
                method_2883: () =>
                    | { method_2289: () => unknown }
                    | { method_2296: () => unknown }
                    | { getWorldID: () => unknown }
                    | { method_1494: (arg0: unknown) => unknown };
                method_2882: () => { method_2289: () => unknown } | { method_2296: () => unknown } | { getWorldID: () => number };
                method_2889: () => unknown;
                method_2888: (arg0: {
                    // 854 obf: bootstrap._oqb
                    getWorldID: () => unknown;
                }) => void;
                method_2885: () => unknown;
                method_2895: () => void;
            };
            // 854 obf: bootstrap._cmn
            field_3052: { method_2918: () => void; getLobbyConnection: () => unknown; getWorldConnection: () => unknown };

            // 854 obf: bootstrap._ckp
            method_2985: (arg0: number) => void;
            // 854 obf: bootstrap._cmd
            field_3417: typeof AccountCreationManager;

            // 854 obf: bootstrap._ckn
            getMainState: () => number;
            // 854 obf: bootstrap.clientParameters
            clientParameters: {
                field_2597: { value: { id: number } };
                field_2598: { value: number };
                field_2586: { value: { id: number } };
                field_2601: { value: string };
                field_2608: { value: unknown };
                field_2609: { value: unknown };
                field_2610: { value: unknown };
                field_2611: { value: unknown };
                field_2621: { value: string };
                field_2612: { value: unknown };
                field_2616: { value: unknown };
                field_2617: { value: unknown };
                field_2618: { value: unknown };
                field_2615: { value: unknown };
                field_2584: { value: unknown };
            };
            // 854 obf: bootstrap._cou
            field_2904: typeof ClientWatch;
            // 854 obf: bootstrap._bi
            field_261: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

            // 854 obf: bootstrap._cld
            method_1704: () => { field_1410: { getValue: () => unknown } } | { encode$0: () => unknown };

            // 854 obf: bootstrap._ckk
            method_3934: () => {
                method_3935: (arg0: {
                    method_151: (arg0: unknown) => unknown;
                    getPos: () => unknown;
                    method_153: (arg0: unknown) => unknown;
                    method_149: (arg0: unknown) => unknown;
                    pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    setPos: (arg0: unknown) => unknown;
                    method_159: (arg0: unknown) => unknown;
                    method_154: (arg0: unknown) => unknown;
                    method_185: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                }) => void;
            };

            // 854 obf: bootstrap._clf
            method_3936: () => { serialize: () => unknown };

            // 854 obf: bootstrap._ckm
            method_3506: () => unknown;
            // 854 obf: bootstrap._civ
            field_3393: { method_3450: (arg0: boolean) => void };
            // 854 obf: bootstrap._iv
            field_1662: {
                method_2964: () => {
                    method_2813: (arg0: Packet | undefined) => { id: number; value: unknown };
                    list: (arg0: number) => unknown;
                };
            };
            // 854 obf: bootstrap._bwz
            field_2329: { method_2993: () => { method_2968: () => { setVarValue: unknown } }; method_2107: () => number };

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_3870: (arg0: boolean) => void };
            // 854 obf: bootstrap._cns
            field_2342: {
                method_3454: (
                    arg0: {
                        g1: () => number;
                        method_112: () => unknown;
                        method_186: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        method_111: (arg0?: boolean) => unknown;
                        method_114: () => Int64Parts;
                        g4: () => number;
                        setPos: (arg0: number) => void;
                        method_176: (arg0: unknown) => unknown;
                        method_177: (arg0: unknown, arg1: number, arg2: number) => void;
                        getPos: () => number;
                        method_164: () => unknown;
                        method_166: () => number;
                        method_113: () => unknown;
                        method_165: () => number;
                        method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        g4s: () => number;
                    },
                    arg1: number
                ) => void;
            };
            // 854 obf: bootstrap._coq
            field_2582: typeof MainLogicManager;

            // 854 obf: bootstrap._ckr
            method_3937: (arg0: {
                method_3898: (arg0: number) => void;
                method_3899: (arg0: number) => void;
                method_3900: (arg0: boolean) => void;
                method_3903: (arg0: boolean) => void;
                method_3905: (arg0: boolean) => void;
                method_3914: (arg0: unknown) => void;
                method_3909: (arg0: boolean) => void;
                method_3901: (arg0: unknown) => void;
                method_3922: (arg0: number) => void;
                method_3921: (arg0: unknown) => void;
                method_3911: (arg0: Int64Parts) => void;
                method_3910: (arg0: boolean) => void;
                method_3462: (arg0: number) => void;
                method_3464: (arg0: number) => void;
                method_3906: (arg0: unknown) => void;
                method_3907: (arg0: unknown) => void;
                method_3917: (arg0: unknown) => void;
                method_3918: (arg0: number) => void;
                method_3908: (arg0: number) => void;
                method_3912: (arg0: unknown) => void;
                method_3913: (arg0: unknown) => void;
                method_3902: (arg0: boolean) => void;
                method_2789: (arg0: unknown) => void;
                method_3920: (arg0: number) => void;
                method_3919: (arg0: number) => void;
                method_2912: () => number;
                method_2334: () => boolean;
                method_3904: () => unknown;
                method_3311: () => boolean;
            }) => void;

            // 854 obf: bootstrap._clb
            method_3938: (arg0: { method_3930: (arg0: boolean) => void; method_3931: (arg0: boolean) => void }) => void;
            // 854 obf: bootstrap._cmr
            field_2900: typeof ChatHistory;
            // 854 obf: bootstrap._cnd
            field_3341: typeof FriendChatManager;
            // 854 obf: bootstrap._cmw
            field_2902: typeof ClanManager;
            // 854 obf: bootstrap._cna
            field_2903: typeof PlayerGroupManager;
            // 854 obf: bootstrap._bj
            js5ResourceProvider: { method_403: (arg0: unknown) => unknown };
        };
    }

    // 854 obf: bootstrap.caw._cau
    static changeMainState(arg0: number, arg1: number): void {
        if (arg1 === ClientState.field_3412) {
            if (arg0 === ClientState.field_3411) {
                method_5237();
            } else if (arg0 === ClientState.field_3414) {
                method_5252(method_5249());
                method_5254(method_5251());
                method_5253(method_5250());
                if (field_6661.field_3697.method_2904()) {
                    field_6661.field_3697.method_2902();
                    field_6661.field_3052.method_2918();
                    field_6661.method_2985(ClientState.field_3413);
                    method_5237();
                } else {
                    method_5238(field_6730);
                }
            } else {
                method_5238(field_6730);
            }
        } else if (arg1 === ClientState.field_3414) {
            method_5237();
        }
    }

    // 854 obf: bootstrap.caw._ljt
    static readonly method_2909: () => boolean = method_5255;

    // 854 obf: bootstrap.caw._ljw
    static readonly method_3590: () => void = method_5257;

    // 854 obf: bootstrap.caw._ljy
    static method_2910(): void {
        if (field_6717 !== field_6683) {
            field_6665!.method_3474();
            method_5257();
            method_5242();
        }
    }

    // 854 obf: bootstrap.caw._lka
    static method_3602(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_5256()) {
            return;
        }
        method_5258();
        method_5240(
            field_6662,
            field_6661.field_3052.getLobbyConnection() as {
                // 854 obf: bootstrap._dwz
                method_3474: () => void;

                // 854 obf: bootstrap._dwl
                method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 854 obf: bootstrap._dwo
                method_2917: () => unknown;

                // 854 obf: bootstrap._dxh
                method_3477: () => void;

                // 854 obf: bootstrap._dxe
                method_2436: (arg0: {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 854 obf: bootstrap._dxg
                method_3476: () => void;

                // 854 obf: bootstrap._dwr
                method_3471: () => number;

                // 854 obf: bootstrap._dws
                method_3472: (arg0: number) => unknown;

                // 854 obf: bootstrap._dwm
                method_3469: (arg0: unknown, arg1: unknown) => void;
                // 854 obf: bootstrap._lkw
                field_4104: number;

                // 854 obf: bootstrap._dxc
                method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

                // 854 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_6721
        );
    }

    // 854 obf: bootstrap.caw._lkc
    static method_3606(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_5256()) {
            return;
        }
        if (arg0 !== field_6720) {
            field_6721.high = -1;
            field_6721.low = 0;
        }
        field_6720 = arg0;
        method_5240(
            field_6662,
            field_6661.field_3052.getLobbyConnection() as {
                // 854 obf: bootstrap._dwz
                method_3474: () => void;

                // 854 obf: bootstrap._dwl
                method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 854 obf: bootstrap._dwo
                method_2917: () => unknown;

                // 854 obf: bootstrap._dxh
                method_3477: () => void;

                // 854 obf: bootstrap._dxe
                method_2436: (arg0: {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 854 obf: bootstrap._dxg
                method_3476: () => void;

                // 854 obf: bootstrap._dwr
                method_3471: () => number;

                // 854 obf: bootstrap._dws
                method_3472: (arg0: number) => unknown;

                // 854 obf: bootstrap._dwm
                method_3469: (arg0: unknown, arg1: unknown) => void;
                // 854 obf: bootstrap._lkw
                field_4104: number;

                // 854 obf: bootstrap._dxc
                method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

                // 854 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_6721.high === -1,
            true,
            field_6721
        );
    }

    // 854 obf: bootstrap.caw._lke
    static method_3601(arg0: string, arg1: boolean): void {
        if (!method_5256()) {
            return;
        }
        field_6726 = 0;
        field_6728 = -1;
        field_6727 = -1;
        field_6730 = true;
        method_5239(false, arg0, arg1);
    }

    // 854 obf: bootstrap.caw._lkg
    static readonly method_3939: () => void = method_5237;

    // 854 obf: bootstrap.caw._lkh
    // 854 obf: bootstrap.caw.F
    static method_2911(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_5256()) {
            return;
        }
        method_5258();
        (field_6661.field_3052.getWorldConnection() as { method_3474: () => void }).method_3474();
        field_6726 = 0;
        field_6728 = -1;
        field_6727 = -1;
        field_6730 = false;
        method_5240(
            field_6663,
            field_6661.field_3052.getWorldConnection() as {
                // 854 obf: bootstrap._dwz
                method_3474: () => void;

                // 854 obf: bootstrap._dwl
                method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 854 obf: bootstrap._dwo
                method_2917: () => unknown;

                // 854 obf: bootstrap._dxh
                method_3477: () => void;

                // 854 obf: bootstrap._dxe
                method_2436: (arg0: {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 854 obf: bootstrap._dxg
                method_3476: () => void;

                // 854 obf: bootstrap._dwr
                method_3471: () => number;

                // 854 obf: bootstrap._dws
                method_3472: (arg0: number) => unknown;

                // 854 obf: bootstrap._dwm
                method_3469: (arg0: unknown, arg1: unknown) => void;
                // 854 obf: bootstrap._lkw
                field_4104: number;

                // 854 obf: bootstrap._dxc
                method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

                // 854 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_6721
        );
    }

    // 854 obf: bootstrap.caw._lkj
    // 854 obf: bootstrap.caw.C
    static method_3605(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_5256()) {
            return;
        }
        (field_6661.field_3052.getWorldConnection() as { method_3474: () => void }).method_3474();
        field_6726 = 0;
        field_6728 = -1;
        field_6727 = -1;
        if (arg0 !== field_6720) {
            field_6721.high = -1;
            field_6721.low = 0;
        }
        field_6720 = arg0;
        method_5240(
            field_6663,
            field_6661.field_3052.getWorldConnection() as {
                // 854 obf: bootstrap._dwz
                method_3474: () => void;

                // 854 obf: bootstrap._dwl
                method_3468: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 854 obf: bootstrap._dwo
                method_2917: () => unknown;

                // 854 obf: bootstrap._dxh
                method_3477: () => void;

                // 854 obf: bootstrap._dxe
                method_2436: (arg0: {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 854 obf: bootstrap._dxg
                method_3476: () => void;

                // 854 obf: bootstrap._dwr
                method_3471: () => number;

                // 854 obf: bootstrap._dws
                method_3472: (arg0: number) => unknown;

                // 854 obf: bootstrap._dwm
                method_3469: (arg0: unknown, arg1: unknown) => void;
                // 854 obf: bootstrap._lkw
                field_4104: number;

                // 854 obf: bootstrap._dxc
                method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown;

                // 854 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_6721.high === -1,
            true,
            field_6721
        );
    }

    // 854 obf: bootstrap.caw._lkl
    static readonly method_3450: (arg0: boolean) => void = method_5238;

    // 854 obf: bootstrap.caw._lkn
    static readonly method_3940: ((arg0: number) => void) | null = null;

    // 854 obf: bootstrap.caw._lkp
    // 854 obf: bootstrap.caw.t
    static method_3608(): void {
        if (field_6717 !== field_6696) {
            return;
        }
        field_6717 = field_6697;
    }

    // 854 obf: bootstrap.caw._rz
    // 854 obf: bootstrap.caw.aX
    static method_291(): void {
        let var1:
            | ReturnType<typeof TcpConnectionMessage.createClientMessage>
            | {
                  // 854 obf: bootstrap._efe
                  packet: Packet;
              };

        let var2: {
            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jgg
            method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

            // 854 obf: bootstrap._jfj
            method_111: (arg0?: boolean) => string;

            // 854 obf: bootstrap._jet
            method_114: () => Int64Parts;

            // 854 obf: bootstrap._jen
            g4: () => number;

            // 854 obf: bootstrap._jda
            setPos: (arg0: number) => void;

            // 854 obf: bootstrap._jfm
            method_176: (arg0: unknown) => string;

            // 854 obf: bootstrap._jfo
            method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 854 obf: bootstrap._jdc
            getPos: () => number;

            // 854 obf: bootstrap._jel
            method_164: () => number;

            // 854 obf: bootstrap._jer
            method_166: () => number;

            // 854 obf: bootstrap._jeg
            method_113: () => number;

            // 854 obf: bootstrap._jep
            method_165: () => number;

            // 854 obf: bootstrap._jfq
            method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 854 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 854 obf: bootstrap._jeo
            g4s: () => number;
        };

        let var3: {
            // 854 obf: bootstrap._dwv
            field_2390: unknown;
            // 854 obf: bootstrap._dwu
            field_2391: unknown;
        };
        let var4: number;

        if (field_6661.getMainState() === ClientState.field_3414) {
            LoginManager.#method_5262();
        }
        if (field_6717 === field_6683 || field_6717 === field_6696) {
            return;
        }
        let var5: number;
        if (field_6674 === 0 && field_6717 < field_6692) {
            var5 = 10 * GameShell.field_1329;
        } else {
            var5 = 40 * GameShell.field_1329;
        }
        if (field_6719 && field_6717 >= field_6689) {
            var5 = 120 * GameShell.field_1329;
        }
        if (field_6664 !== field_6663 || (field_6717 !== field_6710 && field_6725 !== LoginReply.field_3796)) {
            field_6673++;
        }
        if (field_6673 > var5) {
            field_6665!.method_3474();
            if (field_6674 < field_6682 - 1) {
                field_6673 = 0;
                field_6674++;
                field_6717 = field_6684;
            } else {
                field_6717 = field_6683;
                method_5241(LoginReply.field_3753);
                method_5242();
                method_5238(false);
                return;
            }
        }
        if (field_6717 === field_6684) {
            if (field_6664 === field_6663) {
                field_6665!.method_3468(
                    (
                        field_6661.field_3697.method_2883() as (
                            | { method_2289: () => unknown }
                            | { method_2296: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_1494: (arg0: unknown) => unknown }
                        ) & { method_2289: () => unknown }
                    ).method_2289(),
                    (
                        field_6661.field_3697.method_2883() as (
                            | { method_2289: () => unknown }
                            | { method_2296: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_1494: (arg0: unknown) => unknown }
                        ) & { method_2296: () => unknown }
                    ).method_2296(),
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
            } else {
                field_6665!.method_3468(
                    (
                        field_6661.field_3697.method_2882() as (
                            { method_2289: () => unknown } | { method_2296: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_2289: () => unknown;
                        }
                    ).method_2289(),
                    (
                        field_6661.field_3697.method_2882() as (
                            { method_2289: () => unknown } | { method_2296: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_2296: () => unknown;
                        }
                    ).method_2296(),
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
            }
            field_6717 = field_6685;
        }
        if (field_6717 === field_6685) {
            if (!field_6665!.method_2917()) {
                return;
            }
            field_6665!.method_3477();

            if (field_6719) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_4103.field_2390,
                    LoginProt.field_4103.field_2391,
                    undefined
                );
                var1.packet.method_151(0);
                const var6 = var1.packet.getPos();
                var1.packet.method_153(GameShell.method_1202());
                var1.packet.method_153(GameShell.method_1203());
                if (field_6664 === field_6663) {
                    var1.packet.method_149(field_6681 ? 1 : 0);
                }
                const var7: Packet = method_5243();
                method_5245(var7, field_6720);
                field_6672 = field_6720;
                var7.method_149(field_6720);
                var7.method_149(field_6661.clientParameters.field_2597.value.id);
                var7.method_153(field_6661.clientParameters.field_2598.value);
                for (let var8 = 0; var8 < 5; var8++) {
                    var7.method_153(Math.floor(Math.random() * 99999999));
                }
                var7.method_154(field_6724);
                var7.method_149(field_6661.clientParameters.field_2586.value.id);
                var7.method_149(Math.floor(Math.random() * 99999999));
                var7.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);

                var1.packet.pArrayBuffer(var7.getData(), 0, var7.getPos());
                const var9 = var1.packet.getPos() - var6;
                var1.packet.setPos(var6 - 2);
                var1.packet.method_151(var9);
                var1.packet.setPos(var6 + var9);
            } else {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_4096.field_2390,
                    LoginProt.field_4096.field_2391,
                    undefined
                );
            }
            field_6665!.method_2436(
                var1 as typeof var1 & {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6665!.method_3476();
            field_6717 = field_6686;
        }
        if (field_6717 === field_6686) {
            if (field_6665!.method_3471() < 1) {
                return;
            }
            var2 = field_6665!.method_3472(1) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            const var10 = var2.g1();
            if (var10 !== 0) {
                field_6717 = field_6683;
                method_5241(var10);
                field_6665!.method_3474();
                method_5242();
                return;
            }
            if (field_6719) {
                field_6717 = field_6687;
            } else {
                field_6717 = field_6691;
            }
        }
        if (field_6717 === field_6687) {
            if (field_6665!.method_3471() < 2) {
                return;
            }
            var2 = field_6665!.method_3472(2) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6722 = var2.method_112();
            field_6717 = field_6688;
        }
        if (field_6717 === field_6688) {
            if (field_6665!.method_3471() < field_6722) {
                return;
            }
            var2 = field_6665!.method_3472(field_6722) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            var2.method_186(field_6667, 0, field_6722);
            const var11 = var2.method_111(true);
            JavascriptFunction.method_2879(JavascriptFunction.field_3375, [var11]);
            field_6717 = field_6689;
        }
        if (field_6717 === field_6689) {
            if (field_6665!.method_3471() < 1) {
                return;
            }
            var2 = field_6665!.method_3472(1) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            if (var2.g1() === 1) {
                field_6717 = field_6690;
            }
        }
        if (field_6717 === field_6690) {
            if (field_6665!.method_3471() < 16) {
                return;
            }
            var2 = field_6665!.method_3472(16) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            var2.method_186(field_6667, 0, 16);
            field_6721 = var2.method_114();
            field_6723 = var2.method_114();
            if (field_6721.high < 0) {
                field_6717 = field_6683;
                method_5241(LoginReply.field_3789);
                method_5242();
                return;
            }
            field_6717 = field_6691;
        }
        if (field_6717 === field_6691) {
            field_6665!.method_3477();

            if (field_6664 == field_6663) {
                if (!method_5247()) {
                    return;
                }
                if (field_6719) {
                    var3 = LoginProt.field_3375;
                } else {
                    var3 = LoginProt.field_4098;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_2390, var3.field_2391, undefined);
                var1.packet.method_151(0);
                const var12 = var1.packet.getPos();

                if (!field_6719) {
                    var1.packet.method_153(GameShell.method_1202());
                    var1.packet.method_153(GameShell.method_1203());
                    var1.packet.method_149(field_6681 ? 1 : 0);
                    var4 = var1.packet.getPos();
                    const var13: Packet = method_5244();

                    var1.packet.pArrayBuffer(var13.getData(), 0, var13.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_149(field_6721.high === -1 ? 1 : 0);
                    if (field_6721.high === -1) {
                        var1.packet.method_159(field_6668);
                    } else {
                        var1.packet.method_154(field_6721);
                    }
                } else {
                    var4 = var12;
                }
                var1.packet.method_149(field_6661.field_2904.method_3933() ? 3 : 2);
                (var1 as typeof var1 & { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(
                    field_6661.field_261.getCanvasWidth()
                );
                (var1 as typeof var1 & { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(
                    field_6661.field_261.getCanvasHeight()
                );
                (var1 as typeof var1 & { packet: { method_149: (arg0: unknown) => void } }).packet.method_149(
                    (
                        field_6661.method_1704() as ({ field_1410: { getValue: () => unknown } } | { encode$0: () => unknown }) & {
                            field_1410: { getValue: () => unknown };
                        }
                    ).field_1410.getValue()
                );
                field_6661.method_3934().method_3935(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_151: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_153: (arg0: unknown) => unknown;
                                method_149: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_159: (arg0: unknown) => unknown;
                                method_154: (arg0: unknown) => unknown;
                                method_185: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var14 = field_6661.clientParameters.field_2601.value;
                if (var14 === undefined) {
                    var14 = '';
                }
                var1.packet.method_159(var14);
                var1.packet.method_153(field_6661.clientParameters.field_2598.value);
                const var15: Packet = (
                    field_6661.method_1704() as ({ field_1410: { getValue: () => unknown } } | { encode$0: () => unknown }) & {
                        encode$0: () => Packet;
                    }
                ).encode$0() as Packet;
                var1.packet.method_149(var15.getPos());

                var1.packet.pArrayBuffer(var15.getData(), 0, var15.getPos());
                field_6661.field_2904.method_2346(true);
                const var16: Packet = field_6661.method_3936().serialize() as Packet;

                var1.packet.pArrayBuffer(var16.getData(), 0, var16.getPos());
                var1.packet.method_153(DelayedStateChange.method_3926());
                (var1 as typeof var1 & { packet: { method_154: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_154({
                    low: field_6661.clientParameters.field_2608.value,
                    high: field_6661.clientParameters.field_2609.value
                });
                (var1 as typeof var1 & { packet: { method_154: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_154({
                    low: field_6661.clientParameters.field_2610.value,
                    high: field_6661.clientParameters.field_2611.value
                });
                let var17 = field_6661.clientParameters.field_2621.value;
                if (var17 === undefined) {
                    var17 = '';
                }
                var1.packet.method_159(var17);
                const var18 = field_6661.clientParameters.field_2612.value;
                var1.packet.method_149(var18 === undefined ? 0 : 1);
                if (var18 !== undefined) {
                    (var1 as typeof var1 & { packet: { method_159: (arg0: {} | null) => void } }).packet.method_159(var18);
                }
                var1.packet.method_149(1);
                var1.packet.method_149(field_6661.clientParameters.field_2616.value ? 1 : 0);
                (var1 as typeof var1 & { packet: { method_149: (arg0: unknown) => void } }).packet.method_149(field_6661.method_3506());
                (var1 as typeof var1 & { packet: { method_153: (arg0: unknown) => void } }).packet.method_153(
                    field_6661.clientParameters.field_2617.value
                );
                (var1 as typeof var1 & { packet: { method_159: (arg0: unknown) => void } }).packet.method_159(
                    field_6661.clientParameters.field_2618.value
                );
                const var19 = field_6661.field_3697.method_2883();
                const var20 = field_6661.field_3697.method_2889() as {
                    // 854 obf: bootstrap._oqb
                    getWorldID: () => unknown;
                };
                var1.packet.method_149(
                    var20 === null || var20.getWorldID() !== (var19 as typeof var19 & { getWorldID: () => unknown }).getWorldID() ? 1 : 0
                );
                const var21 = field_6661.field_3697.method_2882();
                (var1 as typeof var1 & { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(
                    var21 === null ? -1 : (var21 as typeof var21 & { getWorldID: () => unknown }).getWorldID()
                );
                method_5248(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 854 obf: bootstrap._jdn
                                method_153: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_185: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_185(field_6667, var4, var1.packet.getPos());
                const var22 = var1.packet.getPos() - var12;
                var1.packet.setPos(1);
                var1.packet.method_151(var22);
                var1.packet.setPos(3 + var22);
            } else {
                if (!method_5247()) {
                    return;
                }
                if (field_6719) {
                    var3 = LoginProt.field_3375;
                } else {
                    var3 = LoginProt.field_4099;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_2390, var3.field_2391, undefined);
                var1.packet.method_151(0);
                const var23 = var1.packet.getPos();

                if (!field_6719) {
                    var1.packet.method_153(GameShell.method_1202());
                    var1.packet.method_153(GameShell.method_1203());
                    var4 = var1.packet.getPos();
                    const var24: Packet = method_5244();

                    var1.packet.pArrayBuffer(var24.getData(), 0, var24.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_149(field_6721.high === -1 ? 1 : 0);
                    if (field_6721.high === -1) {
                        var1.packet.method_159(field_6668);
                    } else {
                        var1.packet.method_154(field_6721);
                    }
                } else {
                    var4 = var23;
                }
                var1.packet.method_149(field_6661.clientParameters.field_2586.value.id);
                var1.packet.method_149(field_6661.clientParameters.field_2597.value.id);
                {
                    var1.packet.method_149(field_6661.field_2904.method_3933() ? 3 : 2);
                    (var1 as typeof var1 & { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(
                        field_6661.field_261.getCanvasWidth()
                    );
                    (var1 as typeof var1 & { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(
                        field_6661.field_261.getCanvasHeight()
                    );
                    (var1 as typeof var1 & { packet: { method_149: (arg0: unknown) => void } }).packet.method_149(
                        (
                            field_6661.method_1704() as ({ field_1410: { getValue: () => unknown } } | { encode$0: () => unknown }) & {
                                field_1410: { getValue: () => unknown };
                            }
                        ).field_1410.getValue()
                    );
                }
                field_6661.method_3934().method_3935(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_151: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_153: (arg0: unknown) => unknown;
                                method_149: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_159: (arg0: unknown) => unknown;
                                method_154: (arg0: unknown) => unknown;
                                method_185: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var25 = field_6661.clientParameters.field_2601.value;
                if (var25 === undefined) {
                    var25 = '';
                }
                var1.packet.method_159(var25);
                const var26: Packet = (
                    field_6661.method_1704() as ({ field_1410: { getValue: () => unknown } } | { encode$0: () => unknown }) & {
                        encode$0: () => Packet;
                    }
                ).encode$0() as Packet;
                var1.packet.method_149(var26.getPos());

                var1.packet.pArrayBuffer(var26.getData(), 0, var26.getPos());
                field_6661.field_2904.method_2346(true);
                const var27: Packet = field_6661.method_3936().serialize() as Packet;

                var1.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
                var1.packet.method_153(DelayedStateChange.method_3926());
                let var28 = field_6661.clientParameters.field_2621.value;
                if (var28 === undefined) {
                    var28 = '';
                }
                var1.packet.method_159(var28);
                var1.packet.method_153(field_6661.clientParameters.field_2598.value);
                (var1 as typeof var1 & { packet: { method_153: (arg0: unknown) => void } }).packet.method_153(
                    field_6661.clientParameters.field_2617.value
                );
                (var1 as typeof var1 & { packet: { method_159: (arg0: unknown) => void } }).packet.method_159(
                    field_6661.clientParameters.field_2618.value
                );
                (var1 as typeof var1 & { packet: { method_149: (arg0: unknown) => void } }).packet.method_149(field_6661.method_3506());
                method_5248(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 854 obf: bootstrap._jdn
                                method_153: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_185: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_185(field_6667, var4, var1.packet.getPos());
                const var29 = var1.packet.getPos() - var23;
                var1.packet.setPos(1);
                var1.packet.method_151(var29);
                var1.packet.setPos(3 + var29);
            }
            field_6665!.method_2436(
                var1 as typeof var1 & {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6665!.method_3476();
            const var30 = (Isaac as ((arg0: { field_4053: number[] | null }) => Isaac) & typeof Isaac)({
                field_4053: field_6667
            });
            for (let var31 = 0; var31 < 4; var31++) {
                field_6667![var31] += 50;
            }
            const var32 = (Isaac as ((arg0: { field_4053: number[] | null }) => Isaac) & typeof Isaac)({
                field_4053: field_6667
            });
            field_6665!.method_3469(var30, var32);
            field_6667 = null;
            field_6717 = field_6692;
        }
        if (field_6717 === field_6692) {
            if (field_6665!.method_3471() < 1) {
                return;
            }
            var2 = field_6665!.method_3472(1) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6731 = var2.g1();
            field_6717 = field_6695;
        }
        if (field_6717 === field_6695) {
            if (field_6731 === LoginReply.field_3775) {
                field_6717 = field_6698;
            } else if (field_6731 === LoginReply.field_3755) {
                field_6717 = field_6696;
                method_5241(field_6731);
                return;
            } else if (field_6731 === LoginReply.field_3806) {
                field_6677 = field_6731;
                field_6717 = field_6711;
            } else if (field_6731 === LoginReply.field_3756) {
                if (field_6664 === field_6663) {
                    if (field_6661.getMainState() === ClientState.field_3412) {
                        field_6661.method_2985(ClientState.field_3413);
                    }
                    field_6717 = field_6714;
                } else {
                    field_6717 = field_6703;
                }
            } else if (field_6731 === LoginReply.field_3769) {
                field_6665!.field_4104 = -2;
                field_6717 = field_6709;
            } else if (field_6731 === LoginReply.field_3777 && field_6674 < field_6682 - 1) {
                field_6673 = 0;
                field_6674++;
                field_6717 = field_6684;
                field_6665!.method_3474();
                return;
            } else if (field_6731 === LoginReply.field_3796) {
                field_6717 = field_6710;
                method_5241(field_6731);
                return;
            } else if (field_6664 === field_6662 && field_6731 === LoginReply.field_3803 && field_6661.getMainState() !== ClientState.field_3411) {
                if (field_6735 !== LoginReply.field_3806) {
                    method_5241(field_6731);
                }
                return;
            } else if (field_6666 && !field_6719 && field_6720 != -1 && field_6731 === LoginReply.field_3789) {
                field_6719 = true;
                field_6673 = 0;
                field_6717 = field_6684;
                field_6665!.method_3474();
                return;
            } else {
                field_6717 = field_6683;
                method_5241(field_6731);
                field_6665!.method_3474();
                method_5242();
                return;
            }
        }
        if (field_6717 === field_6697) {
            field_6665!.method_3477();
            var1 = field_6665!.method_2435(LoginProt.field_4100) as {
                // 854 obf: bootstrap._efe
                packet: Packet;
            };
            field_6665!.method_2436(
                var1 as typeof var1 & {
                    packet: {
                        method_151: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_153: (arg0: unknown) => void;
                        method_149: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_159: (arg0: unknown) => void;
                        method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6665!.method_3476();
            field_6717 = field_6692;
            return;
        }
        if (field_6717 === field_6698) {
            if (field_6665!.method_3471() < 1) {
                return;
            }
            var2 = field_6665!.method_3472(1) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            const var33 = var2.g1();
            field_6726 = var33 * GameShell.field_1329;
            field_6717 = field_6683;
            method_5241(LoginReply.field_3775);
            field_6665!.method_3474();
            method_5242();
            return;
        }
        if (field_6717 === field_6710) {
            if (field_6665!.method_3471() < 2) {
                return;
            }
            var2 = field_6665!.method_3472(2) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6729 = var2.method_112();
            field_6717 = field_6692;
            return;
        }
        if (field_6717 === field_6713) {
            if (field_6665!.method_3471() < 4) {
                return;
            }
            var2 = field_6665!.method_3472(4) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6679 = var2.g4();
            var2.setPos(0);
            field_6717 = field_6683;
            method_5241(LoginReply.field_3807);
            field_6665!.method_3474();
            method_5242();
            return;
        }
        if (field_6717 === field_6708) {
            if (field_6677 === LoginReply.field_3783) {
                if (field_6665!.method_3471() < 1) {
                    return;
                }
                var2 = field_6665!.method_3472(1) as {
                    // 854 obf: bootstrap._jef
                    g1: () => number;

                    // 854 obf: bootstrap._jeh
                    method_112: () => number;

                    // 854 obf: bootstrap._jgg
                    method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jfj
                    method_111: (arg0?: boolean) => string;

                    // 854 obf: bootstrap._jet
                    method_114: () => Int64Parts;

                    // 854 obf: bootstrap._jen
                    g4: () => number;

                    // 854 obf: bootstrap._jda
                    setPos: (arg0: number) => void;

                    // 854 obf: bootstrap._jfm
                    method_176: (arg0: unknown) => string;

                    // 854 obf: bootstrap._jfo
                    method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jdc
                    getPos: () => number;

                    // 854 obf: bootstrap._jel
                    method_164: () => number;

                    // 854 obf: bootstrap._jer
                    method_166: () => number;

                    // 854 obf: bootstrap._jeg
                    method_113: () => number;

                    // 854 obf: bootstrap._jep
                    method_165: () => number;

                    // 854 obf: bootstrap._jfq
                    method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jeo
                    g4s: () => number;
                };
                field_6728 = var2.g1();
            } else if (field_6677 === LoginReply.field_3799) {
                if (field_6665!.method_3471() < 3) {
                    return;
                }
                var2 = field_6665!.method_3472(3) as {
                    // 854 obf: bootstrap._jef
                    g1: () => number;

                    // 854 obf: bootstrap._jeh
                    method_112: () => number;

                    // 854 obf: bootstrap._jgg
                    method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jfj
                    method_111: (arg0?: boolean) => string;

                    // 854 obf: bootstrap._jet
                    method_114: () => Int64Parts;

                    // 854 obf: bootstrap._jen
                    g4: () => number;

                    // 854 obf: bootstrap._jda
                    setPos: (arg0: number) => void;

                    // 854 obf: bootstrap._jfm
                    method_176: (arg0: unknown) => string;

                    // 854 obf: bootstrap._jfo
                    method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jdc
                    getPos: () => number;

                    // 854 obf: bootstrap._jel
                    method_164: () => number;

                    // 854 obf: bootstrap._jer
                    method_166: () => number;

                    // 854 obf: bootstrap._jeg
                    method_113: () => number;

                    // 854 obf: bootstrap._jep
                    method_165: () => number;

                    // 854 obf: bootstrap._jfq
                    method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jeo
                    g4s: () => number;
                };
                field_6728 = var2.g1();
                field_6727 = var2.method_112();
            } else {
                {
                    throw new Error();
                }
            }

            field_6717 = field_6683;
            method_5241(field_6677);
            field_6665!.method_3474();
            method_5242();
            if (field_6661.getMainState() === ClientState.field_3397) {
                field_6661.field_3393.method_3450(true);
                field_6725 = field_6677;
            }
            return;
        }
        if (field_6717 === field_6711) {
            if (field_6665!.method_3471() < 2) {
                return;
            }
            var2 = field_6665!.method_3472(2) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6676 = var2.method_112();
            field_6717 = field_6712;
            return;
        }
        if (field_6717 === field_6712) {
            if (field_6665!.method_3471() < field_6676) {
                return;
            }
            var2 = field_6665!.method_3472(field_6676) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            const var34 = var2.method_176(field_6676);
            try {
                (window as typeof window & { openjs: (url: string) => void }).openjs(var34);
            } catch ($ex) {}
            method_5241(field_6677);
            if (field_6664 === field_6662 && field_6661.getMainState() !== ClientState.field_3411) {
                field_6717 = field_6692;
            } else {
                field_6717 = field_6683;
                field_6665!.method_3474();
                method_5242();
            }
            return;
        }
        if (field_6717 === field_6714) {
            if (field_6665!.method_3471() < 2) {
                return;
            }
            var2 = field_6665!.method_3472(2) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6665!.field_4104 = var2.method_112();
            field_6717 = field_6715;
        }
        if (field_6717 === field_6715) {
            if (field_6665!.method_3471() < field_6665!.field_4104) {
                return;
            }
            var2 = field_6665!.method_3472(field_6665!.field_4104) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6734 = Packet(field_6665!.field_4104);
            var2.method_177(field_6734.getData(), 0, field_6665!.field_4104);
            field_6717 = field_6716;
        }
        if (field_6717 === field_6716) {
            field_6734!.setPos(0);
            const var35 = field_6734!.g1() === 1;
            const var36 = field_6661.field_1662.method_2964();
            const var37 = field_6661.field_2329.method_2993().method_2968();
            while (field_6734!.getPos() < field_6734!.getSize()) {
                const var38 = var36.method_2813(field_6734);
                if (var38 === null) {
                    return;
                }
                const var39 = var36.list(var38.id);
                (var37.setVarValue as (arg0: unknown, arg1: unknown) => void)(var39, var38.value);
            }
            field_6734 = undefined;
            if (var35) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_4100.field_2390,
                    LoginProt.field_4100.field_2391,
                    undefined
                );
                field_6665!.method_2436(
                    var1 as typeof var1 & {
                        packet: {
                            method_151: (arg0: unknown) => void;
                            getPos: () => unknown;
                            method_153: (arg0: unknown) => void;
                            method_149: (arg0: unknown) => void;
                            pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                            setPos: (arg0: number) => void;
                            method_159: (arg0: unknown) => void;
                            method_154: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                            method_185: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        };
                    }
                );
                field_6665!.method_3476();
                field_6717 = field_6699;
            } else {
                field_6717 = field_6714;
                return;
            }
        }
        if (field_6717 === field_6699) {
            if (field_6665!.method_3471() < 1) {
                return;
            }
            var2 = field_6665!.method_3472(1) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6732 = var2.g1();
            field_6717 = field_6702;
        }
        if (field_6717 === field_6702) {
            if (field_6732 === LoginReply.field_3783 || field_6732 === LoginReply.field_3799) {
                field_6677 = field_6732;
                field_6717 = field_6708;
            } else if (field_6732 !== LoginReply.field_3756) {
                field_6717 = field_6683;
                method_5241(field_6732);
                field_6665!.method_3474();
                method_5242();
                if (field_6661.getMainState() === ClientState.field_3397) {
                    method_5238(true);
                    field_6725 = field_6732;
                }
                return;
            } else {
                field_6717 = field_6703;
            }
        }
        if (field_6717 === field_6703) {
            if (field_6665!.method_3471() < 1) {
                return;
            }
            var2 = field_6665!.method_3472(1) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6675 = var2.g1();
            field_6717 = field_6704;
            return;
        }
        if (field_6717 === field_6709) {
            if (field_6665!.field_4104 === -2) {
                if (field_6665!.method_3471() < 2) {
                    return;
                }
                var2 = field_6665!.method_3472(2) as {
                    // 854 obf: bootstrap._jef
                    g1: () => number;

                    // 854 obf: bootstrap._jeh
                    method_112: () => number;

                    // 854 obf: bootstrap._jgg
                    method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jfj
                    method_111: (arg0?: boolean) => string;

                    // 854 obf: bootstrap._jet
                    method_114: () => Int64Parts;

                    // 854 obf: bootstrap._jen
                    g4: () => number;

                    // 854 obf: bootstrap._jda
                    setPos: (arg0: number) => void;

                    // 854 obf: bootstrap._jfm
                    method_176: (arg0: unknown) => string;

                    // 854 obf: bootstrap._jfo
                    method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jdc
                    getPos: () => number;

                    // 854 obf: bootstrap._jel
                    method_164: () => number;

                    // 854 obf: bootstrap._jer
                    method_166: () => number;

                    // 854 obf: bootstrap._jeg
                    method_113: () => number;

                    // 854 obf: bootstrap._jep
                    method_165: () => number;

                    // 854 obf: bootstrap._jfq
                    method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 854 obf: bootstrap._jeo
                    g4s: () => number;
                };
                var2.setPos(0);
                field_6665!.field_4104 = var2.method_112();
            }
            if (field_6665!.method_3471() < field_6665!.field_4104) {
                return;
            }
            var2 = field_6665!.method_3472(field_6665!.field_4104) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6717 = field_6683;
            method_5241(LoginReply.field_3769);
            field_6681 = false;
            field_6661.method_2985(ClientState.field_3411);
            field_6661.method_2311().method_3870(true);
            var2.setPos(0);
            field_6661.field_2342.method_3454(
                var2 as {
                    g1: () => number;
                    method_112: () => unknown;
                    method_186: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_111: (arg0?: boolean) => unknown;
                    method_114: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_176: (arg0: unknown) => unknown;
                    method_177: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_164: () => unknown;
                    method_166: () => number;
                    method_113: () => unknown;
                    method_165: () => number;
                    method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                field_6665!.field_4104
            );
            if (var2.getPos() !== field_6665!.field_4104) {
                {
                    throw new Error();
                }
            }
            {
                field_6661.field_2582.method_2357().method_3418(field_6661);
            }
            return;
        }
        if (field_6717 === field_6704) {
            if (field_6665!.method_3471() < field_6675) {
                return;
            }
            var2 = field_6665!.method_3472(field_6675) as {
                // 854 obf: bootstrap._jef
                g1: () => number;

                // 854 obf: bootstrap._jeh
                method_112: () => number;

                // 854 obf: bootstrap._jgg
                method_186: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jfj
                method_111: (arg0?: boolean) => string;

                // 854 obf: bootstrap._jet
                method_114: () => Int64Parts;

                // 854 obf: bootstrap._jen
                g4: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jfm
                method_176: (arg0: unknown) => string;

                // 854 obf: bootstrap._jfo
                method_177: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jel
                method_164: () => number;

                // 854 obf: bootstrap._jer
                method_166: () => number;

                // 854 obf: bootstrap._jeg
                method_113: () => number;

                // 854 obf: bootstrap._jep
                method_165: () => number;

                // 854 obf: bootstrap._jfq
                method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 854 obf: bootstrap._jeo
                g4s: () => number;
            };
            const var40 = (
                UserDetails as ((arg0: {
                    field_2833: {
                        // 854 obf: bootstrap._clx
                        field_3697: {
                            method_2904: () => unknown;
                            method_2902: () => void;
                            method_2883: () =>
                                | { method_2289: () => unknown }
                                | { method_2296: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_1494: (arg0: unknown) => unknown };
                            method_2882: () =>
                                { method_2289: () => unknown } | { method_2296: () => unknown } | { getWorldID: () => number };
                            method_2889: () => unknown;
                            method_2888: (arg0: {
                                // 854 obf: bootstrap._oqb
                                getWorldID: () => unknown;
                            }) => void;
                            method_2885: () => unknown;
                            method_2895: () => void;
                        };
                        // 854 obf: bootstrap._cmn
                        field_3052: { method_2918: () => void; getLobbyConnection: () => unknown; getWorldConnection: () => unknown };

                        // 854 obf: bootstrap._ckp
                        method_2985: (arg0: number) => void;
                        // 854 obf: bootstrap._cmd
                        field_3417: typeof AccountCreationManager;

                        // 854 obf: bootstrap._ckn
                        getMainState: () => number;
                        // 854 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_2597: { value: { id: number } };
                            field_2598: { value: number };
                            field_2586: { value: { id: number } };
                            field_2601: { value: string };
                            field_2608: { value: unknown };
                            field_2609: { value: unknown };
                            field_2610: { value: unknown };
                            field_2611: { value: unknown };
                            field_2621: { value: string };
                            field_2612: { value: unknown };
                            field_2616: { value: unknown };
                            field_2617: { value: unknown };
                            field_2618: { value: unknown };
                            field_2615: { value: unknown };
                            field_2584: { value: unknown };
                        };
                        // 854 obf: bootstrap._cou
                        field_2904: typeof ClientWatch;
                        // 854 obf: bootstrap._bi
                        field_261: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 854 obf: bootstrap._cld
                        method_1704: () => { field_1410: { getValue: () => unknown } } | { encode$0: () => unknown };

                        // 854 obf: bootstrap._ckk
                        method_3934: () => {
                            method_3935: (arg0: {
                                method_151: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_153: (arg0: unknown) => unknown;
                                method_149: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_159: (arg0: unknown) => unknown;
                                method_154: (arg0: unknown) => unknown;
                                method_185: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 854 obf: bootstrap._clf
                        method_3936: () => { serialize: () => unknown };

                        // 854 obf: bootstrap._ckm
                        method_3506: () => unknown;
                        // 854 obf: bootstrap._civ
                        field_3393: { method_3450: (arg0: boolean) => void };
                        // 854 obf: bootstrap._iv
                        field_1662: {
                            method_2964: () => {
                                method_2813: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 854 obf: bootstrap._bwz
                        field_2329: { method_2993: () => { method_2968: () => { setVarValue: unknown } }; method_2107: () => number };

                        // 854 obf: bootstrap._ckq
                        method_2311: () => { method_3870: (arg0: boolean) => void };
                        // 854 obf: bootstrap._cns
                        field_2342: {
                            method_3454: (
                                arg0: {
                                    g1: () => number;
                                    method_112: () => unknown;
                                    method_186: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_111: (arg0?: boolean) => unknown;
                                    method_114: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_176: (arg0: unknown) => unknown;
                                    method_177: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_164: () => unknown;
                                    method_166: () => number;
                                    method_113: () => unknown;
                                    method_165: () => number;
                                    method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 854 obf: bootstrap._coq
                        field_2582: typeof MainLogicManager;

                        // 854 obf: bootstrap._ckr
                        method_3937: (arg0: {
                            method_3898: (arg0: number) => void;
                            method_3899: (arg0: number) => void;
                            method_3900: (arg0: boolean) => void;
                            method_3903: (arg0: boolean) => void;
                            method_3905: (arg0: boolean) => void;
                            method_3914: (arg0: unknown) => void;
                            method_3909: (arg0: boolean) => void;
                            method_3901: (arg0: unknown) => void;
                            method_3922: (arg0: number) => void;
                            method_3921: (arg0: unknown) => void;
                            method_3911: (arg0: Int64Parts) => void;
                            method_3910: (arg0: boolean) => void;
                            method_3462: (arg0: number) => void;
                            method_3464: (arg0: number) => void;
                            method_3906: (arg0: unknown) => void;
                            method_3907: (arg0: unknown) => void;
                            method_3917: (arg0: unknown) => void;
                            method_3918: (arg0: number) => void;
                            method_3908: (arg0: number) => void;
                            method_3912: (arg0: unknown) => void;
                            method_3913: (arg0: unknown) => void;
                            method_3902: (arg0: boolean) => void;
                            method_2789: (arg0: unknown) => void;
                            method_3920: (arg0: number) => void;
                            method_3919: (arg0: number) => void;
                            method_2912: () => number;
                            method_2334: () => boolean;
                            method_3904: () => unknown;
                            method_3311: () => boolean;
                        }) => void;

                        // 854 obf: bootstrap._clb
                        method_3938: (arg0: { method_3930: (arg0: boolean) => void; method_3931: (arg0: boolean) => void }) => void;
                        // 854 obf: bootstrap._cmr
                        field_2900: typeof ChatHistory;
                        // 854 obf: bootstrap._cnd
                        field_3341: typeof FriendChatManager;
                        // 854 obf: bootstrap._cmw
                        field_2902: typeof ClanManager;
                        // 854 obf: bootstrap._cna
                        field_2903: typeof PlayerGroupManager;
                        // 854 obf: bootstrap._bj
                        js5ResourceProvider: { method_403: (arg0: unknown) => unknown };
                    };
                }) => UserDetails) &
                    typeof UserDetails
            )({
                field_2833: field_6661
            });
            (field_6661.method_3937 as ((arg0: typeof var40) => void) & typeof field_6661.method_3937)(var40);
            const var41 = (
                class_34 as ((arg0: {
                    field_2833: {
                        // 854 obf: bootstrap._clx
                        field_3697: {
                            method_2904: () => unknown;
                            method_2902: () => void;
                            method_2883: () =>
                                | { method_2289: () => unknown }
                                | { method_2296: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_1494: (arg0: unknown) => unknown };
                            method_2882: () =>
                                { method_2289: () => unknown } | { method_2296: () => unknown } | { getWorldID: () => number };
                            method_2889: () => unknown;
                            method_2888: (arg0: {
                                // 854 obf: bootstrap._oqb
                                getWorldID: () => unknown;
                            }) => void;
                            method_2885: () => unknown;
                            method_2895: () => void;
                        };
                        // 854 obf: bootstrap._cmn
                        field_3052: { method_2918: () => void; getLobbyConnection: () => unknown; getWorldConnection: () => unknown };

                        // 854 obf: bootstrap._ckp
                        method_2985: (arg0: number) => void;
                        // 854 obf: bootstrap._cmd
                        field_3417: typeof AccountCreationManager;

                        // 854 obf: bootstrap._ckn
                        getMainState: () => number;
                        // 854 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_2597: { value: { id: number } };
                            field_2598: { value: number };
                            field_2586: { value: { id: number } };
                            field_2601: { value: string };
                            field_2608: { value: unknown };
                            field_2609: { value: unknown };
                            field_2610: { value: unknown };
                            field_2611: { value: unknown };
                            field_2621: { value: string };
                            field_2612: { value: unknown };
                            field_2616: { value: unknown };
                            field_2617: { value: unknown };
                            field_2618: { value: unknown };
                            field_2615: { value: unknown };
                            field_2584: { value: unknown };
                        };
                        // 854 obf: bootstrap._cou
                        field_2904: typeof ClientWatch;
                        // 854 obf: bootstrap._bi
                        field_261: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 854 obf: bootstrap._cld
                        method_1704: () => { field_1410: { getValue: () => unknown } } | { encode$0: () => unknown };

                        // 854 obf: bootstrap._ckk
                        method_3934: () => {
                            method_3935: (arg0: {
                                method_151: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_153: (arg0: unknown) => unknown;
                                method_149: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_159: (arg0: unknown) => unknown;
                                method_154: (arg0: unknown) => unknown;
                                method_185: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 854 obf: bootstrap._clf
                        method_3936: () => { serialize: () => unknown };

                        // 854 obf: bootstrap._ckm
                        method_3506: () => unknown;
                        // 854 obf: bootstrap._civ
                        field_3393: { method_3450: (arg0: boolean) => void };
                        // 854 obf: bootstrap._iv
                        field_1662: {
                            method_2964: () => {
                                method_2813: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 854 obf: bootstrap._bwz
                        field_2329: { method_2993: () => { method_2968: () => { setVarValue: unknown } }; method_2107: () => number };

                        // 854 obf: bootstrap._ckq
                        method_2311: () => { method_3870: (arg0: boolean) => void };
                        // 854 obf: bootstrap._cns
                        field_2342: {
                            method_3454: (
                                arg0: {
                                    g1: () => number;
                                    method_112: () => unknown;
                                    method_186: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_111: (arg0?: boolean) => unknown;
                                    method_114: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_176: (arg0: unknown) => unknown;
                                    method_177: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_164: () => unknown;
                                    method_166: () => number;
                                    method_113: () => unknown;
                                    method_165: () => number;
                                    method_178: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 854 obf: bootstrap._coq
                        field_2582: typeof MainLogicManager;

                        // 854 obf: bootstrap._ckr
                        method_3937: (arg0: {
                            method_3898: (arg0: number) => void;
                            method_3899: (arg0: number) => void;
                            method_3900: (arg0: boolean) => void;
                            method_3903: (arg0: boolean) => void;
                            method_3905: (arg0: boolean) => void;
                            method_3914: (arg0: unknown) => void;
                            method_3909: (arg0: boolean) => void;
                            method_3901: (arg0: unknown) => void;
                            method_3922: (arg0: number) => void;
                            method_3921: (arg0: unknown) => void;
                            method_3911: (arg0: Int64Parts) => void;
                            method_3910: (arg0: boolean) => void;
                            method_3462: (arg0: number) => void;
                            method_3464: (arg0: number) => void;
                            method_3906: (arg0: unknown) => void;
                            method_3907: (arg0: unknown) => void;
                            method_3917: (arg0: unknown) => void;
                            method_3918: (arg0: number) => void;
                            method_3908: (arg0: number) => void;
                            method_3912: (arg0: unknown) => void;
                            method_3913: (arg0: unknown) => void;
                            method_3902: (arg0: boolean) => void;
                            method_2789: (arg0: unknown) => void;
                            method_3920: (arg0: number) => void;
                            method_3919: (arg0: number) => void;
                            method_2912: () => number;
                            method_2334: () => boolean;
                            method_3904: () => unknown;
                            method_3311: () => boolean;
                        }) => void;

                        // 854 obf: bootstrap._clb
                        method_3938: (arg0: { method_3930: (arg0: boolean) => void; method_3931: (arg0: boolean) => void }) => void;
                        // 854 obf: bootstrap._cmr
                        field_2900: typeof ChatHistory;
                        // 854 obf: bootstrap._cnd
                        field_3341: typeof FriendChatManager;
                        // 854 obf: bootstrap._cmw
                        field_2902: typeof ClanManager;
                        // 854 obf: bootstrap._cna
                        field_2903: typeof PlayerGroupManager;
                        // 854 obf: bootstrap._bj
                        js5ResourceProvider: { method_403: (arg0: unknown) => unknown };
                    };
                }) => class_34) &
                    typeof class_34
            )({
                field_2833: field_6661
            });
            if (field_6664 === field_6663) {
                method_5246(var2);
                var40.method_3898(var2.g1());
                var40.method_3899(var2.g1());
                var40.method_3900(var2.g1() === 1);
                var40.method_3903(var2.g1() === 1);
                var40.method_3905(var2.g1() === 1);
                var41.method_3930(var2.g1() === 1);
                var40.method_3914(var2.method_112());
                var40.method_3909(var2.g1() === 1);
                var40.method_3901(var2.method_164());
                var41.method_3931(var2.g1() === 1);
                field_6661.clientParameters.field_2615.value = var2.method_111();
                var40.method_3922(var2.method_166() - Date.now());
            } else {
                method_5246(var2);
                var40.method_3898(var2.g1());
                var40.method_3899(var2.g1());
                var40.method_3900(var2.g1() === 1);
                var40.method_3901(var2.method_164());
                var40.method_3921(var2.method_113());
                var40.method_3903(var2.g1() === 1);
                var40.method_3905(var2.g1() === 1);
                const var42 = var2.method_114();
                var40.method_3911(var42);
                var40.method_3922(timeUntilExpiry(var42, Date.now()) - var2.method_165());
                const var43 = var2.g1();
                var40.method_3909((var43 & 1) != 0);
                var40.method_3910((var43 & 2) != 0);
                var40.method_3462(var2.g4());
                var40.method_3464(var2.g4());
                var40.method_3906(var2.method_112());
                var40.method_3907(var2.method_112());
                var40.method_3917(var2.method_112());
                var40.method_3918(var2.g4());
                var40.method_3908(var2.g1());
                var40.method_3912(var2.method_112());
                var40.method_3913(var2.method_112());
                var40.method_3902(var2.g1() === 1);
                var40.method_2789(var2.method_111(true));
                var40.method_3920(var2.g1());
                var40.method_3919(var2.g4());
                let var44 = var2.method_112();
                if (var44 === 65535) {
                    var44 = -1;
                }
                const var45 = var2.method_111(true);
                const var46 = var2.method_112();
                const var47 = var2.method_112();
                const var48 = field_6661.clientParameters.field_2584.value;
                const var49: {
                    // 854 obf: bootstrap._oqb
                    getWorldID: () => number;
                } = new WorldLobbyData({
                    worldId: var44,
                    field_2721: var45,
                    field_2722: var46,
                    field_2723: var47
                });
                field_6661.field_3697.method_2888(var49);
                if (var48 !== ModeWhere.field_1056 && (var48 !== ModeWhere.field_1060 || var40.method_2912() < 2)) {
                    if ((field_6661.field_3697.method_2883() as (| { method_2289: () => unknown } | { method_2296: () => unknown } | { getWorldID: () => unknown } | { method_1494: (arg0: unknown) => unknown }) & { method_1494: (arg0: unknown) => unknown }).method_1494(field_6661.field_3697.method_2885())) {
                        field_6661.field_3697.method_2895();
                    }
                }
            }
            field_6661.method_3938(var41);
            if ((var40.method_2334() && !var40.method_3904()) || var40.method_3311()) {
                try {
                    (globalThis as typeof globalThis & { zap: () => void }).zap();
                } catch ($ex_2) {}
            } else {
                try {
                    (globalThis as typeof globalThis & { unzap: () => void }).unzap();
                } catch ($ex_3) {}
            }
            if (field_6661.clientParameters.field_2584.value === ModeWhere.field_1063) {
                JavascriptFunction.method_2879(JavascriptFunction.field_3367);
            }
            field_6665!.setTimeout(0);
            field_6678 = field_6661.field_2329.method_2107();
            field_6661.field_2900.method_64();
            field_6661.field_3341.method_64();
            field_6661.field_2902.method_64();
            field_6661.field_2903.method_64();
            {
                field_6661.field_2582.method_2360().method_3416(true);
            }
            if (field_6664 === field_6663) {
                field_6717 = field_6683;
                method_5241(LoginReply.field_3756);
                field_6661.method_2985(ClientState.field_3411);
                return;
            } else {
                field_6717 = field_6683;
                method_5241(LoginReply.field_3756);
                field_6661.method_2985(ClientState.field_3397);
                return;
            }
        }
    }
}

// 854 obf: bootstrap.caw.u
method_5243 = () => {
    const var1 = Packet(518);
    field_6667 = new Array<number>(4);
    field_6667[0] = Math.floor(Math.random() * 99999999);
    field_6667[1] = Math.floor(Math.random() * 99999999);
    field_6667[2] = Math.floor(Math.random() * 99999999);
    field_6667[3] = Math.floor(Math.random() * 99999999);
    var1.method_149(10);
    var1.method_153(field_6667[0]);
    var1.method_153(field_6667[1]);
    var1.method_153(field_6667[2]);
    var1.method_153(field_6667[3]);
    return var1;
};

// 854 obf: bootstrap.caw.aZ
method_5244 = () => {
    const var1 = method_5243();
    let var2: number;
    if (field_6720 !== -1) {
        var2 = field_6720;
    } else if (field_6721.high === -1) {
        var2 = StringTools.method_991(field_6668);
    } else {
        var2 = field_6721.high;
    }

    field_6672 = var2;
    method_5245(var1, var2);
    var1.method_159(field_6669);
    var1.method_154(field_6723);
    var1.method_154(field_6724);
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return var1;
};

// 854 obf: bootstrap.caw.ab
method_5245 = (arg0: Packet, arg1: number): void => {
    let var1: number | undefined = undefined;

    let var2: number;
    const var3 = LocalStoragePath.method_258('totp');
    if (field_6670 !== undefined && field_6670.length === 6) {
        if (field_6671) {
            var2 = LoginState.field_3666;
        } else {
            var2 = LoginState.field_3668;
        }
    } else if (localStorage[var3 + '' + arg1] !== undefined) {
        var2 = LoginState.field_3665;
    } else {
        var2 = LoginState.field_3667;
    }

    arg0.method_149(var2);
    const selector = var2;
    if (selector === LoginState.field_3665) {
        var1 = parseInt(localStorage[var3 + '' + arg1]);
        arg0.method_153(var1);
    } else if (selector === LoginState.field_3666 || selector === LoginState.field_3668) {
        arg0.method_152(parseInt(field_6670));
        arg0.setPos(arg0.getPos() + 1);
    } else if (selector === LoginState.field_3667) {
        arg0.setPos(arg0.getPos() + 4);
    }
};

// 854 obf: bootstrap.caw.aJ
method_5246 = (arg0): void => {
    const var1 = arg0.g1() === 1;
    if (var1) {
        let var2 = 0;
        const var3 = new ArrayBuffer(4);
        arg0.method_178(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        arg0.pArrayBuffer(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        var2 = arg0.g4s();
        const var4 = LocalStoragePath.method_258('totp');
        localStorage[var4 + '' + field_6672] = var2;
    }
};

// 854 obf: bootstrap.caw.aM
method_5247 = (): boolean => {
    let var1 = true;
    {
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_650) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_651) === null) {
            var1 = false;
        }
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_652) === null) {
        var1 = false;
    }
    {
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_653) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_654) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_655) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.JS5_SPRITES) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_681) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_682) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_683) === null) {
            var1 = false;
        }
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_657) === null) {
        var1 = false;
    }
    {
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_658) === null) {
            var1 = false;
        }
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_660) === null) {
        var1 = false;
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_661) === null) {
        var1 = false;
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_662) === null) {
        var1 = false;
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_663) === null) {
        var1 = false;
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_664) === null) {
        var1 = false;
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_665) === null) {
        var1 = false;
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_666) === null) {
        var1 = false;
    }
    {
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_667) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_670) === null) {
            var1 = false;
        }
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_671) === null) {
            var1 = false;
        }
    }
    if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_672) === null) {
        var1 = false;
    }
    {
        if (field_6661.js5ResourceProvider.method_403(Js5Archive.field_673) === null) {
            var1 = false;
        }
    }
    return var1;
};

// 854 obf: bootstrap.caw.g
method_5248 = (arg0): void => {
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_650) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_651) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_652) as { method_1009: () => unknown }).method_1009());
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_653) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_654) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_655) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(
        true
            ? (
                  field_6661.js5ResourceProvider.method_403(Js5Archive.JS5_SPRITES) as {
                      method_1009: () => unknown;
                  }
              ).method_1009()
            : {}
    );
    arg0.method_153(0);
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_657) as { method_1009: () => unknown }).method_1009());
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_658) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(0);
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_660) as { method_1009: () => unknown }).method_1009());
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_661) as { method_1009: () => unknown }).method_1009());
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_662) as { method_1009: () => unknown }).method_1009());
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_663) as { method_1009: () => unknown }).method_1009());
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_664) as { method_1009: () => unknown }).method_1009());
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_665) as { method_1009: () => unknown }).method_1009());
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_666) as { method_1009: () => unknown }).method_1009());
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_667) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(0);
    arg0.method_153(0);
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_670) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_671) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153((field_6661.js5ResourceProvider.method_403(Js5Archive.field_672) as { method_1009: () => unknown }).method_1009());
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_673) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(0);
    arg0.method_153(0);
    arg0.method_153(0);
    arg0.method_153(0);
    arg0.method_153(0);
    arg0.method_153(0);
    arg0.method_153(0);
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_681) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_682) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(
        true ? (field_6661.js5ResourceProvider.method_403(Js5Archive.field_683) as { method_1009: () => unknown }).method_1009() : {}
    );
    arg0.method_153(0);
    arg0.method_153(0);
    arg0.method_153(0);
};
