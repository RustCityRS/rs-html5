import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 855 obf: bootstrap.bjr.b
const field_5884 = 0;
// 855 obf: bootstrap.bjr.a
const field_5885 = 1;
// 855 obf: bootstrap.bjr.d
const field_5886 = 2;
// 855 obf: bootstrap.bjr
export class CombinedLocationSection {
    // 855 obf: bootstrap.bjr._dsy
    field_2120: CoordGrid | undefined;
    // 855 obf: bootstrap.bjr._dsz
    field_2094:
        | {
              method_358: () => number;
              method_1871: (arg0: undefined, arg1: boolean) => boolean;
              method_1802: (arg0: number) => number;
              method_1803: (arg0: number) => number;
              method_1347: () => boolean;
          }
        | undefined;
    // 855 obf: bootstrap.bjr._dta
    field_2116: unknown;
    // 855 obf: bootstrap.bjr._dtb
    angle: number;
    // 855 obf: bootstrap.bjr._dtc
    field_2115: boolean;
    // 855 obf: bootstrap.bjr._dte
    field_2888: number;
    // 855 obf: bootstrap.bjr._dtg
    hidden: boolean;
    // 855 obf: bootstrap.bjr._dti
    field_2125: boolean;
    // 855 obf: bootstrap.qa._fue
    method_1336!: typeof Entity.prototype.method_1336;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ful
    method_1151!: typeof Entity.prototype.method_1151;
    // 855 obf: bootstrap.qa._fum
    method_1811!: typeof Entity.prototype.method_1811;
    // 855 obf: bootstrap.qa._fuo
    method_1812!: typeof Entity.prototype.method_1812;
    // 855 obf: bootstrap.qa._fup
    method_1813!: typeof Entity.prototype.method_1813;
    // 855 obf: bootstrap.qa._fut
    method_1814!: typeof Entity.prototype.method_1814;
    // 855 obf: bootstrap.qa._fuu
    method_1815!: typeof Entity.prototype.method_1815;
    // 855 obf: bootstrap.qa._fuv
    method_1816!: typeof Entity.prototype.method_1816;
    // 855 obf: bootstrap.qa._fuw
    method_1817!: typeof Entity.prototype.method_1817;
    // 855 obf: bootstrap.qa._fuy
    method_1818!: typeof Entity.prototype.method_1818;
    // 855 obf: bootstrap.qa._fva
    method_1819!: typeof Entity.prototype.method_1819;
    // 855 obf: bootstrap.qa._fvb
    method_1820!: typeof Entity.prototype.method_1820;
    // 855 obf: bootstrap.qa._fvc
    method_1821!: typeof Entity.prototype.method_1821;
    // 855 obf: bootstrap.qa._fve
    method_976!: typeof Entity.prototype.method_976;
    // 855 obf: bootstrap.qa._fvf
    method_1822!: typeof Entity.prototype.method_1822;
    // 855 obf: bootstrap.qa._fvg
    method_1809!: typeof Entity.prototype.method_1809;
    // 855 obf: bootstrap.qa._fvh
    method_1823!: typeof Entity.prototype.method_1823;
    // 855 obf: bootstrap.qa._fvj
    method_1824!: typeof Entity.prototype.method_1824;
    // 855 obf: bootstrap.qa._fvl
    method_1825!: typeof Entity.prototype.method_1825;
    // 855 obf: bootstrap.qa._fvm
    method_1826!: typeof Entity.prototype.method_1826;
    // 855 obf: bootstrap.qa._fvn
    method_1827!: typeof Entity.prototype.method_1827;
    // 855 obf: bootstrap.qa._bda
    method_229!: typeof Entity.prototype.method_229;
    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 855 obf: bootstrap.qa._fvp
    method_1828!: typeof Entity.prototype.method_1828;
    // 855 obf: bootstrap.qa._fvq
    method_1829!: typeof Entity.prototype.method_1829;
    // 855 obf: bootstrap.qa._jc
    method_1830!: typeof Entity.prototype.method_1830;
    // 855 obf: bootstrap.qa._fvs
    method_1831!: typeof Entity.prototype.method_1831;
    // 855 obf: bootstrap.qa._fvw
    method_1832!: typeof Entity.prototype.method_1832;
    // 855 obf: bootstrap.qa._fvx
    method_1833!: typeof Entity.prototype.method_1833;
    // 855 obf: bootstrap.qa._fvz
    method_1834!: typeof Entity.prototype.method_1834;
    // 855 obf: bootstrap.qa._fwb
    method_1835!: typeof Entity.prototype.method_1835;
    // 855 obf: bootstrap.qa._fwd
    method_1836!: typeof Entity.prototype.method_1836;
    // 855 obf: bootstrap.qa._fwf
    method_1837!: typeof Entity.prototype.method_1837;
    // 855 obf: bootstrap.qa._fwg
    method_1838!: typeof Entity.prototype.method_1838;
    // 855 obf: bootstrap.qa._fwi
    method_1839!: typeof Entity.prototype.method_1839;
    // 855 obf: bootstrap.qa._fwk
    method_1840!: typeof Entity.prototype.method_1840;
    // 855 obf: bootstrap.qa._fwo
    method_1841!: typeof Entity.prototype.method_1841;
    // 855 obf: bootstrap.qa._fwq
    method_1842!: typeof Entity.prototype.method_1842;
    // 855 obf: bootstrap.qa._fwr
    method_1843!: typeof Entity.prototype.method_1843;
    // 855 obf: bootstrap.qa._fwt
    method_1844!: typeof Entity.prototype.method_1844;
    // 855 obf: bootstrap.qa._fwv
    method_1845!: typeof Entity.prototype.method_1845;
    // 855 obf: bootstrap.qa._jl
    method_1846!: typeof Entity.prototype.method_1846;
    // 855 obf: bootstrap.qa._fwx
    method_1847!: typeof Entity.prototype.method_1847;
    // 855 obf: bootstrap.qa._fwy
    method_1848!: typeof Entity.prototype.method_1848;
    // 855 obf: bootstrap.qa._fxb
    method_1849!: typeof Entity.prototype.method_1849;
    // 855 obf: bootstrap.qa._fxc
    method_1850!: typeof Entity.prototype.method_1850;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.qa._ckf
    world!: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 855 obf: bootstrap.qa._ftn
    field_2102!: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103!: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104!: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106!: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107!: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109!: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110!: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111!: boolean;

    // 855 obf: bootstrap.bjr.<init>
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
    // 855 obf: bootstrap.bjr.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6:
            | {
                  method_358: () => number;
                  method_1871: (arg0: undefined, arg1: boolean) => boolean;
                  method_1802: (arg0: number) => number;
                  method_1803: (arg0: number) => number;
                  method_1347: () => boolean;
              }
            | undefined,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg11 === undefined) {
            throw new Error('892 ');
        }
        this.field_2120 = undefined;
        this.field_2094 = undefined;
        this.field_2116 = undefined;
        this.angle = 0;
        this.field_2115 = false;
        this.field_2888 = 0;
        this.hidden = false;
        this.field_2125 = false;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1628, arg3);
        this.field_2094 = arg6;
        this.field_2116 = arg7;
        this.angle = arg8;
        this.field_2115 = arg9;
        this.field_2888 = arg10;
        this.field_2120 = new (CoordGrid as (new (arg0: number, arg1: typeof arg4, arg2: typeof arg5) => CoordGrid) & typeof CoordGrid)(
            arg3,
            arg4,
            arg5
        );
        this.method_1822(arg11);
        this.method_1825(new Capsule({ empty: true }));
    }

    // 855 obf: bootstrap.bjr._bfd
    getID(): number {
        return this.field_2094!.method_358();
    }

    // 855 obf: bootstrap.bjr._dtk
    method_1352(): unknown {
        return this.field_2094;
    }

    // 855 obf: bootstrap.bjr._dtl
    method_1353(): unknown {
        return this.field_2094;
    }

    // 855 obf: bootstrap.bjr._dtm
    method_1354(): CoordGrid | undefined {
        return this.field_2120;
    }

    // 855 obf: bootstrap.bjr.hide
    hide(): void {
        this.hidden = true;
        this.method_1867(field_5886);
    }

    // 855 obf: bootstrap.bjr._dtn
    method_1860(): void {
        this.hidden = false;
        this.method_1867(field_5885);
    }

    // 855 obf: bootstrap.bjr._dto
    method_1861(): void {
        this.field_2125 = true;
        this.method_1867(field_5886);
    }

    // 855 obf: bootstrap.bjr._dtq
    method_1862(): void {
        this.field_2125 = false;
        this.method_1867(field_5885);
    }

    // 855 obf: bootstrap.bjr._dts
    method_1854(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bjr._bzc
    method_1855(): boolean {
        return this.hidden;
    }

    // 855 obf: bootstrap.bjr._dtt
    method_1856(): boolean {
        return this.field_2125;
    }

    // 855 obf: bootstrap.bjr._dtu
    method_1867(arg0: number): boolean {
        if (arg0 === field_5884) {
            return true;
        }
        if (!(this.field_2094!.method_1871 as (arg0: unknown, arg1: boolean) => unknown)(this.field_2116, this.field_2115)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => void) | undefined = undefined;
        if (arg0 === field_5885) {
            var1 = (
                this.method_1814() as {
                    method_1330: () => {
                        method_1908:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1330().method_1908;
        } else if (arg0 === field_5886) {
            var1 = (
                this.method_1814() as {
                    method_1330: () => {
                        method_1909:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1330().method_1909;
        }

        var1!(
            this.method_1838(),
            this.field_2120!.x,
            this.field_2120!.field_1636,
            this.field_2094!.method_1802(this.angle),
            this.field_2094!.method_1803(this.angle),
            this.field_2888
        );
        return true;
    }

    // 855 obf: bootstrap.bjr._ja
    method_1736(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void;
    method_1736(this: CombinedLocationSection, arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        if (this.method_1831(arg0)) {
            if (!this.hidden && this.field_2094!.method_1347()) {
                const var1 = this.method_1824();
                const var2 = (this.method_1814() as { method_1905: () => unknown }).method_1905();
                const var3 = (
                    this.method_1336() as {
                        method_1338: () => {
                            method_941: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        };
                    }
                )
                    .method_1338()
                    .method_941(arg3, arg2, (var2 as { width: unknown }).width, (var2 as { height: unknown }).height, var1);
                (this.method_1827 as ((arg0: typeof var3) => void) & typeof this.method_1827)(var3);
                if (var3) {
                    (this.method_1814() as { method_1906: (arg0: CombinedLocationSection) => void }).method_1906(this);
                }
            }
        }
    }

    // 855 obf: bootstrap.bjr._iu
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
