import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { MapConstants } from '../../../constants/MapConstants';
import { class_74 } from '../../../unidentified/class_74';
import { SoundSystem } from '../audio/SoundSystem';
import { LODLevel } from '../lod/LODLevel';

// 783 obf: bootstrap.sx
export interface Entity {
    // 783 obf: bootstrap.sx._fqd
    method_1337(): unknown;

    // 783 obf: bootstrap.sx._fqf
    method_1458(): unknown;

    // 783 obf: bootstrap.sx._fqg
    method_1445(arg0: unknown): void;

    // 783 obf: bootstrap.sx._fqh
    method_53(): number;

    // 783 obf: bootstrap.sx._fqj
    method_1628(): number;

    // 783 obf: bootstrap.sx._fqk
    method_1629(arg0: number): void;

    // 783 obf: bootstrap.sx._fql
    method_1630(): unknown;

    // 783 obf: bootstrap.sx._fqn
    method_1631(arg0: unknown): void;

    // 783 obf: bootstrap.sx._fqo
    method_1632(): unknown;

    // 783 obf: bootstrap.sx._fqq
    method_1633(arg0: unknown): void;

    // 783 obf: bootstrap.sx._fqs
    method_1634(): number;

    // 783 obf: bootstrap.sx._fqt
    method_1635(arg0: number): void;

    // 783 obf: bootstrap.sx._fqv
    method_1636(): number;

    // 783 obf: bootstrap.sx._fqw
    method_1637(arg0: number): void;

    // 783 obf: bootstrap.sx._fqx
    method_1638(): boolean;

    // 783 obf: bootstrap.sx._fqz
    method_1639(arg0: number): void;

    // 783 obf: bootstrap.sx._frb
    method_1287(): { getHeight: () => number };

    // 783 obf: bootstrap.sx._frd
    method_1437(arg0: unknown): void;

    // 783 obf: bootstrap.sx._frf
    method_1434(): boolean;

    // 783 obf: bootstrap.sx._frg
    method_1640(arg0: boolean): void;

    // 783 obf: bootstrap.sx._frh
    method_1641(): unknown;

    // 783 obf: bootstrap.sx._fri
    method_1642(arg0: unknown): void;

    // 783 obf: bootstrap.sx._frk
    method_1643(): boolean;

    // 783 obf: bootstrap.sx._frm
    method_1644(arg0: boolean): void;

    // 783 obf: bootstrap.sx._bda
    method_745(arg0: unknown): void;

    // 783 obf: bootstrap.sx.getWorldPosition
    getWorldPosition(): unknown;

    // 783 obf: bootstrap.sx._frn
    method_1645(): number;

    // 783 obf: bootstrap.sx._fro
    method_1646(arg0: number): void;

    // 783 obf: bootstrap.sx._is
    method_1647(): void;

    // 783 obf: bootstrap.sx._ir
    method_1648(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void;

    // 783 obf: bootstrap.sx._frq
    method_1649(arg0: unknown): boolean;

    // 783 obf: bootstrap.sx._frt
    method_1650(): boolean;

    // 783 obf: bootstrap.sx._fru
    method_1651(arg0: boolean): void;

    // 783 obf: bootstrap.sx._frv
    method_1652(): boolean;

    // 783 obf: bootstrap.sx._frw
    method_1653(arg0: boolean): void;

    // 783 obf: bootstrap.sx._fry
    method_1654(): boolean;

    // 783 obf: bootstrap.sx._frz
    method_1655(arg0: boolean): void;

    // 783 obf: bootstrap.sx._fsb
    method_1656(arg0?: number, arg1?: number): number;

    // 783 obf: bootstrap.sx._fsc
    method_1657(arg0: Float32Array, arg1: unknown): number;

    // 783 obf: bootstrap.sx._fsd
    method_1658(arg0: number, arg1: number, arg2: unknown): number;

    // 783 obf: bootstrap.sx._fsg
    method_1659(arg0: number, arg1: number, arg2: unknown): number;

    // 783 obf: bootstrap.sx._fsi
    method_1660(arg0: Float32Array): number;

    // 783 obf: bootstrap.sx._fsj
    method_1661(arg0: number, arg1: number): number;

    // 783 obf: bootstrap.sx._fsk
    method_1662(arg0: number, arg1: number): number;

    // 783 obf: bootstrap.sx._fsm
    method_1663(): number;

    // 783 obf: bootstrap.sx._je
    method_1664(): undefined;

    // 783 obf: bootstrap.sx._fso
    method_1665(): undefined;

    // 783 obf: bootstrap.sx._fsq
    method_1666(): undefined;

    // 783 obf: bootstrap.sx._fss
    method_1667(arg0: unknown): boolean;

    // 783 obf: bootstrap.sx._fst
    method_1668(arg0: unknown, arg1: unknown): undefined;
    // 783 obf: bootstrap.sx.node
    node: {
        method_1287: () => { getHeight: () => number };
        method_1437: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_615: (arg0: unknown) => void;
        method_1432: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 783 obf: bootstrap.sx.parent
    parent: { method_1639: unknown } | null;
    // 783 obf: bootstrap.sx._fpn
    field_83: number;
    // 783 obf: bootstrap.sx._fpp
    field_1659: number;
    // 783 obf: bootstrap.sx._fpq
    field_1660: { field_1661: unknown; field_1662: unknown }[] | undefined;
    // 783 obf: bootstrap.sx.level
    level: number;
    // 783 obf: bootstrap.sx._fol
    field_1663: unknown;
    // 783 obf: bootstrap.sx._csr
    world: {
        method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
        method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 783 obf: bootstrap.sx._fpr
    field_1664: number;
    // 783 obf: bootstrap.sx._fpt
    field_1665: number;
    // 783 obf: bootstrap.sx._fpu
    field_1666: boolean;
    // 783 obf: bootstrap.sx._fpv
    field_1667: unknown;
    // 783 obf: bootstrap.sx._fpx
    field_1668: boolean;
    // 783 obf: bootstrap.sx._fpy
    field_1669: number;
    // 783 obf: bootstrap.sx._frr
    field_1670: unknown;
    // 783 obf: bootstrap.sx._fpz
    field_1671: boolean;
    // 783 obf: bootstrap.sx._fqb
    field_1672: boolean;
    // 783 obf: bootstrap.sx._fqc
    field_1673: boolean;
}

// 783 obf: bootstrap.sx

// 783 obf: bootstrap.sx.a
const field_5102 = new Float32Array(3);

// 783 obf: bootstrap.sx.<init>
// 783 obf: bootstrap.sx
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
    this.field_83 = -1;
    this.field_1659 = 0;
    this.field_1660 = undefined;
    this.level = -1;
    this.field_1663;
    this.world = null;
    this.field_1664 = LODLevel.field_1522;
    this.field_1665 = LODLevel.field_1522;
    this.field_1666 = false;
    this.field_1667 = undefined;
    this.field_1668 = false;
    this.field_1669 = 0;
    this.field_1670;
    this.field_1671 = false;
    this.field_1672 = false;
    this.field_1673 = true;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
        this.node = arg0 as {
            method_1287: () => { getHeight: () => number };
            method_1437: (arg0: unknown) => void;
            method_615: (arg0: unknown) => void;
            method_1432: () => Float32Array<ArrayBufferLike>;
        } | null;
        this.parent = arg1 as { method_1639: unknown } | null;
        this.world = arg2 as {
            method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
            method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
        this.field_83 = arg3;
        this.level = arg4;
    } else {
        throw new Error('1082 ');
    }
    BrowserRuntime.method_16(this, class_74);
} as {
    // 783 obf: bootstrap.sx.<init>
    new (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): Entity;

    // 783 obf: bootstrap.sx.<init>
    (this: Entity, arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void;
    // 783 obf: bootstrap.sx.prototype
    prototype: Pick<
        Entity,
        | 'method_1337'
        | 'method_1458'
        | 'method_1445'
        | 'method_53'
        | 'method_1628'
        | 'method_1629'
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
        | 'method_1287'
        | 'method_1437'
        | 'method_1434'
        | 'method_1640'
        | 'method_1641'
        | 'method_1642'
        | 'method_1643'
        | 'method_1644'
        | 'method_745'
        | 'getWorldPosition'
        | 'method_1645'
        | 'method_1646'
        | 'method_1647'
        | 'method_1648'
        | 'method_1649'
        | 'method_1650'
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
    >;
};
BrowserRuntime.method_15(class_74, Entity);
// 783 obf: bootstrap.sx
class EntityMethods {
    // 783 obf: bootstrap.sx._fqd
    method_1337(this: Entity): unknown {
        return this.node;
    }

    // 783 obf: bootstrap.sx._fqf
    method_1458(this: Entity): unknown {
        return this.parent;
    }

    // 783 obf: bootstrap.sx._fqg
    method_1445(this: Entity, arg0: unknown): void {
        this.parent = arg0 as { method_1639: unknown } | null;
    }

    // 783 obf: bootstrap.sx._fqh
    method_53(this: Entity): number {
        return this.field_83;
    }

    // 783 obf: bootstrap.sx._fqj
    method_1628(this: Entity): number {
        return this.level;
    }

    // 783 obf: bootstrap.sx._fqk
    method_1629(this: Entity, arg0: number): void {
        this.level = arg0;
    }

    // 783 obf: bootstrap.sx._fql
    method_1630(this: Entity): unknown {
        return this.field_1663;
    }

    // 783 obf: bootstrap.sx._fqn
    method_1631(this: Entity, arg0: number | null | undefined): void {
        this.field_1663 = arg0;
    }

    // 783 obf: bootstrap.sx._fqo
    method_1632(this: Entity): unknown {
        return this.world;
    }

    // 783 obf: bootstrap.sx._fqq
    method_1633(this: Entity, arg0: unknown): void {
        this.world = arg0 as {
            method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
            method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
    }

    // 783 obf: bootstrap.sx._fqs
    method_1634(this: Entity): number {
        return this.field_1664;
    }

    // 783 obf: bootstrap.sx._fqt
    method_1635(this: Entity, arg0: number): void {
        this.field_1664 = arg0;
    }

    // 783 obf: bootstrap.sx._fqv
    method_1636(this: Entity): number {
        return this.field_1665;
    }

    // 783 obf: bootstrap.sx._fqw
    method_1637(this: Entity, arg0: number): void {
        this.field_1665 = arg0;
    }

    // 783 obf: bootstrap.sx._fqx
    method_1638(this: Entity): boolean {
        return this.field_1665 === this.field_1664;
    }

    // 783 obf: bootstrap.sx._fqz
    method_1639(this: Entity, arg0: number): void {
        this.field_1664 += arg0;
        if (this.field_1664 > LODLevel.field_1522) {
            this.field_1664 = LODLevel.field_1522;
        }
        if (this.parent !== null && this.parent.method_1639 !== undefined) {
            (this.parent.method_1639 as ((arg0: number) => void) & typeof this.parent.method_1639)(arg0);
        }
    }

    // 783 obf: bootstrap.sx._frb
    method_1287(this: Entity): { getHeight: () => number } {
        return this.node!.method_1287();
    }

    // 783 obf: bootstrap.sx._frd
    method_1437(this: Entity, arg0: Float32Array): void {
        this.node!.method_1437(arg0);
    }

    // 783 obf: bootstrap.sx._frf
    method_1434(this: Entity): boolean {
        return this.field_1666;
    }

    // 783 obf: bootstrap.sx._frg
    method_1640(this: Entity, arg0: boolean): void {
        this.field_1666 = arg0;
    }

    // 783 obf: bootstrap.sx._frh
    method_1641(this: Entity): unknown {
        return this.field_1667;
    }

    // 783 obf: bootstrap.sx._fri
    method_1642(this: Entity, arg0: unknown): void {
        this.field_1667 = arg0;
    }

    // 783 obf: bootstrap.sx._frk
    method_1643(this: Entity): boolean {
        return this.field_1668;
    }

    // 783 obf: bootstrap.sx._frm
    method_1644(this: Entity, arg0: boolean): void {
        this.field_1668 = arg0;
    }

    // 783 obf: bootstrap.sx._bda
    method_745(this: Entity, arg0: Float32Array): void {
        this.node!.method_615(arg0);
    }

    // 783 obf: bootstrap.sx.getWorldPosition
    getWorldPosition(this: Entity): unknown {
        return this.node!.method_1432();
    }

    // 783 obf: bootstrap.sx._frn
    method_1645(this: Entity): number {
        return this.field_1669;
    }

    // 783 obf: bootstrap.sx._fro
    method_1646(this: Entity, arg0: number): void {
        this.field_1669 = arg0;
    }

    // 783 obf: bootstrap.sx._is
    method_1647(): void {}

    // 783 obf: bootstrap.sx._ir
    method_1648(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {}

    // 783 obf: bootstrap.sx._frq
    method_1649(this: Entity, arg0: unknown): boolean {
        if (this.field_1670 === arg0) {
            return false;
        }
        this.field_1670 = arg0;
        return true;
    }

    // 783 obf: bootstrap.sx._frt
    method_1650(this: Entity): boolean {
        return this.field_1671;
    }

    // 783 obf: bootstrap.sx._fru
    method_1651(this: Entity, arg0: boolean): void {
        this.field_1671 = arg0;
    }

    // 783 obf: bootstrap.sx._frv
    method_1652(this: Entity): boolean {
        return this.field_1672;
    }

    // 783 obf: bootstrap.sx._frw
    method_1653(this: Entity, arg0: boolean): void {
        this.field_1672 = arg0;
    }

    // 783 obf: bootstrap.sx._fry
    method_1654(this: Entity): boolean {
        return this.field_1673;
    }

    // 783 obf: bootstrap.sx._frz
    method_1655(this: Entity, arg0: boolean): void {
        this.field_1673 = arg0;
    }

    // 783 obf: bootstrap.sx._fsb
    method_1656(this: Entity, arg0?: number, arg1?: number): number {
        if (arg0 === undefined && arg1 === undefined) {
            const var1 = this.node!.method_1432();
            arg0 = var1[0];
            arg1 = var1[2];
        }
        let var2 = this.level;
        if (this.world !== null && this.world.method_1669().method_1670(Math.floor(arg0! / MapConstants.field_1586), Math.floor(arg1! / MapConstants.field_1586))) {
            var2++;
        }
        return var2;
    }

    // 783 obf: bootstrap.sx._fsc
    method_1657(this: Entity, arg0: Float32Array, arg1: boolean): number {
        const var1 = this.method_1656(arg0[0], arg0[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.method_1671().method_1672(var1, arg0[0], arg0[2], true, arg1);
        }
    }

    // 783 obf: bootstrap.sx._fsd
    method_1658(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1432();
        field_5102[0] = var1[0] + arg0;
        field_5102[1] = var1[1];
        field_5102[2] = var1[2] + arg1;
        return this.method_1657(field_5102, arg2) - field_5102[1];
    }

    // 783 obf: bootstrap.sx._fsg
    method_1659(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1432();
        field_5102[0] = var1[0] + arg0;
        field_5102[2] = var1[2] + arg1;
        return this.method_1657(field_5102, arg2);
    }

    // 783 obf: bootstrap.sx._fsi
    method_1660(this: Entity, arg0: Float32Array): number {
        const var1 = this.method_1656(arg0[0], arg0[2]);
        if (var1 + 1 < MapConstants.field_373) {
            if (this.world === null) {
                return -1;
            } else {
                return (this.world.method_1671().method_1672 as (arg0: number, arg1: number, arg2: number, arg3: boolean) => number)(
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

    // 783 obf: bootstrap.sx._fsj
    method_1661(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1432();
        field_5102[0] = var1[0] + arg0;
        field_5102[1] = var1[1];
        field_5102[2] = var1[2] + arg1;
        let var2 = this.method_1660(field_5102);
        if (var2 !== -1) {
            var2 -= field_5102[1];
        }
        return var2;
    }

    // 783 obf: bootstrap.sx._fsk
    method_1662(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1432();
        field_5102[0] = var1[0] + arg0;
        field_5102[2] = var1[2] + arg1;
        return this.method_1660(field_5102);
    }

    // 783 obf: bootstrap.sx._fsm
    method_1663(this: Entity): number {
        const var1 = this.method_1287();
        if (var1 !== undefined) {
            return var1.getHeight();
        } else {
            return 0;
        }
    }

    // 783 obf: bootstrap.sx._je
    method_1664(): undefined {
        return undefined;
    }

    // 783 obf: bootstrap.sx._fso
    method_1665(this: Entity): undefined {
        if (this.field_1659 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1660!.length; var1++) {
            const var2 = this.field_1660![var1];
            if (var2.field_1661 !== undefined) {
                (var2.field_1661 as { method_1347: () => void }).method_1347();
                (SoundSystem.method_1626 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1626)(var2.field_1661);
            }
        }
        this.field_1660 = undefined;
        this.field_1659 = 0;
    }

    // 783 obf: bootstrap.sx._fsq
    method_1666(this: Entity): undefined {
        if (this.field_1659 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1660!.length; var1++) {
            let var2 = true;
            const var3 = this.field_1660![var1];
            if (var3.field_1661 !== undefined) {
                var2 = false;
                (var3.field_1661 as { method_740: () => void }).method_740();
                const var4 = (var3.field_1661 as { method_1396: () => number }).method_1396();
                if (var4 === SoundInstanceState.field_1427) {
                    var2 = true;
                    (SoundSystem.method_1626 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1626)(var3.field_1661);
                } else if (var4 === SoundInstanceState.field_1426) {
                    (
                        SoundSystem.method_1615 as ((arg0: {} | null) => ReturnType<typeof SoundSystem.method_1615>) &
                            typeof SoundSystem.method_1615
                    )(var3.field_1661);
                }

                if (var2) {
                    this.field_1660![var1].field_1661 = undefined;
                    this.field_1659--;
                }
            }
        }
    }

    // 783 obf: bootstrap.sx._fss
    method_1667(this: Entity, arg0: number): boolean {
        if (this.field_1659 === 0) {
            return false;
        }
        for (let var1 = 0; var1 < this.field_1660!.length; var1++) {
            if (this.field_1660![var1].field_1661 !== undefined && this.field_1660![var1].field_1662 === arg0) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.sx._fst
    method_1668(this: Entity, arg0: unknown, arg1: number): undefined {
        if (this.field_1660 === undefined) {
            this.field_1660 = [
                {
                    field_1661: arg0,
                    field_1662: arg1
                }
            ];
            this.field_1659 = 1;
            return;
        }
        for (let var1 = 0; var1 < this.field_1660.length; var1++) {
            const var2 = this.field_1660[var1];
            if (var2.field_1661 === undefined) {
                var2.field_1661 = arg0;
                var2.field_1662 = arg1;
                this.field_1659++;
                return;
            }
        }
        this.field_1660.push({
            field_1661: arg0,
            field_1662: arg1
        });
        this.field_1659++;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Entity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
