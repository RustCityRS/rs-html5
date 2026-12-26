import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';

// 780 obf: bootstrap.qb.c
// 780 obf: bootstrap.qb
export class ProjectileList {
    // Candidate method: _rn = mainLogic
    // 780 obf: bootstrap.qb.b
    static #field_5107: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._ckk
        sceneManager: { method_1518: () => { method_1548: () => unknown } };
    };

    // 780 obf: bootstrap.qb.a
    static readonly #field_5108 = new IndexedList();

    private constructor() {}

    // 780 obf: bootstrap.qb.e
    // 780 obf: bootstrap.qb._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._ckk
        sceneManager: { method_1518: () => { method_1548: () => unknown } };
    }): void {
        ProjectileList.#field_5107 = arg0;
    }

    // 780 obf: bootstrap.qb.d
    // 780 obf: bootstrap.qb._can
    static method_1549(arg0?: unknown, arg1?: unknown): void {
        let var1 = ProjectileList.#field_5108.method_382();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_607: () => void }).method_607();
            var1 = ProjectileList.#field_5108.method_383();
        }
        ProjectileList.#field_5108.method_179();
    }

    // 780 obf: bootstrap.qb._rn
    static method_567(): void {
        const var1 = ProjectileList.#field_5107.field_1459.method_1480();
        let var2 = ProjectileList.#field_5108.method_382();
        while (var2 !== undefined) {
            if ((var2 as typeof var2 & { method_1139: (arg0: unknown) => unknown }).method_1139(var1)) {
                (var2 as typeof var2 & { method_607: () => void }).method_607();
                ProjectileList.#field_5108.remove();
            } else {
                (var2 as typeof var2 & { method_1485: (arg0: unknown) => void }).method_1485(var1);
            }
            var2 = ProjectileList.#field_5108.method_383();
        }
    }

    // 780 obf: bootstrap.qb._ij
    static mainDraw(): void {
        const var1 = ProjectileList.#field_5107.field_1459.method_1480();
        let var2 = ProjectileList.#field_5108.method_382();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1470: (arg0: unknown) => void }).method_1470(var1);
            var2 = ProjectileList.#field_5108.method_383();
        }
    }

    // 780 obf: bootstrap.qb.add
    static add(arg0: {
        // 780 obf: bootstrap._he
        field_1462: unknown;
        // 780 obf: bootstrap._ekn
        field_821: unknown;
        // 780 obf: bootstrap._ekq
        field_823: unknown;
        // 780 obf: bootstrap._hnn
        field_1463: unknown;
        // 780 obf: bootstrap._hno
        field_1464: unknown;
        // 780 obf: bootstrap._hnq
        field_1465: unknown;
        // 780 obf: bootstrap._hnr
        field_1466: unknown;
        // 780 obf: bootstrap._hnt
        field_1467: unknown;
        // 780 obf: bootstrap._hnv
        field_1468: unknown;
        // 780 obf: bootstrap._hf
        field_1469: unknown;
        // 780 obf: bootstrap._hj
        field_1470: unknown;
        // 780 obf: bootstrap._hnx
        field_1471: unknown;
        // 780 obf: bootstrap._hnz
        field_1472: unknown;
        // 780 obf: bootstrap._hob
        field_1473: unknown;
        // 780 obf: bootstrap._hk
        field_1127: unknown;
        // 780 obf: bootstrap._hd
        field_1457: { field_1459: { method_1480: () => unknown }; sceneManager: { method_1518: () => { method_1548: unknown } } };
        // 780 obf: bootstrap.parent
        parent: { method_1092: (arg0: GraphNode) => void } | null;
        // 780 obf: bootstrap._csx
        world: { method_1548: () => unknown };
        // 780 obf: bootstrap.node
        node: GraphNode;
        // 780 obf: bootstrap.level
        level: number;
    }): void {
        if (arg0.field_1462 === undefined || arg0.field_821 === undefined || arg0.field_823 === undefined || arg0.field_1463 === undefined || arg0.field_1464 === undefined || arg0.field_1465 === undefined || arg0.field_1466 === undefined || arg0.field_1467 === undefined || arg0.field_1468 === undefined || arg0.field_1469 === undefined || arg0.field_1470 === undefined || arg0.field_1471 === undefined || arg0.field_1472 === undefined || arg0.field_1473 === undefined || arg0.field_1127 === undefined) {
            throw new Error('1248 ');
        }
        let var1: {
            // 780 obf: bootstrap._grs
            method_1092: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = ProjectileList.#field_5107.sceneManager.method_1518();
        if (var3 !== null) {
            var1 = var3.method_1548() as {
                // 780 obf: bootstrap._grs
                method_1092: (arg0: GraphNode) => void;
            } | null;
            var1!.method_1092(var2);
        }
        arg0.field_1457 = ProjectileList.#field_5107;
        arg0.parent = var1;
        arg0.world = var3;
        arg0.node = var2;
        arg0.level = ZoneUpdate.method_1525();
        const var4 = (ProjectileAnimation as ((arg0_2: typeof arg0) => {}) & typeof ProjectileAnimation)(arg0);
        var2.method_1537(var4);
        ProjectileList.#field_5108.method_473(var4);
    }
}
