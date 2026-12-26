import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { MapConstants } from '../../../constants/MapConstants';
import { class_3 } from '../../../unidentified/class_3';
import { SoundSystem } from '../audio/SoundSystem';
import { LODLevel } from '../lod/LODLevel';

// 822 obf: bootstrap.bdf
export interface Entity {
    // 822 obf: bootstrap.bdf._fvx
    method_1355(): unknown;

    // 822 obf: bootstrap.bdf._fvy
    method_1145(): unknown;

    // 822 obf: bootstrap.bdf._fwa
    method_1629(arg0: unknown): void;

    // 822 obf: bootstrap.bdf._fwc
    method_129(): number;

    // 822 obf: bootstrap.bdf._fwe
    method_1630(): number;

    // 822 obf: bootstrap.bdf._fwf
    method_1631(arg0: number): void;

    // 822 obf: bootstrap.bdf._fwg
    method_1632(): unknown;

    // 822 obf: bootstrap.bdf._fwi
    method_1633(arg0: unknown): void;

    // 822 obf: bootstrap.bdf._fwk
    method_1634(): unknown;

    // 822 obf: bootstrap.bdf._fwm
    method_1635(arg0: unknown): void;

    // 822 obf: bootstrap.bdf._fwn
    method_1636(): number;

    // 822 obf: bootstrap.bdf._fwo
    method_1637(arg0: number): void;

    // 822 obf: bootstrap.bdf._fwq
    method_1638(): number;

    // 822 obf: bootstrap.bdf._fws
    method_1639(arg0: number): void;

    // 822 obf: bootstrap.bdf._fwt
    method_1640(): boolean;

    // 822 obf: bootstrap.bdf._fwv
    method_1641(arg0: number): void;

    // 822 obf: bootstrap.bdf._fwx
    method_939(): { getHeight: () => number };

    // 822 obf: bootstrap.bdf._fwz
    method_1642(arg0: unknown): void;

    // 822 obf: bootstrap.bdf._fxb
    method_1628(): boolean;

    // 822 obf: bootstrap.bdf._fxd
    method_1643(arg0: boolean): void;

    // 822 obf: bootstrap.bdf._fxf
    method_1644(): unknown;

    // 822 obf: bootstrap.bdf._fxh
    method_1645(arg0: unknown): void;

    // 822 obf: bootstrap.bdf._fxi
    method_1646(): boolean;

    // 822 obf: bootstrap.bdf._fxk
    method_1647(arg0: boolean): void;

    // 822 obf: bootstrap.bdf._bdn
    method_347(arg0: unknown): void;

    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition(): unknown;

    // 822 obf: bootstrap.bdf._fxl
    method_1648(): number;

    // 822 obf: bootstrap.bdf._fxm
    method_1649(arg0: number): void;

    // 822 obf: bootstrap.bdf._ji
    method_1650(): void;

    // 822 obf: bootstrap.bdf._jh
    method_1178(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void;

    // 822 obf: bootstrap.bdf._fxo
    method_1651(arg0: unknown): boolean;

    // 822 obf: bootstrap.bdf._fxs
    method_1652(): boolean;

    // 822 obf: bootstrap.bdf._fxu
    method_1653(arg0: boolean): void;

    // 822 obf: bootstrap.bdf._fxv
    method_1654(): boolean;

    // 822 obf: bootstrap.bdf._fxw
    method_1655(arg0: boolean): void;

    // 822 obf: bootstrap.bdf._fxx
    method_1656(): boolean;

    // 822 obf: bootstrap.bdf._fxy
    method_1657(arg0: boolean): void;

    // 822 obf: bootstrap.bdf._fxz
    method_1658(arg0?: number, arg1?: number): number;

    // 822 obf: bootstrap.bdf._fya
    method_1659(arg0: Float32Array, arg1: unknown): number;

    // 822 obf: bootstrap.bdf._fyb
    method_1660(arg0: number, arg1: number, arg2: unknown): number;

    // 822 obf: bootstrap.bdf._fyf
    method_1661(arg0: number, arg1: number, arg2: unknown): number;

    // 822 obf: bootstrap.bdf._fyh
    method_1662(arg0: Float32Array): number;

    // 822 obf: bootstrap.bdf._fyj
    method_1663(arg0: number, arg1: number): number;

    // 822 obf: bootstrap.bdf._fyk
    method_1664(arg0: number, arg1: number): number;

    // 822 obf: bootstrap.bdf._fyl
    method_1665(): number;

    // 822 obf: bootstrap.bdf._jr
    method_1666(): undefined;

    // 822 obf: bootstrap.bdf._fym
    method_1667(): undefined;

    // 822 obf: bootstrap.bdf._fyo
    method_1668(): undefined;

    // 822 obf: bootstrap.bdf._fyr
    method_1669(arg0: unknown): boolean;

    // 822 obf: bootstrap.bdf._fys
    method_1670(arg0: unknown, arg1: unknown): undefined;
    // 822 obf: bootstrap.bdf.node
    node: {
        method_939: () => { getHeight: () => number };
        method_1642: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_251: (arg0: unknown) => void;
        method_1671: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 822 obf: bootstrap.bdf.parent
    parent: { method_1641: unknown } | null;
    // 822 obf: bootstrap.bdf._fvf
    field_234: number;
    // 822 obf: bootstrap.bdf._fvg
    field_1613: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level: number;
    // 822 obf: bootstrap.bdf._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bdf._cue
    world: {
        method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean };
        method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 822 obf: bootstrap.bdf._fvk
    field_1618: number;
    // 822 obf: bootstrap.bdf._fvl
    field_1619: number;
    // 822 obf: bootstrap.bdf._fvn
    field_1620: boolean;
    // 822 obf: bootstrap.bdf._fvo
    field_1621: unknown;
    // 822 obf: bootstrap.bdf._fvq
    field_1622: boolean;
    // 822 obf: bootstrap.bdf._fvr
    field_1623: number;
    // 822 obf: bootstrap.bdf._fxq
    field_1624: unknown;
    // 822 obf: bootstrap.bdf._fvs
    field_1625: boolean;
    // 822 obf: bootstrap.bdf._fvt
    field_1626: boolean;
    // 822 obf: bootstrap.bdf._fvv
    field_1627: boolean;
}

// 822 obf: bootstrap.bdf

// 822 obf: bootstrap.bdf.a
const field_5414 = new Float32Array(3);

// 822 obf: bootstrap.bdf.<init>
// 822 obf: bootstrap.bdf
export const Entity = function EntityInitializer(
    this: Entity,
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: number
): void {
    this.node = null;
    this.parent = null;
    this.field_234 = -1;
    this.field_1613 = 0;
    this.field_1614 = undefined;
    this.level = -1;
    this.field_1617;
    this.world = null;
    this.field_1618 = LODLevel.field_1573;
    this.field_1619 = LODLevel.field_1573;
    this.field_1620 = false;
    this.field_1621 = undefined;
    this.field_1622 = false;
    this.field_1623 = 0;
    this.field_1624;
    this.field_1625 = false;
    this.field_1626 = false;
    this.field_1627 = true;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
        this.node = arg0 as {
            method_939: () => { getHeight: () => number };
            method_1642: (arg0: unknown) => void;
            method_251: (arg0: unknown) => void;
            method_1671: () => Float32Array<ArrayBufferLike>;
        } | null;
        this.parent = arg1 as { method_1641: unknown } | null;
        this.world = arg2 as {
            method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean };
            method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
        this.field_234 = arg3;
        this.level = arg4;
    } else {
        throw new Error('925 ');
    }
    BrowserRuntime.method_16(this, class_3);
} as {
    // 822 obf: bootstrap.bdf.<init>
    new (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): Entity;

    // 822 obf: bootstrap.bdf.<init>
    (this: Entity, arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void;
    // 822 obf: bootstrap.bdf.prototype
    prototype: Pick<
        Entity,
        | 'method_1355'
        | 'method_1145'
        | 'method_1629'
        | 'method_129'
        | 'method_1630'
        | 'method_1631'
        | 'method_1632'
        | 'method_1633'
        | 'method_1634'
        | 'method_1635'
        | 'method_1636'
        | 'method_1637'
        | 'method_1638'
        | 'method_1639'
        | 'method_1640'
        | 'method_1641'
        | 'method_939'
        | 'method_1642'
        | 'method_1628'
        | 'method_1643'
        | 'method_1644'
        | 'method_1645'
        | 'method_1646'
        | 'method_1647'
        | 'method_347'
        | 'getWorldPosition'
        | 'method_1648'
        | 'method_1649'
        | 'method_1650'
        | 'method_1178'
        | 'method_1651'
        | 'method_1652'
        | 'method_1653'
        | 'method_1654'
        | 'method_1655'
        | 'method_1656'
        | 'method_1657'
        | 'method_1658'
        | 'method_1659'
        | 'method_1660'
        | 'method_1661'
        | 'method_1662'
        | 'method_1663'
        | 'method_1664'
        | 'method_1665'
        | 'method_1666'
        | 'method_1667'
        | 'method_1668'
        | 'method_1669'
        | 'method_1670'
    >;
};
BrowserRuntime.method_15(class_3, Entity);
// 822 obf: bootstrap.bdf
class EntityMethods {
    // 822 obf: bootstrap.bdf._fvx
    method_1355(this: Entity): unknown {
        return this.node;
    }

    // 822 obf: bootstrap.bdf._fvy
    method_1145(this: Entity): unknown {
        return this.parent;
    }

    // 822 obf: bootstrap.bdf._fwa
    method_1629(this: Entity, arg0: unknown): void {
        this.parent = arg0 as { method_1641: unknown } | null;
    }

    // 822 obf: bootstrap.bdf._fwc
    method_129(this: Entity): number {
        return this.field_234;
    }

    // 822 obf: bootstrap.bdf._fwe
    method_1630(this: Entity): number {
        return this.level;
    }

    // 822 obf: bootstrap.bdf._fwf
    method_1631(this: Entity, arg0: number): void {
        this.level = arg0;
    }

    // 822 obf: bootstrap.bdf._fwg
    method_1632(this: Entity): unknown {
        return this.field_1617;
    }

    // 822 obf: bootstrap.bdf._fwi
    method_1633(this: Entity, arg0: number | null | undefined): void {
        this.field_1617 = arg0;
    }

    // 822 obf: bootstrap.bdf._fwk
    method_1634(this: Entity): unknown {
        return this.world;
    }

    // 822 obf: bootstrap.bdf._fwm
    method_1635(this: Entity, arg0: unknown): void {
        this.world = arg0 as {
            method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean };
            method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
    }

    // 822 obf: bootstrap.bdf._fwn
    method_1636(this: Entity): number {
        return this.field_1618;
    }

    // 822 obf: bootstrap.bdf._fwo
    method_1637(this: Entity, arg0: number): void {
        this.field_1618 = arg0;
    }

    // 822 obf: bootstrap.bdf._fwq
    method_1638(this: Entity): number {
        return this.field_1619;
    }

    // 822 obf: bootstrap.bdf._fws
    method_1639(this: Entity, arg0: number): void {
        this.field_1619 = arg0;
    }

    // 822 obf: bootstrap.bdf._fwt
    method_1640(this: Entity): boolean {
        return this.field_1619 === this.field_1618;
    }

    // 822 obf: bootstrap.bdf._fwv
    method_1641(this: Entity, arg0: number): void {
        this.field_1618 += arg0;
        if (this.field_1618 > LODLevel.field_1573) {
            this.field_1618 = LODLevel.field_1573;
        }
        if (this.parent !== null && this.parent.method_1641 !== undefined) {
            (this.parent.method_1641 as ((arg0: number) => void) & typeof this.parent.method_1641)(arg0);
        }
    }

    // 822 obf: bootstrap.bdf._fwx
    method_939(this: Entity): { getHeight: () => number } {
        return this.node!.method_939();
    }

    // 822 obf: bootstrap.bdf._fwz
    method_1642(this: Entity, arg0: Float32Array): void {
        this.node!.method_1642(arg0);
    }

    // 822 obf: bootstrap.bdf._fxb
    method_1628(this: Entity): boolean {
        return this.field_1620;
    }

    // 822 obf: bootstrap.bdf._fxd
    method_1643(this: Entity, arg0: boolean): void {
        this.field_1620 = arg0;
    }

    // 822 obf: bootstrap.bdf._fxf
    method_1644(this: Entity): unknown {
        return this.field_1621;
    }

    // 822 obf: bootstrap.bdf._fxh
    method_1645(this: Entity, arg0: unknown): void {
        this.field_1621 = arg0;
    }

    // 822 obf: bootstrap.bdf._fxi
    method_1646(this: Entity): boolean {
        return this.field_1622;
    }

    // 822 obf: bootstrap.bdf._fxk
    method_1647(this: Entity, arg0: boolean): void {
        this.field_1622 = arg0;
    }

    // 822 obf: bootstrap.bdf._bdn
    method_347(this: Entity, arg0: Float32Array): void {
        this.node!.method_251(arg0);
    }

    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition(this: Entity): unknown {
        return this.node!.method_1671();
    }

    // 822 obf: bootstrap.bdf._fxl
    method_1648(this: Entity): number {
        return this.field_1623;
    }

    // 822 obf: bootstrap.bdf._fxm
    method_1649(this: Entity, arg0: number): void {
        this.field_1623 = arg0;
    }

    // 822 obf: bootstrap.bdf._ji
    method_1650(): void {}

    // 822 obf: bootstrap.bdf._jh
    method_1178(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {}

    // 822 obf: bootstrap.bdf._fxo
    method_1651(this: Entity, arg0: unknown): boolean {
        if (this.field_1624 === arg0) {
            return false;
        }
        this.field_1624 = arg0;
        return true;
    }

    // 822 obf: bootstrap.bdf._fxs
    method_1652(this: Entity): boolean {
        return this.field_1625;
    }

    // 822 obf: bootstrap.bdf._fxu
    method_1653(this: Entity, arg0: boolean): void {
        this.field_1625 = arg0;
    }

    // 822 obf: bootstrap.bdf._fxv
    method_1654(this: Entity): boolean {
        return this.field_1626;
    }

    // 822 obf: bootstrap.bdf._fxw
    method_1655(this: Entity, arg0: boolean): void {
        this.field_1626 = arg0;
    }

    // 822 obf: bootstrap.bdf._fxx
    method_1656(this: Entity): boolean {
        return this.field_1627;
    }

    // 822 obf: bootstrap.bdf._fxy
    method_1657(this: Entity, arg0: boolean): void {
        this.field_1627 = arg0;
    }

    // 822 obf: bootstrap.bdf._fxz
    method_1658(this: Entity, arg0?: number, arg1?: number): number {
        if (arg0 === undefined && arg1 === undefined) {
            const var1 = this.node!.method_1671();
            arg0 = var1[0];
            arg1 = var1[2];
        }
        let var2 = this.level;
        if (this.world !== null && this.world.method_1672().method_1673(Math.floor(arg0! / MapConstants.field_1133), Math.floor(arg1! / MapConstants.field_1133))) {
            var2++;
        }
        return var2;
    }

    // 822 obf: bootstrap.bdf._fya
    method_1659(this: Entity, arg0: Float32Array, arg1: boolean): number {
        const var1 = this.method_1658(arg0[0], arg0[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.method_1674().method_1675(var1, arg0[0], arg0[2], true, arg1);
        }
    }

    // 822 obf: bootstrap.bdf._fyb
    method_1660(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1671();
        field_5414[0] = var1[0] + arg0;
        field_5414[1] = var1[1];
        field_5414[2] = var1[2] + arg1;
        return this.method_1659(field_5414, arg2) - field_5414[1];
    }

    // 822 obf: bootstrap.bdf._fyf
    method_1661(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1671();
        field_5414[0] = var1[0] + arg0;
        field_5414[2] = var1[2] + arg1;
        return this.method_1659(field_5414, arg2);
    }

    // 822 obf: bootstrap.bdf._fyh
    method_1662(this: Entity, arg0: Float32Array): number {
        const var1 = this.method_1658(arg0[0], arg0[2]);
        if (var1 + 1 < MapConstants.field_387) {
            if (this.world === null) {
                return -1;
            } else {
                return (this.world.method_1674().method_1675 as (arg0: number, arg1: number, arg2: number, arg3: boolean) => number)(
                    var1,
                    arg0[0],
                    arg0[2],
                    true
                );
            }
        } else {
            return -1;
        }
    }

    // 822 obf: bootstrap.bdf._fyj
    method_1663(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1671();
        field_5414[0] = var1[0] + arg0;
        field_5414[1] = var1[1];
        field_5414[2] = var1[2] + arg1;
        let var2 = this.method_1662(field_5414);
        if (var2 !== -1) {
            var2 -= field_5414[1];
        }
        return var2;
    }

    // 822 obf: bootstrap.bdf._fyk
    method_1664(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1671();
        field_5414[0] = var1[0] + arg0;
        field_5414[2] = var1[2] + arg1;
        return this.method_1662(field_5414);
    }

    // 822 obf: bootstrap.bdf._fyl
    method_1665(this: Entity): number {
        const var1 = this.method_939();
        if (var1 !== undefined) {
            return var1.getHeight();
        } else {
            return 0;
        }
    }

    // 822 obf: bootstrap.bdf._jr
    method_1666(): undefined {
        return undefined;
    }

    // 822 obf: bootstrap.bdf._fym
    method_1667(this: Entity): undefined {
        if (this.field_1613 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1614!.length; var1++) {
            const var2 = this.field_1614![var1];
            if (var2.field_1615 !== undefined) {
                (var2.field_1615 as { method_1312: () => void }).method_1312();
                (SoundSystem.method_1500 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1500)(var2.field_1615);
            }
        }
        this.field_1614 = undefined;
        this.field_1613 = 0;
    }

    // 822 obf: bootstrap.bdf._fyo
    method_1668(this: Entity): undefined {
        if (this.field_1613 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1614!.length; var1++) {
            let var2 = true;
            const var3 = this.field_1614![var1];
            if (var3.field_1615 !== undefined) {
                var2 = false;
                (var3.field_1615 as { method_1316: () => void }).method_1316();
                const var4 = (var3.field_1615 as { method_1294: () => number }).method_1294();
                if (var4 === SoundInstanceState.field_1058) {
                    var2 = true;
                    (SoundSystem.method_1500 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1500)(var3.field_1615);
                } else if (var4 === SoundInstanceState.field_1056) {
                    (
                        SoundSystem.method_1489 as ((arg0: {} | null) => ReturnType<typeof SoundSystem.method_1489>) &
                            typeof SoundSystem.method_1489
                    )(var3.field_1615);
                }

                if (var2) {
                    this.field_1614![var1].field_1615 = undefined;
                    this.field_1613--;
                }
            }
        }
    }

    // 822 obf: bootstrap.bdf._fyr
    method_1669(this: Entity, arg0: number): boolean {
        if (this.field_1613 === 0) {
            return false;
        }
        for (let var1 = 0; var1 < this.field_1614!.length; var1++) {
            if (this.field_1614![var1].field_1615 !== undefined && this.field_1614![var1].field_1616 === arg0) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bdf._fys
    method_1670(this: Entity, arg0: unknown, arg1: number): undefined {
        if (this.field_1614 === undefined) {
            this.field_1614 = [
                {
                    field_1615: arg0,
                    field_1616: arg1
                }
            ];
            this.field_1613 = 1;
            return;
        }
        for (let var1 = 0; var1 < this.field_1614.length; var1++) {
            const var2 = this.field_1614[var1];
            if (var2.field_1615 === undefined) {
                var2.field_1615 = arg0;
                var2.field_1616 = arg1;
                this.field_1613++;
                return;
            }
        }
        this.field_1614.push({
            field_1615: arg0,
            field_1616: arg1
        });
        this.field_1613++;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Entity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
