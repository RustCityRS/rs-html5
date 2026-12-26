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

// 855 obf: bootstrap.bau.b
type DelayedStateChangeBInstance = DelayedStateChangeBInstanceImpl;
// 855 obf: bootstrap.bau.aa
let method_5229: (arg0: number | undefined, arg1: number | undefined) => void;
// 855 obf: bootstrap.bau.S
let method_5230: (arg0: {
    // 855 obf: bootstrap._lmt
    field_3944: unknown;
    // 855 obf: bootstrap.type
    type: number;
    // 855 obf: bootstrap._jkw
    field_1615: number;
    // 855 obf: bootstrap.value
    value: number;
    // 855 obf: bootstrap._lmo
    field_3945: number;
    // 855 obf: bootstrap._lmp
    field_3946: number;
    // 855 obf: bootstrap._lmq
    field_3947: boolean;
    // 855 obf: bootstrap._lms
    field_3948: boolean;
}) => void;

// 855 obf: bootstrap.bau.ad
const field_6599 = 1;
// 855 obf: bootstrap.bau.t
const field_6600 = 2;
// 855 obf: bootstrap.bau.Z
const field_6601 = 3;
// 855 obf: bootstrap.bau.ag
const field_6602 = 4;
// 855 obf: bootstrap.bau.r
const field_6603 = 5;
// 855 obf: bootstrap.bau.e
const field_6604 = 6;
// 855 obf: bootstrap.bau.d
const field_6605 = 7;
// 855 obf: bootstrap.bau.T
const field_6606 = 8;
// 855 obf: bootstrap.bau.v
const field_6607 = 9;
// 855 obf: bootstrap.bau.ah
const field_6608 = 10;
// 855 obf: bootstrap.bau.o
const field_6609 = 11;
// 855 obf: bootstrap.bau.i
const field_6610 = 12;
// 855 obf: bootstrap.bau.c
const field_6611 = 13;
// 855 obf: bootstrap.bau.W
const field_6612 = 14;
// 855 obf: bootstrap.bau.C
const field_6613 = 15;
// 855 obf: bootstrap.bau.a
const field_6614 = 17;
// 855 obf: bootstrap.bau.q
const field_6615 = 18;
// 855 obf: bootstrap.bau.g
const field_6616 = 19;
// 855 obf: bootstrap.bau.j
const field_6617 = 20;
// 855 obf: bootstrap.bau.X
const field_6618 = 21;
// 855 obf: bootstrap.bau.U
const field_6619 = 500;
// 855 obf: bootstrap.bau.ae
let field_6620: {
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._bwq
    field_1322: { method_3563: () => { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown } };
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
    // 855 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 855 obf: bootstrap._cno
    field_1580: typeof MinimapOverlay;
};
// 855 obf: bootstrap.bau.h
let field_6621 = 0;

// 855 obf: bootstrap.bau.ac
let field_6623 = false;
// 855 obf: bootstrap.bau.V
const field_6624 = new LinkedList();
// 855 obf: bootstrap.bau.B
const field_6625 = new LinkedList();
// 855 obf: bootstrap.bau.I
const field_6626 = new Array<(DelayedStateChangeBInstance | undefined)[]>(25);

// 855 obf: bootstrap.bau.aa
method_5229 = (arg0: number | undefined, arg1: number | undefined): void => {
    if (arg1 !== ClientState.field_788 && arg0 !== ClientState.field_788) {
        field_6624.method_380();
        field_6625.method_380();
        for (let var1 = 0; var1 < field_6626.length; var1++) {
            (field_6626[var1] as (DelayedStateChangeBInstance | undefined)[] | Record<number, DelayedStateChangeBInstance | undefined>) =
                {};
        }
        field_6621 = 0;
        field_6623 = false;
    }
};

// 855 obf: bootstrap.bau.S
method_5230 = (arg0): void => {
    let var1 = true;
    if (arg0.field_3944) {
        if (arg0.type === field_6599) {
            const var2: unknown = field_6620.field_1634.method_1999(VarDomainType.field_2256, arg0.field_1615);
            (
                field_6620.field_1322.method_3563() as (
                    { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                ) & {
                    setVarValue: (arg0: unknown, arg1: number) => void;
                }
            ).setVarValue(var2, arg0.value);
            field_6620.field_2489.method_3273(arg0.field_1615);
        } else if (arg0.type === field_6600) {
            const var3: unknown = field_6620.field_1634.method_1999(VarDomainType.field_2256, arg0.field_1615);
            (
                field_6620.field_1322.method_3563() as (
                    { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                ) & {
                    setVarValue: (arg0: unknown, arg1: number) => void;
                }
            ).setVarValue(var3, arg0.value);
            field_6620.field_2489.method_3275(arg0.field_1615);
        } else if (arg0.type === field_6601) {
            const var4 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var4 === null) {
                var1 = false;
            } else {
                var4.method_2170(arg0.value);
            }
        } else if (arg0.type === field_6604) {
            const var5 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var5 === null) {
                var1 = false;
            } else {
                var5.method_2137(arg0.value);
            }
        } else if (arg0.type === field_6605) {
            const var6 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var6 === null) {
                var1 = false;
            } else {
                var6.method_2128(arg0.value);
            }
        } else if (arg0.type === field_6611) {
            const var7 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var7 === null) {
                var1 = false;
            } else {
                var7.method_2172(arg0.value);
            }
        } else if (arg0.type === field_6612) {
            field_6620.field_1580.method_1158(arg0.value, arg0.field_3945, true);
        } else if (arg0.type === field_6602) {
            const var8 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var8 === null) {
                var1 = false;
            } else {
                var8.method_2849(arg0.value);
                if (arg0.field_3945 !== undefined) {
                    var8.method_2848(arg0.field_3945);
                }
                if (arg0.field_3946 !== undefined) {
                    var8.method_2851(arg0.field_3946);
                }
                var8.method_2878(undefined);
            }
        } else if (arg0.type === field_6603) {
            const var9 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var9 === null) {
                var1 = false;
            } else {
                var9.method_2879(arg0.value);
            }
        } else if (arg0.type === field_6606) {
            const var10 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var10 === null) {
                var1 = false;
            } else {
                const var11: number[] = var10.method_2854();
                var11[0] = arg0.value;
                var11[1] = arg0.field_3945;
                var10.method_2856(arg0.field_3946);
                if (var10.method_1259() !== -1) {
                    if (var10.method_2859() > 0) {
                        var10.method_2856((var10.method_2855() * 32) / var10.method_2859());
                    } else if (var10.getDataWidth() > 0) {
                        var10.method_2856((var10.method_2855() * 32) / var10.getDataWidth());
                    }
                }
            }
        } else if (arg0.type === field_6608) {
            const var12 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var12 === null) {
                var1 = false;
            } else {
                const var13 = var12.method_2881();
                var13[0] = arg0.value;
                var13[1] = arg0.field_3945;
                const var14: number[] = var12.method_2854();
                var14[2] = arg0.field_3946;
            }
        } else if (arg0.type === field_6609) {
            const var15 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var15 === null) {
                var1 = false;
            } else {
                var15.method_2113(0);
                var15.setCurrentX(arg0.value);
                var15.method_2120(arg0.value);
                var15.method_2115(0);
                var15.setCurrentY(arg0.field_3945);
                var15.method_2121(arg0.field_3945);
            }
        } else if (arg0.type === field_6607) {
            const var16 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var16 === null) {
                var1 = false;
            } else {
                var16.method_2240(arg0.value);
                var16.method_2242(arg0.field_3945);
            }
        } else if (arg0.type === field_6610) {
            const var17 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var17 === null) {
                var1 = false;
            } else if (var17.method_1145() === ComponentType.field_1617) {
                let var18 = arg0.value;
                if (var18 > var17.method_2829() - var17.getCurrentHeight()) {
                    var18 = var17.method_2829() - var17.getCurrentHeight();
                }
                if (var18 < 0) {
                    var18 = 0;
                }
                if (var17.method_2174() !== var18) {
                    var17.method_2826(var18);
                }
            }
        } else if (arg0.type === field_6613) {
            const var19 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var19 === null) {
                var1 = false;
            } else if (var19.method_1145() === ComponentType.field_1619) {
                const var20 = arg0.value;
                var19.method_3215(var20);
            }
        } else if (arg0.type === field_6615) {
            const var21 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var21 === null) {
                var1 = false;
            } else if (var21.method_1145() === ComponentType.field_1621) {
                const var22 = arg0.value;
                const var23 = arg0.field_3945;
                var21.method_2867(var22, var23);
            }
        } else if (arg0.type === field_6614) {
            const var24 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var24 === null) {
                var1 = false;
            } else if (var24.method_1145() === ComponentType.field_1621) {
                const var25 = arg0.value;
                const var26 = arg0.field_3945;
                var24.method_2866(var25, var26);
            }
        } else if (arg0.type === field_6616) {
            const var27 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var27 === null) {
                var1 = false;
            } else if (var27.method_1145() === ComponentType.field_1619) {
                const var28 = arg0.value;
                var27.method_3217(var28);
            }
        } else if (arg0.type === field_6618) {
            const var29 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var29 === null) {
                var1 = false;
            } else if (var29.method_1145() === ComponentType.field_1619) {
                const var30 = arg0.value;
                var29.method_3228(var30);
            }
        } else if (arg0.type === field_6617) {
            const var31 = field_6620.interfaceManager.method_1246().getStaticComponent(arg0.field_1615) as {
                // 855 obf: bootstrap._how
                method_2170: (arg0: number) => void;

                // 855 obf: bootstrap._hmn
                method_2137: (arg0: number) => void;

                // 855 obf: bootstrap._hma
                method_2128: (arg0: number) => void;

                // 855 obf: bootstrap._hpa
                method_2172: (arg0: number) => void;

                // 855 obf: bootstrap._vui
                method_2849: (arg0: number) => void;

                // 855 obf: bootstrap._vug
                method_2848: (arg0: number) => void;

                // 855 obf: bootstrap._vul
                method_2851: (arg0: number) => void;

                // 855 obf: bootstrap._vvy
                method_2878: (arg0: number | undefined) => void;

                // 855 obf: bootstrap._vwa
                method_2879: (arg0: number) => void;

                // 855 obf: bootstrap._vup
                method_2854: () => number[];

                // 855 obf: bootstrap._vus
                method_2856: (arg0: number) => void;

                // 855 obf: bootstrap._hoy
                method_1259: () => number;

                // 855 obf: bootstrap._vux
                method_2859: () => number;

                // 855 obf: bootstrap._vuq
                method_2855: () => number;

                // 855 obf: bootstrap._hle
                getDataWidth: () => number;

                // 855 obf: bootstrap._vwd
                method_2881: () => number[];

                // 855 obf: bootstrap._hkp
                method_2113: (arg0: number) => void;

                // 855 obf: bootstrap._hlr
                setCurrentX: (arg0: number) => void;

                // 855 obf: bootstrap._hla
                method_2120: (arg0: number) => void;

                // 855 obf: bootstrap._hks
                method_2115: (arg0: number) => void;

                // 855 obf: bootstrap._hlu
                setCurrentY: (arg0: number) => void;

                // 855 obf: bootstrap._hld
                method_2121: (arg0: number) => void;

                // 855 obf: bootstrap._kdo
                method_2240: (arg0: number) => void;

                // 855 obf: bootstrap._kdr
                method_2242: (arg0: number) => void;

                // 855 obf: bootstrap._xs
                method_1145: () => number;

                // 855 obf: bootstrap._kmp
                method_2829: () => number;

                // 855 obf: bootstrap._hly
                getCurrentHeight: () => number;

                // 855 obf: bootstrap._hpd
                method_2174: () => number;

                // 855 obf: bootstrap._kmk
                method_2826: (arg0: number) => void;

                // 855 obf: bootstrap._mud
                method_3215: (arg0: number) => void;

                // 855 obf: bootstrap._vvi
                method_2867: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._vvg
                method_2866: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._mug
                method_3217: (arg0: number) => void;

                // 855 obf: bootstrap._muw
                method_3228: (arg0: number) => void;

                // 855 obf: bootstrap._kdn
                method_2239: (arg0: number) => void;
            };
            if (var31 === null) {
                var1 = false;
            } else {
                const var32 = arg0.value;
                var31.method_2239(var32);
            }
        }
    }
    if (var1) {
        if (arg0.field_3947) {
            (field_6625.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6625.unlink)(arg0);
            arg0.field_3947 = false;
        }
        if (arg0.field_3948) {
            (field_6624.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6624.unlink)(arg0);
            arg0.field_3948 = false;
        }
        field_6626[arg0.type][arg0.field_1615] = undefined;
    }
};
// 855 obf: bootstrap.bau.F
let field_6627 = false;

// 855 obf: bootstrap.bau.m
const method_5232 = (arg0: number, arg1: number) => {
    field_6627 = false;
    let var1 = field_6626[arg0][arg1];
    if (var1 === undefined) {
        var1 = new DelayedStateChangeBInstanceImpl(arg0, arg1);
        field_6626[arg0][arg1] = var1;
        field_6627 = true;
    }
    return var1;
};
// 855 obf: bootstrap.bau.b
class DelayedStateChangeBInstanceImpl {
    // 855 obf: bootstrap.bau.b.type
    type: number;
    // 855 obf: bootstrap.bau.b._jkw
    readonly field_1615: number;
    // 855 obf: bootstrap.bau.b._lmq
    field_3947: boolean;
    // 855 obf: bootstrap.bau.b._lms
    field_3948: boolean;
    // 855 obf: bootstrap.bau.b.setTime
    setTime: number | undefined;
    // 855 obf: bootstrap.bau.b._lmt
    field_3944: boolean;

    // 855 obf: bootstrap.bau.b.<init>
    constructor(arg0: number, arg1: number) {
        this.type = arg0;
        this.field_1615 = arg1;
        this.field_3947 = false;
        this.field_3948 = false;
        this.setTime = undefined;
        this.field_3944 = false;
    }

    // 855 obf: bootstrap.bau.b._lmv
    method_3859(): void;
    method_3859(this: DelayedStateChangeBInstance): void {
        this.setTime = Date.now() + field_6619;
        if (this.field_3947) {
            (field_6625.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6625.unlink)(this);
            this.field_3947 = false;
        }
        if (this.field_3948) {
            (field_6624.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6624.unlink)(this);
            this.field_3948 = false;
        }
        (field_6625.method_446 as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6625.method_446)(this);
        this.field_3947 = true;
    }

    // 855 obf: bootstrap.bau.b._lmy
    method_3860(): void;
    method_3860(this: DelayedStateChangeBInstance): void {
        this.field_3944 = true;
        if (this.setTime === undefined) {
            if (this.field_3947) {
                (field_6625.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6625.unlink)(this);
                this.field_3947 = false;
            }
            if (this.field_3948) {
                (field_6624.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6624.unlink)(this);
                this.field_3948 = false;
            }
            (field_6624.method_446 as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_6624.method_446)(this);
            this.field_3948 = true;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bau.ab
// 855 obf: bootstrap.bau
export class DelayedStateChange {
    private constructor() {}

    // 855 obf: bootstrap.bau._lmm
    static method_3858(): number {
        return field_6621;
    }

    // 855 obf: bootstrap.bau._lmn
    static method_3349(): void {
        field_6621++;
        field_6623 = true;
    }

    // 855 obf: bootstrap.bau._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1256: () => ServerConnection;
        };
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._bwq
        field_1322: {
            method_3563: () => { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown };
        };
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;
        // 855 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 855 obf: bootstrap._cno
        field_1580: typeof MinimapOverlay;
    }): void {
        field_6620 = arg0;
        method_5229(undefined, undefined);
    }

    // 855 obf: bootstrap.bau._cag
    static changeMainState: (arg0: number | undefined, arg1: number | undefined) => void = method_5229;

    // 855 obf: bootstrap.bau._rw
    // 855 obf: bootstrap.bau.P
    static method_124(): void {
        for (
            let var1 = field_6624.getFirst() as {
                // 855 obf: bootstrap.setTime
                setTime: number;
                // 855 obf: bootstrap._lmt
                field_3944: unknown;
                // 855 obf: bootstrap.type
                type: number;
                // 855 obf: bootstrap._jkw
                field_1615: number;
                // 855 obf: bootstrap.value
                value: number;
                // 855 obf: bootstrap._lmo
                field_3945: number;
                // 855 obf: bootstrap._lmp
                field_3946: number;
                // 855 obf: bootstrap._lmq
                field_3947: boolean;
                // 855 obf: bootstrap._lms
                field_3948: boolean;
            };
            var1 !== null;
            var1 = field_6624.getNext() as {
                // 855 obf: bootstrap.setTime
                setTime: number;
                // 855 obf: bootstrap._lmt
                field_3944: unknown;
                // 855 obf: bootstrap.type
                type: number;
                // 855 obf: bootstrap._jkw
                field_1615: number;
                // 855 obf: bootstrap.value
                value: number;
                // 855 obf: bootstrap._lmo
                field_3945: number;
                // 855 obf: bootstrap._lmp
                field_3946: number;
                // 855 obf: bootstrap._lmq
                field_3947: boolean;
                // 855 obf: bootstrap._lms
                field_3948: boolean;
            }
        ) {
            method_5230(var1);
        }
        const var2 = Date.now();
        for (
            let var3 = field_6625.getFirst() as {
                // 855 obf: bootstrap.setTime
                setTime: number;
                // 855 obf: bootstrap._lmt
                field_3944: unknown;
                // 855 obf: bootstrap.type
                type: number;
                // 855 obf: bootstrap._jkw
                field_1615: number;
                // 855 obf: bootstrap.value
                value: number;
                // 855 obf: bootstrap._lmo
                field_3945: number;
                // 855 obf: bootstrap._lmp
                field_3946: number;
                // 855 obf: bootstrap._lmq
                field_3947: boolean;
                // 855 obf: bootstrap._lms
                field_3948: boolean;
            };
            var3 !== null;
            var3 = field_6625.getNext() as {
                // 855 obf: bootstrap.setTime
                setTime: number;
                // 855 obf: bootstrap._lmt
                field_3944: unknown;
                // 855 obf: bootstrap.type
                type: number;
                // 855 obf: bootstrap._jkw
                field_1615: number;
                // 855 obf: bootstrap.value
                value: number;
                // 855 obf: bootstrap._lmo
                field_3945: number;
                // 855 obf: bootstrap._lmp
                field_3946: number;
                // 855 obf: bootstrap._lmq
                field_3947: boolean;
                // 855 obf: bootstrap._lms
                field_3948: boolean;
            }
        ) {
            if (var3.setTime <= var2) {
                method_5230(var3);
            }
        }
        if (field_6623) {
            const var4 = field_6620.field_1579.method_1256();
            if (var4 !== undefined) {
                const var5 = var4.method_1157(ClientProt.field_1500);
                var5.packet.method_188(field_6621);
                var4.method_1156(var5);
                field_6623 = false;
            }
        }
    }

    // 855 obf: bootstrap.bau._lna
    // 855 obf: bootstrap.bau.R
    static method_3640(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_5232(field_6599, arg1.getID()) as ReturnType<typeof method_5232> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau._lnc
    // 855 obf: bootstrap.bau.Q
    static method_3641(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._hd
            method_2915: () => unknown;

            // 855 obf: bootstrap._hk
            method_2916: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg2: unknown
    ): void {
        const var1 = method_5232(field_6599, (arg1.method_2915() as { getID: () => number }).getID()) as ReturnType<typeof method_5232> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3860();
            if (field_6627) {
                var1.value = (
                    field_6620.field_1322.method_3563() as (
                        { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                    ) & {
                        getVarValue: (arg0: unknown) => unknown;
                    }
                ).getVarValue(arg1.method_2915());
            }
            var1.value = arg1.method_2916(var1.value, arg2);
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau._lnd
    // 855 obf: bootstrap.bau.O
    static method_3642(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_5232(field_6600, arg1.getID()) as ReturnType<typeof method_5232> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau._lne
    // 855 obf: bootstrap.bau.N
    static method_3594(arg0: boolean, arg1: number, arg2: string): void {
        const var1 = method_5232(field_6601, arg1) as ReturnType<typeof method_5232> & {
            value: string;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau._lng
    // 855 obf: bootstrap.bau.M
    static method_3603(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5232(field_6604, arg1) as ReturnType<typeof method_5232> & {
            value: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau._lnh
    // 855 obf: bootstrap.bau.L
    static method_3595(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5232(field_6605, arg1) as ReturnType<typeof method_5232> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau._lni
    static method_3596(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5232(field_6611, arg1) as ReturnType<typeof method_5232> & {
            value: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau._lnk
    static method_1159(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5232(field_6612, 0) as ReturnType<typeof method_5232> & {
            value: number;
            field_3945: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg1;
            var1.field_3945 = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.J
    // 855 obf: bootstrap.bau._lnl
    static method_3597(arg0: boolean, arg1: number, arg2: number, arg3: unknown, arg4: number): void {
        const var1 = method_5232(field_6602, arg1) as ReturnType<typeof method_5232> & {
            value: unknown;
            field_3945: number;
            field_3946: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg3;
            var1.field_3945 = arg2;
            var1.field_3946 = arg4;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.H
    // 855 obf: bootstrap.bau._lnn
    static method_3593(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5232(field_6610, arg1) as ReturnType<typeof method_5232> & {
            value: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.G
    // 855 obf: bootstrap.bau._lnp
    static method_3598(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5232(field_6603, arg1) as ReturnType<typeof method_5232> & {
            value: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.E
    // 855 obf: bootstrap.bau._lnr
    static method_3600(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_5232(field_6606, arg1) as ReturnType<typeof method_5232> & {
            value: unknown;
            field_3945: unknown;
            field_3946: unknown;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
            var1.field_3945 = arg3;
            var1.field_3946 = arg4;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.D
    // 855 obf: bootstrap.bau._lnt
    static method_3601(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_5232(field_6608, arg1) as ReturnType<typeof method_5232> & {
            value: unknown;
            field_3945: unknown;
            field_3946: unknown;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
            var1.field_3945 = arg3;
            var1.field_3946 = arg4;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.A
    // 855 obf: bootstrap.bau._lnv
    static method_3592(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_5232(field_6609, arg1) as ReturnType<typeof method_5232> & {
            value: number;
            field_3945: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
            var1.field_3945 = arg3;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.z
    // 855 obf: bootstrap.bau._lnw
    static method_3599(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_5232(field_6607, arg1) as ReturnType<typeof method_5232> & {
            value: number;
            field_3945: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
            var1.field_3945 = arg3;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.y
    // 855 obf: bootstrap.bau._lny
    static method_3602(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_5232(field_6613, arg1) as ReturnType<typeof method_5232> & {
            value: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.x
    // 855 obf: bootstrap.bau._lnz
    static method_3759(arg0: unknown, arg1: number, arg2: unknown): void {
        const var1 = method_5232(field_6616, arg1) as ReturnType<typeof method_5232> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.u
    // 855 obf: bootstrap.bau._loa
    static method_3605(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_5232(field_6615, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_5232> & {
            value: number;
            field_3945: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg3;
            var1.field_3945 = arg4;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.s
    // 855 obf: bootstrap.bau._lob
    static method_3604(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_5232(field_6614, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_5232> & {
            value: number;
            field_3945: number;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg3;
            var1.field_3945 = arg4;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.n
    // 855 obf: bootstrap.bau._lof
    static method_3607(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5232(field_6618, arg1) as ReturnType<typeof method_5232> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }

    // 855 obf: bootstrap.bau.k
    // 855 obf: bootstrap.bau._loh
    static method_3606(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_5232(field_6617, arg1) as ReturnType<typeof method_5232> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_3860();
            var1.value = arg2;
        } else {
            var1.method_3859();
        }
    }
}
