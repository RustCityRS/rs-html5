import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { MapConstants } from '../../../constants/MapConstants';
import { class_88 } from '../../../unidentified/class_88';
import { SoundSystem } from '../audio/SoundSystem';
import { LODLevel } from '../lod/LODLevel';

// 855 obf: bootstrap.qa
export interface Entity {
    // 855 obf: bootstrap.qa._fue
    method_1336(): unknown;

    // 855 obf: bootstrap.qa._fug
    method_1020(): unknown;

    // 855 obf: bootstrap.qa._fui
    method_1810(arg0: unknown): void;

    // 855 obf: bootstrap.qa._fuk
    method_89(): number;

    // 855 obf: bootstrap.qa._ful
    method_1151(): number;

    // 855 obf: bootstrap.qa._fum
    method_1811(arg0: number): void;

    // 855 obf: bootstrap.qa._fuo
    method_1812(): unknown;

    // 855 obf: bootstrap.qa._fup
    method_1813(arg0: unknown): void;

    // 855 obf: bootstrap.qa._fut
    method_1814(): unknown;

    // 855 obf: bootstrap.qa._fuu
    method_1815(arg0: unknown): void;

    // 855 obf: bootstrap.qa._fuv
    method_1816(): number;

    // 855 obf: bootstrap.qa._fuw
    method_1817(arg0: number): void;

    // 855 obf: bootstrap.qa._fuy
    method_1818(): number;

    // 855 obf: bootstrap.qa._fva
    method_1819(arg0: number): void;

    // 855 obf: bootstrap.qa._fvb
    method_1820(): boolean;

    // 855 obf: bootstrap.qa._fvc
    method_1821(arg0: number): void;

    // 855 obf: bootstrap.qa._fve
    method_976(): { getHeight: () => number };

    // 855 obf: bootstrap.qa._fvf
    method_1822(arg0: unknown): void;

    // 855 obf: bootstrap.qa._fvg
    method_1809(): boolean;

    // 855 obf: bootstrap.qa._fvh
    method_1823(arg0: boolean): void;

    // 855 obf: bootstrap.qa._fvj
    method_1824(): unknown;

    // 855 obf: bootstrap.qa._fvl
    method_1825(arg0: unknown): void;

    // 855 obf: bootstrap.qa._fvm
    method_1826(): boolean;

    // 855 obf: bootstrap.qa._fvn
    method_1827(arg0: boolean): void;

    // 855 obf: bootstrap.qa._bda
    method_229(arg0: unknown): void;

    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition(): unknown;

    // 855 obf: bootstrap.qa._fvp
    method_1828(): number;

    // 855 obf: bootstrap.qa._fvq
    method_1829(arg0: number): void;

    // 855 obf: bootstrap.qa._jc
    method_1830(): void;

    // 855 obf: bootstrap.qa._ja
    method_1736(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void;

    // 855 obf: bootstrap.qa._fvs
    method_1831(arg0: unknown): boolean;

    // 855 obf: bootstrap.qa._fvw
    method_1832(): boolean;

    // 855 obf: bootstrap.qa._fvx
    method_1833(arg0: boolean): void;

    // 855 obf: bootstrap.qa._fvz
    method_1834(): boolean;

    // 855 obf: bootstrap.qa._fwb
    method_1835(arg0: boolean): void;

    // 855 obf: bootstrap.qa._fwd
    method_1836(): boolean;

    // 855 obf: bootstrap.qa._fwf
    method_1837(arg0: boolean): void;

    // 855 obf: bootstrap.qa._fwg
    method_1838(arg0?: number, arg1?: number): number;

    // 855 obf: bootstrap.qa._fwi
    method_1839(arg0: Float32Array, arg1: unknown): number;

    // 855 obf: bootstrap.qa._fwk
    method_1840(arg0: number, arg1: number, arg2: unknown): number;

    // 855 obf: bootstrap.qa._fwo
    method_1841(arg0: number, arg1: number, arg2: unknown): number;

    // 855 obf: bootstrap.qa._fwq
    method_1842(arg0: Float32Array): number;

    // 855 obf: bootstrap.qa._fwr
    method_1843(arg0: number, arg1: number): number;

    // 855 obf: bootstrap.qa._fwt
    method_1844(arg0: number, arg1: number): number;

    // 855 obf: bootstrap.qa._fwv
    method_1845(): number;

    // 855 obf: bootstrap.qa._jl
    method_1846(): undefined;

    // 855 obf: bootstrap.qa._fwx
    method_1847(): undefined;

    // 855 obf: bootstrap.qa._fwy
    method_1848(): undefined;

    // 855 obf: bootstrap.qa._fxb
    method_1849(arg0: unknown): boolean;

    // 855 obf: bootstrap.qa._fxc
    method_1850(arg0: unknown, arg1: unknown): undefined;
    // 855 obf: bootstrap.qa.node
    node: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftj
    field_127: number;
    // 855 obf: bootstrap.qa._ftk
    field_2097: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.qa._ckf
    world: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 855 obf: bootstrap.qa._ftn
    field_2102: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111: boolean;
}

// 855 obf: bootstrap.qa

// 855 obf: bootstrap.qa.a
const field_5619 = new Float32Array(3);

// 855 obf: bootstrap.qa.<init>
// 855 obf: bootstrap.qa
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
    this.field_127 = -1;
    this.field_2097 = 0;
    this.field_2098 = undefined;
    this.level = -1;
    this.field_2101;
    this.world = null;
    this.field_2102 = LODLevel.field_326;
    this.field_2103 = LODLevel.field_326;
    this.field_2104 = false;
    this.field_2105 = undefined;
    this.field_2106 = false;
    this.field_2107 = 0;
    this.field_2108;
    this.field_2109 = false;
    this.field_2110 = false;
    this.field_2111 = true;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
        this.node = arg0 as {
            method_976: () => { getHeight: () => number };
            method_1822: (arg0: unknown) => void;
            method_343: (arg0: unknown) => void;
            method_1335: () => Float32Array<ArrayBufferLike>;
        } | null;
        this.parent = arg1 as { method_1821: unknown } | null;
        this.world = arg2 as {
            method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
            method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
        this.field_127 = arg3;
        this.level = arg4;
    } else {
        throw new Error('979 ');
    }
    BrowserRuntime.method_16(this, class_88);
} as {
    // 855 obf: bootstrap.qa.<init>
    new (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): Entity;

    // 855 obf: bootstrap.qa.<init>
    (this: Entity, arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void;
    // 855 obf: bootstrap.qa.prototype
    prototype: Pick<
        Entity,
        | 'method_1336'
        | 'method_1020'
        | 'method_1810'
        | 'method_89'
        | 'method_1151'
        | 'method_1811'
        | 'method_1812'
        | 'method_1813'
        | 'method_1814'
        | 'method_1815'
        | 'method_1816'
        | 'method_1817'
        | 'method_1818'
        | 'method_1819'
        | 'method_1820'
        | 'method_1821'
        | 'method_976'
        | 'method_1822'
        | 'method_1809'
        | 'method_1823'
        | 'method_1824'
        | 'method_1825'
        | 'method_1826'
        | 'method_1827'
        | 'method_229'
        | 'getWorldPosition'
        | 'method_1828'
        | 'method_1829'
        | 'method_1830'
        | 'method_1736'
        | 'method_1831'
        | 'method_1832'
        | 'method_1833'
        | 'method_1834'
        | 'method_1835'
        | 'method_1836'
        | 'method_1837'
        | 'method_1838'
        | 'method_1839'
        | 'method_1840'
        | 'method_1841'
        | 'method_1842'
        | 'method_1843'
        | 'method_1844'
        | 'method_1845'
        | 'method_1846'
        | 'method_1847'
        | 'method_1848'
        | 'method_1849'
        | 'method_1850'
    >;
};
BrowserRuntime.method_15(class_88, Entity);
// 855 obf: bootstrap.qa
class EntityMethods {
    // 855 obf: bootstrap.qa._fue
    method_1336(this: Entity): unknown {
        return this.node;
    }

    // 855 obf: bootstrap.qa._fug
    method_1020(this: Entity): unknown {
        return this.parent;
    }

    // 855 obf: bootstrap.qa._fui
    method_1810(this: Entity, arg0: unknown): void {
        this.parent = arg0 as { method_1821: unknown } | null;
    }

    // 855 obf: bootstrap.qa._fuk
    method_89(this: Entity): number {
        return this.field_127;
    }

    // 855 obf: bootstrap.qa._ful
    method_1151(this: Entity): number {
        return this.level;
    }

    // 855 obf: bootstrap.qa._fum
    method_1811(this: Entity, arg0: number): void {
        this.level = arg0;
    }

    // 855 obf: bootstrap.qa._fuo
    method_1812(this: Entity): unknown {
        return this.field_2101;
    }

    // 855 obf: bootstrap.qa._fup
    method_1813(this: Entity, arg0: number | null | undefined): void {
        this.field_2101 = arg0;
    }

    // 855 obf: bootstrap.qa._fut
    method_1814(this: Entity): unknown {
        return this.world;
    }

    // 855 obf: bootstrap.qa._fuu
    method_1815(this: Entity, arg0: unknown): void {
        this.world = arg0 as {
            method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
            method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
    }

    // 855 obf: bootstrap.qa._fuv
    method_1816(this: Entity): number {
        return this.field_2102;
    }

    // 855 obf: bootstrap.qa._fuw
    method_1817(this: Entity, arg0: number): void {
        this.field_2102 = arg0;
    }

    // 855 obf: bootstrap.qa._fuy
    method_1818(this: Entity): number {
        return this.field_2103;
    }

    // 855 obf: bootstrap.qa._fva
    method_1819(this: Entity, arg0: number): void {
        this.field_2103 = arg0;
    }

    // 855 obf: bootstrap.qa._fvb
    method_1820(this: Entity): boolean {
        return this.field_2103 === this.field_2102;
    }

    // 855 obf: bootstrap.qa._fvc
    method_1821(this: Entity, arg0: number): void {
        this.field_2102 += arg0;
        if (this.field_2102 > LODLevel.field_326) {
            this.field_2102 = LODLevel.field_326;
        }
        if (this.parent !== null && this.parent.method_1821 !== undefined) {
            (this.parent.method_1821 as ((arg0: number) => void) & typeof this.parent.method_1821)(arg0);
        }
    }

    // 855 obf: bootstrap.qa._fve
    method_976(this: Entity): { getHeight: () => number } {
        return this.node!.method_976();
    }

    // 855 obf: bootstrap.qa._fvf
    method_1822(this: Entity, arg0: Float32Array): void {
        this.node!.method_1822(arg0);
    }

    // 855 obf: bootstrap.qa._fvg
    method_1809(this: Entity): boolean {
        return this.field_2104;
    }

    // 855 obf: bootstrap.qa._fvh
    method_1823(this: Entity, arg0: boolean): void {
        this.field_2104 = arg0;
    }

    // 855 obf: bootstrap.qa._fvj
    method_1824(this: Entity): unknown {
        return this.field_2105;
    }

    // 855 obf: bootstrap.qa._fvl
    method_1825(this: Entity, arg0: unknown): void {
        this.field_2105 = arg0;
    }

    // 855 obf: bootstrap.qa._fvm
    method_1826(this: Entity): boolean {
        return this.field_2106;
    }

    // 855 obf: bootstrap.qa._fvn
    method_1827(this: Entity, arg0: boolean): void {
        this.field_2106 = arg0;
    }

    // 855 obf: bootstrap.qa._bda
    method_229(this: Entity, arg0: Float32Array): void {
        this.node!.method_343(arg0);
    }

    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition(this: Entity): unknown {
        return this.node!.method_1335();
    }

    // 855 obf: bootstrap.qa._fvp
    method_1828(this: Entity): number {
        return this.field_2107;
    }

    // 855 obf: bootstrap.qa._fvq
    method_1829(this: Entity, arg0: number): void {
        this.field_2107 = arg0;
    }

    // 855 obf: bootstrap.qa._jc
    method_1830(): void {}

    // 855 obf: bootstrap.qa._ja
    method_1736(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {}

    // 855 obf: bootstrap.qa._fvs
    method_1831(this: Entity, arg0: unknown): boolean {
        if (this.field_2108 === arg0) {
            return false;
        }
        this.field_2108 = arg0;
        return true;
    }

    // 855 obf: bootstrap.qa._fvw
    method_1832(this: Entity): boolean {
        return this.field_2109;
    }

    // 855 obf: bootstrap.qa._fvx
    method_1833(this: Entity, arg0: boolean): void {
        this.field_2109 = arg0;
    }

    // 855 obf: bootstrap.qa._fvz
    method_1834(this: Entity): boolean {
        return this.field_2110;
    }

    // 855 obf: bootstrap.qa._fwb
    method_1835(this: Entity, arg0: boolean): void {
        this.field_2110 = arg0;
    }

    // 855 obf: bootstrap.qa._fwd
    method_1836(this: Entity): boolean {
        return this.field_2111;
    }

    // 855 obf: bootstrap.qa._fwf
    method_1837(this: Entity, arg0: boolean): void {
        this.field_2111 = arg0;
    }

    // 855 obf: bootstrap.qa._fwg
    method_1838(this: Entity, arg0?: number, arg1?: number): number {
        if (arg0 === undefined && arg1 === undefined) {
            const var1 = this.node!.method_1335();
            arg0 = var1[0];
            arg1 = var1[2];
        }
        let var2 = this.level;
        if (this.world !== null && this.world.method_1328().method_1329(Math.floor(arg0! / MapConstants.field_1418), Math.floor(arg1! / MapConstants.field_1418))) {
            var2++;
        }
        return var2;
    }

    // 855 obf: bootstrap.qa._fwi
    method_1839(this: Entity, arg0: Float32Array, arg1: boolean): number {
        const var1 = this.method_1838(arg0[0], arg0[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.method_1330().method_1331(var1, arg0[0], arg0[2], true, arg1);
        }
    }

    // 855 obf: bootstrap.qa._fwk
    method_1840(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1335();
        field_5619[0] = var1[0] + arg0;
        field_5619[1] = var1[1];
        field_5619[2] = var1[2] + arg1;
        return this.method_1839(field_5619, arg2) - field_5619[1];
    }

    // 855 obf: bootstrap.qa._fwo
    method_1841(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1335();
        field_5619[0] = var1[0] + arg0;
        field_5619[2] = var1[2] + arg1;
        return this.method_1839(field_5619, arg2);
    }

    // 855 obf: bootstrap.qa._fwq
    method_1842(this: Entity, arg0: Float32Array): number {
        const var1 = this.method_1838(arg0[0], arg0[2]);
        if (var1 + 1 < MapConstants.field_722) {
            if (this.world === null) {
                return -1;
            } else {
                return (this.world.method_1330().method_1331 as (arg0: number, arg1: number, arg2: number, arg3: boolean) => number)(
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

    // 855 obf: bootstrap.qa._fwr
    method_1843(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1335();
        field_5619[0] = var1[0] + arg0;
        field_5619[1] = var1[1];
        field_5619[2] = var1[2] + arg1;
        let var2 = this.method_1842(field_5619);
        if (var2 !== -1) {
            var2 -= field_5619[1];
        }
        return var2;
    }

    // 855 obf: bootstrap.qa._fwt
    method_1844(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1335();
        field_5619[0] = var1[0] + arg0;
        field_5619[2] = var1[2] + arg1;
        return this.method_1842(field_5619);
    }

    // 855 obf: bootstrap.qa._fwv
    method_1845(this: Entity): number {
        const var1 = this.method_976();
        if (var1 !== undefined) {
            return var1.getHeight();
        } else {
            return 0;
        }
    }

    // 855 obf: bootstrap.qa._jl
    method_1846(): undefined {
        return undefined;
    }

    // 855 obf: bootstrap.qa._fwx
    method_1847(this: Entity): undefined {
        if (this.field_2097 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_2098!.length; var1++) {
            const var2 = this.field_2098![var1];
            if (var2.field_2099 !== undefined) {
                (var2.field_2099 as { method_1422: () => void }).method_1422();
                (SoundSystem.method_1686 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1686)(var2.field_2099);
            }
        }
        this.field_2098 = undefined;
        this.field_2097 = 0;
    }

    // 855 obf: bootstrap.qa._fwy
    method_1848(this: Entity): undefined {
        if (this.field_2097 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_2098!.length; var1++) {
            let var2 = true;
            const var3 = this.field_2098![var1];
            if (var3.field_2099 !== undefined) {
                var2 = false;
                (var3.field_2099 as { method_1407: () => void }).method_1407();
                const var4 = (var3.field_2099 as { method_1471: () => number }).method_1471();
                if (var4 === SoundInstanceState.field_1654) {
                    var2 = true;
                    (SoundSystem.method_1686 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1686)(var3.field_2099);
                } else if (var4 === SoundInstanceState.field_1653) {
                    (
                        SoundSystem.method_1675 as ((arg0: {} | null) => ReturnType<typeof SoundSystem.method_1675>) &
                            typeof SoundSystem.method_1675
                    )(var3.field_2099);
                }

                if (var2) {
                    this.field_2098![var1].field_2099 = undefined;
                    this.field_2097--;
                }
            }
        }
    }

    // 855 obf: bootstrap.qa._fxb
    method_1849(this: Entity, arg0: number): boolean {
        if (this.field_2097 === 0) {
            return false;
        }
        for (let var1 = 0; var1 < this.field_2098!.length; var1++) {
            if (this.field_2098![var1].field_2099 !== undefined && this.field_2098![var1].field_2100 === arg0) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.qa._fxc
    method_1850(this: Entity, arg0: unknown, arg1: number): undefined {
        if (this.field_2098 === undefined) {
            this.field_2098 = [
                {
                    field_2099: arg0,
                    field_2100: arg1
                }
            ];
            this.field_2097 = 1;
            return;
        }
        for (let var1 = 0; var1 < this.field_2098.length; var1++) {
            const var2 = this.field_2098[var1];
            if (var2.field_2099 === undefined) {
                var2.field_2099 = arg0;
                var2.field_2100 = arg1;
                this.field_2097++;
                return;
            }
        }
        this.field_2098.push({
            field_2099: arg0,
            field_2100: arg1
        });
        this.field_2097++;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Entity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
