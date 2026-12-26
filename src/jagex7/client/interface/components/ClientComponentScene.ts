import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { GameStateManager } from '../../GameStateManager';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';

// 855 obf: bootstrap.hd.a
// 855 obf: bootstrap.hd
export const ClientComponentScene = (arg0: {
    // 855 obf: bootstrap._dxt
    drawComponent: (
        arg0: {
            method_3248: () => unknown;
            method_3249: () => unknown;
            method_3250: (arg0: unknown) => void;
            method_3251: () => { x: number; y: number; w: number; field_134: number };
            method_2842: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: {
            // 855 obf: bootstrap._cnr
            field_2774: typeof MainLogicManager;
            // 855 obf: bootstrap._bwq
            field_1322: typeof GameStateManager;
            // 855 obf: bootstrap._bi
            field_129: {
                method_1083: () => void;
                field_1107: {
                    method_485: () => void;
                    method_469: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: number, arg5: boolean) => void;
                };
                field_1100: number;
                field_1101: number;
                field_1102: number;
                field_1103: number;
                method_430: () => void;
                method_429: () => void;
                method_1085: () => void;
            };
            // 855 obf: bootstrap._ckv
            sceneManager: { method_1323: () => { method_1324: () => boolean } };
            // 855 obf: bootstrap._cof
            field_1635: {
                mainDraw: (
                    arg0: unknown,
                    arg1: { method_1324: () => boolean },
                    arg2: { x: number; y: number; w: number; field_134: number },
                    arg3: number,
                    arg4: number
                ) => void;
            };
            // 855 obf: bootstrap._ckx
            field_3454: {
                mainDraw: (
                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                    arg2: { x: number; y: number; w: number; field_134: number }
                ) => void;
            };
            // 855 obf: bootstrap._cmw
            field_1583: { getFirst: () => unknown; getNext: () => unknown };
            // 855 obf: bootstrap._ol
            field_2318: { getFirst: () => unknown; getNext: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 855 obf: bootstrap._bx
    method_2175: () => boolean;

    // 855 obf: bootstrap._hpg
    method_2176: (
        arg0: {
            method_3252: (
                arg0: { getTopLevelComponents: () => unknown },
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: unknown,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: { x: number; y: number }
            ) => void;
        },
        arg1: {
            // 855 obf: bootstrap._cmy
            field_1582: {
                isOpen: () => unknown;
                method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
            };
            // 855 obf: bootstrap._cnr
            field_2774: typeof MainLogicManager;
            // 855 obf: bootstrap._ckv
            sceneManager: { method_1323: () => { method_1324: () => boolean } };
            // 855 obf: bootstrap._cof
            field_1635: { method_3253: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; field_1636: unknown } };

            // 855 obf: bootstrap._cka
            method_1149: () => { method_1152: () => number };
            // 855 obf: bootstrap._cny
            field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
            // 855 obf: bootstrap._coj
            interfaceManager: {
                method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                method_3255: (arg0: boolean) => void;
                method_3256: (arg0: boolean) => void;
                method_3257: () => { x: unknown; field_1636: unknown };
                method_3258: () => boolean;
                method_1288: () => boolean;
                method_3259: (arg0: boolean) => void;
            };
            // 855 obf: bootstrap._cmw
            field_1583: { getFirst: () => unknown; getNext: () => unknown };
            // 855 obf: bootstrap._om
            field_1584: {
                method_3260: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown } | NPCEntity,
                    arg4: unknown
                ) => void;
            };
            // 855 obf: bootstrap._ol
            field_2318: { getFirst: () => unknown; getNext: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg6: unknown,
        arg7: boolean,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    ) => undefined;
}): void => {
    arg0.drawComponent = function drawComponent(arg0, arg1, arg2: number, arg3: number, arg4: unknown, arg5: unknown) {
        if (!arg0.method_3248()) {
            arg1.field_2774.load(arg0.method_3249(), arg1.field_1322.method_2287());
            return;
        }
        arg0.method_3250(this);
        const var1 = arg0.method_3251();
        arg1.field_129.method_1083();
        arg1.field_129.field_1107.method_485();
        const var2 = arg1.field_2774.method_2394().method_2328();
        let var3 =
            (
                this as {
                    // 855 obf: bootstrap._dxt
                    drawComponent: (
                        arg0: {
                            method_3248: () => unknown;
                            method_3249: () => unknown;
                            method_3250: (arg0: unknown) => void;
                            method_3251: () => { x: number; y: number; w: number; field_134: number };
                            method_2842: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._bwq
                            field_1322: typeof GameStateManager;
                            // 855 obf: bootstrap._bi
                            field_129: {
                                method_1083: () => void;
                                field_1107: {
                                    method_485: () => void;
                                    method_469: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1100: number;
                                field_1101: number;
                                field_1102: number;
                                field_1103: number;
                                method_430: () => void;
                                method_429: () => void;
                                method_1085: () => void;
                            };
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1324: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_134: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 855 obf: bootstrap._ckx
                            field_3454: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_134: number }
                                ) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 855 obf: bootstrap._bx
                    method_2175: () => boolean;

                    // 855 obf: bootstrap._hpg
                    method_2176: (
                        arg0: {
                            method_3252: (
                                arg0: { getTopLevelComponents: () => unknown },
                                arg1: unknown,
                                arg2: unknown,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: { x: number; y: number }
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cmy
                            field_1582: {
                                isOpen: () => unknown;
                                method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                            };
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                method_3253: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1636: unknown };
                            };

                            // 855 obf: bootstrap._cka
                            method_1149: () => { method_1152: () => number };
                            // 855 obf: bootstrap._cny
                            field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 855 obf: bootstrap._coj
                            interfaceManager: {
                                method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                method_3255: (arg0: boolean) => void;
                                method_3256: (arg0: boolean) => void;
                                method_3257: () => { x: unknown; field_1636: unknown };
                                method_3258: () => boolean;
                                method_1288: () => boolean;
                                method_3259: (arg0: boolean) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._om
                            field_1584: {
                                method_3260: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                        | {
                                              method_3261: () => unknown;
                                              method_1153: () => unknown;
                                              method_3043: () => unknown;
                                              method_3044: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 855 obf: bootstrap.x
                            x: number;
                            // 855 obf: bootstrap.y
                            y: number;
                        },
                        arg6: unknown,
                        arg7: boolean,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown,
                        arg13: unknown
                    ) => undefined;
                } & { getCurrentWidth: () => number }
            ).getCurrentWidth() - var2.width;
        if (var3 < 0) {
            var3 = 0;
        }
        let var4 =
            (
                this as {
                    // 855 obf: bootstrap._dxt
                    drawComponent: (
                        arg0: {
                            method_3248: () => unknown;
                            method_3249: () => unknown;
                            method_3250: (arg0: unknown) => void;
                            method_3251: () => { x: number; y: number; w: number; field_134: number };
                            method_2842: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._bwq
                            field_1322: typeof GameStateManager;
                            // 855 obf: bootstrap._bi
                            field_129: {
                                method_1083: () => void;
                                field_1107: {
                                    method_485: () => void;
                                    method_469: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1100: number;
                                field_1101: number;
                                field_1102: number;
                                field_1103: number;
                                method_430: () => void;
                                method_429: () => void;
                                method_1085: () => void;
                            };
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1324: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_134: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 855 obf: bootstrap._ckx
                            field_3454: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_134: number }
                                ) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 855 obf: bootstrap._bx
                    method_2175: () => boolean;

                    // 855 obf: bootstrap._hpg
                    method_2176: (
                        arg0: {
                            method_3252: (
                                arg0: { getTopLevelComponents: () => unknown },
                                arg1: unknown,
                                arg2: unknown,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: { x: number; y: number }
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cmy
                            field_1582: {
                                isOpen: () => unknown;
                                method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                            };
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                method_3253: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1636: unknown };
                            };

                            // 855 obf: bootstrap._cka
                            method_1149: () => { method_1152: () => number };
                            // 855 obf: bootstrap._cny
                            field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 855 obf: bootstrap._coj
                            interfaceManager: {
                                method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                method_3255: (arg0: boolean) => void;
                                method_3256: (arg0: boolean) => void;
                                method_3257: () => { x: unknown; field_1636: unknown };
                                method_3258: () => boolean;
                                method_1288: () => boolean;
                                method_3259: (arg0: boolean) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._om
                            field_1584: {
                                method_3260: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                        | {
                                              method_3261: () => unknown;
                                              method_1153: () => unknown;
                                              method_3043: () => unknown;
                                              method_3044: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 855 obf: bootstrap.x
                            x: number;
                            // 855 obf: bootstrap.y
                            y: number;
                        },
                        arg6: unknown,
                        arg7: boolean,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown,
                        arg13: unknown
                    ) => undefined;
                } & { getCurrentHeight: () => number }
            ).getCurrentHeight() - var2.height;
        if (var4 < 0) {
            var4 = 0;
        }
        const var5 = arg1.sceneManager.method_1323();
        if (var5 !== null && var5.method_1324()) {
            var3 = 0;
            var4 = 0;
        }
        var1.x = arg2 + var3 / 2;
        var1.y = arg3 + var4 / 2;
        var1.w =
            (
                this as {
                    // 855 obf: bootstrap._dxt
                    drawComponent: (
                        arg0: {
                            method_3248: () => unknown;
                            method_3249: () => unknown;
                            method_3250: (arg0: unknown) => void;
                            method_3251: () => { x: number; y: number; w: number; field_134: number };
                            method_2842: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._bwq
                            field_1322: typeof GameStateManager;
                            // 855 obf: bootstrap._bi
                            field_129: {
                                method_1083: () => void;
                                field_1107: {
                                    method_485: () => void;
                                    method_469: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1100: number;
                                field_1101: number;
                                field_1102: number;
                                field_1103: number;
                                method_430: () => void;
                                method_429: () => void;
                                method_1085: () => void;
                            };
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1324: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_134: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 855 obf: bootstrap._ckx
                            field_3454: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_134: number }
                                ) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 855 obf: bootstrap._bx
                    method_2175: () => boolean;

                    // 855 obf: bootstrap._hpg
                    method_2176: (
                        arg0: {
                            method_3252: (
                                arg0: { getTopLevelComponents: () => unknown },
                                arg1: unknown,
                                arg2: unknown,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: { x: number; y: number }
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cmy
                            field_1582: {
                                isOpen: () => unknown;
                                method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                            };
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                method_3253: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1636: unknown };
                            };

                            // 855 obf: bootstrap._cka
                            method_1149: () => { method_1152: () => number };
                            // 855 obf: bootstrap._cny
                            field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 855 obf: bootstrap._coj
                            interfaceManager: {
                                method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                method_3255: (arg0: boolean) => void;
                                method_3256: (arg0: boolean) => void;
                                method_3257: () => { x: unknown; field_1636: unknown };
                                method_3258: () => boolean;
                                method_1288: () => boolean;
                                method_3259: (arg0: boolean) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._om
                            field_1584: {
                                method_3260: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                        | {
                                              method_3261: () => unknown;
                                              method_1153: () => unknown;
                                              method_3043: () => unknown;
                                              method_3044: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 855 obf: bootstrap.x
                            x: number;
                            // 855 obf: bootstrap.y
                            y: number;
                        },
                        arg6: unknown,
                        arg7: boolean,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown,
                        arg13: unknown
                    ) => undefined;
                } & { getCurrentWidth: () => number }
            ).getCurrentWidth() - var3;
        var1.field_134 =
            (
                this as {
                    // 855 obf: bootstrap._dxt
                    drawComponent: (
                        arg0: {
                            method_3248: () => unknown;
                            method_3249: () => unknown;
                            method_3250: (arg0: unknown) => void;
                            method_3251: () => { x: number; y: number; w: number; field_134: number };
                            method_2842: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._bwq
                            field_1322: typeof GameStateManager;
                            // 855 obf: bootstrap._bi
                            field_129: {
                                method_1083: () => void;
                                field_1107: {
                                    method_485: () => void;
                                    method_469: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1100: number;
                                field_1101: number;
                                field_1102: number;
                                field_1103: number;
                                method_430: () => void;
                                method_429: () => void;
                                method_1085: () => void;
                            };
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1324: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_134: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 855 obf: bootstrap._ckx
                            field_3454: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_134: number }
                                ) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 855 obf: bootstrap._bx
                    method_2175: () => boolean;

                    // 855 obf: bootstrap._hpg
                    method_2176: (
                        arg0: {
                            method_3252: (
                                arg0: { getTopLevelComponents: () => unknown },
                                arg1: unknown,
                                arg2: unknown,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: { x: number; y: number }
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cmy
                            field_1582: {
                                isOpen: () => unknown;
                                method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                            };
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                method_3253: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1636: unknown };
                            };

                            // 855 obf: bootstrap._cka
                            method_1149: () => { method_1152: () => number };
                            // 855 obf: bootstrap._cny
                            field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 855 obf: bootstrap._coj
                            interfaceManager: {
                                method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                method_3255: (arg0: boolean) => void;
                                method_3256: (arg0: boolean) => void;
                                method_3257: () => { x: unknown; field_1636: unknown };
                                method_3258: () => boolean;
                                method_1288: () => boolean;
                                method_3259: (arg0: boolean) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._om
                            field_1584: {
                                method_3260: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                        | {
                                              method_3261: () => unknown;
                                              method_1153: () => unknown;
                                              method_3043: () => unknown;
                                              method_3044: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 855 obf: bootstrap.x
                            x: number;
                            // 855 obf: bootstrap.y
                            y: number;
                        },
                        arg6: unknown,
                        arg7: boolean,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown,
                        arg13: unknown
                    ) => undefined;
                } & { getCurrentHeight: () => number }
            ).getCurrentHeight() - var4;
        const var6 = {
            left: Math.max(0, arg1.field_129.field_1100 - var1.x),
            top: Math.max(0, arg1.field_129.field_1101 - var1.y),
            field_156: Math.max(0, var1.x + var1.w - arg1.field_129.field_1102),
            field_157: Math.max(0, var1.y + var1.field_134 - arg1.field_129.field_1103)
        };
        arg1.field_129.method_430();
        arg1.field_2774.mainDraw(arg0.method_3249(), arg1.field_1322.method_2287(), var1, var6);
        arg1.field_129.method_429();
        arg1.field_129.field_1107.method_485();
        arg1.field_129.method_1085();
        (
            EffectManager.method_754 as ((arg0: null) => void) & typeof EffectManager.method_754 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_754)
        )(EffectManager.method_752());
        if (var5 !== null && var5.method_1324()) {
            arg1.field_1635.mainDraw(arg0.method_3249(), var5, var1, Mouse.method_222().x, Mouse.method_222().y);
        } else {
            arg1.field_3454.mainDraw(arg1.field_1583, arg1.field_2318, var1);
        }
        for (let var7 = arg1.field_1583.getFirst(); var7 !== undefined; var7 = arg1.field_1583.getNext()) {
            if ((var7 as typeof var7 & { method_3043: () => unknown }).method_3043()) {
                const var8: {
                    // 855 obf: bootstrap._liy
                    getTopLevelComponents: () => unknown;
                } = (
                    var7 as typeof var7 & {
                        method_3044: () => InterfaceDefinition;
                    }
                ).method_3044();
                arg0.method_2842(var8.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_134);
            }
        }
        for (let var9 = arg1.field_2318.getFirst(); var9 !== undefined; var9 = arg1.field_2318.getNext()) {
            if ((var9 as typeof var9 & { method_3043: () => unknown }).method_3043()) {
                const var10: {
                    // 855 obf: bootstrap._liy
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_3044: () => InterfaceDefinition;
                    }
                ).method_3044();
                arg0.method_2842(var10.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_134);
            }
        }
        if (var3 > 0) {
            arg1.field_129.field_1107.method_469(
                arg2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 855 obf: bootstrap._dxt
                        drawComponent: (
                            arg0: {
                                method_3248: () => unknown;
                                method_3249: () => unknown;
                                method_3250: (arg0: unknown) => void;
                                method_3251: () => { x: number; y: number; w: number; field_134: number };
                                method_2842: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._bwq
                                field_1322: typeof GameStateManager;
                                // 855 obf: bootstrap._bi
                                field_129: {
                                    method_1083: () => void;
                                    field_1107: {
                                        method_485: () => void;
                                        method_469: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1100: number;
                                    field_1101: number;
                                    field_1102: number;
                                    field_1103: number;
                                    method_430: () => void;
                                    method_429: () => void;
                                    method_1085: () => void;
                                };
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1324: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_134: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ckx
                                field_3454: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_134: number }
                                    ) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 855 obf: bootstrap._bx
                        method_2175: () => boolean;

                        // 855 obf: bootstrap._hpg
                        method_2176: (
                            arg0: {
                                method_3252: (
                                    arg0: { getTopLevelComponents: () => unknown },
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: { x: number; y: number }
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cmy
                                field_1582: {
                                    isOpen: () => unknown;
                                    method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                };
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    method_3253: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1636: unknown };
                                };

                                // 855 obf: bootstrap._cka
                                method_1149: () => { method_1152: () => number };
                                // 855 obf: bootstrap._cny
                                field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 855 obf: bootstrap._coj
                                interfaceManager: {
                                    method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                    method_3255: (arg0: boolean) => void;
                                    method_3256: (arg0: boolean) => void;
                                    method_3257: () => { x: unknown; field_1636: unknown };
                                    method_3258: () => boolean;
                                    method_1288: () => boolean;
                                    method_3259: (arg0: boolean) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._om
                                field_1584: {
                                    method_3260: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                            | {
                                                  method_3261: () => unknown;
                                                  method_1153: () => unknown;
                                                  method_3043: () => unknown;
                                                  method_3044: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 855 obf: bootstrap.x
                                x: number;
                                // 855 obf: bootstrap.y
                                y: number;
                            },
                            arg6: unknown,
                            arg7: boolean,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown,
                            arg13: unknown
                        ) => undefined;
                    } & { getCurrentHeight: () => unknown }
                ).getCurrentHeight(),
                255,
                true
            );
            arg1.field_129.field_1107.method_469(
                arg2 +
                    (
                        this as {
                            // 855 obf: bootstrap._dxt
                            drawComponent: (
                                arg0: {
                                    method_3248: () => unknown;
                                    method_3249: () => unknown;
                                    method_3250: (arg0: unknown) => void;
                                    method_3251: () => { x: number; y: number; w: number; field_134: number };
                                    method_2842: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: number,
                                        arg4: number,
                                        arg5: number,
                                        arg6: number
                                    ) => void;
                                },
                                arg1: {
                                    // 855 obf: bootstrap._cnr
                                    field_2774: typeof MainLogicManager;
                                    // 855 obf: bootstrap._bwq
                                    field_1322: typeof GameStateManager;
                                    // 855 obf: bootstrap._bi
                                    field_129: {
                                        method_1083: () => void;
                                        field_1107: {
                                            method_485: () => void;
                                            method_469: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1100: number;
                                        field_1101: number;
                                        field_1102: number;
                                        field_1103: number;
                                        method_430: () => void;
                                        method_429: () => void;
                                        method_1085: () => void;
                                    };
                                    // 855 obf: bootstrap._ckv
                                    sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                    // 855 obf: bootstrap._cof
                                    field_1635: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1324: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_134: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 855 obf: bootstrap._ckx
                                    field_3454: {
                                        mainDraw: (
                                            arg0: { getFirst: () => unknown; getNext: () => unknown },
                                            arg1: { getFirst: () => unknown; getNext: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_134: number }
                                        ) => void;
                                    };
                                    // 855 obf: bootstrap._cmw
                                    field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                    // 855 obf: bootstrap._ol
                                    field_2318: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 855 obf: bootstrap._bx
                            method_2175: () => boolean;

                            // 855 obf: bootstrap._hpg
                            method_2176: (
                                arg0: {
                                    method_3252: (
                                        arg0: { getTopLevelComponents: () => unknown },
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: unknown,
                                        arg6: unknown,
                                        arg7: unknown,
                                        arg8: { x: number; y: number }
                                    ) => void;
                                },
                                arg1: {
                                    // 855 obf: bootstrap._cmy
                                    field_1582: {
                                        isOpen: () => unknown;
                                        method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                        method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                    };
                                    // 855 obf: bootstrap._cnr
                                    field_2774: typeof MainLogicManager;
                                    // 855 obf: bootstrap._ckv
                                    sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                    // 855 obf: bootstrap._cof
                                    field_1635: {
                                        method_3253: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_1636: unknown };
                                    };

                                    // 855 obf: bootstrap._cka
                                    method_1149: () => { method_1152: () => number };
                                    // 855 obf: bootstrap._cny
                                    field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 855 obf: bootstrap._coj
                                    interfaceManager: {
                                        method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                        method_3255: (arg0: boolean) => void;
                                        method_3256: (arg0: boolean) => void;
                                        method_3257: () => { x: unknown; field_1636: unknown };
                                        method_3258: () => boolean;
                                        method_1288: () => boolean;
                                        method_3259: (arg0: boolean) => void;
                                    };
                                    // 855 obf: bootstrap._cmw
                                    field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                    // 855 obf: bootstrap._om
                                    field_1584: {
                                        method_3260: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                                | {
                                                      method_3261: () => unknown;
                                                      method_1153: () => unknown;
                                                      method_3043: () => unknown;
                                                      method_3044: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 855 obf: bootstrap._ol
                                    field_2318: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 855 obf: bootstrap.x
                                    x: number;
                                    // 855 obf: bootstrap.y
                                    y: number;
                                },
                                arg6: unknown,
                                arg7: boolean,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: unknown,
                                arg11: unknown,
                                arg12: unknown,
                                arg13: unknown
                            ) => undefined;
                        } & { getCurrentWidth: () => number }
                    ).getCurrentWidth() -
                    var3 / 2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 855 obf: bootstrap._dxt
                        drawComponent: (
                            arg0: {
                                method_3248: () => unknown;
                                method_3249: () => unknown;
                                method_3250: (arg0: unknown) => void;
                                method_3251: () => { x: number; y: number; w: number; field_134: number };
                                method_2842: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._bwq
                                field_1322: typeof GameStateManager;
                                // 855 obf: bootstrap._bi
                                field_129: {
                                    method_1083: () => void;
                                    field_1107: {
                                        method_485: () => void;
                                        method_469: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1100: number;
                                    field_1101: number;
                                    field_1102: number;
                                    field_1103: number;
                                    method_430: () => void;
                                    method_429: () => void;
                                    method_1085: () => void;
                                };
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1324: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_134: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ckx
                                field_3454: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_134: number }
                                    ) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 855 obf: bootstrap._bx
                        method_2175: () => boolean;

                        // 855 obf: bootstrap._hpg
                        method_2176: (
                            arg0: {
                                method_3252: (
                                    arg0: { getTopLevelComponents: () => unknown },
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: { x: number; y: number }
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cmy
                                field_1582: {
                                    isOpen: () => unknown;
                                    method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                };
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    method_3253: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1636: unknown };
                                };

                                // 855 obf: bootstrap._cka
                                method_1149: () => { method_1152: () => number };
                                // 855 obf: bootstrap._cny
                                field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 855 obf: bootstrap._coj
                                interfaceManager: {
                                    method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                    method_3255: (arg0: boolean) => void;
                                    method_3256: (arg0: boolean) => void;
                                    method_3257: () => { x: unknown; field_1636: unknown };
                                    method_3258: () => boolean;
                                    method_1288: () => boolean;
                                    method_3259: (arg0: boolean) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._om
                                field_1584: {
                                    method_3260: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                            | {
                                                  method_3261: () => unknown;
                                                  method_1153: () => unknown;
                                                  method_3043: () => unknown;
                                                  method_3044: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 855 obf: bootstrap.x
                                x: number;
                                // 855 obf: bootstrap.y
                                y: number;
                            },
                            arg6: unknown,
                            arg7: boolean,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown,
                            arg13: unknown
                        ) => undefined;
                    } & { getCurrentHeight: () => unknown }
                ).getCurrentHeight(),
                255,
                true
            );
        }
        if (var4 > 0) {
            arg1.field_129.field_1107.method_469(
                arg2,
                arg3,
                (
                    this as {
                        // 855 obf: bootstrap._dxt
                        drawComponent: (
                            arg0: {
                                method_3248: () => unknown;
                                method_3249: () => unknown;
                                method_3250: (arg0: unknown) => void;
                                method_3251: () => { x: number; y: number; w: number; field_134: number };
                                method_2842: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._bwq
                                field_1322: typeof GameStateManager;
                                // 855 obf: bootstrap._bi
                                field_129: {
                                    method_1083: () => void;
                                    field_1107: {
                                        method_485: () => void;
                                        method_469: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1100: number;
                                    field_1101: number;
                                    field_1102: number;
                                    field_1103: number;
                                    method_430: () => void;
                                    method_429: () => void;
                                    method_1085: () => void;
                                };
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1324: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_134: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ckx
                                field_3454: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_134: number }
                                    ) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 855 obf: bootstrap._bx
                        method_2175: () => boolean;

                        // 855 obf: bootstrap._hpg
                        method_2176: (
                            arg0: {
                                method_3252: (
                                    arg0: { getTopLevelComponents: () => unknown },
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: { x: number; y: number }
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cmy
                                field_1582: {
                                    isOpen: () => unknown;
                                    method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                };
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    method_3253: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1636: unknown };
                                };

                                // 855 obf: bootstrap._cka
                                method_1149: () => { method_1152: () => number };
                                // 855 obf: bootstrap._cny
                                field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 855 obf: bootstrap._coj
                                interfaceManager: {
                                    method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                    method_3255: (arg0: boolean) => void;
                                    method_3256: (arg0: boolean) => void;
                                    method_3257: () => { x: unknown; field_1636: unknown };
                                    method_3258: () => boolean;
                                    method_1288: () => boolean;
                                    method_3259: (arg0: boolean) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._om
                                field_1584: {
                                    method_3260: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                            | {
                                                  method_3261: () => unknown;
                                                  method_1153: () => unknown;
                                                  method_3043: () => unknown;
                                                  method_3044: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 855 obf: bootstrap.x
                                x: number;
                                // 855 obf: bootstrap.y
                                y: number;
                            },
                            arg6: unknown,
                            arg7: boolean,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown,
                            arg13: unknown
                        ) => undefined;
                    } & { getCurrentWidth: () => unknown }
                ).getCurrentWidth(),
                var4 / 2,
                255,
                true
            );
            arg1.field_129.field_1107.method_469(
                arg2,
                arg3 +
                    (
                        this as {
                            // 855 obf: bootstrap._dxt
                            drawComponent: (
                                arg0: {
                                    method_3248: () => unknown;
                                    method_3249: () => unknown;
                                    method_3250: (arg0: unknown) => void;
                                    method_3251: () => { x: number; y: number; w: number; field_134: number };
                                    method_2842: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: number,
                                        arg4: number,
                                        arg5: number,
                                        arg6: number
                                    ) => void;
                                },
                                arg1: {
                                    // 855 obf: bootstrap._cnr
                                    field_2774: typeof MainLogicManager;
                                    // 855 obf: bootstrap._bwq
                                    field_1322: typeof GameStateManager;
                                    // 855 obf: bootstrap._bi
                                    field_129: {
                                        method_1083: () => void;
                                        field_1107: {
                                            method_485: () => void;
                                            method_469: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1100: number;
                                        field_1101: number;
                                        field_1102: number;
                                        field_1103: number;
                                        method_430: () => void;
                                        method_429: () => void;
                                        method_1085: () => void;
                                    };
                                    // 855 obf: bootstrap._ckv
                                    sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                    // 855 obf: bootstrap._cof
                                    field_1635: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1324: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_134: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 855 obf: bootstrap._ckx
                                    field_3454: {
                                        mainDraw: (
                                            arg0: { getFirst: () => unknown; getNext: () => unknown },
                                            arg1: { getFirst: () => unknown; getNext: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_134: number }
                                        ) => void;
                                    };
                                    // 855 obf: bootstrap._cmw
                                    field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                    // 855 obf: bootstrap._ol
                                    field_2318: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 855 obf: bootstrap._bx
                            method_2175: () => boolean;

                            // 855 obf: bootstrap._hpg
                            method_2176: (
                                arg0: {
                                    method_3252: (
                                        arg0: { getTopLevelComponents: () => unknown },
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: unknown,
                                        arg6: unknown,
                                        arg7: unknown,
                                        arg8: { x: number; y: number }
                                    ) => void;
                                },
                                arg1: {
                                    // 855 obf: bootstrap._cmy
                                    field_1582: {
                                        isOpen: () => unknown;
                                        method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                        method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                    };
                                    // 855 obf: bootstrap._cnr
                                    field_2774: typeof MainLogicManager;
                                    // 855 obf: bootstrap._ckv
                                    sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                    // 855 obf: bootstrap._cof
                                    field_1635: {
                                        method_3253: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_1636: unknown };
                                    };

                                    // 855 obf: bootstrap._cka
                                    method_1149: () => { method_1152: () => number };
                                    // 855 obf: bootstrap._cny
                                    field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 855 obf: bootstrap._coj
                                    interfaceManager: {
                                        method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                        method_3255: (arg0: boolean) => void;
                                        method_3256: (arg0: boolean) => void;
                                        method_3257: () => { x: unknown; field_1636: unknown };
                                        method_3258: () => boolean;
                                        method_1288: () => boolean;
                                        method_3259: (arg0: boolean) => void;
                                    };
                                    // 855 obf: bootstrap._cmw
                                    field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                    // 855 obf: bootstrap._om
                                    field_1584: {
                                        method_3260: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                                | {
                                                      method_3261: () => unknown;
                                                      method_1153: () => unknown;
                                                      method_3043: () => unknown;
                                                      method_3044: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 855 obf: bootstrap._ol
                                    field_2318: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 855 obf: bootstrap.x
                                    x: number;
                                    // 855 obf: bootstrap.y
                                    y: number;
                                },
                                arg6: unknown,
                                arg7: boolean,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: unknown,
                                arg11: unknown,
                                arg12: unknown,
                                arg13: unknown
                            ) => undefined;
                        } & { getCurrentHeight: () => number }
                    ).getCurrentHeight() -
                    var4 / 2,
                (
                    this as {
                        // 855 obf: bootstrap._dxt
                        drawComponent: (
                            arg0: {
                                method_3248: () => unknown;
                                method_3249: () => unknown;
                                method_3250: (arg0: unknown) => void;
                                method_3251: () => { x: number; y: number; w: number; field_134: number };
                                method_2842: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._bwq
                                field_1322: typeof GameStateManager;
                                // 855 obf: bootstrap._bi
                                field_129: {
                                    method_1083: () => void;
                                    field_1107: {
                                        method_485: () => void;
                                        method_469: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1100: number;
                                    field_1101: number;
                                    field_1102: number;
                                    field_1103: number;
                                    method_430: () => void;
                                    method_429: () => void;
                                    method_1085: () => void;
                                };
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1324: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_134: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ckx
                                field_3454: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_134: number }
                                    ) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 855 obf: bootstrap._bx
                        method_2175: () => boolean;

                        // 855 obf: bootstrap._hpg
                        method_2176: (
                            arg0: {
                                method_3252: (
                                    arg0: { getTopLevelComponents: () => unknown },
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: { x: number; y: number }
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cmy
                                field_1582: {
                                    isOpen: () => unknown;
                                    method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                };
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    method_3253: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1636: unknown };
                                };

                                // 855 obf: bootstrap._cka
                                method_1149: () => { method_1152: () => number };
                                // 855 obf: bootstrap._cny
                                field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 855 obf: bootstrap._coj
                                interfaceManager: {
                                    method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                    method_3255: (arg0: boolean) => void;
                                    method_3256: (arg0: boolean) => void;
                                    method_3257: () => { x: unknown; field_1636: unknown };
                                    method_3258: () => boolean;
                                    method_1288: () => boolean;
                                    method_3259: (arg0: boolean) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._om
                                field_1584: {
                                    method_3260: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                            | {
                                                  method_3261: () => unknown;
                                                  method_1153: () => unknown;
                                                  method_3043: () => unknown;
                                                  method_3044: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 855 obf: bootstrap.x
                                x: number;
                                // 855 obf: bootstrap.y
                                y: number;
                            },
                            arg6: unknown,
                            arg7: boolean,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown,
                            arg13: unknown
                        ) => undefined;
                    } & { getCurrentWidth: () => unknown }
                ).getCurrentWidth(),
                var4 / 2,
                255,
                true
            );
        }
    };

    arg0.method_2175 = (): boolean => true;

    arg0.method_2176 = function method_4837(
        arg0,
        arg1,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5,
        arg6: unknown,
        arg7: boolean,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    ) {
        if (arg4 && !arg1.field_1582.isOpen()) {
            const var1 = arg1.field_2774.method_2394().method_2328();
            let var2 =
                (
                    this as {
                        // 855 obf: bootstrap._dxt
                        drawComponent: (
                            arg0: {
                                method_3248: () => unknown;
                                method_3249: () => unknown;
                                method_3250: (arg0: unknown) => void;
                                method_3251: () => { x: number; y: number; w: number; field_134: number };
                                method_2842: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._bwq
                                field_1322: typeof GameStateManager;
                                // 855 obf: bootstrap._bi
                                field_129: {
                                    method_1083: () => void;
                                    field_1107: {
                                        method_485: () => void;
                                        method_469: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1100: number;
                                    field_1101: number;
                                    field_1102: number;
                                    field_1103: number;
                                    method_430: () => void;
                                    method_429: () => void;
                                    method_1085: () => void;
                                };
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1324: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_134: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ckx
                                field_3454: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_134: number }
                                    ) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 855 obf: bootstrap._bx
                        method_2175: () => boolean;

                        // 855 obf: bootstrap._hpg
                        method_2176: (
                            arg0: {
                                method_3252: (
                                    arg0: { getTopLevelComponents: () => unknown },
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: { x: number; y: number }
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cmy
                                field_1582: {
                                    isOpen: () => unknown;
                                    method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                };
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    method_3253: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1636: unknown };
                                };

                                // 855 obf: bootstrap._cka
                                method_1149: () => { method_1152: () => number };
                                // 855 obf: bootstrap._cny
                                field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 855 obf: bootstrap._coj
                                interfaceManager: {
                                    method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                    method_3255: (arg0: boolean) => void;
                                    method_3256: (arg0: boolean) => void;
                                    method_3257: () => { x: unknown; field_1636: unknown };
                                    method_3258: () => boolean;
                                    method_1288: () => boolean;
                                    method_3259: (arg0: boolean) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._om
                                field_1584: {
                                    method_3260: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                            | {
                                                  method_3261: () => unknown;
                                                  method_1153: () => unknown;
                                                  method_3043: () => unknown;
                                                  method_3044: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 855 obf: bootstrap.x
                                x: number;
                                // 855 obf: bootstrap.y
                                y: number;
                            },
                            arg6: unknown,
                            arg7: boolean,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown,
                            arg13: unknown
                        ) => undefined;
                    } & { getCurrentWidth: () => number }
                ).getCurrentWidth() - var1.width;
            if (var2 < 0) {
                var2 = 0;
            }
            let var3 =
                (
                    this as {
                        // 855 obf: bootstrap._dxt
                        drawComponent: (
                            arg0: {
                                method_3248: () => unknown;
                                method_3249: () => unknown;
                                method_3250: (arg0: unknown) => void;
                                method_3251: () => { x: number; y: number; w: number; field_134: number };
                                method_2842: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._bwq
                                field_1322: typeof GameStateManager;
                                // 855 obf: bootstrap._bi
                                field_129: {
                                    method_1083: () => void;
                                    field_1107: {
                                        method_485: () => void;
                                        method_469: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1100: number;
                                    field_1101: number;
                                    field_1102: number;
                                    field_1103: number;
                                    method_430: () => void;
                                    method_429: () => void;
                                    method_1085: () => void;
                                };
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1324: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_134: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ckx
                                field_3454: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_134: number }
                                    ) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 855 obf: bootstrap._bx
                        method_2175: () => boolean;

                        // 855 obf: bootstrap._hpg
                        method_2176: (
                            arg0: {
                                method_3252: (
                                    arg0: { getTopLevelComponents: () => unknown },
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: { x: number; y: number }
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cmy
                                field_1582: {
                                    isOpen: () => unknown;
                                    method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                };
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    method_3253: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1636: unknown };
                                };

                                // 855 obf: bootstrap._cka
                                method_1149: () => { method_1152: () => number };
                                // 855 obf: bootstrap._cny
                                field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 855 obf: bootstrap._coj
                                interfaceManager: {
                                    method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                    method_3255: (arg0: boolean) => void;
                                    method_3256: (arg0: boolean) => void;
                                    method_3257: () => { x: unknown; field_1636: unknown };
                                    method_3258: () => boolean;
                                    method_1288: () => boolean;
                                    method_3259: (arg0: boolean) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._om
                                field_1584: {
                                    method_3260: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                            | {
                                                  method_3261: () => unknown;
                                                  method_1153: () => unknown;
                                                  method_3043: () => unknown;
                                                  method_3044: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 855 obf: bootstrap.x
                                x: number;
                                // 855 obf: bootstrap.y
                                y: number;
                            },
                            arg6: unknown,
                            arg7: boolean,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown,
                            arg13: unknown
                        ) => undefined;
                    } & { getCurrentHeight: () => number }
                ).getCurrentHeight() - var1.height;
            if (var3 < 0) {
                var3 = 0;
            }
            arg1.field_1582.method_1380(
                arg5.x - (arg2 + var2 / 2),
                arg5.y - (arg3 + var3 / 2),
                (
                    this as {
                        // 855 obf: bootstrap._dxt
                        drawComponent: (
                            arg0: {
                                method_3248: () => unknown;
                                method_3249: () => unknown;
                                method_3250: (arg0: unknown) => void;
                                method_3251: () => { x: number; y: number; w: number; field_134: number };
                                method_2842: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._bwq
                                field_1322: typeof GameStateManager;
                                // 855 obf: bootstrap._bi
                                field_129: {
                                    method_1083: () => void;
                                    field_1107: {
                                        method_485: () => void;
                                        method_469: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1100: number;
                                    field_1101: number;
                                    field_1102: number;
                                    field_1103: number;
                                    method_430: () => void;
                                    method_429: () => void;
                                    method_1085: () => void;
                                };
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1324: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_134: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ckx
                                field_3454: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_134: number }
                                    ) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 855 obf: bootstrap._bx
                        method_2175: () => boolean;

                        // 855 obf: bootstrap._hpg
                        method_2176: (
                            arg0: {
                                method_3252: (
                                    arg0: { getTopLevelComponents: () => unknown },
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: { x: number; y: number }
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cmy
                                field_1582: {
                                    isOpen: () => unknown;
                                    method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                };
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    method_3253: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1636: unknown };
                                };

                                // 855 obf: bootstrap._cka
                                method_1149: () => { method_1152: () => number };
                                // 855 obf: bootstrap._cny
                                field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 855 obf: bootstrap._coj
                                interfaceManager: {
                                    method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                    method_3255: (arg0: boolean) => void;
                                    method_3256: (arg0: boolean) => void;
                                    method_3257: () => { x: unknown; field_1636: unknown };
                                    method_3258: () => boolean;
                                    method_1288: () => boolean;
                                    method_3259: (arg0: boolean) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._om
                                field_1584: {
                                    method_3260: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                            | {
                                                  method_3261: () => unknown;
                                                  method_1153: () => unknown;
                                                  method_3043: () => unknown;
                                                  method_3044: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 855 obf: bootstrap.x
                                x: number;
                                // 855 obf: bootstrap.y
                                y: number;
                            },
                            arg6: unknown,
                            arg7: boolean,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown,
                            arg13: unknown
                        ) => undefined;
                    } & { getCurrentWidth: () => number }
                ).getCurrentWidth() - var2,
                (
                    this as {
                        // 855 obf: bootstrap._dxt
                        drawComponent: (
                            arg0: {
                                method_3248: () => unknown;
                                method_3249: () => unknown;
                                method_3250: (arg0: unknown) => void;
                                method_3251: () => { x: number; y: number; w: number; field_134: number };
                                method_2842: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._bwq
                                field_1322: typeof GameStateManager;
                                // 855 obf: bootstrap._bi
                                field_129: {
                                    method_1083: () => void;
                                    field_1107: {
                                        method_485: () => void;
                                        method_469: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1100: number;
                                    field_1101: number;
                                    field_1102: number;
                                    field_1103: number;
                                    method_430: () => void;
                                    method_429: () => void;
                                    method_1085: () => void;
                                };
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1324: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_134: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ckx
                                field_3454: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_134: number }
                                    ) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 855 obf: bootstrap._bx
                        method_2175: () => boolean;

                        // 855 obf: bootstrap._hpg
                        method_2176: (
                            arg0: {
                                method_3252: (
                                    arg0: { getTopLevelComponents: () => unknown },
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: { x: number; y: number }
                                ) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap._cmy
                                field_1582: {
                                    isOpen: () => unknown;
                                    method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                                };
                                // 855 obf: bootstrap._cnr
                                field_2774: typeof MainLogicManager;
                                // 855 obf: bootstrap._ckv
                                sceneManager: { method_1323: () => { method_1324: () => boolean } };
                                // 855 obf: bootstrap._cof
                                field_1635: {
                                    method_3253: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1636: unknown };
                                };

                                // 855 obf: bootstrap._cka
                                method_1149: () => { method_1152: () => number };
                                // 855 obf: bootstrap._cny
                                field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 855 obf: bootstrap._coj
                                interfaceManager: {
                                    method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                    method_3255: (arg0: boolean) => void;
                                    method_3256: (arg0: boolean) => void;
                                    method_3257: () => { x: unknown; field_1636: unknown };
                                    method_3258: () => boolean;
                                    method_1288: () => boolean;
                                    method_3259: (arg0: boolean) => void;
                                };
                                // 855 obf: bootstrap._cmw
                                field_1583: { getFirst: () => unknown; getNext: () => unknown };
                                // 855 obf: bootstrap._om
                                field_1584: {
                                    method_3260: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                            | {
                                                  method_3261: () => unknown;
                                                  method_1153: () => unknown;
                                                  method_3043: () => unknown;
                                                  method_3044: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 855 obf: bootstrap._ol
                                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 855 obf: bootstrap.x
                                x: number;
                                // 855 obf: bootstrap.y
                                y: number;
                            },
                            arg6: unknown,
                            arg7: boolean,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown,
                            arg13: unknown
                        ) => undefined;
                    } & { getCurrentHeight: () => number }
                ).getCurrentHeight() - var3
            );
        }
        if (
            (
                this as {
                    // 855 obf: bootstrap._dxt
                    drawComponent: (
                        arg0: {
                            method_3248: () => unknown;
                            method_3249: () => unknown;
                            method_3250: (arg0: unknown) => void;
                            method_3251: () => { x: number; y: number; w: number; field_134: number };
                            method_2842: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._bwq
                            field_1322: typeof GameStateManager;
                            // 855 obf: bootstrap._bi
                            field_129: {
                                method_1083: () => void;
                                field_1107: {
                                    method_485: () => void;
                                    method_469: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1100: number;
                                field_1101: number;
                                field_1102: number;
                                field_1103: number;
                                method_430: () => void;
                                method_429: () => void;
                                method_1085: () => void;
                            };
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1324: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_134: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 855 obf: bootstrap._ckx
                            field_3454: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_134: number }
                                ) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 855 obf: bootstrap._bx
                    method_2175: () => boolean;

                    // 855 obf: bootstrap._hpg
                    method_2176: (
                        arg0: {
                            method_3252: (
                                arg0: { getTopLevelComponents: () => unknown },
                                arg1: unknown,
                                arg2: unknown,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: { x: number; y: number }
                            ) => void;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cmy
                            field_1582: {
                                isOpen: () => unknown;
                                method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_1370: (arg0: { x: unknown; field_1636: unknown }) => void;
                            };
                            // 855 obf: bootstrap._cnr
                            field_2774: typeof MainLogicManager;
                            // 855 obf: bootstrap._ckv
                            sceneManager: { method_1323: () => { method_1324: () => boolean } };
                            // 855 obf: bootstrap._cof
                            field_1635: {
                                method_3253: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1636: unknown };
                            };

                            // 855 obf: bootstrap._cka
                            method_1149: () => { method_1152: () => number };
                            // 855 obf: bootstrap._cny
                            field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 855 obf: bootstrap._coj
                            interfaceManager: {
                                method_3254: (arg0: { level: unknown; x: unknown; field_1636: unknown } | undefined) => void;
                                method_3255: (arg0: boolean) => void;
                                method_3256: (arg0: boolean) => void;
                                method_3257: () => { x: unknown; field_1636: unknown };
                                method_3258: () => boolean;
                                method_1288: () => boolean;
                                method_3259: (arg0: boolean) => void;
                            };
                            // 855 obf: bootstrap._cmw
                            field_1583: { getFirst: () => unknown; getNext: () => unknown };
                            // 855 obf: bootstrap._om
                            field_1584: {
                                method_3260: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                                        | {
                                              method_3261: () => unknown;
                                              method_1153: () => unknown;
                                              method_3043: () => unknown;
                                              method_3044: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 855 obf: bootstrap._ol
                            field_2318: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 855 obf: bootstrap.x
                            x: number;
                            // 855 obf: bootstrap.y
                            y: number;
                        },
                        arg6: unknown,
                        arg7: boolean,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown,
                        arg13: unknown
                    ) => undefined;
                } & { method_2110: () => number }
            ).method_2110() === ComponentClientCode.field_2409
        ) {
            const var4 = arg1.sceneManager.method_1323();
            if (var4 !== null && var4.method_1324()) {
                const var5: {
                    // 855 obf: bootstrap.level
                    level: unknown;
                    // 855 obf: bootstrap.x
                    x: unknown;
                    // 855 obf: bootstrap._bmz
                    field_1636: unknown;
                } = arg1.field_1635.method_3253(arg5.x - arg2, arg5.y - arg3, 0);
                if (arg6) {
                    if (var4 !== null && var4.method_1324()) {
                        if (arg1.method_1149().method_1152() > 0 && Keyboard.method_284()) {
                            if (var5 !== undefined) {
                                arg1.field_1578.method_1154(var5.level, var5.x, var5.field_1636);
                            }
                        } else {
                            arg1.interfaceManager.method_3254(var5);
                            arg1.interfaceManager.method_3255(true);
                        }
                    }
                    arg1.interfaceManager.method_3256(true);
                    return;
                }
                const var6 = arg1.interfaceManager.method_3257();
                const var7 = arg1.interfaceManager.method_3258();
                const var8 = arg1.interfaceManager.method_1288();
                if (arg7 && (var8 || var7) && var6 !== undefined && var5 !== undefined) {
                    if (var5.x !== var6.x || var5.field_1636 !== var6.field_1636) {
                        arg1.interfaceManager.method_3259(true);
                    }
                }
                if (!arg7 && var8 && !var7) {
                    arg1.field_1582.method_1370(var6);
                }
                if (!arg7) {
                    arg1.interfaceManager.method_3256(false);
                    arg1.interfaceManager.method_3259(false);
                    arg1.interfaceManager.method_3254(undefined);
                }
            }
        }
        for (let var9 = arg1.field_1583.getFirst(); var9 !== undefined; var9 = arg1.field_1583.getNext()) {
            arg1.field_1584.method_3260(
                ClientTriggerType.field_1571,
                -1,
                -1,
                var9 as
                    | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                    | { method_3261: () => unknown; method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown },
                (var9 as typeof var9 & { method_1153: () => unknown }).method_1153()
            );
            if ((var9 as typeof var9 & { method_3043: () => unknown }).method_3043()) {
                const var10: {
                    // 855 obf: bootstrap._liy
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_3044: () => InterfaceDefinition;
                    }
                ).method_3044();
                arg0.method_3252(var10, var10.getTopLevelComponents(), arg8, arg9, arg10, arg11, arg12, arg13, arg5);
            }
        }
        for (let var11 = arg1.field_2318.getFirst(); var11 !== undefined; var11 = arg1.field_2318.getNext()) {
            arg1.field_1584.method_3260(
                ClientTriggerType.field_1570,
                (var11 as typeof var11 & { method_3261: () => unknown }).method_3261(),
                -1,
                var11 as
                    | { method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown }
                    | { method_3261: () => unknown; method_1153: () => unknown; method_3043: () => unknown; method_3044: () => unknown },
                (var11 as typeof var11 & { method_1153: () => unknown }).method_1153()
            );
            if ((var11 as typeof var11 & { method_3043: () => unknown }).method_3043()) {
                const var12: {
                    // 855 obf: bootstrap._liy
                    getTopLevelComponents: () => unknown;
                } = (
                    var11 as typeof var11 & {
                        method_3044: () => InterfaceDefinition;
                    }
                ).method_3044();
                arg0.method_3252(var12, var12.getTopLevelComponents(), arg8, arg9, arg10, arg11, arg12, arg13, arg5);
            }
        }
    };
};
