import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import type { TransmissionManager } from '../network/TransmissionManager';
import { LinkedList } from '../../datastructure/LinkedList';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientState } from '../ClientState';

// 854 obf: bootstrap.zf.b
type DelayedStateChangeBInstance = DelayedStateChangeBInstanceImpl;
// 854 obf: bootstrap.zf.R
let method_5214: (arg0: number | undefined, arg1: number | undefined) => void;
// 854 obf: bootstrap.zf.O
let method_5215: (arg0: {
    // 854 obf: bootstrap._lmo
    field_3878: unknown;
    // 854 obf: bootstrap.type
    type: number;
    // 854 obf: bootstrap._jkt
    field_1729: number;
    // 854 obf: bootstrap.value
    value: number;
    // 854 obf: bootstrap._lmj
    field_4079: number;
    // 854 obf: bootstrap._lml
    field_4080: number;
    // 854 obf: bootstrap._lmm
    field_4081: boolean;
    // 854 obf: bootstrap._lmn
    field_4082: boolean;
}) => void;

// 854 obf: bootstrap.zf.ae
const field_6632 = 1;
// 854 obf: bootstrap.zf.q
const field_6633 = 2;
// 854 obf: bootstrap.zf.Z
const field_6634 = 3;
// 854 obf: bootstrap.zf.ag
const field_6635 = 4;
// 854 obf: bootstrap.zf.o
const field_6636 = 5;
// 854 obf: bootstrap.zf.e
const field_6637 = 6;
// 854 obf: bootstrap.zf.d
const field_6638 = 7;
// 854 obf: bootstrap.zf.P
const field_6639 = 8;
// 854 obf: bootstrap.zf.r
const field_6640 = 9;
// 854 obf: bootstrap.zf.ah
const field_6641 = 10;
// 854 obf: bootstrap.zf.m
const field_6642 = 11;
// 854 obf: bootstrap.zf.i
const field_6643 = 12;
// 854 obf: bootstrap.zf.c
const field_6644 = 13;
// 854 obf: bootstrap.zf.W
const field_6645 = 14;
// 854 obf: bootstrap.zf.u
const field_6646 = 15;
// 854 obf: bootstrap.zf.a
const field_6647 = 17;
// 854 obf: bootstrap.zf.n
const field_6648 = 18;
// 854 obf: bootstrap.zf.g
const field_6649 = 19;
// 854 obf: bootstrap.zf.j
const field_6650 = 20;
// 854 obf: bootstrap.zf.Y
const field_6651 = 21;
// 854 obf: bootstrap.zf.X
const field_6652 = 500;
// 854 obf: bootstrap.zf.ad
let field_6653: {
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._bwz
    field_2329: { method_2993: () => { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown } };
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
    // 854 obf: bootstrap._cpi
    interfaceManager: typeof InterfaceManager;
    // 854 obf: bootstrap._com
    field_3561: typeof MinimapOverlay;
};
// 854 obf: bootstrap.zf.h
let field_6654 = 0;

// 854 obf: bootstrap.zf.ac
let field_6656 = false;
// 854 obf: bootstrap.zf.V
const field_6657 = new LinkedList();
// 854 obf: bootstrap.zf.s
const field_6658 = new LinkedList();
// 854 obf: bootstrap.zf.C
const field_6659 = new Array<(DelayedStateChangeBInstance | undefined)[]>(25);

// 854 obf: bootstrap.zf.R
method_5214 = (arg0: number | undefined, arg1: number | undefined): void => {
    if (arg1 !== ClientState.field_3412 && arg0 !== ClientState.field_3412) {
        field_6657.method_64();
        field_6658.method_64();
        for (let var1 = 0; var1 < field_6659.length; var1++) {
            (field_6659[var1] as (DelayedStateChangeBInstance | undefined)[] | Record<number, DelayedStateChangeBInstance | undefined>) =
                {};
        }
        field_6654 = 0;
        field_6656 = false;
    }
};

// 854 obf: bootstrap.zf.O
method_5215 = (arg0): void => {
    let var1 = true;
    if (arg0.field_3878) {
        if (arg0.type === field_6632) {
            const var2: unknown = field_6653.field_1662.method_2061(VarDomainType.field_2006, arg0.field_1729);
            (
                field_6653.field_2329.method_2993() as (
                    { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                ) & {
                    setVarValue: (arg0: unknown, arg1: number) => void;
                }
            ).setVarValue(var2, arg0.value);
            field_6653.field_3351.method_3341(arg0.field_1729);
        } else if (arg0.type === field_6633) {
            const var3: unknown = field_6653.field_1662.method_2061(VarDomainType.field_2006, arg0.field_1729);
            (
                field_6653.field_2329.method_2993() as (
                    { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                ) & {
                    setVarValue: (arg0: unknown, arg1: number) => void;
                }
            ).setVarValue(var3, arg0.value);
            field_6653.field_3351.method_3343(arg0.field_1729);
        } else if (arg0.type === field_6634) {
            const var4 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var4 === null) {
                var1 = false;
            } else {
                var4.method_2691(arg0.value);
            }
        } else if (arg0.type === field_6637) {
            const var5 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var5 === null) {
                var1 = false;
            } else {
                var5.method_1509(arg0.value);
            }
        } else if (arg0.type === field_6638) {
            const var6 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var6 === null) {
                var1 = false;
            } else {
                var6.method_2644(arg0.value);
            }
        } else if (arg0.type === field_6644) {
            const var7 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var7 === null) {
                var1 = false;
            } else {
                var7.method_2694(arg0.value);
            }
        } else if (arg0.type === field_6645) {
            field_6653.field_3561.method_2559(arg0.value, arg0.field_4079, true);
        } else if (arg0.type === field_6635) {
            const var8 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var8 === null) {
                var1 = false;
            } else {
                var8.method_3102(arg0.value);
                if (arg0.field_4079 !== undefined) {
                    var8.method_3101(arg0.field_4079);
                }
                if (arg0.field_4080 !== undefined) {
                    var8.method_3104(arg0.field_4080);
                }
                var8.method_3131(undefined);
            }
        } else if (arg0.type === field_6636) {
            const var9 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var9 === null) {
                var1 = false;
            } else {
                var9.method_3132(arg0.value);
            }
        } else if (arg0.type === field_6639) {
            const var10 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var10 === null) {
                var1 = false;
            } else {
                const var11: number[] = var10.method_3107();
                var11[0] = arg0.value;
                var11[1] = arg0.field_4079;
                var10.method_3109(arg0.field_4080);
                if (var10.method_2693() !== -1) {
                    if (var10.method_3112() > 0) {
                        var10.method_3109((var10.method_3108() * 32) / var10.method_3112());
                    } else if (var10.getDataWidth() > 0) {
                        var10.method_3109((var10.method_3108() * 32) / var10.getDataWidth());
                    }
                }
            }
        } else if (arg0.type === field_6641) {
            const var12 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var12 === null) {
                var1 = false;
            } else {
                const var13 = var12.method_3134();
                var13[0] = arg0.value;
                var13[1] = arg0.field_4079;
                const var14: number[] = var12.method_3107();
                var14[2] = arg0.field_4080;
            }
        } else if (arg0.type === field_6642) {
            const var15 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var15 === null) {
                var1 = false;
            } else {
                var15.method_2629(0);
                var15.setCurrentX(arg0.value);
                var15.method_2636(arg0.value);
                var15.method_2631(0);
                var15.setCurrentY(arg0.field_4079);
                var15.method_2637(arg0.field_4079);
            }
        } else if (arg0.type === field_6640) {
            const var16 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var16 === null) {
                var1 = false;
            } else {
                var16.method_3032(arg0.value);
                var16.method_3034(arg0.field_4079);
            }
        } else if (arg0.type === field_6643) {
            const var17 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var17 === null) {
                var1 = false;
            } else if (var17.method_353() === ComponentType.field_3217) {
                let var18 = arg0.value;
                if (var18 > var17.method_2704() - var17.getCurrentHeight()) {
                    var18 = var17.method_2704() - var17.getCurrentHeight();
                }
                if (var18 < 0) {
                    var18 = 0;
                }
                if (var17.method_2696() !== var18) {
                    var17.method_2701(var18);
                }
            }
        } else if (arg0.type === field_6646) {
            const var19 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var19 === null) {
                var1 = false;
            } else if (var19.method_353() === ComponentType.field_3219) {
                const var20 = arg0.value;
                var19.method_3083(var20);
            }
        } else if (arg0.type === field_6648) {
            const var21 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var21 === null) {
                var1 = false;
            } else if (var21.method_353() === ComponentType.field_1895) {
                const var22 = arg0.value;
                const var23 = arg0.field_4079;
                var21.method_3120(var22, var23);
            }
        } else if (arg0.type === field_6647) {
            const var24 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var24 === null) {
                var1 = false;
            } else if (var24.method_353() === ComponentType.field_1895) {
                const var25 = arg0.value;
                const var26 = arg0.field_4079;
                var24.method_3119(var25, var26);
            }
        } else if (arg0.type === field_6649) {
            const var27 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var27 === null) {
                var1 = false;
            } else if (var27.method_353() === ComponentType.field_3219) {
                const var28 = arg0.value;
                var27.method_3085(var28);
            }
        } else if (arg0.type === field_6651) {
            const var29 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var29 === null) {
                var1 = false;
            } else if (var29.method_353() === ComponentType.field_3219) {
                const var30 = arg0.value;
                var29.method_3096(var30);
            }
        } else if (arg0.type === field_6650) {
            const var31 = field_6653.interfaceManager.method_3192().getStaticComponent(arg0.field_1729) as {
                // 854 obf: bootstrap._hoj
                method_2691: (arg0: number) => void;

                // 854 obf: bootstrap._hmb
                method_1509: (arg0: number) => void;

                // 854 obf: bootstrap._hlp
                method_2644: (arg0: number) => void;

                // 854 obf: bootstrap._hon
                method_2694: (arg0: number) => void;

                // 854 obf: bootstrap._vuy
                method_3102: (arg0: number) => void;

                // 854 obf: bootstrap._vuw
                method_3101: (arg0: number) => void;

                // 854 obf: bootstrap._vvb
                method_3104: (arg0: number) => void;

                // 854 obf: bootstrap._vwv
                method_3131: (arg0: number | undefined) => void;

                // 854 obf: bootstrap._vww
                method_3132: (arg0: number) => void;

                // 854 obf: bootstrap._vvf
                method_3107: () => number[];

                // 854 obf: bootstrap._vvj
                method_3109: (arg0: number) => void;

                // 854 obf: bootstrap._hol
                method_2693: () => number;

                // 854 obf: bootstrap._vvo
                method_3112: () => number;

                // 854 obf: bootstrap._vvh
                method_3108: () => number;

                // 854 obf: bootstrap._hks
                getDataWidth: () => number;

                // 854 obf: bootstrap._vwz
                method_3134: () => number[];

                // 854 obf: bootstrap._hka
                method_2629: (arg0: number) => void;

                // 854 obf: bootstrap._hle
                setCurrentX: (arg0: number) => void;

                // 854 obf: bootstrap._hkn
                method_2636: (arg0: number) => void;

                // 854 obf: bootstrap._hke
                method_2631: (arg0: number) => void;

                // 854 obf: bootstrap._hli
                setCurrentY: (arg0: number) => void;

                // 854 obf: bootstrap._hkr
                method_2637: (arg0: number) => void;

                // 854 obf: bootstrap._kdg
                method_3032: (arg0: number) => void;

                // 854 obf: bootstrap._kdk
                method_3034: (arg0: number) => void;

                // 854 obf: bootstrap._ye
                method_353: () => number;

                // 854 obf: bootstrap._klx
                method_2704: () => number;

                // 854 obf: bootstrap._hlm
                getCurrentHeight: () => number;

                // 854 obf: bootstrap._hoq
                method_2696: () => number;

                // 854 obf: bootstrap._klt
                method_2701: (arg0: number) => void;

                // 854 obf: bootstrap._mue
                method_3083: (arg0: number) => void;

                // 854 obf: bootstrap._vwd
                method_3120: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._vwb
                method_3119: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._mug
                method_3085: (arg0: number) => void;

                // 854 obf: bootstrap._muu
                method_3096: (arg0: number) => void;

                // 854 obf: bootstrap._kdf
                method_3031: (arg0: number) => void;
            };
            if (var31 === null) {
                var1 = false;
            } else {
                const var32 = arg0.value;
                var31.method_3031(var32);
            }
        }
    }
    if (var1) {
        if (arg0.field_4081) {
            (field_6658.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6658.unlink)(arg0);
            arg0.field_4081 = false;
        }
        if (arg0.field_4082) {
            (field_6657.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6657.unlink)(arg0);
            arg0.field_4082 = false;
        }
        field_6659[arg0.type][arg0.field_1729] = undefined;
    }
};
// 854 obf: bootstrap.zf.y
let field_6660 = false;

// 854 obf: bootstrap.zf.k
const method_5217 = (arg0: number, arg1: number) => {
    field_6660 = false;
    let var1 = field_6659[arg0][arg1];
    if (var1 === undefined) {
        var1 = new DelayedStateChangeBInstanceImpl(arg0, arg1);
        field_6659[arg0][arg1] = var1;
        field_6660 = true;
    }
    return var1;
};
// 854 obf: bootstrap.zf.b
class DelayedStateChangeBInstanceImpl {
    // 854 obf: bootstrap.zf.b.type
    type: number;
    // 854 obf: bootstrap.zf.b._jkt
    readonly field_1729: number;
    // 854 obf: bootstrap.zf.b._lmm
    field_4081: boolean;
    // 854 obf: bootstrap.zf.b._lmn
    field_4082: boolean;
    // 854 obf: bootstrap.zf.b.setTime
    setTime: number | undefined;
    // 854 obf: bootstrap.zf.b._lmo
    field_3878: boolean;

    // 854 obf: bootstrap.zf.b.<init>
    constructor(arg0: number, arg1: number) {
        this.type = arg0;
        this.field_1729 = arg1;
        this.field_4081 = false;
        this.field_4082 = false;
        this.setTime = undefined;
        this.field_3878 = false;
    }

    // 854 obf: bootstrap.zf.b._lmp
    method_3928(): void;
    method_3928(this: DelayedStateChangeBInstance): void {
        this.setTime = Date.now() + field_6652;
        if (this.field_4081) {
            (field_6658.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6658.unlink)(this);
            this.field_4081 = false;
        }
        if (this.field_4082) {
            (field_6657.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6657.unlink)(this);
            this.field_4082 = false;
        }
        (field_6658.method_514 as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6658.method_514)(this);
        this.field_4081 = true;
    }

    // 854 obf: bootstrap.zf.b._lms
    method_3929(): void;
    method_3929(this: DelayedStateChangeBInstance): void {
        this.field_3878 = true;
        if (this.setTime === undefined) {
            if (this.field_4081) {
                (field_6658.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6658.unlink)(this);
                this.field_4081 = false;
            }
            if (this.field_4082) {
                (field_6657.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6657.unlink)(this);
                this.field_4082 = false;
            }
            (field_6657.method_514 as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6657.method_514)(this);
            this.field_4082 = true;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.zf.ab
// 854 obf: bootstrap.zf
export class DelayedStateChange {
    private constructor() {}

    // 854 obf: bootstrap.zf._lmg
    static method_3926(): number {
        return field_6654;
    }

    // 854 obf: bootstrap.zf._lmi
    static method_3188(): void {
        field_6654++;
        field_6656 = true;
    }

    // 854 obf: bootstrap.zf._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cmn
        field_3052: {
            getConnection: () => ServerConnection;
        };
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
        // 854 obf: bootstrap._bwz
        field_2329: {
            method_2993: () => { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown };
        };
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;
        // 854 obf: bootstrap._cpi
        interfaceManager: typeof InterfaceManager;
        // 854 obf: bootstrap._com
        field_3561: typeof MinimapOverlay;
    }): void {
        field_6653 = arg0;
        method_5214(undefined, undefined);
    }

    // 854 obf: bootstrap.zf._cau
    static changeMainState: (arg0: number | undefined, arg1: number | undefined) => void = method_5214;

    // 854 obf: bootstrap.zf._rz
    // 854 obf: bootstrap.zf.J
    static method_291(): void {
        for (
            let var1 = field_6657.method_517() as {
                // 854 obf: bootstrap.setTime
                setTime: number;
                // 854 obf: bootstrap._lmo
                field_3878: unknown;
                // 854 obf: bootstrap.type
                type: number;
                // 854 obf: bootstrap._jkt
                field_1729: number;
                // 854 obf: bootstrap.value
                value: number;
                // 854 obf: bootstrap._lmj
                field_4079: number;
                // 854 obf: bootstrap._lml
                field_4080: number;
                // 854 obf: bootstrap._lmm
                field_4081: boolean;
                // 854 obf: bootstrap._lmn
                field_4082: boolean;
            };
            var1 !== null;
            var1 = field_6657.method_518() as {
                // 854 obf: bootstrap.setTime
                setTime: number;
                // 854 obf: bootstrap._lmo
                field_3878: unknown;
                // 854 obf: bootstrap.type
                type: number;
                // 854 obf: bootstrap._jkt
                field_1729: number;
                // 854 obf: bootstrap.value
                value: number;
                // 854 obf: bootstrap._lmj
                field_4079: number;
                // 854 obf: bootstrap._lml
                field_4080: number;
                // 854 obf: bootstrap._lmm
                field_4081: boolean;
                // 854 obf: bootstrap._lmn
                field_4082: boolean;
            }
        ) {
            method_5215(var1);
        }
        const var2 = Date.now();
        for (
            let var3 = field_6658.method_517() as {
                // 854 obf: bootstrap.setTime
                setTime: number;
                // 854 obf: bootstrap._lmo
                field_3878: unknown;
                // 854 obf: bootstrap.type
                type: number;
                // 854 obf: bootstrap._jkt
                field_1729: number;
                // 854 obf: bootstrap.value
                value: number;
                // 854 obf: bootstrap._lmj
                field_4079: number;
                // 854 obf: bootstrap._lml
                field_4080: number;
                // 854 obf: bootstrap._lmm
                field_4081: boolean;
                // 854 obf: bootstrap._lmn
                field_4082: boolean;
            };
            var3 !== null;
            var3 = field_6658.method_518() as {
                // 854 obf: bootstrap.setTime
                setTime: number;
                // 854 obf: bootstrap._lmo
                field_3878: unknown;
                // 854 obf: bootstrap.type
                type: number;
                // 854 obf: bootstrap._jkt
                field_1729: number;
                // 854 obf: bootstrap.value
                value: number;
                // 854 obf: bootstrap._lmj
                field_4079: number;
                // 854 obf: bootstrap._lml
                field_4080: number;
                // 854 obf: bootstrap._lmm
                field_4081: boolean;
                // 854 obf: bootstrap._lmn
                field_4082: boolean;
            }
        ) {
            if (var3.setTime <= var2) {
                method_5215(var3);
            }
        }
        if (field_6656) {
            const var4 = field_6653.field_3052.getConnection();
            if (var4 !== undefined) {
                const var5 = var4.method_2435(ClientProt.field_2999);
                var5.packet.method_153(field_6654);
                var4.method_2436(var5);
                field_6656 = false;
            }
        }
    }

    // 854 obf: bootstrap.zf._lmu
    // 854 obf: bootstrap.zf.U
    static method_3443(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_5217(field_6632, arg1.getID()) as ReturnType<typeof method_5217> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf._lmv
    // 854 obf: bootstrap.zf.T
    static method_3927(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._hf
            method_2791: () => unknown;

            // 854 obf: bootstrap._hm
            method_2792: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg2: unknown
    ): void {
        const var1 = method_5217(field_6632, (arg1.method_2791() as { getID: () => number }).getID()) as ReturnType<typeof method_5217> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3929();
            if (field_6660) {
                var1.value = (
                    field_6653.field_2329.method_2993() as (
                        { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                    ) & {
                        getVarValue: (arg0: unknown) => unknown;
                    }
                ).getVarValue(arg1.method_2791());
            }
            var1.value = arg1.method_2792(var1.value, arg2);
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf._lmw
    // 854 obf: bootstrap.zf.S
    static method_3445(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_5217(field_6633, arg1.getID()) as ReturnType<typeof method_5217> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf._lmy
    // 854 obf: bootstrap.zf.Q
    static method_3172(arg0: boolean, arg1: number, arg2: string): void {
        const var1 = method_5217(field_6634, arg1) as ReturnType<typeof method_5217> & {
            value: string;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf._lna
    // 854 obf: bootstrap.zf.N
    static method_3163(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5217(field_6637, arg1) as ReturnType<typeof method_5217> & {
            value: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf._lnb
    // 854 obf: bootstrap.zf.M
    static method_3162(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5217(field_6638, arg1) as ReturnType<typeof method_5217> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf._lnc
    static method_3168(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5217(field_6644, arg1) as ReturnType<typeof method_5217> & {
            value: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf._lne
    static method_2548(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5217(field_6645, 0) as ReturnType<typeof method_5217> & {
            value: number;
            field_4079: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg1;
            var1.field_4079 = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.K
    // 854 obf: bootstrap.zf._lnf
    static method_3169(arg0: boolean, arg1: number, arg2: number, arg3: unknown, arg4: number): void {
        const var1 = method_5217(field_6635, arg1) as ReturnType<typeof method_5217> & {
            value: unknown;
            field_4079: number;
            field_4080: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg3;
            var1.field_4079 = arg2;
            var1.field_4080 = arg4;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.I
    // 854 obf: bootstrap.zf._lng
    static method_3167(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5217(field_6643, arg1) as ReturnType<typeof method_5217> & {
            value: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.H
    // 854 obf: bootstrap.zf._lnh
    static method_3174(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5217(field_6636, arg1) as ReturnType<typeof method_5217> & {
            value: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.G
    // 854 obf: bootstrap.zf._lni
    static method_3165(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_5217(field_6639, arg1) as ReturnType<typeof method_5217> & {
            value: unknown;
            field_4079: unknown;
            field_4080: unknown;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
            var1.field_4079 = arg3;
            var1.field_4080 = arg4;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.F
    // 854 obf: bootstrap.zf._lnj
    static method_3166(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_5217(field_6641, arg1) as ReturnType<typeof method_5217> & {
            value: unknown;
            field_4079: unknown;
            field_4080: unknown;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
            var1.field_4079 = arg3;
            var1.field_4080 = arg4;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.E
    // 854 obf: bootstrap.zf._lnk
    static method_3161(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_5217(field_6642, arg1) as ReturnType<typeof method_5217> & {
            value: number;
            field_4079: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
            var1.field_4079 = arg3;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.D
    // 854 obf: bootstrap.zf._lnm
    static method_3164(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_5217(field_6640, arg1) as ReturnType<typeof method_5217> & {
            value: number;
            field_4079: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
            var1.field_4079 = arg3;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.B
    // 854 obf: bootstrap.zf._lnn
    static method_3173(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5217(field_6646, arg1) as ReturnType<typeof method_5217> & {
            value: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.A
    // 854 obf: bootstrap.zf._lnp
    static method_3160(arg0: unknown, arg1: number, arg2: unknown): void {
        const var1 = method_5217(field_6649, arg1) as ReturnType<typeof method_5217> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.z
    // 854 obf: bootstrap.zf._lnq
    static method_3159(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_5217(field_6648, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_5217> & {
            value: number;
            field_4079: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg3;
            var1.field_4079 = arg4;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.x
    // 854 obf: bootstrap.zf._lns
    static method_3158(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_5217(field_6647, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_5217> & {
            value: number;
            field_4079: number;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg3;
            var1.field_4079 = arg4;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.v
    // 854 obf: bootstrap.zf._lnt
    static method_3170(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5217(field_6651, arg1) as ReturnType<typeof method_5217> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }

    // 854 obf: bootstrap.zf.t
    // 854 obf: bootstrap.zf._lnu
    static method_3171(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5217(field_6650, arg1) as ReturnType<typeof method_5217> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3929();
            var1.value = arg2;
        } else {
            var1.method_3928();
        }
    }
}
