import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { class_120 } from '../../unidentified/class_120';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import { LinkedList } from '../../datastructure/LinkedList';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientState } from '../ClientState';

// 822 obf: bootstrap.cbw.g
type DelayedStateChangeGInstance = DelayedStateChangeGInstanceImpl;
// 822 obf: bootstrap.cbw.R
let method_5342: (arg0: number | undefined, arg1: number | undefined) => void;
// 822 obf: bootstrap.cbw.P
let method_5343: (arg0: {
    // 822 obf: bootstrap._lhs
    field_3761: unknown;
    // 822 obf: bootstrap.type
    type: number;
    // 822 obf: bootstrap._jhm
    field_1080: number;
    // 822 obf: bootstrap.value
    value: number;
    // 822 obf: bootstrap._lhn
    field_4241: number;
    // 822 obf: bootstrap._lho
    field_4242: number;
    // 822 obf: bootstrap._lhp
    field_4243: boolean;
    // 822 obf: bootstrap._lhr
    field_4244: boolean;
}) => void;

// 822 obf: bootstrap.cbw.Z
const field_6913 = 1;
// 822 obf: bootstrap.cbw.D
const field_6914 = 2;
// 822 obf: bootstrap.cbw.V
const field_6915 = 3;
// 822 obf: bootstrap.cbw.ad
const field_6916 = 4;
// 822 obf: bootstrap.cbw.C
const field_6917 = 5;
// 822 obf: bootstrap.cbw.j
const field_6918 = 6;
// 822 obf: bootstrap.cbw.i
const field_6919 = 7;
// 822 obf: bootstrap.cbw.Q
const field_6920 = 8;
// 822 obf: bootstrap.cbw.G
const field_6921 = 9;
// 822 obf: bootstrap.cbw.af
const field_6922 = 10;
// 822 obf: bootstrap.cbw.A
const field_6923 = 11;
// 822 obf: bootstrap.cbw.r
const field_6924 = 12;
// 822 obf: bootstrap.cbw.h
const field_6925 = 13;
// 822 obf: bootstrap.cbw.T
const field_6926 = 14;
// 822 obf: bootstrap.cbw.K
const field_6927 = 15;
// 822 obf: bootstrap.cbw.d
const field_6928 = 17;
// 822 obf: bootstrap.cbw.B
const field_6929 = 18;
// 822 obf: bootstrap.cbw.k
const field_6930 = 19;
// 822 obf: bootstrap.cbw.t
const field_6931 = 20;
// 822 obf: bootstrap.cbw.U
const field_6932 = 21;
// 822 obf: bootstrap.cbw.I
const field_6933 = 500;
// 822 obf: bootstrap.cbw.aa
let field_6934: {
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () => ServerConnection;
    };
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._bwx
    field_1612: { method_3031: () => { method_1699: (arg0: unknown, arg1: number) => void } | { method_1698: (arg0: unknown) => unknown } };
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;
    // 822 obf: bootstrap._coy
    interfaceManager: typeof InterfaceManager;
    // 822 obf: bootstrap._cnz
    field_3353: typeof MinimapOverlay;
};
// 822 obf: bootstrap.cbw.o
let field_6935 = 0;

// 822 obf: bootstrap.cbw.X
let field_6937 = false;
// 822 obf: bootstrap.cbw.S
const field_6938 = new LinkedList();
// 822 obf: bootstrap.cbw.J
const field_6939 = new LinkedList();
// 822 obf: bootstrap.cbw.N
const field_6940 = new Array<(DelayedStateChangeGInstance | undefined)[]>(25);

// 822 obf: bootstrap.cbw.R
method_5342 = (arg0: number | undefined, arg1: number | undefined): void => {
    if (arg1 !== ClientState.field_3251 && arg0 !== ClientState.field_3251) {
        field_6938.method_33();
        field_6939.method_33();
        for (let var1 = 0; var1 < field_6940.length; var1++) {
            (field_6940[var1] as (DelayedStateChangeGInstance | undefined)[] | Record<number, DelayedStateChangeGInstance | undefined>) =
                {};
        }
        field_6935 = 0;
        field_6937 = false;
    }
};

// 822 obf: bootstrap.cbw.P
method_5343 = (arg0): void => {
    let var1 = true;
    if (arg0.field_3761) {
        if (arg0.type === field_6913) {
            const var2: unknown = field_6934.field_1488.method_1858(VarDomainType.field_1553, arg0.field_1080);
            (
                field_6934.field_1612.method_3031() as (
                    { method_1699: (arg0: unknown, arg1: number) => void } | { method_1698: (arg0: unknown) => unknown }
                ) & {
                    method_1699: (arg0: unknown, arg1: number) => void;
                }
            ).method_1699(var2, arg0.value);
            field_6934.field_3103.method_3108(arg0.field_1080);
        } else if (arg0.type === field_6914) {
            const var3: unknown = field_6934.field_1488.method_1858(VarDomainType.field_1553, arg0.field_1080);
            (
                field_6934.field_1612.method_3031() as (
                    { method_1699: (arg0: unknown, arg1: number) => void } | { method_1698: (arg0: unknown) => unknown }
                ) & {
                    method_1699: (arg0: unknown, arg1: number) => void;
                }
            ).method_1699(var3, arg0.value);
            field_6934.field_3103.method_3110(arg0.field_1080);
        } else if (arg0.type === field_6915) {
            const var4 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var4 === null) {
                var1 = false;
            } else {
                var4.method_2855(arg0.value);
            }
        } else if (arg0.type === field_6918) {
            const var5 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var5 === null) {
                var1 = false;
            } else {
                var5.method_2816(arg0.value);
            }
        } else if (arg0.type === field_6919) {
            const var6 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var6 === null) {
                var1 = false;
            } else {
                var6.method_2807(arg0.value);
            }
        } else if (arg0.type === field_6925) {
            const var7 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var7 === null) {
                var1 = false;
            } else {
                var7.method_2858(arg0.value);
            }
        } else if (arg0.type === field_6926) {
            field_6934.field_3353.method_2975(arg0.value, arg0.field_4241, true);
        } else if (arg0.type === field_6916) {
            const var8 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var8 === null) {
                var1 = false;
            } else {
                var8.method_2866(arg0.value);
                if (arg0.field_4241 !== undefined) {
                    var8.method_2865(arg0.field_4241);
                }
                if (arg0.field_4242 !== undefined) {
                    var8.method_2868(arg0.field_4242);
                }
                var8.method_2895(undefined);
            }
        } else if (arg0.type === field_6917) {
            const var9 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var9 === null) {
                var1 = false;
            } else {
                var9.method_2901(arg0.value);
            }
        } else if (arg0.type === field_6920) {
            const var10 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var10 === null) {
                var1 = false;
            } else {
                const var11: number[] = var10.method_2871();
                var11[0] = arg0.value;
                var11[1] = arg0.field_4241;
                var10.method_2873(arg0.field_4242);
                if (var10.method_2857() !== -1) {
                    if (var10.method_2876() > 0) {
                        var10.method_2873((var10.method_2872() * 32) / var10.method_2876());
                    } else if (var10.getDataWidth() > 0) {
                        var10.method_2873((var10.method_2872() * 32) / var10.getDataWidth());
                    }
                }
            }
        } else if (arg0.type === field_6922) {
            const var12 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var12 === null) {
                var1 = false;
            } else {
                const var13 = var12.method_2903();
                var13[0] = arg0.value;
                var13[1] = arg0.field_4241;
                const var14: number[] = var12.method_2871();
                var14[2] = arg0.field_4242;
            }
        } else if (arg0.type === field_6923) {
            const var15 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var15 === null) {
                var1 = false;
            } else {
                var15.method_2792(0);
                var15.setCurrentX(arg0.value);
                var15.method_2799(arg0.value);
                var15.method_2794(0);
                var15.setCurrentY(arg0.field_4241);
                var15.method_2800(arg0.field_4241);
            }
        } else if (arg0.type === field_6921) {
            const var16 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var16 === null) {
                var1 = false;
            } else {
                var16.method_2896(arg0.value);
                var16.method_2898(arg0.field_4241);
            }
        } else if (arg0.type === field_6924) {
            const var17 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var17 === null) {
                var1 = false;
            } else if (var17.method_24() === ComponentType.field_3122) {
                let var18 = arg0.value;
                if (var18 > var17.method_3049() - var17.getCurrentHeight()) {
                    var18 = var17.method_3049() - var17.getCurrentHeight();
                }
                if (var18 < 0) {
                    var18 = 0;
                }
                if (var17.method_2860() !== var18) {
                    var17.method_3046(var18);
                }
            }
        } else if (arg0.type === field_6927) {
            const var19 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var19 === null) {
                var1 = false;
            } else if (var19.method_24() === ComponentType.field_3124) {
                const var20 = arg0.value;
                var19.method_3200(var20);
            }
        } else if (arg0.type === field_6929) {
            const var21 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var21 === null) {
                var1 = false;
            } else if (var21.method_24() === ComponentType.field_2921) {
                const var22 = arg0.value;
                const var23 = arg0.field_4241;
                var21.method_2884(var22, var23);
            }
        } else if (arg0.type === field_6928) {
            const var24 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var24 === null) {
                var1 = false;
            } else if (var24.method_24() === ComponentType.field_2921) {
                const var25 = arg0.value;
                const var26 = arg0.field_4241;
                var24.method_2883(var25, var26);
            }
        } else if (arg0.type === field_6930) {
            const var27 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var27 === null) {
                var1 = false;
            } else if (var27.method_24() === ComponentType.field_3124) {
                const var28 = arg0.value;
                var27.method_3202(var28);
            }
        } else if (arg0.type === field_6932) {
            const var29 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var29 === null) {
                var1 = false;
            } else if (var29.method_24() === ComponentType.field_3124) {
                const var30 = arg0.value;
                var29.method_3213(var30);
            }
        } else if (arg0.type === field_6931) {
            const var31 = field_6934.interfaceManager.method_1806().getStaticComponent(arg0.field_1080) as {
                // 822 obf: bootstrap._hod
                method_2855: (arg0: number) => void;

                // 822 obf: bootstrap._hlu
                method_2816: (arg0: number) => void;

                // 822 obf: bootstrap._hle
                method_2807: (arg0: number) => void;

                // 822 obf: bootstrap._hoj
                method_2858: (arg0: number) => void;

                // 822 obf: bootstrap._vhw
                method_2866: (arg0: number) => void;

                // 822 obf: bootstrap._vhv
                method_2865: (arg0: number) => void;

                // 822 obf: bootstrap._vhz
                method_2868: (arg0: number) => void;

                // 822 obf: bootstrap._vjp
                method_2895: (arg0: number | undefined) => void;

                // 822 obf: bootstrap._vjq
                method_2901: (arg0: number) => void;

                // 822 obf: bootstrap._vif
                method_2871: () => number[];

                // 822 obf: bootstrap._vii
                method_2873: (arg0: number) => void;

                // 822 obf: bootstrap._hoh
                method_2857: () => number;

                // 822 obf: bootstrap._vim
                method_2876: () => number;

                // 822 obf: bootstrap._vig
                method_2872: () => number;

                // 822 obf: bootstrap._hki
                getDataWidth: () => number;

                // 822 obf: bootstrap._vjs
                method_2903: () => number[];

                // 822 obf: bootstrap._hju
                method_2792: (arg0: number) => void;

                // 822 obf: bootstrap._hku
                setCurrentX: (arg0: number) => void;

                // 822 obf: bootstrap._hke
                method_2799: (arg0: number) => void;

                // 822 obf: bootstrap._hjw
                method_2794: (arg0: number) => void;

                // 822 obf: bootstrap._hkx
                setCurrentY: (arg0: number) => void;

                // 822 obf: bootstrap._hkg
                method_2800: (arg0: number) => void;

                // 822 obf: bootstrap._jzu
                method_2896: (arg0: number) => void;

                // 822 obf: bootstrap._jzy
                method_2898: (arg0: number) => void;

                // 822 obf: bootstrap._xr
                method_24: () => number;

                // 822 obf: bootstrap._kid
                method_3049: () => number;

                // 822 obf: bootstrap._hlc
                getCurrentHeight: () => number;

                // 822 obf: bootstrap._hol
                method_2860: () => number;

                // 822 obf: bootstrap._khx
                method_3046: (arg0: number) => void;

                // 822 obf: bootstrap._mpe
                method_3200: (arg0: number) => void;

                // 822 obf: bootstrap._viz
                method_2884: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._vix
                method_2883: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._mph
                method_3202: (arg0: number) => void;

                // 822 obf: bootstrap._mpw
                method_3213: (arg0: number) => void;

                // 822 obf: bootstrap._jzt
                method_3163: (arg0: number) => void;
            };
            if (var31 === null) {
                var1 = false;
            } else {
                const var32 = arg0.value;
                var31.method_3163(var32);
            }
        }
    }
    if (var1) {
        if (arg0.field_4243) {
            (field_6939.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6939.unlink)(arg0);
            arg0.field_4243 = false;
        }
        if (arg0.field_4244) {
            (field_6938.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6938.unlink)(arg0);
            arg0.field_4244 = false;
        }
        field_6940[arg0.type][arg0.field_1080] = undefined;
    }
};
// 822 obf: bootstrap.cbw.L
let field_6941 = false;

// 822 obf: bootstrap.cbw.x
const method_5345 = (arg0: number, arg1: number) => {
    field_6941 = false;
    let var1 = field_6940[arg0][arg1];
    if (var1 === undefined) {
        var1 = new DelayedStateChangeGInstanceImpl(arg0, arg1);
        field_6940[arg0][arg1] = var1;
        field_6941 = true;
    }
    return var1;
};
// 822 obf: bootstrap.cbw.g
class DelayedStateChangeGInstanceImpl {
    // 822 obf: bootstrap.cbw.g.type
    type: number;
    // 822 obf: bootstrap.cbw.g._jhm
    readonly field_1080: number;
    // 822 obf: bootstrap.cbw.g._lhp
    field_4243: boolean;
    // 822 obf: bootstrap.cbw.g._lhr
    field_4244: boolean;
    // 822 obf: bootstrap.cbw.g.setTime
    setTime: number | undefined;
    // 822 obf: bootstrap.cbw.g._lhs
    field_3761: boolean;

    // 822 obf: bootstrap.cbw.g.<init>
    constructor(arg0: number, arg1: number) {
        this.type = arg0;
        this.field_1080 = arg1;
        this.field_4243 = false;
        this.field_4244 = false;
        this.setTime = undefined;
        this.field_3761 = false;
    }

    // 822 obf: bootstrap.cbw.g._lht
    method_4029(): void;
    method_4029(this: DelayedStateChangeGInstance): void {
        this.setTime = Date.now() + field_6933;
        if (this.field_4243) {
            (field_6939.unlink as ((arg0: DelayedStateChangeGInstance) => void) & typeof field_6939.unlink)(this);
            this.field_4243 = false;
        }
        if (this.field_4244) {
            (field_6938.unlink as ((arg0: DelayedStateChangeGInstance) => void) & typeof field_6938.unlink)(this);
            this.field_4244 = false;
        }
        (field_6939.method_478 as ((arg0: DelayedStateChangeGInstance) => void) & typeof field_6939.method_478)(this);
        this.field_4243 = true;
    }

    // 822 obf: bootstrap.cbw.g._lhw
    method_4030(): void;
    method_4030(this: DelayedStateChangeGInstance): void {
        this.field_3761 = true;
        if (this.setTime === undefined) {
            if (this.field_4243) {
                (field_6939.unlink as ((arg0: DelayedStateChangeGInstance) => void) & typeof field_6939.unlink)(this);
                this.field_4243 = false;
            }
            if (this.field_4244) {
                (field_6938.unlink as ((arg0: DelayedStateChangeGInstance) => void) & typeof field_6938.unlink)(this);
                this.field_4244 = false;
            }
            (field_6938.method_478 as ((arg0: DelayedStateChangeGInstance) => void) & typeof field_6938.method_478)(this);
            this.field_4244 = true;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.cbw.W
// 822 obf: bootstrap.cbw
export class DelayedStateChange {
    private constructor() {}

    // 822 obf: bootstrap.cbw._lhj
    static method_4028(): number {
        return field_6935;
    }

    // 822 obf: bootstrap.cbw._lhl
    static method_3242(): void {
        field_6935++;
        field_6937 = true;
    }

    // 822 obf: bootstrap.cbw._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2343: () => ServerConnection;
        };
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
        // 822 obf: bootstrap._bwx
        field_1612: {
            method_3031: () => { method_1699: (arg0: unknown, arg1: number) => void } | { method_1698: (arg0: unknown) => unknown };
        };
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;
        // 822 obf: bootstrap._coy
        interfaceManager: typeof InterfaceManager;
        // 822 obf: bootstrap._cnz
        field_3353: typeof MinimapOverlay;
    }): void {
        field_6934 = arg0;
        method_5342(undefined, undefined);
    }

    // 822 obf: bootstrap.cbw._car
    static method_2255: (arg0: number | undefined, arg1: number | undefined) => void = method_5342;

    // 822 obf: bootstrap.cbw._rt
    // 822 obf: bootstrap.cbw.O
    static method_196(): void {
        for (
            let var1 = field_6938.method_474() as {
                // 822 obf: bootstrap.setTime
                setTime: number;
                // 822 obf: bootstrap._lhs
                field_3761: unknown;
                // 822 obf: bootstrap.type
                type: number;
                // 822 obf: bootstrap._jhm
                field_1080: number;
                // 822 obf: bootstrap.value
                value: number;
                // 822 obf: bootstrap._lhn
                field_4241: number;
                // 822 obf: bootstrap._lho
                field_4242: number;
                // 822 obf: bootstrap._lhp
                field_4243: boolean;
                // 822 obf: bootstrap._lhr
                field_4244: boolean;
            };
            var1 !== null;
            var1 = field_6938.method_475() as {
                // 822 obf: bootstrap.setTime
                setTime: number;
                // 822 obf: bootstrap._lhs
                field_3761: unknown;
                // 822 obf: bootstrap.type
                type: number;
                // 822 obf: bootstrap._jhm
                field_1080: number;
                // 822 obf: bootstrap.value
                value: number;
                // 822 obf: bootstrap._lhn
                field_4241: number;
                // 822 obf: bootstrap._lho
                field_4242: number;
                // 822 obf: bootstrap._lhp
                field_4243: boolean;
                // 822 obf: bootstrap._lhr
                field_4244: boolean;
            }
        ) {
            method_5343(var1);
        }
        const var2 = Date.now();
        for (
            let var3 = field_6939.method_474() as {
                // 822 obf: bootstrap.setTime
                setTime: number;
                // 822 obf: bootstrap._lhs
                field_3761: unknown;
                // 822 obf: bootstrap.type
                type: number;
                // 822 obf: bootstrap._jhm
                field_1080: number;
                // 822 obf: bootstrap.value
                value: number;
                // 822 obf: bootstrap._lhn
                field_4241: number;
                // 822 obf: bootstrap._lho
                field_4242: number;
                // 822 obf: bootstrap._lhp
                field_4243: boolean;
                // 822 obf: bootstrap._lhr
                field_4244: boolean;
            };
            var3 !== null;
            var3 = field_6939.method_475() as {
                // 822 obf: bootstrap.setTime
                setTime: number;
                // 822 obf: bootstrap._lhs
                field_3761: unknown;
                // 822 obf: bootstrap.type
                type: number;
                // 822 obf: bootstrap._jhm
                field_1080: number;
                // 822 obf: bootstrap.value
                value: number;
                // 822 obf: bootstrap._lhn
                field_4241: number;
                // 822 obf: bootstrap._lho
                field_4242: number;
                // 822 obf: bootstrap._lhp
                field_4243: boolean;
                // 822 obf: bootstrap._lhr
                field_4244: boolean;
            }
        ) {
            if (var3.setTime <= var2) {
                method_5343(var3);
            }
        }
        if (field_6937) {
            const var4 = field_6934.field_2356.method_2343();
            if (var4 !== undefined) {
                const var5 = var4.method_2087(ClientProt.field_1969);
                var5.packet.method_120(field_6935);
                var4.method_2088(var5);
                field_6937 = false;
            }
        }
    }

    // 822 obf: bootstrap.cbw._lhx
    // 822 obf: bootstrap.cbw.H
    static method_3245(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_5345(field_6913, arg1.getID()) as ReturnType<typeof method_5345> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw._lhy
    // 822 obf: bootstrap.cbw.F
    static method_3246(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._hc
            method_1696: () => unknown;

            // 822 obf: bootstrap._hk
            method_1697: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg2: unknown
    ): void {
        const var1 = method_5345(field_6913, (arg1.method_1696() as { getID: () => number }).getID()) as ReturnType<typeof method_5345> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_4030();
            if (field_6941) {
                var1.value = (
                    field_6934.field_1612.method_3031() as (
                        { method_1699: (arg0: unknown, arg1: number) => void } | { method_1698: (arg0: unknown) => unknown }
                    ) & {
                        method_1698: (arg0: unknown) => unknown;
                    }
                ).method_1698(arg1.method_1696());
            }
            var1.value = arg1.method_1697(var1.value, arg2);
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw._lhz
    // 822 obf: bootstrap.cbw.E
    static method_3247(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_5345(field_6914, arg1.getID()) as ReturnType<typeof method_5345> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw._lia
    // 822 obf: bootstrap.cbw.z
    static method_3389(arg0: boolean, arg1: number, arg2: string): void {
        const var1 = method_5345(field_6915, arg1) as ReturnType<typeof method_5345> & {
            value: string;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw._lib
    // 822 obf: bootstrap.cbw.y
    static method_3398(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5345(field_6918, arg1) as ReturnType<typeof method_5345> & {
            value: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw._lid
    // 822 obf: bootstrap.cbw.v
    static method_3390(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5345(field_6919, arg1) as ReturnType<typeof method_5345> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw._lie
    static method_3391(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5345(field_6925, arg1) as ReturnType<typeof method_5345> & {
            value: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw._lif
    static method_2970(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5345(field_6926, 0) as ReturnType<typeof method_5345> & {
            value: number;
            field_4241: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg1;
            var1.field_4241 = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.s
    // 822 obf: bootstrap.cbw._lig
    static method_3392(arg0: boolean, arg1: number, arg2: number, arg3: unknown, arg4: number): void {
        const var1 = method_5345(field_6916, arg1) as ReturnType<typeof method_5345> & {
            value: unknown;
            field_4241: number;
            field_4242: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg3;
            var1.field_4241 = arg2;
            var1.field_4242 = arg4;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.q
    // 822 obf: bootstrap.cbw._lii
    static method_3388(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5345(field_6924, arg1) as ReturnType<typeof method_5345> & {
            value: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.n
    // 822 obf: bootstrap.cbw._lik
    static method_3393(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5345(field_6917, arg1) as ReturnType<typeof method_5345> & {
            value: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.m
    // 822 obf: bootstrap.cbw._lim
    static method_3395(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_5345(field_6920, arg1) as ReturnType<typeof method_5345> & {
            value: unknown;
            field_4241: unknown;
            field_4242: unknown;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
            var1.field_4241 = arg3;
            var1.field_4242 = arg4;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.e
    // 822 obf: bootstrap.cbw._lio
    static method_3396(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_5345(field_6922, arg1) as ReturnType<typeof method_5345> & {
            value: unknown;
            field_4241: unknown;
            field_4242: unknown;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
            var1.field_4241 = arg3;
            var1.field_4242 = arg4;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.c
    // 822 obf: bootstrap.cbw._liq
    static method_3387(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_5345(field_6923, arg1) as ReturnType<typeof method_5345> & {
            value: number;
            field_4241: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
            var1.field_4241 = arg3;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.b
    // 822 obf: bootstrap.cbw._lis
    static method_3394(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_5345(field_6921, arg1) as ReturnType<typeof method_5345> & {
            value: number;
            field_4241: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
            var1.field_4241 = arg3;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.a
    // 822 obf: bootstrap.cbw._lit
    static method_3397(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5345(field_6927, arg1) as ReturnType<typeof method_5345> & {
            value: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.ah
    // 822 obf: bootstrap.cbw._liu
    static method_3929(arg0: unknown, arg1: number, arg2: unknown): void {
        const var1 = method_5345(field_6930, arg1) as ReturnType<typeof method_5345> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.ag
    // 822 obf: bootstrap.cbw._liw
    static method_3400(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_5345(field_6929, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_5345> & {
            value: number;
            field_4241: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg3;
            var1.field_4241 = arg4;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.ae
    // 822 obf: bootstrap.cbw._liy
    static method_3399(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_5345(field_6928, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_5345> & {
            value: number;
            field_4241: number;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg3;
            var1.field_4241 = arg4;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.ac
    // 822 obf: bootstrap.cbw._liz
    static method_3402(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5345(field_6932, arg1) as ReturnType<typeof method_5345> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }

    // 822 obf: bootstrap.cbw.Y
    // 822 obf: bootstrap.cbw._ljb
    static method_3401(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5345(field_6931, arg1) as ReturnType<typeof method_5345> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_4030();
            var1.value = arg2;
        } else {
            var1.method_4029();
        }
    }
}
