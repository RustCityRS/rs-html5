import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';

// 854 obf: bootstrap.bbr.d
// 854 obf: bootstrap.bbr
export class ProjectileList {
    // Candidate method: _rz = mainLogic
    // 854 obf: bootstrap.bbr.b
    static #field_6967: {
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._clo
        sceneManager: { method_2308: () => { method_2193: () => unknown } };
    };

    // 854 obf: bootstrap.bbr.c
    static readonly #field_6968 = new IndexedList();

    private constructor() {}

    // 854 obf: bootstrap.bbr.e
    // 854 obf: bootstrap.bbr._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._clo
        sceneManager: { method_2308: () => { method_2193: () => unknown } };
    }): void {
        ProjectileList.#field_6967 = arg0;
    }

    // 854 obf: bootstrap.bbr.a
    // 854 obf: bootstrap.bbr._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        let var1 = ProjectileList.#field_6968.method_517();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_302: () => void }).method_302();
            var1 = ProjectileList.#field_6968.method_518();
        }
        ProjectileList.#field_6968.method_64();
    }

    // 854 obf: bootstrap.bbr._rz
    static method_291(): void {
        const var1 = ProjectileList.#field_6967.field_2329.method_2107();
        let var2 = ProjectileList.#field_6968.method_517();
        while (var2 !== undefined) {
            if ((var2 as typeof var2 & { method_789: (arg0: unknown) => unknown }).method_789(var1)) {
                (var2 as typeof var2 & { method_302: () => void }).method_302();
                ProjectileList.#field_6968.remove();
            } else {
                (var2 as typeof var2 & { method_2317: (arg0: unknown) => void }).method_2317(var1);
            }
            var2 = ProjectileList.#field_6968.method_518();
        }
    }

    // 854 obf: bootstrap.bbr._jg
    static mainDraw(): void {
        const var1 = ProjectileList.#field_6967.field_2329.method_2107();
        let var2 = ProjectileList.#field_6968.method_517();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1616: (arg0: unknown) => void }).method_1616(var1);
            var2 = ProjectileList.#field_6968.method_518();
        }
    }

    // 854 obf: bootstrap.bbr.add
    static add(arg0: {
        // 854 obf: bootstrap._hr
        field_2814: unknown;
        // 854 obf: bootstrap._emw
        field_574: unknown;
        // 854 obf: bootstrap._emz
        field_555: unknown;
        // 854 obf: bootstrap._hxq
        field_2815: unknown;
        // 854 obf: bootstrap._hxs
        field_2816: unknown;
        // 854 obf: bootstrap._hxt
        field_2817: unknown;
        // 854 obf: bootstrap._hxu
        field_2818: unknown;
        // 854 obf: bootstrap._hxv
        field_2819: unknown;
        // 854 obf: bootstrap._hxw
        field_2820: unknown;
        // 854 obf: bootstrap._ht
        field_2821: unknown;
        // 854 obf: bootstrap._hw
        field_2822: unknown;
        // 854 obf: bootstrap._hxy
        field_2823: unknown;
        // 854 obf: bootstrap._hya
        field_2824: unknown;
        // 854 obf: bootstrap._hyb
        field_2825: unknown;
        // 854 obf: bootstrap._hy
        field_51: unknown;
        // 854 obf: bootstrap._hq
        field_2833: { field_2329: { method_2107: () => unknown }; sceneManager: { method_2308: () => { method_2193: unknown } } };
        // 854 obf: bootstrap.parent
        parent: { method_854: (arg0: GraphNode) => void } | null;
        // 854 obf: bootstrap._cku
        world: { method_2193: () => unknown };
        // 854 obf: bootstrap.node
        node: GraphNode;
        // 854 obf: bootstrap.level
        level: number;
    }): void {
        if (arg0.field_2814 === undefined || arg0.field_574 === undefined || arg0.field_555 === undefined || arg0.field_2815 === undefined || arg0.field_2816 === undefined || arg0.field_2817 === undefined || arg0.field_2818 === undefined || arg0.field_2819 === undefined || arg0.field_2820 === undefined || arg0.field_2821 === undefined || arg0.field_2822 === undefined || arg0.field_2823 === undefined || arg0.field_2824 === undefined || arg0.field_2825 === undefined || arg0.field_51 === undefined) {
            throw new Error('1649 ');
        }
        let var1: {
            // 854 obf: bootstrap._gyg
            method_854: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = ProjectileList.#field_6967.sceneManager.method_2308();
        if (var3 !== null) {
            var1 = var3.method_2193() as {
                // 854 obf: bootstrap._gyg
                method_854: (arg0: GraphNode) => void;
            } | null;
            var1!.method_854(var2);
        }
        arg0.field_2833 = ProjectileList.#field_6967;
        arg0.parent = var1;
        arg0.world = var3;
        arg0.node = var2;
        arg0.level = ZoneUpdate.method_2313();
        const var4 = (ProjectileAnimation as ((arg0_2: typeof arg0) => {}) & typeof ProjectileAnimation)(arg0);
        var2.method_1761(var4);
        ProjectileList.#field_6968.method_842(var4);
    }
}
