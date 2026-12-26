import type { Entity } from '../../game/runetek5/scene/Entity';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SceneRequestList } from './SceneRequestList';
import { ObjStackEntity } from './entities/ObjStackEntity';

// 789 obf: bootstrap.bwy.a
// 789 obf: bootstrap.bwy
export const ObjStackList = (arg0: {
    // 789 obf: bootstrap._ckr
    sceneManager: typeof SceneManager;
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_1481: {
                // 789 obf: bootstrap._ckr
                sceneManager: typeof SceneManager;
            };
            field_3710: false;
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({
        field_1481: arg0,
        field_3710: false
    }) as SceneRequestList & {
        method_2302: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        method_2303: (arg0: { method_41: (arg0: unknown) => unknown }, arg1: unknown) => void;
        method_2304: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    const var2 = arg0;
    var1.method_2302 = (arg0: unknown, arg1: unknown, arg2: unknown): void => {
        let var1_2 = var1.method_3202(arg0 as { method_41: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            const var2_2 = new GraphNode();
            const var3 = var2.sceneManager.method_1785();
            var1_2 = (
                ObjStackEntity as ((arg0: {
                    node: GraphNode;
                    parent: null;
                    world: unknown;
                    field_1481: {
                        // 789 obf: bootstrap._ckr
                        sceneManager: typeof SceneManager;
                    };
                    field_3711: unknown;
                }) => Entity) &
                    typeof ObjStackEntity
            )({
                node: var2_2,
                parent: null,
                world: var3,
                field_1481: var2,
                field_3711: arg0
            });
            var2_2.method_1951(var1_2);
            (var1.method_3370 as ((arg0: typeof var1_2) => void) & typeof var1.method_3370)(var1_2);
        }
        (var1_2 as typeof var1_2 & { method_3370: (arg0: unknown, arg1: unknown) => void }).method_3370(arg1, arg2);
    };

    var1.method_2303 = (arg0, arg1: unknown) => {
        for (let var1_2 = var1.method_150(); var1_2 !== undefined; var1_2 = var1.method_151()) {
            if (arg0.method_41((var1_2 as typeof var1_2 & { method_3369: () => unknown }).method_3369())) {
                (var1_2 as typeof var1_2 & { method_3371: (arg0: unknown) => void }).method_3371(arg1);
                if ((var1_2 as typeof var1_2 & { method_3375: () => unknown }).method_3375()) {
                    (var1_2 as typeof var1_2 & { method_135: () => void }).method_135();
                    var1.remove();
                }
                return;
            }
        }
    };

    var1.method_2304 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
        const var1_2 = var1.method_3202(arg0 as { method_41: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            throw new Error('1124 ');
        }
        (var1_2 as typeof var1_2 & { method_2304: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2304(arg1, arg2, arg3);
    };
    return var1;
};
