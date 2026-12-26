import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

// 858 obf: bootstrap.bek.a
let field_5071: {
    // 858 obf: bootstrap._cll
    getUserDetails: () => { getPlayer: () => { getLevel: () => unknown } };
    // 858 obf: bootstrap._cmi
    sceneManager: { getActiveWorld: () => { getSceneRootNode: () => { addChild: unknown } } };
};

// 858 obf: bootstrap.bek.c
// 858 obf: bootstrap.bek
export class HintTrailList {
    // 858 obf: bootstrap.bek.b
    static readonly #field_5072 = new Array<HintTrail | undefined>(8);

    private constructor() {}

    // 858 obf: bootstrap.bek._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cll
        getUserDetails: () => { getPlayer: () => { getLevel: () => unknown } };
        // 858 obf: bootstrap._cmi
        sceneManager: { getActiveWorld: () => { getSceneRootNode: () => { addChild: unknown } } };
    }): void {
        field_5071 = arg0;
    }

    // 858 obf: bootstrap.bek._cbq
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintTrailList.#field_5072.length; var1++) {
            if (HintTrailList.#field_5072[var1] !== undefined) {
                HintTrailList.#field_5072[var1]!.destroy();
                HintTrailList.#field_5072[var1] = undefined;
            }
        }
    }

    // 858 obf: bootstrap.bek._il
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintTrailList.#field_5072.length; var1++) {
            if (HintTrailList.#field_5072[var1] !== undefined) {
                HintTrailList.#field_5072[var1]!.build();
            }
        }
    }

    // 858 obf: bootstrap.bek.d
    // 858 obf: bootstrap.bek.add
    static add(arg0: Packet, arg1: number, arg2: number): boolean {
        const var1 = field_5071.getUserDetails().getPlayer();
        if (var1 === undefined) {
            return true;
        }
        const var2 = field_5071.sceneManager.getActiveWorld();
        if (var2 === null) {
            return true;
        }
        const var3 = arg1;
        const var4 = arg2;
        const var5 = arg0.gSmart1or2s();
        const var6 = new Array<number>(var5);
        const var7 = new Array<number>(var5);
        const var8 = arg0.g2();
        const var9 = arg0.g2();
        for (let var10 = 0; var10 < var5; var10++) {
            var6[var10] = var8 + arg0.g1s();
            var7[var10] = var9 + arg0.g1s();
        }
        if (HintTrailList.#field_5072[var3] === undefined || !HintTrailList.#field_5072[var3].getNode().hasParent()) {
            const var11 = new GraphNode();
            const var12 = var2.getSceneRootNode();
            (var12.addChild as (arg0: GraphNode) => void)(var11);
            const var13 = new (
                HintTrail as (new (
                    arg0: typeof field_5071,
                    arg1: typeof var11,
                    arg2: typeof var12,
                    arg3: typeof var2,
                    arg4: unknown
                ) => HintTrail) &
                    typeof HintTrail
            )(field_5071, var11, var12, var2, var1.getLevel());
            var11.setEntity(var13);
            HintTrailList.#field_5072[var3] = var13;
        }
        HintTrailList.#field_5072[var3].method_2805(var4, var5, var6, var7);
        HintTrailList.#field_5072[var3].build();
        return false;
    }

    // 858 obf: bootstrap.bek.remove
    static remove(arg0: number): void {
        HintTrailList.#field_5072[arg0]!.destroy();
        HintTrailList.#field_5072[arg0] = undefined;
    }

    // 858 obf: bootstrap.bek._llm
    static method_2165(arg0: number): boolean {
        return HintTrailList.#field_5072[arg0] !== undefined;
    }
}
