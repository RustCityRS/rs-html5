import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import { LinkedList } from '../../datastructure/LinkedList';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientState } from '../ClientState';

// 780 obf: bootstrap.bex.c
type DelayedStateChangeCInstance = DelayedStateChangeCInstanceImpl;
// 780 obf: bootstrap.bex.R
let method_4677: (arg0: number | undefined, arg1: number | undefined) => void;
// 780 obf: bootstrap.bex.D
let method_4678: (arg0: {
    // 780 obf: bootstrap._kzj
    field_3579: unknown;
    // 780 obf: bootstrap.type
    type: number;
    // 780 obf: bootstrap._jao
    field_2578: number;
    // 780 obf: bootstrap.value
    value: number;
    // 780 obf: bootstrap._kzf
    field_3580: number;
    // 780 obf: bootstrap._kzg
    field_3581: number;
    // 780 obf: bootstrap._kzh
    field_3582: boolean;
    // 780 obf: bootstrap._kzi
    field_3583: boolean;
}) => void;

// 780 obf: bootstrap.bex.ae
const field_5933 = 1;
// 780 obf: bootstrap.bex.p
const field_5934 = 2;
// 780 obf: bootstrap.bex.X
const field_5935 = 3;
// 780 obf: bootstrap.bex.ag
const field_5936 = 4;
// 780 obf: bootstrap.bex.o
const field_5937 = 5;
// 780 obf: bootstrap.bex.f
const field_5938 = 6;
// 780 obf: bootstrap.bex.e
const field_5939 = 7;
// 780 obf: bootstrap.bex.G
const field_5940 = 8;
// 780 obf: bootstrap.bex.q
const field_5941 = 9;
// 780 obf: bootstrap.bex.ah
const field_5942 = 10;
// 780 obf: bootstrap.bex.m
const field_5943 = 11;
// 780 obf: bootstrap.bex.i
const field_5944 = 12;
// 780 obf: bootstrap.bex.d
const field_5945 = 13;
// 780 obf: bootstrap.bex.P
const field_5946 = 14;
// 780 obf: bootstrap.bex.s
const field_5947 = 15;
// 780 obf: bootstrap.bex.N
const field_5948 = 16;
// 780 obf: bootstrap.bex.b
const field_5949 = 17;
// 780 obf: bootstrap.bex.n
const field_5950 = 18;
// 780 obf: bootstrap.bex.g
const field_5951 = 19;
// 780 obf: bootstrap.bex.j
const field_5952 = 20;
// 780 obf: bootstrap.bex.S
const field_5953 = 21;
// 780 obf: bootstrap.bex.J
const field_5954 = 500;
// 780 obf: bootstrap.bex.a
let field_5955: {
    // 780 obf: bootstrap._clm
    field_2013: {
        method_1555: () => ServerConnection;
    };
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;
    // 780 obf: bootstrap._bwp
    field_1459: { method_3232: () => { method_2932: (arg0: unknown, arg1: number) => void } | { method_1976: (arg0: unknown) => unknown } };
    // 780 obf: bootstrap._cku
    field_3094: typeof InterfaceManager;
    // 780 obf: bootstrap._cne
    field_3126: typeof MinimapOverlay;
};
// 780 obf: bootstrap.bex.h
let field_5956 = 0;

// 780 obf: bootstrap.bex.ad
let field_5958 = false;
// 780 obf: bootstrap.bex.O
const field_5959 = new LinkedList();
// 780 obf: bootstrap.bex.r
const field_5960 = new LinkedList();
// 780 obf: bootstrap.bex.u
const field_5961 = new Array<(DelayedStateChangeCInstance | undefined)[]>(25);

// 780 obf: bootstrap.bex.R
method_4677 = (arg0: number | undefined, arg1: number | undefined): void => {
    if (arg1 !== ClientState.field_3079 && arg0 !== ClientState.field_3079) {
        field_5959.method_179();
        field_5960.method_179();
        for (let var1 = 0; var1 < field_5961.length; var1++) {
            (field_5961[var1] as (DelayedStateChangeCInstance | undefined)[] | Record<number, DelayedStateChangeCInstance | undefined>) =
                {};
        }
        field_5956 = 0;
        field_5958 = false;
    }
};

// 780 obf: bootstrap.bex.D
method_4678 = (arg0): void => {
    let var1 = true;
    if (arg0.field_3579) {
        if (arg0.type === field_5933) {
            const var2: unknown = field_5955.field_1427.method_1975(VarDomainType.field_2565, arg0.field_2578);
            (
                field_5955.field_1459.method_3232() as (
                    { method_2932: (arg0: unknown, arg1: number) => void } | { method_1976: (arg0: unknown) => unknown }
                ) & {
                    method_2932: (arg0: unknown, arg1: number) => void;
                }
            ).method_2932(var2, arg0.value);
            field_5955.field_3094.method_2729(arg0.field_2578);
        } else if (arg0.type === field_5934) {
            const var3: unknown = field_5955.field_1427.method_1975(VarDomainType.field_2565, arg0.field_2578);
            (
                field_5955.field_1459.method_3232() as (
                    { method_2932: (arg0: unknown, arg1: number) => void } | { method_1976: (arg0: unknown) => unknown }
                ) & {
                    method_2932: (arg0: unknown, arg1: number) => void;
                }
            ).method_2932(var3, arg0.value);
            field_5955.field_3094.method_2730(arg0.field_2578);
        } else if (arg0.type === field_5935) {
            const var4 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var4 === null) {
                var1 = false;
            } else {
                var4.method_1755(arg0.value);
            }
        } else if (arg0.type === field_5938) {
            const var5 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var5 === null) {
                var1 = false;
            } else {
                var5.method_1717(arg0.value);
            }
        } else if (arg0.type === field_5939) {
            const var6 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var6 === null) {
                var1 = false;
            } else {
                var6.method_1708(arg0.value);
            }
        } else if (arg0.type === field_5945) {
            const var7 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var7 === null) {
                var1 = false;
            } else {
                var7.method_1758(arg0.value);
            }
        } else if (arg0.type === field_5946) {
            field_5955.field_3126.method_2794(arg0.value, arg0.field_3580, true);
        } else if (arg0.type === field_5936) {
            const var8 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var8 === null) {
                var1 = false;
            } else {
                var8.method_2429(arg0.value);
                if (arg0.field_3580 !== undefined) {
                    var8.method_2428(arg0.field_3580);
                }
                if (arg0.field_3581 !== undefined) {
                    var8.method_2431(arg0.field_3581);
                }
                var8.method_2458(undefined);
            }
        } else if (arg0.type === field_5937) {
            const var9 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var9 === null) {
                var1 = false;
            } else {
                var9.method_2464(arg0.value);
            }
        } else if (arg0.type === field_5940) {
            const var10 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var10 === null) {
                var1 = false;
            } else {
                const var11: number[] = var10.method_2434();
                var11[0] = arg0.value;
                var11[1] = arg0.field_3580;
                var10.method_2436(arg0.field_3581);
                if (var10.method_1757() !== -1) {
                    if (var10.method_2439() > 0) {
                        var10.method_2436((var10.method_2435() * 32) / var10.method_2439());
                    } else if (var10.getDataWidth() > 0) {
                        var10.method_2436((var10.method_2435() * 32) / var10.getDataWidth());
                    }
                }
            }
        } else if (arg0.type === field_5942) {
            const var12 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var12 === null) {
                var1 = false;
            } else {
                const var13 = var12.method_2466();
                var13[0] = arg0.value;
                var13[1] = arg0.field_3580;
                const var14: number[] = var12.method_2434();
                var14[2] = arg0.field_3581;
            }
        } else if (arg0.type === field_5943) {
            const var15 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var15 === null) {
                var1 = false;
            } else {
                var15.method_1692(0);
                var15.setCurrentX(arg0.value);
                var15.method_1699(arg0.value);
                var15.method_1694(0);
                var15.setCurrentY(arg0.field_3580);
                var15.method_1700(arg0.field_3580);
            }
        } else if (arg0.type === field_5941) {
            const var16 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var16 === null) {
                var1 = false;
            } else {
                var16.method_2459(arg0.value);
                var16.method_2461(arg0.field_3580);
            }
        } else if (arg0.type === field_5944) {
            const var17 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var17 === null) {
                var1 = false;
            } else if (var17.method_1099() === ComponentType.field_2121) {
                let var18 = arg0.value;
                if (var18 > var17.method_2409() - var17.getCurrentHeight()) {
                    var18 = var17.method_2409() - var17.getCurrentHeight();
                }
                if (var18 < 0) {
                    var18 = 0;
                }
                if (var17.method_1760() !== var18) {
                    var17.method_2406(var18);
                }
            }
        } else if (arg0.type === field_5947) {
            const var19 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var19 === null) {
                var1 = false;
            } else if (var19.method_1099() === ComponentType.field_2123) {
                const var20 = arg0.value;
                var19.method_2571(var20);
            }
        } else if (arg0.type === field_5948) {
            const var21 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var21 === null) {
                var1 = false;
            } else if (var21.method_1099() === ComponentType.field_2124 || var21.method_1099() === ComponentType.field_2123) {
                const var22 = arg0.value;
                var21.method_2560(var22);
            }
        } else if (arg0.type === field_5950) {
            const var23 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var23 === null) {
                var1 = false;
            } else if (var23.method_1099() === ComponentType.field_2125) {
                const var24 = arg0.value;
                const var25 = arg0.field_3580;
                var23.method_2447(var24, var25);
            }
        } else if (arg0.type === field_5949) {
            const var26 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var26 === null) {
                var1 = false;
            } else if (var26.method_1099() === ComponentType.field_2125) {
                const var27 = arg0.value;
                const var28 = arg0.field_3580;
                var26.method_2446(var27, var28);
            }
        } else if (arg0.type === field_5951) {
            const var29 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var29 === null) {
                var1 = false;
            } else if (var29.method_1099() === ComponentType.field_2123) {
                const var30 = arg0.value;
                var29.method_2573(var30);
            }
        } else if (arg0.type === field_5953) {
            const var31 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var31 === null) {
                var1 = false;
            } else if (var31.method_1099() === ComponentType.field_2123) {
                const var32 = arg0.value;
                var31.method_2584(var32);
            }
        } else if (arg0.type === field_5952) {
            const var33 = field_5955.field_3094.method_2701().getStaticComponent(arg0.field_2578) as {
                // 780 obf: bootstrap._hio
                method_1755: (arg0: number) => void;

                // 780 obf: bootstrap._hfz
                method_1717: (arg0: number) => void;

                // 780 obf: bootstrap._hfm
                method_1708: (arg0: number) => void;

                // 780 obf: bootstrap._his
                method_1758: (arg0: number) => void;

                // 780 obf: bootstrap._ufn
                method_2429: (arg0: number) => void;

                // 780 obf: bootstrap._ufm
                method_2428: (arg0: number) => void;

                // 780 obf: bootstrap._ufq
                method_2431: (arg0: number) => void;

                // 780 obf: bootstrap._uhk
                method_2458: (arg0: number | undefined) => void;

                // 780 obf: bootstrap._uhl
                method_2464: (arg0: number) => void;

                // 780 obf: bootstrap._ufv
                method_2434: () => number[];

                // 780 obf: bootstrap._ufz
                method_2436: (arg0: number) => void;

                // 780 obf: bootstrap._hir
                method_1757: () => number;

                // 780 obf: bootstrap._ugd
                method_2439: () => number;

                // 780 obf: bootstrap._ufx
                method_2435: () => number;

                // 780 obf: bootstrap._heo
                getDataWidth: () => number;

                // 780 obf: bootstrap._uho
                method_2466: () => number[];

                // 780 obf: bootstrap._hdt
                method_1692: (arg0: number) => void;

                // 780 obf: bootstrap._hfc
                setCurrentX: (arg0: number) => void;

                // 780 obf: bootstrap._hei
                method_1699: (arg0: number) => void;

                // 780 obf: bootstrap._hdx
                method_1694: (arg0: number) => void;

                // 780 obf: bootstrap._hff
                setCurrentY: (arg0: number) => void;

                // 780 obf: bootstrap._hem
                method_1700: (arg0: number) => void;

                // 780 obf: bootstrap._jsk
                method_2459: (arg0: number) => void;

                // 780 obf: bootstrap._jsn
                method_2461: (arg0: number) => void;

                // 780 obf: bootstrap._bfv
                method_1099: () => number;

                // 780 obf: bootstrap._kak
                method_2409: () => number;

                // 780 obf: bootstrap._hfj
                getCurrentHeight: () => number;

                // 780 obf: bootstrap._hiv
                method_1760: () => number;

                // 780 obf: bootstrap._kag
                method_2406: (arg0: number) => void;

                // 780 obf: bootstrap._mga
                method_2571: (arg0: number) => void;

                // 780 obf: bootstrap._jtq
                method_2560: (arg0: number) => void;

                // 780 obf: bootstrap._ugr
                method_2447: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._ugp
                method_2446: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._mgd
                method_2573: (arg0: number) => void;

                // 780 obf: bootstrap._mgt
                method_2584: (arg0: number) => void;

                // 780 obf: bootstrap._jsj
                method_2544: (arg0: number) => void;
            };
            if (var33 === null) {
                var1 = false;
            } else {
                const var34 = arg0.value;
                var33.method_2544(var34);
            }
        }
    }
    if (var1) {
        if (arg0.field_3582) {
            (field_5960.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5960.unlink)(arg0);
            arg0.field_3582 = false;
        }
        if (arg0.field_3583) {
            (field_5959.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5959.unlink)(arg0);
            arg0.field_3583 = false;
        }
        field_5961[arg0.type][arg0.field_2578] = undefined;
    }
};
// 780 obf: bootstrap.bex.t
let field_5962 = false;

// 780 obf: bootstrap.bex.k
const method_4680 = (arg0: number, arg1: number) => {
    field_5962 = false;
    let var1 = field_5961[arg0][arg1];
    if (var1 === undefined) {
        var1 = new DelayedStateChangeCInstanceImpl(arg0, arg1);
        field_5961[arg0][arg1] = var1;
        field_5962 = true;
    }
    return var1;
};
// 780 obf: bootstrap.bex.c
class DelayedStateChangeCInstanceImpl {
    // 780 obf: bootstrap.bex.c.type
    type: number;
    // 780 obf: bootstrap.bex.c._jao
    readonly field_2578: number;
    // 780 obf: bootstrap.bex.c._kzh
    field_3582: boolean;
    // 780 obf: bootstrap.bex.c._kzi
    field_3583: boolean;
    // 780 obf: bootstrap.bex.c.setTime
    setTime: number | undefined;
    // 780 obf: bootstrap.bex.c._kzj
    field_3579: boolean;

    // 780 obf: bootstrap.bex.c.<init>
    constructor(arg0: number, arg1: number) {
        this.type = arg0;
        this.field_2578 = arg1;
        this.field_3582 = false;
        this.field_3583 = false;
        this.setTime = undefined;
        this.field_3579 = false;
    }

    // 780 obf: bootstrap.bex.c._kzl
    method_3256(): void;
    method_3256(this: DelayedStateChangeCInstance): void {
        this.setTime = Date.now() + field_5954;
        if (this.field_3582) {
            (field_5960.unlink as ((arg0: DelayedStateChangeCInstance) => void) & typeof field_5960.unlink)(this);
            this.field_3582 = false;
        }
        if (this.field_3583) {
            (field_5959.unlink as ((arg0: DelayedStateChangeCInstance) => void) & typeof field_5959.unlink)(this);
            this.field_3583 = false;
        }
        (field_5960.method_521 as ((arg0: DelayedStateChangeCInstance) => void) & typeof field_5960.method_521)(this);
        this.field_3582 = true;
    }

    // 780 obf: bootstrap.bex.c._kzo
    method_3257(): void;
    method_3257(this: DelayedStateChangeCInstance): void {
        this.field_3579 = true;
        if (this.setTime === undefined) {
            if (this.field_3582) {
                (field_5960.unlink as ((arg0: DelayedStateChangeCInstance) => void) & typeof field_5960.unlink)(this);
                this.field_3582 = false;
            }
            if (this.field_3583) {
                (field_5959.unlink as ((arg0: DelayedStateChangeCInstance) => void) & typeof field_5959.unlink)(this);
                this.field_3583 = false;
            }
            (field_5959.method_521 as ((arg0: DelayedStateChangeCInstance) => void) & typeof field_5959.method_521)(this);
            this.field_3583 = true;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bex.ac
// 780 obf: bootstrap.bex
export class DelayedStateChange {
    private constructor() {}

    // 780 obf: bootstrap.bex._kzd
    static method_3233(): number {
        return field_5956;
    }

    // 780 obf: bootstrap.bex._kze
    static method_3234(): void {
        field_5956++;
        field_5958 = true;
    }

    // 780 obf: bootstrap.bex._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._clm
        field_2013: {
            method_1555: () => ServerConnection;
        };
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
        // 780 obf: bootstrap._bwp
        field_1459: {
            method_3232: () => { method_2932: (arg0: unknown, arg1: number) => void } | { method_1976: (arg0: unknown) => unknown };
        };
        // 780 obf: bootstrap._cku
        field_3094: typeof InterfaceManager;
        // 780 obf: bootstrap._cne
        field_3126: typeof MinimapOverlay;
    }): void {
        field_5955 = arg0;
        method_4677(undefined, undefined);
    }

    // 780 obf: bootstrap.bex._can
    static method_1549: (arg0: number | undefined, arg1: number | undefined) => void = method_4677;

    // 780 obf: bootstrap.bex._rn
    // 780 obf: bootstrap.bex.H
    static method_567(): void {
        for (
            let var1 = field_5959.method_382() as {
                // 780 obf: bootstrap.setTime
                setTime: number;
                // 780 obf: bootstrap._kzj
                field_3579: unknown;
                // 780 obf: bootstrap.type
                type: number;
                // 780 obf: bootstrap._jao
                field_2578: number;
                // 780 obf: bootstrap.value
                value: number;
                // 780 obf: bootstrap._kzf
                field_3580: number;
                // 780 obf: bootstrap._kzg
                field_3581: number;
                // 780 obf: bootstrap._kzh
                field_3582: boolean;
                // 780 obf: bootstrap._kzi
                field_3583: boolean;
            };
            var1 !== null;
            var1 = field_5959.method_383() as {
                // 780 obf: bootstrap.setTime
                setTime: number;
                // 780 obf: bootstrap._kzj
                field_3579: unknown;
                // 780 obf: bootstrap.type
                type: number;
                // 780 obf: bootstrap._jao
                field_2578: number;
                // 780 obf: bootstrap.value
                value: number;
                // 780 obf: bootstrap._kzf
                field_3580: number;
                // 780 obf: bootstrap._kzg
                field_3581: number;
                // 780 obf: bootstrap._kzh
                field_3582: boolean;
                // 780 obf: bootstrap._kzi
                field_3583: boolean;
            }
        ) {
            method_4678(var1);
        }
        const var2 = Date.now();
        for (
            let var3 = field_5960.method_382() as {
                // 780 obf: bootstrap.setTime
                setTime: number;
                // 780 obf: bootstrap._kzj
                field_3579: unknown;
                // 780 obf: bootstrap.type
                type: number;
                // 780 obf: bootstrap._jao
                field_2578: number;
                // 780 obf: bootstrap.value
                value: number;
                // 780 obf: bootstrap._kzf
                field_3580: number;
                // 780 obf: bootstrap._kzg
                field_3581: number;
                // 780 obf: bootstrap._kzh
                field_3582: boolean;
                // 780 obf: bootstrap._kzi
                field_3583: boolean;
            };
            var3 !== null;
            var3 = field_5960.method_383() as {
                // 780 obf: bootstrap.setTime
                setTime: number;
                // 780 obf: bootstrap._kzj
                field_3579: unknown;
                // 780 obf: bootstrap.type
                type: number;
                // 780 obf: bootstrap._jao
                field_2578: number;
                // 780 obf: bootstrap.value
                value: number;
                // 780 obf: bootstrap._kzf
                field_3580: number;
                // 780 obf: bootstrap._kzg
                field_3581: number;
                // 780 obf: bootstrap._kzh
                field_3582: boolean;
                // 780 obf: bootstrap._kzi
                field_3583: boolean;
            }
        ) {
            if (var3.setTime <= var2) {
                method_4678(var3);
            }
        }
        if (field_5958) {
            const var4 = field_5955.field_2013.method_1555();
            if (var4 !== undefined) {
                const var5 = var4.method_1557(ClientProt.field_1797);
                var5.packet.method_290(field_5956);
                var4.method_1558(var5);
                field_5958 = false;
            }
        }
    }

    // 780 obf: bootstrap.bex._kzp
    // 780 obf: bootstrap.bex.F
    static method_3235(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_4680(field_5933, arg1.getID()) as ReturnType<typeof method_4680> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex._kzq
    // 780 obf: bootstrap.bex.E
    static method_3236(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._gu
            method_2224: () => unknown;

            // 780 obf: bootstrap._gz
            method_2226: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg2: unknown
    ): void {
        const var1 = method_4680(field_5933, (arg1.method_2224() as { getID: () => number }).getID()) as ReturnType<typeof method_4680> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3257();
            if (field_5962) {
                var1.value = (
                    field_5955.field_1459.method_3232() as (
                        { method_2932: (arg0: unknown, arg1: number) => void } | { method_1976: (arg0: unknown) => unknown }
                    ) & {
                        method_1976: (arg0: unknown) => unknown;
                    }
                ).method_1976(arg1.method_2224());
            }
            var1.value = arg1.method_2226(var1.value, arg2);
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex._kzr
    // 780 obf: bootstrap.bex.C
    static method_3237(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_4680(field_5934, arg1.getID()) as ReturnType<typeof method_4680> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex._kzs
    // 780 obf: bootstrap.bex.B
    static method_3238(arg0: boolean, arg1: number, arg2: string): void {
        const var1 = method_4680(field_5935, arg1) as ReturnType<typeof method_4680> & {
            value: string;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex._kzt
    // 780 obf: bootstrap.bex.A
    static method_3239(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4680(field_5938, arg1) as ReturnType<typeof method_4680> & {
            value: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex._kzu
    // 780 obf: bootstrap.bex.z
    static method_3240(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4680(field_5939, arg1) as ReturnType<typeof method_4680> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex._kzv
    static method_3241(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4680(field_5945, arg1) as ReturnType<typeof method_4680> & {
            value: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex._kzw
    static method_2795(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4680(field_5946, 0) as ReturnType<typeof method_4680> & {
            value: number;
            field_3580: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg1;
            var1.field_3580 = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.x
    // 780 obf: bootstrap.bex._kzx
    static method_3242(arg0: boolean, arg1: number, arg2: number, arg3: unknown, arg4: number): void {
        const var1 = method_4680(field_5936, arg1) as ReturnType<typeof method_4680> & {
            value: unknown;
            field_3580: number;
            field_3581: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg3;
            var1.field_3580 = arg2;
            var1.field_3581 = arg4;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.v
    // 780 obf: bootstrap.bex._kzy
    static method_3243(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4680(field_5944, arg1) as ReturnType<typeof method_4680> & {
            value: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.ab
    // 780 obf: bootstrap.bex._laa
    static method_3244(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4680(field_5937, arg1) as ReturnType<typeof method_4680> & {
            value: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.aa
    // 780 obf: bootstrap.bex._lab
    static method_3245(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_4680(field_5940, arg1) as ReturnType<typeof method_4680> & {
            value: unknown;
            field_3580: unknown;
            field_3581: unknown;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
            var1.field_3580 = arg3;
            var1.field_3581 = arg4;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.Z
    // 780 obf: bootstrap.bex._lad
    static method_3246(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_4680(field_5942, arg1) as ReturnType<typeof method_4680> & {
            value: unknown;
            field_3580: unknown;
            field_3581: unknown;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
            var1.field_3580 = arg3;
            var1.field_3581 = arg4;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.Y
    // 780 obf: bootstrap.bex._lae
    static method_3247(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_4680(field_5943, arg1) as ReturnType<typeof method_4680> & {
            value: number;
            field_3580: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
            var1.field_3580 = arg3;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.W
    // 780 obf: bootstrap.bex._laf
    static method_3248(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_4680(field_5941, arg1) as ReturnType<typeof method_4680> & {
            value: number;
            field_3580: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
            var1.field_3580 = arg3;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.V
    // 780 obf: bootstrap.bex._lag
    static method_3249(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4680(field_5947, arg1) as ReturnType<typeof method_4680> & {
            value: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.U
    // 780 obf: bootstrap.bex._lah
    static method_3250(arg0: unknown, arg1: number, arg2: unknown): void {
        const var1 = method_4680(field_5951, arg1) as ReturnType<typeof method_4680> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.Q
    // 780 obf: bootstrap.bex._laj
    static method_3251(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_4680(field_5950, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_4680> & {
            value: number;
            field_3580: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg3;
            var1.field_3580 = arg4;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.M
    // 780 obf: bootstrap.bex._lal
    static method_3252(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_4680(field_5949, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_4680> & {
            value: number;
            field_3580: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg3;
            var1.field_3580 = arg4;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.L
    // 780 obf: bootstrap.bex._lam
    static method_3253(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4680(field_5948, arg1) as ReturnType<typeof method_4680> & {
            value: number;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.K
    // 780 obf: bootstrap.bex._lao
    static method_3254(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4680(field_5953, arg1) as ReturnType<typeof method_4680> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }

    // 780 obf: bootstrap.bex.I
    // 780 obf: bootstrap.bex._laq
    static method_3255(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4680(field_5952, arg1) as ReturnType<typeof method_4680> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3257();
            var1.value = arg2;
        } else {
            var1.method_3256();
        }
    }
}
