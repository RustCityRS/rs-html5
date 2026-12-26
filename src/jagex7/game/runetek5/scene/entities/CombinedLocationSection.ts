import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 854 obf: bootstrap.mz.b
const field_5345 = 0;
// 854 obf: bootstrap.mz.a
const field_5346 = 1;
// 854 obf: bootstrap.mz.d
const field_5347 = 2;
// 854 obf: bootstrap.mz
export class CombinedLocationSection {
    // 854 obf: bootstrap.mz._dto
    field_1578: CoordGrid | undefined;
    // 854 obf: bootstrap.mz._dtq
    field_1579:
        | {
              method_798: () => number;
              method_1554: (arg0: undefined, arg1: boolean) => boolean;
              method_1555: (arg0: number) => number;
              method_1556: (arg0: number) => number;
              method_1557: () => boolean;
          }
        | undefined;
    // 854 obf: bootstrap.mz._dts
    field_1580: unknown;
    // 854 obf: bootstrap.mz._dtu
    angle: number;
    // 854 obf: bootstrap.mz._dtw
    field_1581: boolean;
    // 854 obf: bootstrap.mz._dty
    field_1582: number;
    // 854 obf: bootstrap.mz._dua
    hidden: boolean;
    // 854 obf: bootstrap.mz._dub
    field_1583: boolean;
    // 854 obf: bootstrap.bui._fue
    method_1079!: typeof Entity.prototype.method_1079;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._fuk
    method_1446!: typeof Entity.prototype.method_1446;
    // 854 obf: bootstrap.bui._ful
    method_1447!: typeof Entity.prototype.method_1447;
    // 854 obf: bootstrap.bui._fum
    method_1448!: typeof Entity.prototype.method_1448;
    // 854 obf: bootstrap.bui._fun
    method_1449!: typeof Entity.prototype.method_1449;
    // 854 obf: bootstrap.bui._fuo
    method_1450!: typeof Entity.prototype.method_1450;
    // 854 obf: bootstrap.bui._fuq
    method_1451!: typeof Entity.prototype.method_1451;
    // 854 obf: bootstrap.bui._fut
    method_1452!: typeof Entity.prototype.method_1452;
    // 854 obf: bootstrap.bui._fuv
    method_1453!: typeof Entity.prototype.method_1453;
    // 854 obf: bootstrap.bui._fuw
    method_1454!: typeof Entity.prototype.method_1454;
    // 854 obf: bootstrap.bui._fuy
    method_1455!: typeof Entity.prototype.method_1455;
    // 854 obf: bootstrap.bui._fuz
    method_1456!: typeof Entity.prototype.method_1456;
    // 854 obf: bootstrap.bui._fva
    method_1457!: typeof Entity.prototype.method_1457;
    // 854 obf: bootstrap.bui._fvc
    method_89!: typeof Entity.prototype.method_89;
    // 854 obf: bootstrap.bui._fvd
    method_1458!: typeof Entity.prototype.method_1458;
    // 854 obf: bootstrap.bui._fve
    method_989!: typeof Entity.prototype.method_989;
    // 854 obf: bootstrap.bui._fvg
    method_1459!: typeof Entity.prototype.method_1459;
    // 854 obf: bootstrap.bui._fvh
    method_1460!: typeof Entity.prototype.method_1460;
    // 854 obf: bootstrap.bui._fvj
    method_1461!: typeof Entity.prototype.method_1461;
    // 854 obf: bootstrap.bui._fvl
    method_1462!: typeof Entity.prototype.method_1462;
    // 854 obf: bootstrap.bui._fvm
    method_1463!: typeof Entity.prototype.method_1463;
    // 854 obf: bootstrap.bui._bdg
    method_828!: typeof Entity.prototype.method_828;
    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 854 obf: bootstrap.bui._fvo
    method_1464!: typeof Entity.prototype.method_1464;
    // 854 obf: bootstrap.bui._fvp
    method_1465!: typeof Entity.prototype.method_1465;
    // 854 obf: bootstrap.bui._jk
    method_1466!: typeof Entity.prototype.method_1466;
    // 854 obf: bootstrap.bui._fvr
    method_1468!: typeof Entity.prototype.method_1468;
    // 854 obf: bootstrap.bui._fvu
    method_1469!: typeof Entity.prototype.method_1469;
    // 854 obf: bootstrap.bui._fvw
    method_1470!: typeof Entity.prototype.method_1470;
    // 854 obf: bootstrap.bui._fvy
    method_1471!: typeof Entity.prototype.method_1471;
    // 854 obf: bootstrap.bui._fwa
    method_1472!: typeof Entity.prototype.method_1472;
    // 854 obf: bootstrap.bui._fwb
    method_1473!: typeof Entity.prototype.method_1473;
    // 854 obf: bootstrap.bui._fwc
    method_1474!: typeof Entity.prototype.method_1474;
    // 854 obf: bootstrap.bui._fwe
    method_1475!: typeof Entity.prototype.method_1475;
    // 854 obf: bootstrap.bui._fwg
    method_1476!: typeof Entity.prototype.method_1476;
    // 854 obf: bootstrap.bui._fwh
    method_1477!: typeof Entity.prototype.method_1477;
    // 854 obf: bootstrap.bui._fwl
    method_1478!: typeof Entity.prototype.method_1478;
    // 854 obf: bootstrap.bui._fwn
    method_1479!: typeof Entity.prototype.method_1479;
    // 854 obf: bootstrap.bui._fwp
    method_1480!: typeof Entity.prototype.method_1480;
    // 854 obf: bootstrap.bui._fwr
    method_1481!: typeof Entity.prototype.method_1481;
    // 854 obf: bootstrap.bui._fwt
    method_1482!: typeof Entity.prototype.method_1482;
    // 854 obf: bootstrap.bui._jr
    method_1483!: typeof Entity.prototype.method_1483;
    // 854 obf: bootstrap.bui._fwu
    method_1484!: typeof Entity.prototype.method_1484;
    // 854 obf: bootstrap.bui._fww
    method_1485!: typeof Entity.prototype.method_1485;
    // 854 obf: bootstrap.bui._fwy
    method_1486!: typeof Entity.prototype.method_1486;
    // 854 obf: bootstrap.bui._fxa
    method_1487!: typeof Entity.prototype.method_1487;
    // 854 obf: bootstrap.bui.node
    node!: {
        method_89: () => { getHeight: () => number };
        method_1458: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_48: (arg0: unknown) => void;
        method_1488: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 854 obf: bootstrap.bui.parent
    parent!: { method_1457: unknown } | null;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
    // 854 obf: bootstrap.bui._cku
    world!: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 854 obf: bootstrap.bui._ftr
    field_1508!: number;
    // 854 obf: bootstrap.bui._ftt
    field_1509!: number;
    // 854 obf: bootstrap.bui._ftv
    field_1510!: boolean;
    // 854 obf: bootstrap.bui._ftw
    field_1511: unknown;
    // 854 obf: bootstrap.bui._ftx
    field_1512!: boolean;
    // 854 obf: bootstrap.bui._ftz
    field_1513!: number;
    // 854 obf: bootstrap.bui._fvs
    field_1514: unknown;
    // 854 obf: bootstrap.bui._fua
    field_1515!: boolean;
    // 854 obf: bootstrap.bui._fub
    field_1516!: boolean;
    // 854 obf: bootstrap.bui._fud
    field_1517!: boolean;

    // 854 obf: bootstrap.mz.<init>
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
    // 854 obf: bootstrap.mz.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6:
            | {
                  method_798: () => number;
                  method_1554: (arg0: undefined, arg1: boolean) => boolean;
                  method_1555: (arg0: number) => number;
                  method_1556: (arg0: number) => number;
                  method_1557: () => boolean;
              }
            | undefined,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg11 === undefined) {
            throw new Error('1101 ');
        }
        this.field_1578 = undefined;
        this.field_1579 = undefined;
        this.field_1580 = undefined;
        this.angle = 0;
        this.field_1581 = false;
        this.field_1582 = 0;
        this.hidden = false;
        this.field_1583 = false;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1051, arg3);
        this.field_1579 = arg6;
        this.field_1580 = arg7;
        this.angle = arg8;
        this.field_1581 = arg9;
        this.field_1582 = arg10;
        this.field_1578 = new (CoordGrid as (new (arg0: number, arg1: typeof arg4, arg2: typeof arg5) => CoordGrid) & typeof CoordGrid)(
            arg3,
            arg4,
            arg5
        );
        this.method_1458(arg11);
        this.method_1461(new Capsule({ empty: true }));
    }

    // 854 obf: bootstrap.mz._bfe
    getID(): number {
        return this.field_1579!.method_798();
    }

    // 854 obf: bootstrap.mz._dud
    method_1544(): unknown {
        return this.field_1579;
    }

    // 854 obf: bootstrap.mz._duf
    method_1545(): unknown {
        return this.field_1579;
    }

    // 854 obf: bootstrap.mz._dug
    method_1546(): CoordGrid | undefined {
        return this.field_1578;
    }

    // 854 obf: bootstrap.mz.hide
    hide(): void {
        this.hidden = true;
        this.method_1553(field_5347);
    }

    // 854 obf: bootstrap.mz._dui
    method_1547(): void {
        this.hidden = false;
        this.method_1553(field_5346);
    }

    // 854 obf: bootstrap.mz._duj
    method_1548(): void {
        this.field_1583 = true;
        this.method_1553(field_5347);
    }

    // 854 obf: bootstrap.mz._duk
    method_1549(): void {
        this.field_1583 = false;
        this.method_1553(field_5346);
    }

    // 854 obf: bootstrap.mz._dul
    method_1550(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mz._bzp
    method_1551(): boolean {
        return this.hidden;
    }

    // 854 obf: bootstrap.mz._dum
    method_1552(): boolean {
        return this.field_1583;
    }

    // 854 obf: bootstrap.mz._duo
    method_1553(arg0: number): boolean {
        if (arg0 === field_5345) {
            return true;
        }
        if (!(this.field_1579!.method_1554 as (arg0: unknown, arg1: boolean) => unknown)(this.field_1580, this.field_1581)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => void) | undefined = undefined;
        if (arg0 === field_5346) {
            var1 = (
                this.method_1450() as {
                    method_1491: () => {
                        method_1558:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1491().method_1558;
        } else if (arg0 === field_5347) {
            var1 = (
                this.method_1450() as {
                    method_1491: () => {
                        method_1559:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1491().method_1559;
        }

        var1!(
            this.method_1475(),
            this.field_1578!.x,
            this.field_1578!.field_948,
            this.field_1579!.method_1555(this.angle),
            this.field_1579!.method_1556(this.angle),
            this.field_1582
        );
        return true;
    }

    // 854 obf: bootstrap.mz._jh
    method_1467(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void;
    method_1467(this: CombinedLocationSection, arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        if (this.method_1468(arg0)) {
            if (!this.hidden && this.field_1579!.method_1557()) {
                const var1 = this.method_1460();
                const var2 = (this.method_1450() as { method_1560: () => unknown }).method_1560();
                const var3 = (
                    this.method_1079() as {
                        method_1561: () => {
                            method_81: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        };
                    }
                )
                    .method_1561()
                    .method_81(arg3, arg2, (var2 as { width: unknown }).width, (var2 as { height: unknown }).height, var1);
                (this.method_1463 as ((arg0: typeof var3) => void) & typeof this.method_1463)(var3);
                if (var3) {
                    (this.method_1450() as { method_1562: (arg0: CombinedLocationSection) => void }).method_1562(this);
                }
            }
        }
    }

    // 854 obf: bootstrap.mz._jg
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
