import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';

// 858 obf: bootstrap.bam.d
// 858 obf: bootstrap.bam
export class ProjectileList {
    // 858 obf: bootstrap.bam.a
    static #field_4813: {
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._cmi
        sceneManager: { getActiveWorld: () => { getSceneRootNode: () => unknown } };
    };

    // 858 obf: bootstrap.bam.b
    static readonly #field_4814 = new IndexedList();

    private constructor() {}

    // 858 obf: bootstrap.bam.e
    // 858 obf: bootstrap.bam._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._cmi
        sceneManager: { getActiveWorld: () => { getSceneRootNode: () => unknown } };
    }): void {
        ProjectileList.#field_4813 = arg0;
    }

    // 858 obf: bootstrap.bam.c
    // 858 obf: bootstrap.bam._cbq
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        let var1 = ProjectileList.#field_4814.getFirst();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { destroy: () => void }).destroy();
            var1 = ProjectileList.#field_4814.getNext();
        }
        ProjectileList.#field_4814.reset();
    }

    // 858 obf: bootstrap.bam._rv
    static mainLogic(): void {
        const var1 = ProjectileList.#field_4813.field_1434.method_1634();
        let var2 = ProjectileList.#field_4814.getFirst();
        while (var2 !== undefined) {
            if ((var2 as typeof var2 & { method_587: (arg0: unknown) => unknown }).method_587(var1)) {
                (var2 as typeof var2 & { destroy: () => void }).destroy();
                ProjectileList.#field_4814.remove();
            } else {
                (var2 as typeof var2 & { method_2683: (arg0: unknown) => void }).method_2683(var1);
            }
            var2 = ProjectileList.#field_4814.getNext();
        }
    }

    // 858 obf: bootstrap.bam._il
    static mainDraw(): void {
        const var1 = ProjectileList.#field_4813.field_1434.method_1634();
        let var2 = ProjectileList.#field_4814.getFirst();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { build: (arg0: unknown) => void }).build(var1);
            var2 = ProjectileList.#field_4814.getNext();
        }
    }

    // 858 obf: bootstrap.bam.add
    static add(arg0: {
        // 858 obf: bootstrap._hg
        field_1495: unknown;
        // 858 obf: bootstrap._emi
        field_358: unknown;
        // 858 obf: bootstrap._eml
        field_74: unknown;
        // 858 obf: bootstrap._hxq
        field_1496: unknown;
        // 858 obf: bootstrap._hxr
        field_1497: unknown;
        // 858 obf: bootstrap._hxs
        field_1498: unknown;
        // 858 obf: bootstrap._hxt
        field_1499: unknown;
        // 858 obf: bootstrap._hxu
        field_1500: unknown;
        // 858 obf: bootstrap._hxw
        field_1501: unknown;
        // 858 obf: bootstrap._hh
        field_1502: unknown;
        // 858 obf: bootstrap._hk
        field_1503: unknown;
        // 858 obf: bootstrap._hxx
        field_1504: unknown;
        // 858 obf: bootstrap._hxz
        field_1505: unknown;
        // 858 obf: bootstrap._hyb
        field_1506: unknown;
        // 858 obf: bootstrap._hl
        field_548: unknown;
        // 858 obf: bootstrap._hf
        field_1686: { field_1434: { method_1634: () => unknown }; sceneManager: { getActiveWorld: () => { getSceneRootNode: unknown } } };
        // 858 obf: bootstrap.parent
        parent: { addChild: (arg0: GraphNode) => void } | null;
        // 858 obf: bootstrap._clq
        world: { getSceneRootNode: () => unknown };
        // 858 obf: bootstrap.node
        node: GraphNode;
        // 858 obf: bootstrap.level
        level: number;
    }): void {
        if (arg0.field_1495 === undefined || arg0.field_358 === undefined || arg0.field_74 === undefined || arg0.field_1496 === undefined || arg0.field_1497 === undefined || arg0.field_1498 === undefined || arg0.field_1499 === undefined || arg0.field_1500 === undefined || arg0.field_1501 === undefined || arg0.field_1502 === undefined || arg0.field_1503 === undefined || arg0.field_1504 === undefined || arg0.field_1505 === undefined || arg0.field_1506 === undefined || arg0.field_548 === undefined) {
            throw new Error('1513 ');
        }
        let var1: {
            // 858 obf: bootstrap._gxh
            addChild: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = ProjectileList.#field_4813.sceneManager.getActiveWorld();
        if (var3 !== null) {
            var1 = var3.getSceneRootNode() as {
                // 858 obf: bootstrap._gxh
                addChild: (arg0: GraphNode) => void;
            } | null;
            var1!.addChild(var2);
        }
        arg0.field_1686 = ProjectileList.#field_4813;
        arg0.parent = var1;
        arg0.world = var3;
        arg0.node = var2;
        arg0.level = ZoneUpdate.method_2682();
        const var4 = (ProjectileAnimation as ((arg0_2: typeof arg0) => {}) & typeof ProjectileAnimation)(arg0);
        var2.setEntity(var4);
        ProjectileList.#field_4814.method_499(var4);
    }
}
