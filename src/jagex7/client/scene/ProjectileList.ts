import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';

// 789 obf: bootstrap.bzt.c
// 789 obf: bootstrap.bzt
export class ProjectileList {
    // Candidate method: _rm = mainLogic
    // 789 obf: bootstrap.bzt.b
    static #field_6733: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._ckr
        sceneManager: { method_1785: () => { method_1786: () => unknown } };
    };

    // 789 obf: bootstrap.bzt.a
    static readonly #field_6734 = new IndexedList();

    private constructor() {}

    // 789 obf: bootstrap.bzt.d
    // 789 obf: bootstrap.bzt._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._ckr
        sceneManager: { method_1785: () => { method_1786: () => unknown } };
    }): void {
        ProjectileList.#field_6733 = arg0;
    }

    // 789 obf: bootstrap.bzt.e
    // 789 obf: bootstrap.bzt._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        let var1 = ProjectileList.#field_6734.method_150();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_135: () => void }).method_135();
            var1 = ProjectileList.#field_6734.method_151();
        }
        ProjectileList.#field_6734.method_444();
    }

    // 789 obf: bootstrap.bzt._rm
    static method_142(): void {
        const var1 = ProjectileList.#field_6733.field_1482.method_1492();
        let var2 = ProjectileList.#field_6734.method_150();
        while (var2 !== undefined) {
            if ((var2 as typeof var2 & { method_1237: (arg0: unknown) => unknown }).method_1237(var1)) {
                (var2 as typeof var2 & { method_135: () => void }).method_135();
                ProjectileList.#field_6734.remove();
            } else {
                (var2 as typeof var2 & { method_3201: (arg0: unknown) => void }).method_3201(var1);
            }
            var2 = ProjectileList.#field_6734.method_151();
        }
    }

    // 789 obf: bootstrap.bzt._it
    static mainDraw(): void {
        const var1 = ProjectileList.#field_6733.field_1482.method_1492();
        let var2 = ProjectileList.#field_6734.method_150();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1537: (arg0: unknown) => void }).method_1537(var1);
            var2 = ProjectileList.#field_6734.method_151();
        }
    }

    // 789 obf: bootstrap.bzt.add
    static add(arg0: {
        // 789 obf: bootstrap._hl
        field_2694: unknown;
        // 789 obf: bootstrap._emg
        field_710: unknown;
        // 789 obf: bootstrap._emi
        field_712: unknown;
        // 789 obf: bootstrap._hpm
        field_2695: unknown;
        // 789 obf: bootstrap._hpn
        field_2696: unknown;
        // 789 obf: bootstrap._hpo
        field_2697: unknown;
        // 789 obf: bootstrap._hpq
        field_2698: unknown;
        // 789 obf: bootstrap._hpr
        field_2699: unknown;
        // 789 obf: bootstrap._hps
        field_2700: unknown;
        // 789 obf: bootstrap._hn
        field_2701: unknown;
        // 789 obf: bootstrap._hq
        field_2702: unknown;
        // 789 obf: bootstrap._hpu
        field_2703: unknown;
        // 789 obf: bootstrap._hpw
        field_2704: unknown;
        // 789 obf: bootstrap._hpx
        field_2705: unknown;
        // 789 obf: bootstrap._hr
        field_717: unknown;
        // 789 obf: bootstrap._hk
        field_1481: { field_1482: { method_1492: () => unknown }; sceneManager: { method_1785: () => { method_1786: unknown } } };
        // 789 obf: bootstrap.parent
        parent: { method_437: (arg0: GraphNode) => void } | null;
        // 789 obf: bootstrap._ctl
        world: { method_1786: () => unknown };
        // 789 obf: bootstrap.node
        node: GraphNode;
        // 789 obf: bootstrap.level
        level: number;
    }): void {
        if (arg0.field_2694 === undefined || arg0.field_710 === undefined || arg0.field_712 === undefined || arg0.field_2695 === undefined || arg0.field_2696 === undefined || arg0.field_2697 === undefined || arg0.field_2698 === undefined || arg0.field_2699 === undefined || arg0.field_2700 === undefined || arg0.field_2701 === undefined || arg0.field_2702 === undefined || arg0.field_2703 === undefined || arg0.field_2704 === undefined || arg0.field_2705 === undefined || arg0.field_717 === undefined) {
            throw new Error('1072 ');
        }
        let var1: {
            // 789 obf: bootstrap._gtv
            method_437: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = ProjectileList.#field_6733.sceneManager.method_1785();
        if (var3 !== null) {
            var1 = var3.method_1786() as {
                // 789 obf: bootstrap._gtv
                method_437: (arg0: GraphNode) => void;
            } | null;
            var1!.method_437(var2);
        }
        arg0.field_1481 = ProjectileList.#field_6733;
        arg0.parent = var1;
        arg0.world = var3;
        arg0.node = var2;
        arg0.level = ZoneUpdate.method_2308();
        const var4 = (ProjectileAnimation as ((arg0_2: typeof arg0) => {}) & typeof ProjectileAnimation)(arg0);
        var2.method_1951(var4);
        ProjectileList.#field_6734.method_519(var4);
    }
}
