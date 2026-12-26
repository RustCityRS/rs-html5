import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';

// 855 obf: bootstrap.lq.d
// 855 obf: bootstrap.lq
export class ProjectileList {
    // Candidate method: _rw = mainLogic
    // 855 obf: bootstrap.lq.c
    static #field_6973: {
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._ckv
        sceneManager: { method_1323: () => { method_2376: () => unknown } };
    };

    // 855 obf: bootstrap.lq.a
    static readonly #field_6974 = new IndexedList();

    private constructor() {}

    // 855 obf: bootstrap.lq.e
    // 855 obf: bootstrap.lq._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._ckv
        sceneManager: { method_1323: () => { method_2376: () => unknown } };
    }): void {
        ProjectileList.#field_6973 = arg0;
    }

    // 855 obf: bootstrap.lq.b
    // 855 obf: bootstrap.lq._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        let var1 = ProjectileList.#field_6974.getFirst();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_93: () => void }).method_93();
            var1 = ProjectileList.#field_6974.getNext();
        }
        ProjectileList.#field_6974.method_380();
    }

    // 855 obf: bootstrap.lq._rw
    static method_124(): void {
        const var1 = ProjectileList.#field_6973.field_1322.method_2287();
        let var2 = ProjectileList.#field_6974.getFirst();
        while (var2 !== undefined) {
            if ((var2 as typeof var2 & { method_1053: (arg0: unknown) => unknown }).method_1053(var1)) {
                (var2 as typeof var2 & { method_93: () => void }).method_93();
                ProjectileList.#field_6974.remove();
            } else {
                (var2 as typeof var2 & { method_3952: (arg0: unknown) => void }).method_3952(var1);
            }
            var2 = ProjectileList.#field_6974.getNext();
        }
    }

    // 855 obf: bootstrap.lq._iu
    static mainDraw(): void {
        const var1 = ProjectileList.#field_6973.field_1322.method_2287();
        let var2 = ProjectileList.#field_6974.getFirst();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1712: (arg0: unknown) => void }).method_1712(var1);
            var2 = ProjectileList.#field_6974.getNext();
        }
    }

    // 855 obf: bootstrap.lq.add
    static add(arg0: {
        // 855 obf: bootstrap._hp
        field_3338: unknown;
        // 855 obf: bootstrap._elu
        field_807: unknown;
        // 855 obf: bootstrap._elx
        field_809: unknown;
        // 855 obf: bootstrap._hxw
        field_3339: unknown;
        // 855 obf: bootstrap._hxx
        field_3340: unknown;
        // 855 obf: bootstrap._hxy
        field_3341: unknown;
        // 855 obf: bootstrap._hxz
        field_3342: unknown;
        // 855 obf: bootstrap._hya
        field_3343: unknown;
        // 855 obf: bootstrap._hyc
        field_3344: unknown;
        // 855 obf: bootstrap._hq
        field_3345: unknown;
        // 855 obf: bootstrap._hs
        field_3346: unknown;
        // 855 obf: bootstrap._hye
        field_3347: unknown;
        // 855 obf: bootstrap._hyg
        field_3348: unknown;
        // 855 obf: bootstrap._hyh
        field_3349: unknown;
        // 855 obf: bootstrap._ht
        field_1002: unknown;
        // 855 obf: bootstrap._hn
        field_3189: { field_1322: { method_2287: () => unknown }; sceneManager: { method_1323: () => { method_2376: unknown } } };
        // 855 obf: bootstrap.parent
        parent: { method_1022: (arg0: GraphNode) => void } | null;
        // 855 obf: bootstrap._ckf
        world: { method_2376: () => unknown };
        // 855 obf: bootstrap.node
        node: GraphNode;
        // 855 obf: bootstrap.level
        level: number;
    }): void {
        if (arg0.field_3338 === undefined || arg0.field_807 === undefined || arg0.field_809 === undefined || arg0.field_3339 === undefined || arg0.field_3340 === undefined || arg0.field_3341 === undefined || arg0.field_3342 === undefined || arg0.field_3343 === undefined || arg0.field_3344 === undefined || arg0.field_3345 === undefined || arg0.field_3346 === undefined || arg0.field_3347 === undefined || arg0.field_3348 === undefined || arg0.field_3349 === undefined || arg0.field_1002 === undefined) {
            throw new Error('1440 ');
        }
        let var1: {
            // 855 obf: bootstrap._gyl
            method_1022: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = ProjectileList.#field_6973.sceneManager.method_1323();
        if (var3 !== null) {
            var1 = var3.method_2376() as {
                // 855 obf: bootstrap._gyl
                method_1022: (arg0: GraphNode) => void;
            } | null;
            var1!.method_1022(var2);
        }
        arg0.field_3189 = ProjectileList.#field_6973;
        arg0.parent = var1;
        arg0.world = var3;
        arg0.node = var2;
        arg0.level = ZoneUpdate.method_3637();
        const var4 = (ProjectileAnimation as ((arg0_2: typeof arg0) => {}) & typeof ProjectileAnimation)(arg0);
        var2.method_2190(var4);
        ProjectileList.#field_6974.method_872(var4);
    }
}
