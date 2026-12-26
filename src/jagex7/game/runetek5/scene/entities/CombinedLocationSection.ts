import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 822 obf: bootstrap.bnn.b
const field_5461 = 0;
// 822 obf: bootstrap.bnn.a
const field_5462 = 1;
// 822 obf: bootstrap.bnn.d
const field_5463 = 2;
// 822 obf: bootstrap.bnn
export class CombinedLocationSection {
    // 822 obf: bootstrap.bnn._dwa
    field_1869: CoordGrid | undefined;
    // 822 obf: bootstrap.bnn._dwb
    field_1870:
        | {
              method_681: () => number;
              method_1969: (arg0: undefined, arg1: boolean) => boolean;
              method_1970: (arg0: number) => number;
              method_1971: (arg0: number) => number;
          }
        | undefined;
    // 822 obf: bootstrap.bnn._dwd
    field_1871: unknown;
    // 822 obf: bootstrap.bnn._dwf
    angle: number;
    // 822 obf: bootstrap.bnn._dwh
    field_1872: boolean;
    // 822 obf: bootstrap.bnn._dwj
    field_1873: number;
    // 822 obf: bootstrap.bnn._dwl
    hidden: boolean;
    // 822 obf: bootstrap.bnn._dwn
    field_1874: boolean;
    // 822 obf: bootstrap.bdf._fvx
    method_1355!: typeof Entity.prototype.method_1355;
    // 822 obf: bootstrap.bdf._fvy
    method_1145!: typeof Entity.prototype.method_1145;
    // 822 obf: bootstrap.bdf._fwa
    method_1629!: typeof Entity.prototype.method_1629;
    // 822 obf: bootstrap.bdf._fwc
    method_129!: typeof Entity.prototype.method_129;
    // 822 obf: bootstrap.bdf._fwe
    method_1630!: typeof Entity.prototype.method_1630;
    // 822 obf: bootstrap.bdf._fwf
    method_1631!: typeof Entity.prototype.method_1631;
    // 822 obf: bootstrap.bdf._fwg
    method_1632!: typeof Entity.prototype.method_1632;
    // 822 obf: bootstrap.bdf._fwi
    method_1633!: typeof Entity.prototype.method_1633;
    // 822 obf: bootstrap.bdf._fwk
    method_1634!: typeof Entity.prototype.method_1634;
    // 822 obf: bootstrap.bdf._fwm
    method_1635!: typeof Entity.prototype.method_1635;
    // 822 obf: bootstrap.bdf._fwn
    method_1636!: typeof Entity.prototype.method_1636;
    // 822 obf: bootstrap.bdf._fwo
    method_1637!: typeof Entity.prototype.method_1637;
    // 822 obf: bootstrap.bdf._fwq
    method_1638!: typeof Entity.prototype.method_1638;
    // 822 obf: bootstrap.bdf._fws
    method_1639!: typeof Entity.prototype.method_1639;
    // 822 obf: bootstrap.bdf._fwt
    method_1640!: typeof Entity.prototype.method_1640;
    // 822 obf: bootstrap.bdf._fwv
    method_1641!: typeof Entity.prototype.method_1641;
    // 822 obf: bootstrap.bdf._fwx
    method_939!: typeof Entity.prototype.method_939;
    // 822 obf: bootstrap.bdf._fwz
    method_1642!: typeof Entity.prototype.method_1642;
    // 822 obf: bootstrap.bdf._fxb
    method_1628!: typeof Entity.prototype.method_1628;
    // 822 obf: bootstrap.bdf._fxd
    method_1643!: typeof Entity.prototype.method_1643;
    // 822 obf: bootstrap.bdf._fxf
    method_1644!: typeof Entity.prototype.method_1644;
    // 822 obf: bootstrap.bdf._fxh
    method_1645!: typeof Entity.prototype.method_1645;
    // 822 obf: bootstrap.bdf._fxi
    method_1646!: typeof Entity.prototype.method_1646;
    // 822 obf: bootstrap.bdf._fxk
    method_1647!: typeof Entity.prototype.method_1647;
    // 822 obf: bootstrap.bdf._bdn
    method_347!: typeof Entity.prototype.method_347;
    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 822 obf: bootstrap.bdf._fxl
    method_1648!: typeof Entity.prototype.method_1648;
    // 822 obf: bootstrap.bdf._fxm
    method_1649!: typeof Entity.prototype.method_1649;
    // 822 obf: bootstrap.bdf._ji
    method_1650!: typeof Entity.prototype.method_1650;
    // 822 obf: bootstrap.bdf._fxo
    method_1651!: typeof Entity.prototype.method_1651;
    // 822 obf: bootstrap.bdf._fxs
    method_1652!: typeof Entity.prototype.method_1652;
    // 822 obf: bootstrap.bdf._fxu
    method_1653!: typeof Entity.prototype.method_1653;
    // 822 obf: bootstrap.bdf._fxv
    method_1654!: typeof Entity.prototype.method_1654;
    // 822 obf: bootstrap.bdf._fxw
    method_1655!: typeof Entity.prototype.method_1655;
    // 822 obf: bootstrap.bdf._fxx
    method_1656!: typeof Entity.prototype.method_1656;
    // 822 obf: bootstrap.bdf._fxy
    method_1657!: typeof Entity.prototype.method_1657;
    // 822 obf: bootstrap.bdf._fxz
    method_1658!: typeof Entity.prototype.method_1658;
    // 822 obf: bootstrap.bdf._fya
    method_1659!: typeof Entity.prototype.method_1659;
    // 822 obf: bootstrap.bdf._fyb
    method_1660!: typeof Entity.prototype.method_1660;
    // 822 obf: bootstrap.bdf._fyf
    method_1661!: typeof Entity.prototype.method_1661;
    // 822 obf: bootstrap.bdf._fyh
    method_1662!: typeof Entity.prototype.method_1662;
    // 822 obf: bootstrap.bdf._fyj
    method_1663!: typeof Entity.prototype.method_1663;
    // 822 obf: bootstrap.bdf._fyk
    method_1664!: typeof Entity.prototype.method_1664;
    // 822 obf: bootstrap.bdf._fyl
    method_1665!: typeof Entity.prototype.method_1665;
    // 822 obf: bootstrap.bdf._jr
    method_1666!: typeof Entity.prototype.method_1666;
    // 822 obf: bootstrap.bdf._fym
    method_1667!: typeof Entity.prototype.method_1667;
    // 822 obf: bootstrap.bdf._fyo
    method_1668!: typeof Entity.prototype.method_1668;
    // 822 obf: bootstrap.bdf._fyr
    method_1669!: typeof Entity.prototype.method_1669;
    // 822 obf: bootstrap.bdf._fys
    method_1670!: typeof Entity.prototype.method_1670;
    // 822 obf: bootstrap.bdf.node
    node!: {
        method_939: () => { getHeight: () => number };
        method_1642: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_251: (arg0: unknown) => void;
        method_1671: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 822 obf: bootstrap.bdf.parent
    parent!: { method_1641: unknown } | null;
    // 822 obf: bootstrap.bdf._fvf
    field_234!: number;
    // 822 obf: bootstrap.bdf._fvg
    field_1613!: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level!: number;
    // 822 obf: bootstrap.bdf._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bdf._cue
    world!: {
        method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean };
        method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 822 obf: bootstrap.bdf._fvk
    field_1618!: number;
    // 822 obf: bootstrap.bdf._fvl
    field_1619!: number;
    // 822 obf: bootstrap.bdf._fvn
    field_1620!: boolean;
    // 822 obf: bootstrap.bdf._fvo
    field_1621: unknown;
    // 822 obf: bootstrap.bdf._fvq
    field_1622!: boolean;
    // 822 obf: bootstrap.bdf._fvr
    field_1623!: number;
    // 822 obf: bootstrap.bdf._fxq
    field_1624: unknown;
    // 822 obf: bootstrap.bdf._fvs
    field_1625!: boolean;
    // 822 obf: bootstrap.bdf._fvt
    field_1626!: boolean;
    // 822 obf: bootstrap.bdf._fvv
    field_1627!: boolean;

    // 822 obf: bootstrap.bnn.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11: unknown
    );
    // 822 obf: bootstrap.bnn.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6:
            | {
                  method_681: () => number;
                  method_1969: (arg0: undefined, arg1: boolean) => boolean;
                  method_1970: (arg0: number) => number;
                  method_1971: (arg0: number) => number;
              }
            | undefined,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg11 === undefined) {
            throw new Error('838 ');
        }
        this.field_1869 = undefined;
        this.field_1870 = undefined;
        this.field_1871 = undefined;
        this.angle = 0;
        this.field_1872 = false;
        this.field_1873 = 0;
        this.hidden = false;
        this.field_1874 = false;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1603, arg3);
        this.field_1870 = arg6;
        this.field_1871 = arg7;
        this.angle = arg8;
        this.field_1872 = arg9;
        this.field_1873 = arg10;
        this.field_1869 = new (CoordGrid as (new (arg0: number, arg1: typeof arg4, arg2: typeof arg5) => CoordGrid) & typeof CoordGrid)(
            arg3,
            arg4,
            arg5
        );
        this.method_1642(arg11);
        this.method_1645(new Capsule({ empty: true }));
    }

    // 822 obf: bootstrap.bnn._bfm
    getID(): number {
        return this.field_1870!.method_681();
    }

    // 822 obf: bootstrap.bnn._dwo
    method_1959(): unknown {
        return this.field_1870;
    }

    // 822 obf: bootstrap.bnn._dwq
    method_1960(): unknown {
        return this.field_1870;
    }

    // 822 obf: bootstrap.bnn._dwr
    method_1961(): CoordGrid | undefined {
        return this.field_1869;
    }

    // 822 obf: bootstrap.bnn.hide
    hide(): void {
        this.hidden = true;
        this.method_1968(field_5463);
    }

    // 822 obf: bootstrap.bnn._dws
    method_1962(): void {
        this.hidden = false;
        this.method_1968(field_5462);
    }

    // 822 obf: bootstrap.bnn._dwt
    method_1963(): void {
        this.field_1874 = true;
        this.method_1968(field_5463);
    }

    // 822 obf: bootstrap.bnn._dwv
    method_1964(): void {
        this.field_1874 = false;
        this.method_1968(field_5462);
    }

    // 822 obf: bootstrap.bnn._dww
    method_1965(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bnn._bzs
    method_1966(): boolean {
        return this.hidden;
    }

    // 822 obf: bootstrap.bnn._dwy
    method_1967(): boolean {
        return this.field_1874;
    }

    // 822 obf: bootstrap.bnn._dwz
    method_1968(arg0: number): boolean {
        if (arg0 === field_5461) {
            return true;
        }
        if (!(this.field_1870!.method_1969 as (arg0: unknown, arg1: boolean) => unknown)(this.field_1871, this.field_1872)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => void) | undefined = undefined;
        if (arg0 === field_5462) {
            var1 = (
                this.method_1634() as {
                    method_1674: () => {
                        method_1972:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1674().method_1972;
        } else if (arg0 === field_5463) {
            var1 = (
                this.method_1634() as {
                    method_1674: () => {
                        method_1973:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1674().method_1973;
        }

        var1!(
            this.method_1658(),
            this.field_1869!.x,
            this.field_1869!.field_1519,
            this.field_1870!.method_1970(this.angle),
            this.field_1870!.method_1971(this.angle),
            this.field_1873
        );
        return true;
    }

    // 822 obf: bootstrap.bnn._jh
    method_1178(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void;
    method_1178(this: CombinedLocationSection, arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        if (this.method_1651(arg0)) {
            if (!this.hidden) {
                const var1 = this.method_1644();
                const var2 = (this.method_1634() as { method_1819: () => unknown }).method_1819();
                const var3 = (
                    this.method_1355() as {
                        method_1820: () => {
                            method_638: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        };
                    }
                )
                    .method_1820()
                    .method_638(arg3, arg2, (var2 as { width: unknown }).width, (var2 as { height: unknown }).height, var1);
                (this.method_1647 as ((arg0: typeof var3) => void) & typeof this.method_1647)(var3);
                if (var3) {
                    (this.method_1634() as { method_1821: (arg0: CombinedLocationSection) => void }).method_1821(this);
                }
            }
        }
    }

    // 822 obf: bootstrap.bnn._jf
    mainDraw(): void {}
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
