import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { class_108 } from '../../unidentified/class_108';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import { LinkedList } from '../../datastructure/LinkedList';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientState } from '../ClientState';

// 789 obf: bootstrap.bck.b
type DelayedStateChangeBInstance = DelayedStateChangeBInstanceImpl;
// 789 obf: bootstrap.bck.Q
let method_4601: (arg0: number | undefined, arg1: number | undefined) => void;
// 789 obf: bootstrap.bck.L
let method_4602: (arg0: {
    // 789 obf: bootstrap._ldh
    field_2373: unknown;
    // 789 obf: bootstrap.type
    type: number;
    // 789 obf: bootstrap._jcg
    field_1493: number;
    // 789 obf: bootstrap.value
    value: number;
    // 789 obf: bootstrap._ldc
    field_2374: number;
    // 789 obf: bootstrap._lde
    field_2375: number;
    // 789 obf: bootstrap._ldf
    field_2376: boolean;
    // 789 obf: bootstrap._ldg
    field_2377: boolean;
}) => void;

// 789 obf: bootstrap.bck.ae
const field_5450 = 1;
// 789 obf: bootstrap.bck.o
const field_5451 = 2;
// 789 obf: bootstrap.bck.aa
const field_5452 = 3;
// 789 obf: bootstrap.bck.ah
const field_5453 = 4;
// 789 obf: bootstrap.bck.n
const field_5454 = 5;
// 789 obf: bootstrap.bck.e
const field_5455 = 6;
// 789 obf: bootstrap.bck.d
const field_5456 = 7;
// 789 obf: bootstrap.bck.O
const field_5457 = 8;
// 789 obf: bootstrap.bck.s
const field_5458 = 9;
// 789 obf: bootstrap.bck.ai
const field_5459 = 10;
// 789 obf: bootstrap.bck.k
const field_5460 = 11;
// 789 obf: bootstrap.bck.h
const field_5461 = 12;
// 789 obf: bootstrap.bck.c
const field_5462 = 13;
// 789 obf: bootstrap.bck.X
const field_5463 = 14;
// 789 obf: bootstrap.bck.z
const field_5464 = 15;
// 789 obf: bootstrap.bck.V
const field_5465 = 16;
// 789 obf: bootstrap.bck.a
const field_5466 = 17;
// 789 obf: bootstrap.bck.m
const field_5467 = 18;
// 789 obf: bootstrap.bck.f
const field_5468 = 19;
// 789 obf: bootstrap.bck.i
const field_5469 = 20;
// 789 obf: bootstrap.bck.Z
const field_5470 = 21;
// 789 obf: bootstrap.bck.Y
const field_5471 = 500;
// 789 obf: bootstrap.bck.ag
let field_5472: {
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () => ServerConnection;
    };
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
    // 789 obf: bootstrap._bxb
    field_1482: { method_2084: () => { method_1644: (arg0: unknown, arg1: number) => void } | { method_1643: (arg0: unknown) => unknown } };
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;
    // 789 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 789 obf: bootstrap._cnm
    field_2372: typeof MinimapOverlay;
};
// 789 obf: bootstrap.bck.g
let field_5473 = 0;

// 789 obf: bootstrap.bck.ad
let field_5475 = false;
// 789 obf: bootstrap.bck.W
const field_5476 = new LinkedList();
// 789 obf: bootstrap.bck.y
const field_5477 = new LinkedList();
// 789 obf: bootstrap.bck.F
const field_5478 = new Array<(DelayedStateChangeBInstance | undefined)[]>(25);

// 789 obf: bootstrap.bck.Q
method_4601 = (arg0: number | undefined, arg1: number | undefined): void => {
    if (arg1 !== ClientState.field_2242 && arg0 !== ClientState.field_2242) {
        field_5476.method_444();
        field_5477.method_444();
        for (let var1 = 0; var1 < field_5478.length; var1++) {
            (field_5478[var1] as (DelayedStateChangeBInstance | undefined)[] | Record<number, DelayedStateChangeBInstance | undefined>) =
                {};
        }
        field_5473 = 0;
        field_5475 = false;
    }
};

// 789 obf: bootstrap.bck.L
method_4602 = (arg0): void => {
    let var1 = true;
    if (arg0.field_2373) {
        if (arg0.type === field_5450) {
            const var2: unknown = field_5472.field_1523.method_1829(VarDomainType.field_1756, arg0.field_1493);
            (
                field_5472.field_1482.method_2084() as (
                    { method_1644: (arg0: unknown, arg1: number) => void } | { method_1643: (arg0: unknown) => unknown }
                ) & {
                    method_1644: (arg0: unknown, arg1: number) => void;
                }
            ).method_1644(var2, arg0.value);
            field_5472.field_2371.method_2085(arg0.field_1493);
        } else if (arg0.type === field_5451) {
            const var3: unknown = field_5472.field_1523.method_1829(VarDomainType.field_1756, arg0.field_1493);
            (
                field_5472.field_1482.method_2084() as (
                    { method_1644: (arg0: unknown, arg1: number) => void } | { method_1643: (arg0: unknown) => unknown }
                ) & {
                    method_1644: (arg0: unknown, arg1: number) => void;
                }
            ).method_1644(var3, arg0.value);
            field_5472.field_2371.method_2086(arg0.field_1493);
        } else if (arg0.type === field_5452) {
            const var4 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var4 === null) {
                var1 = false;
            } else {
                var4.method_2112(arg0.value);
            }
        } else if (arg0.type === field_5455) {
            const var5 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var5 === null) {
                var1 = false;
            } else {
                var5.method_2113(arg0.value);
            }
        } else if (arg0.type === field_5456) {
            const var6 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var6 === null) {
                var1 = false;
            } else {
                var6.method_2114(arg0.value);
            }
        } else if (arg0.type === field_5462) {
            const var7 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var7 === null) {
                var1 = false;
            } else {
                var7.method_2115(arg0.value);
            }
        } else if (arg0.type === field_5463) {
            field_5472.field_2372.method_2087(arg0.value, arg0.field_2374, true);
        } else if (arg0.type === field_5453) {
            const var8 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var8 === null) {
                var1 = false;
            } else {
                var8.method_2116(arg0.value);
                if (arg0.field_2374 !== undefined) {
                    var8.method_2117(arg0.field_2374);
                }
                if (arg0.field_2375 !== undefined) {
                    var8.method_2118(arg0.field_2375);
                }
                var8.method_2119(undefined);
            }
        } else if (arg0.type === field_5454) {
            const var9 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var9 === null) {
                var1 = false;
            } else {
                var9.method_2120(arg0.value);
            }
        } else if (arg0.type === field_5457) {
            const var10 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var10 === null) {
                var1 = false;
            } else {
                const var11: number[] = var10.method_2121();
                var11[0] = arg0.value;
                var11[1] = arg0.field_2374;
                var10.method_2122(arg0.field_2375);
                if (var10.method_2123() !== -1) {
                    if (var10.method_2124() > 0) {
                        var10.method_2122((var10.method_2125() * 32) / var10.method_2124());
                    } else if (var10.getDataWidth() > 0) {
                        var10.method_2122((var10.method_2125() * 32) / var10.getDataWidth());
                    }
                }
            }
        } else if (arg0.type === field_5459) {
            const var12 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var12 === null) {
                var1 = false;
            } else {
                const var13 = var12.method_2126();
                var13[0] = arg0.value;
                var13[1] = arg0.field_2374;
                const var14: number[] = var12.method_2121();
                var14[2] = arg0.field_2375;
            }
        } else if (arg0.type === field_5460) {
            const var15 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var15 === null) {
                var1 = false;
            } else {
                var15.method_2127(0);
                var15.setCurrentX(arg0.value);
                var15.method_2128(arg0.value);
                var15.method_2129(0);
                var15.setCurrentY(arg0.field_2374);
                var15.method_2130(arg0.field_2374);
            }
        } else if (arg0.type === field_5458) {
            const var16 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var16 === null) {
                var1 = false;
            } else {
                var16.method_2131(arg0.value);
                var16.method_2132(arg0.field_2374);
            }
        } else if (arg0.type === field_5461) {
            const var17 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var17 === null) {
                var1 = false;
            } else if (var17.method_1072() === ComponentType.field_2245) {
                let var18 = arg0.value;
                if (var18 > var17.method_2133() - var17.getCurrentHeight()) {
                    var18 = var17.method_2133() - var17.getCurrentHeight();
                }
                if (var18 < 0) {
                    var18 = 0;
                }
                if (var17.method_2134() !== var18) {
                    var17.method_2135(var18);
                }
            }
        } else if (arg0.type === field_5464) {
            const var19 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var19 === null) {
                var1 = false;
            } else if (var19.method_1072() === ComponentType.field_2247) {
                const var20 = arg0.value;
                var19.method_2136(var20);
            }
        } else if (arg0.type === field_5465) {
            const var21 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var21 === null) {
                var1 = false;
            } else if (var21.method_1072() === ComponentType.field_2248 || var21.method_1072() === ComponentType.field_2247) {
                const var22 = arg0.value;
                var21.method_2137(var22);
            }
        } else if (arg0.type === field_5467) {
            const var23 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var23 === null) {
                var1 = false;
            } else if (var23.method_1072() === ComponentType.field_2249) {
                const var24 = arg0.value;
                const var25 = arg0.field_2374;
                var23.method_2138(var24, var25);
            }
        } else if (arg0.type === field_5466) {
            const var26 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var26 === null) {
                var1 = false;
            } else if (var26.method_1072() === ComponentType.field_2249) {
                const var27 = arg0.value;
                const var28 = arg0.field_2374;
                var26.method_2139(var27, var28);
            }
        } else if (arg0.type === field_5468) {
            const var29 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var29 === null) {
                var1 = false;
            } else if (var29.method_1072() === ComponentType.field_2247) {
                const var30 = arg0.value;
                var29.method_2140(var30);
            }
        } else if (arg0.type === field_5470) {
            const var31 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var31 === null) {
                var1 = false;
            } else if (var31.method_1072() === ComponentType.field_2247) {
                const var32 = arg0.value;
                var31.method_2141(var32);
            }
        } else if (arg0.type === field_5469) {
            const var33 = field_5472.interfaceManager.method_1781().getStaticComponent(arg0.field_1493) as {
                // 789 obf: bootstrap._hkn
                method_2112: (arg0: number) => void;

                // 789 obf: bootstrap._hia
                method_2113: (arg0: number) => void;

                // 789 obf: bootstrap._hhl
                method_2114: (arg0: number) => void;

                // 789 obf: bootstrap._hkr
                method_2115: (arg0: number) => void;

                // 789 obf: bootstrap._usm
                method_2116: (arg0: number) => void;

                // 789 obf: bootstrap._usk
                method_2117: (arg0: number) => void;

                // 789 obf: bootstrap._usp
                method_2118: (arg0: number) => void;

                // 789 obf: bootstrap._uuh
                method_2119: (arg0: number | undefined) => void;

                // 789 obf: bootstrap._uui
                method_2120: (arg0: number) => void;

                // 789 obf: bootstrap._ust
                method_2121: () => number[];

                // 789 obf: bootstrap._usw
                method_2122: (arg0: number) => void;

                // 789 obf: bootstrap._hkq
                method_2123: () => number;

                // 789 obf: bootstrap._utc
                method_2124: () => number;

                // 789 obf: bootstrap._usv
                method_2125: () => number;

                // 789 obf: bootstrap._hgn
                getDataWidth: () => number;

                // 789 obf: bootstrap._uum
                method_2126: () => number[];

                // 789 obf: bootstrap._hfv
                method_2127: (arg0: number) => void;

                // 789 obf: bootstrap._hhb
                setCurrentX: (arg0: number) => void;

                // 789 obf: bootstrap._hgi
                method_2128: (arg0: number) => void;

                // 789 obf: bootstrap._hfz
                method_2129: (arg0: number) => void;

                // 789 obf: bootstrap._hhe
                setCurrentY: (arg0: number) => void;

                // 789 obf: bootstrap._hgl
                method_2130: (arg0: number) => void;

                // 789 obf: bootstrap._jvk
                method_2131: (arg0: number) => void;

                // 789 obf: bootstrap._jvn
                method_2132: (arg0: number) => void;

                // 789 obf: bootstrap._bfh
                method_1072: () => number;

                // 789 obf: bootstrap._ked
                method_2133: () => number;

                // 789 obf: bootstrap._hhi
                getCurrentHeight: () => number;

                // 789 obf: bootstrap._hku
                method_2134: () => number;

                // 789 obf: bootstrap._kdy
                method_2135: (arg0: number) => void;

                // 789 obf: bootstrap._mkg
                method_2136: (arg0: number) => void;

                // 789 obf: bootstrap._jwo
                method_2137: (arg0: number) => void;

                // 789 obf: bootstrap._uto
                method_2138: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._utn
                method_2139: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._mkj
                method_2140: (arg0: number) => void;

                // 789 obf: bootstrap._mla
                method_2141: (arg0: number) => void;

                // 789 obf: bootstrap._jvi
                method_2142: (arg0: number) => void;
            };
            if (var33 === null) {
                var1 = false;
            } else {
                const var34 = arg0.value;
                var33.method_2142(var34);
            }
        }
    }
    if (var1) {
        if (arg0.field_2376) {
            (field_5477.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5477.unlink)(arg0);
            arg0.field_2376 = false;
        }
        if (arg0.field_2377) {
            (field_5476.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5476.unlink)(arg0);
            arg0.field_2377 = false;
        }
        field_5478[arg0.type][arg0.field_1493] = undefined;
    }
};
// 789 obf: bootstrap.bck.B
let field_5479 = false;

// 789 obf: bootstrap.bck.j
const method_4604 = (arg0: number, arg1: number) => {
    field_5479 = false;
    let var1 = field_5478[arg0][arg1];
    if (var1 === undefined) {
        var1 = new DelayedStateChangeBInstanceImpl(arg0, arg1);
        field_5478[arg0][arg1] = var1;
        field_5479 = true;
    }
    return var1;
};
// 789 obf: bootstrap.bck.b
class DelayedStateChangeBInstanceImpl {
    // 789 obf: bootstrap.bck.b.type
    type: number;
    // 789 obf: bootstrap.bck.b._jcg
    readonly field_1493: number;
    // 789 obf: bootstrap.bck.b._ldf
    field_2376: boolean;
    // 789 obf: bootstrap.bck.b._ldg
    field_2377: boolean;
    // 789 obf: bootstrap.bck.b.setTime
    setTime: number | undefined;
    // 789 obf: bootstrap.bck.b._ldh
    field_2373: boolean;

    // 789 obf: bootstrap.bck.b.<init>
    constructor(arg0: number, arg1: number) {
        this.type = arg0;
        this.field_1493 = arg1;
        this.field_2376 = false;
        this.field_2377 = false;
        this.setTime = undefined;
        this.field_2373 = false;
    }

    // 789 obf: bootstrap.bck.b._ldj
    method_2143(): void;
    method_2143(this: DelayedStateChangeBInstance): void {
        this.setTime = Date.now() + field_5471;
        if (this.field_2376) {
            (field_5477.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5477.unlink)(this);
            this.field_2376 = false;
        }
        if (this.field_2377) {
            (field_5476.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5476.unlink)(this);
            this.field_2377 = false;
        }
        (field_5477.method_580 as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5477.method_580)(this);
        this.field_2376 = true;
    }

    // 789 obf: bootstrap.bck.b._ldn
    method_2144(): void;
    method_2144(this: DelayedStateChangeBInstance): void {
        this.field_2373 = true;
        if (this.setTime === undefined) {
            if (this.field_2376) {
                (field_5477.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5477.unlink)(this);
                this.field_2376 = false;
            }
            if (this.field_2377) {
                (field_5476.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5476.unlink)(this);
                this.field_2377 = false;
            }
            (field_5476.method_580 as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5476.method_580)(this);
            this.field_2377 = true;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.bck.ab
// 789 obf: bootstrap.bck
export class DelayedStateChange {
    private constructor() {}

    // 789 obf: bootstrap.bck._lcy
    static method_2088(): number {
        return field_5473;
    }

    // 789 obf: bootstrap.bck._lda
    static method_2089(): void {
        field_5473++;
        field_5475 = true;
    }

    // 789 obf: bootstrap.bck._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2081: () => ServerConnection;
        };
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
        // 789 obf: bootstrap._bxb
        field_1482: {
            method_2084: () => { method_1644: (arg0: unknown, arg1: number) => void } | { method_1643: (arg0: unknown) => unknown };
        };
        // 789 obf: bootstrap._cmp
        field_2371: typeof class_108;
        // 789 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 789 obf: bootstrap._cnm
        field_2372: typeof MinimapOverlay;
    }): void {
        field_5472 = arg0;
        method_4601(undefined, undefined);
    }

    // 789 obf: bootstrap.bck._cav
    static method_1923: (arg0: number | undefined, arg1: number | undefined) => void = method_4601;

    // 789 obf: bootstrap.bck._rm
    // 789 obf: bootstrap.bck.R
    static method_142(): void {
        for (
            let var1 = field_5476.method_150() as {
                // 789 obf: bootstrap.setTime
                setTime: number;
                // 789 obf: bootstrap._ldh
                field_2373: unknown;
                // 789 obf: bootstrap.type
                type: number;
                // 789 obf: bootstrap._jcg
                field_1493: number;
                // 789 obf: bootstrap.value
                value: number;
                // 789 obf: bootstrap._ldc
                field_2374: number;
                // 789 obf: bootstrap._lde
                field_2375: number;
                // 789 obf: bootstrap._ldf
                field_2376: boolean;
                // 789 obf: bootstrap._ldg
                field_2377: boolean;
            };
            var1 !== null;
            var1 = field_5476.method_151() as {
                // 789 obf: bootstrap.setTime
                setTime: number;
                // 789 obf: bootstrap._ldh
                field_2373: unknown;
                // 789 obf: bootstrap.type
                type: number;
                // 789 obf: bootstrap._jcg
                field_1493: number;
                // 789 obf: bootstrap.value
                value: number;
                // 789 obf: bootstrap._ldc
                field_2374: number;
                // 789 obf: bootstrap._lde
                field_2375: number;
                // 789 obf: bootstrap._ldf
                field_2376: boolean;
                // 789 obf: bootstrap._ldg
                field_2377: boolean;
            }
        ) {
            method_4602(var1);
        }
        const var2 = Date.now();
        for (
            let var3 = field_5477.method_150() as {
                // 789 obf: bootstrap.setTime
                setTime: number;
                // 789 obf: bootstrap._ldh
                field_2373: unknown;
                // 789 obf: bootstrap.type
                type: number;
                // 789 obf: bootstrap._jcg
                field_1493: number;
                // 789 obf: bootstrap.value
                value: number;
                // 789 obf: bootstrap._ldc
                field_2374: number;
                // 789 obf: bootstrap._lde
                field_2375: number;
                // 789 obf: bootstrap._ldf
                field_2376: boolean;
                // 789 obf: bootstrap._ldg
                field_2377: boolean;
            };
            var3 !== null;
            var3 = field_5477.method_151() as {
                // 789 obf: bootstrap.setTime
                setTime: number;
                // 789 obf: bootstrap._ldh
                field_2373: unknown;
                // 789 obf: bootstrap.type
                type: number;
                // 789 obf: bootstrap._jcg
                field_1493: number;
                // 789 obf: bootstrap.value
                value: number;
                // 789 obf: bootstrap._ldc
                field_2374: number;
                // 789 obf: bootstrap._lde
                field_2375: number;
                // 789 obf: bootstrap._ldf
                field_2376: boolean;
                // 789 obf: bootstrap._ldg
                field_2377: boolean;
            }
        ) {
            if (var3.setTime <= var2) {
                method_4602(var3);
            }
        }
        if (field_5475) {
            const var4 = field_5472.field_2370.method_2081();
            if (var4 !== undefined) {
                const var5 = var4.method_2082(ClientProt.field_2318);
                var5.packet.method_196(field_5473);
                var4.method_2083(var5);
                field_5475 = false;
            }
        }
    }

    // 789 obf: bootstrap.bck._ldo
    // 789 obf: bootstrap.bck.U
    static method_2090(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_4604(field_5450, arg1.getID()) as ReturnType<typeof method_4604> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck._ldq
    // 789 obf: bootstrap.bck.T
    static method_2091(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gz
            method_1640: () => unknown;

            // 789 obf: bootstrap._hh
            method_1642: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg2: unknown
    ): void {
        const var1 = method_4604(field_5450, (arg1.method_1640() as { getID: () => number }).getID()) as ReturnType<typeof method_4604> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2144();
            if (field_5479) {
                var1.value = (
                    field_5472.field_1482.method_2084() as (
                        { method_1644: (arg0: unknown, arg1: number) => void } | { method_1643: (arg0: unknown) => unknown }
                    ) & {
                        method_1643: (arg0: unknown) => unknown;
                    }
                ).method_1643(arg1.method_1640());
            }
            var1.value = arg1.method_1642(var1.value, arg2);
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck._ldr
    // 789 obf: bootstrap.bck.S
    static method_2092(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_4604(field_5451, arg1.getID()) as ReturnType<typeof method_4604> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck._ldt
    // 789 obf: bootstrap.bck.P
    static method_2093(arg0: boolean, arg1: number, arg2: string): void {
        const var1 = method_4604(field_5452, arg1) as ReturnType<typeof method_4604> & {
            value: string;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck._ldv
    // 789 obf: bootstrap.bck.N
    static method_2094(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4604(field_5455, arg1) as ReturnType<typeof method_4604> & {
            value: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck._ldw
    // 789 obf: bootstrap.bck.M
    static method_2095(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4604(field_5456, arg1) as ReturnType<typeof method_4604> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck._ldx
    static method_2096(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4604(field_5462, arg1) as ReturnType<typeof method_4604> & {
            value: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck._ldy
    static method_2097(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4604(field_5463, 0) as ReturnType<typeof method_4604> & {
            value: number;
            field_2374: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg1;
            var1.field_2374 = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.J
    // 789 obf: bootstrap.bck._lea
    static method_2098(arg0: boolean, arg1: number, arg2: number, arg3: unknown, arg4: number): void {
        const var1 = method_4604(field_5453, arg1) as ReturnType<typeof method_4604> & {
            value: unknown;
            field_2374: number;
            field_2375: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg3;
            var1.field_2374 = arg2;
            var1.field_2375 = arg4;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.I
    // 789 obf: bootstrap.bck._lec
    static method_2099(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4604(field_5461, arg1) as ReturnType<typeof method_4604> & {
            value: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.H
    // 789 obf: bootstrap.bck._led
    static method_2100(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4604(field_5454, arg1) as ReturnType<typeof method_4604> & {
            value: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.G
    // 789 obf: bootstrap.bck._lef
    static method_2101(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_4604(field_5457, arg1) as ReturnType<typeof method_4604> & {
            value: unknown;
            field_2374: unknown;
            field_2375: unknown;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
            var1.field_2374 = arg3;
            var1.field_2375 = arg4;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.E
    // 789 obf: bootstrap.bck._leh
    static method_2102(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_4604(field_5459, arg1) as ReturnType<typeof method_4604> & {
            value: unknown;
            field_2374: unknown;
            field_2375: unknown;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
            var1.field_2374 = arg3;
            var1.field_2375 = arg4;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.D
    // 789 obf: bootstrap.bck._lei
    static method_2103(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_4604(field_5460, arg1) as ReturnType<typeof method_4604> & {
            value: number;
            field_2374: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
            var1.field_2374 = arg3;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.C
    // 789 obf: bootstrap.bck._lej
    static method_2104(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_4604(field_5458, arg1) as ReturnType<typeof method_4604> & {
            value: number;
            field_2374: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
            var1.field_2374 = arg3;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.A
    // 789 obf: bootstrap.bck._lel
    static method_2105(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4604(field_5464, arg1) as ReturnType<typeof method_4604> & {
            value: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.x
    // 789 obf: bootstrap.bck._lep
    static method_2106(arg0: unknown, arg1: number, arg2: unknown): void {
        const var1 = method_4604(field_5468, arg1) as ReturnType<typeof method_4604> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.v
    // 789 obf: bootstrap.bck._ler
    static method_2107(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_4604(field_5467, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_4604> & {
            value: number;
            field_2374: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg3;
            var1.field_2374 = arg4;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.u
    // 789 obf: bootstrap.bck._les
    static method_2108(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_4604(field_5466, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_4604> & {
            value: number;
            field_2374: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg3;
            var1.field_2374 = arg4;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.t
    // 789 obf: bootstrap.bck._leu
    static method_2109(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4604(field_5465, arg1) as ReturnType<typeof method_4604> & {
            value: number;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.r
    // 789 obf: bootstrap.bck._lew
    static method_2110(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4604(field_5470, arg1) as ReturnType<typeof method_4604> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }

    // 789 obf: bootstrap.bck.q
    // 789 obf: bootstrap.bck._ley
    static method_2111(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4604(field_5469, arg1) as ReturnType<typeof method_4604> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2144();
            var1.value = arg2;
        } else {
            var1.method_2143();
        }
    }
}
