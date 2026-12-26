import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { MapConstants } from '../../../constants/MapConstants';
import { class_18 } from '../../../unidentified/class_18';
import { SoundSystem } from '../audio/SoundSystem';
import { LODLevel } from '../lod/LODLevel';

// 780 obf: bootstrap.kf
export interface Entity {
    // 780 obf: bootstrap.kf._fqg
    method_1100(): unknown;

    // 780 obf: bootstrap.kf._fqi
    method_1090(): unknown;

    // 780 obf: bootstrap.kf._fqk
    method_1393(arg0: unknown): void;

    // 780 obf: bootstrap.kf._fql
    method_604(): number;

    // 780 obf: bootstrap.kf._fqn
    method_1394(): number;

    // 780 obf: bootstrap.kf._fqo
    method_1395(arg0: number): void;

    // 780 obf: bootstrap.kf._fqq
    method_1396(): unknown;

    // 780 obf: bootstrap.kf._fqs
    method_1397(arg0: unknown): void;

    // 780 obf: bootstrap.kf._fqu
    method_1398(): unknown;

    // 780 obf: bootstrap.kf._fqv
    method_1399(arg0: unknown): void;

    // 780 obf: bootstrap.kf._fqw
    method_1400(): number;

    // 780 obf: bootstrap.kf._fqx
    method_1401(arg0: number): void;

    // 780 obf: bootstrap.kf._fqy
    method_1402(): number;

    // 780 obf: bootstrap.kf._fqz
    method_1403(arg0: number): void;

    // 780 obf: bootstrap.kf._fra
    method_1404(): boolean;

    // 780 obf: bootstrap.kf._frc
    method_1405(arg0: number): void;

    // 780 obf: bootstrap.kf._frd
    method_1058(): { getHeight: () => number };

    // 780 obf: bootstrap.kf._fre
    method_1406(arg0: unknown): void;

    // 780 obf: bootstrap.kf._frg
    method_1359(): boolean;

    // 780 obf: bootstrap.kf._frh
    method_1407(arg0: boolean): void;

    // 780 obf: bootstrap.kf._frj
    method_1408(): unknown;

    // 780 obf: bootstrap.kf._frl
    method_1409(arg0: unknown): void;

    // 780 obf: bootstrap.kf._frn
    method_1410(): boolean;

    // 780 obf: bootstrap.kf._fro
    method_1411(arg0: boolean): void;

    // 780 obf: bootstrap.kf._bdj
    method_842(arg0: unknown): void;

    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition(): unknown;

    // 780 obf: bootstrap.kf._frq
    method_1412(): number;

    // 780 obf: bootstrap.kf._frs
    method_1413(arg0: number): void;

    // 780 obf: bootstrap.kf._io
    method_1414(): void;

    // 780 obf: bootstrap.kf._il
    method_1348(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void;

    // 780 obf: bootstrap.kf._frt
    method_1415(arg0: unknown): boolean;

    // 780 obf: bootstrap.kf._frx
    method_1416(): boolean;

    // 780 obf: bootstrap.kf._frz
    method_1417(arg0: boolean): void;

    // 780 obf: bootstrap.kf._fsb
    method_1418(): boolean;

    // 780 obf: bootstrap.kf._fsd
    method_1419(arg0: boolean): void;

    // 780 obf: bootstrap.kf._fsf
    method_1420(): boolean;

    // 780 obf: bootstrap.kf._fsh
    method_1421(arg0: boolean): void;

    // 780 obf: bootstrap.kf._fsj
    method_1422(arg0?: number, arg1?: number): number;

    // 780 obf: bootstrap.kf._fsk
    method_1423(arg0: Float32Array, arg1: unknown): number;

    // 780 obf: bootstrap.kf._fsm
    method_1424(arg0: number, arg1: number, arg2: unknown): number;

    // 780 obf: bootstrap.kf._fsr
    method_1425(arg0: number, arg1: number, arg2: unknown): number;

    // 780 obf: bootstrap.kf._fst
    method_1426(arg0: Float32Array): number;

    // 780 obf: bootstrap.kf._fsv
    method_1427(arg0: number, arg1: number): number;

    // 780 obf: bootstrap.kf._fsw
    method_1428(arg0: number, arg1: number): number;

    // 780 obf: bootstrap.kf._fsx
    method_1429(): number;

    // 780 obf: bootstrap.kf._jb
    method_1430(): undefined;

    // 780 obf: bootstrap.kf._fsz
    method_1431(): undefined;

    // 780 obf: bootstrap.kf._ftb
    method_1432(): undefined;

    // 780 obf: bootstrap.kf._fte
    method_1433(arg0: unknown): boolean;

    // 780 obf: bootstrap.kf._ftg
    method_1434(arg0: unknown, arg1: unknown): undefined;
    // 780 obf: bootstrap.kf.node
    node: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpm
    field_855: number;
    // 780 obf: bootstrap.kf._fpo
    field_1393: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._csx
    world: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 780 obf: bootstrap.kf._fpt
    field_1398: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407: boolean;
}

// 780 obf: bootstrap.kf

// 780 obf: bootstrap.kf.a
const field_5083 = new Float32Array(3);

// 780 obf: bootstrap.kf.<init>
// 780 obf: bootstrap.kf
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
    this.field_855 = -1;
    this.field_1393 = 0;
    this.field_1394 = undefined;
    this.level = -1;
    this.field_1397;
    this.world = null;
    this.field_1398 = LODLevel.field_543;
    this.field_1399 = LODLevel.field_543;
    this.field_1400 = false;
    this.field_1401 = undefined;
    this.field_1402 = false;
    this.field_1403 = 0;
    this.field_1404;
    this.field_1405 = false;
    this.field_1406 = false;
    this.field_1407 = true;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
        this.node = arg0 as {
            method_1058: () => { getHeight: () => number };
            method_1406: (arg0: unknown) => void;
            method_46: (arg0: unknown) => void;
            method_1435: () => Float32Array<ArrayBufferLike>;
        } | null;
        this.parent = arg1 as { method_1405: unknown } | null;
        this.world = arg2 as {
            method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
            method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
        this.field_855 = arg3;
        this.level = arg4;
    } else {
        throw new Error('806 ');
    }
    BrowserRuntime.method_16(this, class_18);
} as {
    // 780 obf: bootstrap.kf.<init>
    new (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): Entity;

    // 780 obf: bootstrap.kf.<init>
    (this: Entity, arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void;
    // 780 obf: bootstrap.kf.prototype
    prototype: Pick<
        Entity,
        | 'method_1100'
        | 'method_1090'
        | 'method_1393'
        | 'method_604'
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
        | 'method_1405'
        | 'method_1058'
        | 'method_1406'
        | 'method_1359'
        | 'method_1407'
        | 'method_1408'
        | 'method_1409'
        | 'method_1410'
        | 'method_1411'
        | 'method_842'
        | 'getWorldPosition'
        | 'method_1412'
        | 'method_1413'
        | 'method_1414'
        | 'method_1348'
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
BrowserRuntime.method_15(class_18, Entity);
// 780 obf: bootstrap.kf
class EntityMethods {
    // 780 obf: bootstrap.kf._fqg
    method_1100(this: Entity): unknown {
        return this.node;
    }

    // 780 obf: bootstrap.kf._fqi
    method_1090(this: Entity): unknown {
        return this.parent;
    }

    // 780 obf: bootstrap.kf._fqk
    method_1393(this: Entity, arg0: unknown): void {
        this.parent = arg0 as { method_1405: unknown } | null;
    }

    // 780 obf: bootstrap.kf._fql
    method_604(this: Entity): number {
        return this.field_855;
    }

    // 780 obf: bootstrap.kf._fqn
    method_1394(this: Entity): number {
        return this.level;
    }

    // 780 obf: bootstrap.kf._fqo
    method_1395(this: Entity, arg0: number): void {
        this.level = arg0;
    }

    // 780 obf: bootstrap.kf._fqq
    method_1396(this: Entity): unknown {
        return this.field_1397;
    }

    // 780 obf: bootstrap.kf._fqs
    method_1397(this: Entity, arg0: number | null | undefined): void {
        this.field_1397 = arg0;
    }

    // 780 obf: bootstrap.kf._fqu
    method_1398(this: Entity): unknown {
        return this.world;
    }

    // 780 obf: bootstrap.kf._fqv
    method_1399(this: Entity, arg0: unknown): void {
        this.world = arg0 as {
            method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
            method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
    }

    // 780 obf: bootstrap.kf._fqw
    method_1400(this: Entity): number {
        return this.field_1398;
    }

    // 780 obf: bootstrap.kf._fqx
    method_1401(this: Entity, arg0: number): void {
        this.field_1398 = arg0;
    }

    // 780 obf: bootstrap.kf._fqy
    method_1402(this: Entity): number {
        return this.field_1399;
    }

    // 780 obf: bootstrap.kf._fqz
    method_1403(this: Entity, arg0: number): void {
        this.field_1399 = arg0;
    }

    // 780 obf: bootstrap.kf._fra
    method_1404(this: Entity): boolean {
        return this.field_1399 === this.field_1398;
    }

    // 780 obf: bootstrap.kf._frc
    method_1405(this: Entity, arg0: number): void {
        this.field_1398 += arg0;
        if (this.field_1398 > LODLevel.field_543) {
            this.field_1398 = LODLevel.field_543;
        }
        if (this.parent !== null && this.parent.method_1405 !== undefined) {
            (this.parent.method_1405 as ((arg0: number) => void) & typeof this.parent.method_1405)(arg0);
        }
    }

    // 780 obf: bootstrap.kf._frd
    method_1058(this: Entity): { getHeight: () => number } {
        return this.node!.method_1058();
    }

    // 780 obf: bootstrap.kf._fre
    method_1406(this: Entity, arg0: Float32Array): void {
        this.node!.method_1406(arg0);
    }

    // 780 obf: bootstrap.kf._frg
    method_1359(this: Entity): boolean {
        return this.field_1400;
    }

    // 780 obf: bootstrap.kf._frh
    method_1407(this: Entity, arg0: boolean): void {
        this.field_1400 = arg0;
    }

    // 780 obf: bootstrap.kf._frj
    method_1408(this: Entity): unknown {
        return this.field_1401;
    }

    // 780 obf: bootstrap.kf._frl
    method_1409(this: Entity, arg0: unknown): void {
        this.field_1401 = arg0;
    }

    // 780 obf: bootstrap.kf._frn
    method_1410(this: Entity): boolean {
        return this.field_1402;
    }

    // 780 obf: bootstrap.kf._fro
    method_1411(this: Entity, arg0: boolean): void {
        this.field_1402 = arg0;
    }

    // 780 obf: bootstrap.kf._bdj
    method_842(this: Entity, arg0: Float32Array): void {
        this.node!.method_46(arg0);
    }

    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition(this: Entity): unknown {
        return this.node!.method_1435();
    }

    // 780 obf: bootstrap.kf._frq
    method_1412(this: Entity): number {
        return this.field_1403;
    }

    // 780 obf: bootstrap.kf._frs
    method_1413(this: Entity, arg0: number): void {
        this.field_1403 = arg0;
    }

    // 780 obf: bootstrap.kf._io
    method_1414(): void {}

    // 780 obf: bootstrap.kf._il
    method_1348(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {}

    // 780 obf: bootstrap.kf._frt
    method_1415(this: Entity, arg0: unknown): boolean {
        if (this.field_1404 === arg0) {
            return false;
        }
        this.field_1404 = arg0;
        return true;
    }

    // 780 obf: bootstrap.kf._frx
    method_1416(this: Entity): boolean {
        return this.field_1405;
    }

    // 780 obf: bootstrap.kf._frz
    method_1417(this: Entity, arg0: boolean): void {
        this.field_1405 = arg0;
    }

    // 780 obf: bootstrap.kf._fsb
    method_1418(this: Entity): boolean {
        return this.field_1406;
    }

    // 780 obf: bootstrap.kf._fsd
    method_1419(this: Entity, arg0: boolean): void {
        this.field_1406 = arg0;
    }

    // 780 obf: bootstrap.kf._fsf
    method_1420(this: Entity): boolean {
        return this.field_1407;
    }

    // 780 obf: bootstrap.kf._fsh
    method_1421(this: Entity, arg0: boolean): void {
        this.field_1407 = arg0;
    }

    // 780 obf: bootstrap.kf._fsj
    method_1422(this: Entity, arg0?: number, arg1?: number): number {
        if (arg0 === undefined && arg1 === undefined) {
            const var1 = this.node!.method_1435();
            arg0 = var1[0];
            arg1 = var1[2];
        }
        let var2 = this.level;
        if (this.world !== null && this.world.method_1436().method_1437(Math.floor(arg0! / MapConstants.field_937), Math.floor(arg1! / MapConstants.field_937))) {
            var2++;
        }
        return var2;
    }

    // 780 obf: bootstrap.kf._fsk
    method_1423(this: Entity, arg0: Float32Array, arg1: boolean): number {
        const var1 = this.method_1422(arg0[0], arg0[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.method_1438().method_1439(var1, arg0[0], arg0[2], true, arg1);
        }
    }

    // 780 obf: bootstrap.kf._fsm
    method_1424(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1435();
        field_5083[0] = var1[0] + arg0;
        field_5083[1] = var1[1];
        field_5083[2] = var1[2] + arg1;
        return this.method_1423(field_5083, arg2) - field_5083[1];
    }

    // 780 obf: bootstrap.kf._fsr
    method_1425(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.method_1435();
        field_5083[0] = var1[0] + arg0;
        field_5083[2] = var1[2] + arg1;
        return this.method_1423(field_5083, arg2);
    }

    // 780 obf: bootstrap.kf._fst
    method_1426(this: Entity, arg0: Float32Array): number {
        const var1 = this.method_1422(arg0[0], arg0[2]);
        if (var1 + 1 < MapConstants.field_389) {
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

    // 780 obf: bootstrap.kf._fsv
    method_1427(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1435();
        field_5083[0] = var1[0] + arg0;
        field_5083[1] = var1[1];
        field_5083[2] = var1[2] + arg1;
        let var2 = this.method_1426(field_5083);
        if (var2 !== -1) {
            var2 -= field_5083[1];
        }
        return var2;
    }

    // 780 obf: bootstrap.kf._fsw
    method_1428(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.method_1435();
        field_5083[0] = var1[0] + arg0;
        field_5083[2] = var1[2] + arg1;
        return this.method_1426(field_5083);
    }

    // 780 obf: bootstrap.kf._fsx
    method_1429(this: Entity): number {
        const var1 = this.method_1058();
        if (var1 !== undefined) {
            return var1.getHeight();
        } else {
            return 0;
        }
    }

    // 780 obf: bootstrap.kf._jb
    method_1430(): undefined {
        return undefined;
    }

    // 780 obf: bootstrap.kf._fsz
    method_1431(this: Entity): undefined {
        if (this.field_1393 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1394!.length; var1++) {
            const var2 = this.field_1394![var1];
            if (var2.field_1395 !== undefined) {
                (var2.field_1395 as { method_1136: () => void }).method_1136();
                (SoundSystem.method_1391 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1391)(var2.field_1395);
            }
        }
        this.field_1394 = undefined;
        this.field_1393 = 0;
    }

    // 780 obf: bootstrap.kf._ftb
    method_1432(this: Entity): undefined {
        if (this.field_1393 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1394!.length; var1++) {
            let var2 = true;
            const var3 = this.field_1394![var1];
            if (var3.field_1395 !== undefined) {
                var2 = false;
                (var3.field_1395 as { method_1124: () => void }).method_1124();
                const var4 = (var3.field_1395 as { method_1183: () => number }).method_1183();
                if (var4 === SoundInstanceState.field_1188) {
                    var2 = true;
                    (SoundSystem.method_1391 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1391)(var3.field_1395);
                } else if (var4 === SoundInstanceState.field_1187) {
                    (
                        SoundSystem.method_1380 as ((arg0: {} | null) => ReturnType<typeof SoundSystem.method_1380>) &
                            typeof SoundSystem.method_1380
                    )(var3.field_1395);
                }

                if (var2) {
                    this.field_1394![var1].field_1395 = undefined;
                    this.field_1393--;
                }
            }
        }
    }

    // 780 obf: bootstrap.kf._fte
    method_1433(this: Entity, arg0: number): boolean {
        if (this.field_1393 === 0) {
            return false;
        }
        for (let var1 = 0; var1 < this.field_1394!.length; var1++) {
            if (this.field_1394![var1].field_1395 !== undefined && this.field_1394![var1].field_1396 === arg0) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.kf._ftg
    method_1434(this: Entity, arg0: unknown, arg1: number): undefined {
        if (this.field_1394 === undefined) {
            this.field_1394 = [
                {
                    field_1395: arg0,
                    field_1396: arg1
                }
            ];
            this.field_1393 = 1;
            return;
        }
        for (let var1 = 0; var1 < this.field_1394.length; var1++) {
            const var2 = this.field_1394[var1];
            if (var2.field_1395 === undefined) {
                var2.field_1395 = arg0;
                var2.field_1396 = arg1;
                this.field_1393++;
                return;
            }
        }
        this.field_1394.push({
            field_1395: arg0,
            field_1396: arg1
        });
        this.field_1393++;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Entity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
