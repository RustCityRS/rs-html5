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
import { class_71 } from '../../unidentified/class_71';
import { ClientState } from '../ClientState';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { JavascriptFunction } from '../web/JavascriptFunction';
import { LoginReply } from './LoginReply';
import { LoginState } from './LoginState';
import { UserDetails } from './UserDetails';
import { WorldLobbyData } from './WorldLobbyData';

// 855 obf: bootstrap.bil.z
let method_5255: () => void;
// 855 obf: bootstrap.bil.s
let method_5256: (arg0: boolean) => void;
// 855 obf: bootstrap.bil.an
let method_5257: (arg0: boolean, arg1: string, arg2: boolean) => void;
// 855 obf: bootstrap.bil.a0
let method_5258: (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap._dwj
        method_3124: () => void;

        // 855 obf: bootstrap._dvu
        method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

        // 855 obf: bootstrap._dvx
        method_2383: () => unknown;

        // 855 obf: bootstrap._dwr
        method_3126: () => void;

        // 855 obf: bootstrap._dwn
        method_1156: (arg0: {
            packet: {
                method_178: (arg0: unknown) => void;
                getPos: () => unknown;
                method_188: (arg0: unknown) => void;
                method_179: (arg0: unknown) => void;
                pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                setPos: (arg0: number) => void;
                method_643: (arg0: unknown) => void;
                method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
            };
        }) => void;

        // 855 obf: bootstrap._dwp
        method_3127: () => void;

        // 855 obf: bootstrap._dwa
        method_3128: () => number;

        // 855 obf: bootstrap._dwb
        method_3129: (arg0: number) => unknown;

        // 855 obf: bootstrap._dvv
        method_3130: (arg0: unknown, arg1: unknown) => void;
        // 855 obf: bootstrap._llb
        field_3997: number;

        // 855 obf: bootstrap._dwl
        method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

        // 855 obf: bootstrap.setTimeout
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
// 855 obf: bootstrap.bil.ap
let method_5259: (arg0: number) => void;
// 855 obf: bootstrap.bil.aO
let method_5260: () => void;
// 855 obf: bootstrap.bil.y
let method_5261: () => Packet;
// 855 obf: bootstrap.bil.aZ
let method_5262: () => Packet;
// 855 obf: bootstrap.bil.ac
let method_5263: (arg0: Packet, arg1: number) => void;
// 855 obf: bootstrap.bil.aJ
let method_5264: (arg0: {
    g1: () => number;
    method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    setPos: (arg0: number) => void;
    getPos: () => number;
    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    g4s: () => number;
}) => void;
// 855 obf: bootstrap.bil.aM
let method_5265: () => boolean;
// 855 obf: bootstrap.bil.e
let method_5266: (arg0: {
    // 855 obf: bootstrap._jdn
    method_188: (arg0: unknown) => void;
}) => void;

// 855 mapped synthetic binding
const timeUntilExpiry = (value: Int64Parts, now: number) => +value - now;

// 855 obf: bootstrap.bil.ax
let field_6635: {
    // 855 obf: bootstrap._cle
    field_2463: {
        method_3876: () => unknown;
        method_3877: () => void;
        method_2440: () =>
            | { method_3133: () => unknown }
            | { method_3134: () => unknown }
            | { getWorldID: () => unknown }
            | { method_1781: (arg0: unknown) => unknown };
        method_3132: () => { method_3133: () => unknown } | { method_3134: () => unknown } | { getWorldID: () => number };
        method_3878: () => unknown;
        method_3879: (arg0: {
            // 855 obf: bootstrap._orm
            getWorldID: () => unknown;
        }) => void;
        method_2288: () => unknown;
        method_3806: () => void;
    };
    // 855 obf: bootstrap._clt
    field_1579: { method_3650: () => void; method_3123: () => unknown; method_1155: () => unknown };

    // 855 obf: bootstrap._cjz
    method_3122: (arg0: number) => void;
    // 855 obf: bootstrap._clm
    field_3537: typeof AccountCreationManager;

    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap.clientParameters
    clientParameters: {
        field_1633: { value: { id: number } };
        field_3332: { value: number };
        field_2739: { value: { id: number } };
        field_3641: { value: string };
        field_2770: { value: unknown };
        field_2769: { value: unknown };
        field_2772: { value: unknown };
        field_2771: { value: unknown };
        field_3333: { value: string };
        field_3334: { value: unknown };
        field_3995: { value: unknown };
        field_3996: { value: unknown };
        field_3331: { value: unknown };
        field_2767: { value: unknown };
        field_3326: { value: unknown };
    };
    // 855 obf: bootstrap._cnv
    field_3616: typeof ClientWatch;
    // 855 obf: bootstrap._bi
    field_129: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

    // 855 obf: bootstrap._ckn
    method_1315: () => { field_1904: { getValue: () => unknown } } | { encode$0: () => unknown };

    // 855 obf: bootstrap._cjr
    method_3582: () => {
        method_2912: (arg0: {
            method_178: (arg0: unknown) => unknown;
            getPos: () => unknown;
            method_188: (arg0: unknown) => unknown;
            method_179: (arg0: unknown) => unknown;
            pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            setPos: (arg0: unknown) => unknown;
            method_643: (arg0: unknown) => unknown;
            method_637: (arg0: unknown) => unknown;
            method_672: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        }) => void;
    };

    // 855 obf: bootstrap._cko
    method_3135: () => { serialize: () => unknown };

    // 855 obf: bootstrap._cjv
    method_3758: () => unknown;
    // 855 obf: bootstrap._cie
    field_3329: { method_3620: (arg0: boolean) => void };
    // 855 obf: bootstrap._il
    field_1634: {
        method_3535: () => { method_3639: (arg0: Packet | undefined) => { id: number; value: unknown }; list: (arg0: number) => unknown };
    };
    // 855 obf: bootstrap._bwq
    field_1322: { method_3563: () => { method_3537: () => { setVarValue: unknown } }; method_2287: () => number };

    // 855 obf: bootstrap._cka
    method_1149: () => { method_3051: (arg0: boolean) => void };
    // 855 obf: bootstrap._cmw
    field_1583: {
        method_3627: (
            arg0: {
                g1: () => number;
                method_142: () => unknown;
                method_673: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                method_661: (arg0?: boolean) => unknown;
                method_651: () => Int64Parts;
                g4: () => number;
                setPos: (arg0: number) => void;
                method_663: (arg0: unknown) => unknown;
                method_664: (arg0: unknown, arg1: number, arg2: number) => void;
                getPos: () => number;
                method_648: () => unknown;
                method_650: () => number;
                method_145: () => unknown;
                method_649: () => number;
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                g4s: () => number;
            },
            arg1: number
        ) => void;
    };
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;

    // 855 obf: bootstrap._ckc
    method_3136: (arg0: {
        method_3090: (arg0: number) => void;
        method_3091: (arg0: number) => void;
        method_3092: (arg0: boolean) => void;
        method_3095: (arg0: boolean) => void;
        method_3097: (arg0: boolean) => void;
        method_3108: (arg0: unknown) => void;
        method_3101: (arg0: boolean) => void;
        method_3093: (arg0: unknown) => void;
        method_3116: (arg0: number) => void;
        method_3115: (arg0: unknown) => void;
        method_3103: (arg0: Int64Parts) => void;
        method_3102: (arg0: boolean) => void;
        method_3106: (arg0: number) => void;
        method_3107: (arg0: number) => void;
        method_3098: (arg0: unknown) => void;
        method_3099: (arg0: unknown) => void;
        method_3111: (arg0: unknown) => void;
        method_3112: (arg0: number) => void;
        method_3100: (arg0: number) => void;
        method_3104: (arg0: unknown) => void;
        method_3105: (arg0: unknown) => void;
        method_3094: (arg0: boolean) => void;
        method_2987: (arg0: unknown) => void;
        method_3114: (arg0: number) => void;
        method_3113: (arg0: number) => void;
        method_1152: () => number;
        method_2490: () => boolean;
        method_3096: () => unknown;
        method_2489: () => boolean;
    }) => void;

    // 855 obf: bootstrap._ckl
    method_3880: (arg0: { method_3867: (arg0: boolean) => void; method_3868: (arg0: boolean) => void }) => void;
    // 855 obf: bootstrap._clw
    field_3325: typeof ChatHistory;
    // 855 obf: bootstrap._cmh
    field_3669: typeof FriendChatManager;
    // 855 obf: bootstrap._cmb
    field_3647: typeof ClanManager;
    // 855 obf: bootstrap._cmd
    field_3648: typeof PlayerGroupManager;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: { method_155: (arg0: unknown) => unknown };
};
// 855 obf: bootstrap.bil.a7
const field_6636 = 100;
// 855 obf: bootstrap.bil.ah
const field_6637 = 200;
// 855 obf: bootstrap.bil.am
let field_6638 = -1;
// 855 obf: bootstrap.bil.q
let field_6639: {
    // 855 obf: bootstrap._dwj
    method_3124: () => void;

    // 855 obf: bootstrap._dvu
    method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 855 obf: bootstrap._dvx
    method_2383: () => unknown;

    // 855 obf: bootstrap._dwr
    method_3126: () => void;

    // 855 obf: bootstrap._dwn
    method_1156: (arg0: {
        packet: {
            method_178: (arg0: unknown) => void;
            getPos: () => unknown;
            method_188: (arg0: unknown) => void;
            method_179: (arg0: unknown) => void;
            pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
            setPos: (arg0: number) => void;
            method_643: (arg0: unknown) => void;
            method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
            method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
        };
    }) => void;

    // 855 obf: bootstrap._dwp
    method_3127: () => void;

    // 855 obf: bootstrap._dwa
    method_3128: () => number;

    // 855 obf: bootstrap._dwb
    method_3129: (arg0: number) => unknown;

    // 855 obf: bootstrap._dvv
    method_3130: (arg0: unknown, arg1: unknown) => void;
    // 855 obf: bootstrap._llb
    field_3997: number;

    // 855 obf: bootstrap._dwl
    method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

    // 855 obf: bootstrap.setTimeout
    setTimeout: (arg0: number) => void;
} | null = null;
// 855 obf: bootstrap.bil.Z
let field_6640 = false;
// 855 obf: bootstrap.bil.aL
let field_6641: number[] | null = null;
// 855 obf: bootstrap.bil.bb
let field_6642 = '';
let field_6643 = '';
// 855 obf: bootstrap.bil.d
let field_6644 = '';
// 855 obf: bootstrap.bil.ak
let field_6645 = true;
// 855 obf: bootstrap.bil.a6
let field_6646 = 0;
// 855 obf: bootstrap.bil.h
let field_6647 = 0;
// 855 obf: bootstrap.bil.aD
let field_6648 = 0;
// 855 obf: bootstrap.bil.ae
let field_6649: number;
// 855 obf: bootstrap.bil.aC
let field_6650: number;
// 855 obf: bootstrap.bil.a3
let field_6651: number;
// 855 obf: bootstrap.bil.az
let field_6652 = 0;
// 855 obf: bootstrap.bil.at
let field_6653 = 0;

// 855 obf: bootstrap.bil.aK
let field_6655 = false;
// 855 obf: bootstrap.bil.ab
const field_6656 = 4;
// 855 obf: bootstrap.bil.aE
const field_6657 = 0;
// 855 obf: bootstrap.bil.S
const field_6658 = 10;
// 855 obf: bootstrap.bil.j
const field_6659 = 15;
// 855 obf: bootstrap.bil.aW
const field_6660 = 30;
// 855 obf: bootstrap.bil.V
const field_6661 = 40;
// 855 obf: bootstrap.bil.a
const field_6662 = 50;
// 855 obf: bootstrap.bil.aP
const field_6663 = 60;
// 855 obf: bootstrap.bil.B
const field_6664 = 70;
// 855 obf: bootstrap.bil.t
const field_6665 = 80;
// 855 obf: bootstrap.bil.a9
const field_6666 = 90;
// 855 obf: bootstrap.bil.aa
const field_6667 = 92;
// 855 obf: bootstrap.bil.i
const field_6668 = 94;
// 855 obf: bootstrap.bil.a1
const field_6669 = 96;
// 855 obf: bootstrap.bil.v
const field_6670 = 100;
// 855 obf: bootstrap.bil.o
const field_6671 = 110;
// 855 obf: bootstrap.bil.aH
const field_6672 = 120;
// 855 obf: bootstrap.bil.aS
const field_6673 = 130;
// 855 obf: bootstrap.bil.T
const field_6674 = 132;
// 855 obf: bootstrap.bil.aI
const field_6675 = 134;
// 855 obf: bootstrap.bil.al
const field_6676 = 136;
// 855 obf: bootstrap.bil.U
const field_6677 = 140;
// 855 obf: bootstrap.bil.ao
const field_6678 = 150;
// 855 obf: bootstrap.bil.a5
const field_6679 = 160;
// 855 obf: bootstrap.bil.E
const field_6680 = 170;
// 855 obf: bootstrap.bil.C
const field_6681 = 180;
// 855 obf: bootstrap.bil.aw
const field_6682 = 190;
// 855 obf: bootstrap.bil.ar
const field_6683 = 200;
// 855 obf: bootstrap.bil.bf
const field_6684 = 210;
// 855 obf: bootstrap.bil.a4
const field_6685 = 220;
// 855 obf: bootstrap.bil.K
const field_6686 = 230;
// 855 obf: bootstrap.bil.aU
const field_6687 = 240;
// 855 obf: bootstrap.bil.I
const field_6688 = 250;
// 855 obf: bootstrap.bil.aF
const field_6689 = 260;
// 855 obf: bootstrap.bil.k
const field_6690 = 270;
// 855 obf: bootstrap.bil.O
let field_6691 = field_6657;
// 855 obf: bootstrap.bil.au
const field_6692 = 1e3;
// 855 obf: bootstrap.bil.ai
let field_6693 = false;
// 855 obf: bootstrap.bil.aj
let field_6694 = -1;
// 855 obf: bootstrap.bil.aN
let field_6695 = {
    // 855 obf: bootstrap.bil._htl
    high: -1,
    // 855 obf: bootstrap.bil._htm
    low: 0
};
// 855 obf: bootstrap.bil.a2
let field_6696: number;
// 855 obf: bootstrap.bil.aG
let field_6697 = {
    // 855 obf: bootstrap.bil._htl
    high: 0,
    // 855 obf: bootstrap.bil._htm
    low: 0
};
// 855 obf: bootstrap.bil.L
const field_6698 = {
    // 855 obf: bootstrap.bil._htl
    high: 0,
    // 855 obf: bootstrap.bil._htm
    low: Math.floor(Math.random() * 99999999)
};
// 855 obf: bootstrap.bil.X
let field_6699: number = LoginReply.field_3866;

// 855 obf: bootstrap.bil.ag
const method_5267 = (): number => {
    return field_6699;
};

// 855 obf: bootstrap.bil.aq
let field_6700 = 0;

// 855 obf: bootstrap.bil.b
let field_6701 = -1;

// 855 obf: bootstrap.bil.af
const method_5268 = (): number => {
    return field_6701;
};

// 855 obf: bootstrap.bil.r
let field_6702 = -1;

// 855 obf: bootstrap.bil.ad
const method_5269 = (): number => {
    return field_6702;
};

// 855 obf: bootstrap.bil.av
let field_6703 = 0;

// 855 obf: bootstrap.bil.aV
let field_6704 = false;

// 855 obf: bootstrap.bil.D
let field_6705: number;
// 855 obf: bootstrap.bil.A
let field_6706: number;
// 855 obf: bootstrap.bil.aB
let field_6707: unknown;
// 855 obf: bootstrap.bil.R
let field_6708: Packet | undefined = undefined;
// 855 obf: bootstrap.bil.N
let field_6709: number = LoginReply.field_3866;

// 855 obf: bootstrap.bil.aT
let field_6710: number = LoginReply.field_3866;

// 855 obf: bootstrap.bil.Y
const method_5270 = (arg0: number): void => {
    field_6710 = arg0;
};

// 855 obf: bootstrap.bil.aA
let field_6711 = -1;

// 855 obf: bootstrap.bil.W
const method_5271 = (arg0: number): void => {
    field_6711 = arg0;
};

// 855 obf: bootstrap.bil.c
let field_6712 = -1;

// 855 obf: bootstrap.bil.Q
const method_5272 = (arg0: number): void => {
    field_6712 = arg0;
};

// 855 obf: bootstrap.bil.P
const method_5273 = (): boolean => {
    return field_6691 !== field_6657;
};

// 855 obf: bootstrap.bil.aR
const method_5274 = (): boolean => {
    if (method_5273()) {
        return false;
    }
    if (field_6635.field_3537.method_3137().id > 0) {
        return false;
    }
    if (field_6635.getMainState() === ClientState.field_787 && !field_6655) {
        return false;
    }
    return true;
};

// 855 obf: bootstrap.bil.M
const method_5275 = (): void => {
    field_6691 = field_6657;
    field_6699 = LoginReply.field_3866;
    field_6709 = LoginReply.field_3866;
};

// 855 obf: bootstrap.bil.g
const method_5276 = (): void => {
    field_6695.high = -1;
    field_6695.low = 0;
    field_6697.high = 0;
    field_6697.low = 0;
    field_6694 = -1;
};

// 855 obf: bootstrap.bil.z
method_5255 = () => {
    field_6655 = true;
    if (!method_5274()) {
        field_6655 = false;
        return;
    }
    method_5257(field_6655, '', false);
};

// 855 obf: bootstrap.bil.s
method_5256 = (arg0: boolean): void => {
    method_5275();
    if (arg0) {
        field_6635.method_3122(ClientState.field_449);
        (field_6635.field_1579.method_1155() as { method_3124: () => void }).method_3124();
        method_5258(
            field_6636,
            field_6635.field_1579.method_3123() as {
                // 855 obf: bootstrap._dwj
                method_3124: () => void;

                // 855 obf: bootstrap._dvu
                method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 855 obf: bootstrap._dvx
                method_2383: () => unknown;

                // 855 obf: bootstrap._dwr
                method_3126: () => void;

                // 855 obf: bootstrap._dwn
                method_1156: (arg0: {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 855 obf: bootstrap._dwp
                method_3127: () => void;

                // 855 obf: bootstrap._dwa
                method_3128: () => number;

                // 855 obf: bootstrap._dwb
                method_3129: (arg0: number) => unknown;

                // 855 obf: bootstrap._dvv
                method_3130: (arg0: unknown, arg1: unknown) => void;
                // 855 obf: bootstrap._llb
                field_3997: number;

                // 855 obf: bootstrap._dwl
                method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

                // 855 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            field_6642,
            field_6643,
            '',
            false,
            false,
            false,
            false,
            field_6695
        );
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex) {}
    } else {
        field_6635.method_3122(ClientState.LOGINSCREEN);
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex_2) {}
    }
};

// 855 obf: bootstrap.bil.an
method_5257 = (arg0: boolean, arg1: string, arg2: boolean) => {
    if (field_6694 !== -1) {
        method_5258(
            field_6637,
            field_6635.field_1579.method_1155() as {
                // 855 obf: bootstrap._dwj
                method_3124: () => void;

                // 855 obf: bootstrap._dvu
                method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 855 obf: bootstrap._dvx
                method_2383: () => unknown;

                // 855 obf: bootstrap._dwr
                method_3126: () => void;

                // 855 obf: bootstrap._dwn
                method_1156: (arg0: {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 855 obf: bootstrap._dwp
                method_3127: () => void;

                // 855 obf: bootstrap._dwa
                method_3128: () => number;

                // 855 obf: bootstrap._dwb
                method_3129: (arg0: number) => unknown;

                // 855 obf: bootstrap._dvv
                method_3130: (arg0: unknown, arg1: unknown) => void;
                // 855 obf: bootstrap._llb
                field_3997: number;

                // 855 obf: bootstrap._dwl
                method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

                // 855 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            arg0,
            field_6695.high === -1,
            true,
            field_6695
        );
        return;
    }
    method_5276();
    method_5258(
        field_6637,
        field_6635.field_1579.method_1155() as {
            // 855 obf: bootstrap._dwj
            method_3124: () => void;

            // 855 obf: bootstrap._dvu
            method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

            // 855 obf: bootstrap._dvx
            method_2383: () => unknown;

            // 855 obf: bootstrap._dwr
            method_3126: () => void;

            // 855 obf: bootstrap._dwn
            method_1156: (arg0: {
                packet: {
                    method_178: (arg0: unknown) => void;
                    getPos: () => unknown;
                    method_188: (arg0: unknown) => void;
                    method_179: (arg0: unknown) => void;
                    pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                    setPos: (arg0: number) => void;
                    method_643: (arg0: unknown) => void;
                    method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                    method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                };
            }) => void;

            // 855 obf: bootstrap._dwp
            method_3127: () => void;

            // 855 obf: bootstrap._dwa
            method_3128: () => number;

            // 855 obf: bootstrap._dwb
            method_3129: (arg0: number) => unknown;

            // 855 obf: bootstrap._dvv
            method_3130: (arg0: unknown, arg1: unknown) => void;
            // 855 obf: bootstrap._llb
            field_3997: number;

            // 855 obf: bootstrap._dwl
            method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

            // 855 obf: bootstrap.setTimeout
            setTimeout: (arg0: number) => void;
        },
        field_6642,
        field_6643,
        arg1,
        arg2,
        arg0,
        false,
        false,
        field_6695
    );
};

// 855 obf: bootstrap.bil.a0
method_5258 = (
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
        throw new Error('1219 ');
    }
    field_6638 = arg0;
    field_6639 = arg1;
    field_6642 = arg2;
    field_6643 = arg3;
    field_6644 = arg4;
    field_6645 = arg5;
    field_6655 = arg6;
    field_6693 = arg7;
    field_6695 = arg9;
    if (!arg8) {
        field_6695.high = -1;
        field_6695.low = 0;
    }
    field_6640 = arg8;
    if (!field_6640 && (field_6642 === '' || field_6643 === '')) {
        method_5259(LoginReply.field_3873);
        method_5260();
        return;
    }
    field_6639.method_3124();
    method_5259(LoginReply.field_3867);
    field_6691 = field_6658;
    field_6647 = 0;
    field_6648 = 0;
};

// 855 obf: bootstrap.bil.ap
method_5259 = (arg0: number): void => {
    if (field_6638 === field_6636) {
        field_6709 = arg0;
    } else {
        field_6699 = arg0;
    }
    if (LoginManager.method_3882 !== null && (arg0 > 0 || arg0 === LoginReply.field_3869)) {
        LoginManager.method_3882(arg0);
    }
};

// 855 obf: bootstrap.bil.aO
method_5260 = (): void => {
    field_6655 = false;
};

// 855 obf: bootstrap.bil.a8
// 855 obf: bootstrap.bil
export class LoginManager {
    // 855 obf: bootstrap.bil.aX
    static #method_5280(): void {
        if (method_5267() !== LoginReply.field_3872 && method_5267() !== LoginReply.field_3867 && method_5267() !== LoginReply.field_3885) {
            field_6635.method_3122(ClientState.field_788);
        }
    }

    private constructor() {}

    // 855 obf: bootstrap.bil._lji
    static method_3846(): number {
        return field_6653;
    }

    // 855 obf: bootstrap.bil._ljj
    static readonly method_3835: () => number = method_5267;

    // 855 obf: bootstrap.bil._ljl
    static method_3836(): number {
        return field_6700;
    }

    // 855 obf: bootstrap.bil._ljm
    static readonly method_3834: () => number = method_5268;

    // 855 obf: bootstrap.bil._ljn
    static readonly method_3833: () => number = method_5269;

    // 855 obf: bootstrap.bil._ljp
    static method_3842(): number {
        return field_6703;
    }

    // 855 obf: bootstrap.bil._ljr
    static method_3621(): boolean {
        return field_6704;
    }

    // 855 obf: bootstrap.bil._ljs
    static method_3840(): number {
        return field_6709;
    }

    // 855 obf: bootstrap.bil._lju
    static method_3827(): number {
        return field_6710;
    }

    // 855 obf: bootstrap.bil._ljv
    static readonly method_3830: (arg0: number) => void = method_5270;

    // 855 obf: bootstrap.bil._ljw
    static method_3829(): number {
        return field_6711;
    }

    // 855 obf: bootstrap.bil._ljy
    static readonly method_3832: (arg0: number) => void = method_5271;

    // 855 obf: bootstrap.bil._lka
    static method_3828(): number {
        return field_6712;
    }

    // 855 obf: bootstrap.bil._lkb
    static readonly method_3831: (arg0: number) => void = method_5272;

    // 855 obf: bootstrap.bil._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cle
        field_2463: {
            method_3876: () => boolean;
            method_3877: () => void;
            method_2440: () =>
                | { method_3133: () => unknown }
                | { method_3134: () => unknown }
                | { getWorldID: () => unknown }
                | { method_1781: (arg0: unknown) => unknown };
            method_3132: () => { method_3133: () => unknown } | { method_3134: () => unknown } | { getWorldID: () => number };
            method_3878: () => WorldLobbyData | null;
            method_3879: (arg0: {
                // 855 obf: bootstrap._orm
                getWorldID: () => number;
            }) => void;
            method_2288: () => unknown;
            method_3806: () => void;
        };
        // 855 obf: bootstrap._clt
        field_1579: { method_3650: () => void; method_3123: () => ServerConnection; method_1155: () => ServerConnection };

        // 855 obf: bootstrap._cjz
        method_3122: (arg0: number) => void;
        // 855 obf: bootstrap._clm
        field_3537: typeof AccountCreationManager;

        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap.clientParameters
        clientParameters: {
            field_1633: { value: { id: number } };
            field_3332: { value: unknown };
            field_2739: { value: { id: number } };
            field_3641: { value: string };
            field_2770: { value: unknown };
            field_2769: { value: unknown };
            field_2772: { value: unknown };
            field_2771: { value: unknown };
            field_3333: { value: string };
            field_3334: { value: unknown };
            field_3995: { value: unknown };
            field_3996: { value: unknown };
            field_3331: { value: unknown };
            field_2767: { value: unknown };
            field_3326: { value: unknown };
        };
        // 855 obf: bootstrap._cnv
        field_3616: typeof ClientWatch;
        // 855 obf: bootstrap._bi
        field_129: { getCanvasWidth: () => number; getCanvasHeight: () => number };

        // 855 obf: bootstrap._ckn
        method_1315: () => { field_1904: { getValue: () => unknown } } | { encode$0: () => unknown };

        // 855 obf: bootstrap._cjr
        method_3582: () => {
            method_2912: (arg0: {
                method_178: (arg0: number) => unknown;
                getPos: () => number;
                method_188: (arg0: number) => unknown;
                method_179: (arg0: number) => unknown;
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => unknown;
                setPos: (arg0: number) => unknown;
                method_643: (arg0: string) => unknown;
                method_637: (arg0: Int64Parts) => unknown;
                method_672: (arg0: unknown, arg1: number, arg2: number) => unknown;
            }) => void;
        };

        // 855 obf: bootstrap._cko
        method_3135: () => { serialize: () => unknown };

        // 855 obf: bootstrap._cjv
        method_3758: () => number;
        // 855 obf: bootstrap._cie
        field_3329: { method_3620: (arg0: boolean) => void };
        // 855 obf: bootstrap._il
        field_1634: {
            method_3535: () => VarTypeList;
        };
        // 855 obf: bootstrap._bwq
        field_1322: { method_3563: () => { method_3537: () => { setVarValue: unknown } }; method_2287: () => number };

        // 855 obf: bootstrap._cka
        method_1149: () => { method_3051: (arg0: boolean) => void };
        // 855 obf: bootstrap._cmw
        field_1583: {
            method_3627: (
                arg0: {
                    g1: () => number;
                    method_142: () => number;
                    method_673: (arg0: unknown[] | null, arg1: number, arg2: number) => void;
                    method_661: (arg0?: boolean) => string;
                    method_651: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_663: (arg0: number) => string;
                    method_664: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_648: () => number;
                    method_650: () => number;
                    method_145: () => number;
                    method_649: () => number;
                    method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                arg1: number
            ) => void;
        };
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;

        // 855 obf: bootstrap._ckc
        method_3136: (arg0: {
            method_3090: (arg0: number) => void;
            method_3091: (arg0: number) => void;
            method_3092: (arg0: boolean) => void;
            method_3095: (arg0: boolean) => void;
            method_3097: (arg0: boolean) => void;
            method_3108: (arg0: number) => void;
            method_3101: (arg0: boolean) => void;
            method_3093: (arg0: number) => void;
            method_3116: (arg0: number) => void;
            method_3115: (arg0: number) => void;
            method_3103: (arg0: Int64Parts) => void;
            method_3102: (arg0: boolean) => void;
            method_3106: (arg0: number) => void;
            method_3107: (arg0: number) => void;
            method_3098: (arg0: number) => void;
            method_3099: (arg0: number) => void;
            method_3111: (arg0: number) => void;
            method_3112: (arg0: number) => void;
            method_3100: (arg0: number) => void;
            method_3104: (arg0: number) => void;
            method_3105: (arg0: number) => void;
            method_3094: (arg0: boolean) => void;
            method_2987: (arg0: string) => void;
            method_3114: (arg0: number) => void;
            method_3113: (arg0: number) => void;
            method_1152: () => number;
            method_2490: () => boolean;
            method_3096: () => boolean;
            method_2489: () => boolean;
        }) => void;

        // 855 obf: bootstrap._ckl
        method_3880: (arg0: { method_3867: (arg0: boolean) => void; method_3868: (arg0: boolean) => void }) => void;
        // 855 obf: bootstrap._clw
        field_3325: typeof ChatHistory;
        // 855 obf: bootstrap._cmh
        field_3669: typeof FriendChatManager;
        // 855 obf: bootstrap._cmb
        field_3647: typeof ClanManager;
        // 855 obf: bootstrap._cmd
        field_3648: typeof PlayerGroupManager;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: { method_155: (arg0: unknown) => unknown };
    }): void {
        field_6635 = arg0 as {
            // 855 obf: bootstrap._cle
            field_2463: {
                method_3876: () => unknown;
                method_3877: () => void;
                method_2440: () =>
                    | { method_3133: () => unknown }
                    | { method_3134: () => unknown }
                    | { getWorldID: () => unknown }
                    | { method_1781: (arg0: unknown) => unknown };
                method_3132: () => { method_3133: () => unknown } | { method_3134: () => unknown } | { getWorldID: () => number };
                method_3878: () => unknown;
                method_3879: (arg0: {
                    // 855 obf: bootstrap._orm
                    getWorldID: () => unknown;
                }) => void;
                method_2288: () => unknown;
                method_3806: () => void;
            };
            // 855 obf: bootstrap._clt
            field_1579: { method_3650: () => void; method_3123: () => unknown; method_1155: () => unknown };

            // 855 obf: bootstrap._cjz
            method_3122: (arg0: number) => void;
            // 855 obf: bootstrap._clm
            field_3537: typeof AccountCreationManager;

            // 855 obf: bootstrap._cjx
            getMainState: () => number;
            // 855 obf: bootstrap.clientParameters
            clientParameters: {
                field_1633: { value: { id: number } };
                field_3332: { value: number };
                field_2739: { value: { id: number } };
                field_3641: { value: string };
                field_2770: { value: unknown };
                field_2769: { value: unknown };
                field_2772: { value: unknown };
                field_2771: { value: unknown };
                field_3333: { value: string };
                field_3334: { value: unknown };
                field_3995: { value: unknown };
                field_3996: { value: unknown };
                field_3331: { value: unknown };
                field_2767: { value: unknown };
                field_3326: { value: unknown };
            };
            // 855 obf: bootstrap._cnv
            field_3616: typeof ClientWatch;
            // 855 obf: bootstrap._bi
            field_129: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

            // 855 obf: bootstrap._ckn
            method_1315: () => { field_1904: { getValue: () => unknown } } | { encode$0: () => unknown };

            // 855 obf: bootstrap._cjr
            method_3582: () => {
                method_2912: (arg0: {
                    method_178: (arg0: unknown) => unknown;
                    getPos: () => unknown;
                    method_188: (arg0: unknown) => unknown;
                    method_179: (arg0: unknown) => unknown;
                    pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    setPos: (arg0: unknown) => unknown;
                    method_643: (arg0: unknown) => unknown;
                    method_637: (arg0: unknown) => unknown;
                    method_672: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                }) => void;
            };

            // 855 obf: bootstrap._cko
            method_3135: () => { serialize: () => unknown };

            // 855 obf: bootstrap._cjv
            method_3758: () => unknown;
            // 855 obf: bootstrap._cie
            field_3329: { method_3620: (arg0: boolean) => void };
            // 855 obf: bootstrap._il
            field_1634: {
                method_3535: () => {
                    method_3639: (arg0: Packet | undefined) => { id: number; value: unknown };
                    list: (arg0: number) => unknown;
                };
            };
            // 855 obf: bootstrap._bwq
            field_1322: { method_3563: () => { method_3537: () => { setVarValue: unknown } }; method_2287: () => number };

            // 855 obf: bootstrap._cka
            method_1149: () => { method_3051: (arg0: boolean) => void };
            // 855 obf: bootstrap._cmw
            field_1583: {
                method_3627: (
                    arg0: {
                        g1: () => number;
                        method_142: () => unknown;
                        method_673: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        method_661: (arg0?: boolean) => unknown;
                        method_651: () => Int64Parts;
                        g4: () => number;
                        setPos: (arg0: number) => void;
                        method_663: (arg0: unknown) => unknown;
                        method_664: (arg0: unknown, arg1: number, arg2: number) => void;
                        getPos: () => number;
                        method_648: () => unknown;
                        method_650: () => number;
                        method_145: () => unknown;
                        method_649: () => number;
                        method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                        g4s: () => number;
                    },
                    arg1: number
                ) => void;
            };
            // 855 obf: bootstrap._cnr
            field_2774: typeof MainLogicManager;

            // 855 obf: bootstrap._ckc
            method_3136: (arg0: {
                method_3090: (arg0: number) => void;
                method_3091: (arg0: number) => void;
                method_3092: (arg0: boolean) => void;
                method_3095: (arg0: boolean) => void;
                method_3097: (arg0: boolean) => void;
                method_3108: (arg0: unknown) => void;
                method_3101: (arg0: boolean) => void;
                method_3093: (arg0: unknown) => void;
                method_3116: (arg0: number) => void;
                method_3115: (arg0: unknown) => void;
                method_3103: (arg0: Int64Parts) => void;
                method_3102: (arg0: boolean) => void;
                method_3106: (arg0: number) => void;
                method_3107: (arg0: number) => void;
                method_3098: (arg0: unknown) => void;
                method_3099: (arg0: unknown) => void;
                method_3111: (arg0: unknown) => void;
                method_3112: (arg0: number) => void;
                method_3100: (arg0: number) => void;
                method_3104: (arg0: unknown) => void;
                method_3105: (arg0: unknown) => void;
                method_3094: (arg0: boolean) => void;
                method_2987: (arg0: unknown) => void;
                method_3114: (arg0: number) => void;
                method_3113: (arg0: number) => void;
                method_1152: () => number;
                method_2490: () => boolean;
                method_3096: () => unknown;
                method_2489: () => boolean;
            }) => void;

            // 855 obf: bootstrap._ckl
            method_3880: (arg0: { method_3867: (arg0: boolean) => void; method_3868: (arg0: boolean) => void }) => void;
            // 855 obf: bootstrap._clw
            field_3325: typeof ChatHistory;
            // 855 obf: bootstrap._cmh
            field_3669: typeof FriendChatManager;
            // 855 obf: bootstrap._cmb
            field_3647: typeof ClanManager;
            // 855 obf: bootstrap._cmd
            field_3648: typeof PlayerGroupManager;
            // 855 obf: bootstrap._bj
            js5ResourceProvider: { method_155: (arg0: unknown) => unknown };
        };
    }

    // 855 obf: bootstrap.bil._cag
    static changeMainState(arg0: number, arg1: number): void {
        if (arg1 === ClientState.field_788) {
            if (arg0 === ClientState.field_787) {
                method_5255();
            } else if (arg0 === ClientState.field_790) {
                method_5270(method_5267());
                method_5272(method_5269());
                method_5271(method_5268());
                if (field_6635.field_2463.method_3876()) {
                    field_6635.field_2463.method_3877();
                    field_6635.field_1579.method_3650();
                    field_6635.method_3122(ClientState.field_789);
                    method_5255();
                } else {
                    method_5256(field_6704);
                }
            } else {
                method_5256(field_6704);
            }
        } else if (arg1 === ClientState.field_790) {
            method_5255();
        }
    }

    // 855 obf: bootstrap.bil._lkc
    static readonly method_3121: () => boolean = method_5273;

    // 855 obf: bootstrap.bil._lkg
    static readonly method_3826: () => void = method_5275;

    // 855 obf: bootstrap.bil._lki
    static method_3841(): void {
        if (field_6691 !== field_6657) {
            field_6639!.method_3124();
            method_5275();
            method_5260();
        }
    }

    // 855 obf: bootstrap.bil._lkj
    static method_3839(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_5274()) {
            return;
        }
        method_5276();
        method_5258(
            field_6636,
            field_6635.field_1579.method_3123() as {
                // 855 obf: bootstrap._dwj
                method_3124: () => void;

                // 855 obf: bootstrap._dvu
                method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 855 obf: bootstrap._dvx
                method_2383: () => unknown;

                // 855 obf: bootstrap._dwr
                method_3126: () => void;

                // 855 obf: bootstrap._dwn
                method_1156: (arg0: {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 855 obf: bootstrap._dwp
                method_3127: () => void;

                // 855 obf: bootstrap._dwa
                method_3128: () => number;

                // 855 obf: bootstrap._dwb
                method_3129: (arg0: number) => unknown;

                // 855 obf: bootstrap._dvv
                method_3130: (arg0: unknown, arg1: unknown) => void;
                // 855 obf: bootstrap._llb
                field_3997: number;

                // 855 obf: bootstrap._dwl
                method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

                // 855 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_6695
        );
    }

    // 855 obf: bootstrap.bil._lkk
    static method_3844(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_5274()) {
            return;
        }
        if (arg0 !== field_6694) {
            field_6695.high = -1;
            field_6695.low = 0;
        }
        field_6694 = arg0;
        method_5258(
            field_6636,
            field_6635.field_1579.method_3123() as {
                // 855 obf: bootstrap._dwj
                method_3124: () => void;

                // 855 obf: bootstrap._dvu
                method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 855 obf: bootstrap._dvx
                method_2383: () => unknown;

                // 855 obf: bootstrap._dwr
                method_3126: () => void;

                // 855 obf: bootstrap._dwn
                method_1156: (arg0: {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 855 obf: bootstrap._dwp
                method_3127: () => void;

                // 855 obf: bootstrap._dwa
                method_3128: () => number;

                // 855 obf: bootstrap._dwb
                method_3129: (arg0: number) => unknown;

                // 855 obf: bootstrap._dvv
                method_3130: (arg0: unknown, arg1: unknown) => void;
                // 855 obf: bootstrap._llb
                field_3997: number;

                // 855 obf: bootstrap._dwl
                method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

                // 855 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_6695.high === -1,
            true,
            field_6695
        );
    }

    // 855 obf: bootstrap.bil._lkl
    static method_3838(arg0: string, arg1: boolean): void {
        if (!method_5274()) {
            return;
        }
        field_6700 = 0;
        field_6702 = -1;
        field_6701 = -1;
        field_6704 = true;
        method_5257(false, arg0, arg1);
    }

    // 855 obf: bootstrap.bil._lkn
    static readonly method_3881: () => void = method_5255;

    // 855 obf: bootstrap.bil._lkp
    // 855 obf: bootstrap.bil.x
    static method_3837(arg0: string, arg1: string, arg2: string, arg3: boolean): void {
        if (!method_5274()) {
            return;
        }
        method_5276();
        (field_6635.field_1579.method_1155() as { method_3124: () => void }).method_3124();
        field_6700 = 0;
        field_6702 = -1;
        field_6701 = -1;
        field_6704 = false;
        method_5258(
            field_6637,
            field_6635.field_1579.method_1155() as {
                // 855 obf: bootstrap._dwj
                method_3124: () => void;

                // 855 obf: bootstrap._dvu
                method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 855 obf: bootstrap._dvx
                method_2383: () => unknown;

                // 855 obf: bootstrap._dwr
                method_3126: () => void;

                // 855 obf: bootstrap._dwn
                method_1156: (arg0: {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 855 obf: bootstrap._dwp
                method_3127: () => void;

                // 855 obf: bootstrap._dwa
                method_3128: () => number;

                // 855 obf: bootstrap._dwb
                method_3129: (arg0: number) => unknown;

                // 855 obf: bootstrap._dvv
                method_3130: (arg0: unknown, arg1: unknown) => void;
                // 855 obf: bootstrap._llb
                field_3997: number;

                // 855 obf: bootstrap._dwl
                method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

                // 855 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            arg2,
            arg3,
            false,
            false,
            false,
            field_6695
        );
    }

    // 855 obf: bootstrap.bil._lkq
    // 855 obf: bootstrap.bil.u
    static method_3843(arg0: number, arg1: string, arg2: boolean): void {
        if (!method_5274()) {
            return;
        }
        (field_6635.field_1579.method_1155() as { method_3124: () => void }).method_3124();
        field_6700 = 0;
        field_6702 = -1;
        field_6701 = -1;
        if (arg0 !== field_6694) {
            field_6695.high = -1;
            field_6695.low = 0;
        }
        field_6694 = arg0;
        method_5258(
            field_6637,
            field_6635.field_1579.method_1155() as {
                // 855 obf: bootstrap._dwj
                method_3124: () => void;

                // 855 obf: bootstrap._dvu
                method_3125: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 855 obf: bootstrap._dvx
                method_2383: () => unknown;

                // 855 obf: bootstrap._dwr
                method_3126: () => void;

                // 855 obf: bootstrap._dwn
                method_1156: (arg0: {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 855 obf: bootstrap._dwp
                method_3127: () => void;

                // 855 obf: bootstrap._dwa
                method_3128: () => number;

                // 855 obf: bootstrap._dwb
                method_3129: (arg0: number) => unknown;

                // 855 obf: bootstrap._dvv
                method_3130: (arg0: unknown, arg1: unknown) => void;
                // 855 obf: bootstrap._llb
                field_3997: number;

                // 855 obf: bootstrap._dwl
                method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown;

                // 855 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg1,
            arg2,
            false,
            field_6695.high === -1,
            true,
            field_6695
        );
    }

    // 855 obf: bootstrap.bil._lks
    static readonly method_3620: (arg0: boolean) => void = method_5256;

    // 855 obf: bootstrap.bil._lku
    static readonly method_3882: ((arg0: number) => void) | null = null;

    // 855 obf: bootstrap.bil._lkw
    // 855 obf: bootstrap.bil.n
    static method_3847(): void {
        if (field_6691 !== field_6670) {
            return;
        }
        field_6691 = field_6671;
    }

    // 855 obf: bootstrap.bil._rw
    // 855 obf: bootstrap.bil.aY
    static method_124(): void {
        let var1:
            | ReturnType<typeof TcpConnectionMessage.createClientMessage>
            | {
                  // 855 obf: bootstrap._eem
                  packet: Packet;
              };

        let var2: {
            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jgf
            method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

            // 855 obf: bootstrap._jfk
            method_661: (arg0?: boolean) => string;

            // 855 obf: bootstrap._jer
            method_651: () => Int64Parts;

            // 855 obf: bootstrap._jem
            g4: () => number;

            // 855 obf: bootstrap._jde
            setPos: (arg0: number) => void;

            // 855 obf: bootstrap._jfm
            method_663: (arg0: unknown) => string;

            // 855 obf: bootstrap._jfo
            method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 855 obf: bootstrap._jdf
            getPos: () => number;

            // 855 obf: bootstrap._jek
            method_648: () => number;

            // 855 obf: bootstrap._jeq
            method_650: () => number;

            // 855 obf: bootstrap._jeh
            method_145: () => number;

            // 855 obf: bootstrap._jep
            method_649: () => number;

            // 855 obf: bootstrap._jfp
            method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 855 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

            // 855 obf: bootstrap._jeo
            g4s: () => number;
        };

        let var3: {
            // 855 obf: bootstrap._dwe
            field_1435: unknown;
            // 855 obf: bootstrap._dwc
            field_1436: unknown;
        };
        let var4: number;

        if (field_6635.getMainState() === ClientState.field_790) {
            LoginManager.#method_5280();
        }
        if (field_6691 === field_6657 || field_6691 === field_6670) {
            return;
        }
        let var5: number;
        if (field_6648 === 0 && field_6691 < field_6666) {
            var5 = 10 * GameShell.field_583;
        } else {
            var5 = 40 * GameShell.field_583;
        }
        if (field_6693 && field_6691 >= field_6663) {
            var5 = 120 * GameShell.field_583;
        }
        if (field_6638 !== field_6637 || (field_6691 !== field_6684 && field_6699 !== LoginReply.field_3912)) {
            field_6647++;
        }
        if (field_6647 > var5) {
            field_6639!.method_3124();
            if (field_6648 < field_6656 - 1) {
                field_6647 = 0;
                field_6648++;
                field_6691 = field_6658;
            } else {
                field_6691 = field_6657;
                method_5259(LoginReply.field_3869);
                method_5260();
                method_5256(false);
                return;
            }
        }
        if (field_6691 === field_6658) {
            if (field_6638 === field_6637) {
                field_6639!.method_3125(
                    (
                        field_6635.field_2463.method_2440() as (
                            | { method_3133: () => unknown }
                            | { method_3134: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_1781: (arg0: unknown) => unknown }
                        ) & { method_3133: () => unknown }
                    ).method_3133(),
                    (
                        field_6635.field_2463.method_2440() as (
                            | { method_3133: () => unknown }
                            | { method_3134: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_1781: (arg0: unknown) => unknown }
                        ) & { method_3134: () => unknown }
                    ).method_3134(),
                    (
                        GameShell.method_307() as {
                            method_256: () => unknown;
                            method_258: () => unknown;
                            method_260: () => unknown;
                            method_264: () => unknown;
                            method_268: () => unknown;
                            method_272: () => unknown;
                        } & { method_266: () => unknown }
                    ).method_266()
                );
            } else {
                field_6639!.method_3125(
                    (
                        field_6635.field_2463.method_3132() as (
                            { method_3133: () => unknown } | { method_3134: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_3133: () => unknown;
                        }
                    ).method_3133(),
                    (
                        field_6635.field_2463.method_3132() as (
                            { method_3133: () => unknown } | { method_3134: () => unknown } | { getWorldID: () => number }
                        ) & {
                            method_3134: () => unknown;
                        }
                    ).method_3134(),
                    (
                        GameShell.method_307() as {
                            method_256: () => unknown;
                            method_258: () => unknown;
                            method_260: () => unknown;
                            method_264: () => unknown;
                            method_268: () => unknown;
                            method_272: () => unknown;
                        } & { method_266: () => unknown }
                    ).method_266()
                );
            }
            field_6691 = field_6659;
        }
        if (field_6691 === field_6659) {
            if (!field_6639!.method_2383()) {
                return;
            }
            field_6639!.method_3126();

            if (field_6693) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2782.field_1435,
                    LoginProt.field_2782.field_1436,
                    undefined
                );
                var1.packet.method_178(0);
                const var6 = var1.packet.getPos();
                var1.packet.method_188(GameShell.method_290());
                var1.packet.method_188(GameShell.method_291());
                if (field_6638 === field_6637) {
                    var1.packet.method_179(field_6655 ? 1 : 0);
                }
                const var7: Packet = method_5261();
                method_5263(var7, field_6694);
                field_6646 = field_6694;
                var7.method_179(field_6694);
                var7.method_179(field_6635.clientParameters.field_1633.value.id);
                var7.method_188(field_6635.clientParameters.field_3332.value);
                for (let var8 = 0; var8 < 5; var8++) {
                    var7.method_188(Math.floor(Math.random() * 99999999));
                }
                var7.method_637(field_6698);
                var7.method_179(field_6635.clientParameters.field_2739.value.id);
                var7.method_179(Math.floor(Math.random() * 99999999));
                var7.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);

                var1.packet.pArrayBuffer(var7.getData(), 0, var7.getPos());
                const var9 = var1.packet.getPos() - var6;
                var1.packet.setPos(var6 - 2);
                var1.packet.method_178(var9);
                var1.packet.setPos(var6 + var9);
            } else {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2775.field_1435,
                    LoginProt.field_2775.field_1436,
                    undefined
                );
            }
            field_6639!.method_1156(
                var1 as typeof var1 & {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6639!.method_3127();
            field_6691 = field_6660;
        }
        if (field_6691 === field_6660) {
            if (field_6639!.method_3128() < 1) {
                return;
            }
            var2 = field_6639!.method_3129(1) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            const var10 = var2.g1();
            if (var10 !== 0) {
                field_6691 = field_6657;
                method_5259(var10);
                field_6639!.method_3124();
                method_5260();
                return;
            }
            if (field_6693) {
                field_6691 = field_6661;
            } else {
                field_6691 = field_6665;
            }
        }
        if (field_6691 === field_6661) {
            if (field_6639!.method_3128() < 2) {
                return;
            }
            var2 = field_6639!.method_3129(2) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6696 = var2.method_142();
            field_6691 = field_6662;
        }
        if (field_6691 === field_6662) {
            if (field_6639!.method_3128() < field_6696) {
                return;
            }
            var2 = field_6639!.method_3129(field_6696) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            var2.method_673(field_6641, 0, field_6696);
            const var11 = var2.method_661(true);
            JavascriptFunction.method_443(JavascriptFunction.field_780, [var11]);
            field_6691 = field_6663;
        }
        if (field_6691 === field_6663) {
            if (field_6639!.method_3128() < 1) {
                return;
            }
            var2 = field_6639!.method_3129(1) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            if (var2.g1() === 1) {
                field_6691 = field_6664;
            }
        }
        if (field_6691 === field_6664) {
            if (field_6639!.method_3128() < 16) {
                return;
            }
            var2 = field_6639!.method_3129(16) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            var2.method_673(field_6641, 0, 16);
            field_6695 = var2.method_651();
            field_6697 = var2.method_651();
            if (field_6695.high < 0) {
                field_6691 = field_6657;
                method_5259(LoginReply.field_3905);
                method_5260();
                return;
            }
            field_6691 = field_6665;
        }
        if (field_6691 === field_6665) {
            field_6639!.method_3126();

            if (field_6638 == field_6637) {
                if (!method_5265()) {
                    return;
                }
                if (field_6693) {
                    var3 = LoginProt.field_780;
                } else {
                    var3 = LoginProt.field_2777;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_1435, var3.field_1436, undefined);
                var1.packet.method_178(0);
                const var12 = var1.packet.getPos();

                if (!field_6693) {
                    var1.packet.method_188(GameShell.method_290());
                    var1.packet.method_188(GameShell.method_291());
                    var1.packet.method_179(field_6655 ? 1 : 0);
                    var4 = var1.packet.getPos();
                    const var13: Packet = method_5262();

                    var1.packet.pArrayBuffer(var13.getData(), 0, var13.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_179(field_6695.high === -1 ? 1 : 0);
                    if (field_6695.high === -1) {
                        var1.packet.method_643(field_6642);
                    } else {
                        var1.packet.method_637(field_6695);
                    }
                } else {
                    var4 = var12;
                }
                var1.packet.method_179(field_6635.field_3616.method_3492() ? 3 : 2);
                (var1 as typeof var1 & { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(
                    field_6635.field_129.getCanvasWidth()
                );
                (var1 as typeof var1 & { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(
                    field_6635.field_129.getCanvasHeight()
                );
                (var1 as typeof var1 & { packet: { method_179: (arg0: unknown) => void } }).packet.method_179(
                    (
                        field_6635.method_1315() as ({ field_1904: { getValue: () => unknown } } | { encode$0: () => unknown }) & {
                            field_1904: { getValue: () => unknown };
                        }
                    ).field_1904.getValue()
                );
                field_6635.method_3582().method_2912(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_178: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_188: (arg0: unknown) => unknown;
                                method_179: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_643: (arg0: unknown) => unknown;
                                method_637: (arg0: unknown) => unknown;
                                method_672: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var14 = field_6635.clientParameters.field_3641.value;
                if (var14 === undefined) {
                    var14 = '';
                }
                var1.packet.method_643(var14);
                var1.packet.method_188(field_6635.clientParameters.field_3332.value);
                const var15: Packet = (
                    field_6635.method_1315() as ({ field_1904: { getValue: () => unknown } } | { encode$0: () => unknown }) & {
                        encode$0: () => Packet;
                    }
                ).encode$0() as Packet;
                var1.packet.method_179(var15.getPos());

                var1.packet.pArrayBuffer(var15.getData(), 0, var15.getPos());
                field_6635.field_3616.method_3493(true);
                const var16: Packet = field_6635.method_3135().serialize() as Packet;

                var1.packet.pArrayBuffer(var16.getData(), 0, var16.getPos());
                var1.packet.method_188(DelayedStateChange.method_3858());
                (var1 as typeof var1 & { packet: { method_637: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_637({
                    low: field_6635.clientParameters.field_2770.value,
                    high: field_6635.clientParameters.field_2769.value
                });
                (var1 as typeof var1 & { packet: { method_637: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_637({
                    low: field_6635.clientParameters.field_2772.value,
                    high: field_6635.clientParameters.field_2771.value
                });
                let var17 = field_6635.clientParameters.field_3333.value;
                if (var17 === undefined) {
                    var17 = '';
                }
                var1.packet.method_643(var17);
                const var18 = field_6635.clientParameters.field_3334.value;
                var1.packet.method_179(var18 === undefined ? 0 : 1);
                if (var18 !== undefined) {
                    (var1 as typeof var1 & { packet: { method_643: (arg0: {} | null) => void } }).packet.method_643(var18);
                }
                var1.packet.method_179(1);
                var1.packet.method_179(field_6635.clientParameters.field_3995.value ? 1 : 0);
                (var1 as typeof var1 & { packet: { method_179: (arg0: unknown) => void } }).packet.method_179(field_6635.method_3758());
                (var1 as typeof var1 & { packet: { method_188: (arg0: unknown) => void } }).packet.method_188(
                    field_6635.clientParameters.field_3996.value
                );
                (var1 as typeof var1 & { packet: { method_643: (arg0: unknown) => void } }).packet.method_643(
                    field_6635.clientParameters.field_3331.value
                );
                const var19 = field_6635.field_2463.method_2440();
                const var20 = field_6635.field_2463.method_3878() as {
                    // 855 obf: bootstrap._orm
                    getWorldID: () => unknown;
                };
                var1.packet.method_179(
                    var20 === null || var20.getWorldID() !== (var19 as typeof var19 & { getWorldID: () => unknown }).getWorldID() ? 1 : 0
                );
                const var21 = field_6635.field_2463.method_3132();
                (var1 as typeof var1 & { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(
                    var21 === null ? -1 : (var21 as typeof var21 & { getWorldID: () => unknown }).getWorldID()
                );
                method_5266(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 855 obf: bootstrap._jdn
                                method_188: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_672: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_672(field_6641, var4, var1.packet.getPos());
                const var22 = var1.packet.getPos() - var12;
                var1.packet.setPos(1);
                var1.packet.method_178(var22);
                var1.packet.setPos(3 + var22);
            } else {
                if (!method_5265()) {
                    return;
                }
                if (field_6693) {
                    var3 = LoginProt.field_780;
                } else {
                    var3 = LoginProt.field_2778;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_1435, var3.field_1436, undefined);
                var1.packet.method_178(0);
                const var23 = var1.packet.getPos();

                if (!field_6693) {
                    var1.packet.method_188(GameShell.method_290());
                    var1.packet.method_188(GameShell.method_291());
                    var4 = var1.packet.getPos();
                    const var24: Packet = method_5262();

                    var1.packet.pArrayBuffer(var24.getData(), 0, var24.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_179(field_6695.high === -1 ? 1 : 0);
                    if (field_6695.high === -1) {
                        var1.packet.method_643(field_6642);
                    } else {
                        var1.packet.method_637(field_6695);
                    }
                } else {
                    var4 = var23;
                }
                var1.packet.method_179(field_6635.clientParameters.field_2739.value.id);
                var1.packet.method_179(field_6635.clientParameters.field_1633.value.id);
                {
                    var1.packet.method_179(field_6635.field_3616.method_3492() ? 3 : 2);
                    (var1 as typeof var1 & { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(
                        field_6635.field_129.getCanvasWidth()
                    );
                    (var1 as typeof var1 & { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(
                        field_6635.field_129.getCanvasHeight()
                    );
                    (var1 as typeof var1 & { packet: { method_179: (arg0: unknown) => void } }).packet.method_179(
                        (
                            field_6635.method_1315() as ({ field_1904: { getValue: () => unknown } } | { encode$0: () => unknown }) & {
                                field_1904: { getValue: () => unknown };
                            }
                        ).field_1904.getValue()
                    );
                }
                field_6635.method_3582().method_2912(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_178: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_188: (arg0: unknown) => unknown;
                                method_179: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_643: (arg0: unknown) => unknown;
                                method_637: (arg0: unknown) => unknown;
                                method_672: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var25 = field_6635.clientParameters.field_3641.value;
                if (var25 === undefined) {
                    var25 = '';
                }
                var1.packet.method_643(var25);
                const var26: Packet = (
                    field_6635.method_1315() as ({ field_1904: { getValue: () => unknown } } | { encode$0: () => unknown }) & {
                        encode$0: () => Packet;
                    }
                ).encode$0() as Packet;
                var1.packet.method_179(var26.getPos());

                var1.packet.pArrayBuffer(var26.getData(), 0, var26.getPos());
                field_6635.field_3616.method_3493(true);
                const var27: Packet = field_6635.method_3135().serialize() as Packet;

                var1.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
                var1.packet.method_188(DelayedStateChange.method_3858());
                let var28 = field_6635.clientParameters.field_3333.value;
                if (var28 === undefined) {
                    var28 = '';
                }
                var1.packet.method_643(var28);
                var1.packet.method_188(field_6635.clientParameters.field_3332.value);
                (var1 as typeof var1 & { packet: { method_188: (arg0: unknown) => void } }).packet.method_188(
                    field_6635.clientParameters.field_3996.value
                );
                (var1 as typeof var1 & { packet: { method_643: (arg0: unknown) => void } }).packet.method_643(
                    field_6635.clientParameters.field_3331.value
                );
                (var1 as typeof var1 & { packet: { method_179: (arg0: unknown) => void } }).packet.method_179(field_6635.method_3758());
                method_5266(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 855 obf: bootstrap._jdn
                                method_188: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_672: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_672(field_6641, var4, var1.packet.getPos());
                const var29 = var1.packet.getPos() - var23;
                var1.packet.setPos(1);
                var1.packet.method_178(var29);
                var1.packet.setPos(3 + var29);
            }
            field_6639!.method_1156(
                var1 as typeof var1 & {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6639!.method_3127();
            const var30 = (Isaac as ((arg0: { field_2495: number[] | null }) => Isaac) & typeof Isaac)({
                field_2495: field_6641
            });
            for (let var31 = 0; var31 < 4; var31++) {
                field_6641![var31] += 50;
            }
            const var32 = (Isaac as ((arg0: { field_2495: number[] | null }) => Isaac) & typeof Isaac)({
                field_2495: field_6641
            });
            field_6639!.method_3130(var30, var32);
            field_6641 = null;
            field_6691 = field_6666;
        }
        if (field_6691 === field_6666) {
            if (field_6639!.method_3128() < 1) {
                return;
            }
            var2 = field_6639!.method_3129(1) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6705 = var2.g1();
            field_6691 = field_6669;
        }
        if (field_6691 === field_6669) {
            if (field_6705 === LoginReply.field_3891) {
                field_6691 = field_6672;
            } else if (field_6705 === LoginReply.field_3871) {
                field_6691 = field_6670;
                method_5259(field_6705);
                return;
            } else if (field_6705 === LoginReply.field_3922) {
                field_6651 = field_6705;
                field_6691 = field_6685;
            } else if (field_6705 === LoginReply.field_3872) {
                if (field_6638 === field_6637) {
                    if (field_6635.getMainState() === ClientState.field_788) {
                        field_6635.method_3122(ClientState.field_789);
                    }
                    field_6691 = field_6688;
                } else {
                    field_6691 = field_6677;
                }
            } else if (field_6705 === LoginReply.field_3885) {
                field_6639!.field_3997 = -2;
                field_6691 = field_6683;
            } else if (field_6705 === LoginReply.field_3893 && field_6648 < field_6656 - 1) {
                field_6647 = 0;
                field_6648++;
                field_6691 = field_6658;
                field_6639!.method_3124();
                return;
            } else if (field_6705 === LoginReply.field_3912) {
                field_6691 = field_6684;
                method_5259(field_6705);
                return;
            } else if (field_6638 === field_6636 && field_6705 === LoginReply.field_3919 && field_6635.getMainState() !== ClientState.field_787) {
                if (field_6709 !== LoginReply.field_3922) {
                    method_5259(field_6705);
                }
                return;
            } else if (field_6640 && !field_6693 && field_6694 != -1 && field_6705 === LoginReply.field_3905) {
                field_6693 = true;
                field_6647 = 0;
                field_6691 = field_6658;
                field_6639!.method_3124();
                return;
            } else {
                field_6691 = field_6657;
                method_5259(field_6705);
                field_6639!.method_3124();
                method_5260();
                return;
            }
        }
        if (field_6691 === field_6671) {
            field_6639!.method_3126();
            var1 = field_6639!.method_1157(LoginProt.field_2779) as {
                // 855 obf: bootstrap._eem
                packet: Packet;
            };
            field_6639!.method_1156(
                var1 as typeof var1 & {
                    packet: {
                        method_178: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_188: (arg0: unknown) => void;
                        method_179: (arg0: unknown) => void;
                        pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_643: (arg0: unknown) => void;
                        method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_6639!.method_3127();
            field_6691 = field_6666;
            return;
        }
        if (field_6691 === field_6672) {
            if (field_6639!.method_3128() < 1) {
                return;
            }
            var2 = field_6639!.method_3129(1) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            const var33 = var2.g1();
            field_6700 = var33 * GameShell.field_583;
            field_6691 = field_6657;
            method_5259(LoginReply.field_3891);
            field_6639!.method_3124();
            method_5260();
            return;
        }
        if (field_6691 === field_6684) {
            if (field_6639!.method_3128() < 2) {
                return;
            }
            var2 = field_6639!.method_3129(2) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6703 = var2.method_142();
            field_6691 = field_6666;
            return;
        }
        if (field_6691 === field_6687) {
            if (field_6639!.method_3128() < 4) {
                return;
            }
            var2 = field_6639!.method_3129(4) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6653 = var2.g4();
            var2.setPos(0);
            field_6691 = field_6657;
            method_5259(LoginReply.field_3923);
            field_6639!.method_3124();
            method_5260();
            return;
        }
        if (field_6691 === field_6682) {
            if (field_6651 === LoginReply.field_3899) {
                if (field_6639!.method_3128() < 1) {
                    return;
                }
                var2 = field_6639!.method_3129(1) as {
                    // 855 obf: bootstrap._jeg
                    g1: () => number;

                    // 855 obf: bootstrap._jei
                    method_142: () => number;

                    // 855 obf: bootstrap._jgf
                    method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jfk
                    method_661: (arg0?: boolean) => string;

                    // 855 obf: bootstrap._jer
                    method_651: () => Int64Parts;

                    // 855 obf: bootstrap._jem
                    g4: () => number;

                    // 855 obf: bootstrap._jde
                    setPos: (arg0: number) => void;

                    // 855 obf: bootstrap._jfm
                    method_663: (arg0: unknown) => string;

                    // 855 obf: bootstrap._jfo
                    method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jdf
                    getPos: () => number;

                    // 855 obf: bootstrap._jek
                    method_648: () => number;

                    // 855 obf: bootstrap._jeq
                    method_650: () => number;

                    // 855 obf: bootstrap._jeh
                    method_145: () => number;

                    // 855 obf: bootstrap._jep
                    method_649: () => number;

                    // 855 obf: bootstrap._jfp
                    method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jeo
                    g4s: () => number;
                };
                field_6702 = var2.g1();
            } else if (field_6651 === LoginReply.field_3915) {
                if (field_6639!.method_3128() < 3) {
                    return;
                }
                var2 = field_6639!.method_3129(3) as {
                    // 855 obf: bootstrap._jeg
                    g1: () => number;

                    // 855 obf: bootstrap._jei
                    method_142: () => number;

                    // 855 obf: bootstrap._jgf
                    method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jfk
                    method_661: (arg0?: boolean) => string;

                    // 855 obf: bootstrap._jer
                    method_651: () => Int64Parts;

                    // 855 obf: bootstrap._jem
                    g4: () => number;

                    // 855 obf: bootstrap._jde
                    setPos: (arg0: number) => void;

                    // 855 obf: bootstrap._jfm
                    method_663: (arg0: unknown) => string;

                    // 855 obf: bootstrap._jfo
                    method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jdf
                    getPos: () => number;

                    // 855 obf: bootstrap._jek
                    method_648: () => number;

                    // 855 obf: bootstrap._jeq
                    method_650: () => number;

                    // 855 obf: bootstrap._jeh
                    method_145: () => number;

                    // 855 obf: bootstrap._jep
                    method_649: () => number;

                    // 855 obf: bootstrap._jfp
                    method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jeo
                    g4s: () => number;
                };
                field_6702 = var2.g1();
                field_6701 = var2.method_142();
            } else {
                {
                    throw new Error();
                }
            }

            field_6691 = field_6657;
            method_5259(field_6651);
            field_6639!.method_3124();
            method_5260();
            if (field_6635.getMainState() === ClientState.field_785) {
                field_6635.field_3329.method_3620(true);
                field_6699 = field_6651;
            }
            return;
        }
        if (field_6691 === field_6685) {
            if (field_6639!.method_3128() < 2) {
                return;
            }
            var2 = field_6639!.method_3129(2) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6650 = var2.method_142();
            field_6691 = field_6686;
            return;
        }
        if (field_6691 === field_6686) {
            if (field_6639!.method_3128() < field_6650) {
                return;
            }
            var2 = field_6639!.method_3129(field_6650) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            const var34 = var2.method_663(field_6650);
            try {
                (window as typeof window & { openjs: (url: string) => void }).openjs(var34);
            } catch ($ex) {}
            method_5259(field_6651);
            if (field_6638 === field_6636 && field_6635.getMainState() !== ClientState.field_787) {
                field_6691 = field_6666;
            } else {
                field_6691 = field_6657;
                field_6639!.method_3124();
                method_5260();
            }
            return;
        }
        if (field_6691 === field_6688) {
            if (field_6639!.method_3128() < 2) {
                return;
            }
            var2 = field_6639!.method_3129(2) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6639!.field_3997 = var2.method_142();
            field_6691 = field_6689;
        }
        if (field_6691 === field_6689) {
            if (field_6639!.method_3128() < field_6639!.field_3997) {
                return;
            }
            var2 = field_6639!.method_3129(field_6639!.field_3997) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6708 = Packet(field_6639!.field_3997);
            var2.method_664(field_6708.getData(), 0, field_6639!.field_3997);
            field_6691 = field_6690;
        }
        if (field_6691 === field_6690) {
            field_6708!.setPos(0);
            const var35 = field_6708!.g1() === 1;
            const var36 = field_6635.field_1634.method_3535();
            const var37 = field_6635.field_1322.method_3563().method_3537();
            while (field_6708!.getPos() < field_6708!.getSize()) {
                const var38 = var36.method_3639(field_6708);
                if (var38 === null) {
                    return;
                }
                const var39 = var36.list(var38.id);
                (var37.setVarValue as (arg0: unknown, arg1: unknown) => void)(var39, var38.value);
            }
            field_6708 = undefined;
            if (var35) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_2779.field_1435,
                    LoginProt.field_2779.field_1436,
                    undefined
                );
                field_6639!.method_1156(
                    var1 as typeof var1 & {
                        packet: {
                            method_178: (arg0: unknown) => void;
                            getPos: () => unknown;
                            method_188: (arg0: unknown) => void;
                            method_179: (arg0: unknown) => void;
                            pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                            setPos: (arg0: number) => void;
                            method_643: (arg0: unknown) => void;
                            method_637: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                            method_672: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        };
                    }
                );
                field_6639!.method_3127();
                field_6691 = field_6673;
            } else {
                field_6691 = field_6688;
                return;
            }
        }
        if (field_6691 === field_6673) {
            if (field_6639!.method_3128() < 1) {
                return;
            }
            var2 = field_6639!.method_3129(1) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6706 = var2.g1();
            field_6691 = field_6676;
        }
        if (field_6691 === field_6676) {
            if (field_6706 === LoginReply.field_3899 || field_6706 === LoginReply.field_3915) {
                field_6651 = field_6706;
                field_6691 = field_6682;
            } else if (field_6706 !== LoginReply.field_3872) {
                field_6691 = field_6657;
                method_5259(field_6706);
                field_6639!.method_3124();
                method_5260();
                if (field_6635.getMainState() === ClientState.field_785) {
                    method_5256(true);
                    field_6699 = field_6706;
                }
                return;
            } else {
                field_6691 = field_6677;
            }
        }
        if (field_6691 === field_6677) {
            if (field_6639!.method_3128() < 1) {
                return;
            }
            var2 = field_6639!.method_3129(1) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6649 = var2.g1();
            field_6691 = field_6678;
            return;
        }
        if (field_6691 === field_6683) {
            if (field_6639!.field_3997 === -2) {
                if (field_6639!.method_3128() < 2) {
                    return;
                }
                var2 = field_6639!.method_3129(2) as {
                    // 855 obf: bootstrap._jeg
                    g1: () => number;

                    // 855 obf: bootstrap._jei
                    method_142: () => number;

                    // 855 obf: bootstrap._jgf
                    method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jfk
                    method_661: (arg0?: boolean) => string;

                    // 855 obf: bootstrap._jer
                    method_651: () => Int64Parts;

                    // 855 obf: bootstrap._jem
                    g4: () => number;

                    // 855 obf: bootstrap._jde
                    setPos: (arg0: number) => void;

                    // 855 obf: bootstrap._jfm
                    method_663: (arg0: unknown) => string;

                    // 855 obf: bootstrap._jfo
                    method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jdf
                    getPos: () => number;

                    // 855 obf: bootstrap._jek
                    method_648: () => number;

                    // 855 obf: bootstrap._jeq
                    method_650: () => number;

                    // 855 obf: bootstrap._jeh
                    method_145: () => number;

                    // 855 obf: bootstrap._jep
                    method_649: () => number;

                    // 855 obf: bootstrap._jfp
                    method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jeb
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                    // 855 obf: bootstrap._jeo
                    g4s: () => number;
                };
                var2.setPos(0);
                field_6639!.field_3997 = var2.method_142();
            }
            if (field_6639!.method_3128() < field_6639!.field_3997) {
                return;
            }
            var2 = field_6639!.method_3129(field_6639!.field_3997) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            field_6691 = field_6657;
            method_5259(LoginReply.field_3885);
            field_6655 = false;
            field_6635.method_3122(ClientState.field_787);
            field_6635.method_1149().method_3051(true);
            var2.setPos(0);
            field_6635.field_1583.method_3627(
                var2 as {
                    g1: () => number;
                    method_142: () => unknown;
                    method_673: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_661: (arg0?: boolean) => unknown;
                    method_651: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_663: (arg0: unknown) => unknown;
                    method_664: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_648: () => unknown;
                    method_650: () => number;
                    method_145: () => unknown;
                    method_649: () => number;
                    method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                    g4s: () => number;
                },
                field_6639!.field_3997
            );
            if (var2.getPos() !== field_6639!.field_3997) {
                {
                    throw new Error();
                }
            }
            {
                field_6635.field_2774.method_2394().method_2365(field_6635);
            }
            return;
        }
        if (field_6691 === field_6678) {
            if (field_6639!.method_3128() < field_6649) {
                return;
            }
            var2 = field_6639!.method_3129(field_6649) as {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jgf
                method_673: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jfk
                method_661: (arg0?: boolean) => string;

                // 855 obf: bootstrap._jer
                method_651: () => Int64Parts;

                // 855 obf: bootstrap._jem
                g4: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jfm
                method_663: (arg0: unknown) => string;

                // 855 obf: bootstrap._jfo
                method_664: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jek
                method_648: () => number;

                // 855 obf: bootstrap._jeq
                method_650: () => number;

                // 855 obf: bootstrap._jeh
                method_145: () => number;

                // 855 obf: bootstrap._jep
                method_649: () => number;

                // 855 obf: bootstrap._jfp
                method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeb
                pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;

                // 855 obf: bootstrap._jeo
                g4s: () => number;
            };
            const var40 = (
                UserDetails as ((arg0: {
                    field_3189: {
                        // 855 obf: bootstrap._cle
                        field_2463: {
                            method_3876: () => unknown;
                            method_3877: () => void;
                            method_2440: () =>
                                | { method_3133: () => unknown }
                                | { method_3134: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_1781: (arg0: unknown) => unknown };
                            method_3132: () =>
                                { method_3133: () => unknown } | { method_3134: () => unknown } | { getWorldID: () => number };
                            method_3878: () => unknown;
                            method_3879: (arg0: {
                                // 855 obf: bootstrap._orm
                                getWorldID: () => unknown;
                            }) => void;
                            method_2288: () => unknown;
                            method_3806: () => void;
                        };
                        // 855 obf: bootstrap._clt
                        field_1579: { method_3650: () => void; method_3123: () => unknown; method_1155: () => unknown };

                        // 855 obf: bootstrap._cjz
                        method_3122: (arg0: number) => void;
                        // 855 obf: bootstrap._clm
                        field_3537: typeof AccountCreationManager;

                        // 855 obf: bootstrap._cjx
                        getMainState: () => number;
                        // 855 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_1633: { value: { id: number } };
                            field_3332: { value: number };
                            field_2739: { value: { id: number } };
                            field_3641: { value: string };
                            field_2770: { value: unknown };
                            field_2769: { value: unknown };
                            field_2772: { value: unknown };
                            field_2771: { value: unknown };
                            field_3333: { value: string };
                            field_3334: { value: unknown };
                            field_3995: { value: unknown };
                            field_3996: { value: unknown };
                            field_3331: { value: unknown };
                            field_2767: { value: unknown };
                            field_3326: { value: unknown };
                        };
                        // 855 obf: bootstrap._cnv
                        field_3616: typeof ClientWatch;
                        // 855 obf: bootstrap._bi
                        field_129: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 855 obf: bootstrap._ckn
                        method_1315: () => { field_1904: { getValue: () => unknown } } | { encode$0: () => unknown };

                        // 855 obf: bootstrap._cjr
                        method_3582: () => {
                            method_2912: (arg0: {
                                method_178: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_188: (arg0: unknown) => unknown;
                                method_179: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_643: (arg0: unknown) => unknown;
                                method_637: (arg0: unknown) => unknown;
                                method_672: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 855 obf: bootstrap._cko
                        method_3135: () => { serialize: () => unknown };

                        // 855 obf: bootstrap._cjv
                        method_3758: () => unknown;
                        // 855 obf: bootstrap._cie
                        field_3329: { method_3620: (arg0: boolean) => void };
                        // 855 obf: bootstrap._il
                        field_1634: {
                            method_3535: () => {
                                method_3639: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 855 obf: bootstrap._bwq
                        field_1322: { method_3563: () => { method_3537: () => { setVarValue: unknown } }; method_2287: () => number };

                        // 855 obf: bootstrap._cka
                        method_1149: () => { method_3051: (arg0: boolean) => void };
                        // 855 obf: bootstrap._cmw
                        field_1583: {
                            method_3627: (
                                arg0: {
                                    g1: () => number;
                                    method_142: () => unknown;
                                    method_673: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_661: (arg0?: boolean) => unknown;
                                    method_651: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_663: (arg0: unknown) => unknown;
                                    method_664: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_648: () => unknown;
                                    method_650: () => number;
                                    method_145: () => unknown;
                                    method_649: () => number;
                                    method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 855 obf: bootstrap._cnr
                        field_2774: typeof MainLogicManager;

                        // 855 obf: bootstrap._ckc
                        method_3136: (arg0: {
                            method_3090: (arg0: number) => void;
                            method_3091: (arg0: number) => void;
                            method_3092: (arg0: boolean) => void;
                            method_3095: (arg0: boolean) => void;
                            method_3097: (arg0: boolean) => void;
                            method_3108: (arg0: unknown) => void;
                            method_3101: (arg0: boolean) => void;
                            method_3093: (arg0: unknown) => void;
                            method_3116: (arg0: number) => void;
                            method_3115: (arg0: unknown) => void;
                            method_3103: (arg0: Int64Parts) => void;
                            method_3102: (arg0: boolean) => void;
                            method_3106: (arg0: number) => void;
                            method_3107: (arg0: number) => void;
                            method_3098: (arg0: unknown) => void;
                            method_3099: (arg0: unknown) => void;
                            method_3111: (arg0: unknown) => void;
                            method_3112: (arg0: number) => void;
                            method_3100: (arg0: number) => void;
                            method_3104: (arg0: unknown) => void;
                            method_3105: (arg0: unknown) => void;
                            method_3094: (arg0: boolean) => void;
                            method_2987: (arg0: unknown) => void;
                            method_3114: (arg0: number) => void;
                            method_3113: (arg0: number) => void;
                            method_1152: () => number;
                            method_2490: () => boolean;
                            method_3096: () => unknown;
                            method_2489: () => boolean;
                        }) => void;

                        // 855 obf: bootstrap._ckl
                        method_3880: (arg0: { method_3867: (arg0: boolean) => void; method_3868: (arg0: boolean) => void }) => void;
                        // 855 obf: bootstrap._clw
                        field_3325: typeof ChatHistory;
                        // 855 obf: bootstrap._cmh
                        field_3669: typeof FriendChatManager;
                        // 855 obf: bootstrap._cmb
                        field_3647: typeof ClanManager;
                        // 855 obf: bootstrap._cmd
                        field_3648: typeof PlayerGroupManager;
                        // 855 obf: bootstrap._bj
                        js5ResourceProvider: { method_155: (arg0: unknown) => unknown };
                    };
                }) => UserDetails) &
                    typeof UserDetails
            )({
                field_3189: field_6635
            });
            (field_6635.method_3136 as ((arg0: typeof var40) => void) & typeof field_6635.method_3136)(var40);
            const var41 = (
                class_71 as ((arg0: {
                    field_3189: {
                        // 855 obf: bootstrap._cle
                        field_2463: {
                            method_3876: () => unknown;
                            method_3877: () => void;
                            method_2440: () =>
                                | { method_3133: () => unknown }
                                | { method_3134: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_1781: (arg0: unknown) => unknown };
                            method_3132: () =>
                                { method_3133: () => unknown } | { method_3134: () => unknown } | { getWorldID: () => number };
                            method_3878: () => unknown;
                            method_3879: (arg0: {
                                // 855 obf: bootstrap._orm
                                getWorldID: () => unknown;
                            }) => void;
                            method_2288: () => unknown;
                            method_3806: () => void;
                        };
                        // 855 obf: bootstrap._clt
                        field_1579: { method_3650: () => void; method_3123: () => unknown; method_1155: () => unknown };

                        // 855 obf: bootstrap._cjz
                        method_3122: (arg0: number) => void;
                        // 855 obf: bootstrap._clm
                        field_3537: typeof AccountCreationManager;

                        // 855 obf: bootstrap._cjx
                        getMainState: () => number;
                        // 855 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_1633: { value: { id: number } };
                            field_3332: { value: number };
                            field_2739: { value: { id: number } };
                            field_3641: { value: string };
                            field_2770: { value: unknown };
                            field_2769: { value: unknown };
                            field_2772: { value: unknown };
                            field_2771: { value: unknown };
                            field_3333: { value: string };
                            field_3334: { value: unknown };
                            field_3995: { value: unknown };
                            field_3996: { value: unknown };
                            field_3331: { value: unknown };
                            field_2767: { value: unknown };
                            field_3326: { value: unknown };
                        };
                        // 855 obf: bootstrap._cnv
                        field_3616: typeof ClientWatch;
                        // 855 obf: bootstrap._bi
                        field_129: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 855 obf: bootstrap._ckn
                        method_1315: () => { field_1904: { getValue: () => unknown } } | { encode$0: () => unknown };

                        // 855 obf: bootstrap._cjr
                        method_3582: () => {
                            method_2912: (arg0: {
                                method_178: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_188: (arg0: unknown) => unknown;
                                method_179: (arg0: unknown) => unknown;
                                pArrayBuffer: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_643: (arg0: unknown) => unknown;
                                method_637: (arg0: unknown) => unknown;
                                method_672: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 855 obf: bootstrap._cko
                        method_3135: () => { serialize: () => unknown };

                        // 855 obf: bootstrap._cjv
                        method_3758: () => unknown;
                        // 855 obf: bootstrap._cie
                        field_3329: { method_3620: (arg0: boolean) => void };
                        // 855 obf: bootstrap._il
                        field_1634: {
                            method_3535: () => {
                                method_3639: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 855 obf: bootstrap._bwq
                        field_1322: { method_3563: () => { method_3537: () => { setVarValue: unknown } }; method_2287: () => number };

                        // 855 obf: bootstrap._cka
                        method_1149: () => { method_3051: (arg0: boolean) => void };
                        // 855 obf: bootstrap._cmw
                        field_1583: {
                            method_3627: (
                                arg0: {
                                    g1: () => number;
                                    method_142: () => unknown;
                                    method_673: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_661: (arg0?: boolean) => unknown;
                                    method_651: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_663: (arg0: unknown) => unknown;
                                    method_664: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_648: () => unknown;
                                    method_650: () => number;
                                    method_145: () => unknown;
                                    method_649: () => number;
                                    method_665: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                                    g4s: () => number;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 855 obf: bootstrap._cnr
                        field_2774: typeof MainLogicManager;

                        // 855 obf: bootstrap._ckc
                        method_3136: (arg0: {
                            method_3090: (arg0: number) => void;
                            method_3091: (arg0: number) => void;
                            method_3092: (arg0: boolean) => void;
                            method_3095: (arg0: boolean) => void;
                            method_3097: (arg0: boolean) => void;
                            method_3108: (arg0: unknown) => void;
                            method_3101: (arg0: boolean) => void;
                            method_3093: (arg0: unknown) => void;
                            method_3116: (arg0: number) => void;
                            method_3115: (arg0: unknown) => void;
                            method_3103: (arg0: Int64Parts) => void;
                            method_3102: (arg0: boolean) => void;
                            method_3106: (arg0: number) => void;
                            method_3107: (arg0: number) => void;
                            method_3098: (arg0: unknown) => void;
                            method_3099: (arg0: unknown) => void;
                            method_3111: (arg0: unknown) => void;
                            method_3112: (arg0: number) => void;
                            method_3100: (arg0: number) => void;
                            method_3104: (arg0: unknown) => void;
                            method_3105: (arg0: unknown) => void;
                            method_3094: (arg0: boolean) => void;
                            method_2987: (arg0: unknown) => void;
                            method_3114: (arg0: number) => void;
                            method_3113: (arg0: number) => void;
                            method_1152: () => number;
                            method_2490: () => boolean;
                            method_3096: () => unknown;
                            method_2489: () => boolean;
                        }) => void;

                        // 855 obf: bootstrap._ckl
                        method_3880: (arg0: { method_3867: (arg0: boolean) => void; method_3868: (arg0: boolean) => void }) => void;
                        // 855 obf: bootstrap._clw
                        field_3325: typeof ChatHistory;
                        // 855 obf: bootstrap._cmh
                        field_3669: typeof FriendChatManager;
                        // 855 obf: bootstrap._cmb
                        field_3647: typeof ClanManager;
                        // 855 obf: bootstrap._cmd
                        field_3648: typeof PlayerGroupManager;
                        // 855 obf: bootstrap._bj
                        js5ResourceProvider: { method_155: (arg0: unknown) => unknown };
                    };
                }) => class_71) &
                    typeof class_71
            )({
                field_3189: field_6635
            });
            if (field_6638 === field_6637) {
                method_5264(var2);
                var40.method_3090(var2.g1());
                var40.method_3091(var2.g1());
                var40.method_3092(var2.g1() === 1);
                var40.method_3095(var2.g1() === 1);
                var40.method_3097(var2.g1() === 1);
                var41.method_3867(var2.g1() === 1);
                var40.method_3108(var2.method_142());
                var40.method_3101(var2.g1() === 1);
                var40.method_3093(var2.method_648());
                var41.method_3868(var2.g1() === 1);
                field_6635.clientParameters.field_2767.value = var2.method_661();
                var40.method_3116(var2.method_650() - Date.now());
            } else {
                method_5264(var2);
                var40.method_3090(var2.g1());
                var40.method_3091(var2.g1());
                var40.method_3092(var2.g1() === 1);
                var40.method_3093(var2.method_648());
                var40.method_3115(var2.method_145());
                var40.method_3095(var2.g1() === 1);
                var40.method_3097(var2.g1() === 1);
                const var42 = var2.method_651();
                var40.method_3103(var42);
                var40.method_3116(timeUntilExpiry(var42, Date.now()) - var2.method_649());
                const var43 = var2.g1();
                var40.method_3101((var43 & 1) != 0);
                var40.method_3102((var43 & 2) != 0);
                var40.method_3106(var2.g4());
                var40.method_3107(var2.g4());
                var40.method_3098(var2.method_142());
                var40.method_3099(var2.method_142());
                var40.method_3111(var2.method_142());
                var40.method_3112(var2.g4());
                var40.method_3100(var2.g1());
                var40.method_3104(var2.method_142());
                var40.method_3105(var2.method_142());
                var40.method_3094(var2.g1() === 1);
                var40.method_2987(var2.method_661(true));
                var40.method_3114(var2.g1());
                var40.method_3113(var2.g4());
                let var44 = var2.method_142();
                if (var44 === 65535) {
                    var44 = -1;
                }
                const var45 = var2.method_661(true);
                const var46 = var2.method_142();
                const var47 = var2.method_142();
                const var48 = field_6635.clientParameters.field_3326.value;
                const var49: {
                    // 855 obf: bootstrap._orm
                    getWorldID: () => number;
                } = new WorldLobbyData({
                    worldId: var44,
                    field_3992: var45,
                    field_3993: var46,
                    field_3994: var47
                });
                field_6635.field_2463.method_3879(var49);
                if (var48 !== ModeWhere.field_1115 && (var48 !== ModeWhere.field_1119 || var40.method_1152() < 2)) {
                    if ((field_6635.field_2463.method_2440() as (| { method_3133: () => unknown } | { method_3134: () => unknown } | { getWorldID: () => unknown } | { method_1781: (arg0: unknown) => unknown }) & { method_1781: (arg0: unknown) => unknown }).method_1781(field_6635.field_2463.method_2288())) {
                        field_6635.field_2463.method_3806();
                    }
                }
            }
            field_6635.method_3880(var41);
            if ((var40.method_2490() && !var40.method_3096()) || var40.method_2489()) {
                try {
                    (globalThis as typeof globalThis & { zap: () => void }).zap();
                } catch ($ex_2) {}
            } else {
                try {
                    (globalThis as typeof globalThis & { unzap: () => void }).unzap();
                } catch ($ex_3) {}
            }
            if (field_6635.clientParameters.field_3326.value === ModeWhere.field_1122) {
                JavascriptFunction.method_443(JavascriptFunction.field_772);
            }
            field_6639!.setTimeout(0);
            field_6652 = field_6635.field_1322.method_2287();
            field_6635.field_3325.method_380();
            field_6635.field_3669.method_380();
            field_6635.field_3647.method_380();
            field_6635.field_3648.method_380();
            {
                field_6635.field_2774.method_2393().method_2362(true);
            }
            if (field_6638 === field_6637) {
                field_6691 = field_6657;
                method_5259(LoginReply.field_3872);
                field_6635.method_3122(ClientState.field_787);
                return;
            } else {
                field_6691 = field_6657;
                method_5259(LoginReply.field_3872);
                field_6635.method_3122(ClientState.field_785);
                return;
            }
        }
    }
}

// 855 obf: bootstrap.bil.y
method_5261 = () => {
    const var1 = Packet(518);
    field_6641 = new Array<number>(4);
    field_6641[0] = Math.floor(Math.random() * 99999999);
    field_6641[1] = Math.floor(Math.random() * 99999999);
    field_6641[2] = Math.floor(Math.random() * 99999999);
    field_6641[3] = Math.floor(Math.random() * 99999999);
    var1.method_179(10);
    var1.method_188(field_6641[0]);
    var1.method_188(field_6641[1]);
    var1.method_188(field_6641[2]);
    var1.method_188(field_6641[3]);
    return var1;
};

// 855 obf: bootstrap.bil.aZ
method_5262 = () => {
    const var1 = method_5261();
    let var2: number;
    if (field_6694 !== -1) {
        var2 = field_6694;
    } else if (field_6695.high === -1) {
        var2 = StringTools.method_1514(field_6642);
    } else {
        var2 = field_6695.high;
    }

    field_6646 = var2;
    method_5263(var1, var2);
    var1.method_643(field_6643);
    var1.method_637(field_6697);
    var1.method_637(field_6698);
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return var1;
};

// 855 obf: bootstrap.bil.ac
method_5263 = (arg0: Packet, arg1: number): void => {
    let var1: number | undefined = undefined;

    let var2: number;
    const var3 = LocalStoragePath.method_250('totp');
    if (field_6644 !== undefined && field_6644.length === 6) {
        if (field_6645) {
            var2 = LoginState.field_3976;
        } else {
            var2 = LoginState.field_3978;
        }
    } else if (localStorage[var3 + '' + arg1] !== undefined) {
        var2 = LoginState.field_3975;
    } else {
        var2 = LoginState.field_3977;
    }

    arg0.method_179(var2);
    const selector = var2;
    if (selector === LoginState.field_3975) {
        var1 = parseInt(localStorage[var3 + '' + arg1]);
        arg0.method_188(var1);
    } else if (selector === LoginState.field_3976 || selector === LoginState.field_3978) {
        arg0.method_636(parseInt(field_6644));
        arg0.setPos(arg0.getPos() + 1);
    } else if (selector === LoginState.field_3977) {
        arg0.setPos(arg0.getPos() + 4);
    }
};

// 855 obf: bootstrap.bil.aJ
method_5264 = (arg0): void => {
    const var1 = arg0.g1() === 1;
    if (var1) {
        let var2 = 0;
        const var3 = new ArrayBuffer(4);
        arg0.method_665(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        arg0.pArrayBuffer(var3, 0, 4);
        arg0.setPos(arg0.getPos() - 4);
        var2 = arg0.g4s();
        const var4 = LocalStoragePath.method_250('totp');
        localStorage[var4 + '' + field_6646] = var2;
    }
};

// 855 obf: bootstrap.bil.aM
method_5265 = (): boolean => {
    let var1 = true;
    {
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_389) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_390) === null) {
            var1 = false;
        }
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_391) === null) {
        var1 = false;
    }
    {
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_392) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_393) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_394) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.JS5_SPRITES) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_420) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_421) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_422) === null) {
            var1 = false;
        }
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_396) === null) {
        var1 = false;
    }
    {
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_397) === null) {
            var1 = false;
        }
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_399) === null) {
        var1 = false;
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_400) === null) {
        var1 = false;
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_401) === null) {
        var1 = false;
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_402) === null) {
        var1 = false;
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_403) === null) {
        var1 = false;
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_404) === null) {
        var1 = false;
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_405) === null) {
        var1 = false;
    }
    {
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_406) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_409) === null) {
            var1 = false;
        }
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_410) === null) {
            var1 = false;
        }
    }
    if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_411) === null) {
        var1 = false;
    }
    {
        if (field_6635.js5ResourceProvider.method_155(Js5Archive.field_412) === null) {
            var1 = false;
        }
    }
    return var1;
};

// 855 obf: bootstrap.bil.e
method_5266 = (arg0): void => {
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_389) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_390) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_391) as { method_1592: () => unknown }).method_1592());
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_392) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_393) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_394) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(
        true
            ? (
                  field_6635.js5ResourceProvider.method_155(Js5Archive.JS5_SPRITES) as {
                      method_1592: () => unknown;
                  }
              ).method_1592()
            : {}
    );
    arg0.method_188(0);
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_396) as { method_1592: () => unknown }).method_1592());
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_397) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(0);
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_399) as { method_1592: () => unknown }).method_1592());
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_400) as { method_1592: () => unknown }).method_1592());
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_401) as { method_1592: () => unknown }).method_1592());
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_402) as { method_1592: () => unknown }).method_1592());
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_403) as { method_1592: () => unknown }).method_1592());
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_404) as { method_1592: () => unknown }).method_1592());
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_405) as { method_1592: () => unknown }).method_1592());
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_406) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(0);
    arg0.method_188(0);
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_409) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_410) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188((field_6635.js5ResourceProvider.method_155(Js5Archive.field_411) as { method_1592: () => unknown }).method_1592());
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_412) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(0);
    arg0.method_188(0);
    arg0.method_188(0);
    arg0.method_188(0);
    arg0.method_188(0);
    arg0.method_188(0);
    arg0.method_188(0);
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_420) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_421) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(
        true ? (field_6635.js5ResourceProvider.method_155(Js5Archive.field_422) as { method_1592: () => unknown }).method_1592() : {}
    );
    arg0.method_188(0);
    arg0.method_188(0);
    arg0.method_188(0);
};
