import type { class_9 } from '../../unidentified/class_9';
import type { ChatHistory } from '../chat/ChatHistory';
import type { ClientWatch } from '../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../logic/MainLogicManager';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { AccountCreationManager } from './AccountCreationManager';
import { Packet, type Int64Parts } from '../../bytepacking/Packet';
import { ModeWhere } from '../../constants/ModeWhere';
import { Isaac } from '../../encryption/Isaac';
import { GameShell } from '../../framework/baseapp/GameShell';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { class_8 } from '../../unidentified/class_8';
import { class_84 } from '../../unidentified/class_84';
import { class_1 } from '../../unidentified/class_1';
import { class_11 } from '../../unidentified/class_11';
import { class_23 } from '../../unidentified/class_23';
import { ClientState } from '../ClientState';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { JavascriptFunction } from '../web/JavascriptFunction';

// 783 obf: bootstrap.bxr.G
let method_4624: () => void;
// 783 obf: bootstrap.bxr.B
let method_4625: (arg0: boolean) => void;
// 783 obf: bootstrap.bxr.aa
let method_4626: (arg0: boolean) => void;
// 783 obf: bootstrap.bxr.aJ
let method_4627: (
    arg0: number,
    arg1: {
        // 783 obf: bootstrap._dvw
        method_2856: () => void;

        // 783 obf: bootstrap._dvh
        method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

        // 783 obf: bootstrap._dvk
        method_2259: () => unknown;

        // 783 obf: bootstrap._dwd
        method_2858: () => void;

        // 783 obf: bootstrap._dwb
        method_2173: (arg0: {
            packet: {
                method_456: (arg0: unknown) => void;
                getPos: () => unknown;
                method_458: (arg0: unknown) => void;
                method_454: (arg0: unknown) => void;
                method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                setPos: (arg0: number) => void;
                method_465: (arg0: unknown) => void;
                method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
            };
        }) => void;

        // 783 obf: bootstrap._dwc
        method_2859: () => void;

        // 783 obf: bootstrap._dvn
        method_2860: () => number;

        // 783 obf: bootstrap._dvp
        method_2861: (arg0: number) => unknown;

        // 783 obf: bootstrap._dvj
        method_2862: (arg0: unknown, arg1: unknown) => void;
        // 783 obf: bootstrap._kxd
        field_3227: number;

        // 783 obf: bootstrap._dvz
        method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

        // 783 obf: bootstrap.setTimeout
        setTimeout: (arg0: number) => void;
    },
    arg2: string,
    arg3: string,
    arg4: boolean,
    arg5: boolean,
    arg6: boolean,
    arg7: Int64Parts
) => void;
// 783 obf: bootstrap.bxr.az
let method_4628: () => void;
// 783 obf: bootstrap.bxr.r
let method_4629: () => Packet;
// 783 obf: bootstrap.bxr.aI
let method_4630: () => Packet;
// 783 obf: bootstrap.bxr.ax
let method_4631: () => boolean;
// 783 obf: bootstrap.bxr.d
let method_4632: (arg0: {
    // 783 obf: bootstrap._isk
    method_458: (arg0: unknown) => void;
}) => void;

// 783 obf: bootstrap.bxr.al
let field_5737: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: {
        field_3215: { value: unknown };
        field_2271: { value: { id: number } };
        field_2272: { value: number };
        field_2270: { value: { id: number } };
        field_2269: { value: string };
        field_3216: { value: unknown };
        field_3217: { value: unknown };
        field_3218: { value: string };
        field_3219: { value: unknown };
        field_3220: { value: unknown };
        field_3221: { value: unknown };
        field_3222: { value: unknown };
        field_3223: { value: unknown };
        field_2268: { value: unknown };
    };
    // 783 obf: bootstrap._ckm
    field_3224: {
        method_2197: () => unknown;
        method_2195: () => void;
        method_2175: () =>
            | { method_1755: () => unknown }
            | { method_1758: () => unknown }
            | { getWorldID: () => unknown }
            | { method_1759: (arg0: unknown) => unknown };
        method_2174: () => { method_1755: () => unknown } | { method_1758: () => unknown };
        method_2181: () => unknown;
        method_2180: (arg0: {
            // 783 obf: bootstrap._nvr
            getWorldID: () => unknown;
        }) => void;
        method_2177: () => unknown;
        method_2188: () => void;
    };
    // 783 obf: bootstrap._clb
    field_2649: { method_2257: () => void; method_2171: () => unknown; method_2258: () => unknown };

    // 783 obf: bootstrap._cjc
    method_2668: (arg0: number) => void;
    // 783 obf: bootstrap._cks
    field_3074: typeof AccountCreationManager;

    // 783 obf: bootstrap._cjb
    getMainState: () => number;
    // 783 obf: bootstrap._clv
    field_3073: typeof ClientWatch;
    // 783 obf: bootstrap._bh
    field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

    // 783 obf: bootstrap._cjm
    method_2116: () => { field_1605: { getValue: () => unknown } } | { method_1588: () => unknown };

    // 783 obf: bootstrap._ciz
    method_2849: () => {
        method_2850: (arg0: {
            method_456: (arg0: unknown) => unknown;
            getPos: () => unknown;
            method_458: (arg0: unknown) => unknown;
            method_454: (arg0: unknown) => unknown;
            method_467: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            setPos: (arg0: unknown) => unknown;
            method_465: (arg0: unknown) => unknown;
            method_459: (arg0: unknown) => unknown;
            method_493: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        }) => void;
    };

    // 783 obf: bootstrap._cjn
    method_2851: () => { serialize: () => unknown };
    // 783 obf: bootstrap._ie
    field_2052: {
        method_2619: () => { method_1908: (arg0: Packet | undefined) => { id: number; value: unknown }; list: (arg0: number) => unknown };
    };
    // 783 obf: bootstrap._bwm
    field_1693: { method_1913: () => { method_2623: () => { method_2312: unknown } }; method_1746: () => number };

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_2443: (arg0: boolean) => void };
    // 783 obf: bootstrap._clx
    field_2702: {
        method_2505: (
            arg0: {
                g1: () => number;
                method_171: () => unknown;
                method_494: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                method_190: (arg0?: boolean) => unknown;
                method_472: () => Int64Parts;
                g4: () => number;
                setPos: (arg0: number) => void;
                method_484: (arg0: unknown) => unknown;
                method_485: (arg0: unknown, arg1: number, arg2: number) => void;
                getPos: () => number;
                method_470: () => unknown;
                method_189: () => unknown;
                method_471: () => void;
            },
            arg1: number
        ) => void;
    };
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;

    // 783 obf: bootstrap._cje
    method_2853: (arg0: {
        method_2752: (arg0: number) => void;
        method_2754: (arg0: number) => void;
        method_2756: (arg0: boolean) => void;
        method_2761: (arg0: boolean) => void;
        method_2763: (arg0: boolean) => void;
        method_2784: (arg0: unknown) => void;
        method_2771: (arg0: boolean) => void;
        method_2757: (arg0: unknown) => void;
        method_2795: (arg0: unknown) => void;
        method_2775: (arg0: Int64Parts) => void;
        method_2773: (arg0: boolean) => void;
        method_2781: (arg0: number) => void;
        method_2783: (arg0: number) => void;
        method_2765: (arg0: unknown) => void;
        method_2767: (arg0: unknown) => void;
        method_2788: (arg0: unknown) => void;
        method_2789: (arg0: number) => void;
        method_2769: (arg0: number) => void;
        method_2777: (arg0: unknown) => void;
        method_2779: (arg0: unknown) => void;
        method_2759: (arg0: boolean) => void;
        method_2376: (arg0: unknown) => void;
        method_2794: (arg0: number) => void;
        method_2792: (arg0: number) => void;
        method_2249: () => number;
        method_2755: () => boolean;
        method_2762: () => unknown;
        method_2770: () => boolean;
    }) => void;

    // 783 obf: bootstrap._cjk
    method_2854: (arg0: { method_2708: (arg0: boolean) => void; method_2711: (arg0: boolean) => void }) => void;
    // 783 obf: bootstrap._cld
    field_2676: typeof ChatHistory;
    // 783 obf: bootstrap._clj
    field_3225: typeof class_9;
    // 783 obf: bootstrap._clh
    field_3226: typeof ClanManager;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: { method_309: (arg0: unknown) => unknown };
};
// 783 obf: bootstrap.bxr.aR
const field_5738 = 100;
// 783 obf: bootstrap.bxr.W
const field_5739 = 200;
// 783 obf: bootstrap.bxr.Z
let field_5740 = -1;
// 783 obf: bootstrap.bxr.m
let field_5741: {
    // 783 obf: bootstrap._dvw
    method_2856: () => void;

    // 783 obf: bootstrap._dvh
    method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 783 obf: bootstrap._dvk
    method_2259: () => unknown;

    // 783 obf: bootstrap._dwd
    method_2858: () => void;

    // 783 obf: bootstrap._dwb
    method_2173: (arg0: {
        packet: {
            method_456: (arg0: unknown) => void;
            getPos: () => unknown;
            method_458: (arg0: unknown) => void;
            method_454: (arg0: unknown) => void;
            method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
            setPos: (arg0: number) => void;
            method_465: (arg0: unknown) => void;
            method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
            method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
        };
    }) => void;

    // 783 obf: bootstrap._dwc
    method_2859: () => void;

    // 783 obf: bootstrap._dvn
    method_2860: () => number;

    // 783 obf: bootstrap._dvp
    method_2861: (arg0: number) => unknown;

    // 783 obf: bootstrap._dvj
    method_2862: (arg0: unknown, arg1: unknown) => void;
    // 783 obf: bootstrap._kxd
    field_3227: number;

    // 783 obf: bootstrap._dvz
    method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

    // 783 obf: bootstrap.setTimeout
    setTimeout: (arg0: number) => void;
} | null = null;
// 783 obf: bootstrap.bxr.R
let field_5742 = false;
// 783 obf: bootstrap.bxr.aw
let field_5743: number[] | null = null;
// 783 obf: bootstrap.bxr.aU
let field_5744 = '';
let field_5745 = '';
// 783 obf: bootstrap.bxr.f
let field_5746 = 0;
// 783 obf: bootstrap.bxr.ap
let field_5747 = 0;
// 783 obf: bootstrap.bxr.V
let field_5748: number;
// 783 obf: bootstrap.bxr.ao
let field_5749: number;
// 783 obf: bootstrap.bxr.aO
let field_5750: number;
// 783 obf: bootstrap.bxr.ak
let field_5751 = 0;
// 783 obf: bootstrap.bxr.af
let field_5752 = 0;

// 783 obf: bootstrap.bxr.av
let field_5753 = false;
// 783 obf: bootstrap.bxr.U
const field_5754 = 4;
// 783 obf: bootstrap.bxr.aq
const field_5755 = 0;
// 783 obf: bootstrap.bxr.K
const field_5756 = 10;
// 783 obf: bootstrap.bxr.h
const field_5757 = 15;
// 783 obf: bootstrap.bxr.aG
const field_5758 = 30;
// 783 obf: bootstrap.bxr.N
const field_5759 = 40;
// 783 obf: bootstrap.bxr.a
const field_5760 = 50;
// 783 obf: bootstrap.bxr.aA
const field_5761 = 60;
// 783 obf: bootstrap.bxr.s
const field_5762 = 70;
// 783 obf: bootstrap.bxr.o
const field_5763 = 80;
// 783 obf: bootstrap.bxr.aT
const field_5764 = 90;
// 783 obf: bootstrap.bxr.T
const field_5765 = 92;
// 783 obf: bootstrap.bxr.g
const field_5766 = 94;
// 783 obf: bootstrap.bxr.aK
const field_5767 = 96;
// 783 obf: bootstrap.bxr.q
const field_5768 = 100;
// 783 obf: bootstrap.bxr.k
const field_5769 = 110;
// 783 obf: bootstrap.bxr.au
const field_5770 = 120;
// 783 obf: bootstrap.bxr.M
const field_5771 = 130;
// 783 obf: bootstrap.bxr.ab
const field_5772 = 140;
// 783 obf: bootstrap.bxr.aQ
const field_5773 = 150;
// 783 obf: bootstrap.bxr.u
const field_5774 = 160;
// 783 obf: bootstrap.bxr.t
const field_5775 = 170;
// 783 obf: bootstrap.bxr.ai
const field_5776 = 180;
// 783 obf: bootstrap.bxr.ae
const field_5777 = 190;
// 783 obf: bootstrap.bxr.aV
const field_5778 = 200;
// 783 obf: bootstrap.bxr.aP
const field_5779 = 210;
// 783 obf: bootstrap.bxr.z
const field_5780 = 220;
// 783 obf: bootstrap.bxr.aF
const field_5781 = 230;
// 783 obf: bootstrap.bxr.x
const field_5782 = 240;
// 783 obf: bootstrap.bxr.ar
const field_5783 = 250;
// 783 obf: bootstrap.bxr.i
const field_5784 = 260;
// 783 obf: bootstrap.bxr.F
let field_5785 = field_5755;
// 783 obf: bootstrap.bxr.ag
const field_5786 = 1e3;
// 783 obf: bootstrap.bxr.X
let field_5787 = false;
// 783 obf: bootstrap.bxr.Y
let field_5788 = -1;
// 783 obf: bootstrap.bxr.ay
let field_5789 = {
    // 783 obf: bootstrap.bxr._hlc
    high: -1,
    // 783 obf: bootstrap.bxr._hle
    low: 0
};
// 783 obf: bootstrap.bxr.aM
let field_5790: number;
// 783 obf: bootstrap.bxr.aL
let field_5791:
    | {
          // 783 obf: bootstrap.buffer
          buffer: unknown;
      }
    | undefined = undefined;

// 783 obf: bootstrap.bxr.at
let field_5792 = {
    // 783 obf: bootstrap.bxr._hlc
    high: 0,
    // 783 obf: bootstrap.bxr._hle
    low: 0
};
// 783 obf: bootstrap.bxr.A
const field_5793 = {
    // 783 obf: bootstrap.bxr._hlc
    high: 0,
    // 783 obf: bootstrap.bxr._hle
    low: Math.floor(Math.random() * 99999999)
};
// 783 obf: bootstrap.bxr.P
let field_5794: number = class_11.field_3135;

// 783 obf: bootstrap.bxr.ad
let field_5795 = 0;

// 783 obf: bootstrap.bxr.b
let field_5796 = -1;

// 783 obf: bootstrap.bxr.n
let field_5797 = -1;

// 783 obf: bootstrap.bxr.ah
let field_5798 = 0;

// 783 obf: bootstrap.bxr.aH
let field_5799 = false;

// 783 obf: bootstrap.bxr.v
let field_5800: number;
// 783 obf: bootstrap.bxr.an
let field_5801: unknown;
// 783 obf: bootstrap.bxr.I
let field_5802: Packet | undefined = undefined;
// 783 obf: bootstrap.bxr.D
let field_5803: number = class_11.field_3135;

// 783 obf: bootstrap.bxr.aE
let field_5804: number = class_11.field_3135;

// 783 obf: bootstrap.bxr.am
let field_5805 = -1;

// 783 obf: bootstrap.bxr.c
let field_5806 = -1;

// 783 obf: bootstrap.bxr.S
const method_4633 = (): boolean => {
    return field_5785 !== field_5755;
};

// 783 obf: bootstrap.bxr.aD
const method_4634 = (): boolean => {
    if (method_4633()) {
        return false;
    }
    if (field_5737.field_3074.method_2847().id > 0) {
        return false;
    }
    if (field_5737.getMainState() === ClientState.field_3067 && !field_5753) {
        return false;
    }
    return true;
};

// 783 obf: bootstrap.bxr.Q
const method_4635 = (): void => {
    field_5785 = field_5755;
    field_5794 = class_11.field_3135;
    field_5803 = class_11.field_3135;
};

// 783 obf: bootstrap.bxr.aC
const method_4636 = (): void => {
    if (field_5791 !== undefined) {
        const var1 = new Int32Array(field_5791.buffer as Iterable<number>);
        field_5789.high = var1[0];
        field_5789.low = var1[1];
        field_5792.high = var1[2];
        field_5792.low = var1[3];
    }
};

// 783 obf: bootstrap.bxr.e
const method_4637 = (): void => {
    field_5789.high = -1;
    field_5789.low = 0;
    field_5792.high = 0;
    field_5792.low = 0;
    field_5788 = -1;
};

// 783 obf: bootstrap.bxr.G
method_4624 = () => {
    field_5753 = true;
    if (!method_4634()) {
        field_5753 = false;
        return;
    }
    method_4626(field_5753);
};

// 783 obf: bootstrap.bxr.B
method_4625 = (arg0: boolean): void => {
    method_4635();
    if (arg0) {
        field_5737.method_2668(ClientState.field_519);
        (field_5737.field_2649.method_2258() as { method_2856: () => void }).method_2856();
        method_4627(
            field_5738,
            field_5737.field_2649.method_2171() as {
                // 783 obf: bootstrap._dvw
                method_2856: () => void;

                // 783 obf: bootstrap._dvh
                method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 783 obf: bootstrap._dvk
                method_2259: () => unknown;

                // 783 obf: bootstrap._dwd
                method_2858: () => void;

                // 783 obf: bootstrap._dwb
                method_2173: (arg0: {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 783 obf: bootstrap._dwc
                method_2859: () => void;

                // 783 obf: bootstrap._dvn
                method_2860: () => number;

                // 783 obf: bootstrap._dvp
                method_2861: (arg0: number) => unknown;

                // 783 obf: bootstrap._dvj
                method_2862: (arg0: unknown, arg1: unknown) => void;
                // 783 obf: bootstrap._kxd
                field_3227: number;

                // 783 obf: bootstrap._dvz
                method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

                // 783 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            field_5744,
            field_5745,
            false,
            false,
            false,
            field_5789
        );
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex) {}
    } else {
        field_5737.method_2668(ClientState.LOGINSCREEN);
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex_2) {}
    }
};

// 783 obf: bootstrap.bxr.aa
method_4626 = (arg0: boolean) => {
    if (field_5791 !== undefined) {
        method_4636();
        method_4627(
            field_5739,
            field_5737.field_2649.method_2258() as {
                // 783 obf: bootstrap._dvw
                method_2856: () => void;

                // 783 obf: bootstrap._dvh
                method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 783 obf: bootstrap._dvk
                method_2259: () => unknown;

                // 783 obf: bootstrap._dwd
                method_2858: () => void;

                // 783 obf: bootstrap._dwb
                method_2173: (arg0: {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 783 obf: bootstrap._dwc
                method_2859: () => void;

                // 783 obf: bootstrap._dvn
                method_2860: () => number;

                // 783 obf: bootstrap._dvp
                method_2861: (arg0: number) => unknown;

                // 783 obf: bootstrap._dvj
                method_2862: (arg0: unknown, arg1: unknown) => void;
                // 783 obf: bootstrap._kxd
                field_3227: number;

                // 783 obf: bootstrap._dvz
                method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

                // 783 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg0,
            false,
            true,
            field_5789
        );
        return;
    }
    if (field_5788 !== -1) {
        method_4627(
            field_5739,
            field_5737.field_2649.method_2258() as {
                // 783 obf: bootstrap._dvw
                method_2856: () => void;

                // 783 obf: bootstrap._dvh
                method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 783 obf: bootstrap._dvk
                method_2259: () => unknown;

                // 783 obf: bootstrap._dwd
                method_2858: () => void;

                // 783 obf: bootstrap._dwb
                method_2173: (arg0: {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 783 obf: bootstrap._dwc
                method_2859: () => void;

                // 783 obf: bootstrap._dvn
                method_2860: () => number;

                // 783 obf: bootstrap._dvp
                method_2861: (arg0: number) => unknown;

                // 783 obf: bootstrap._dvj
                method_2862: (arg0: unknown, arg1: unknown) => void;
                // 783 obf: bootstrap._kxd
                field_3227: number;

                // 783 obf: bootstrap._dvz
                method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

                // 783 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg0,
            field_5789.high === -1,
            true,
            field_5789
        );
        return;
    }
    method_4637();
    method_4627(
        field_5739,
        field_5737.field_2649.method_2258() as {
            // 783 obf: bootstrap._dvw
            method_2856: () => void;

            // 783 obf: bootstrap._dvh
            method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

            // 783 obf: bootstrap._dvk
            method_2259: () => unknown;

            // 783 obf: bootstrap._dwd
            method_2858: () => void;

            // 783 obf: bootstrap._dwb
            method_2173: (arg0: {
                packet: {
                    method_456: (arg0: unknown) => void;
                    getPos: () => unknown;
                    method_458: (arg0: unknown) => void;
                    method_454: (arg0: unknown) => void;
                    method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                    setPos: (arg0: number) => void;
                    method_465: (arg0: unknown) => void;
                    method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                    method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                };
            }) => void;

            // 783 obf: bootstrap._dwc
            method_2859: () => void;

            // 783 obf: bootstrap._dvn
            method_2860: () => number;

            // 783 obf: bootstrap._dvp
            method_2861: (arg0: number) => unknown;

            // 783 obf: bootstrap._dvj
            method_2862: (arg0: unknown, arg1: unknown) => void;
            // 783 obf: bootstrap._kxd
            field_3227: number;

            // 783 obf: bootstrap._dvz
            method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

            // 783 obf: bootstrap.setTimeout
            setTimeout: (arg0: number) => void;
        },
        field_5744,
        field_5745,
        arg0,
        false,
        false,
        field_5789
    );
};

// 783 obf: bootstrap.bxr.aJ
method_4627 = (arg0: number, arg1, arg2: string, arg3: string, arg4: boolean, arg5: boolean, arg6: boolean, arg7) => {
    field_5740 = arg0;
    field_5741 = arg1;
    field_5744 = arg2;
    field_5745 = arg3;
    field_5753 = arg4;
    field_5787 = arg5;
    if (!arg6) {
        (field_5788 as typeof field_5788 & { high: number }).high = -1;
        (field_5788 as typeof field_5788 & { low: number }).low = 0;
    }
    field_5742 = arg6;
    field_5789 = arg7;
    if (!field_5742 && (field_5744 === '' || field_5745 === '')) {
        method_4640(class_11.field_3142);
        method_4628();
        return;
    }
    field_5741.method_2856();
    method_4640(class_11.field_3136);
    field_5785 = field_5756;
    field_5746 = 0;
    field_5747 = 0;
};

// 783 obf: bootstrap.bxr.ac
const method_4640 = (arg0: number): void => {
    if (field_5740 === field_5738) {
        field_5803 = arg0;
    } else {
        field_5794 = arg0;
    }
};

// 783 obf: bootstrap.bxr.az
method_4628 = (): void => {
    field_5753 = false;
};

// 783 obf: bootstrap.bxr.aS
// 783 obf: bootstrap.bxr
export class LoginManager {
    private constructor() {}

    // 783 obf: bootstrap.bxr._kvi
    static method_2863(): number {
        return field_5752;
    }

    // 783 obf: bootstrap.bxr._kvk
    static method_2864(): boolean {
        return field_5791 !== undefined;
    }

    // 783 obf: bootstrap.bxr._kvl
    static method_2865(): number {
        return field_5794;
    }

    // 783 obf: bootstrap.bxr._kvm
    static method_2866(): number {
        return field_5795;
    }

    // 783 obf: bootstrap.bxr._kvn
    static method_2867(): number {
        return field_5796;
    }

    // 783 obf: bootstrap.bxr._kvp
    static method_2868(): number {
        return field_5797;
    }

    // 783 obf: bootstrap.bxr._kvq
    static method_2869(): number {
        return field_5798;
    }

    // 783 obf: bootstrap.bxr._kvs
    static method_2870(): boolean {
        return field_5799;
    }

    // 783 obf: bootstrap.bxr._kvu
    static method_2871(): number {
        return field_5803;
    }

    // 783 obf: bootstrap.bxr._kvw
    static method_2872(): number {
        return field_5804;
    }

    // 783 obf: bootstrap.bxr._kvx
    static method_2873(arg0: number): void {
        field_5804 = arg0;
    }

    // 783 obf: bootstrap.bxr._kvz
    static method_2874(): number {
        return field_5805;
    }

    // 783 obf: bootstrap.bxr._kwa
    static method_2875(arg0: number): void {
        field_5805 = arg0;
    }

    // 783 obf: bootstrap.bxr._kwb
    static method_2876(): number {
        return field_5806;
    }

    // 783 obf: bootstrap.bxr._kwd
    static method_2877(arg0: number): void {
        field_5806 = arg0;
    }

    // 783 obf: bootstrap.bxr._bg
    static method_1(arg0: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: {
            field_3215: { value: unknown };
            field_2271: { value: { id: number } };
            field_2272: { value: unknown };
            field_2270: { value: { id: number } };
            field_2269: { value: string };
            field_3216: { value: unknown };
            field_3217: { value: unknown };
            field_3218: { value: string };
            field_3219: { value: unknown };
            field_3220: { value: unknown };
            field_3221: { value: unknown };
            field_3222: { value: unknown };
            field_3223: { value: unknown };
            field_2268: { value: unknown };
        };
        // 783 obf: bootstrap._ckm
        field_3224: {
            method_2197: () => unknown;
            method_2195: () => void;
            method_2175: () =>
                | { method_1755: () => unknown }
                | { method_1758: () => unknown }
                | { getWorldID: () => unknown }
                | { method_1759: (arg0: unknown) => unknown };
            method_2174: () => { method_1755: () => unknown } | { method_1758: () => unknown };
            method_2181: () => unknown;
            method_2180: (arg0: {
                // 783 obf: bootstrap._nvr
                getWorldID: () => unknown;
            }) => void;
            method_2177: () => unknown;
            method_2188: () => void;
        };
        // 783 obf: bootstrap._clb
        field_2649: { method_2257: () => void; method_2171: () => unknown; method_2258: () => unknown };

        // 783 obf: bootstrap._cjc
        method_2668: (arg0: number) => void;
        // 783 obf: bootstrap._cks
        field_3074: typeof AccountCreationManager;

        // 783 obf: bootstrap._cjb
        getMainState: () => number;
        // 783 obf: bootstrap._clv
        field_3073: typeof ClientWatch;
        // 783 obf: bootstrap._bh
        field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

        // 783 obf: bootstrap._cjm
        method_2116: () => { field_1605: { getValue: () => unknown } } | { method_1588: () => unknown };

        // 783 obf: bootstrap._ciz
        method_2849: () => {
            method_2850: (arg0: {
                method_456: (arg0: unknown) => unknown;
                getPos: () => unknown;
                method_458: (arg0: unknown) => unknown;
                method_454: (arg0: unknown) => unknown;
                method_467: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                setPos: (arg0: unknown) => unknown;
                method_465: (arg0: unknown) => unknown;
                method_459: (arg0: unknown) => unknown;
                method_493: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            }) => void;
        };

        // 783 obf: bootstrap._cjn
        method_2851: () => { serialize: () => unknown };
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2619: () => {
                method_1908: (arg0: Packet | undefined) => { id: unknown; value: unknown };
                list: (arg0: number) => unknown;
            };
        };
        // 783 obf: bootstrap._bwm
        field_1693: { method_1913: () => { method_2623: () => { method_2312: unknown } }; method_1746: () => number };

        // 783 obf: bootstrap._cjd
        method_1744: () => { method_2443: (arg0: boolean) => void };
        // 783 obf: bootstrap._clx
        field_2702: {
            method_2505: (
                arg0: {
                    g1: () => number;
                    method_171: () => unknown;
                    method_494: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_190: (arg0?: boolean) => unknown;
                    method_472: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_484: (arg0: unknown) => unknown;
                    method_485: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_470: () => unknown;
                    method_189: () => unknown;
                    method_471: () => void;
                },
                arg1: number
            ) => void;
        };
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;

        // 783 obf: bootstrap._cje
        method_2853: (arg0: {
            method_2752: (arg0: number) => void;
            method_2754: (arg0: number) => void;
            method_2756: (arg0: boolean) => void;
            method_2761: (arg0: boolean) => void;
            method_2763: (arg0: boolean) => void;
            method_2784: (arg0: unknown) => void;
            method_2771: (arg0: boolean) => void;
            method_2757: (arg0: unknown) => void;
            method_2795: (arg0: unknown) => void;
            method_2775: (arg0: Int64Parts) => void;
            method_2773: (arg0: boolean) => void;
            method_2781: (arg0: number) => void;
            method_2783: (arg0: number) => void;
            method_2765: (arg0: unknown) => void;
            method_2767: (arg0: unknown) => void;
            method_2788: (arg0: unknown) => void;
            method_2789: (arg0: number) => void;
            method_2769: (arg0: number) => void;
            method_2777: (arg0: unknown) => void;
            method_2779: (arg0: unknown) => void;
            method_2759: (arg0: boolean) => void;
            method_2376: (arg0: unknown) => void;
            method_2794: (arg0: number) => void;
            method_2792: (arg0: number) => void;
            method_2249: () => number;
            method_2755: () => boolean;
            method_2762: () => unknown;
            method_2770: () => boolean;
        }) => void;

        // 783 obf: bootstrap._cjk
        method_2854: (arg0: { method_2708: (arg0: boolean) => void; method_2711: (arg0: boolean) => void }) => void;
        // 783 obf: bootstrap._cld
        field_2676: typeof ChatHistory;
        // 783 obf: bootstrap._clj
        field_3225: typeof class_9;
        // 783 obf: bootstrap._clh
        field_3226: typeof ClanManager;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: { method_309: (arg0: unknown) => unknown };
    }): void {
        field_5737 = arg0 as {
            // 783 obf: bootstrap.clientParameters
            clientParameters: {
                field_3215: { value: unknown };
                field_2271: { value: { id: number } };
                field_2272: { value: number };
                field_2270: { value: { id: number } };
                field_2269: { value: string };
                field_3216: { value: unknown };
                field_3217: { value: unknown };
                field_3218: { value: string };
                field_3219: { value: unknown };
                field_3220: { value: unknown };
                field_3221: { value: unknown };
                field_3222: { value: unknown };
                field_3223: { value: unknown };
                field_2268: { value: unknown };
            };
            // 783 obf: bootstrap._ckm
            field_3224: {
                method_2197: () => unknown;
                method_2195: () => void;
                method_2175: () =>
                    | { method_1755: () => unknown }
                    | { method_1758: () => unknown }
                    | { getWorldID: () => unknown }
                    | { method_1759: (arg0: unknown) => unknown };
                method_2174: () => { method_1755: () => unknown } | { method_1758: () => unknown };
                method_2181: () => unknown;
                method_2180: (arg0: {
                    // 783 obf: bootstrap._nvr
                    getWorldID: () => unknown;
                }) => void;
                method_2177: () => unknown;
                method_2188: () => void;
            };
            // 783 obf: bootstrap._clb
            field_2649: { method_2257: () => void; method_2171: () => unknown; method_2258: () => unknown };

            // 783 obf: bootstrap._cjc
            method_2668: (arg0: number) => void;
            // 783 obf: bootstrap._cks
            field_3074: typeof AccountCreationManager;

            // 783 obf: bootstrap._cjb
            getMainState: () => number;
            // 783 obf: bootstrap._clv
            field_3073: typeof ClientWatch;
            // 783 obf: bootstrap._bh
            field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

            // 783 obf: bootstrap._cjm
            method_2116: () => { field_1605: { getValue: () => unknown } } | { method_1588: () => unknown };

            // 783 obf: bootstrap._ciz
            method_2849: () => {
                method_2850: (arg0: {
                    method_456: (arg0: unknown) => unknown;
                    getPos: () => unknown;
                    method_458: (arg0: unknown) => unknown;
                    method_454: (arg0: unknown) => unknown;
                    method_467: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    setPos: (arg0: unknown) => unknown;
                    method_465: (arg0: unknown) => unknown;
                    method_459: (arg0: unknown) => unknown;
                    method_493: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                }) => void;
            };

            // 783 obf: bootstrap._cjn
            method_2851: () => { serialize: () => unknown };
            // 783 obf: bootstrap._ie
            field_2052: {
                method_2619: () => {
                    method_1908: (arg0: Packet | undefined) => { id: number; value: unknown };
                    list: (arg0: number) => unknown;
                };
            };
            // 783 obf: bootstrap._bwm
            field_1693: { method_1913: () => { method_2623: () => { method_2312: unknown } }; method_1746: () => number };

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_2443: (arg0: boolean) => void };
            // 783 obf: bootstrap._clx
            field_2702: {
                method_2505: (
                    arg0: {
                        g1: () => number;
                        method_171: () => unknown;
                        method_494: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        method_190: (arg0?: boolean) => unknown;
                        method_472: () => Int64Parts;
                        g4: () => number;
                        setPos: (arg0: number) => void;
                        method_484: (arg0: unknown) => unknown;
                        method_485: (arg0: unknown, arg1: number, arg2: number) => void;
                        getPos: () => number;
                        method_470: () => unknown;
                        method_189: () => unknown;
                        method_471: () => void;
                    },
                    arg1: number
                ) => void;
            };
            // 783 obf: bootstrap._cmu
            field_1691: typeof MainLogicManager;

            // 783 obf: bootstrap._cje
            method_2853: (arg0: {
                method_2752: (arg0: number) => void;
                method_2754: (arg0: number) => void;
                method_2756: (arg0: boolean) => void;
                method_2761: (arg0: boolean) => void;
                method_2763: (arg0: boolean) => void;
                method_2784: (arg0: unknown) => void;
                method_2771: (arg0: boolean) => void;
                method_2757: (arg0: unknown) => void;
                method_2795: (arg0: unknown) => void;
                method_2775: (arg0: Int64Parts) => void;
                method_2773: (arg0: boolean) => void;
                method_2781: (arg0: number) => void;
                method_2783: (arg0: number) => void;
                method_2765: (arg0: unknown) => void;
                method_2767: (arg0: unknown) => void;
                method_2788: (arg0: unknown) => void;
                method_2789: (arg0: number) => void;
                method_2769: (arg0: number) => void;
                method_2777: (arg0: unknown) => void;
                method_2779: (arg0: unknown) => void;
                method_2759: (arg0: boolean) => void;
                method_2376: (arg0: unknown) => void;
                method_2794: (arg0: number) => void;
                method_2792: (arg0: number) => void;
                method_2249: () => number;
                method_2755: () => boolean;
                method_2762: () => unknown;
                method_2770: () => boolean;
            }) => void;

            // 783 obf: bootstrap._cjk
            method_2854: (arg0: { method_2708: (arg0: boolean) => void; method_2711: (arg0: boolean) => void }) => void;
            // 783 obf: bootstrap._cld
            field_2676: typeof ChatHistory;
            // 783 obf: bootstrap._clj
            field_3225: typeof class_9;
            // 783 obf: bootstrap._clh
            field_3226: typeof ClanManager;
            // 783 obf: bootstrap._bi
            js5ResourceProvider: { method_309: (arg0: unknown) => unknown };
        };
        field_5791 = field_5737.clientParameters.field_3215.value as
            | {
                  // 783 obf: bootstrap.buffer
                  buffer: unknown;
              }
            | undefined;
    }

    // 783 obf: bootstrap.bxr._cag
    static method_2501(arg0: number, arg1: number): void {
        if (arg1 === ClientState.field_3068) {
            if (arg0 === ClientState.field_3067) {
                method_4624();
            } else if (arg0 === ClientState.field_3070) {
                (globalThis as typeof globalThis & { method_2873: (arg0: unknown) => void }).method_2873(
                    (globalThis as typeof globalThis & { method_2865: () => unknown }).method_2865()
                );
                (globalThis as typeof globalThis & { method_2877: (arg0: unknown) => void }).method_2877(
                    (globalThis as typeof globalThis & { method_2868: () => unknown }).method_2868()
                );
                (globalThis as typeof globalThis & { method_2875: (arg0: unknown) => void }).method_2875(
                    (globalThis as typeof globalThis & { method_2867: () => unknown }).method_2867()
                );
                if (field_5737.field_3224.method_2197()) {
                    field_5737.field_3224.method_2195();
                    field_5737.field_2649.method_2257();
                    field_5737.method_2668(ClientState.field_3069);
                } else {
                    method_4625(field_5799);
                }
            } else {
                method_4625(field_5799);
            }
        } else if (arg1 === ClientState.field_3070) {
            method_4624();
        }
    }

    // 783 obf: bootstrap.bxr._kwe
    static readonly method_2878: () => boolean = method_4633;

    // 783 obf: bootstrap.bxr._kwi
    static readonly method_2879: () => void = method_4635;

    // 783 obf: bootstrap.bxr._kwk
    static method_2880(): void {
        if (field_5785 !== field_5755) {
            field_5741!.method_2856();
            method_4635();
            method_4628();
        }
    }

    // 783 obf: bootstrap.bxr._kwm
    static method_2881(arg0: string, arg1: string): void {
        if (!method_4634()) {
            return;
        }
        method_4637();
        method_4627(
            field_5738,
            field_5737.field_2649.method_2171() as {
                // 783 obf: bootstrap._dvw
                method_2856: () => void;

                // 783 obf: bootstrap._dvh
                method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 783 obf: bootstrap._dvk
                method_2259: () => unknown;

                // 783 obf: bootstrap._dwd
                method_2858: () => void;

                // 783 obf: bootstrap._dwb
                method_2173: (arg0: {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 783 obf: bootstrap._dwc
                method_2859: () => void;

                // 783 obf: bootstrap._dvn
                method_2860: () => number;

                // 783 obf: bootstrap._dvp
                method_2861: (arg0: number) => unknown;

                // 783 obf: bootstrap._dvj
                method_2862: (arg0: unknown, arg1: unknown) => void;
                // 783 obf: bootstrap._kxd
                field_3227: number;

                // 783 obf: bootstrap._dvz
                method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

                // 783 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            false,
            false,
            false,
            field_5789
        );
    }

    // 783 obf: bootstrap.bxr._kwo
    static method_2882(arg0: Int64Parts): void {
        if (!method_4634()) {
            return;
        }
        if ((arg0 as typeof arg0 | number) !== field_5788) {
            field_5789.high = -1;
            field_5789.low = 0;
        }
        (field_5788 as number | Int64Parts) = arg0;
        method_4636();
        method_4627(
            field_5738,
            field_5737.field_2649.method_2171() as {
                // 783 obf: bootstrap._dvw
                method_2856: () => void;

                // 783 obf: bootstrap._dvh
                method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 783 obf: bootstrap._dvk
                method_2259: () => unknown;

                // 783 obf: bootstrap._dwd
                method_2858: () => void;

                // 783 obf: bootstrap._dwb
                method_2173: (arg0: {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 783 obf: bootstrap._dwc
                method_2859: () => void;

                // 783 obf: bootstrap._dvn
                method_2860: () => number;

                // 783 obf: bootstrap._dvp
                method_2861: (arg0: number) => unknown;

                // 783 obf: bootstrap._dvj
                method_2862: (arg0: unknown, arg1: unknown) => void;
                // 783 obf: bootstrap._kxd
                field_3227: number;

                // 783 obf: bootstrap._dvz
                method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

                // 783 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            false,
            field_5789.high === -1,
            true,
            field_5789
        );
    }

    // 783 obf: bootstrap.bxr._kwq
    static method_2883(): void {
        if (!method_4634()) {
            return;
        }
        field_5795 = 0;
        field_5797 = -1;
        field_5796 = -1;
        field_5799 = true;
        method_4626(false);
    }

    // 783 obf: bootstrap.bxr._kws
    static readonly method_2884: () => void = method_4624;

    // 783 obf: bootstrap.bxr._kwu
    // 783 obf: bootstrap.bxr.E
    static method_2247(arg0: string, arg1: string): void {
        if (!method_4634()) {
            return;
        }
        method_4637();
        (field_5737.field_2649.method_2258() as { method_2856: () => void }).method_2856();
        field_5795 = 0;
        field_5797 = -1;
        field_5796 = -1;
        field_5799 = false;
        method_4627(
            field_5739,
            field_5737.field_2649.method_2258() as {
                // 783 obf: bootstrap._dvw
                method_2856: () => void;

                // 783 obf: bootstrap._dvh
                method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 783 obf: bootstrap._dvk
                method_2259: () => unknown;

                // 783 obf: bootstrap._dwd
                method_2858: () => void;

                // 783 obf: bootstrap._dwb
                method_2173: (arg0: {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 783 obf: bootstrap._dwc
                method_2859: () => void;

                // 783 obf: bootstrap._dvn
                method_2860: () => number;

                // 783 obf: bootstrap._dvp
                method_2861: (arg0: number) => unknown;

                // 783 obf: bootstrap._dvj
                method_2862: (arg0: unknown, arg1: unknown) => void;
                // 783 obf: bootstrap._kxd
                field_3227: number;

                // 783 obf: bootstrap._dvz
                method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

                // 783 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            false,
            false,
            false,
            field_5789
        );
    }

    // 783 obf: bootstrap.bxr._kwv
    // 783 obf: bootstrap.bxr.C
    static method_2885(arg0: Int64Parts): void {
        if (!method_4634()) {
            return;
        }
        (field_5737.field_2649.method_2258() as { method_2856: () => void }).method_2856();
        field_5795 = 0;
        field_5797 = -1;
        field_5796 = -1;
        if ((arg0 as typeof arg0 | number) !== field_5788) {
            field_5789.high = -1;
            field_5789.low = 0;
        }
        (field_5788 as number | Int64Parts) = arg0;
        method_4636();
        method_4627(
            field_5739,
            field_5737.field_2649.method_2258() as {
                // 783 obf: bootstrap._dvw
                method_2856: () => void;

                // 783 obf: bootstrap._dvh
                method_2857: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 783 obf: bootstrap._dvk
                method_2259: () => unknown;

                // 783 obf: bootstrap._dwd
                method_2858: () => void;

                // 783 obf: bootstrap._dwb
                method_2173: (arg0: {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 783 obf: bootstrap._dwc
                method_2859: () => void;

                // 783 obf: bootstrap._dvn
                method_2860: () => number;

                // 783 obf: bootstrap._dvp
                method_2861: (arg0: number) => unknown;

                // 783 obf: bootstrap._dvj
                method_2862: (arg0: unknown, arg1: unknown) => void;
                // 783 obf: bootstrap._kxd
                field_3227: number;

                // 783 obf: bootstrap._dvz
                method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown;

                // 783 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            false,
            field_5789.high === -1,
            true,
            field_5789
        );
    }

    // 783 obf: bootstrap.bxr._kww
    static readonly method_2886: (arg0: boolean) => void = method_4625;

    // 783 obf: bootstrap.bxr._kwy
    // 783 obf: bootstrap.bxr.y
    static method_2887(): void {
        if (field_5785 !== field_5768) {
            return;
        }
        field_5785 = field_5769;
    }

    // 783 obf: bootstrap.bxr._rq
    // 783 obf: bootstrap.bxr.aN
    static method_698(): void {
        let var1:
            | ReturnType<typeof TcpConnectionMessage.createClientMessage>
            | {
                  // 783 obf: bootstrap._eci
                  packet: Packet;
              };

        let var2: {
            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._ivb
            method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

            // 783 obf: bootstrap._iuf
            method_190: (arg0?: boolean) => string;

            // 783 obf: bootstrap._itn
            method_472: () => Int64Parts;

            // 783 obf: bootstrap._ith
            g4: () => number;

            // 783 obf: bootstrap._isb
            setPos: (arg0: number) => void;

            // 783 obf: bootstrap._iui
            method_484: (arg0: unknown) => string;

            // 783 obf: bootstrap._iuk
            method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 783 obf: bootstrap._isc
            getPos: () => number;

            // 783 obf: bootstrap._itf
            method_470: () => number;

            // 783 obf: bootstrap._itc
            method_189: () => number;

            // 783 obf: bootstrap._itl
            method_471: () => void;
        };

        let var3: {
            // 783 obf: bootstrap._dvs
            field_2066: unknown;
            // 783 obf: bootstrap._dvr
            field_2067: unknown;
        };
        let var4: number;

        if (field_5785 === field_5755 || field_5785 === field_5768) {
            return;
        }
        let var5: number;
        if (field_5747 === 0 && field_5785 < field_5764) {
            var5 = 10 * GameShell.field_542;
        } else {
            var5 = 40 * GameShell.field_542;
        }
        if (field_5787 && field_5785 >= field_5761) {
            var5 = 120 * GameShell.field_542;
        }
        if (field_5740 !== field_5739 || (field_5785 !== field_5778 && field_5794 !== class_11.field_3181)) {
            field_5746++;
        }
        if (field_5746 > var5) {
            field_5741!.method_2856();
            if (field_5747 < field_5754 - 1) {
                field_5746 = 0;
                field_5747++;
                field_5785 = field_5756;
            } else {
                field_5785 = field_5755;
                method_4640(class_11.field_3138);
                method_4628();
                method_4625(false);
                return;
            }
        }
        if (field_5785 === field_5756) {
            if (field_5740 === field_5739) {
                field_5741!.method_2857(
                    (
                        field_5737.field_3224.method_2175() as (
                            | { method_1755: () => unknown }
                            | { method_1758: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_1759: (arg0: unknown) => unknown }
                        ) & { method_1755: () => unknown }
                    ).method_1755(),
                    (
                        field_5737.field_3224.method_2175() as (
                            | { method_1755: () => unknown }
                            | { method_1758: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_1759: (arg0: unknown) => unknown }
                        ) & { method_1758: () => unknown }
                    ).method_1758(),
                    (
                        GameShell.method_382() as {
                            method_346: () => unknown;
                            method_348: () => unknown;
                            method_350: () => unknown;
                            method_354: () => unknown;
                            method_358: () => unknown;
                        } & { method_356: () => unknown }
                    ).method_356()
                );
            } else {
                field_5741!.method_2857(
                    (
                        field_5737.field_3224.method_2174() as ({ method_1755: () => unknown } | { method_1758: () => unknown }) & {
                            method_1755: () => unknown;
                        }
                    ).method_1755(),
                    (
                        field_5737.field_3224.method_2174() as ({ method_1755: () => unknown } | { method_1758: () => unknown }) & {
                            method_1758: () => unknown;
                        }
                    ).method_1758(),
                    (
                        GameShell.method_382() as {
                            method_346: () => unknown;
                            method_348: () => unknown;
                            method_350: () => unknown;
                            method_354: () => unknown;
                            method_358: () => unknown;
                        } & { method_356: () => unknown }
                    ).method_356()
                );
            }
            field_5785 = field_5757;
        }
        if (field_5785 === field_5757) {
            if (!field_5741!.method_2259()) {
                return;
            }
            field_5741!.method_2858();

            if (field_5787) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_3213.field_2066,
                    LoginProt.field_3213.field_2067,
                    undefined
                );
                var1.packet.method_456(0);
                const var6 = var1.packet.getPos();
                var1.packet.method_458(GameShell.method_365());
                var1.packet.method_458(GameShell.method_366());
                if (field_5740 === field_5739) {
                    var1.packet.method_454(field_5753 ? 1 : 0);
                }
                const var7: Packet = method_4629();
                var7.method_454(field_5788);
                var7.method_456(Math.floor(Math.random() * 99999999));
                var7.method_454(field_5737.clientParameters.field_2271.value.id);
                var7.method_458(field_5737.clientParameters.field_2272.value);
                for (let var8 = 0; var8 < 6; var8++) {
                    var7.method_458(Math.floor(Math.random() * 99999999));
                }
                var7.method_459(field_5793);
                var7.method_454(field_5737.clientParameters.field_2270.value.id);
                var7.method_454(Math.floor(Math.random() * 99999999));
                var7.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);

                var1.packet.method_467(var7.getData(), 0, var7.getPos());
                const var9 = var1.packet.getPos() - var6;
                var1.packet.setPos(var6 - 2);
                var1.packet.method_456(var9);
                var1.packet.setPos(var6 + var9);
            } else {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_3206.field_2066,
                    LoginProt.field_3206.field_2067,
                    undefined
                );
            }
            field_5741!.method_2173(
                var1 as typeof var1 & {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5741!.method_2859();
            field_5785 = field_5758;
        }
        if (field_5785 === field_5758) {
            if (field_5741!.method_2860() < 1) {
                return;
            }
            var2 = field_5741!.method_2861(1) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            const var10 = var2.g1();
            if (var10 !== 0) {
                field_5785 = field_5755;
                method_4640(var10);
                field_5741!.method_2856();
                method_4628();
                return;
            }
            if (field_5787) {
                field_5785 = field_5759;
            } else {
                field_5785 = field_5763;
            }
        }
        if (field_5785 === field_5759) {
            if (field_5741!.method_2860() < 2) {
                return;
            }
            var2 = field_5741!.method_2861(2) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5790 = var2.method_171();
            field_5785 = field_5760;
        }
        if (field_5785 === field_5760) {
            if (field_5741!.method_2860() < field_5790) {
                return;
            }
            var2 = field_5741!.method_2861(field_5790) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            var2.method_494(field_5743, 0, field_5790);
            const var11 = var2.method_190(true);
            JavascriptFunction.method_1749(JavascriptFunction.field_1722, [var11]);
            field_5785 = field_5761;
        }
        if (field_5785 === field_5761) {
            if (field_5741!.method_2860() < 1) {
                return;
            }
            var2 = field_5741!.method_2861(1) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            if (var2.g1() === 1) {
                field_5785 = field_5762;
            }
        }
        if (field_5785 === field_5762) {
            if (field_5741!.method_2860() < 16) {
                return;
            }
            var2 = field_5741!.method_2861(16) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            var2.method_494(field_5743, 0, 16);
            field_5789 = var2.method_472();
            field_5792 = var2.method_472();
            if (field_5789.high < 0) {
                field_5785 = field_5755;
                method_4640(class_11.field_3174);
                method_4628();
                return;
            }
            field_5785 = field_5763;
        }
        if (field_5785 === field_5763) {
            field_5741!.method_2858();

            if (field_5740 == field_5739) {
                if (!method_4631()) {
                    return;
                }
                if (field_5787) {
                    var3 = LoginProt.field_1722;
                } else {
                    var3 = LoginProt.field_3208;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_2066, var3.field_2067, undefined);
                var1.packet.method_456(0);
                const var12 = var1.packet.getPos();

                if (!field_5787) {
                    var1.packet.method_458(GameShell.method_365());
                    var1.packet.method_458(GameShell.method_366());
                    var1.packet.method_454(field_5753 ? 1 : 0);
                    var4 = var1.packet.getPos();
                    const var13: Packet = method_4630();

                    var1.packet.method_467(var13.getData(), 0, var13.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_454(field_5789.high === -1 ? 1 : 0);
                    if (field_5789.high === -1) {
                        var1.packet.method_465(field_5744);
                    } else {
                        var1.packet.method_459(field_5789);
                    }
                } else {
                    var4 = var12;
                }
                var1.packet.method_454(field_5737.field_3073.method_2848() ? 3 : 2);
                (var1 as typeof var1 & { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(
                    field_5737.field_159.getCanvasWidth()
                );
                (var1 as typeof var1 & { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(
                    field_5737.field_159.getCanvasHeight()
                );
                (var1 as typeof var1 & { packet: { method_454: (arg0: unknown) => void } }).packet.method_454(
                    (
                        field_5737.method_2116() as ({ field_1605: { getValue: () => unknown } } | { method_1588: () => unknown }) & {
                            field_1605: { getValue: () => unknown };
                        }
                    ).field_1605.getValue()
                );
                field_5737.method_2849().method_2850(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_456: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_458: (arg0: unknown) => unknown;
                                method_454: (arg0: unknown) => unknown;
                                method_467: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_465: (arg0: unknown) => unknown;
                                method_459: (arg0: unknown) => unknown;
                                method_493: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var14 = field_5737.clientParameters.field_2269.value;
                if (var14 === undefined) {
                    var14 = '';
                }
                var1.packet.method_465(var14);
                var1.packet.method_458(field_5737.clientParameters.field_2272.value);
                const var15: Packet = (
                    field_5737.method_2116() as ({ field_1605: { getValue: () => unknown } } | { method_1588: () => unknown }) & {
                        method_1588: () => Packet;
                    }
                ).method_1588() as Packet;
                var1.packet.method_454(var15.getPos());
                var1.packet.method_467(var15.getData(), 0, var15.getPos());
                field_5737.field_3073.method_2664(true);
                const var16: Packet = field_5737.method_2851().serialize() as Packet;
                var1.packet.method_467(var16.getData(), 0, var16.getPos());
                var1.packet.method_458(DelayedStateChange.method_2804());
                (var1 as typeof var1 & { packet: { method_459: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_459({
                    low: field_5737.clientParameters.field_3216.value,
                    high: field_5737.clientParameters.field_3217.value
                });
                let var17 = field_5737.clientParameters.field_3218.value;
                if (var17 === undefined) {
                    var17 = '';
                }
                var1.packet.method_465(var17);
                const var18 = field_5737.clientParameters.field_3219.value;
                var1.packet.method_454(var18 === undefined ? 0 : 1);
                if (var18 !== undefined) {
                    (var1 as typeof var1 & { packet: { method_465: (arg0: {} | null) => void } }).packet.method_465(var18);
                }
                var1.packet.method_454(0);
                var1.packet.method_454(1);
                var1.packet.method_454(field_5737.clientParameters.field_3220.value ? 1 : 0);
                var1.packet.method_454(0);
                (var1 as typeof var1 & { packet: { method_458: (arg0: unknown) => void } }).packet.method_458(
                    field_5737.clientParameters.field_3221.value
                );
                (var1 as typeof var1 & { packet: { method_465: (arg0: unknown) => void } }).packet.method_465(
                    field_5737.clientParameters.field_3222.value
                );
                const var19 = field_5737.field_3224.method_2175();
                const var20 = field_5737.field_3224.method_2181() as {
                    // 783 obf: bootstrap._nvr
                    getWorldID: () => unknown;
                };
                var1.packet.method_454(
                    var20 === null || var20.getWorldID() !== (var19 as typeof var19 & { getWorldID: () => unknown }).getWorldID() ? 1 : 0
                );
                method_4632(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 783 obf: bootstrap._isk
                                method_458: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_493: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_493(field_5743, var4, var1.packet.getPos());
                const var21 = var1.packet.getPos() - var12;
                var1.packet.setPos(1);
                var1.packet.method_456(var21);
                var1.packet.setPos(3 + var21);
            } else {
                if (!method_4631()) {
                    return;
                }
                if (field_5787) {
                    var3 = LoginProt.field_1722;
                } else {
                    var3 = LoginProt.field_3209;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_2066, var3.field_2067, undefined);
                var1.packet.method_456(0);
                const var22 = var1.packet.getPos();

                if (!field_5787) {
                    var1.packet.method_458(GameShell.method_365());
                    var1.packet.method_458(GameShell.method_366());
                    var4 = var1.packet.getPos();
                    const var23: Packet = method_4630();

                    var1.packet.method_467(var23.getData(), 0, var23.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_454(field_5789.high === -1 ? 1 : 0);
                    if (field_5789.high === -1) {
                        var1.packet.method_465(field_5744);
                    } else {
                        var1.packet.method_459(field_5789);
                    }
                } else {
                    var4 = var22;
                }
                var1.packet.method_454(field_5737.clientParameters.field_2270.value.id);
                var1.packet.method_454(field_5737.clientParameters.field_2271.value.id);
                field_5737.method_2849().method_2850(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_456: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_458: (arg0: unknown) => unknown;
                                method_454: (arg0: unknown) => unknown;
                                method_467: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_465: (arg0: unknown) => unknown;
                                method_459: (arg0: unknown) => unknown;
                                method_493: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var24 = field_5737.clientParameters.field_2269.value;
                if (var24 === undefined) {
                    var24 = '';
                }
                var1.packet.method_465(var24);
                const var25: Packet = (
                    field_5737.method_2116() as ({ field_1605: { getValue: () => unknown } } | { method_1588: () => unknown }) & {
                        method_1588: () => Packet;
                    }
                ).method_1588() as Packet;
                var1.packet.method_454(var25.getPos());
                var1.packet.method_467(var25.getData(), 0, var25.getPos());
                field_5737.field_3073.method_2664(true);
                const var26: Packet = field_5737.method_2851().serialize() as Packet;
                var1.packet.method_467(var26.getData(), 0, var26.getPos());
                var1.packet.method_458(DelayedStateChange.method_2804());
                let var27 = field_5737.clientParameters.field_3218.value;
                if (var27 === undefined) {
                    var27 = '';
                }
                var1.packet.method_465(var27);
                var1.packet.method_458(field_5737.clientParameters.field_2272.value);
                (var1 as typeof var1 & { packet: { method_458: (arg0: unknown) => void } }).packet.method_458(
                    field_5737.clientParameters.field_3221.value
                );
                (var1 as typeof var1 & { packet: { method_465: (arg0: unknown) => void } }).packet.method_465(
                    field_5737.clientParameters.field_3222.value
                );
                method_4632(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 783 obf: bootstrap._isk
                                method_458: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_493: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_493(field_5743, var4, var1.packet.getPos());
                const var28 = var1.packet.getPos() - var22;
                var1.packet.setPos(1);
                var1.packet.method_456(var28);
                var1.packet.setPos(3 + var28);
            }
            field_5741!.method_2173(
                var1 as typeof var1 & {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5741!.method_2859();
            const var29 = (Isaac as ((arg0: { field_3195: number[] | null }) => Isaac) & typeof Isaac)({
                field_3195: field_5743
            });
            for (let var30 = 0; var30 < 4; var30++) {
                field_5743![var30] += 50;
            }
            const var31 = (Isaac as ((arg0: { field_3195: number[] | null }) => Isaac) & typeof Isaac)({
                field_3195: field_5743
            });
            field_5741!.method_2862(var29, var31);
            field_5743 = null;
            field_5785 = field_5764;
        }
        if (field_5785 === field_5764) {
            if (field_5741!.method_2860() < 1) {
                return;
            }
            var2 = field_5741!.method_2861(1) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5800 = var2.g1();
            field_5785 = field_5767;
        }
        if (field_5785 === field_5767) {
            if (field_5800 === class_11.field_3160) {
                field_5785 = field_5770;
            } else if (field_5800 === class_11.field_3168 || field_5800 === class_11.field_3184) {
                field_5750 = field_5800;
                field_5785 = field_5776;
            } else if (field_5800 === class_11.field_3140) {
                field_5785 = field_5768;
                method_4640(field_5800);
                return;
            } else if (field_5800 === class_11.field_3191) {
                field_5750 = field_5800;
                field_5785 = field_5779;
            } else if (field_5800 === class_11.field_3141) {
                if (field_5740 === field_5739) {
                    if (field_5737.getMainState() === ClientState.field_3068) {
                        field_5737.method_2668(ClientState.field_3069);
                    }
                    field_5785 = field_5782;
                } else {
                    field_5785 = field_5771;
                }
            } else if (field_5800 === class_11.field_3154) {
                field_5741!.field_3227 = -2;
                field_5785 = field_5777;
            } else if (field_5800 === class_11.field_3162 && field_5747 < field_5754 - 1) {
                field_5746 = 0;
                field_5747++;
                field_5785 = field_5756;
                field_5741!.method_2856();
                return;
            } else if (field_5800 === class_11.field_3181) {
                field_5785 = field_5778;
                method_4640(field_5800);
                return;
            } else if (field_5740 === field_5738 && field_5800 === class_11.field_3188 && field_5737.getMainState() !== ClientState.field_3067) {
                if (field_5803 !== class_11.field_3191) {
                    method_4640(field_5800);
                }
                return;
            } else if (field_5742 && !field_5787 && field_5788 != -1 && field_5800 === class_11.field_3174) {
                field_5787 = true;
                field_5746 = 0;
                field_5785 = field_5756;
                field_5741!.method_2856();
                return;
            } else {
                field_5785 = field_5755;
                method_4640(field_5800);
                field_5741!.method_2856();
                method_4628();
                return;
            }
        }
        if (field_5785 === field_5769) {
            field_5741!.method_2858();
            var1 = field_5741!.method_2172(LoginProt.field_3210) as {
                // 783 obf: bootstrap._eci
                packet: Packet;
            };
            field_5741!.method_2173(
                var1 as typeof var1 & {
                    packet: {
                        method_456: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_458: (arg0: unknown) => void;
                        method_454: (arg0: unknown) => void;
                        method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_465: (arg0: unknown) => void;
                        method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5741!.method_2859();
            field_5785 = field_5764;
            return;
        }
        if (field_5785 === field_5770) {
            if (field_5741!.method_2860() < 1) {
                return;
            }
            var2 = field_5741!.method_2861(1) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            const var32 = var2.g1();
            field_5795 = var32 * GameShell.field_542;
            field_5785 = field_5755;
            method_4640(class_11.field_3160);
            field_5741!.method_2856();
            method_4628();
            return;
        }
        if (field_5785 === field_5778) {
            if (field_5741!.method_2860() < 2) {
                return;
            }
            var2 = field_5741!.method_2861(2) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5798 = var2.method_171();
            field_5785 = field_5764;
            return;
        }
        if (field_5785 === field_5781) {
            if (field_5741!.method_2860() < 4) {
                return;
            }
            var2 = field_5741!.method_2861(4) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5752 = var2.g4();
            var2.setPos(0);
            field_5785 = field_5755;
            method_4640(class_11.field_3192);
            field_5741!.method_2856();
            method_4628();
            return;
        }
        if (field_5785 === field_5776) {
            if (field_5750 === class_11.field_3168) {
                if (field_5741!.method_2860() < 1) {
                    return;
                }
                var2 = field_5741!.method_2861(1) as {
                    // 783 obf: bootstrap._itb
                    g1: () => number;

                    // 783 obf: bootstrap._itd
                    method_171: () => number;

                    // 783 obf: bootstrap._ivb
                    method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._iuf
                    method_190: (arg0?: boolean) => string;

                    // 783 obf: bootstrap._itn
                    method_472: () => Int64Parts;

                    // 783 obf: bootstrap._ith
                    g4: () => number;

                    // 783 obf: bootstrap._isb
                    setPos: (arg0: number) => void;

                    // 783 obf: bootstrap._iui
                    method_484: (arg0: unknown) => string;

                    // 783 obf: bootstrap._iuk
                    method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._isc
                    getPos: () => number;

                    // 783 obf: bootstrap._itf
                    method_470: () => number;

                    // 783 obf: bootstrap._itc
                    method_189: () => number;

                    // 783 obf: bootstrap._itl
                    method_471: () => void;
                };
                field_5797 = var2.g1();
            } else if (field_5750 === class_11.field_3184) {
                if (field_5741!.method_2860() < 3) {
                    return;
                }
                var2 = field_5741!.method_2861(3) as {
                    // 783 obf: bootstrap._itb
                    g1: () => number;

                    // 783 obf: bootstrap._itd
                    method_171: () => number;

                    // 783 obf: bootstrap._ivb
                    method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._iuf
                    method_190: (arg0?: boolean) => string;

                    // 783 obf: bootstrap._itn
                    method_472: () => Int64Parts;

                    // 783 obf: bootstrap._ith
                    g4: () => number;

                    // 783 obf: bootstrap._isb
                    setPos: (arg0: number) => void;

                    // 783 obf: bootstrap._iui
                    method_484: (arg0: unknown) => string;

                    // 783 obf: bootstrap._iuk
                    method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._isc
                    getPos: () => number;

                    // 783 obf: bootstrap._itf
                    method_470: () => number;

                    // 783 obf: bootstrap._itc
                    method_189: () => number;

                    // 783 obf: bootstrap._itl
                    method_471: () => void;
                };
                field_5797 = var2.g1();
                field_5796 = var2.method_171();
            } else {
                {
                    throw new Error();
                }
            }

            field_5785 = field_5755;
            method_4640(field_5750);
            field_5741!.method_2856();
            method_4628();
            return;
        }
        if (field_5785 === field_5779) {
            if (field_5741!.method_2860() < 2) {
                return;
            }
            var2 = field_5741!.method_2861(2) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5749 = var2.method_171();
            field_5785 = field_5780;
            return;
        }
        if (field_5785 === field_5780) {
            if (field_5741!.method_2860() < field_5749) {
                return;
            }
            var2 = field_5741!.method_2861(field_5749) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            const var33 = var2.method_484(field_5749);
            try {
                (window as typeof window & { openjs: (url: string) => void }).openjs(var33);
            } catch ($ex) {}
            method_4640(field_5750);
            if (field_5740 === field_5738 && field_5737.getMainState() !== ClientState.field_3067) {
                field_5785 = field_5764;
            } else {
                field_5785 = field_5755;
                field_5741!.method_2856();
                method_4628();
            }
            return;
        }
        if (field_5785 === field_5782) {
            if (field_5741!.method_2860() < 2) {
                return;
            }
            var2 = field_5741!.method_2861(2) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5741!.field_3227 = var2.method_171();
            field_5785 = field_5783;
        }
        if (field_5785 === field_5783) {
            if (field_5741!.method_2860() < field_5741!.field_3227) {
                return;
            }
            var2 = field_5741!.method_2861(field_5741!.field_3227) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5802 = new Packet(field_5741!.field_3227);
            var2.method_485(field_5802.getData(), 0, field_5741!.field_3227);
            field_5785 = field_5784;
        }
        if (field_5785 === field_5784) {
            field_5802!.setPos(0);
            const var34 = field_5802!.g1() === 1;
            const var35 = field_5737.field_2052.method_2619();
            const var36 = field_5737.field_1693.method_1913().method_2623();
            while (field_5802!.getPos() < field_5802!.getSize()) {
                const var37 = var35.method_1908(field_5802);
                if (var37 === null) {
                    return;
                }
                const var38 = var35.list(var37.id);
                (var36.method_2312 as (arg0: unknown, arg1: unknown) => void)(var38, var37.value);
            }
            field_5802 = undefined;
            if (var34) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_3210.field_2066,
                    LoginProt.field_3210.field_2067,
                    undefined
                );
                field_5741!.method_2173(
                    var1 as typeof var1 & {
                        packet: {
                            method_456: (arg0: unknown) => void;
                            getPos: () => unknown;
                            method_458: (arg0: unknown) => void;
                            method_454: (arg0: unknown) => void;
                            method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                            setPos: (arg0: number) => void;
                            method_465: (arg0: unknown) => void;
                            method_459: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                            method_493: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        };
                    }
                );
                field_5741!.method_2859();
                field_5785 = field_5771;
            } else {
                field_5785 = field_5782;
                return;
            }
        }
        if (field_5785 === field_5771) {
            if (field_5741!.method_2860() < 1) {
                return;
            }
            var2 = field_5741!.method_2861(1) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5748 = var2.g1();
            field_5785 = field_5772;
            return;
        }
        if (field_5785 === field_5777) {
            if (field_5741!.field_3227 === -2) {
                if (field_5741!.method_2860() < 2) {
                    return;
                }
                var2 = field_5741!.method_2861(2) as {
                    // 783 obf: bootstrap._itb
                    g1: () => number;

                    // 783 obf: bootstrap._itd
                    method_171: () => number;

                    // 783 obf: bootstrap._ivb
                    method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._iuf
                    method_190: (arg0?: boolean) => string;

                    // 783 obf: bootstrap._itn
                    method_472: () => Int64Parts;

                    // 783 obf: bootstrap._ith
                    g4: () => number;

                    // 783 obf: bootstrap._isb
                    setPos: (arg0: number) => void;

                    // 783 obf: bootstrap._iui
                    method_484: (arg0: unknown) => string;

                    // 783 obf: bootstrap._iuk
                    method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 783 obf: bootstrap._isc
                    getPos: () => number;

                    // 783 obf: bootstrap._itf
                    method_470: () => number;

                    // 783 obf: bootstrap._itc
                    method_189: () => number;

                    // 783 obf: bootstrap._itl
                    method_471: () => void;
                };
                var2.setPos(0);
                field_5741!.field_3227 = var2.method_171();
            }
            if (field_5741!.method_2860() < field_5741!.field_3227) {
                return;
            }
            var2 = field_5741!.method_2861(field_5741!.field_3227) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            field_5785 = field_5755;
            method_4640(class_11.field_3154);
            field_5753 = false;
            field_5737.method_2668(ClientState.field_3067);
            field_5737.method_1744().method_2443(true);
            var2.setPos(0);
            field_5737.field_2702.method_2505(
                var2 as {
                    g1: () => number;
                    method_171: () => unknown;
                    method_494: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_190: (arg0?: boolean) => unknown;
                    method_472: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_484: (arg0: unknown) => unknown;
                    method_485: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_470: () => unknown;
                    method_189: () => unknown;
                    method_471: () => void;
                },
                field_5741!.field_3227
            );
            if (var2.getPos() !== field_5741!.field_3227) {
                {
                    throw new Error();
                }
            }
            field_5737.field_1691.method_1679().method_2852(field_5737);
            return;
        }
        if (field_5785 === field_5772) {
            if (field_5741!.method_2860() < field_5748) {
                return;
            }
            var2 = field_5741!.method_2861(field_5748) as {
                // 783 obf: bootstrap._itb
                g1: () => number;

                // 783 obf: bootstrap._itd
                method_171: () => number;

                // 783 obf: bootstrap._ivb
                method_494: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._iuf
                method_190: (arg0?: boolean) => string;

                // 783 obf: bootstrap._itn
                method_472: () => Int64Parts;

                // 783 obf: bootstrap._ith
                g4: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._iui
                method_484: (arg0: unknown) => string;

                // 783 obf: bootstrap._iuk
                method_485: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._itf
                method_470: () => number;

                // 783 obf: bootstrap._itc
                method_189: () => number;

                // 783 obf: bootstrap._itl
                method_471: () => void;
            };
            const var39 = (
                class_1 as ((arg0: {
                    field_2814: {
                        // 783 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_3215: { value: unknown };
                            field_2271: { value: { id: number } };
                            field_2272: { value: number };
                            field_2270: { value: { id: number } };
                            field_2269: { value: string };
                            field_3216: { value: unknown };
                            field_3217: { value: unknown };
                            field_3218: { value: string };
                            field_3219: { value: unknown };
                            field_3220: { value: unknown };
                            field_3221: { value: unknown };
                            field_3222: { value: unknown };
                            field_3223: { value: unknown };
                            field_2268: { value: unknown };
                        };
                        // 783 obf: bootstrap._ckm
                        field_3224: {
                            method_2197: () => unknown;
                            method_2195: () => void;
                            method_2175: () =>
                                | { method_1755: () => unknown }
                                | { method_1758: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_1759: (arg0: unknown) => unknown };
                            method_2174: () => { method_1755: () => unknown } | { method_1758: () => unknown };
                            method_2181: () => unknown;
                            method_2180: (arg0: {
                                // 783 obf: bootstrap._nvr
                                getWorldID: () => unknown;
                            }) => void;
                            method_2177: () => unknown;
                            method_2188: () => void;
                        };
                        // 783 obf: bootstrap._clb
                        field_2649: { method_2257: () => void; method_2171: () => unknown; method_2258: () => unknown };

                        // 783 obf: bootstrap._cjc
                        method_2668: (arg0: number) => void;
                        // 783 obf: bootstrap._cks
                        field_3074: typeof AccountCreationManager;

                        // 783 obf: bootstrap._cjb
                        getMainState: () => number;
                        // 783 obf: bootstrap._clv
                        field_3073: typeof ClientWatch;
                        // 783 obf: bootstrap._bh
                        field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 783 obf: bootstrap._cjm
                        method_2116: () => { field_1605: { getValue: () => unknown } } | { method_1588: () => unknown };

                        // 783 obf: bootstrap._ciz
                        method_2849: () => {
                            method_2850: (arg0: {
                                method_456: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_458: (arg0: unknown) => unknown;
                                method_454: (arg0: unknown) => unknown;
                                method_467: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_465: (arg0: unknown) => unknown;
                                method_459: (arg0: unknown) => unknown;
                                method_493: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 783 obf: bootstrap._cjn
                        method_2851: () => { serialize: () => unknown };
                        // 783 obf: bootstrap._ie
                        field_2052: {
                            method_2619: () => {
                                method_1908: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 783 obf: bootstrap._bwm
                        field_1693: { method_1913: () => { method_2623: () => { method_2312: unknown } }; method_1746: () => number };

                        // 783 obf: bootstrap._cjd
                        method_1744: () => { method_2443: (arg0: boolean) => void };
                        // 783 obf: bootstrap._clx
                        field_2702: {
                            method_2505: (
                                arg0: {
                                    g1: () => number;
                                    method_171: () => unknown;
                                    method_494: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_190: (arg0?: boolean) => unknown;
                                    method_472: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_484: (arg0: unknown) => unknown;
                                    method_485: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_470: () => unknown;
                                    method_189: () => unknown;
                                    method_471: () => void;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 783 obf: bootstrap._cmu
                        field_1691: typeof MainLogicManager;

                        // 783 obf: bootstrap._cje
                        method_2853: (arg0: {
                            method_2752: (arg0: number) => void;
                            method_2754: (arg0: number) => void;
                            method_2756: (arg0: boolean) => void;
                            method_2761: (arg0: boolean) => void;
                            method_2763: (arg0: boolean) => void;
                            method_2784: (arg0: unknown) => void;
                            method_2771: (arg0: boolean) => void;
                            method_2757: (arg0: unknown) => void;
                            method_2795: (arg0: unknown) => void;
                            method_2775: (arg0: Int64Parts) => void;
                            method_2773: (arg0: boolean) => void;
                            method_2781: (arg0: number) => void;
                            method_2783: (arg0: number) => void;
                            method_2765: (arg0: unknown) => void;
                            method_2767: (arg0: unknown) => void;
                            method_2788: (arg0: unknown) => void;
                            method_2789: (arg0: number) => void;
                            method_2769: (arg0: number) => void;
                            method_2777: (arg0: unknown) => void;
                            method_2779: (arg0: unknown) => void;
                            method_2759: (arg0: boolean) => void;
                            method_2376: (arg0: unknown) => void;
                            method_2794: (arg0: number) => void;
                            method_2792: (arg0: number) => void;
                            method_2249: () => number;
                            method_2755: () => boolean;
                            method_2762: () => unknown;
                            method_2770: () => boolean;
                        }) => void;

                        // 783 obf: bootstrap._cjk
                        method_2854: (arg0: { method_2708: (arg0: boolean) => void; method_2711: (arg0: boolean) => void }) => void;
                        // 783 obf: bootstrap._cld
                        field_2676: typeof ChatHistory;
                        // 783 obf: bootstrap._clj
                        field_3225: typeof class_9;
                        // 783 obf: bootstrap._clh
                        field_3226: typeof ClanManager;
                        // 783 obf: bootstrap._bi
                        js5ResourceProvider: { method_309: (arg0: unknown) => unknown };
                    };
                }) => class_1) &
                    typeof class_1
            )({
                field_2814: field_5737
            });
            (field_5737.method_2853 as ((arg0: typeof var39) => void) & typeof field_5737.method_2853)(var39);
            const var40 = (
                class_84 as ((arg0: {
                    field_2814: {
                        // 783 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_3215: { value: unknown };
                            field_2271: { value: { id: number } };
                            field_2272: { value: number };
                            field_2270: { value: { id: number } };
                            field_2269: { value: string };
                            field_3216: { value: unknown };
                            field_3217: { value: unknown };
                            field_3218: { value: string };
                            field_3219: { value: unknown };
                            field_3220: { value: unknown };
                            field_3221: { value: unknown };
                            field_3222: { value: unknown };
                            field_3223: { value: unknown };
                            field_2268: { value: unknown };
                        };
                        // 783 obf: bootstrap._ckm
                        field_3224: {
                            method_2197: () => unknown;
                            method_2195: () => void;
                            method_2175: () =>
                                | { method_1755: () => unknown }
                                | { method_1758: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_1759: (arg0: unknown) => unknown };
                            method_2174: () => { method_1755: () => unknown } | { method_1758: () => unknown };
                            method_2181: () => unknown;
                            method_2180: (arg0: {
                                // 783 obf: bootstrap._nvr
                                getWorldID: () => unknown;
                            }) => void;
                            method_2177: () => unknown;
                            method_2188: () => void;
                        };
                        // 783 obf: bootstrap._clb
                        field_2649: { method_2257: () => void; method_2171: () => unknown; method_2258: () => unknown };

                        // 783 obf: bootstrap._cjc
                        method_2668: (arg0: number) => void;
                        // 783 obf: bootstrap._cks
                        field_3074: typeof AccountCreationManager;

                        // 783 obf: bootstrap._cjb
                        getMainState: () => number;
                        // 783 obf: bootstrap._clv
                        field_3073: typeof ClientWatch;
                        // 783 obf: bootstrap._bh
                        field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 783 obf: bootstrap._cjm
                        method_2116: () => { field_1605: { getValue: () => unknown } } | { method_1588: () => unknown };

                        // 783 obf: bootstrap._ciz
                        method_2849: () => {
                            method_2850: (arg0: {
                                method_456: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_458: (arg0: unknown) => unknown;
                                method_454: (arg0: unknown) => unknown;
                                method_467: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_465: (arg0: unknown) => unknown;
                                method_459: (arg0: unknown) => unknown;
                                method_493: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 783 obf: bootstrap._cjn
                        method_2851: () => { serialize: () => unknown };
                        // 783 obf: bootstrap._ie
                        field_2052: {
                            method_2619: () => {
                                method_1908: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 783 obf: bootstrap._bwm
                        field_1693: { method_1913: () => { method_2623: () => { method_2312: unknown } }; method_1746: () => number };

                        // 783 obf: bootstrap._cjd
                        method_1744: () => { method_2443: (arg0: boolean) => void };
                        // 783 obf: bootstrap._clx
                        field_2702: {
                            method_2505: (
                                arg0: {
                                    g1: () => number;
                                    method_171: () => unknown;
                                    method_494: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_190: (arg0?: boolean) => unknown;
                                    method_472: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_484: (arg0: unknown) => unknown;
                                    method_485: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_470: () => unknown;
                                    method_189: () => unknown;
                                    method_471: () => void;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 783 obf: bootstrap._cmu
                        field_1691: typeof MainLogicManager;

                        // 783 obf: bootstrap._cje
                        method_2853: (arg0: {
                            method_2752: (arg0: number) => void;
                            method_2754: (arg0: number) => void;
                            method_2756: (arg0: boolean) => void;
                            method_2761: (arg0: boolean) => void;
                            method_2763: (arg0: boolean) => void;
                            method_2784: (arg0: unknown) => void;
                            method_2771: (arg0: boolean) => void;
                            method_2757: (arg0: unknown) => void;
                            method_2795: (arg0: unknown) => void;
                            method_2775: (arg0: Int64Parts) => void;
                            method_2773: (arg0: boolean) => void;
                            method_2781: (arg0: number) => void;
                            method_2783: (arg0: number) => void;
                            method_2765: (arg0: unknown) => void;
                            method_2767: (arg0: unknown) => void;
                            method_2788: (arg0: unknown) => void;
                            method_2789: (arg0: number) => void;
                            method_2769: (arg0: number) => void;
                            method_2777: (arg0: unknown) => void;
                            method_2779: (arg0: unknown) => void;
                            method_2759: (arg0: boolean) => void;
                            method_2376: (arg0: unknown) => void;
                            method_2794: (arg0: number) => void;
                            method_2792: (arg0: number) => void;
                            method_2249: () => number;
                            method_2755: () => boolean;
                            method_2762: () => unknown;
                            method_2770: () => boolean;
                        }) => void;

                        // 783 obf: bootstrap._cjk
                        method_2854: (arg0: { method_2708: (arg0: boolean) => void; method_2711: (arg0: boolean) => void }) => void;
                        // 783 obf: bootstrap._cld
                        field_2676: typeof ChatHistory;
                        // 783 obf: bootstrap._clj
                        field_3225: typeof class_9;
                        // 783 obf: bootstrap._clh
                        field_3226: typeof ClanManager;
                        // 783 obf: bootstrap._bi
                        js5ResourceProvider: { method_309: (arg0: unknown) => unknown };
                    };
                }) => class_84) &
                    typeof class_84
            )({
                field_2814: field_5737
            });
            if (field_5740 === field_5739) {
                var39.method_2752(var2.g1());
                var39.method_2754(var2.g1());
                var39.method_2756(var2.g1() === 1);
                var39.method_2761(var2.g1() === 1);
                var39.method_2763(var2.g1() === 1);
                var40.method_2708(var2.g1() === 1);
                var39.method_2784(var2.method_171());
                var39.method_2771(var2.g1() === 1);
                var39.method_2757(var2.method_470());
                var40.method_2711(var2.g1() === 1);
                field_5737.clientParameters.field_3223.value = var2.method_190();
            } else {
                var39.method_2752(var2.g1());
                var39.method_2754(var2.g1());
                var39.method_2756(var2.g1() === 1);
                var39.method_2757(var2.method_470());
                var39.method_2795(var2.method_189());
                var39.method_2761(var2.g1() === 1);
                var39.method_2763(var2.g1() === 1);
                const var41 = var2.method_472();
                var39.method_2775(var41);
                var2.method_471();
                const var42 = var2.g1();
                var39.method_2771((var42 & 1) != 0);
                var39.method_2773((var42 & 2) != 0);
                var39.method_2781(var2.g4());
                var39.method_2783(var2.g4());
                var39.method_2765(var2.method_171());
                var39.method_2767(var2.method_171());
                var39.method_2788(var2.method_171());
                var39.method_2789(var2.g4());
                var39.method_2769(var2.g1());
                var39.method_2777(var2.method_171());
                var39.method_2779(var2.method_171());
                var39.method_2759(var2.g1() === 1);
                var39.method_2376(var2.method_190(true));
                var39.method_2794(var2.g1());
                var39.method_2792(var2.g4());
                let var43 = var2.method_171();
                if (var43 === 65535) {
                    var43 = -1;
                }
                const var44 = var2.method_190(true);
                const var45 = field_5737.clientParameters.field_2268.value;
                const var46: {
                    // 783 obf: bootstrap._nvr
                    getWorldID: () => number;
                } = class_8({
                    worldId: var43,
                    field_1730: var44,
                    method_1754: false
                });
                field_5737.field_3224.method_2180(var46);
                if (var45 !== ModeWhere.field_546 && (var45 !== ModeWhere.field_549 || var39.method_2249() < 2)) {
                    if ((field_5737.field_3224.method_2175() as (| { method_1755: () => unknown } | { method_1758: () => unknown } | { getWorldID: () => unknown } | { method_1759: (arg0: unknown) => unknown }) & { method_1759: (arg0: unknown) => unknown }).method_1759(field_5737.field_3224.method_2177())) {
                        field_5737.field_3224.method_2188();
                    }
                }
            }
            field_5737.method_2854(var40);
            if ((var39.method_2755() && !var39.method_2762()) || var39.method_2770()) {
                try {
                    (globalThis as typeof globalThis & { zap: () => void }).zap();
                } catch ($ex_2) {}
            } else {
                try {
                    (globalThis as typeof globalThis & { unzap: () => void }).unzap();
                } catch ($ex_3) {}
            }
            if (field_5737.clientParameters.field_2268.value === ModeWhere.field_552) {
                JavascriptFunction.method_1749(JavascriptFunction.field_1714);
            }
            field_5741!.setTimeout(0);
            field_5751 = field_5737.field_1693.method_1746();
            field_5737.field_2676.method_388();
            field_5737.field_3225.method_388();
            field_5737.field_3226.method_388();
            field_5737.field_1691.method_1682().method_2855(true);
            if (field_5740 === field_5739) {
                field_5785 = field_5755;
                method_4640(class_11.field_3141);
                field_5737.method_2668(ClientState.field_3067);
                return;
            } else {
                field_5785 = field_5755;
                method_4640(class_11.field_3141);
                field_5737.method_2668(ClientState.field_3065);
                return;
            }
        }
    }
}

// 783 obf: bootstrap.bxr.r
method_4629 = () => {
    const var1 = new Packet(518);
    field_5743 = new Array<number>(4);
    field_5743[0] = Math.floor(Math.random() * 99999999);
    field_5743[1] = Math.floor(Math.random() * 99999999);
    field_5743[2] = Math.floor(Math.random() * 99999999);
    field_5743[3] = Math.floor(Math.random() * 99999999);
    var1.method_454(10);
    var1.method_458(field_5743[0]);
    var1.method_458(field_5743[1]);
    var1.method_458(field_5743[2]);
    var1.method_458(field_5743[3]);
    return var1;
};

// 783 obf: bootstrap.bxr.aI
method_4630 = () => {
    const var1 = method_4629();
    var1.method_458(0);
    var1.method_458(0);
    var1.method_465(field_5745);
    var1.method_459(field_5792);
    var1.method_459(field_5793);
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return var1;
};

// 783 obf: bootstrap.bxr.ax
method_4631 = (): boolean => {
    let var1 = true;
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_992) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_993) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.JS5_CONFIG) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_994) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_995) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_996) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.JS5_SPRITES) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_997) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_999) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1000) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1002) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1003) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1004) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1005) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1006) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1007) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1008) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1009) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1012) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1013) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1014) === null) {
        var1 = false;
    }
    if (field_5737.js5ResourceProvider.method_309(Js5Archive.field_1015) === null) {
        var1 = false;
    }
    return var1;
};

// 783 obf: bootstrap.bxr.d
method_4632 = (arg0): void => {
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_992) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_993) as { method_570: () => unknown }).method_570());
    arg0.method_458(
        (
            field_5737.js5ResourceProvider.method_309(Js5Archive.JS5_CONFIG) as {
                method_570: () => unknown;
            }
        ).method_570()
    );
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_994) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_995) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_996) as { method_570: () => unknown }).method_570());
    arg0.method_458(
        (
            field_5737.js5ResourceProvider.method_309(Js5Archive.JS5_SPRITES) as {
                method_570: () => unknown;
            }
        ).method_570()
    );
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_997) as { method_570: () => unknown }).method_570());
    arg0.method_458(0);
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_999) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1000) as { method_570: () => unknown }).method_570());
    if (!class_23.field_3214) {
        arg0.method_458(0);
    }
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1002) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1003) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1004) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1005) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1006) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1007) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1008) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1009) as { method_570: () => unknown }).method_570());
    arg0.method_458(0);
    arg0.method_458(0);
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1012) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1013) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1014) as { method_570: () => unknown }).method_570());
    arg0.method_458((field_5737.js5ResourceProvider.method_309(Js5Archive.field_1015) as { method_570: () => unknown }).method_570());
    arg0.method_458(0);
    arg0.method_458(0);
    arg0.method_458(0);
    arg0.method_458(0);
    arg0.method_458(0);
    arg0.method_458(0);
};
