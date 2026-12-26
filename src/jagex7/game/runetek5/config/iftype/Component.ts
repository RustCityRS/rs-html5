import type { Packet } from '../../../../bytepacking/Packet';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { HookProperties } from './componentproperties/HookProperties';
import { ServerActiveProperties } from './componentproperties/ServerActiveProperties';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';

// 858 obf: bootstrap.bwb

// 858 obf: bootstrap.bwb
export interface Component {
    // 858 obf: bootstrap.bwb._hgl
    method_1495(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 858 obf: bootstrap.bwb._hgn
    method_1496(): void;

    // 858 obf: bootstrap.bwb._hgp
    method_1497(): unknown;

    // 858 obf: bootstrap.bwb._hgr
    method_1498(): void;

    // 858 obf: bootstrap.bwb._hja
    getInterfaceID(): number;

    // 858 obf: bootstrap.bwb._hjc
    getParentLayerID(): number;

    // 858 obf: bootstrap.bwb._hjd
    getParentLayer$0(): number;

    // 858 obf: bootstrap.bwb._hje
    getStaticID(): number;

    // 858 obf: bootstrap.bwb._hjf
    getLayerID(): number;

    // 858 obf: bootstrap.bwb._hjg
    getCombinedID(): number;

    // 858 obf: bootstrap.bwb._gek
    method_1499(): number;

    // 858 obf: bootstrap.bwb._xu
    method_33(): unknown;

    // 858 obf: bootstrap.bwb._hjh
    getClientCode(): number;

    // 858 obf: bootstrap.bwb._mz
    method_86(): unknown;

    // 858 obf: bootstrap.bwb._hji
    method_1500(): number;

    // 858 obf: bootstrap.bwb._hjj
    getModeX(): number;

    // 858 obf: bootstrap.bwb._hjl
    setModeX(arg0: number): void;

    // 858 obf: bootstrap.bwb._hjm
    getModeY(): number;

    // 858 obf: bootstrap.bwb._hjo
    setModeY(arg0: number): void;

    // 858 obf: bootstrap.bwb._hjp
    getModeWidth(): number;

    // 858 obf: bootstrap.bwb._hjr
    setModeWidth(arg0: number): void;

    // 858 obf: bootstrap.bwb._hjs
    getModeHeight(): number;

    // 858 obf: bootstrap.bwb._hjt
    setModeHeight(arg0: number): void;

    // 858 obf: bootstrap.bwb._hju
    getDataX(): number;

    // 858 obf: bootstrap.bwb._hjw
    setDataX(arg0: number): void;

    // 858 obf: bootstrap.bwb._hjy
    getDataY(): number;

    // 858 obf: bootstrap.bwb._hjz
    setDataY(arg0: number): void;

    // 858 obf: bootstrap.bwb._hkb
    getDataWidth(): number;

    // 858 obf: bootstrap.bwb._hkd
    setDataWidth(arg0: number): void;

    // 858 obf: bootstrap.bwb._hkf
    getDataHeight(): number;

    // 858 obf: bootstrap.bwb._hkg
    setDataHeight(arg0: number): void;

    // 858 obf: bootstrap.bwb._hki
    method_1501(): number;

    // 858 obf: bootstrap.bwb._hkk
    method_1502(arg0: number): void;

    // 858 obf: bootstrap.bwb._hkl
    method_1503(): number;

    // 858 obf: bootstrap.bwb._hkn
    method_1504(arg0: number): void;

    // 858 obf: bootstrap.bwb._hko
    getCurrentX(): number;

    // 858 obf: bootstrap.bwb._hkp
    setCurrentX(arg0: number): void;

    // 858 obf: bootstrap.bwb._hkr
    getCurrentY(): number;

    // 858 obf: bootstrap.bwb._hkt
    setCurrentY(arg0: number): void;

    // 858 obf: bootstrap.bwb._hku
    getCurrentWidth(): number;

    // 858 obf: bootstrap.bwb._hkw
    setCurrentWidth(arg0: number): void;

    // 858 obf: bootstrap.bwb._hky
    getCurrentHeight(): number;

    // 858 obf: bootstrap.bwb._hla
    setCurrentHeight(arg0: number): void;

    // 858 obf: bootstrap.bwb._cal
    isHidden(): boolean;

    // 858 obf: bootstrap.bwb._hlb
    method_1505(arg0: boolean): void;

    // 858 obf: bootstrap.bwb._hlc
    method_1506(): number;

    // 858 obf: bootstrap.bwb._hld
    method_1507(arg0: number): void;

    // 858 obf: bootstrap.bwb._hle
    method_1508(): number;

    // 858 obf: bootstrap.bwb._hlg
    method_1509(arg0: number): void;

    // 858 obf: bootstrap.bwb._hli
    method_1510(): number;

    // 858 obf: bootstrap.bwb._hlk
    method_1511(arg0: number): void;

    // 858 obf: bootstrap.bwb._hlm
    method_1512(): boolean;

    // 858 obf: bootstrap.bwb._hlo
    method_1513(arg0: boolean): void;

    // 858 obf: bootstrap.bwb._eti
    getRGB(): number;

    // 858 obf: bootstrap.bwb._bco
    getRGBA(): number;

    // 858 obf: bootstrap.bwb._hlq
    method_1354(arg0: number): void;

    // 858 obf: bootstrap.bwb._hls
    getAlpha(): number;

    // 858 obf: bootstrap.bwb._hlu
    method_1514(arg0: number): void;

    // 858 obf: bootstrap.bwb._hlw
    method_1515(): ServerActiveProperties | undefined;

    // 858 obf: bootstrap.bwb._hly
    opKeyEnabled(): boolean;

    // 858 obf: bootstrap.bwb._hlz
    method_1516(): ServerKeyProperties | undefined;

    // 858 obf: bootstrap.bwb._hma
    method_1517(arg0: ServerKeyProperties | undefined): void;

    // 858 obf: bootstrap.bwb._hmb
    method_1518(): string;

    // 858 obf: bootstrap.bwb._hmd
    method_1519(arg0: string): void;

    // 858 obf: bootstrap.bwb._hme
    method_1520(arg0: number): string | null;

    // 858 obf: bootstrap.bwb._hmf
    method_1521(arg0: number, arg1: string): void;

    // 858 obf: bootstrap.bwb._hmh
    method_1522(): void;

    // 858 obf: bootstrap.bwb._hmi
    method_1523(): string | null;

    // 858 obf: bootstrap.bwb._hmk
    method_1524(arg0: string): void;

    // 858 obf: bootstrap.bwb._hmm
    method_1525(arg0: number): number;

    // 858 obf: bootstrap.bwb._hmo
    method_1526(arg0: number, arg1: number): void;

    // 858 obf: bootstrap.bwb._hmq
    method_1527(): number;

    // 858 obf: bootstrap.bwb._hms
    method_1528(arg0: number): void;

    // 858 obf: bootstrap.bwb._hmt
    method_1529(): unknown;

    // 858 obf: bootstrap.bwb._hmu
    method_1530(arg0: unknown): void;

    // 858 obf: bootstrap.bwb._hmw
    method_1531(): number;

    // 858 obf: bootstrap.bwb._hmy
    method_1532(arg0: number): void;

    // 858 obf: bootstrap.bwb._hna
    method_1533(): number;

    // 858 obf: bootstrap.bwb._hnc
    method_1534(arg0: number): void;

    // 858 obf: bootstrap.bwb._hne
    method_1535(): number;

    // 858 obf: bootstrap.bwb._hng
    method_1536(arg0: number): void;

    // 858 obf: bootstrap.bwb._hnh
    method_1537(): string;

    // 858 obf: bootstrap.bwb._hnj
    method_1538(arg0: string): void;

    // 858 obf: bootstrap.bwb._hnk
    method_1539(): boolean;

    // 858 obf: bootstrap.bwb._hnl
    getHooks(): HookProperties | undefined;

    // 858 obf: bootstrap.bwb._hnm
    method_1540(arg0: HookProperties | undefined): void;

    // 858 obf: bootstrap.bwb._hnn
    method_1541(): unknown;

    // 858 obf: bootstrap.bwb._hnp
    method_1542(): unknown;

    // 858 obf: bootstrap.bwb._hnq
    method_1543(arg0: unknown, arg1: unknown): void;

    // 858 obf: bootstrap.bwb._hns
    method_1544(arg0: Packet, arg1: number, arg2: (arg0: number | string) => void, arg3?: number): void;

    // 858 obf: bootstrap.bwb._hnv
    decodeHook(
        arg0: Packet,
        arg1: (arg0: number | string) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_1527: { isInteger: boolean; isObject: boolean; value: number | string }[]; scriptID: number | string } | null;

    // 858 obf: bootstrap.bwb._hny
    decodeHookTransmitList(arg0: Packet): Int32Array | null;

    // 858 obf: bootstrap.bwb.getParam
    getParam(arg0: number, arg1: string | number): string | number;

    // 858 obf: bootstrap.bwb._hoa
    method_1545(arg0: number, arg1: unknown): void;

    // 858 obf: bootstrap.bwb._hob
    method_1546(arg0: number): void;

    // 858 obf: bootstrap.bwb._hoc
    method_1547(): void;

    // 858 obf: bootstrap.bwb._hod
    method_1548(arg0?: unknown): void;

    // 858 obf: bootstrap.bwb._hof
    method_1549(): string;

    // 858 obf: bootstrap.bwb._hog
    method_1550(): number;

    // 858 obf: bootstrap.bwb._hoi
    method_1551(): void;

    // 858 obf: bootstrap.bwb._hok
    method_1552(): number;

    // 858 obf: bootstrap.bwb._hom
    method_1553(): number;

    // 858 obf: bootstrap.bwb._hoo
    isClipped(
        arg0: {
            // 858 obf: bootstrap._bg
            field_33: { isClipped: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown;

    // 858 obf: bootstrap.bwb._dyi
    drawComponent(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void;

    // 858 obf: bootstrap.bwb._bw
    method_1463(): boolean;

    // 858 obf: bootstrap.bwb._hoq
    updateContent(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown,
        arg13?: unknown
    ): void;

    // 858 obf: bootstrap.bwb._iv
    destroy(): void;
    // 858 obf: bootstrap.bwb._ha
    myList: unknown;
    // 858 obf: bootstrap.bwb._hgf
    field_1528: number;
    // 858 obf: bootstrap.bwb._hgh
    parentLayerID: number;
    // 858 obf: bootstrap.bwb.type
    type: unknown;
    // 858 obf: bootstrap.bwb._gdm
    debugname: unknown;
    // 858 obf: bootstrap.bwb._hgi
    layerID: number;
    // 858 obf: bootstrap.bwb._hgk
    staticID: number;
    // 858 obf: bootstrap.bwb._hgt
    clientcode: number;
    // 858 obf: bootstrap.bwb.params
    params: Record<number, string | number | undefined> | null;
    // 858 obf: bootstrap.bwb._hgu
    field_1529: number;
    // 858 obf: bootstrap.bwb._hgw
    modeX: number;
    // 858 obf: bootstrap.bwb._hgy
    modeY: number;
    // 858 obf: bootstrap.bwb._hha
    modeWidth: number;
    // 858 obf: bootstrap.bwb._hhc
    modeHeight: number;
    // 858 obf: bootstrap.bwb._hhd
    dataX: number;
    // 858 obf: bootstrap.bwb._hhe
    dataY: number;
    // 858 obf: bootstrap.bwb._hhf
    dataWidth: number;
    // 858 obf: bootstrap.bwb._hhg
    dataHeight: number;
    // 858 obf: bootstrap.bwb._hhi
    field_1530: number;
    // 858 obf: bootstrap.bwb._hhk
    field_1531: number;
    // 858 obf: bootstrap.bwb._hhl
    currentX: number;
    // 858 obf: bootstrap.bwb._hhm
    currentY: number;
    // 858 obf: bootstrap.bwb._hhn
    currentWidth: number;
    // 858 obf: bootstrap.bwb._hhp
    currentHeight: number;
    // 858 obf: bootstrap.bwb._dtz
    hidden: boolean;
    // 858 obf: bootstrap.bwb._hhr
    field_1532: number;
    // 858 obf: bootstrap.bwb._hht
    field_1533: number;
    // 858 obf: bootstrap.bwb._hhv
    field_1534: number;
    // 858 obf: bootstrap.bwb._hhw
    clickthrough: boolean;
    // 858 obf: bootstrap.bwb._hhx
    field_1344: number;
    // 858 obf: bootstrap.bwb.alpha
    alpha: number;
    // 858 obf: bootstrap.bwb._hhy
    field_1535: ServerActiveProperties | undefined;
    // 858 obf: bootstrap.bwb._hia
    field_1536: ServerKeyProperties | undefined;
    // 858 obf: bootstrap.bwb._hic
    field_1537: string;
    // 858 obf: bootstrap.bwb._hie
    field_1538: string[] | null;
    // 858 obf: bootstrap.bwb._hig
    field_1539: string | null;
    // 858 obf: bootstrap.bwb._hii
    field_1540: Int32Array | null;
    // 858 obf: bootstrap.bwb._hik
    field_1541: number;
    // 858 obf: bootstrap.bwb._hil
    field_1542: unknown;
    // 858 obf: bootstrap.bwb._him
    field_1543: number;
    // 858 obf: bootstrap.bwb._hio
    field_1544: number;
    // 858 obf: bootstrap.bwb._hiq
    dragRenderBehaviour: number;
    // 858 obf: bootstrap.bwb._his
    field_1545: boolean;
    // 858 obf: bootstrap.bwb._hit
    field_1546: string;
    // 858 obf: bootstrap.bwb._hiv
    hooks: HookProperties | undefined;
    // 858 obf: bootstrap.bwb._hiw
    field_1547: unknown;
    // 858 obf: bootstrap.bwb._hiy
    field_1548: unknown;
    // 858 obf: bootstrap.bwb._hnu
    field_1549: number;
}

// 858 obf: bootstrap.bwb

// 858 obf: bootstrap.bwb.b
let field_3818 = false;
// 858 obf: bootstrap.bwb.a
const field_3819 = new ServerActiveProperties({
    // 858 obf: bootstrap.bwb._faz
    eventField: 0,
    // 858 obf: bootstrap.bwb._fba
    field_1526: 0
});

// 858 obf: bootstrap.bwb.<init>
// 858 obf: bootstrap.bwb
export const Component = function ComponentInitializer(
    this: Component,
    arg0: unknown,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: number,
    arg7: Packet,
    arg8: unknown,
    arg9: (arg0: number | string) => void,
    arg10: number
): void {
    this.method_1498();
    this.myList = arg0;
    if (arg1 !== undefined && arg2 !== undefined && arg6 !== undefined && arg5 !== undefined && arg7 !== undefined) {
        this.field_1528 = arg1;
        this.parentLayerID = arg2;
        this.type = arg5;
        this.debugname = arg8;
        this.method_1544(arg7, arg6, arg9, arg10);
    } else if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined) {
        this.field_1528 = arg1;
        this.parentLayerID = arg2;
        this.layerID = arg3;
        this.staticID = arg4;
        this.type = arg5;
    } else {
        throw new Error('1105 ');
    }
} as {
    // 858 obf: bootstrap.bwb.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: (arg0: number | string) => void,
        arg10: number
    ): Component;

    // 858 obf: bootstrap.bwb.<init>
    (
        this: Component,
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: (arg0: number | string) => void,
        arg10: number
    ): void;
    // 858 obf: bootstrap.bwb.prototype
    prototype: Pick<
        Component,
        | 'method_1495'
        | 'method_1496'
        | 'method_1497'
        | 'method_1498'
        | 'getInterfaceID'
        | 'getParentLayerID'
        | 'getParentLayer$0'
        | 'getStaticID'
        | 'getLayerID'
        | 'getCombinedID'
        | 'method_1499'
        | 'method_33'
        | 'getClientCode'
        | 'method_86'
        | 'method_1500'
        | 'getModeX'
        | 'setModeX'
        | 'getModeY'
        | 'setModeY'
        | 'getModeWidth'
        | 'setModeWidth'
        | 'getModeHeight'
        | 'setModeHeight'
        | 'getDataX'
        | 'setDataX'
        | 'getDataY'
        | 'setDataY'
        | 'getDataWidth'
        | 'setDataWidth'
        | 'getDataHeight'
        | 'setDataHeight'
        | 'method_1501'
        | 'method_1502'
        | 'method_1503'
        | 'method_1504'
        | 'getCurrentX'
        | 'setCurrentX'
        | 'getCurrentY'
        | 'setCurrentY'
        | 'getCurrentWidth'
        | 'setCurrentWidth'
        | 'getCurrentHeight'
        | 'setCurrentHeight'
        | 'isHidden'
        | 'method_1505'
        | 'method_1506'
        | 'method_1507'
        | 'method_1508'
        | 'method_1509'
        | 'method_1510'
        | 'method_1511'
        | 'method_1512'
        | 'method_1513'
        | 'getRGB'
        | 'getRGBA'
        | 'method_1354'
        | 'getAlpha'
        | 'method_1514'
        | 'method_1515'
        | 'opKeyEnabled'
        | 'method_1516'
        | 'method_1517'
        | 'method_1518'
        | 'method_1519'
        | 'method_1520'
        | 'method_1521'
        | 'method_1522'
        | 'method_1523'
        | 'method_1524'
        | 'method_1525'
        | 'method_1526'
        | 'method_1527'
        | 'method_1528'
        | 'method_1529'
        | 'method_1530'
        | 'method_1531'
        | 'method_1532'
        | 'method_1533'
        | 'method_1534'
        | 'method_1535'
        | 'method_1536'
        | 'method_1537'
        | 'method_1538'
        | 'method_1539'
        | 'getHooks'
        | 'method_1540'
        | 'method_1541'
        | 'method_1542'
        | 'method_1543'
        | 'method_1544'
        | 'decodeHook'
        | 'decodeHookTransmitList'
        | 'getParam'
        | 'method_1545'
        | 'method_1546'
        | 'method_1547'
        | 'method_1548'
        | 'method_1549'
        | 'method_1550'
        | 'method_1551'
        | 'method_1552'
        | 'method_1553'
        | 'isClipped'
        | 'drawComponent'
        | 'method_1463'
        | 'updateContent'
        | 'destroy'
    >;
};
// 858 obf: bootstrap.bwb
class ComponentMethods {
    // 858 obf: bootstrap.bwb._hgl
    method_1495(this: Component, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.myList = arg0;
        this.field_1528 = arg1;
        this.parentLayerID = arg2;
        this.layerID = arg3;
        this.staticID = arg4;
    }

    // 858 obf: bootstrap.bwb._hgn
    method_1496(this: Component): void {
        this.myList = undefined;
        this.field_1528 = -1;
        this.parentLayerID = -1;
        this.layerID = -1;
        this.staticID = -1;
        this.method_1498();
    }

    // 858 obf: bootstrap.bwb._hgp
    method_1497(this: Component): unknown {
        return this.myList;
    }

    // 858 obf: bootstrap.bwb._hgr
    method_1498(this: Component): void {
        this.myList = undefined;
        this.field_1528 = -1;
        this.parentLayerID = -1;
        this.staticID = -1;
        this.layerID = -1;
        this.clientcode = 0;
        this.params = null;
        this.debugname = null;
        this.field_1529 = 0;
        this.modeX = 0;
        this.modeY = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.dataX = 0;
        this.dataY = 0;
        this.dataWidth = 0;
        this.dataHeight = 0;
        this.field_1530 = 1;
        this.field_1531 = 1;
        this.currentX = 0;
        this.currentY = 0;
        this.currentWidth = 0;
        this.currentHeight = 0;
        this.hidden = false;
        this.field_1532 = -1;
        this.field_1533 = -1;
        this.field_1534 = -1;
        this.clickthrough = false;
        this.field_1344 = 0;
        this.alpha = 255;
        this.field_1535 = undefined;
        this.field_1536 = undefined;
        this.field_1537 = '';
        this.field_1538 = null;
        this.field_1539 = null;
        this.field_1540 = null;
        this.field_1541 = -1;
        this.field_1542 = null;
        this.field_1543 = 0;
        this.field_1544 = 0;
        this.dragRenderBehaviour = DragRenderBehaviour.field_1522;
        this.field_1545 = false;
        this.field_1546 = '';
        this.hooks = undefined;
        this.field_1547 = undefined;
        this.field_1548 = undefined;
    }

    // 858 obf: bootstrap.bwb._hja
    getInterfaceID(this: Component): number {
        return this.field_1528;
    }

    // 858 obf: bootstrap.bwb._hjc
    getParentLayerID(this: Component): number {
        return this.parentLayerID;
    }

    // 858 obf: bootstrap.bwb._hjd
    getParentLayer$0(this: Component): number {
        return (this.field_1528 << 16) | this.parentLayerID;
    }

    // 858 obf: bootstrap.bwb._hje
    getStaticID(this: Component): number {
        return this.staticID;
    }

    // 858 obf: bootstrap.bwb._hjf
    getLayerID(this: Component): number {
        return this.layerID;
    }

    // 858 obf: bootstrap.bwb._hjg
    getCombinedID(this: Component): number {
        return (this.field_1528 << 16) | this.layerID;
    }

    // 858 obf: bootstrap.bwb._gek
    method_1499(this: Component): number {
        return this.getParentLayer$0() + (this.staticID + 1) * Math.pow(2, 32);
    }

    // 858 obf: bootstrap.bwb._xu
    method_33(this: Component): unknown {
        return this.type;
    }

    // 858 obf: bootstrap.bwb._hjh
    getClientCode(this: Component): number {
        return this.clientcode;
    }

    // 858 obf: bootstrap.bwb._mz
    method_86(this: Component): unknown {
        return this.debugname;
    }

    // 858 obf: bootstrap.bwb._hji
    method_1500(this: Component): number {
        return this.field_1529;
    }

    // 858 obf: bootstrap.bwb._hjj
    getModeX(this: Component): number {
        return this.modeX;
    }

    // 858 obf: bootstrap.bwb._hjl
    setModeX(this: Component, arg0: number): void {
        this.modeX = arg0;
    }

    // 858 obf: bootstrap.bwb._hjm
    getModeY(this: Component): number {
        return this.modeY;
    }

    // 858 obf: bootstrap.bwb._hjo
    setModeY(this: Component, arg0: number): void {
        this.modeY = arg0;
    }

    // 858 obf: bootstrap.bwb._hjp
    getModeWidth(this: Component): number {
        return this.modeWidth;
    }

    // 858 obf: bootstrap.bwb._hjr
    setModeWidth(this: Component, arg0: number): void {
        this.modeWidth = arg0;
    }

    // 858 obf: bootstrap.bwb._hjs
    getModeHeight(this: Component): number {
        return this.modeHeight;
    }

    // 858 obf: bootstrap.bwb._hjt
    setModeHeight(this: Component, arg0: number): void {
        this.modeHeight = arg0;
    }

    // 858 obf: bootstrap.bwb._hju
    getDataX(this: Component): number {
        return this.dataX;
    }

    // 858 obf: bootstrap.bwb._hjw
    setDataX(this: Component, arg0: number): void {
        this.dataX = arg0;
    }

    // 858 obf: bootstrap.bwb._hjy
    getDataY(this: Component): number {
        return this.dataY;
    }

    // 858 obf: bootstrap.bwb._hjz
    setDataY(this: Component, arg0: number): void {
        this.dataY = arg0;
    }

    // 858 obf: bootstrap.bwb._hkb
    getDataWidth(this: Component): number {
        return this.dataWidth;
    }

    // 858 obf: bootstrap.bwb._hkd
    setDataWidth(this: Component, arg0: number): void {
        this.dataWidth = arg0;
    }

    // 858 obf: bootstrap.bwb._hkf
    getDataHeight(this: Component): number {
        return this.dataHeight;
    }

    // 858 obf: bootstrap.bwb._hkg
    setDataHeight(this: Component, arg0: number): void {
        this.dataHeight = arg0;
    }

    // 858 obf: bootstrap.bwb._hki
    method_1501(this: Component): number {
        return this.field_1530;
    }

    // 858 obf: bootstrap.bwb._hkk
    method_1502(this: Component, arg0: number): void {
        this.field_1530 = arg0;
    }

    // 858 obf: bootstrap.bwb._hkl
    method_1503(this: Component): number {
        return this.field_1531;
    }

    // 858 obf: bootstrap.bwb._hkn
    method_1504(this: Component, arg0: number): void {
        this.field_1531 = arg0;
    }

    // 858 obf: bootstrap.bwb._hko
    getCurrentX(this: Component): number {
        return this.currentX;
    }

    // 858 obf: bootstrap.bwb._hkp
    setCurrentX(this: Component, arg0: number): void {
        this.currentX = Math.floor(arg0);
    }

    // 858 obf: bootstrap.bwb._hkr
    getCurrentY(this: Component): number {
        return this.currentY;
    }

    // 858 obf: bootstrap.bwb._hkt
    setCurrentY(this: Component, arg0: number): void {
        this.currentY = Math.floor(arg0);
    }

    // 858 obf: bootstrap.bwb._hku
    getCurrentWidth(this: Component): number {
        return this.currentWidth;
    }

    // 858 obf: bootstrap.bwb._hkw
    setCurrentWidth(this: Component, arg0: number): void {
        this.currentWidth = Math.floor(arg0);
    }

    // 858 obf: bootstrap.bwb._hky
    getCurrentHeight(this: Component): number {
        return this.currentHeight;
    }

    // 858 obf: bootstrap.bwb._hla
    setCurrentHeight(this: Component, arg0: number): void {
        this.currentHeight = Math.floor(arg0);
    }

    // 858 obf: bootstrap.bwb._cal
    isHidden(this: Component): boolean {
        return this.hidden;
    }

    // 858 obf: bootstrap.bwb._hlb
    method_1505(this: Component, arg0: boolean): void {
        this.hidden = arg0;
    }

    // 858 obf: bootstrap.bwb._hlc
    method_1506(this: Component): number {
        return this.field_1532;
    }

    // 858 obf: bootstrap.bwb._hld
    method_1507(this: Component, arg0: number): void {
        this.field_1532 = arg0;
    }

    // 858 obf: bootstrap.bwb._hle
    method_1508(this: Component): number {
        return this.field_1533;
    }

    // 858 obf: bootstrap.bwb._hlg
    method_1509(this: Component, arg0: number): void {
        this.field_1533 = arg0;
    }

    // 858 obf: bootstrap.bwb._hli
    method_1510(this: Component): number {
        return this.field_1534;
    }

    // 858 obf: bootstrap.bwb._hlk
    method_1511(this: Component, arg0: number): void {
        this.field_1534 = arg0;
    }

    // 858 obf: bootstrap.bwb._hlm
    method_1512(this: Component): boolean {
        return this.clickthrough;
    }

    // 858 obf: bootstrap.bwb._hlo
    method_1513(this: Component, arg0: boolean): void {
        this.clickthrough = arg0;
    }

    // 858 obf: bootstrap.bwb._eti
    getRGB(this: Component): number {
        return this.field_1344;
    }

    // 858 obf: bootstrap.bwb._bco
    getRGBA(this: Component): number {
        return (this.field_1344 << 8) | this.alpha;
    }

    // 858 obf: bootstrap.bwb._hlq
    method_1354(this: Component, arg0: number): void {
        this.field_1344 = arg0;
    }

    // 858 obf: bootstrap.bwb._hls
    getAlpha(this: Component): number {
        return this.alpha;
    }

    // 858 obf: bootstrap.bwb._hlu
    method_1514(this: Component, arg0: number): void {
        this.alpha = arg0;
    }

    // 858 obf: bootstrap.bwb._hlw
    method_1515(this: Component): ServerActiveProperties | undefined {
        return this.field_1535 ?? field_3819;
    }

    // 858 obf: bootstrap.bwb._hly
    opKeyEnabled(this: Component): boolean {
        return this.field_1536 !== undefined;
    }

    // 858 obf: bootstrap.bwb._hlz
    method_1516(this: Component): ServerKeyProperties | undefined {
        return this.field_1536;
    }

    // 858 obf: bootstrap.bwb._hma
    method_1517(this: Component, arg0: ServerKeyProperties | undefined): void {
        this.field_1536 = arg0;
    }

    // 858 obf: bootstrap.bwb._hmb
    method_1518(this: Component): string {
        return this.field_1537;
    }

    // 858 obf: bootstrap.bwb._hmd
    method_1519(this: Component, arg0: string): void {
        this.field_1537 = arg0;
    }

    // 858 obf: bootstrap.bwb._hme
    method_1520(this: Component, arg0: number): string | null {
        if (this.field_1538 === null || arg0 > this.field_1538.length || this.field_1538[arg0] === undefined || this.field_1538[arg0].trim().length === 0) {
            return null;
        } else {
            return this.field_1538[arg0];
        }
    }

    // 858 obf: bootstrap.bwb._hmf
    method_1521(this: Component, arg0: number, arg1: string): void {
        if (this.field_1538 === null || this.field_1538.length <= arg0) {
            const var1 = new Array<string>(arg0 + 1);
            if (this.field_1538 !== null) {
                for (let var2 = 0; var2 < this.field_1538.length; var2++) {
                    var1[var2] = this.field_1538[var2];
                }
            }
            this.field_1538 = var1;
        }
        this.field_1538[arg0] = arg1;
    }

    // 858 obf: bootstrap.bwb._hmh
    method_1522(this: Component): void {
        this.field_1538 = null;
    }

    // 858 obf: bootstrap.bwb._hmi
    method_1523(this: Component): string | null {
        return this.field_1539;
    }

    // 858 obf: bootstrap.bwb._hmk
    method_1524(this: Component, arg0: string): void {
        this.field_1539 = arg0;
    }

    // 858 obf: bootstrap.bwb._hmm
    method_1525(this: Component, arg0: number): number {
        if (this.field_1540 === null || arg0 > this.field_1540.length || this.field_1540[arg0] === undefined) {
            return -1;
        } else {
            return this.field_1540[arg0];
        }
    }

    // 858 obf: bootstrap.bwb._hmo
    method_1526(this: Component, arg0: number, arg1: number): void {
        if (this.field_1540 === null || this.field_1540.length <= arg0) {
            const var1 = new Int32Array(arg0 + 1);
            if (this.field_1540 !== null) {
                for (let var2 = 0; var2 < this.field_1540.length; var2++) {
                    var1[var2] = this.field_1540[var2];
                }
                for (let var3 = this.field_1540.length; var3 < arg0; ++var3) {
                    var1[var3] = -1;
                }
            }
            this.field_1540 = var1;
        }
        this.field_1540[arg0] = arg1;
    }

    // 858 obf: bootstrap.bwb._hmq
    method_1527(this: Component): number {
        return this.field_1541;
    }

    // 858 obf: bootstrap.bwb._hms
    method_1528(this: Component, arg0: number): void {
        this.field_1541 = arg0;
    }

    // 858 obf: bootstrap.bwb._hmt
    method_1529(this: Component): unknown {
        return this.field_1542;
    }

    // 858 obf: bootstrap.bwb._hmu
    method_1530(this: Component, arg0: unknown): void {
        this.field_1542 = arg0;
    }

    // 858 obf: bootstrap.bwb._hmw
    method_1531(this: Component): number {
        return this.field_1543;
    }

    // 858 obf: bootstrap.bwb._hmy
    method_1532(this: Component, arg0: number): void {
        this.field_1543 = arg0;
    }

    // 858 obf: bootstrap.bwb._hna
    method_1533(this: Component): number {
        return this.field_1544;
    }

    // 858 obf: bootstrap.bwb._hnc
    method_1534(this: Component, arg0: number): void {
        this.field_1544 = arg0;
    }

    // 858 obf: bootstrap.bwb._hne
    method_1535(this: Component): number {
        return this.dragRenderBehaviour;
    }

    // 858 obf: bootstrap.bwb._hng
    method_1536(this: Component, arg0: number): void {
        this.dragRenderBehaviour = arg0;
    }

    // 858 obf: bootstrap.bwb._hnh
    method_1537(this: Component): string {
        return this.field_1546;
    }

    // 858 obf: bootstrap.bwb._hnj
    method_1538(this: Component, arg0: string): void {
        this.field_1546 = arg0;
    }

    // 858 obf: bootstrap.bwb._hnk
    method_1539(this: Component): boolean {
        return this.hooks !== undefined;
    }

    // 858 obf: bootstrap.bwb._hnl
    getHooks(this: Component): HookProperties | undefined {
        return this.hooks;
    }

    // 858 obf: bootstrap.bwb._hnm
    method_1540(this: Component, arg0: HookProperties | undefined): void {
        this.hooks = arg0;
    }

    // 858 obf: bootstrap.bwb._hnn
    method_1541(this: Component): unknown {
        return this.field_1547;
    }

    // 858 obf: bootstrap.bwb._hnp
    method_1542(this: Component): unknown {
        return this.field_1548;
    }

    // 858 obf: bootstrap.bwb._hnq
    method_1543(this: Component, arg0: unknown, arg1: unknown): void {
        this.field_1547 = arg0;
        this.field_1548 = arg1;
    }

    // 858 obf: bootstrap.bwb._hns
    method_1544(this: Component, arg0: Packet, arg1: number, arg2: (arg0: number | string) => void, arg3?: number): void {
        let var1: number;
        let var2: number | string;

        if (arg3 === undefined) {
            this.clientcode = arg0.g2();
        } else {
            this.clientcode = arg3;
        }
        this.dataX = arg0.g2s();
        this.dataY = arg0.g2s();
        this.dataWidth = arg0.g2();
        this.dataHeight = arg0.g2();
        this.modeWidth = arg0.g1s();
        this.modeHeight = arg0.g1s();
        this.modeX = arg0.g1s();
        this.modeY = arg0.g1s();
        this.layerID = arg0.g2();
        if (this.layerID === 65535) {
            this.layerID = -1;
        }
        const var3 = arg0.g1();
        this.hidden = (var3 & 1) !== 0;
        if (arg1 >= 0) {
            this.clickthrough = (var3 & 2) !== 0;
        }
        const var4 = (
            this as Component & { decodeSpecific: (arg0: Packet, arg1: number, arg2: number, arg3: number) => unknown }
        ).decodeSpecific(arg0, arg1, this.modeWidth, this.modeHeight);
        this.field_1344 = (var4 as { field_1344: number }).field_1344;
        this.alpha = (var4 as { alpha: number }).alpha;
        if ((var4 as { clickthrough: unknown }).clickthrough !== undefined) {
            this.clickthrough = (var4 as { clickthrough: boolean }).clickthrough;
        }
        const var5 = arg0.g3();
        let var6 = arg0.g1();
        if (var6 !== 0) {
            let var7 = false;
            const var8 = new ServerKeyProperties();
            const var9 = var8.getOpKey();
            const var10 = var8.getOpKeyModifiers();
            const var11 = var8.getOpKeyRate();
            const var12 = var8.getOpKeyChar();
            while (var6 !== 0) {
                const var13 = (var6 >> 4) - 1;
                var6 = (var6 << 8) | arg0.g1();
                var6 &= 4095;
                if (var6 === 4095) {
                    var6 = -1;
                }
                const var14 = arg0.g1s();
                if (var14 !== 0) {
                    var7 = true;
                }
                const var15 = arg0.g1s();
                var11[var13] = var6;
                var9[var13] = [var14];
                var10[var13] = [var15];
                var6 = arg0.g1();
            }
            if (var7) {
                var8.setOpKeyEnabled(true);
                this.field_1536 = var8;
            }
        }
        this.field_1537 = arg0.gjstr();
        const var16 = arg0.g1();
        const var17 = var16 & 15;
        const var18 = var16 >> 4;
        if (var17 > 0) {
            this.field_1538 = new Array<string>(var17);
            for (let var19 = 0; var19 < var17; var19++) {
                this.field_1538[var19] = arg0.gjstr();
            }
        }
        if (var18 > 0) {
            const var20 = arg0.g1();
            this.field_1540 = new Int32Array(var20 + 1);
            for (let var21 = 0; var21 < this.field_1540.length; var21++) {
                this.field_1540[var21] = -1;
            }
            this.field_1540[var20] = arg0.g2();
        }
        if (var18 > 1) {
            const var22 = arg0.g1();
            this.field_1540![var22] = arg0.g2();
        }
        this.field_1539 = arg0.gjstr();
        if (this.field_1539 === '') {
            this.field_1539 = null;
        }
        this.field_1543 = arg0.g1();
        this.field_1544 = arg0.g1();
        this.dragRenderBehaviour = arg0.g1();
        this.field_1546 = arg0.gjstr();
        const var23 = -1;
        if (((var5 >> 11) & 127) !== 0) {
            this.field_1549 = arg0.g2();
            if (this.field_1549 === 65535) {
                this.field_1549 = -1;
            }
            this.field_1533 = arg0.g2();
            if (this.field_1533 === 65535) {
                this.field_1533 = -1;
            }
            this.field_1534 = arg0.g2();
            if (this.field_1534 === 65535) {
                this.field_1534 = -1;
            }
        }
        if (arg1 >= 0) {
            this.field_1532 = arg0.g2();
            if (this.field_1532 == 65535) {
                this.field_1532 = -1;
            }
        }
        if (var5 !== 0 || var23 !== -1) {
            this.field_1535 = new ServerActiveProperties({
                eventField: var5,
                field_1526: var23
            });
        }
        if (arg1 >= 0) {
            const var24 = arg0.g1();
            for (let var25 = 0; var25 < var24; var25++) {
                var1 = arg0.g3();
                var2 = arg0.g4s();
                this.params![var1] = var2;
            }
            const var26 = arg0.g1();
            for (let var27 = 0; var27 < var26; var27++) {
                var1 = arg0.g3();
                var2 = arg0.gjstr(true);
                this.params![var1] = var2;
            }
        }
        this.hooks = new HookProperties();
        field_3818 = false;
        this.hooks.setOnLoad(this.decodeHook(arg0, arg2, false, false));
        this.hooks.setOnMouseOver(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnMouseLeave(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnTargetLeave(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnTargetEnter(this.decodeHook(arg0, arg2, true, false));
        (
            this.hooks.setOnVarTransmit as ((
                arg0: { field_1527: { isInteger: boolean; isObject: boolean; value: number | string }[]; scriptID: number | string } | null
            ) => void) &
                typeof this.hooks.setOnVarTransmit
        )(this.decodeHook(arg0, arg2, false, true));
        (
            this.hooks.setOnInvTransmit as ((
                arg0: { field_1527: { isInteger: boolean; isObject: boolean; value: number | string }[]; scriptID: number | string } | null
            ) => void) &
                typeof this.hooks.setOnInvTransmit
        )(this.decodeHook(arg0, arg2, false, true));
        (
            this.hooks.setOnStatTransmit as ((
                arg0: { field_1527: { isInteger: boolean; isObject: boolean; value: number | string }[]; scriptID: number | string } | null
            ) => void) &
                typeof this.hooks.setOnStatTransmit
        )(this.decodeHook(arg0, arg2, false, true));
        this.hooks.setOnTimer(this.decodeHook(arg0, arg2, false, false));
        this.hooks.setOnOp(this.decodeHook(arg0, arg2, false, false));
        if (arg1 >= 0) {
            this.hooks.setOnOpt(this.decodeHook(arg0, arg2, false, false));
        }
        this.hooks.setOnMouseRepeat(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnClick(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnClickRepeat(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnRelease(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnHold(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnDrag(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnDragComplete(this.decodeHook(arg0, arg2, true, false));
        this.hooks.setOnScrollWheel(this.decodeHook(arg0, arg2, true, false));
        (
            this.hooks.setOnVarcTransmit as ((
                arg0: { field_1527: { isInteger: boolean; isObject: boolean; value: number | string }[]; scriptID: number | string } | null
            ) => void) &
                typeof this.hooks.setOnVarcTransmit
        )(this.decodeHook(arg0, arg2, false, true));
        (
            this.hooks.setOnVarcStrTransmit as ((
                arg0: { field_1527: { isInteger: boolean; isObject: boolean; value: number | string }[]; scriptID: number | string } | null
            ) => void) &
                typeof this.hooks.setOnVarcStrTransmit
        )(this.decodeHook(arg0, arg2, false, true));
        this.hooks.setOnVarTransmitList(this.decodeHookTransmitList(arg0));
        this.hooks.setOnInvTransmitList(this.decodeHookTransmitList(arg0));
        this.hooks.setOnStatTransmitList(this.decodeHookTransmitList(arg0));
        this.hooks.setOnVarcTransmitList(this.decodeHookTransmitList(arg0));
        this.hooks.setOnVarcStrTransmitList(this.decodeHookTransmitList(arg0));
        if (!field_3818) {
            this.hooks = undefined;
        }
    }

    // 858 obf: bootstrap.bwb._hnv
    decodeHook(
        this: Component,
        arg0: Packet,
        arg1: (arg0: number | string) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_1527: { isInteger: boolean; isObject: boolean; value: number | string }[]; scriptID: number | string } | null {
        let var1: number | string | undefined;

        const var2 = arg0.g1();
        if (var2 === 0) {
            return null;
        }

        const var3 = {
            field_1527: new Array<{ isInteger: boolean; isObject: boolean; value: number | string }>(var2 - 1)
        } as {
            // 858 obf: bootstrap.bwb._hnw
            field_1527: { isInteger: boolean; isObject: boolean; value: number | string }[];
            // 858 obf: bootstrap.bwb.scriptID
            scriptID: number | string;
        };

        for (let var4 = 0; var4 < var2; var4++) {
            const var5 = arg0.g1();

            if (var5 === 0) {
                var1 = arg0.g4s();
            } else if (var5 === 1) {
                var1 = arg0.gjstr();
            }

            if (var4 === 0) {
                var3.scriptID = var1!;
                if (arg1 !== undefined) {
                    arg1(var3.scriptID);
                }
            } else {
                (var3.field_1527[var4 - 1] as
                    | { isInteger: boolean; isObject: boolean; value: number | string }
                    | { isInteger: boolean; isObject: boolean; value: string | number | undefined }) = {
                    isInteger: var5 === 0,
                    isObject: var5 === 1,
                    value: var1
                };
            }
        }
        this.hooks!.method_1464(arg2, arg3);
        field_3818 = true;
        return var3;
    }

    // 858 obf: bootstrap.bwb._hny
    decodeHookTransmitList(arg0: Packet): Int32Array | null {
        const var1 = arg0.g1();
        if (var1 === 0) {
            return null;
        }
        const var2 = new Int32Array(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            var2[var3] = arg0.g4s();
        }
        return var2;
    }

    // 858 obf: bootstrap.bwb.getParam
    getParam(this: Component, arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 858 obf: bootstrap.bwb._hoa
    method_1545(this: Component, arg0: number, arg1: unknown): void {
        if (this.params === null) {
            this.params = {};
        }
        this.params[arg0] = arg1 as string | number | undefined;
    }

    // 858 obf: bootstrap.bwb._hob
    method_1546(this: Component, arg0: number): void {
        if (this.params !== null) {
            this.params[arg0] = undefined;
        }
    }

    // 858 obf: bootstrap.bwb._hoc
    method_1547(this: Component): void {
        this.hooks = undefined;
    }

    // 858 obf: bootstrap.bwb._hod
    method_1548(arg0?: unknown): void {}

    // 858 obf: bootstrap.bwb._hof
    method_1549(): string {
        return '';
    }

    // 858 obf: bootstrap.bwb._hog
    method_1550(): number {
        return -1;
    }

    // 858 obf: bootstrap.bwb._hoi
    method_1551(): void {}

    // 858 obf: bootstrap.bwb._hok
    method_1552(): number {
        return 0;
    }

    // 858 obf: bootstrap.bwb._hom
    method_1553(): number {
        return 0;
    }

    // 858 obf: bootstrap.bwb._hoo
    isClipped(
        this: Component,
        arg0: {
            // 858 obf: bootstrap._bg
            field_33: { isClipped: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown {
        return arg0.field_33.isClipped(arg1, arg2, arg1 + this.getCurrentWidth(), arg2 + this.getCurrentHeight());
    }

    // 858 obf: bootstrap.bwb._dyi
    drawComponent(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {}

    // 858 obf: bootstrap.bwb._bw
    method_1463(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bwb._hoq
    updateContent(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown,
        arg13?: unknown
    ): void {}

    // 858 obf: bootstrap.bwb._iv
    destroy(): void {}
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Component.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
