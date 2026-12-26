import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';

// 783 obf: bootstrap.bol.d
// 783 obf: bootstrap.bol
export class ProjectileList {
    // Candidate method: _rq = mainLogic
    // 783 obf: bootstrap.bol.c
    static #field_6434: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cjz
        sceneManager: { method_1745: () => { method_2437: () => unknown } };
    };

    // 783 obf: bootstrap.bol.a
    static readonly #field_6435 = new IndexedList();

    private constructor() {}

    // 783 obf: bootstrap.bol.e
    // 783 obf: bootstrap.bol._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cjz
        sceneManager: { method_1745: () => { method_2437: () => unknown } };
    }): void {
        ProjectileList.#field_6434 = arg0;
    }

    // 783 obf: bootstrap.bol.b
    // 783 obf: bootstrap.bol._cag
    static method_2501(arg0?: unknown, arg1?: unknown): void {
        let var1 = ProjectileList.#field_6435.method_386();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_68: () => void }).method_68();
            var1 = ProjectileList.#field_6435.method_387();
        }
        ProjectileList.#field_6435.method_388();
    }

    // 783 obf: bootstrap.bol._rq
    static method_698(): void {
        const var1 = ProjectileList.#field_6434.field_1693.method_1746();
        let var2 = ProjectileList.#field_6435.method_386();
        while (var2 !== undefined) {
            if ((var2 as typeof var2 & { method_1350: (arg0: unknown) => unknown }).method_1350(var1)) {
                (var2 as typeof var2 & { method_68: () => void }).method_68();
                ProjectileList.#field_6435.remove();
            } else {
                (var2 as typeof var2 & { method_3446: (arg0: unknown) => void }).method_3446(var1);
            }
            var2 = ProjectileList.#field_6435.method_387();
        }
    }

    // 783 obf: bootstrap.bol._io
    static mainDraw(): void {
        const var1 = ProjectileList.#field_6434.field_1693.method_1746();
        let var2 = ProjectileList.#field_6435.method_386();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_2043: (arg0: unknown) => void }).method_2043(var1);
            var2 = ProjectileList.#field_6435.method_387();
        }
    }

    // 783 obf: bootstrap.bol.add
    static add(arg0: {
        // 783 obf: bootstrap._hm
        field_3235: unknown;
        // 783 obf: bootstrap._ejv
        field_963: unknown;
        // 783 obf: bootstrap._ejx
        field_962: unknown;
        // 783 obf: bootstrap._hmu
        field_3236: unknown;
        // 783 obf: bootstrap._hmv
        field_3237: unknown;
        // 783 obf: bootstrap._hmx
        field_3238: unknown;
        // 783 obf: bootstrap._hmy
        field_3239: unknown;
        // 783 obf: bootstrap._hmz
        field_3240: unknown;
        // 783 obf: bootstrap._hna
        field_3241: unknown;
        // 783 obf: bootstrap._hn
        field_3242: unknown;
        // 783 obf: bootstrap._hp
        field_3243: unknown;
        // 783 obf: bootstrap._hnc
        field_3244: unknown;
        // 783 obf: bootstrap._hnd
        field_3245: unknown;
        // 783 obf: bootstrap._hnf
        field_3246: unknown;
        // 783 obf: bootstrap._hq
        field_1387: unknown;
        // 783 obf: bootstrap._hk
        field_2814: { field_1693: { method_1746: () => unknown }; sceneManager: { method_1745: () => { method_2437: unknown } } };
        // 783 obf: bootstrap.parent
        parent: { method_1444: (arg0: GraphNode) => void } | null;
        // 783 obf: bootstrap._csr
        world: { method_2437: () => unknown };
        // 783 obf: bootstrap.node
        node: GraphNode;
        // 783 obf: bootstrap.level
        level: number;
    }): void {
        if (arg0.field_3235 === undefined || arg0.field_963 === undefined || arg0.field_962 === undefined || arg0.field_3236 === undefined || arg0.field_3237 === undefined || arg0.field_3238 === undefined || arg0.field_3239 === undefined || arg0.field_3240 === undefined || arg0.field_3241 === undefined || arg0.field_3242 === undefined || arg0.field_3243 === undefined || arg0.field_3244 === undefined || arg0.field_3245 === undefined || arg0.field_3246 === undefined || arg0.field_1387 === undefined) {
            throw new Error('1532 ');
        }
        let var1: {
            // 783 obf: bootstrap._gri
            method_1444: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = ProjectileList.#field_6434.sceneManager.method_1745();
        if (var3 !== null) {
            var1 = var3.method_2437() as {
                // 783 obf: bootstrap._gri
                method_1444: (arg0: GraphNode) => void;
            } | null;
            var1!.method_1444(var2);
        }
        arg0.field_2814 = ProjectileList.#field_6434;
        arg0.parent = var1;
        arg0.world = var3;
        arg0.node = var2;
        arg0.level = ZoneUpdate.method_3314();
        const var4 = (ProjectileAnimation as ((arg0_2: typeof arg0) => {}) & typeof ProjectileAnimation)(arg0);
        var2.method_1440(var4);
        ProjectileList.#field_6435.method_384(var4);
    }
}
