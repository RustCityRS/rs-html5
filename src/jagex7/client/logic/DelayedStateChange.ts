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

// 858 obf: bootstrap.bwe.b
type DelayedStateChangeBInstance = DelayedStateChangeBInstanceImpl;
// 858 obf: bootstrap.bwe.y
let method_4112: (arg0: number | undefined, arg1: number | undefined) => void;
// 858 obf: bootstrap.bwe.N
let method_4113: (arg0: {
    // 858 obf: bootstrap._lmk
    field_631: unknown;
    // 858 obf: bootstrap.type
    type: number;
    // 858 obf: bootstrap._jlg
    field_1149: number;
    // 858 obf: bootstrap.value
    value: number;
    // 858 obf: bootstrap._lmf
    field_2407: number;
    // 858 obf: bootstrap._lmg
    field_2408: number;
    // 858 obf: bootstrap._lmh
    field_2409: boolean;
    // 858 obf: bootstrap._lmi
    field_2410: boolean;
}) => void;

// 858 obf: bootstrap.bwe.ad
const field_5023 = 1;
// 858 obf: bootstrap.bwe.q
const field_5024 = 2;
// 858 obf: bootstrap.bwe.Z
const field_5025 = 3;
// 858 obf: bootstrap.bwe.af
const field_5026 = 4;
// 858 obf: bootstrap.bwe.o
const field_5027 = 5;
// 858 obf: bootstrap.bwe.e
const field_5028 = 6;
// 858 obf: bootstrap.bwe.d
const field_5029 = 7;
// 858 obf: bootstrap.bwe.O
const field_5030 = 8;
// 858 obf: bootstrap.bwe.r
const field_5031 = 9;
// 858 obf: bootstrap.bwe.ag
const field_5032 = 10;
// 858 obf: bootstrap.bwe.m
const field_5033 = 11;
// 858 obf: bootstrap.bwe.i
const field_5034 = 12;
// 858 obf: bootstrap.bwe.c
const field_5035 = 13;
// 858 obf: bootstrap.bwe.W
const field_5036 = 14;
// 858 obf: bootstrap.bwe.z
const field_5037 = 15;
// 858 obf: bootstrap.bwe.a
const field_5038 = 17;
// 858 obf: bootstrap.bwe.n
const field_5039 = 18;
// 858 obf: bootstrap.bwe.g
const field_5040 = 19;
// 858 obf: bootstrap.bwe.j
const field_5041 = 20;
// 858 obf: bootstrap.bwe.X
const field_5042 = 21;
// 858 obf: bootstrap.bwe.Y
const field_5043 = 500;
// 858 obf: bootstrap.bwe.ah
let field_5044: {
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._bxu
    field_1434: { method_2603: () => { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown } };
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
    // 858 obf: bootstrap._cpt
    interfaceManager: typeof InterfaceManager;
    // 858 obf: bootstrap._cox
    field_1995: typeof MinimapOverlay;
};
// 858 obf: bootstrap.bwe.h
let field_5045 = 0;

// 858 obf: bootstrap.bwe.ab
let field_5047 = false;
// 858 obf: bootstrap.bwe.V
const field_5048 = new LinkedList();
// 858 obf: bootstrap.bwe.v
const field_5049 = new LinkedList();
// 858 obf: bootstrap.bwe.E
const field_5050 = new Array<(DelayedStateChangeBInstance | undefined)[]>(25);

// 858 obf: bootstrap.bwe.y
method_4112 = (arg0: number | undefined, arg1: number | undefined): void => {
    if (arg1 !== ClientState.field_1585 && arg0 !== ClientState.field_1585) {
        field_5048.reset();
        field_5049.reset();
        for (let var1 = 0; var1 < field_5050.length; var1++) {
            (field_5050[var1] as (DelayedStateChangeBInstance | undefined)[] | Record<number, DelayedStateChangeBInstance | undefined>) =
                {};
        }
        field_5045 = 0;
        field_5047 = false;
    }
};

// 858 obf: bootstrap.bwe.N
method_4113 = (arg0): void => {
    let var1 = true;
    if (arg0.field_631) {
        if (arg0.type === field_5023) {
            const var2: unknown = field_5044.configProvider.getVarType(VarDomainType.CLIENT, arg0.field_1149);
            (
                field_5044.field_1434.method_2603() as (
                    { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                ) & {
                    setVarValue: (arg0: unknown, arg1: number) => void;
                }
            ).setVarValue(var2, arg0.value);
            field_5044.transmissionManager.method_2380(arg0.field_1149);
        } else if (arg0.type === field_5024) {
            const var3: unknown = field_5044.configProvider.getVarType(VarDomainType.CLIENT, arg0.field_1149);
            (
                field_5044.field_1434.method_2603() as (
                    { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                ) & {
                    setVarValue: (arg0: unknown, arg1: number) => void;
                }
            ).setVarValue(var3, arg0.value);
            field_5044.transmissionManager.method_2382(arg0.field_1149);
        } else if (arg0.type === field_5025) {
            const var4 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var4 === null) {
                var1 = false;
            } else {
                var4.method_1548(arg0.value);
            }
        } else if (arg0.type === field_5028) {
            const var5 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var5 === null) {
                var1 = false;
            } else {
                var5.method_1354(arg0.value);
            }
        } else if (arg0.type === field_5029) {
            const var6 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var6 === null) {
                var1 = false;
            } else {
                var6.method_1505(arg0.value);
            }
        } else if (arg0.type === field_5035) {
            const var7 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var7 === null) {
                var1 = false;
            } else {
                var7.method_1551(arg0.value);
            }
        } else if (arg0.type === field_5036) {
            field_5044.field_1995.method_2537(arg0.value, arg0.field_2407, true);
        } else if (arg0.type === field_5026) {
            const var8 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var8 === null) {
                var1 = false;
            } else {
                var8.method_1712(arg0.value);
                if (arg0.field_2407 !== undefined) {
                    var8.method_1711(arg0.field_2407);
                }
                if (arg0.field_2408 !== undefined) {
                    var8.method_1714(arg0.field_2408);
                }
                var8.method_1741(undefined);
            }
        } else if (arg0.type === field_5027) {
            const var9 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var9 === null) {
                var1 = false;
            } else {
                var9.method_1742(arg0.value);
            }
        } else if (arg0.type === field_5030) {
            const var10 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var10 === null) {
                var1 = false;
            } else {
                const var11: number[] = var10.method_1717();
                var11[0] = arg0.value;
                var11[1] = arg0.field_2407;
                var10.method_1719(arg0.field_2408);
                if (var10.method_1550() !== -1) {
                    if (var10.method_1722() > 0) {
                        var10.method_1719((var10.method_1718() * 32) / var10.method_1722());
                    } else if (var10.getDataWidth() > 0) {
                        var10.method_1719((var10.method_1718() * 32) / var10.getDataWidth());
                    }
                }
            }
        } else if (arg0.type === field_5032) {
            const var12 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var12 === null) {
                var1 = false;
            } else {
                const var13 = var12.method_1744();
                var13[0] = arg0.value;
                var13[1] = arg0.field_2407;
                const var14: number[] = var12.method_1717();
                var14[2] = arg0.field_2408;
            }
        } else if (arg0.type === field_5033) {
            const var15 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var15 === null) {
                var1 = false;
            } else {
                var15.setModeX(0);
                var15.setCurrentX(arg0.value);
                var15.setDataX(arg0.value);
                var15.setModeY(0);
                var15.setCurrentY(arg0.field_2407);
                var15.setDataY(arg0.field_2407);
            }
        } else if (arg0.type === field_5031) {
            const var16 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var16 === null) {
                var1 = false;
            } else {
                var16.method_1572(arg0.value);
                var16.method_1574(arg0.field_2407);
            }
        } else if (arg0.type === field_5034) {
            const var17 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var17 === null) {
                var1 = false;
            } else if (var17.method_33() === ComponentType.LAYER) {
                let var18 = arg0.value;
                if (var18 > var17.getScrollHeight() - var17.getCurrentHeight()) {
                    var18 = var17.getScrollHeight() - var17.getCurrentHeight();
                }
                if (var18 < 0) {
                    var18 = 0;
                }
                if (var17.method_1553() !== var18) {
                    var17.method_1763(var18);
                }
            }
        } else if (arg0.type === field_5037) {
            const var19 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var19 === null) {
                var1 = false;
            } else if (var19.method_33() === ComponentType.TEXT) {
                const var20 = arg0.value;
                var19.method_1767(var20);
            }
        } else if (arg0.type === field_5039) {
            const var21 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var21 === null) {
                var1 = false;
            } else if (var21.method_33() === ComponentType.MODEL) {
                const var22 = arg0.value;
                const var23 = arg0.field_2407;
                var21.method_1730(var22, var23);
            }
        } else if (arg0.type === field_5038) {
            const var24 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var24 === null) {
                var1 = false;
            } else if (var24.method_33() === ComponentType.MODEL) {
                const var25 = arg0.value;
                const var26 = arg0.field_2407;
                var24.method_1729(var25, var26);
            }
        } else if (arg0.type === field_5040) {
            const var27 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var27 === null) {
                var1 = false;
            } else if (var27.method_33() === ComponentType.TEXT) {
                const var28 = arg0.value;
                var27.method_1769(var28);
            }
        } else if (arg0.type === field_5042) {
            const var29 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var29 === null) {
                var1 = false;
            } else if (var29.method_33() === ComponentType.TEXT) {
                const var30 = arg0.value;
                var29.method_1780(var30);
            }
        } else if (arg0.type === field_5041) {
            const var31 = field_5044.interfaceManager.method_1925().getStaticComponent(arg0.field_1149) as {
                // 858 obf: bootstrap._hod
                method_1548: (arg0: number) => void;

                // 858 obf: bootstrap._hlq
                method_1354: (arg0: number) => void;

                // 858 obf: bootstrap._hlb
                method_1505: (arg0: number) => void;

                // 858 obf: bootstrap._hoi
                method_1551: (arg0: number) => void;

                // 858 obf: bootstrap._vtr
                method_1712: (arg0: number) => void;

                // 858 obf: bootstrap._vtq
                method_1711: (arg0: number) => void;

                // 858 obf: bootstrap._vtu
                method_1714: (arg0: number) => void;

                // 858 obf: bootstrap._vvi
                method_1741: (arg0: number | undefined) => void;

                // 858 obf: bootstrap._vvk
                method_1742: (arg0: number) => void;

                // 858 obf: bootstrap._vtz
                method_1717: () => number[];

                // 858 obf: bootstrap._vub
                method_1719: (arg0: number) => void;

                // 858 obf: bootstrap._hog
                method_1550: () => number;

                // 858 obf: bootstrap._vue
                method_1722: () => number;

                // 858 obf: bootstrap._vua
                method_1718: () => number;

                // 858 obf: bootstrap._hkb
                getDataWidth: () => number;

                // 858 obf: bootstrap._vvn
                method_1744: () => number[];

                // 858 obf: bootstrap._hjl
                setModeX: (arg0: number) => void;

                // 858 obf: bootstrap._hkp
                setCurrentX: (arg0: number) => void;

                // 858 obf: bootstrap._hjw
                setDataX: (arg0: number) => void;

                // 858 obf: bootstrap._hjo
                setModeY: (arg0: number) => void;

                // 858 obf: bootstrap._hkt
                setCurrentY: (arg0: number) => void;

                // 858 obf: bootstrap._hjz
                setDataY: (arg0: number) => void;

                // 858 obf: bootstrap._kdo
                method_1572: (arg0: number) => void;

                // 858 obf: bootstrap._kds
                method_1574: (arg0: number) => void;

                // 858 obf: bootstrap._xu
                method_33: () => number;

                // 858 obf: bootstrap._kmh
                getScrollHeight: () => number;

                // 858 obf: bootstrap._hky
                getCurrentHeight: () => number;

                // 858 obf: bootstrap._hom
                method_1553: () => number;

                // 858 obf: bootstrap._kme
                method_1763: (arg0: number) => void;

                // 858 obf: bootstrap._muf
                method_1767: (arg0: number) => void;

                // 858 obf: bootstrap._vuq
                method_1730: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._vup
                method_1729: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._mui
                method_1769: (arg0: number) => void;

                // 858 obf: bootstrap._muw
                method_1780: (arg0: number) => void;

                // 858 obf: bootstrap._kdm
                method_1571: (arg0: number) => void;
            };
            if (var31 === null) {
                var1 = false;
            } else {
                const var32 = arg0.value;
                var31.method_1571(var32);
            }
        }
    }
    if (var1) {
        if (arg0.field_2409) {
            (field_5049.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5049.unlink)(arg0);
            arg0.field_2409 = false;
        }
        if (arg0.field_2410) {
            (field_5048.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5048.unlink)(arg0);
            arg0.field_2410 = false;
        }
        field_5050[arg0.type][arg0.field_1149] = undefined;
    }
};
// 858 obf: bootstrap.bwe.C
let field_5051 = false;

// 858 obf: bootstrap.bwe.k
const method_4115 = (arg0: number, arg1: number) => {
    field_5051 = false;
    let var1 = field_5050[arg0][arg1];
    if (var1 === undefined) {
        var1 = new DelayedStateChangeBInstanceImpl(arg0, arg1);
        field_5050[arg0][arg1] = var1;
        field_5051 = true;
    }
    return var1;
};
// 858 obf: bootstrap.bwe.b
class DelayedStateChangeBInstanceImpl {
    // 858 obf: bootstrap.bwe.b.type
    type: number;
    // 858 obf: bootstrap.bwe.b._jlg
    readonly field_1149: number;
    // 858 obf: bootstrap.bwe.b._lmh
    field_2409: boolean;
    // 858 obf: bootstrap.bwe.b._lmi
    field_2410: boolean;
    // 858 obf: bootstrap.bwe.b.setTime
    setTime: number | undefined;
    // 858 obf: bootstrap.bwe.b._lmk
    field_631: boolean;

    // 858 obf: bootstrap.bwe.b.<init>
    constructor(arg0: number, arg1: number) {
        this.type = arg0;
        this.field_1149 = arg1;
        this.field_2409 = false;
        this.field_2410 = false;
        this.setTime = undefined;
        this.field_631 = false;
    }

    // 858 obf: bootstrap.bwe.b._lmm
    method_2801(): void;
    method_2801(this: DelayedStateChangeBInstance): void {
        this.setTime = Date.now() + field_5043;
        if (this.field_2409) {
            (field_5049.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5049.unlink)(this);
            this.field_2409 = false;
        }
        if (this.field_2410) {
            (field_5048.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5048.unlink)(this);
            this.field_2410 = false;
        }
        (field_5049.addLast as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5049.addLast)(this);
        this.field_2409 = true;
    }

    // 858 obf: bootstrap.bwe.b._lmq
    method_2802(): void;
    method_2802(this: DelayedStateChangeBInstance): void {
        this.field_631 = true;
        if (this.setTime === undefined) {
            if (this.field_2409) {
                (field_5049.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5049.unlink)(this);
                this.field_2409 = false;
            }
            if (this.field_2410) {
                (field_5048.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5048.unlink)(this);
                this.field_2410 = false;
            }
            (field_5048.addLast as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5048.addLast)(this);
            this.field_2410 = true;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.bwe.aa
// 858 obf: bootstrap.bwe
export class DelayedStateChange {
    private constructor() {}

    // 858 obf: bootstrap.bwe._lmb
    static getVerifyID(): number {
        return field_5045;
    }

    // 858 obf: bootstrap.bwe._lmd
    static incrementVerifyID(): void {
        field_5045++;
        field_5047 = true;
    }

    // 858 obf: bootstrap.bwe._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () => ServerConnection;
        };
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._bxu
        field_1434: {
            method_2603: () => { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown };
        };
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;
        // 858 obf: bootstrap._cpt
        interfaceManager: typeof InterfaceManager;
        // 858 obf: bootstrap._cox
        field_1995: typeof MinimapOverlay;
    }): void {
        field_5044 = arg0;
        method_4112(undefined, undefined);
    }

    // 858 obf: bootstrap.bwe._cbq
    static changeMainState: (arg0: number | undefined, arg1: number | undefined) => void = method_4112;

    // 858 obf: bootstrap.bwe._rv
    // 858 obf: bootstrap.bwe.L
    static mainLogic(): void {
        for (
            let var1 = field_5048.getFirst() as {
                // 858 obf: bootstrap.setTime
                setTime: number;
                // 858 obf: bootstrap._lmk
                field_631: unknown;
                // 858 obf: bootstrap.type
                type: number;
                // 858 obf: bootstrap._jlg
                field_1149: number;
                // 858 obf: bootstrap.value
                value: number;
                // 858 obf: bootstrap._lmf
                field_2407: number;
                // 858 obf: bootstrap._lmg
                field_2408: number;
                // 858 obf: bootstrap._lmh
                field_2409: boolean;
                // 858 obf: bootstrap._lmi
                field_2410: boolean;
            };
            var1 !== null;
            var1 = field_5048.getNext() as {
                // 858 obf: bootstrap.setTime
                setTime: number;
                // 858 obf: bootstrap._lmk
                field_631: unknown;
                // 858 obf: bootstrap.type
                type: number;
                // 858 obf: bootstrap._jlg
                field_1149: number;
                // 858 obf: bootstrap.value
                value: number;
                // 858 obf: bootstrap._lmf
                field_2407: number;
                // 858 obf: bootstrap._lmg
                field_2408: number;
                // 858 obf: bootstrap._lmh
                field_2409: boolean;
                // 858 obf: bootstrap._lmi
                field_2410: boolean;
            }
        ) {
            method_4113(var1);
        }
        const var2 = Date.now();
        for (
            let var3 = field_5049.getFirst() as {
                // 858 obf: bootstrap.setTime
                setTime: number;
                // 858 obf: bootstrap._lmk
                field_631: unknown;
                // 858 obf: bootstrap.type
                type: number;
                // 858 obf: bootstrap._jlg
                field_1149: number;
                // 858 obf: bootstrap.value
                value: number;
                // 858 obf: bootstrap._lmf
                field_2407: number;
                // 858 obf: bootstrap._lmg
                field_2408: number;
                // 858 obf: bootstrap._lmh
                field_2409: boolean;
                // 858 obf: bootstrap._lmi
                field_2410: boolean;
            };
            var3 !== null;
            var3 = field_5049.getNext() as {
                // 858 obf: bootstrap.setTime
                setTime: number;
                // 858 obf: bootstrap._lmk
                field_631: unknown;
                // 858 obf: bootstrap.type
                type: number;
                // 858 obf: bootstrap._jlg
                field_1149: number;
                // 858 obf: bootstrap.value
                value: number;
                // 858 obf: bootstrap._lmf
                field_2407: number;
                // 858 obf: bootstrap._lmg
                field_2408: number;
                // 858 obf: bootstrap._lmh
                field_2409: boolean;
                // 858 obf: bootstrap._lmi
                field_2410: boolean;
            }
        ) {
            if (var3.setTime <= var2) {
                method_4113(var3);
            }
        }
        if (field_5047) {
            const var4 = field_5044.connectionManager.getConnection();
            if (var4 !== undefined) {
                const var5 = var4.createGameMessage(ClientProt.TRANSMITVAR_VERIFYID);
                var5.packet.p4(field_5045);
                var4.sendClientMessage(var5);
                field_5047 = false;
            }
        }
    }

    // 858 obf: bootstrap.bwe._lms
    // 858 obf: bootstrap.bwe.U
    static method_2576(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_4115(field_5023, arg1.getID()) as ReturnType<typeof method_4115> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe._lmt
    // 858 obf: bootstrap.bwe.T
    static method_2784(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gx
            getBaseVar: () => unknown;

            // 858 obf: bootstrap._hd
            setVarbitValue: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg2: unknown
    ): void {
        const var1 = method_4115(field_5023, (arg1.getBaseVar() as { getID: () => number }).getID()) as ReturnType<typeof method_4115> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2802();
            if (field_5051) {
                var1.value = (
                    field_5044.field_1434.method_2603() as (
                        { setVarValue: (arg0: unknown, arg1: number) => void } | { getVarValue: (arg0: unknown) => unknown }
                    ) & {
                        getVarValue: (arg0: unknown) => unknown;
                    }
                ).getVarValue(arg1.getBaseVar());
            }
            var1.value = arg1.setVarbitValue(var1.value, arg2);
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe._lmv
    // 858 obf: bootstrap.bwe.S
    static method_2577(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_4115(field_5024, arg1.getID()) as ReturnType<typeof method_4115> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe._lmw
    // 858 obf: bootstrap.bwe.R
    static method_1808(arg0: boolean, arg1: number, arg2: string): void {
        const var1 = method_4115(field_5025, arg1) as ReturnType<typeof method_4115> & {
            value: string;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe._lmx
    // 858 obf: bootstrap.bwe.Q
    static method_1800(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4115(field_5028, arg1) as ReturnType<typeof method_4115> & {
            value: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe._lmz
    // 858 obf: bootstrap.bwe.P
    static method_1799(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4115(field_5029, arg1) as ReturnType<typeof method_4115> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe._lnb
    static method_1804(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4115(field_5035, arg1) as ReturnType<typeof method_4115> & {
            value: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe._lnc
    static method_2538(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4115(field_5036, 0) as ReturnType<typeof method_4115> & {
            value: number;
            field_2407: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg1;
            var1.field_2407 = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.K
    // 858 obf: bootstrap.bwe._lne
    static method_1805(arg0: boolean, arg1: number, arg2: number, arg3: unknown, arg4: number): void {
        const var1 = method_4115(field_5026, arg1) as ReturnType<typeof method_4115> & {
            value: unknown;
            field_2407: number;
            field_2408: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg3;
            var1.field_2407 = arg2;
            var1.field_2408 = arg4;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.J
    // 858 obf: bootstrap.bwe._lng
    static setComponentScrollPos(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4115(field_5034, arg1) as ReturnType<typeof method_4115> & {
            value: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.I
    // 858 obf: bootstrap.bwe._lnh
    static method_1810(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4115(field_5027, arg1) as ReturnType<typeof method_4115> & {
            value: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.H
    // 858 obf: bootstrap.bwe._lnj
    static method_1802(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_4115(field_5030, arg1) as ReturnType<typeof method_4115> & {
            value: unknown;
            field_2407: unknown;
            field_2408: unknown;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
            var1.field_2407 = arg3;
            var1.field_2408 = arg4;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.G
    // 858 obf: bootstrap.bwe._lnk
    static method_1803(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_4115(field_5032, arg1) as ReturnType<typeof method_4115> & {
            value: unknown;
            field_2407: unknown;
            field_2408: unknown;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
            var1.field_2407 = arg3;
            var1.field_2408 = arg4;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.F
    // 858 obf: bootstrap.bwe._lnm
    static setComponentPosition(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_4115(field_5033, arg1) as ReturnType<typeof method_4115> & {
            value: number;
            field_2407: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
            var1.field_2407 = arg3;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.D
    // 858 obf: bootstrap.bwe._lnq
    static method_1801(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_4115(field_5031, arg1) as ReturnType<typeof method_4115> & {
            value: number;
            field_2407: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
            var1.field_2407 = arg3;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.B
    // 858 obf: bootstrap.bwe._lnr
    static method_1809(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4115(field_5037, arg1) as ReturnType<typeof method_4115> & {
            value: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.A
    // 858 obf: bootstrap.bwe._lnt
    static method_1798(arg0: unknown, arg1: number, arg2: unknown): void {
        const var1 = method_4115(field_5040, arg1) as ReturnType<typeof method_4115> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.x
    // 858 obf: bootstrap.bwe._lnu
    static method_1797(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_4115(field_5039, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_4115> & {
            value: number;
            field_2407: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg3;
            var1.field_2407 = arg4;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.u
    // 858 obf: bootstrap.bwe._lnv
    static method_1796(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_4115(field_5038, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_4115> & {
            value: number;
            field_2407: number;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg3;
            var1.field_2407 = arg4;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.t
    // 858 obf: bootstrap.bwe._lnw
    static method_1806(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4115(field_5042, arg1) as ReturnType<typeof method_4115> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }

    // 858 obf: bootstrap.bwe.s
    // 858 obf: bootstrap.bwe._lny
    static method_1807(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4115(field_5041, arg1) as ReturnType<typeof method_4115> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2802();
            var1.value = arg2;
        } else {
            var1.method_2801();
        }
    }
}
