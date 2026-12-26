import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 831 obf: bootstrap.brt.b
const field_6292 = 0;
// 831 obf: bootstrap.brt.a
const field_6293 = 1;
// 831 obf: bootstrap.brt.d
const field_6294 = 2;
// 831 obf: bootstrap.brt
export class CombinedLocationSection {
    // 831 obf: bootstrap.brt._dwe
    field_3465: CoordGrid | undefined;
    // 831 obf: bootstrap.brt._dwg
    field_2934:
        | {
              method_658: () => number;
              method_3102: (arg0: undefined, arg1: boolean) => boolean;
              method_2470: (arg0: number) => number;
              method_2471: (arg0: number) => number;
          }
        | undefined;
    // 831 obf: bootstrap.brt._dwi
    field_2381: unknown;
    // 831 obf: bootstrap.brt._dwj
    angle: number;
    // 831 obf: bootstrap.brt._dwl
    field_3543: boolean;
    // 831 obf: bootstrap.brt._dwn
    field_3735: number;
    // 831 obf: bootstrap.brt._dwo
    hidden: boolean;
    // 831 obf: bootstrap.brt._dwq
    field_3548: boolean;
    // 831 obf: bootstrap.on._fwu
    method_1290!: typeof Entity.prototype.method_1290;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fxc
    method_1637!: typeof Entity.prototype.method_1637;
    // 831 obf: bootstrap.on._fxd
    method_1638!: typeof Entity.prototype.method_1638;
    // 831 obf: bootstrap.on._fxf
    method_1639!: typeof Entity.prototype.method_1639;
    // 831 obf: bootstrap.on._fxg
    method_1640!: typeof Entity.prototype.method_1640;
    // 831 obf: bootstrap.on._fxh
    method_1641!: typeof Entity.prototype.method_1641;
    // 831 obf: bootstrap.on._fxi
    method_1642!: typeof Entity.prototype.method_1642;
    // 831 obf: bootstrap.on._fxk
    method_1643!: typeof Entity.prototype.method_1643;
    // 831 obf: bootstrap.on._fxm
    method_1644!: typeof Entity.prototype.method_1644;
    // 831 obf: bootstrap.on._fxo
    method_1645!: typeof Entity.prototype.method_1645;
    // 831 obf: bootstrap.on._fxp
    method_1646!: typeof Entity.prototype.method_1646;
    // 831 obf: bootstrap.on._fxr
    method_1647!: typeof Entity.prototype.method_1647;
    // 831 obf: bootstrap.on._fxt
    method_1648!: typeof Entity.prototype.method_1648;
    // 831 obf: bootstrap.on._fxu
    method_1024!: typeof Entity.prototype.method_1024;
    // 831 obf: bootstrap.on._fxv
    method_1649!: typeof Entity.prototype.method_1649;
    // 831 obf: bootstrap.on._fxx
    method_1635!: typeof Entity.prototype.method_1635;
    // 831 obf: bootstrap.on._fxy
    method_1650!: typeof Entity.prototype.method_1650;
    // 831 obf: bootstrap.on._fxz
    method_1651!: typeof Entity.prototype.method_1651;
    // 831 obf: bootstrap.on._fya
    method_1652!: typeof Entity.prototype.method_1652;
    // 831 obf: bootstrap.on._fyb
    method_1653!: typeof Entity.prototype.method_1653;
    // 831 obf: bootstrap.on._fyd
    method_1654!: typeof Entity.prototype.method_1654;
    // 831 obf: bootstrap.on._bdx
    method_942!: typeof Entity.prototype.method_942;
    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 831 obf: bootstrap.on._fyf
    method_1655!: typeof Entity.prototype.method_1655;
    // 831 obf: bootstrap.on._fyh
    method_1656!: typeof Entity.prototype.method_1656;
    // 831 obf: bootstrap.on._jc
    method_1657!: typeof Entity.prototype.method_1657;
    // 831 obf: bootstrap.on._fyi
    method_1658!: typeof Entity.prototype.method_1658;
    // 831 obf: bootstrap.on._fyl
    method_1659!: typeof Entity.prototype.method_1659;
    // 831 obf: bootstrap.on._fym
    method_1660!: typeof Entity.prototype.method_1660;
    // 831 obf: bootstrap.on._fyo
    method_1661!: typeof Entity.prototype.method_1661;
    // 831 obf: bootstrap.on._fyq
    method_1662!: typeof Entity.prototype.method_1662;
    // 831 obf: bootstrap.on._fys
    method_1663!: typeof Entity.prototype.method_1663;
    // 831 obf: bootstrap.on._fyu
    method_1664!: typeof Entity.prototype.method_1664;
    // 831 obf: bootstrap.on._fyw
    method_1665!: typeof Entity.prototype.method_1665;
    // 831 obf: bootstrap.on._fyy
    method_1666!: typeof Entity.prototype.method_1666;
    // 831 obf: bootstrap.on._fza
    method_1667!: typeof Entity.prototype.method_1667;
    // 831 obf: bootstrap.on._fzd
    method_1668!: typeof Entity.prototype.method_1668;
    // 831 obf: bootstrap.on._fze
    method_1669!: typeof Entity.prototype.method_1669;
    // 831 obf: bootstrap.on._fzf
    method_1670!: typeof Entity.prototype.method_1670;
    // 831 obf: bootstrap.on._fzh
    method_1671!: typeof Entity.prototype.method_1671;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._jm
    method_1673!: typeof Entity.prototype.method_1673;
    // 831 obf: bootstrap.on._fzl
    method_1674!: typeof Entity.prototype.method_1674;
    // 831 obf: bootstrap.on._fzn
    method_1675!: typeof Entity.prototype.method_1675;
    // 831 obf: bootstrap.on._fzq
    method_1676!: typeof Entity.prototype.method_1676;
    // 831 obf: bootstrap.on._fzs
    method_1677!: typeof Entity.prototype.method_1677;
    // 831 obf: bootstrap.on.node
    node!: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent!: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
    // 831 obf: bootstrap.on._cut
    world!: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 831 obf: bootstrap.on._fwg
    field_2161!: number;
    // 831 obf: bootstrap.on._fwi
    field_2162!: number;
    // 831 obf: bootstrap.on._fwj
    field_2163!: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165!: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166!: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168!: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169!: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170!: boolean;

    // 831 obf: bootstrap.brt.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11: unknown
    );
    // 831 obf: bootstrap.brt.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6:
            | {
                  method_658: () => number;
                  method_3102: (arg0: undefined, arg1: boolean) => boolean;
                  method_2470: (arg0: number) => number;
                  method_2471: (arg0: number) => number;
              }
            | undefined,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg11 === undefined) {
            throw new Error('101 ');
        }
        this.field_3465 = undefined;
        this.field_2934 = undefined;
        this.field_2381 = undefined;
        this.angle = 0;
        this.field_3543 = false;
        this.field_3735 = 0;
        this.hidden = false;
        this.field_3548 = false;
        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_2087, arg3);
        this.field_2934 = arg6;
        this.field_2381 = arg7;
        this.angle = arg8;
        this.field_3543 = arg9;
        this.field_3735 = arg10;
        this.field_3465 = new CoordGrid(arg3, arg4, arg5);
        this.method_1649(arg11);
        this.method_1652(new Capsule({ empty: true }));
    }

    // 831 obf: bootstrap.brt._bgb
    getID(): number {
        return this.field_2934!.method_658();
    }

    // 831 obf: bootstrap.brt._dws
    method_3086(): unknown {
        return this.field_2934;
    }

    // 831 obf: bootstrap.brt._dwt
    method_2873(): unknown {
        return this.field_2934;
    }

    // 831 obf: bootstrap.brt._dwv
    method_3087(): CoordGrid | undefined {
        return this.field_3465;
    }

    // 831 obf: bootstrap.brt.hide
    hide(): void {
        this.hidden = true;
        this.method_3098(field_6294);
    }

    // 831 obf: bootstrap.brt._dwx
    method_3093(): void {
        this.hidden = false;
        this.method_3098(field_6293);
    }

    // 831 obf: bootstrap.brt._dwz
    method_3094(): void {
        this.field_3548 = true;
        this.method_3098(field_6294);
    }

    // 831 obf: bootstrap.brt._dxa
    method_3095(): void {
        this.field_3548 = false;
        this.method_3098(field_6293);
    }

    // 831 obf: bootstrap.brt._dxc
    method_3088(): boolean {
        return false;
    }

    // 831 obf: bootstrap.brt._cak
    method_2252(): boolean {
        return this.hidden;
    }

    // 831 obf: bootstrap.brt._dxd
    method_3089(): boolean {
        return this.field_3548;
    }

    // 831 obf: bootstrap.brt._dxe
    method_3098(arg0: number): boolean {
        if (arg0 === field_6292) {
            return true;
        }
        if (!(this.field_2934!.method_3102 as (arg0: unknown, arg1: boolean) => unknown)(this.field_2381, this.field_3543)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => void) | undefined = undefined;
        if (arg0 === field_6293) {
            var1 = (
                this.method_1641() as {
                    method_1681: () => {
                        method_2830:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1681().method_2830;
        } else if (arg0 === field_6294) {
            var1 = (
                this.method_1641() as {
                    method_1681: () => {
                        method_2831:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1681().method_2831;
        }

        var1!(
            this.method_1665(),
            this.field_3465!.x,
            this.field_3465!.field_1989,
            this.field_2934!.method_2470(this.angle),
            this.field_2934!.method_2471(this.angle),
            this.field_3735
        );
        return true;
    }

    // 831 obf: bootstrap.brt._ja
    method_1369(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void;
    method_1369(this: CombinedLocationSection, arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        if (this.method_1658(arg0)) {
            if (!this.hidden) {
                const var1 = this.method_1651();
                const var2 = (this.method_1641() as { method_1820: () => unknown }).method_1820();
                const var3 = (
                    this.method_1290() as {
                        method_1821: () => {
                            method_1006: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        };
                    }
                )
                    .method_1821()
                    .method_1006(arg3, arg2, (var2 as { width: unknown }).width, (var2 as { height: unknown }).height, var1);
                (this.method_1654 as ((arg0: typeof var3) => void) & typeof this.method_1654)(var3);
                if (var3) {
                    (this.method_1641() as { method_1822: (arg0: CombinedLocationSection) => void }).method_1822(this);
                }
            }
        }
    }

    // 831 obf: bootstrap.brt._iv
    mainDraw(): void {}
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
