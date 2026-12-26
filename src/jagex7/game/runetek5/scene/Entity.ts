import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { MapConstants } from '../../../constants/MapConstants';
import { class_1 } from '../../../unidentified/class_1';
import { SoundSystem } from '../audio/SoundSystem';
import { LODLevel } from '../lod/LODLevel';

// 831 obf: bootstrap.on
export interface Entity {
    // 831 obf: bootstrap.on._fwu
    method_1290(): unknown;

    // 831 obf: bootstrap.on._fww
    method_645(): unknown;

    // 831 obf: bootstrap.on._fwy
    method_1636(arg0: unknown): void;

    // 831 obf: bootstrap.on._fxa
    method_181(): number;

    // 831 obf: bootstrap.on._fxc
    method_1637(): number;

    // 831 obf: bootstrap.on._fxd
    method_1638(arg0: number): void;

    // 831 obf: bootstrap.on._fxf
    method_1639(): unknown;

    // 831 obf: bootstrap.on._fxg
    method_1640(arg0: unknown): void;

    // 831 obf: bootstrap.on._fxh
    method_1641(): unknown;

    // 831 obf: bootstrap.on._fxi
    method_1642(arg0: unknown): void;

    // 831 obf: bootstrap.on._fxk
    method_1643(): number;

    // 831 obf: bootstrap.on._fxm
    method_1644(arg0: number): void;

    // 831 obf: bootstrap.on._fxo
    method_1645(): number;

    // 831 obf: bootstrap.on._fxp
    method_1646(arg0: number): void;

    // 831 obf: bootstrap.on._fxr
    method_1647(): boolean;

    // 831 obf: bootstrap.on._fxt
    method_1648(arg0: number): void;

    // 831 obf: bootstrap.on._fxu
    method_1024(): { getHeight: () => number };

    // 831 obf: bootstrap.on._fxv
    method_1649(arg0: unknown): void;

    // 831 obf: bootstrap.on._fxx
    method_1635(): boolean;

    // 831 obf: bootstrap.on._fxy
    method_1650(arg0: boolean): void;

    // 831 obf: bootstrap.on._fxz
    method_1651(): unknown;

    // 831 obf: bootstrap.on._fya
    method_1652(arg0: unknown): void;

    // 831 obf: bootstrap.on._fyb
    method_1653(): boolean;

    // 831 obf: bootstrap.on._fyd
    method_1654(arg0: boolean): void;

    // 831 obf: bootstrap.on._bdx
    method_942(arg0: unknown): void;

    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition(): unknown;

    // 831 obf: bootstrap.on._fyf
    method_1655(): number;

    // 831 obf: bootstrap.on._fyh
    method_1656(arg0: number): void;

    // 831 obf: bootstrap.on._jc
    method_1657(): void;

    // 831 obf: bootstrap.on._ja
    method_1369(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void;

    // 831 obf: bootstrap.on._fyi
    method_1658(arg0: unknown): boolean;

    // 831 obf: bootstrap.on._fyl
    method_1659(): boolean;

    // 831 obf: bootstrap.on._fym
    method_1660(arg0: boolean): void;

    // 831 obf: bootstrap.on._fyo
    method_1661(): boolean;

    // 831 obf: bootstrap.on._fyq
    method_1662(arg0: boolean): void;

    // 831 obf: bootstrap.on._fys
    method_1663(): boolean;

    // 831 obf: bootstrap.on._fyu
    method_1664(arg0: boolean): void;

    // 831 obf: bootstrap.on._fyw
    method_1665(arg0?: number, arg1?: number): number;

    // 831 obf: bootstrap.on._fyy
    method_1666(arg0: Float32Array, arg1: unknown): number;

    // 831 obf: bootstrap.on._fza
    method_1667(arg0: number, arg1: number, arg2: unknown): number;

    // 831 obf: bootstrap.on._fzd
    method_1668(arg0: number, arg1: number, arg2: unknown): number;

    // 831 obf: bootstrap.on._fze
    method_1669(arg0: Float32Array): number;

    // 831 obf: bootstrap.on._fzf
    method_1670(arg0: number, arg1: number): number;

    // 831 obf: bootstrap.on._fzh
    method_1671(arg0: number, arg1: number): number;

    // 831 obf: bootstrap.on._fzj
    method_1672(): number;

    // 831 obf: bootstrap.on._jm
    method_1673(): undefined;

    // 831 obf: bootstrap.on._fzl
    method_1674(): undefined;

    // 831 obf: bootstrap.on._fzn
    method_1675(): undefined;

    // 831 obf: bootstrap.on._fzq
    method_1676(arg0: unknown): boolean;

    // 831 obf: bootstrap.on._fzs
    method_1677(arg0: unknown, arg1: unknown): undefined;
    // 831 obf: bootstrap.on.node
    node: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwc
    field_1020: number;
    // 831 obf: bootstrap.on._fwd
    field_2156: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
    // 831 obf: bootstrap.on._cut
    world: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 831 obf: bootstrap.on._fwg
    field_2161: number;
    // 831 obf: bootstrap.on._fwi
    field_2162: number;
    // 831 obf: bootstrap.on._fwj
    field_2163: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170: boolean;
}

// 831 obf: bootstrap.on

// 831 obf: bootstrap.on.a
const field_5523 = new Float32Array(3);

// 831 obf: bootstrap.on.<init>
// 831 obf: bootstrap.on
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
    this.field_1020 = -1;
    this.field_2156 = 0;
    this.field_2157 = undefined;
    this.level = -1;
    this.field_2160;
    this.world = null;
    this.field_2161 = LODLevel.field_288;
    this.field_2162 = LODLevel.field_288;
    this.field_2163 = false;
    this.field_2164 = undefined;
    this.field_2165 = false;
    this.field_2166 = 0;
    this.field_2167;
    this.field_2168 = false;
    this.field_2169 = false;
    this.field_2170 = true;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
        this.node = arg0 as {
            method_1024: () => { getHeight: () => number };
            method_1649: (arg0: unknown) => void;
            method_375: (arg0: unknown) => void;
            method_1678: () => Float32Array<ArrayBufferLike>;
        } | null;
        this.parent = arg1 as { method_1648: unknown } | null;
        this.world = arg2 as {
            method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
            method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
        this.field_1020 = arg3;
        this.level = arg4;
    } else {
        throw new Error('188 ');
    }
    BrowserRuntime.method_36(this, class_1);
} as {
    // 831 obf: bootstrap.on.<init>
    new (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): Entity;

    // 831 obf: bootstrap.on.<init>
    (this: Entity, arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void;
    // 831 obf: bootstrap.on.prototype
    prototype: Pick<
        Entity,
        | 'method_1290'
        | 'method_645'
        | 'method_1636'
        | 'method_181'
        | 'method_1637'
        | 'method_1638'
        | 'method_1639'
        | 'method_1640'
        | 'method_1641'
        | 'method_1642'
        | 'method_1643'
        | 'method_1644'
        | 'method_1645'
        | 'method_1646'
        | 'method_1647'
        | 'method_1648'
        | 'method_1024'
        | 'method_1649'
        | 'method_1635'
        | 'method_1650'
        | 'method_1651'
        | 'method_1652'
        | 'method_1653'
        | 'method_1654'
        | 'method_942'
        | 'getWorldPosition'
        | 'method_1655'
        | 'method_1656'
        | 'method_1657'
        | 'method_1369'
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
        | 'method_1671'
        | 'method_1672'
        | 'method_1673'
        | 'method_1674'
        | 'method_1675'
        | 'method_1676'
        | 'method_1677'
    >;
};
BrowserRuntime.method_35(class_1, Entity);
// 831 obf: bootstrap.on
class EntityMethods {
    // 831 obf: bootstrap.on._fwu
    method_1290(this: Entity): unknown {
        return this.node;
    }

    // 831 obf: bootstrap.on._fww
    method_645(this: Entity): unknown {
        return this.parent;
    }

    // 831 obf: bootstrap.on._fwy
    method_1636(this: Entity, arg0: unknown): void {
        this.parent = arg0 as { method_1648: unknown } | null;
    }

    // 831 obf: bootstrap.on._fxa
    method_181(this: Entity): number {
        return this.field_1020;
    }

    // 831 obf: bootstrap.on._fxc
    method_1637(this: Entity): number {
        return this.level;
    }

    // 831 obf: bootstrap.on._fxd
    method_1638(this: Entity, arg0: number): void {
        this.level = arg0;
    }

    // 831 obf: bootstrap.on._fxf
    method_1639(this: Entity): unknown {
        return this.field_2160;
    }

    // 831 obf: bootstrap.on._fxg
    method_1640(this: Entity, arg0: number | null | undefined): void {
        this.field_2160 = arg0;
    }

    // 831 obf: bootstrap.on._fxh
    method_1641(this: Entity): unknown {
        return this.world;
    }

    // 831 obf: bootstrap.on._fxi
    method_1642(this: Entity, arg0: unknown): void {
        this.world = arg0 as {
            method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
            method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
    }

    // 831 obf: bootstrap.on._fxk
    method_1643(this: Entity): number {
        return this.field_2161;
    }

    // 831 obf: bootstrap.on._fxm
    method_1644(this: Entity, arg0: number): void {
        this.field_2161 = arg0;
    }

    // 831 obf: bootstrap.on._fxo
    method_1645(this: Entity): number {
        return this.field_2162;
    }

    // 831 obf: bootstrap.on._fxp
    method_1646(this: Entity, arg0: number): void {
        this.field_2162 = arg0;
    }

    // 831 obf: bootstrap.on._fxr
    method_1647(this: Entity): boolean {
        return this.field_2162 === this.field_2161;
    }

    // 831 obf: bootstrap.on._fxt
    method_1648(this: Entity, arg0: number): void {
        this.field_2161 += arg0;
        if (this.field_2161 > LODLevel.field_288) {
            this.field_2161 = LODLevel.field_288;
        }
        if (this.parent !== null && this.parent.method_1648 !== undefined) {
            (this.parent.method_1648 as ((arg0: number) => void) & typeof this.parent.method_1648)(arg0);
        }
    }

    // 831 obf: bootstrap.on._fxu
    method_1024(this: Entity): { getHeight: () => number } {
        return this.node!.method_1024();
    }

    // 831 obf: bootstrap.on._fxv
    method_1649(this: Entity, arg0: Float32Array): void {
        this.node!.method_1649(arg0);
    }

    // 831 obf: bootstrap.on._fxx
    method_1635(this: Entity): boolean {
        return this.field_2163;
    }

    // 831 obf: bootstrap.on._fxy
    method_1650(this: Entity, arg0: boolean): void {
        this.field_2163 = arg0;
    }

    // 831 obf: bootstrap.on._fxz
    method_1651(this: Entity): unknown {
        return this.field_2164;
    }

    // 831 obf: bootstrap.on._fya
    method_1652(this: Entity, arg0: unknown): void {
        this.field_2164 = arg0;
    }

    // 831 obf: bootstrap.on._fyb
    method_1653(this: Entity): boolean {
        return this.field_2165;
    }

    // 831 obf: bootstrap.on._fyd
    method_1654(this: Entity, arg0: boolean): void {
        this.field_2165 = arg0;
    }

    // 831 obf: bootstrap.on._bdx
    method_942(this: Entity, arg0: Float32Array): void {
        this.node!.method_375(arg0);
    }

    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition(this: Entity): unknown {
        return this.node!.method_1678();
    }

    // 831 obf: bootstrap.on._fyf
    method_1655(this: Entity): number {
        return this.field_2166;
    }

    // 831 obf: bootstrap.on._fyh
    method_1656(this: Entity, arg0: number): void {
        this.field_2166 = arg0;
    }

    // 831 obf: bootstrap.on._jc
    method_1657(): void {}

    // 831 obf: bootstrap.on._ja
    method_1369(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {}

    // 831 obf: bootstrap.on._fyi
    method_1658(this: Entity, arg0: unknown): boolean {
        if (this.field_2167 === arg0) {
            return false;
        }
        this.field_2167 = arg0;
        return true;
    }

    // 831 obf: bootstrap.on._fyl
    method_1659(this: Entity): boolean {
        return this.field_2168;
    }

    // 831 obf: bootstrap.on._fym
    method_1660(this: Entity, arg0: boolean): void {
        this.field_2168 = arg0;
    }

    // 831 obf: bootstrap.on._fyo
    method_1661(this: Entity): boolean {
        return this.field_2169;
    }

    // 831 obf: bootstrap.on._fyq
    method_1662(this: Entity, arg0: boolean): void {
        this.field_2169 = arg0;
    }

    // 831 obf: bootstrap.on._fys
    method_1663(this: Entity): boolean {
        return this.field_2170;
    }

    // 831 obf: bootstrap.on._fyu
    method_1664(this: Entity, arg0: boolean): void {
        this.field_2170 = arg0;
    }

    // 831 obf: bootstrap.on._fyw
    method_1665(this: Entity, arg0?: number, arg1?: number): number {
        if (arg0 === undefined && arg1 === undefined) {
            const var1 = this.node!.method_1678();
            arg0 = var1[0];
            arg1 = var1[2];
        }
        let var2 = this.level;
        if (this.world !== null && this.world.method_1679().method_1680(Math.floor(arg0! / MapConstants.field_912), Math.floor(arg1! / MapConstants.field_912))) {
            var2++;
        }
        return var2;
    }

    // 831 obf: bootstrap.on._fyy
    method_1666(this: Entity, arg0: Float32Array, arg1: boolean): number {
        const var1 = this.method_1665(arg0[0], arg0[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.method_1681().method_1682(var1, arg0[0], arg0[2], true, arg1);
        }
    }

    // 831 obf: bootstrap.on._fza
    method_1667(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1678();
        field_5523[0] = var1[0] + arg0;
        field_5523[1] = var1[1];
        field_5523[2] = var1[2] + arg1;
        return this.method_1666(field_5523, arg2) - field_5523[1];
    }

    // 831 obf: bootstrap.on._fzd
    method_1668(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1678();
        field_5523[0] = var1[0] + arg0;
        field_5523[2] = var1[2] + arg1;
        return this.method_1666(field_5523, arg2);
    }

    // 831 obf: bootstrap.on._fze
    method_1669(this: Entity, arg0: Float32Array): number {
        const var1 = this.method_1665(arg0[0], arg0[2]);
        if (var1 + 1 < MapConstants.field_649) {
            if (this.world === null) {
                return -1;
            } else {
                return (this.world.method_1681().method_1682 as (arg0: number, arg1: number, arg2: number, arg3: boolean) => number)(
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

    // 831 obf: bootstrap.on._fzf
    method_1670(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1678();
        field_5523[0] = var1[0] + arg0;
        field_5523[1] = var1[1];
        field_5523[2] = var1[2] + arg1;
        let var2 = this.method_1669(field_5523);
        if (var2 !== -1) {
            var2 -= field_5523[1];
        }
        return var2;
    }

    // 831 obf: bootstrap.on._fzh
    method_1671(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1678();
        field_5523[0] = var1[0] + arg0;
        field_5523[2] = var1[2] + arg1;
        return this.method_1669(field_5523);
    }

    // 831 obf: bootstrap.on._fzj
    method_1672(this: Entity): number {
        const var1 = this.method_1024();
        if (var1 !== undefined) {
            return var1.getHeight();
        } else {
            return 0;
        }
    }

    // 831 obf: bootstrap.on._jm
    method_1673(): undefined {
        return undefined;
    }

    // 831 obf: bootstrap.on._fzl
    method_1674(this: Entity): undefined {
        if (this.field_2156 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_2157!.length; var1++) {
            const var2 = this.field_2157![var1];
            if (var2.field_2158 !== undefined) {
                (var2.field_2158 as { method_1229: () => void }).method_1229();
                (SoundSystem.method_1480 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1480)(var2.field_2158);
            }
        }
        this.field_2157 = undefined;
        this.field_2156 = 0;
    }

    // 831 obf: bootstrap.on._fzn
    method_1675(this: Entity): undefined {
        if (this.field_2156 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_2157!.length; var1++) {
            let var2 = true;
            const var3 = this.field_2157![var1];
            if (var3.field_2158 !== undefined) {
                var2 = false;
                (var3.field_2158 as { method_1177: () => void }).method_1177();
                const var4 = (var3.field_2158 as { method_1210: () => number }).method_1210();
                if (var4 === SoundInstanceState.field_1630) {
                    var2 = true;
                    (SoundSystem.method_1480 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1480)(var3.field_2158);
                } else if (var4 === SoundInstanceState.field_1629) {
                    (
                        SoundSystem.method_1469 as ((arg0: {} | null) => ReturnType<typeof SoundSystem.method_1469>) &
                            typeof SoundSystem.method_1469
                    )(var3.field_2158);
                }

                if (var2) {
                    this.field_2157![var1].field_2158 = undefined;
                    this.field_2156--;
                }
            }
        }
    }

    // 831 obf: bootstrap.on._fzq
    method_1676(this: Entity, arg0: number): boolean {
        if (this.field_2156 === 0) {
            return false;
        }
        for (let var1 = 0; var1 < this.field_2157!.length; var1++) {
            if (this.field_2157![var1].field_2158 !== undefined && this.field_2157![var1].field_2159 === arg0) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.on._fzs
    method_1677(this: Entity, arg0: unknown, arg1: number): undefined {
        if (this.field_2157 === undefined) {
            this.field_2157 = [
                {
                    field_2158: arg0,
                    field_2159: arg1
                }
            ];
            this.field_2156 = 1;
            return;
        }
        for (let var1 = 0; var1 < this.field_2157.length; var1++) {
            const var2 = this.field_2157[var1];
            if (var2.field_2158 === undefined) {
                var2.field_2158 = arg0;
                var2.field_2159 = arg1;
                this.field_2156++;
                return;
            }
        }
        this.field_2157.push({
            field_2158: arg0,
            field_2159: arg1
        });
        this.field_2156++;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Entity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
