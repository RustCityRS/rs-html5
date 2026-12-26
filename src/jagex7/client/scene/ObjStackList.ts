import type { Entity } from '../../game/runetek5/scene/Entity';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SceneRequestList } from './SceneRequestList';
import { ObjStackEntity } from './entities/ObjStackEntity';

// 783 obf: bootstrap.bzo.a
// 783 obf: bootstrap.bzo
export const ObjStackList = (arg0: {
    // 783 obf: bootstrap._cjz
    sceneManager: typeof SceneManager;
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_2814: {
                // 783 obf: bootstrap._cjz
                sceneManager: typeof SceneManager;
            };
            field_3983: false;
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({
        field_2814: arg0,
        field_3983: false
    }) as SceneRequestList & {
        method_3309: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        method_3310: (arg0: { method_1759: (arg0: unknown) => unknown }, arg1: unknown) => void;
        method_3311: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    const var2 = arg0;
    var1.method_3309 = (arg0: unknown, arg1: unknown, arg2: unknown): void => {
        let var1_2 = var1.method_3262(arg0 as { method_1759: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            const var2_2 = new GraphNode();
            const var3 = var2.sceneManager.method_1745();
            var1_2 = (
                ObjStackEntity as ((arg0: {
                    node: GraphNode;
                    parent: null;
                    world: unknown;
                    field_2814: {
                        // 783 obf: bootstrap._cjz
                        sceneManager: typeof SceneManager;
                    };
                    field_3984: unknown;
                }) => Entity) &
                    typeof ObjStackEntity
            )({
                node: var2_2,
                parent: null,
                world: var3,
                field_2814: var2,
                field_3984: arg0
            });
            var2_2.method_1440(var1_2);
            (var1.method_3806 as ((arg0: typeof var1_2) => void) & typeof var1.method_3806)(var1_2);
        }
        (var1_2 as typeof var1_2 & { method_3806: (arg0: unknown, arg1: unknown) => void }).method_3806(arg1, arg2);
    };

    var1.method_3310 = (arg0, arg1: unknown) => {
        for (let var1_2 = var1.method_386(); var1_2 !== undefined; var1_2 = var1.method_387()) {
            if (arg0.method_1759((var1_2 as typeof var1_2 & { method_3768: () => unknown }).method_3768())) {
                (var1_2 as typeof var1_2 & { method_3807: (arg0: unknown) => void }).method_3807(arg1);
                if ((var1_2 as typeof var1_2 & { method_3808: () => unknown }).method_3808()) {
                    (var1_2 as typeof var1_2 & { method_68: () => void }).method_68();
                    var1.remove();
                }
                return;
            }
        }
    };

    var1.method_3311 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
        const var1_2 = var1.method_3262(arg0 as { method_1759: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            throw new Error('1584 ');
        }
        (var1_2 as typeof var1_2 & { method_3311: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_3311(arg1, arg2, arg3);
    };
    return var1;
};
