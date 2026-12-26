import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

// 858 obf: bootstrap.uw.a
let field_5080: {
    // 858 obf: bootstrap._cll
    getUserDetails: () => { getPlayer: () => { getLevel: () => unknown; getNode: () => unknown } };
    // 858 obf: bootstrap._cmi
    sceneManager: { getActiveWorld: () => { getSceneRootNode: () => unknown } };
    // 858 obf: bootstrap._cod
    playerList: { getPlayer: (arg0: unknown) => { getNode: () => unknown } };
    // 858 obf: bootstrap._od
    npcList: { getNPC: (arg0: unknown) => { getNode: () => unknown } };
};

// 858 obf: bootstrap.uw.c
// 858 obf: bootstrap.uw
export class HintArrowList {
    // 858 obf: bootstrap.uw.b
    static readonly #field_5081 = new Array<HintArrow | undefined>(8);

    // 858 obf: bootstrap.uw.d
    static readonly #field_5082 = new Array<HintArrowPointer | undefined>(8);

    private constructor() {}

    // 858 obf: bootstrap.uw._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cll
        getUserDetails: () => { getPlayer: () => { getLevel: () => number; getNode: () => unknown } };
        // 858 obf: bootstrap._cmi
        sceneManager: { getActiveWorld: () => { getSceneRootNode: () => unknown } };
        // 858 obf: bootstrap._cod
        playerList: { getPlayer: (arg0: unknown) => { getNode: () => unknown } };
        // 858 obf: bootstrap._od
        npcList: { getNPC: (arg0: unknown) => { getNode: () => unknown } };
    }): void {
        field_5080 = arg0;
    }

    // 858 obf: bootstrap.uw._cbq
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintArrowList.#field_5081.length; var1++) {
            if (HintArrowList.#field_5081[var1] !== undefined) {
                HintArrowList.#field_5081[var1]!.destroy();
                HintArrowList.#field_5081[var1] = undefined;
            }
            if (HintArrowList.#field_5082[var1] !== undefined) {
                HintArrowList.#field_5082[var1]!.destroy();
                HintArrowList.#field_5082[var1] = undefined;
            }
        }
    }

    // 858 obf: bootstrap.uw._xtz
    static forEachHintArrow(arg0: (arg0: HintArrow | undefined) => void): void {
        for (let var1 = 0; var1 < HintArrowList.#field_5081.length; var1++) {
            const var2 = HintArrowList.#field_5081[var1];
            if (var2 !== undefined) {
                arg0(var2);
            }
        }
    }

    // 858 obf: bootstrap.uw._xub
    static method_2766(arg0: {
        // 858 obf: bootstrap._ipl
        getSlotID: () => number;
    }): boolean {
        for (let var1 = 0; var1 < HintArrowList.#field_5081.length; var1++) {
            const var2 = HintArrowList.#field_5081[var1];
            if (var2 !== undefined && var2.method_2138() === arg0.getSlotID()) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.uw.add
    static add(
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 858 obf: bootstrap.level
            level: unknown;
        },
        arg7: unknown
    ): boolean {
        let var1:
            | {
                  // 858 obf: bootstrap._gxh
                  addChild: (arg0: GraphNode) => void;
              }
            | undefined;

        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1814 ');
        }
        const var2 = field_5080.getUserDetails().getPlayer();
        if (var2 === undefined) {
            return false;
        }
        const var3 = new GraphNode();
        const var4 = field_5080.sceneManager.getActiveWorld();

        if (arg1 === HintArrowType.TARGET_PLAYER) {
            const var5 = field_5080.playerList.getPlayer(arg4);
            if (var5 === undefined) {
                return false;
            }
            var1 = var5.getNode() as {
                // 858 obf: bootstrap._gxh
                addChild: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.TARGET_NPC) {
            const var6 = field_5080.npcList.getNPC(arg4);
            if (var6 === undefined) {
                return false;
            }
            var1 = var6.getNode() as {
                // 858 obf: bootstrap._gxh
                addChild: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.TARGET_COORD) {
            if (var4 === null) {
                return false;
            }
            var1 = var4.getSceneRootNode() as {
                // 858 obf: bootstrap._gxh
                addChild: (arg0: GraphNode) => void;
            };
        }

        var1!.addChild(var3);
        let var7 = var2.getLevel();
        if (arg6 !== undefined) {
            var7 = arg6.level;
        }
        const var8 = new (
            HintArrow as (new (
                arg0: typeof field_5080,
                arg1: typeof var3,
                arg2_2: typeof var1,
                arg3: typeof var4,
                arg4_2: typeof var7,
                arg5_2: number,
                arg6_2: typeof arg2,
                arg7_2: typeof arg4,
                arg8: typeof arg5,
                arg9: typeof arg6,
                arg10: typeof arg7
            ) => HintArrow) &
                typeof HintArrow
        )(field_5080, var3, var1, var4, var7, arg1, arg2, arg4, arg5, arg6, arg7);
        var3.setEntity(var8);
        HintArrowList.#field_5081[arg0] = var8;
        if (arg3 !== -1) {
            if (HintArrowList.#field_5082[arg0] !== undefined) {
                HintArrowList.#field_5082[arg0].destroy();
            }
            var1 = var2.getNode() as {
                // 858 obf: bootstrap._gxh
                addChild: (arg0: GraphNode) => void;
            };
            const var9 = new GraphNode();
            var1.addChild(var9);
            HintArrowList.#field_5082[arg0] = new (
                HintArrowPointer as (new (
                    arg0: typeof field_5080,
                    arg1: typeof var9,
                    arg2: typeof var1,
                    arg3: typeof var4,
                    arg4_2: typeof var7,
                    arg5: number,
                    arg6_2: number,
                    arg7_2: typeof arg4,
                    arg8: typeof arg6,
                    arg9: typeof arg7
                ) => HintArrowPointer) &
                    typeof HintArrowPointer
            )(field_5080, var9, var1, var4, var7, arg1, arg3, arg4, arg6, arg7);
            var9.setEntity(HintArrowList.#field_5082[arg0]);
            HintArrowList.#field_5082[arg0].build();
        }
        return true;
    }

    // 858 obf: bootstrap.uw._il
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_5081.length; var1++) {
            if (HintArrowList.#field_5082[var1] !== undefined) {
                HintArrowList.#field_5082[var1]!.build();
            }
        }
    }

    // 858 obf: bootstrap.uw._rv
    static mainLogic(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_5081.length; var1++) {
            if (HintArrowList.#field_5081[var1] !== undefined) {
                HintArrowList.#field_5081[var1]!.mainLogic();
            }
            if (HintArrowList.#field_5082[var1] !== undefined) {
                HintArrowList.#field_5082[var1]!.method_2683();
            }
        }
    }

    // 858 obf: bootstrap.uw.remove
    static remove(arg0: number): void {
        if (HintArrowList.#field_5081[arg0] !== undefined) {
            HintArrowList.#field_5081[arg0].destroy();
        }
        HintArrowList.#field_5081[arg0] = undefined;
        if (HintArrowList.#field_5082[arg0] !== undefined) {
            HintArrowList.#field_5082[arg0].destroy();
        }
        HintArrowList.#field_5082[arg0] = undefined;
    }

    // 858 obf: bootstrap.uw._llm
    static method_2165(arg0: number): boolean {
        return HintArrowList.#field_5081[arg0] !== undefined;
    }
}
