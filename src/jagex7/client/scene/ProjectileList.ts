import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';

// 831 obf: bootstrap.vo.d
// 831 obf: bootstrap.vo
export class ProjectileList {
    // Candidate method: _sg = mainLogic
    // 831 obf: bootstrap.vo.b
    static #field_6383: {
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._clu
        sceneManager: { method_1811: () => { method_1812: () => unknown } };
    };

    // 831 obf: bootstrap.vo.a
    static readonly #field_6384 = new IndexedList();

    private constructor() {}

    // 831 obf: bootstrap.vo.e
    // 831 obf: bootstrap.vo._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._clu
        sceneManager: { method_1811: () => { method_1812: () => unknown } };
    }): void {
        ProjectileList.#field_6383 = arg0;
    }

    // 831 obf: bootstrap.vo.c
    // 831 obf: bootstrap.vo._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        let var1 = ProjectileList.#field_6384.getFirst();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_420: () => void }).method_420();
            var1 = ProjectileList.#field_6384.getNext();
        }
        ProjectileList.#field_6384.method_154();
    }

    // 831 obf: bootstrap.vo._sg
    static method_434(): void {
        const var1 = ProjectileList.#field_6383.field_2119.method_1607();
        let var2 = ProjectileList.#field_6384.getFirst();
        while (var2 !== undefined) {
            if ((var2 as typeof var2 & { method_1083: (arg0: unknown) => unknown }).method_1083(var1)) {
                (var2 as typeof var2 & { method_420: () => void }).method_420();
                ProjectileList.#field_6384.remove();
            } else {
                (var2 as typeof var2 & { method_3560: (arg0: unknown) => void }).method_3560(var1);
            }
            var2 = ProjectileList.#field_6384.getNext();
        }
    }

    // 831 obf: bootstrap.vo._iv
    static mainDraw(): void {
        const var1 = ProjectileList.#field_6383.field_2119.method_1607();
        let var2 = ProjectileList.#field_6384.getFirst();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1507: (arg0: unknown) => void }).method_1507(var1);
            var2 = ProjectileList.#field_6384.getNext();
        }
    }

    // 831 obf: bootstrap.vo.add
    static add(arg0: {
        // 831 obf: bootstrap._ho
        field_2413: unknown;
        // 831 obf: bootstrap._epm
        field_1099: unknown;
        // 831 obf: bootstrap._epp
        field_1101: unknown;
        // 831 obf: bootstrap._hzi
        field_2414: unknown;
        // 831 obf: bootstrap._hzj
        field_2415: unknown;
        // 831 obf: bootstrap._hzk
        field_2416: unknown;
        // 831 obf: bootstrap._hzm
        field_2417: unknown;
        // 831 obf: bootstrap._hzo
        field_2418: unknown;
        // 831 obf: bootstrap._hzp
        field_2419: unknown;
        // 831 obf: bootstrap._hp
        field_2420: unknown;
        // 831 obf: bootstrap._hs
        field_2421: unknown;
        // 831 obf: bootstrap._hzr
        field_2422: unknown;
        // 831 obf: bootstrap._hzt
        field_2423: unknown;
        // 831 obf: bootstrap._hzv
        field_2424: unknown;
        // 831 obf: bootstrap._hu
        field_1499: unknown;
        // 831 obf: bootstrap._hn
        field_2118: { field_2119: { method_1607: () => unknown }; sceneManager: { method_1811: () => { method_1812: unknown } } };
        // 831 obf: bootstrap.parent
        parent: { method_1059: (arg0: GraphNode) => void } | null;
        // 831 obf: bootstrap._cut
        world: { method_1812: () => unknown };
        // 831 obf: bootstrap.node
        node: GraphNode;
        // 831 obf: bootstrap.level
        level: number;
    }): void {
        if (arg0.field_2413 === undefined || arg0.field_1099 === undefined || arg0.field_1101 === undefined || arg0.field_2414 === undefined || arg0.field_2415 === undefined || arg0.field_2416 === undefined || arg0.field_2417 === undefined || arg0.field_2418 === undefined || arg0.field_2419 === undefined || arg0.field_2420 === undefined || arg0.field_2421 === undefined || arg0.field_2422 === undefined || arg0.field_2423 === undefined || arg0.field_2424 === undefined || arg0.field_1499 === undefined) {
            throw new Error('644 ');
        }
        let var1: {
            // 831 obf: bootstrap._had
            method_1059: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = ProjectileList.#field_6383.sceneManager.method_1811();
        if (var3 !== null) {
            var1 = var3.method_1812() as {
                // 831 obf: bootstrap._had
                method_1059: (arg0: GraphNode) => void;
            } | null;
            var1!.method_1059(var2);
        }
        arg0.field_2118 = ProjectileList.#field_6383;
        arg0.parent = var1;
        arg0.world = var3;
        arg0.node = var2;
        arg0.level = ZoneUpdate.method_2778();
        const var4 = (ProjectileAnimation as ((arg0_2: typeof arg0) => {}) & typeof ProjectileAnimation)(arg0);
        var2.method_1886(var4);
        ProjectileList.#field_6384.method_979(var4);
    }
}
