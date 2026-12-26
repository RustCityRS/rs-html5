import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { MapConstants } from '../../../constants/MapConstants';
import { class_24 } from '../../../unidentified/class_24';
import { SoundSystem } from '../audio/SoundSystem';
import { LODLevel } from '../lod/LODLevel';

// 854 obf: bootstrap.bui
export interface Entity {
    // 854 obf: bootstrap.bui._fue
    method_1079(): unknown;

    // 854 obf: bootstrap.bui._fug
    method_778(): unknown;

    // 854 obf: bootstrap.bui._fuh
    method_1445(arg0: unknown): void;

    // 854 obf: bootstrap.bui._fui
    method_300(): number;

    // 854 obf: bootstrap.bui._fuk
    method_1446(): number;

    // 854 obf: bootstrap.bui._ful
    method_1447(arg0: number): void;

    // 854 obf: bootstrap.bui._fum
    method_1448(): unknown;

    // 854 obf: bootstrap.bui._fun
    method_1449(arg0: unknown): void;

    // 854 obf: bootstrap.bui._fuo
    method_1450(): unknown;

    // 854 obf: bootstrap.bui._fuq
    method_1451(arg0: unknown): void;

    // 854 obf: bootstrap.bui._fut
    method_1452(): number;

    // 854 obf: bootstrap.bui._fuv
    method_1453(arg0: number): void;

    // 854 obf: bootstrap.bui._fuw
    method_1454(): number;

    // 854 obf: bootstrap.bui._fuy
    method_1455(arg0: number): void;

    // 854 obf: bootstrap.bui._fuz
    method_1456(): boolean;

    // 854 obf: bootstrap.bui._fva
    method_1457(arg0: number): void;

    // 854 obf: bootstrap.bui._fvc
    method_89(): { getHeight: () => number };

    // 854 obf: bootstrap.bui._fvd
    method_1458(arg0: unknown): void;

    // 854 obf: bootstrap.bui._fve
    method_989(): boolean;

    // 854 obf: bootstrap.bui._fvg
    method_1459(arg0: boolean): void;

    // 854 obf: bootstrap.bui._fvh
    method_1460(): unknown;

    // 854 obf: bootstrap.bui._fvj
    method_1461(arg0: unknown): void;

    // 854 obf: bootstrap.bui._fvl
    method_1462(): boolean;

    // 854 obf: bootstrap.bui._fvm
    method_1463(arg0: boolean): void;

    // 854 obf: bootstrap.bui._bdg
    method_828(arg0: unknown): void;

    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition(): unknown;

    // 854 obf: bootstrap.bui._fvo
    method_1464(): number;

    // 854 obf: bootstrap.bui._fvp
    method_1465(arg0: number): void;

    // 854 obf: bootstrap.bui._jk
    method_1466(): void;

    // 854 obf: bootstrap.bui._jh
    method_1467(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void;

    // 854 obf: bootstrap.bui._fvr
    method_1468(arg0: unknown): boolean;

    // 854 obf: bootstrap.bui._fvu
    method_1469(): boolean;

    // 854 obf: bootstrap.bui._fvw
    method_1470(arg0: boolean): void;

    // 854 obf: bootstrap.bui._fvy
    method_1471(): boolean;

    // 854 obf: bootstrap.bui._fwa
    method_1472(arg0: boolean): void;

    // 854 obf: bootstrap.bui._fwb
    method_1473(): boolean;

    // 854 obf: bootstrap.bui._fwc
    method_1474(arg0: boolean): void;

    // 854 obf: bootstrap.bui._fwe
    method_1475(arg0?: number, arg1?: number): number;

    // 854 obf: bootstrap.bui._fwg
    method_1476(arg0: Float32Array, arg1: unknown): number;

    // 854 obf: bootstrap.bui._fwh
    method_1477(arg0: number, arg1: number, arg2: unknown): number;

    // 854 obf: bootstrap.bui._fwl
    method_1478(arg0: number, arg1: number, arg2: unknown): number;

    // 854 obf: bootstrap.bui._fwn
    method_1479(arg0: Float32Array): number;

    // 854 obf: bootstrap.bui._fwp
    method_1480(arg0: number, arg1: number): number;

    // 854 obf: bootstrap.bui._fwr
    method_1481(arg0: number, arg1: number): number;

    // 854 obf: bootstrap.bui._fwt
    method_1482(): number;

    // 854 obf: bootstrap.bui._jr
    method_1483(): undefined;

    // 854 obf: bootstrap.bui._fwu
    method_1484(): undefined;

    // 854 obf: bootstrap.bui._fww
    method_1485(): undefined;

    // 854 obf: bootstrap.bui._fwy
    method_1486(arg0: unknown): boolean;

    // 854 obf: bootstrap.bui._fxa
    method_1487(arg0: unknown, arg1: unknown): undefined;
    // 854 obf: bootstrap.bui.node
    node: {
        method_89: () => { getHeight: () => number };
        method_1458: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_48: (arg0: unknown) => void;
        method_1488: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 854 obf: bootstrap.bui.parent
    parent: { method_1457: unknown } | null;
    // 854 obf: bootstrap.bui._ftn
    field_435: number;
    // 854 obf: bootstrap.bui._ftp
    field_1503: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
    // 854 obf: bootstrap.bui._cku
    world: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 854 obf: bootstrap.bui._ftr
    field_1508: number;
    // 854 obf: bootstrap.bui._ftt
    field_1509: number;
    // 854 obf: bootstrap.bui._ftv
    field_1510: boolean;
    // 854 obf: bootstrap.bui._ftw
    field_1511: unknown;
    // 854 obf: bootstrap.bui._ftx
    field_1512: boolean;
    // 854 obf: bootstrap.bui._ftz
    field_1513: number;
    // 854 obf: bootstrap.bui._fvs
    field_1514: unknown;
    // 854 obf: bootstrap.bui._fua
    field_1515: boolean;
    // 854 obf: bootstrap.bui._fub
    field_1516: boolean;
    // 854 obf: bootstrap.bui._fud
    field_1517: boolean;
}

// 854 obf: bootstrap.bui

// 854 obf: bootstrap.bui.a
const field_5335 = new Float32Array(3);

// 854 obf: bootstrap.bui.<init>
// 854 obf: bootstrap.bui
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
    this.field_435 = -1;
    this.field_1503 = 0;
    this.field_1504 = undefined;
    this.level = -1;
    this.field_1507;
    this.world = null;
    this.field_1508 = LODLevel.field_648;
    this.field_1509 = LODLevel.field_648;
    this.field_1510 = false;
    this.field_1511 = undefined;
    this.field_1512 = false;
    this.field_1513 = 0;
    this.field_1514;
    this.field_1515 = false;
    this.field_1516 = false;
    this.field_1517 = true;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
        this.node = arg0 as {
            method_89: () => { getHeight: () => number };
            method_1458: (arg0: unknown) => void;
            method_48: (arg0: unknown) => void;
            method_1488: () => Float32Array<ArrayBufferLike>;
        } | null;
        this.parent = arg1 as { method_1457: unknown } | null;
        this.world = arg2 as {
            method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
            method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
        this.field_435 = arg3;
        this.level = arg4;
    } else {
        throw new Error('1188 ');
    }
    BrowserRuntime.method_16(this, class_24);
} as {
    // 854 obf: bootstrap.bui.<init>
    new (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): Entity;

    // 854 obf: bootstrap.bui.<init>
    (this: Entity, arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void;
    // 854 obf: bootstrap.bui.prototype
    prototype: Pick<
        Entity,
        | 'method_1079'
        | 'method_778'
        | 'method_1445'
        | 'method_300'
        | 'method_1446'
        | 'method_1447'
        | 'method_1448'
        | 'method_1449'
        | 'method_1450'
        | 'method_1451'
        | 'method_1452'
        | 'method_1453'
        | 'method_1454'
        | 'method_1455'
        | 'method_1456'
        | 'method_1457'
        | 'method_89'
        | 'method_1458'
        | 'method_989'
        | 'method_1459'
        | 'method_1460'
        | 'method_1461'
        | 'method_1462'
        | 'method_1463'
        | 'method_828'
        | 'getWorldPosition'
        | 'method_1464'
        | 'method_1465'
        | 'method_1466'
        | 'method_1467'
        | 'method_1468'
        | 'method_1469'
        | 'method_1470'
        | 'method_1471'
        | 'method_1472'
        | 'method_1473'
        | 'method_1474'
        | 'method_1475'
        | 'method_1476'
        | 'method_1477'
        | 'method_1478'
        | 'method_1479'
        | 'method_1480'
        | 'method_1481'
        | 'method_1482'
        | 'method_1483'
        | 'method_1484'
        | 'method_1485'
        | 'method_1486'
        | 'method_1487'
    >;
};
BrowserRuntime.method_15(class_24, Entity);
// 854 obf: bootstrap.bui
class EntityMethods {
    // 854 obf: bootstrap.bui._fue
    method_1079(this: Entity): unknown {
        return this.node;
    }

    // 854 obf: bootstrap.bui._fug
    method_778(this: Entity): unknown {
        return this.parent;
    }

    // 854 obf: bootstrap.bui._fuh
    method_1445(this: Entity, arg0: unknown): void {
        this.parent = arg0 as { method_1457: unknown } | null;
    }

    // 854 obf: bootstrap.bui._fui
    method_300(this: Entity): number {
        return this.field_435;
    }

    // 854 obf: bootstrap.bui._fuk
    method_1446(this: Entity): number {
        return this.level;
    }

    // 854 obf: bootstrap.bui._ful
    method_1447(this: Entity, arg0: number): void {
        this.level = arg0;
    }

    // 854 obf: bootstrap.bui._fum
    method_1448(this: Entity): unknown {
        return this.field_1507;
    }

    // 854 obf: bootstrap.bui._fun
    method_1449(this: Entity, arg0: number | null | undefined): void {
        this.field_1507 = arg0;
    }

    // 854 obf: bootstrap.bui._fuo
    method_1450(this: Entity): unknown {
        return this.world;
    }

    // 854 obf: bootstrap.bui._fuq
    method_1451(this: Entity, arg0: unknown): void {
        this.world = arg0 as {
            method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
            method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
    }

    // 854 obf: bootstrap.bui._fut
    method_1452(this: Entity): number {
        return this.field_1508;
    }

    // 854 obf: bootstrap.bui._fuv
    method_1453(this: Entity, arg0: number): void {
        this.field_1508 = arg0;
    }

    // 854 obf: bootstrap.bui._fuw
    method_1454(this: Entity): number {
        return this.field_1509;
    }

    // 854 obf: bootstrap.bui._fuy
    method_1455(this: Entity, arg0: number): void {
        this.field_1509 = arg0;
    }

    // 854 obf: bootstrap.bui._fuz
    method_1456(this: Entity): boolean {
        return this.field_1509 === this.field_1508;
    }

    // 854 obf: bootstrap.bui._fva
    method_1457(this: Entity, arg0: number): void {
        this.field_1508 += arg0;
        if (this.field_1508 > LODLevel.field_648) {
            this.field_1508 = LODLevel.field_648;
        }
        if (this.parent !== null && this.parent.method_1457 !== undefined) {
            (this.parent.method_1457 as ((arg0: number) => void) & typeof this.parent.method_1457)(arg0);
        }
    }

    // 854 obf: bootstrap.bui._fvc
    method_89(this: Entity): { getHeight: () => number } {
        return this.node!.method_89();
    }

    // 854 obf: bootstrap.bui._fvd
    method_1458(this: Entity, arg0: Float32Array): void {
        this.node!.method_1458(arg0);
    }

    // 854 obf: bootstrap.bui._fve
    method_989(this: Entity): boolean {
        return this.field_1510;
    }

    // 854 obf: bootstrap.bui._fvg
    method_1459(this: Entity, arg0: boolean): void {
        this.field_1510 = arg0;
    }

    // 854 obf: bootstrap.bui._fvh
    method_1460(this: Entity): unknown {
        return this.field_1511;
    }

    // 854 obf: bootstrap.bui._fvj
    method_1461(this: Entity, arg0: unknown): void {
        this.field_1511 = arg0;
    }

    // 854 obf: bootstrap.bui._fvl
    method_1462(this: Entity): boolean {
        return this.field_1512;
    }

    // 854 obf: bootstrap.bui._fvm
    method_1463(this: Entity, arg0: boolean): void {
        this.field_1512 = arg0;
    }

    // 854 obf: bootstrap.bui._bdg
    method_828(this: Entity, arg0: Float32Array): void {
        this.node!.method_48(arg0);
    }

    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition(this: Entity): unknown {
        return this.node!.method_1488();
    }

    // 854 obf: bootstrap.bui._fvo
    method_1464(this: Entity): number {
        return this.field_1513;
    }

    // 854 obf: bootstrap.bui._fvp
    method_1465(this: Entity, arg0: number): void {
        this.field_1513 = arg0;
    }

    // 854 obf: bootstrap.bui._jk
    method_1466(): void {}

    // 854 obf: bootstrap.bui._jh
    method_1467(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {}

    // 854 obf: bootstrap.bui._fvr
    method_1468(this: Entity, arg0: unknown): boolean {
        if (this.field_1514 === arg0) {
            return false;
        }
        this.field_1514 = arg0;
        return true;
    }

    // 854 obf: bootstrap.bui._fvu
    method_1469(this: Entity): boolean {
        return this.field_1515;
    }

    // 854 obf: bootstrap.bui._fvw
    method_1470(this: Entity, arg0: boolean): void {
        this.field_1515 = arg0;
    }

    // 854 obf: bootstrap.bui._fvy
    method_1471(this: Entity): boolean {
        return this.field_1516;
    }

    // 854 obf: bootstrap.bui._fwa
    method_1472(this: Entity, arg0: boolean): void {
        this.field_1516 = arg0;
    }

    // 854 obf: bootstrap.bui._fwb
    method_1473(this: Entity): boolean {
        return this.field_1517;
    }

    // 854 obf: bootstrap.bui._fwc
    method_1474(this: Entity, arg0: boolean): void {
        this.field_1517 = arg0;
    }

    // 854 obf: bootstrap.bui._fwe
    method_1475(this: Entity, arg0?: number, arg1?: number): number {
        if (arg0 === undefined && arg1 === undefined) {
            const var1 = this.node!.method_1488();
            arg0 = var1[0];
            arg1 = var1[2];
        }
        let var2 = this.level;
        if (this.world !== null && this.world.method_1489().method_1490(Math.floor(arg0! / MapConstants.field_982), Math.floor(arg1! / MapConstants.field_982))) {
            var2++;
        }
        return var2;
    }

    // 854 obf: bootstrap.bui._fwg
    method_1476(this: Entity, arg0: Float32Array, arg1: boolean): number {
        const var1 = this.method_1475(arg0[0], arg0[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.method_1491().method_1492(var1, arg0[0], arg0[2], true, arg1);
        }
    }

    // 854 obf: bootstrap.bui._fwh
    method_1477(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1488();
        field_5335[0] = var1[0] + arg0;
        field_5335[1] = var1[1];
        field_5335[2] = var1[2] + arg1;
        return this.method_1476(field_5335, arg2) - field_5335[1];
    }

    // 854 obf: bootstrap.bui._fwl
    method_1478(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1488();
        field_5335[0] = var1[0] + arg0;
        field_5335[2] = var1[2] + arg1;
        return this.method_1476(field_5335, arg2);
    }

    // 854 obf: bootstrap.bui._fwn
    method_1479(this: Entity, arg0: Float32Array): number {
        const var1 = this.method_1475(arg0[0], arg0[2]);
        if (var1 + 1 < MapConstants.field_91) {
            if (this.world === null) {
                return -1;
            } else {
                return (this.world.method_1491().method_1492 as (arg0: number, arg1: number, arg2: number, arg3: boolean) => number)(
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

    // 854 obf: bootstrap.bui._fwp
    method_1480(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1488();
        field_5335[0] = var1[0] + arg0;
        field_5335[1] = var1[1];
        field_5335[2] = var1[2] + arg1;
        let var2 = this.method_1479(field_5335);
        if (var2 !== -1) {
            var2 -= field_5335[1];
        }
        return var2;
    }

    // 854 obf: bootstrap.bui._fwr
    method_1481(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1488();
        field_5335[0] = var1[0] + arg0;
        field_5335[2] = var1[2] + arg1;
        return this.method_1479(field_5335);
    }

    // 854 obf: bootstrap.bui._fwt
    method_1482(this: Entity): number {
        const var1 = this.method_89();
        if (var1 !== undefined) {
            return var1.getHeight();
        } else {
            return 0;
        }
    }

    // 854 obf: bootstrap.bui._jr
    method_1483(): undefined {
        return undefined;
    }

    // 854 obf: bootstrap.bui._fwu
    method_1484(this: Entity): undefined {
        if (this.field_1503 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1504!.length; var1++) {
            const var2 = this.field_1504![var1];
            if (var2.field_1505 !== undefined) {
                (var2.field_1505 as { method_1043: () => void }).method_1043();
                (SoundSystem.method_1440 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1440)(var2.field_1505);
            }
        }
        this.field_1504 = undefined;
        this.field_1503 = 0;
    }

    // 854 obf: bootstrap.bui._fww
    method_1485(this: Entity): undefined {
        if (this.field_1503 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1504!.length; var1++) {
            let var2 = true;
            const var3 = this.field_1504![var1];
            if (var3.field_1505 !== undefined) {
                var2 = false;
                (var3.field_1505 as { method_1047: () => void }).method_1047();
                const var4 = (var3.field_1505 as { method_1025: () => number }).method_1025();
                if (var4 === SoundInstanceState.field_940) {
                    var2 = true;
                    (SoundSystem.method_1440 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1440)(var3.field_1505);
                } else if (var4 === SoundInstanceState.field_939) {
                    (
                        SoundSystem.method_1429 as ((arg0: {} | null) => ReturnType<typeof SoundSystem.method_1429>) &
                            typeof SoundSystem.method_1429
                    )(var3.field_1505);
                }

                if (var2) {
                    this.field_1504![var1].field_1505 = undefined;
                    this.field_1503--;
                }
            }
        }
    }

    // 854 obf: bootstrap.bui._fwy
    method_1486(this: Entity, arg0: number): boolean {
        if (this.field_1503 === 0) {
            return false;
        }
        for (let var1 = 0; var1 < this.field_1504!.length; var1++) {
            if (this.field_1504![var1].field_1505 !== undefined && this.field_1504![var1].field_1506 === arg0) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.bui._fxa
    method_1487(this: Entity, arg0: unknown, arg1: number): undefined {
        if (this.field_1504 === undefined) {
            this.field_1504 = [
                {
                    field_1505: arg0,
                    field_1506: arg1
                }
            ];
            this.field_1503 = 1;
            return;
        }
        for (let var1 = 0; var1 < this.field_1504.length; var1++) {
            const var2 = this.field_1504[var1];
            if (var2.field_1505 === undefined) {
                var2.field_1505 = arg0;
                var2.field_1506 = arg1;
                this.field_1503++;
                return;
            }
        }
        this.field_1504.push({
            field_1505: arg0,
            field_1506: arg1
        });
        this.field_1503++;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Entity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
