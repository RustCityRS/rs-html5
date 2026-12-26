import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { MapConstants } from '../../../constants/MapConstants';
import { class_63 } from '../../../unidentified/class_63';
import { SoundSystem } from '../audio/SoundSystem';
import { LODLevel } from '../lod/LODLevel';

// 789 obf: bootstrap.lc
export interface Entity {
    // 789 obf: bootstrap.lc._fsp
    method_1266(): unknown;

    // 789 obf: bootstrap.lc._fsr
    method_435(): unknown;

    // 789 obf: bootstrap.lc._fss
    method_1392(arg0: unknown): void;

    // 789 obf: bootstrap.lc._fsu
    method_165(): number;

    // 789 obf: bootstrap.lc._fsv
    method_1393(): number;

    // 789 obf: bootstrap.lc._fsx
    method_1394(arg0: number): void;

    // 789 obf: bootstrap.lc._fsy
    method_1395(): unknown;

    // 789 obf: bootstrap.lc._fsz
    method_1396(arg0: unknown): void;

    // 789 obf: bootstrap.lc._ftb
    method_1397(): unknown;

    // 789 obf: bootstrap.lc._ftd
    method_1398(arg0: unknown): void;

    // 789 obf: bootstrap.lc._ftf
    method_1399(): number;

    // 789 obf: bootstrap.lc._fth
    method_1400(arg0: number): void;

    // 789 obf: bootstrap.lc._fti
    method_1401(): number;

    // 789 obf: bootstrap.lc._ftk
    method_1402(arg0: number): void;

    // 789 obf: bootstrap.lc._ftm
    method_1403(): boolean;

    // 789 obf: bootstrap.lc._fto
    method_1404(arg0: number): void;

    // 789 obf: bootstrap.lc._ftq
    method_1005(): { getHeight: () => number };

    // 789 obf: bootstrap.lc._fts
    method_1405(arg0: unknown): void;

    // 789 obf: bootstrap.lc._ftt
    method_1391(): boolean;

    // 789 obf: bootstrap.lc._ftu
    method_1406(arg0: boolean): void;

    // 789 obf: bootstrap.lc._ftw
    method_1407(): unknown;

    // 789 obf: bootstrap.lc._ftx
    method_1408(arg0: unknown): void;

    // 789 obf: bootstrap.lc._ftz
    method_1409(): boolean;

    // 789 obf: bootstrap.lc._fua
    method_1410(arg0: boolean): void;

    // 789 obf: bootstrap.lc._bct
    method_573(arg0: unknown): void;

    // 789 obf: bootstrap.lc.getWorldPosition
    getWorldPosition(): unknown;

    // 789 obf: bootstrap.lc._fuc
    method_1411(): number;

    // 789 obf: bootstrap.lc._fue
    method_1412(arg0: number): void;

    // 789 obf: bootstrap.lc._ja
    method_1413(): void;

    // 789 obf: bootstrap.lc._iv
    method_1414(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void;

    // 789 obf: bootstrap.lc._fuf
    method_1415(arg0: unknown): boolean;

    // 789 obf: bootstrap.lc._fui
    method_1416(): boolean;

    // 789 obf: bootstrap.lc._fuk
    method_1417(arg0: boolean): void;

    // 789 obf: bootstrap.lc._fum
    method_1418(): boolean;

    // 789 obf: bootstrap.lc._fun
    method_1419(arg0: boolean): void;

    // 789 obf: bootstrap.lc._fup
    method_1420(): boolean;

    // 789 obf: bootstrap.lc._fut
    method_1421(arg0: boolean): void;

    // 789 obf: bootstrap.lc._fuu
    method_1422(arg0?: number, arg1?: number): number;

    // 789 obf: bootstrap.lc._fuw
    method_1423(arg0: Float32Array, arg1: unknown): number;

    // 789 obf: bootstrap.lc._fux
    method_1424(arg0: number, arg1: number, arg2: unknown): number;

    // 789 obf: bootstrap.lc._fvd
    method_1425(arg0: number, arg1: number, arg2: unknown): number;

    // 789 obf: bootstrap.lc._fvf
    method_1426(arg0: Float32Array): number;

    // 789 obf: bootstrap.lc._fvh
    method_1427(arg0: number, arg1: number): number;

    // 789 obf: bootstrap.lc._fvj
    method_1428(arg0: number, arg1: number): number;

    // 789 obf: bootstrap.lc._fvl
    method_1429(): number;

    // 789 obf: bootstrap.lc._jk
    method_1430(): undefined;

    // 789 obf: bootstrap.lc._fvn
    method_1431(): undefined;

    // 789 obf: bootstrap.lc._fvp
    method_1432(): undefined;

    // 789 obf: bootstrap.lc._fvr
    method_1433(arg0: unknown): boolean;

    // 789 obf: bootstrap.lc._fvt
    method_1434(arg0: unknown, arg1: unknown): undefined;
    // 789 obf: bootstrap.lc.node
    node: {
        method_1005: () => { getHeight: () => number };
        method_1405: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_422: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 789 obf: bootstrap.lc.parent
    parent: { method_1404: unknown } | null;
    // 789 obf: bootstrap.lc._frx
    field_235: number;
    // 789 obf: bootstrap.lc._fry
    field_1407: number;
    // 789 obf: bootstrap.lc._frz
    field_1408: { field_1409: unknown; field_1410: unknown }[] | undefined;
    // 789 obf: bootstrap.lc.level
    level: number;
    // 789 obf: bootstrap.lc._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.lc._ctl
    world: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 789 obf: bootstrap.lc._fsa
    field_1412: number;
    // 789 obf: bootstrap.lc._fsb
    field_1413: number;
    // 789 obf: bootstrap.lc._fsd
    field_1414: boolean;
    // 789 obf: bootstrap.lc._fse
    field_1415: unknown;
    // 789 obf: bootstrap.lc._fsf
    field_1416: boolean;
    // 789 obf: bootstrap.lc._fsh
    field_1417: number;
    // 789 obf: bootstrap.lc._fuh
    field_1418: unknown;
    // 789 obf: bootstrap.lc._fsj
    field_1419: boolean;
    // 789 obf: bootstrap.lc._fsl
    field_1420: boolean;
    // 789 obf: bootstrap.lc._fsn
    field_1421: boolean;
}

// 789 obf: bootstrap.lc

// 789 obf: bootstrap.lc.a
const field_5202 = new Float32Array(3);

// 789 obf: bootstrap.lc.<init>
// 789 obf: bootstrap.lc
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
    this.field_235 = -1;
    this.field_1407 = 0;
    this.field_1408 = undefined;
    this.level = -1;
    this.field_1411;
    this.world = null;
    this.field_1412 = LODLevel.field_1405;
    this.field_1413 = LODLevel.field_1405;
    this.field_1414 = false;
    this.field_1415 = undefined;
    this.field_1416 = false;
    this.field_1417 = 0;
    this.field_1418;
    this.field_1419 = false;
    this.field_1420 = false;
    this.field_1421 = true;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
        this.node = arg0 as {
            method_1005: () => { getHeight: () => number };
            method_1405: (arg0: unknown) => void;
            method_422: (arg0: unknown) => void;
            method_1435: () => Float32Array<ArrayBufferLike>;
        } | null;
        this.parent = arg1 as { method_1404: unknown } | null;
        this.world = arg2 as {
            method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
            method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
        this.field_235 = arg3;
        this.level = arg4;
    } else {
        throw new Error('620 ');
    }
    BrowserRuntime.method_36(this, class_63);
} as {
    // 789 obf: bootstrap.lc.<init>
    new (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): Entity;

    // 789 obf: bootstrap.lc.<init>
    (this: Entity, arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void;
    // 789 obf: bootstrap.lc.prototype
    prototype: Pick<
        Entity,
        | 'method_1266'
        | 'method_435'
        | 'method_1392'
        | 'method_165'
        | 'method_1393'
        | 'method_1394'
        | 'method_1395'
        | 'method_1396'
        | 'method_1397'
        | 'method_1398'
        | 'method_1399'
        | 'method_1400'
        | 'method_1401'
        | 'method_1402'
        | 'method_1403'
        | 'method_1404'
        | 'method_1005'
        | 'method_1405'
        | 'method_1391'
        | 'method_1406'
        | 'method_1407'
        | 'method_1408'
        | 'method_1409'
        | 'method_1410'
        | 'method_573'
        | 'getWorldPosition'
        | 'method_1411'
        | 'method_1412'
        | 'method_1413'
        | 'method_1414'
        | 'method_1415'
        | 'method_1416'
        | 'method_1417'
        | 'method_1418'
        | 'method_1419'
        | 'method_1420'
        | 'method_1421'
        | 'method_1422'
        | 'method_1423'
        | 'method_1424'
        | 'method_1425'
        | 'method_1426'
        | 'method_1427'
        | 'method_1428'
        | 'method_1429'
        | 'method_1430'
        | 'method_1431'
        | 'method_1432'
        | 'method_1433'
        | 'method_1434'
    >;
};
BrowserRuntime.method_35(class_63, Entity);
// 789 obf: bootstrap.lc
class EntityMethods {
    // 789 obf: bootstrap.lc._fsp
    method_1266(this: Entity): unknown {
        return this.node;
    }

    // 789 obf: bootstrap.lc._fsr
    method_435(this: Entity): unknown {
        return this.parent;
    }

    // 789 obf: bootstrap.lc._fss
    method_1392(this: Entity, arg0: unknown): void {
        this.parent = arg0 as { method_1404: unknown } | null;
    }

    // 789 obf: bootstrap.lc._fsu
    method_165(this: Entity): number {
        return this.field_235;
    }

    // 789 obf: bootstrap.lc._fsv
    method_1393(this: Entity): number {
        return this.level;
    }

    // 789 obf: bootstrap.lc._fsx
    method_1394(this: Entity, arg0: number): void {
        this.level = arg0;
    }

    // 789 obf: bootstrap.lc._fsy
    method_1395(this: Entity): unknown {
        return this.field_1411;
    }

    // 789 obf: bootstrap.lc._fsz
    method_1396(this: Entity, arg0: number | null | undefined): void {
        this.field_1411 = arg0;
    }

    // 789 obf: bootstrap.lc._ftb
    method_1397(this: Entity): unknown {
        return this.world;
    }

    // 789 obf: bootstrap.lc._ftd
    method_1398(this: Entity, arg0: unknown): void {
        this.world = arg0 as {
            method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
            method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
    }

    // 789 obf: bootstrap.lc._ftf
    method_1399(this: Entity): number {
        return this.field_1412;
    }

    // 789 obf: bootstrap.lc._fth
    method_1400(this: Entity, arg0: number): void {
        this.field_1412 = arg0;
    }

    // 789 obf: bootstrap.lc._fti
    method_1401(this: Entity): number {
        return this.field_1413;
    }

    // 789 obf: bootstrap.lc._ftk
    method_1402(this: Entity, arg0: number): void {
        this.field_1413 = arg0;
    }

    // 789 obf: bootstrap.lc._ftm
    method_1403(this: Entity): boolean {
        return this.field_1413 === this.field_1412;
    }

    // 789 obf: bootstrap.lc._fto
    method_1404(this: Entity, arg0: number): void {
        this.field_1412 += arg0;
        if (this.field_1412 > LODLevel.field_1405) {
            this.field_1412 = LODLevel.field_1405;
        }
        if (this.parent !== null && this.parent.method_1404 !== undefined) {
            (this.parent.method_1404 as ((arg0: number) => void) & typeof this.parent.method_1404)(arg0);
        }
    }

    // 789 obf: bootstrap.lc._ftq
    method_1005(this: Entity): { getHeight: () => number } {
        return this.node!.method_1005();
    }

    // 789 obf: bootstrap.lc._fts
    method_1405(this: Entity, arg0: Float32Array): void {
        this.node!.method_1405(arg0);
    }

    // 789 obf: bootstrap.lc._ftt
    method_1391(this: Entity): boolean {
        return this.field_1414;
    }

    // 789 obf: bootstrap.lc._ftu
    method_1406(this: Entity, arg0: boolean): void {
        this.field_1414 = arg0;
    }

    // 789 obf: bootstrap.lc._ftw
    method_1407(this: Entity): unknown {
        return this.field_1415;
    }

    // 789 obf: bootstrap.lc._ftx
    method_1408(this: Entity, arg0: unknown): void {
        this.field_1415 = arg0;
    }

    // 789 obf: bootstrap.lc._ftz
    method_1409(this: Entity): boolean {
        return this.field_1416;
    }

    // 789 obf: bootstrap.lc._fua
    method_1410(this: Entity, arg0: boolean): void {
        this.field_1416 = arg0;
    }

    // 789 obf: bootstrap.lc._bct
    method_573(this: Entity, arg0: Float32Array): void {
        this.node!.method_422(arg0);
    }

    // 789 obf: bootstrap.lc.getWorldPosition
    getWorldPosition(this: Entity): unknown {
        return this.node!.method_1435();
    }

    // 789 obf: bootstrap.lc._fuc
    method_1411(this: Entity): number {
        return this.field_1417;
    }

    // 789 obf: bootstrap.lc._fue
    method_1412(this: Entity, arg0: number): void {
        this.field_1417 = arg0;
    }

    // 789 obf: bootstrap.lc._ja
    method_1413(): void {}

    // 789 obf: bootstrap.lc._iv
    method_1414(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {}

    // 789 obf: bootstrap.lc._fuf
    method_1415(this: Entity, arg0: unknown): boolean {
        if (this.field_1418 === arg0) {
            return false;
        }
        this.field_1418 = arg0;
        return true;
    }

    // 789 obf: bootstrap.lc._fui
    method_1416(this: Entity): boolean {
        return this.field_1419;
    }

    // 789 obf: bootstrap.lc._fuk
    method_1417(this: Entity, arg0: boolean): void {
        this.field_1419 = arg0;
    }

    // 789 obf: bootstrap.lc._fum
    method_1418(this: Entity): boolean {
        return this.field_1420;
    }

    // 789 obf: bootstrap.lc._fun
    method_1419(this: Entity, arg0: boolean): void {
        this.field_1420 = arg0;
    }

    // 789 obf: bootstrap.lc._fup
    method_1420(this: Entity): boolean {
        return this.field_1421;
    }

    // 789 obf: bootstrap.lc._fut
    method_1421(this: Entity, arg0: boolean): void {
        this.field_1421 = arg0;
    }

    // 789 obf: bootstrap.lc._fuu
    method_1422(this: Entity, arg0?: number, arg1?: number): number {
        if (arg0 === undefined && arg1 === undefined) {
            const var1 = this.node!.method_1435();
            arg0 = var1[0];
            arg1 = var1[2];
        }
        let var2 = this.level;
        if (this.world !== null && this.world.method_1436().method_1437(Math.floor(arg0! / MapConstants.field_101), Math.floor(arg1! / MapConstants.field_101))) {
            var2++;
        }
        return var2;
    }

    // 789 obf: bootstrap.lc._fuw
    method_1423(this: Entity, arg0: Float32Array, arg1: boolean): number {
        const var1 = this.method_1422(arg0[0], arg0[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.method_1438().method_1439(var1, arg0[0], arg0[2], true, arg1);
        }
    }

    // 789 obf: bootstrap.lc._fux
    method_1424(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1435();
        field_5202[0] = var1[0] + arg0;
        field_5202[1] = var1[1];
        field_5202[2] = var1[2] + arg1;
        return this.method_1423(field_5202, arg2) - field_5202[1];
    }

    // 789 obf: bootstrap.lc._fvd
    method_1425(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1435();
        field_5202[0] = var1[0] + arg0;
        field_5202[2] = var1[2] + arg1;
        return this.method_1423(field_5202, arg2);
    }

    // 789 obf: bootstrap.lc._fvf
    method_1426(this: Entity, arg0: Float32Array): number {
        const var1 = this.method_1422(arg0[0], arg0[2]);
        if (var1 + 1 < MapConstants.field_98) {
            if (this.world === null) {
                return -1;
            } else {
                return (this.world.method_1438().method_1439 as (arg0: number, arg1: number, arg2: number, arg3: boolean) => number)(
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

    // 789 obf: bootstrap.lc._fvh
    method_1427(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1435();
        field_5202[0] = var1[0] + arg0;
        field_5202[1] = var1[1];
        field_5202[2] = var1[2] + arg1;
        let var2 = this.method_1426(field_5202);
        if (var2 !== -1) {
            var2 -= field_5202[1];
        }
        return var2;
    }

    // 789 obf: bootstrap.lc._fvj
    method_1428(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1435();
        field_5202[0] = var1[0] + arg0;
        field_5202[2] = var1[2] + arg1;
        return this.method_1426(field_5202);
    }

    // 789 obf: bootstrap.lc._fvl
    method_1429(this: Entity): number {
        const var1 = this.method_1005();
        if (var1 !== undefined) {
            return var1.getHeight();
        } else {
            return 0;
        }
    }

    // 789 obf: bootstrap.lc._jk
    method_1430(): undefined {
        return undefined;
    }

    // 789 obf: bootstrap.lc._fvn
    method_1431(this: Entity): undefined {
        if (this.field_1407 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1408!.length; var1++) {
            const var2 = this.field_1408![var1];
            if (var2.field_1409 !== undefined) {
                (var2.field_1409 as { method_1225: () => void }).method_1225();
                (SoundSystem.method_1386 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1386)(var2.field_1409);
            }
        }
        this.field_1408 = undefined;
        this.field_1407 = 0;
    }

    // 789 obf: bootstrap.lc._fvp
    method_1432(this: Entity): undefined {
        if (this.field_1407 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1408!.length; var1++) {
            let var2 = true;
            const var3 = this.field_1408![var1];
            if (var3.field_1409 !== undefined) {
                var2 = false;
                (var3.field_1409 as { method_1086: () => void }).method_1086();
                const var4 = (var3.field_1409 as { method_1206: () => number }).method_1206();
                if (var4 === SoundInstanceState.field_1303) {
                    var2 = true;
                    (SoundSystem.method_1386 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1386)(var3.field_1409);
                } else if (var4 === SoundInstanceState.field_1301) {
                    (
                        SoundSystem.method_1375 as ((arg0: {} | null) => ReturnType<typeof SoundSystem.method_1375>) &
                            typeof SoundSystem.method_1375
                    )(var3.field_1409);
                }

                if (var2) {
                    this.field_1408![var1].field_1409 = undefined;
                    this.field_1407--;
                }
            }
        }
    }

    // 789 obf: bootstrap.lc._fvr
    method_1433(this: Entity, arg0: number): boolean {
        if (this.field_1407 === 0) {
            return false;
        }
        for (let var1 = 0; var1 < this.field_1408!.length; var1++) {
            if (this.field_1408![var1].field_1409 !== undefined && this.field_1408![var1].field_1410 === arg0) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.lc._fvt
    method_1434(this: Entity, arg0: unknown, arg1: number): undefined {
        if (this.field_1408 === undefined) {
            this.field_1408 = [
                {
                    field_1409: arg0,
                    field_1410: arg1
                }
            ];
            this.field_1407 = 1;
            return;
        }
        for (let var1 = 0; var1 < this.field_1408.length; var1++) {
            const var2 = this.field_1408[var1];
            if (var2.field_1409 === undefined) {
                var2.field_1409 = arg0;
                var2.field_1410 = arg1;
                this.field_1407++;
                return;
            }
        }
        this.field_1408.push({
            field_1409: arg0,
            field_1410: arg1
        });
        this.field_1407++;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Entity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
