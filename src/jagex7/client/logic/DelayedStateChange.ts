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

// 831 obf: bootstrap.bwk.e
type DelayedStateChangeEInstance = DelayedStateChangeEInstanceImpl;
// 831 obf: bootstrap.bwk.I
let method_5126: (arg0: number | undefined, arg1: number | undefined) => void;
// 831 obf: bootstrap.bwk.Q
let method_5127: (arg0: {
    // 831 obf: bootstrap._lnr
    field_4223: unknown;
    // 831 obf: bootstrap.type
    type: number;
    // 831 obf: bootstrap._jng
    field_2107: number;
    // 831 obf: bootstrap.value
    value: number;
    // 831 obf: bootstrap._lnk
    field_4224: number;
    // 831 obf: bootstrap._lnl
    field_4225: number;
    // 831 obf: bootstrap._lnn
    field_4226: boolean;
    // 831 obf: bootstrap._lnp
    field_4227: boolean;
}) => void;

// 831 obf: bootstrap.bwk.Y
const field_6782 = 1;
// 831 obf: bootstrap.bwk.D
const field_6783 = 2;
// 831 obf: bootstrap.bwk.V
const field_6784 = 3;
// 831 obf: bootstrap.bwk.af
const field_6785 = 4;
// 831 obf: bootstrap.bwk.B
const field_6786 = 5;
// 831 obf: bootstrap.bwk.i
const field_6787 = 6;
// 831 obf: bootstrap.bwk.h
const field_6788 = 7;
// 831 obf: bootstrap.bwk.R
const field_6789 = 8;
// 831 obf: bootstrap.bwk.F
const field_6790 = 9;
// 831 obf: bootstrap.bwk.ag
const field_6791 = 10;
// 831 obf: bootstrap.bwk.z
const field_6792 = 11;
// 831 obf: bootstrap.bwk.s
const field_6793 = 12;
// 831 obf: bootstrap.bwk.g
const field_6794 = 13;
// 831 obf: bootstrap.bwk.T
const field_6795 = 14;
// 831 obf: bootstrap.bwk.L
const field_6796 = 15;
// 831 obf: bootstrap.bwk.c
const field_6797 = 17;
// 831 obf: bootstrap.bwk.A
const field_6798 = 18;
// 831 obf: bootstrap.bwk.k
const field_6799 = 19;
// 831 obf: bootstrap.bwk.u
const field_6800 = 20;
// 831 obf: bootstrap.bwk.U
const field_6801 = 21;
// 831 obf: bootstrap.bwk.J
const field_6802 = 500;
// 831 obf: bootstrap.bwk.ac
let field_6803: {
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => ServerConnection;
    };
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._bxs
    field_2119: { method_3608: () => { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown } };
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
    // 831 obf: bootstrap._cpq
    interfaceManager: typeof InterfaceManager;
    // 831 obf: bootstrap._cou
    field_4078: typeof MinimapOverlay;
};
// 831 obf: bootstrap.bwk.q
let field_6804 = 0;

// 831 obf: bootstrap.bwk.X
let field_6806 = false;
// 831 obf: bootstrap.bwk.S
const field_6807 = new LinkedList();
// 831 obf: bootstrap.bwk.K
const field_6808 = new LinkedList();
// 831 obf: bootstrap.bwk.O
const field_6809 = new Array<(DelayedStateChangeEInstance | undefined)[]>(25);

// 831 obf: bootstrap.bwk.I
method_5126 = (arg0: number | undefined, arg1: number | undefined): void => {
    if (arg1 !== ClientState.field_558 && arg0 !== ClientState.field_558) {
        field_6807.method_154();
        field_6808.method_154();
        for (let var1 = 0; var1 < field_6809.length; var1++) {
            (field_6809[var1] as (DelayedStateChangeEInstance | undefined)[] | Record<number, DelayedStateChangeEInstance | undefined>) =
                {};
        }
        field_6804 = 0;
        field_6806 = false;
    }
};

// 831 obf: bootstrap.bwk.Q
method_5127 = (arg0): void => {
    let var1 = true;
    if (arg0.field_4223) {
        if (arg0.type === field_6782) {
            const var2: unknown = field_6803.field_1946.method_1875(VarDomainType.field_2127, arg0.field_2107);
            (
                field_6803.field_2119.method_3608() as (
                    { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                ) & {
                    setVarValue: (arg0: unknown, arg1: number) => void;
                }
            ).setVarValue(var2, arg0.value);
            field_6803.field_2485.method_3821(arg0.field_2107);
        } else if (arg0.type === field_6783) {
            const var3: unknown = field_6803.field_1946.method_1875(VarDomainType.field_2127, arg0.field_2107);
            (
                field_6803.field_2119.method_3608() as (
                    { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                ) & {
                    setVarValue: (arg0: unknown, arg1: number) => void;
                }
            ).setVarValue(var3, arg0.value);
            field_6803.field_2485.method_3823(arg0.field_2107);
        } else if (arg0.type === field_6784) {
            const var4 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var4 === null) {
                var1 = false;
            } else {
                var4.method_2301(arg0.value);
            }
        } else if (arg0.type === field_6787) {
            const var5 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var5 === null) {
                var1 = false;
            } else {
                var5.method_2262(arg0.value);
            }
        } else if (arg0.type === field_6788) {
            const var6 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var6 === null) {
                var1 = false;
            } else {
                var6.method_2253(arg0.value);
            }
        } else if (arg0.type === field_6794) {
            const var7 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var7 === null) {
                var1 = false;
            } else {
                var7.method_2304(arg0.value);
            }
        } else if (arg0.type === field_6795) {
            field_6803.field_4078.method_3254(arg0.value, arg0.field_4224, true);
        } else if (arg0.type === field_6785) {
            const var8 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var8 === null) {
                var1 = false;
            } else {
                var8.method_2883(arg0.value);
                if (arg0.field_4224 !== undefined) {
                    var8.method_2882(arg0.field_4224);
                }
                if (arg0.field_4225 !== undefined) {
                    var8.method_2885(arg0.field_4225);
                }
                var8.method_2912(undefined);
            }
        } else if (arg0.type === field_6786) {
            const var9 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var9 === null) {
                var1 = false;
            } else {
                var9.method_2913(arg0.value);
            }
        } else if (arg0.type === field_6789) {
            const var10 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var10 === null) {
                var1 = false;
            } else {
                const var11: number[] = var10.method_2888();
                var11[0] = arg0.value;
                var11[1] = arg0.field_4224;
                var10.method_2890(arg0.field_4225);
                if (var10.method_2303() !== -1) {
                    if (var10.method_2893() > 0) {
                        var10.method_2890((var10.method_2889() * 32) / var10.method_2893());
                    } else if (var10.getDataWidth() > 0) {
                        var10.method_2890((var10.method_2889() * 32) / var10.getDataWidth());
                    }
                }
            }
        } else if (arg0.type === field_6791) {
            const var12 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var12 === null) {
                var1 = false;
            } else {
                const var13 = var12.method_2915();
                var13[0] = arg0.value;
                var13[1] = arg0.field_4224;
                const var14: number[] = var12.method_2888();
                var14[2] = arg0.field_4225;
            }
        } else if (arg0.type === field_6792) {
            const var15 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var15 === null) {
                var1 = false;
            } else {
                var15.method_2237(0);
                var15.setCurrentX(arg0.value);
                var15.method_2244(arg0.value);
                var15.method_2239(0);
                var15.setCurrentY(arg0.field_4224);
                var15.method_2245(arg0.field_4224);
            }
        } else if (arg0.type === field_6790) {
            const var16 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var16 === null) {
                var1 = false;
            } else {
                var16.method_2522(arg0.value);
                var16.method_2524(arg0.field_4224);
            }
        } else if (arg0.type === field_6793) {
            const var17 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var17 === null) {
                var1 = false;
            } else if (var17.method_1163() === ComponentType.field_2744) {
                let var18 = arg0.value;
                if (var18 > var17.method_2608() - var17.getCurrentHeight()) {
                    var18 = var17.method_2608() - var17.getCurrentHeight();
                }
                if (var18 < 0) {
                    var18 = 0;
                }
                if (var17.method_2306() !== var18) {
                    var17.method_2605(var18);
                }
            }
        } else if (arg0.type === field_6796) {
            const var19 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var19 === null) {
                var1 = false;
            } else if (var19.method_1163() === ComponentType.field_2746) {
                const var20 = arg0.value;
                var19.method_3233(var20);
            }
        } else if (arg0.type === field_6798) {
            const var21 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var21 === null) {
                var1 = false;
            } else if (var21.method_1163() === ComponentType.field_2023) {
                const var22 = arg0.value;
                const var23 = arg0.field_4224;
                var21.method_2901(var22, var23);
            }
        } else if (arg0.type === field_6797) {
            const var24 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var24 === null) {
                var1 = false;
            } else if (var24.method_1163() === ComponentType.field_2023) {
                const var25 = arg0.value;
                const var26 = arg0.field_4224;
                var24.method_2900(var25, var26);
            }
        } else if (arg0.type === field_6799) {
            const var27 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var27 === null) {
                var1 = false;
            } else if (var27.method_1163() === ComponentType.field_2746) {
                const var28 = arg0.value;
                var27.method_3235(var28);
            }
        } else if (arg0.type === field_6801) {
            const var29 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var29 === null) {
                var1 = false;
            } else if (var29.method_1163() === ComponentType.field_2746) {
                const var30 = arg0.value;
                var29.method_3246(var30);
            }
        } else if (arg0.type === field_6800) {
            const var31 = field_6803.interfaceManager.method_1807().getStaticComponent(arg0.field_2107) as {
                // 831 obf: bootstrap._hqe
                method_2301: (arg0: number) => void;

                // 831 obf: bootstrap._hny
                method_2262: (arg0: number) => void;

                // 831 obf: bootstrap._hni
                method_2253: (arg0: number) => void;

                // 831 obf: bootstrap._hqh
                method_2304: (arg0: number) => void;

                // 831 obf: bootstrap._vsf
                method_2883: (arg0: number) => void;

                // 831 obf: bootstrap._vse
                method_2882: (arg0: number) => void;

                // 831 obf: bootstrap._vsi
                method_2885: (arg0: number) => void;

                // 831 obf: bootstrap._vtv
                method_2912: (arg0: number | undefined) => void;

                // 831 obf: bootstrap._vtx
                method_2913: (arg0: number) => void;

                // 831 obf: bootstrap._vsn
                method_2888: () => number[];

                // 831 obf: bootstrap._vsq
                method_2890: (arg0: number) => void;

                // 831 obf: bootstrap._hqg
                method_2303: () => number;

                // 831 obf: bootstrap._vsu
                method_2893: () => number;

                // 831 obf: bootstrap._vsp
                method_2889: () => number;

                // 831 obf: bootstrap._hmm
                getDataWidth: () => number;

                // 831 obf: bootstrap._vua
                method_2915: () => number[];

                // 831 obf: bootstrap._hlx
                method_2237: (arg0: number) => void;

                // 831 obf: bootstrap._hmz
                setCurrentX: (arg0: number) => void;

                // 831 obf: bootstrap._hmi
                method_2244: (arg0: number) => void;

                // 831 obf: bootstrap._hma
                method_2239: (arg0: number) => void;

                // 831 obf: bootstrap._hnc
                setCurrentY: (arg0: number) => void;

                // 831 obf: bootstrap._hmk
                method_2245: (arg0: number) => void;

                // 831 obf: bootstrap._kfu
                method_2522: (arg0: number) => void;

                // 831 obf: bootstrap._kfw
                method_2524: (arg0: number) => void;

                // 831 obf: bootstrap._yn
                method_1163: () => number;

                // 831 obf: bootstrap._kok
                method_2608: () => number;

                // 831 obf: bootstrap._hng
                getCurrentHeight: () => number;

                // 831 obf: bootstrap._hqk
                method_2306: () => number;

                // 831 obf: bootstrap._kog
                method_2605: (arg0: number) => void;

                // 831 obf: bootstrap._mvs
                method_3233: (arg0: number) => void;

                // 831 obf: bootstrap._vtf
                method_2901: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._vte
                method_2900: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._mvv
                method_3235: (arg0: number) => void;

                // 831 obf: bootstrap._mwn
                method_3246: (arg0: number) => void;

                // 831 obf: bootstrap._kfs
                method_2521: (arg0: number) => void;
            };
            if (var31 === null) {
                var1 = false;
            } else {
                const var32 = arg0.value;
                var31.method_2521(var32);
            }
        }
    }
    if (var1) {
        if (arg0.field_4226) {
            (field_6808.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6808.unlink)(arg0);
            arg0.field_4226 = false;
        }
        if (arg0.field_4227) {
            (field_6807.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6807.unlink)(arg0);
            arg0.field_4227 = false;
        }
        field_6809[arg0.type][arg0.field_2107] = undefined;
    }
};
// 831 obf: bootstrap.bwk.N
let field_6810 = false;

// 831 obf: bootstrap.bwk.x
const method_5129 = (arg0: number, arg1: number) => {
    field_6810 = false;
    let var1 = field_6809[arg0][arg1];
    if (var1 === undefined) {
        var1 = new DelayedStateChangeEInstanceImpl(arg0, arg1);
        field_6809[arg0][arg1] = var1;
        field_6810 = true;
    }
    return var1;
};
// 831 obf: bootstrap.bwk.e
class DelayedStateChangeEInstanceImpl {
    // 831 obf: bootstrap.bwk.e.type
    type: number;
    // 831 obf: bootstrap.bwk.e._jng
    readonly field_2107: number;
    // 831 obf: bootstrap.bwk.e._lnn
    field_4226: boolean;
    // 831 obf: bootstrap.bwk.e._lnp
    field_4227: boolean;
    // 831 obf: bootstrap.bwk.e.setTime
    setTime: number | undefined;
    // 831 obf: bootstrap.bwk.e._lnr
    field_4223: boolean;

    // 831 obf: bootstrap.bwk.e.<init>
    constructor(arg0: number, arg1: number) {
        this.type = arg0;
        this.field_2107 = arg1;
        this.field_4226 = false;
        this.field_4227 = false;
        this.setTime = undefined;
        this.field_4223 = false;
    }

    // 831 obf: bootstrap.bwk.e._lnt
    method_3919(): void;
    method_3919(this: DelayedStateChangeEInstance): void {
        this.setTime = Date.now() + field_6802;
        if (this.field_4226) {
            (field_6808.unlink as ((arg0: DelayedStateChangeEInstance) => void) & typeof field_6808.unlink)(this);
            this.field_4226 = false;
        }
        if (this.field_4227) {
            (field_6807.unlink as ((arg0: DelayedStateChangeEInstance) => void) & typeof field_6807.unlink)(this);
            this.field_4227 = false;
        }
        (field_6808.method_151 as ((arg0: DelayedStateChangeEInstance) => void) & typeof field_6808.method_151)(this);
        this.field_4226 = true;
    }

    // 831 obf: bootstrap.bwk.e._lnw
    method_3920(): void;
    method_3920(this: DelayedStateChangeEInstance): void {
        this.field_4223 = true;
        if (this.setTime === undefined) {
            if (this.field_4226) {
                (field_6808.unlink as ((arg0: DelayedStateChangeEInstance) => void) & typeof field_6808.unlink)(this);
                this.field_4226 = false;
            }
            if (this.field_4227) {
                (field_6807.unlink as ((arg0: DelayedStateChangeEInstance) => void) & typeof field_6807.unlink)(this);
                this.field_4227 = false;
            }
            (field_6807.method_151 as ((arg0: DelayedStateChangeEInstance) => void) & typeof field_6807.method_151)(this);
            this.field_4227 = true;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bwk.W
// 831 obf: bootstrap.bwk
export class DelayedStateChange {
    private constructor() {}

    // 831 obf: bootstrap.bwk._lni
    static method_3901(): number {
        return field_6804;
    }

    // 831 obf: bootstrap.bwk._lnj
    static method_42(): void {
        field_6804++;
        field_6806 = true;
    }

    // 831 obf: bootstrap.bwk._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cms
        field_3318: {
            method_2754: () => ServerConnection;
        };
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
        // 831 obf: bootstrap._bxs
        field_2119: {
            method_3608: () => { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown };
        };
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
        // 831 obf: bootstrap._cpq
        interfaceManager: typeof InterfaceManager;
        // 831 obf: bootstrap._cou
        field_4078: typeof MinimapOverlay;
    }): void {
        field_6803 = arg0;
        method_5126(undefined, undefined);
    }

    // 831 obf: bootstrap.bwk._cbr
    static method_1898: (arg0: number | undefined, arg1: number | undefined) => void = method_5126;

    // 831 obf: bootstrap.bwk._sg
    // 831 obf: bootstrap.bwk.M
    static method_434(): void {
        for (
            let var1 = field_6807.getFirst() as {
                // 831 obf: bootstrap.setTime
                setTime: number;
                // 831 obf: bootstrap._lnr
                field_4223: unknown;
                // 831 obf: bootstrap.type
                type: number;
                // 831 obf: bootstrap._jng
                field_2107: number;
                // 831 obf: bootstrap.value
                value: number;
                // 831 obf: bootstrap._lnk
                field_4224: number;
                // 831 obf: bootstrap._lnl
                field_4225: number;
                // 831 obf: bootstrap._lnn
                field_4226: boolean;
                // 831 obf: bootstrap._lnp
                field_4227: boolean;
            };
            var1 !== null;
            var1 = field_6807.getNext() as {
                // 831 obf: bootstrap.setTime
                setTime: number;
                // 831 obf: bootstrap._lnr
                field_4223: unknown;
                // 831 obf: bootstrap.type
                type: number;
                // 831 obf: bootstrap._jng
                field_2107: number;
                // 831 obf: bootstrap.value
                value: number;
                // 831 obf: bootstrap._lnk
                field_4224: number;
                // 831 obf: bootstrap._lnl
                field_4225: number;
                // 831 obf: bootstrap._lnn
                field_4226: boolean;
                // 831 obf: bootstrap._lnp
                field_4227: boolean;
            }
        ) {
            method_5127(var1);
        }
        const var2 = Date.now();
        for (
            let var3 = field_6808.getFirst() as {
                // 831 obf: bootstrap.setTime
                setTime: number;
                // 831 obf: bootstrap._lnr
                field_4223: unknown;
                // 831 obf: bootstrap.type
                type: number;
                // 831 obf: bootstrap._jng
                field_2107: number;
                // 831 obf: bootstrap.value
                value: number;
                // 831 obf: bootstrap._lnk
                field_4224: number;
                // 831 obf: bootstrap._lnl
                field_4225: number;
                // 831 obf: bootstrap._lnn
                field_4226: boolean;
                // 831 obf: bootstrap._lnp
                field_4227: boolean;
            };
            var3 !== null;
            var3 = field_6808.getNext() as {
                // 831 obf: bootstrap.setTime
                setTime: number;
                // 831 obf: bootstrap._lnr
                field_4223: unknown;
                // 831 obf: bootstrap.type
                type: number;
                // 831 obf: bootstrap._jng
                field_2107: number;
                // 831 obf: bootstrap.value
                value: number;
                // 831 obf: bootstrap._lnk
                field_4224: number;
                // 831 obf: bootstrap._lnl
                field_4225: number;
                // 831 obf: bootstrap._lnn
                field_4226: boolean;
                // 831 obf: bootstrap._lnp
                field_4227: boolean;
            }
        ) {
            if (var3.setTime <= var2) {
                method_5127(var3);
            }
        }
        if (field_6806) {
            const var4 = field_6803.field_3318.method_2754();
            if (var4 !== undefined) {
                const var5 = var4.method_2384(ClientProt.field_3265);
                var5.packet.method_214(field_6804);
                var4.method_2385(var5);
                field_6806 = false;
            }
        }
    }

    // 831 obf: bootstrap.bwk._lnx
    // 831 obf: bootstrap.bwk.H
    static method_3605(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_5129(field_6782, arg1.getID()) as ReturnType<typeof method_5129> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk._lnz
    // 831 obf: bootstrap.bwk.G
    static method_3606(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._hd
            method_1593: () => unknown;

            // 831 obf: bootstrap._hj
            method_1594: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg2: unknown
    ): void {
        const var1 = method_5129(field_6782, (arg1.method_1593() as { getID: () => number }).getID()) as ReturnType<typeof method_5129> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3920();
            if (field_6810) {
                var1.value = (
                    field_6803.field_2119.method_3608() as (
                        { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                    ) & {
                        getVarValue: (arg0: unknown) => unknown;
                    }
                ).getVarValue(arg1.method_1593());
            }
            var1.value = arg1.method_1594(var1.value, arg2);
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk._loa
    // 831 obf: bootstrap.bwk.E
    static method_3607(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_5129(field_6783, arg1.getID()) as ReturnType<typeof method_5129> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk._lob
    // 831 obf: bootstrap.bwk.C
    static method_3902(arg0: boolean, arg1: number, arg2: string): void {
        const var1 = method_5129(field_6784, arg1) as ReturnType<typeof method_5129> & {
            value: string;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk._lof
    // 831 obf: bootstrap.bwk.y
    static method_3903(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5129(field_6787, arg1) as ReturnType<typeof method_5129> & {
            value: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk._loh
    // 831 obf: bootstrap.bwk.v
    static method_3904(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5129(field_6788, arg1) as ReturnType<typeof method_5129> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk._loj
    static method_3905(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5129(field_6794, arg1) as ReturnType<typeof method_5129> & {
            value: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk._lok
    static method_3249(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5129(field_6795, 0) as ReturnType<typeof method_5129> & {
            value: number;
            field_4224: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg1;
            var1.field_4224 = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.r
    // 831 obf: bootstrap.bwk._lom
    static method_3906(arg0: boolean, arg1: number, arg2: number, arg3: unknown, arg4: number): void {
        const var1 = method_5129(field_6785, arg1) as ReturnType<typeof method_5129> & {
            value: unknown;
            field_4224: number;
            field_4225: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg3;
            var1.field_4224 = arg2;
            var1.field_4225 = arg4;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.o
    // 831 obf: bootstrap.bwk._lon
    static method_3907(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5129(field_6793, arg1) as ReturnType<typeof method_5129> & {
            value: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.n
    // 831 obf: bootstrap.bwk._loo
    static method_3908(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5129(field_6786, arg1) as ReturnType<typeof method_5129> & {
            value: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.m
    // 831 obf: bootstrap.bwk._lop
    static method_3909(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_5129(field_6789, arg1) as ReturnType<typeof method_5129> & {
            value: unknown;
            field_4224: unknown;
            field_4225: unknown;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
            var1.field_4224 = arg3;
            var1.field_4225 = arg4;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.j
    // 831 obf: bootstrap.bwk._lor
    static method_3910(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_5129(field_6791, arg1) as ReturnType<typeof method_5129> & {
            value: unknown;
            field_4224: unknown;
            field_4225: unknown;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
            var1.field_4224 = arg3;
            var1.field_4225 = arg4;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.d
    // 831 obf: bootstrap.bwk._lot
    static method_3911(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_5129(field_6792, arg1) as ReturnType<typeof method_5129> & {
            value: number;
            field_4224: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
            var1.field_4224 = arg3;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.b
    // 831 obf: bootstrap.bwk._lov
    static method_3912(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_5129(field_6790, arg1) as ReturnType<typeof method_5129> & {
            value: number;
            field_4224: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
            var1.field_4224 = arg3;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.a
    // 831 obf: bootstrap.bwk._low
    static method_3913(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5129(field_6796, arg1) as ReturnType<typeof method_5129> & {
            value: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.ah
    // 831 obf: bootstrap.bwk._loy
    static method_3914(arg0: unknown, arg1: number, arg2: unknown): void {
        const var1 = method_5129(field_6799, arg1) as ReturnType<typeof method_5129> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.ad
    // 831 obf: bootstrap.bwk._lpa
    static method_3915(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_5129(field_6798, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_5129> & {
            value: number;
            field_4224: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg3;
            var1.field_4224 = arg4;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.ab
    // 831 obf: bootstrap.bwk._lpc
    static method_3916(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_5129(field_6797, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_5129> & {
            value: number;
            field_4224: number;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg3;
            var1.field_4224 = arg4;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.aa
    // 831 obf: bootstrap.bwk._lpd
    static method_3917(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5129(field_6801, arg1) as ReturnType<typeof method_5129> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }

    // 831 obf: bootstrap.bwk.Z
    // 831 obf: bootstrap.bwk._lpe
    static method_3918(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5129(field_6800, arg1) as ReturnType<typeof method_5129> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3920();
            var1.value = arg2;
        } else {
            var1.method_3919();
        }
    }
}
