import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 783 obf: bootstrap.bpz.b
const field_5393 = 0;
// 783 obf: bootstrap.bpz.a
const field_5394 = 1;
// 783 obf: bootstrap.bpz.d
const field_5395 = 2;
// 783 obf: bootstrap.bpz
export class CombinedLocationSection {
    // 783 obf: bootstrap.bpz._dsy
    field_2306: CoordGrid | undefined;
    // 783 obf: bootstrap.bpz._dta
    field_2307:
        | {
              method_1154: () => number;
              method_1964: (arg0: undefined, arg1: boolean) => boolean;
              method_1965: (arg0: number) => number;
              method_1966: (arg0: number) => number;
          }
        | undefined;
    // 783 obf: bootstrap.bpz._dtb
    field_2308: unknown;
    // 783 obf: bootstrap.bpz._dtc
    angle: number;
    // 783 obf: bootstrap.bpz._dtd
    field_2309: boolean;
    // 783 obf: bootstrap.bpz._dte
    field_2310: number;
    // 783 obf: bootstrap.bpz._dtg
    hidden: boolean;
    // 783 obf: bootstrap.bpz._dth
    field_2311: boolean;
    // 783 obf: bootstrap.sx._fqd
    method_1337!: typeof Entity.prototype.method_1337;
    // 783 obf: bootstrap.sx._fqf
    method_1458!: typeof Entity.prototype.method_1458;
    // 783 obf: bootstrap.sx._fqg
    method_1445!: typeof Entity.prototype.method_1445;
    // 783 obf: bootstrap.sx._fqh
    method_53!: typeof Entity.prototype.method_53;
    // 783 obf: bootstrap.sx._fqj
    method_1628!: typeof Entity.prototype.method_1628;
    // 783 obf: bootstrap.sx._fqk
    method_1629!: typeof Entity.prototype.method_1629;
    // 783 obf: bootstrap.sx._fql
    method_1630!: typeof Entity.prototype.method_1630;
    // 783 obf: bootstrap.sx._fqn
    method_1631!: typeof Entity.prototype.method_1631;
    // 783 obf: bootstrap.sx._fqo
    method_1632!: typeof Entity.prototype.method_1632;
    // 783 obf: bootstrap.sx._fqq
    method_1633!: typeof Entity.prototype.method_1633;
    // 783 obf: bootstrap.sx._fqs
    method_1634!: typeof Entity.prototype.method_1634;
    // 783 obf: bootstrap.sx._fqt
    method_1635!: typeof Entity.prototype.method_1635;
    // 783 obf: bootstrap.sx._fqv
    method_1636!: typeof Entity.prototype.method_1636;
    // 783 obf: bootstrap.sx._fqw
    method_1637!: typeof Entity.prototype.method_1637;
    // 783 obf: bootstrap.sx._fqx
    method_1638!: typeof Entity.prototype.method_1638;
    // 783 obf: bootstrap.sx._fqz
    method_1639!: typeof Entity.prototype.method_1639;
    // 783 obf: bootstrap.sx._frb
    method_1287!: typeof Entity.prototype.method_1287;
    // 783 obf: bootstrap.sx._frd
    method_1437!: typeof Entity.prototype.method_1437;
    // 783 obf: bootstrap.sx._frf
    method_1434!: typeof Entity.prototype.method_1434;
    // 783 obf: bootstrap.sx._frg
    method_1640!: typeof Entity.prototype.method_1640;
    // 783 obf: bootstrap.sx._frh
    method_1641!: typeof Entity.prototype.method_1641;
    // 783 obf: bootstrap.sx._fri
    method_1642!: typeof Entity.prototype.method_1642;
    // 783 obf: bootstrap.sx._frk
    method_1643!: typeof Entity.prototype.method_1643;
    // 783 obf: bootstrap.sx._frm
    method_1644!: typeof Entity.prototype.method_1644;
    // 783 obf: bootstrap.sx._bda
    method_745!: typeof Entity.prototype.method_745;
    // 783 obf: bootstrap.sx.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 783 obf: bootstrap.sx._frn
    method_1645!: typeof Entity.prototype.method_1645;
    // 783 obf: bootstrap.sx._fro
    method_1646!: typeof Entity.prototype.method_1646;
    // 783 obf: bootstrap.sx._is
    method_1647!: typeof Entity.prototype.method_1647;
    // 783 obf: bootstrap.sx._frq
    method_1649!: typeof Entity.prototype.method_1649;
    // 783 obf: bootstrap.sx._frt
    method_1650!: typeof Entity.prototype.method_1650;
    // 783 obf: bootstrap.sx._fru
    method_1651!: typeof Entity.prototype.method_1651;
    // 783 obf: bootstrap.sx._frv
    method_1652!: typeof Entity.prototype.method_1652;
    // 783 obf: bootstrap.sx._frw
    method_1653!: typeof Entity.prototype.method_1653;
    // 783 obf: bootstrap.sx._fry
    method_1654!: typeof Entity.prototype.method_1654;
    // 783 obf: bootstrap.sx._frz
    method_1655!: typeof Entity.prototype.method_1655;
    // 783 obf: bootstrap.sx._fsb
    method_1656!: typeof Entity.prototype.method_1656;
    // 783 obf: bootstrap.sx._fsc
    method_1657!: typeof Entity.prototype.method_1657;
    // 783 obf: bootstrap.sx._fsd
    method_1658!: typeof Entity.prototype.method_1658;
    // 783 obf: bootstrap.sx._fsg
    method_1659!: typeof Entity.prototype.method_1659;
    // 783 obf: bootstrap.sx._fsi
    method_1660!: typeof Entity.prototype.method_1660;
    // 783 obf: bootstrap.sx._fsj
    method_1661!: typeof Entity.prototype.method_1661;
    // 783 obf: bootstrap.sx._fsk
    method_1662!: typeof Entity.prototype.method_1662;
    // 783 obf: bootstrap.sx._fsm
    method_1663!: typeof Entity.prototype.method_1663;
    // 783 obf: bootstrap.sx._je
    method_1664!: typeof Entity.prototype.method_1664;
    // 783 obf: bootstrap.sx._fso
    method_1665!: typeof Entity.prototype.method_1665;
    // 783 obf: bootstrap.sx._fsq
    method_1666!: typeof Entity.prototype.method_1666;
    // 783 obf: bootstrap.sx._fss
    method_1667!: typeof Entity.prototype.method_1667;
    // 783 obf: bootstrap.sx._fst
    method_1668!: typeof Entity.prototype.method_1668;
    // 783 obf: bootstrap.sx.node
    node!: {
        method_1287: () => { getHeight: () => number };
        method_1437: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_615: (arg0: unknown) => void;
        method_1432: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 783 obf: bootstrap.sx.parent
    parent!: { method_1639: unknown } | null;
    // 783 obf: bootstrap.sx._fpn
    field_83!: number;
    // 783 obf: bootstrap.sx._fpp
    field_1659!: number;
    // 783 obf: bootstrap.sx._fpq
    field_1660: { field_1661: unknown; field_1662: unknown }[] | undefined;
    // 783 obf: bootstrap.sx.level
    level!: number;
    // 783 obf: bootstrap.sx._fol
    field_1663: unknown;
    // 783 obf: bootstrap.sx._csr
    world!: {
        method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
        method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 783 obf: bootstrap.sx._fpr
    field_1664!: number;
    // 783 obf: bootstrap.sx._fpt
    field_1665!: number;
    // 783 obf: bootstrap.sx._fpu
    field_1666!: boolean;
    // 783 obf: bootstrap.sx._fpv
    field_1667: unknown;
    // 783 obf: bootstrap.sx._fpx
    field_1668!: boolean;
    // 783 obf: bootstrap.sx._fpy
    field_1669!: number;
    // 783 obf: bootstrap.sx._frr
    field_1670: unknown;
    // 783 obf: bootstrap.sx._fpz
    field_1671!: boolean;
    // 783 obf: bootstrap.sx._fqb
    field_1672!: boolean;
    // 783 obf: bootstrap.sx._fqc
    field_1673!: boolean;

    // 783 obf: bootstrap.bpz.<init>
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
    // 783 obf: bootstrap.bpz.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6:
            | {
                  method_1154: () => number;
                  method_1964: (arg0: undefined, arg1: boolean) => boolean;
                  method_1965: (arg0: number) => number;
                  method_1966: (arg0: number) => number;
              }
            | undefined,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg11 === undefined) {
            throw new Error('1003 ');
        }
        this.field_2306 = undefined;
        this.field_2307 = undefined;
        this.field_2308 = undefined;
        this.angle = 0;
        this.field_2309 = false;
        this.field_2310 = 0;
        this.hidden = false;
        this.field_2311 = false;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_2301, arg3);
        this.field_2307 = arg6;
        this.field_2308 = arg7;
        this.angle = arg8;
        this.field_2309 = arg9;
        this.field_2310 = arg10;
        this.field_2306 = new (CoordGrid as (new (arg0: number, arg1: typeof arg4, arg2: typeof arg5) => CoordGrid) & typeof CoordGrid)(
            arg3,
            arg4,
            arg5
        );
        this.method_1437(arg11);
        this.method_1642(new Capsule({ empty: true }));
    }

    // 783 obf: bootstrap.bpz._bev
    getID(): number {
        return this.field_2307!.method_1154();
    }

    // 783 obf: bootstrap.bpz._dtj
    method_1955(): unknown {
        return this.field_2307;
    }

    // 783 obf: bootstrap.bpz._dtl
    method_1956(): unknown {
        return this.field_2307;
    }

    // 783 obf: bootstrap.bpz._dtn
    method_1957(): CoordGrid | undefined {
        return this.field_2306;
    }

    // 783 obf: bootstrap.bpz.hide
    hide(): void {
        this.hidden = true;
        this.method_1963(field_5395);
    }

    // 783 obf: bootstrap.bpz._dto
    method_1958(): void {
        this.hidden = false;
        this.method_1963(field_5394);
    }

    // 783 obf: bootstrap.bpz._dtp
    method_1959(): void {
        this.field_2311 = true;
        this.method_1963(field_5395);
    }

    // 783 obf: bootstrap.bpz._dtr
    method_1960(): void {
        this.field_2311 = false;
        this.method_1963(field_5394);
    }

    // 783 obf: bootstrap.bpz._dts
    method_1961(): boolean {
        return false;
    }

    // 783 obf: bootstrap.bpz._bze
    method_219(): boolean {
        return this.hidden;
    }

    // 783 obf: bootstrap.bpz._dtu
    method_1962(): boolean {
        return this.field_2311;
    }

    // 783 obf: bootstrap.bpz._dtw
    method_1963(arg0: number): boolean {
        if (arg0 === field_5393) {
            return true;
        }
        if (!(this.field_2307!.method_1964 as (arg0: unknown, arg1: boolean) => unknown)(this.field_2308, this.field_2309)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => void) | undefined = undefined;
        if (arg0 === field_5394) {
            var1 = (
                this.method_1632() as {
                    method_1671: () => {
                        method_1967:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1671().method_1967;
        } else if (arg0 === field_5395) {
            var1 = (
                this.method_1632() as {
                    method_1671: () => {
                        method_1968:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1671().method_1968;
        }

        var1!(
            this.method_1656(),
            this.field_2306!.x,
            this.field_2306!.field_1784,
            this.field_2307!.method_1965(this.angle),
            this.field_2307!.method_1966(this.angle),
            this.field_2310
        );
        return true;
    }

    // 783 obf: bootstrap.bpz._ir
    method_1648(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void;
    method_1648(this: CombinedLocationSection, arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        if (this.method_1649(arg0)) {
            if (!this.hidden) {
                const var1 = this.method_1641();
                const var2 = (this.method_1632() as { method_1969: () => unknown }).method_1969();
                const var3 = (
                    this.method_1337() as {
                        method_1438: () => {
                            method_1260: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        };
                    }
                )
                    .method_1438()
                    .method_1260(arg3, arg2, (var2 as { width: unknown }).width, (var2 as { height: unknown }).height, var1);
                (this.method_1644 as ((arg0: typeof var3) => void) & typeof this.method_1644)(var3);
                if (var3) {
                    (this.method_1632() as { method_1970: (arg0: CombinedLocationSection) => void }).method_1970(this);
                }
            }
        }
    }

    // 783 obf: bootstrap.bpz._io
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
