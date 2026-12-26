import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';

// 822 obf: bootstrap.bml.d
// 822 obf: bootstrap.bml
export class ProjectileList {
    // Candidate method: _rt = mainLogic
    // 822 obf: bootstrap.bml.c
    static #field_7031: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._cla
        sceneManager: { method_1810: () => { method_1811: () => unknown } };
    };

    // 822 obf: bootstrap.bml.a
    static readonly #field_7032 = new IndexedList();

    private constructor() {}

    // 822 obf: bootstrap.bml.e
    // 822 obf: bootstrap.bml._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._cla
        sceneManager: { method_1810: () => { method_1811: () => unknown } };
    }): void {
        ProjectileList.#field_7031 = arg0;
    }

    // 822 obf: bootstrap.bml.b
    // 822 obf: bootstrap.bml._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        let var1 = ProjectileList.#field_7032.method_474();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_150: () => void }).method_150();
            var1 = ProjectileList.#field_7032.method_475();
        }
        ProjectileList.#field_7032.method_33();
    }

    // 822 obf: bootstrap.bml._rt
    static method_196(): void {
        const var1 = ProjectileList.#field_7031.field_1612.method_1681();
        let var2 = ProjectileList.#field_7032.method_474();
        while (var2 !== undefined) {
            if ((var2 as typeof var2 & { method_1044: (arg0: unknown) => unknown }).method_1044(var1)) {
                (var2 as typeof var2 & { method_150: () => void }).method_150();
                ProjectileList.#field_7032.remove();
            } else {
                (var2 as typeof var2 & { method_2647: (arg0: unknown) => void }).method_2647(var1);
            }
            var2 = ProjectileList.#field_7032.method_475();
        }
    }

    // 822 obf: bootstrap.bml._jf
    static mainDraw(): void {
        const var1 = ProjectileList.#field_7031.field_1612.method_1681();
        let var2 = ProjectileList.#field_7032.method_474();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1529: (arg0: unknown) => void }).method_1529(var1);
            var2 = ProjectileList.#field_7032.method_475();
        }
    }

    // 822 obf: bootstrap.bml.add
    static add(arg0: {
        // 822 obf: bootstrap._hp
        field_2992: unknown;
        // 822 obf: bootstrap._epc
        field_509: unknown;
        // 822 obf: bootstrap._epe
        field_510: unknown;
        // 822 obf: bootstrap._htq
        field_3000: unknown;
        // 822 obf: bootstrap._htr
        field_3001: unknown;
        // 822 obf: bootstrap._htt
        field_3002: unknown;
        // 822 obf: bootstrap._htv
        field_3003: unknown;
        // 822 obf: bootstrap._htx
        field_3004: unknown;
        // 822 obf: bootstrap._hty
        field_3005: unknown;
        // 822 obf: bootstrap._hq
        field_2993: unknown;
        // 822 obf: bootstrap._hs
        field_2995: unknown;
        // 822 obf: bootstrap._htz
        field_3006: unknown;
        // 822 obf: bootstrap._hub
        field_3007: unknown;
        // 822 obf: bootstrap._hud
        field_3008: unknown;
        // 822 obf: bootstrap._ht
        field_711: unknown;
        // 822 obf: bootstrap._hn
        field_1611: { field_1612: { method_1681: () => unknown }; sceneManager: { method_1810: () => { method_1811: unknown } } };
        // 822 obf: bootstrap.parent
        parent: { method_1237: (arg0: GraphNode) => void } | null;
        // 822 obf: bootstrap._cue
        world: { method_1811: () => unknown };
        // 822 obf: bootstrap.node
        node: GraphNode;
        // 822 obf: bootstrap.level
        level: number;
    }): void {
        if (arg0.field_2992 === undefined || arg0.field_509 === undefined || arg0.field_510 === undefined || arg0.field_3000 === undefined || arg0.field_3001 === undefined || arg0.field_3002 === undefined || arg0.field_3003 === undefined || arg0.field_3004 === undefined || arg0.field_3005 === undefined || arg0.field_2993 === undefined || arg0.field_2995 === undefined || arg0.field_3006 === undefined || arg0.field_3007 === undefined || arg0.field_3008 === undefined || arg0.field_711 === undefined) {
            throw new Error('1381 ');
        }
        let var1: {
            // 822 obf: bootstrap._gyc
            method_1237: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = ProjectileList.#field_7031.sceneManager.method_1810();
        if (var3 !== null) {
            var1 = var3.method_1811() as {
                // 822 obf: bootstrap._gyc
                method_1237: (arg0: GraphNode) => void;
            } | null;
            var1!.method_1237(var2);
        }
        arg0.field_1611 = ProjectileList.#field_7031;
        arg0.parent = var1;
        arg0.world = var3;
        arg0.node = var2;
        arg0.level = ZoneUpdate.method_2501();
        const var4 = (ProjectileAnimation as ((arg0_2: typeof arg0) => {}) & typeof ProjectileAnimation)(arg0);
        var2.method_1872(var4);
        ProjectileList.#field_7032.method_914(var4);
    }
}
