import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { GameStateManager } from '../../GameStateManager';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';

// 789 obf: bootstrap.bea.a
// 789 obf: bootstrap.bea
export const ClientComponentScene = function method_4782(arg0: {
    // 789 obf: bootstrap._dyp
    method_2626: (
        arg0: {
            method_3406: () => unknown;
            method_3407: () => unknown;
            method_3408: (arg0: unknown) => void;
            method_3409: () => { x: number; y: number; w: number; field_218: number };
            method_2645: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: {
            // 789 obf: bootstrap._cnp
            field_1706: typeof MainLogicManager;
            // 789 obf: bootstrap._bxb
            field_1482: typeof GameStateManager;
            // 789 obf: bootstrap._bj
            field_259: {
                method_927: () => void;
                field_928: {
                    method_870: () => void;
                    method_1191: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: number, arg5: boolean) => void;
                };
                field_1356: number;
                field_1357: number;
                field_1358: number;
                field_1359: number;
                method_512: () => void;
                method_510: () => void;
                method_928: () => void;
            };
            // 789 obf: bootstrap._ckr
            sceneManager: { method_1785: () => { method_1793: () => boolean } };
            // 789 obf: bootstrap._cog
            field_2172: {
                mainDraw: (
                    arg0: unknown,
                    arg1: { method_1793: () => boolean },
                    arg2: { x: number; y: number; w: number; field_218: number },
                    arg3: number,
                    arg4: number
                ) => void;
            };
            // 789 obf: bootstrap._ckt
            field_3758: {
                mainDraw: (
                    arg0: { method_150: () => unknown; method_151: () => unknown },
                    arg1: { method_150: () => unknown; method_151: () => unknown },
                    arg2: { x: number; y: number; w: number; field_218: number }
                ) => void;
            };
            // 789 obf: bootstrap._cms
            field_1663: { method_150: () => unknown; method_151: () => unknown };
            // 789 obf: bootstrap._oc
            field_1662: { method_150: () => unknown; method_151: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 789 obf: bootstrap._bw
    method_2627: () => boolean;

    // 789 obf: bootstrap._hkx
    method_2628: (
        arg0: {
            method_3410: (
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
            // 789 obf: bootstrap._cmv
            field_3076: typeof MiniMenu;
            // 789 obf: bootstrap._cnp
            field_1706: typeof MainLogicManager;
            // 789 obf: bootstrap._ckr
            sceneManager: { method_1785: () => { method_1793: () => boolean } };
            // 789 obf: bootstrap._cog
            field_2172: {
                method_1927: (
                    arg0: number,
                    arg1: number,
                    arg2: number
                ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
            };

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1825: () => number };
            // 789 obf: bootstrap._cnw
            field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
            // 789 obf: bootstrap._clq
            field_2370: {
                method_2081: () => ServerConnection;
            };
            // 789 obf: bootstrap._cms
            field_1663: { method_150: () => unknown; method_151: () => unknown };
            // 789 obf: bootstrap._oe
            field_1707: {
                method_3204: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown } | NPCEntity,
                    arg4: unknown
                ) => void;
            };
            // 789 obf: bootstrap._oc
            field_1662: { method_150: () => unknown; method_151: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg6: boolean,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown
    ) => void;
}): void {
    arg0.method_2626 = function method_4783(arg0, arg1, arg2: number, arg3: number, arg4: unknown, arg5: unknown) {
        if (!arg0.method_3406()) {
            arg1.field_1706.load(arg0.method_3407(), arg1.field_1482.method_1492());
            return;
        }
        arg0.method_3408(this);
        const var1 = arg0.method_3409();
        arg1.field_259.method_927();
        arg1.field_259.field_928.method_870();
        const var2 = arg1.field_1706.method_2242().method_2997();
        let var3 =
            (
                this as {
                    // 789 obf: bootstrap._dyp
                    method_2626: (
                        arg0: {
                            method_3406: () => unknown;
                            method_3407: () => unknown;
                            method_3408: (arg0: unknown) => void;
                            method_3409: () => { x: number; y: number; w: number; field_218: number };
                            method_2645: (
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
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._bxb
                            field_1482: typeof GameStateManager;
                            // 789 obf: bootstrap._bj
                            field_259: {
                                method_927: () => void;
                                field_928: {
                                    method_870: () => void;
                                    method_1191: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1356: number;
                                field_1357: number;
                                field_1358: number;
                                field_1359: number;
                                method_512: () => void;
                                method_510: () => void;
                                method_928: () => void;
                            };
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1793: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_218: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 789 obf: bootstrap._ckt
                            field_3758: {
                                mainDraw: (
                                    arg0: { method_150: () => unknown; method_151: () => unknown },
                                    arg1: { method_150: () => unknown; method_151: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_218: number }
                                ) => void;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 789 obf: bootstrap._bw
                    method_2627: () => boolean;

                    // 789 obf: bootstrap._hkx
                    method_2628: (
                        arg0: {
                            method_3410: (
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
                            // 789 obf: bootstrap._cmv
                            field_3076: typeof MiniMenu;
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                method_1927: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                            };

                            // 789 obf: bootstrap._ckb
                            method_1784: () => { method_1825: () => number };
                            // 789 obf: bootstrap._cnw
                            field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 789 obf: bootstrap._clq
                            field_2370: {
                                method_2081: () => ServerConnection;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oe
                            field_1707: {
                                method_3204: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                        | {
                                              method_3412: () => unknown;
                                              method_1712: () => unknown;
                                              method_1778: () => unknown;
                                              method_1779: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 789 obf: bootstrap.x
                            x: number;
                            // 789 obf: bootstrap.y
                            y: number;
                        },
                        arg6: boolean,
                        arg7: unknown,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown
                    ) => void;
                } & { getCurrentWidth: () => number }
            ).getCurrentWidth() - var2.width;
        if (var3 < 0) {
            var3 = 0;
        }
        let var4 =
            (
                this as {
                    // 789 obf: bootstrap._dyp
                    method_2626: (
                        arg0: {
                            method_3406: () => unknown;
                            method_3407: () => unknown;
                            method_3408: (arg0: unknown) => void;
                            method_3409: () => { x: number; y: number; w: number; field_218: number };
                            method_2645: (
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
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._bxb
                            field_1482: typeof GameStateManager;
                            // 789 obf: bootstrap._bj
                            field_259: {
                                method_927: () => void;
                                field_928: {
                                    method_870: () => void;
                                    method_1191: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1356: number;
                                field_1357: number;
                                field_1358: number;
                                field_1359: number;
                                method_512: () => void;
                                method_510: () => void;
                                method_928: () => void;
                            };
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1793: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_218: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 789 obf: bootstrap._ckt
                            field_3758: {
                                mainDraw: (
                                    arg0: { method_150: () => unknown; method_151: () => unknown },
                                    arg1: { method_150: () => unknown; method_151: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_218: number }
                                ) => void;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 789 obf: bootstrap._bw
                    method_2627: () => boolean;

                    // 789 obf: bootstrap._hkx
                    method_2628: (
                        arg0: {
                            method_3410: (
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
                            // 789 obf: bootstrap._cmv
                            field_3076: typeof MiniMenu;
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                method_1927: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                            };

                            // 789 obf: bootstrap._ckb
                            method_1784: () => { method_1825: () => number };
                            // 789 obf: bootstrap._cnw
                            field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 789 obf: bootstrap._clq
                            field_2370: {
                                method_2081: () => ServerConnection;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oe
                            field_1707: {
                                method_3204: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                        | {
                                              method_3412: () => unknown;
                                              method_1712: () => unknown;
                                              method_1778: () => unknown;
                                              method_1779: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 789 obf: bootstrap.x
                            x: number;
                            // 789 obf: bootstrap.y
                            y: number;
                        },
                        arg6: boolean,
                        arg7: unknown,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown
                    ) => void;
                } & { getCurrentHeight: () => number }
            ).getCurrentHeight() - var2.height;
        if (var4 < 0) {
            var4 = 0;
        }
        const var5 = arg1.sceneManager.method_1785();
        if (var5 !== null && var5.method_1793()) {
            var3 = 0;
            var4 = 0;
        }
        var1.x = arg2 + var3 / 2;
        var1.y = arg3 + var4 / 2;
        var1.w =
            (
                this as {
                    // 789 obf: bootstrap._dyp
                    method_2626: (
                        arg0: {
                            method_3406: () => unknown;
                            method_3407: () => unknown;
                            method_3408: (arg0: unknown) => void;
                            method_3409: () => { x: number; y: number; w: number; field_218: number };
                            method_2645: (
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
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._bxb
                            field_1482: typeof GameStateManager;
                            // 789 obf: bootstrap._bj
                            field_259: {
                                method_927: () => void;
                                field_928: {
                                    method_870: () => void;
                                    method_1191: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1356: number;
                                field_1357: number;
                                field_1358: number;
                                field_1359: number;
                                method_512: () => void;
                                method_510: () => void;
                                method_928: () => void;
                            };
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1793: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_218: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 789 obf: bootstrap._ckt
                            field_3758: {
                                mainDraw: (
                                    arg0: { method_150: () => unknown; method_151: () => unknown },
                                    arg1: { method_150: () => unknown; method_151: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_218: number }
                                ) => void;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 789 obf: bootstrap._bw
                    method_2627: () => boolean;

                    // 789 obf: bootstrap._hkx
                    method_2628: (
                        arg0: {
                            method_3410: (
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
                            // 789 obf: bootstrap._cmv
                            field_3076: typeof MiniMenu;
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                method_1927: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                            };

                            // 789 obf: bootstrap._ckb
                            method_1784: () => { method_1825: () => number };
                            // 789 obf: bootstrap._cnw
                            field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 789 obf: bootstrap._clq
                            field_2370: {
                                method_2081: () => ServerConnection;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oe
                            field_1707: {
                                method_3204: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                        | {
                                              method_3412: () => unknown;
                                              method_1712: () => unknown;
                                              method_1778: () => unknown;
                                              method_1779: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 789 obf: bootstrap.x
                            x: number;
                            // 789 obf: bootstrap.y
                            y: number;
                        },
                        arg6: boolean,
                        arg7: unknown,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown
                    ) => void;
                } & { getCurrentWidth: () => number }
            ).getCurrentWidth() - var3;
        var1.field_218 =
            (
                this as {
                    // 789 obf: bootstrap._dyp
                    method_2626: (
                        arg0: {
                            method_3406: () => unknown;
                            method_3407: () => unknown;
                            method_3408: (arg0: unknown) => void;
                            method_3409: () => { x: number; y: number; w: number; field_218: number };
                            method_2645: (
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
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._bxb
                            field_1482: typeof GameStateManager;
                            // 789 obf: bootstrap._bj
                            field_259: {
                                method_927: () => void;
                                field_928: {
                                    method_870: () => void;
                                    method_1191: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1356: number;
                                field_1357: number;
                                field_1358: number;
                                field_1359: number;
                                method_512: () => void;
                                method_510: () => void;
                                method_928: () => void;
                            };
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1793: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_218: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 789 obf: bootstrap._ckt
                            field_3758: {
                                mainDraw: (
                                    arg0: { method_150: () => unknown; method_151: () => unknown },
                                    arg1: { method_150: () => unknown; method_151: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_218: number }
                                ) => void;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 789 obf: bootstrap._bw
                    method_2627: () => boolean;

                    // 789 obf: bootstrap._hkx
                    method_2628: (
                        arg0: {
                            method_3410: (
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
                            // 789 obf: bootstrap._cmv
                            field_3076: typeof MiniMenu;
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                method_1927: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                            };

                            // 789 obf: bootstrap._ckb
                            method_1784: () => { method_1825: () => number };
                            // 789 obf: bootstrap._cnw
                            field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 789 obf: bootstrap._clq
                            field_2370: {
                                method_2081: () => ServerConnection;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oe
                            field_1707: {
                                method_3204: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                        | {
                                              method_3412: () => unknown;
                                              method_1712: () => unknown;
                                              method_1778: () => unknown;
                                              method_1779: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 789 obf: bootstrap.x
                            x: number;
                            // 789 obf: bootstrap.y
                            y: number;
                        },
                        arg6: boolean,
                        arg7: unknown,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown
                    ) => void;
                } & { getCurrentHeight: () => number }
            ).getCurrentHeight() - var4;
        const var6 = {
            left: Math.max(0, arg1.field_259.field_1356 - var1.x),
            top: Math.max(0, arg1.field_259.field_1357 - var1.y),
            field_308: Math.max(0, var1.x + var1.w - arg1.field_259.field_1358),
            field_309: Math.max(0, var1.y + var1.field_218 - arg1.field_259.field_1359)
        };
        arg1.field_259.method_512();
        arg1.field_1706.mainDraw(arg0.method_3407(), arg1.field_1482.method_1492(), var1, var6);
        arg1.field_259.method_510();
        arg1.field_259.field_928.method_870();
        arg1.field_259.method_928();
        (
            EffectManager.method_716 as ((arg0: null) => void) & typeof EffectManager.method_716 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_716)
        )(EffectManager.method_714());
        if (var5 !== null && var5.method_1793()) {
            arg1.field_2172.mainDraw(arg0.method_3407(), var5, var1, Mouse.method_720().x, Mouse.method_720().y);
        } else {
            arg1.field_3758.mainDraw(arg1.field_1663, arg1.field_1662, var1);
        }
        for (let var7 = arg1.field_1663.method_150(); var7 !== undefined; var7 = arg1.field_1663.method_151()) {
            if ((var7 as typeof var7 & { method_1778: () => unknown }).method_1778()) {
                const var8: {
                    // 789 obf: bootstrap._kzh
                    getTopLevelComponents: () => unknown;
                } = (
                    var7 as typeof var7 & {
                        method_1779: () => InterfaceDefinition;
                    }
                ).method_1779();
                arg0.method_2645(var8.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_218);
            }
        }
        for (let var9 = arg1.field_1662.method_150(); var9 !== undefined; var9 = arg1.field_1662.method_151()) {
            if ((var9 as typeof var9 & { method_1778: () => unknown }).method_1778()) {
                const var10: {
                    // 789 obf: bootstrap._kzh
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_1779: () => InterfaceDefinition;
                    }
                ).method_1779();
                arg0.method_2645(var10.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_218);
            }
        }
        if (var3 > 0) {
            arg1.field_259.field_928.method_1191(
                arg2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 789 obf: bootstrap._dyp
                        method_2626: (
                            arg0: {
                                method_3406: () => unknown;
                                method_3407: () => unknown;
                                method_3408: (arg0: unknown) => void;
                                method_3409: () => { x: number; y: number; w: number; field_218: number };
                                method_2645: (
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
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._bxb
                                field_1482: typeof GameStateManager;
                                // 789 obf: bootstrap._bj
                                field_259: {
                                    method_927: () => void;
                                    field_928: {
                                        method_870: () => void;
                                        method_1191: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1356: number;
                                    field_1357: number;
                                    field_1358: number;
                                    field_1359: number;
                                    method_512: () => void;
                                    method_510: () => void;
                                    method_928: () => void;
                                };
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1793: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_218: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 789 obf: bootstrap._ckt
                                field_3758: {
                                    mainDraw: (
                                        arg0: { method_150: () => unknown; method_151: () => unknown },
                                        arg1: { method_150: () => unknown; method_151: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_218: number }
                                    ) => void;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 789 obf: bootstrap._bw
                        method_2627: () => boolean;

                        // 789 obf: bootstrap._hkx
                        method_2628: (
                            arg0: {
                                method_3410: (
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
                                // 789 obf: bootstrap._cmv
                                field_3076: typeof MiniMenu;
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    method_1927: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                };

                                // 789 obf: bootstrap._ckb
                                method_1784: () => { method_1825: () => number };
                                // 789 obf: bootstrap._cnw
                                field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 789 obf: bootstrap._clq
                                field_2370: {
                                    method_2081: () => ServerConnection;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oe
                                field_1707: {
                                    method_3204: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                            | {
                                                  method_3412: () => unknown;
                                                  method_1712: () => unknown;
                                                  method_1778: () => unknown;
                                                  method_1779: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 789 obf: bootstrap.x
                                x: number;
                                // 789 obf: bootstrap.y
                                y: number;
                            },
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown
                        ) => void;
                    } & { getCurrentHeight: () => unknown }
                ).getCurrentHeight(),
                255,
                true
            );
            arg1.field_259.field_928.method_1191(
                arg2 +
                    (
                        this as {
                            // 789 obf: bootstrap._dyp
                            method_2626: (
                                arg0: {
                                    method_3406: () => unknown;
                                    method_3407: () => unknown;
                                    method_3408: (arg0: unknown) => void;
                                    method_3409: () => { x: number; y: number; w: number; field_218: number };
                                    method_2645: (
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
                                    // 789 obf: bootstrap._cnp
                                    field_1706: typeof MainLogicManager;
                                    // 789 obf: bootstrap._bxb
                                    field_1482: typeof GameStateManager;
                                    // 789 obf: bootstrap._bj
                                    field_259: {
                                        method_927: () => void;
                                        field_928: {
                                            method_870: () => void;
                                            method_1191: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1356: number;
                                        field_1357: number;
                                        field_1358: number;
                                        field_1359: number;
                                        method_512: () => void;
                                        method_510: () => void;
                                        method_928: () => void;
                                    };
                                    // 789 obf: bootstrap._ckr
                                    sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                    // 789 obf: bootstrap._cog
                                    field_2172: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1793: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_218: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 789 obf: bootstrap._ckt
                                    field_3758: {
                                        mainDraw: (
                                            arg0: { method_150: () => unknown; method_151: () => unknown },
                                            arg1: { method_150: () => unknown; method_151: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_218: number }
                                        ) => void;
                                    };
                                    // 789 obf: bootstrap._cms
                                    field_1663: { method_150: () => unknown; method_151: () => unknown };
                                    // 789 obf: bootstrap._oc
                                    field_1662: { method_150: () => unknown; method_151: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 789 obf: bootstrap._bw
                            method_2627: () => boolean;

                            // 789 obf: bootstrap._hkx
                            method_2628: (
                                arg0: {
                                    method_3410: (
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
                                    // 789 obf: bootstrap._cmv
                                    field_3076: typeof MiniMenu;
                                    // 789 obf: bootstrap._cnp
                                    field_1706: typeof MainLogicManager;
                                    // 789 obf: bootstrap._ckr
                                    sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                    // 789 obf: bootstrap._cog
                                    field_2172: {
                                        method_1927: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                    };

                                    // 789 obf: bootstrap._ckb
                                    method_1784: () => { method_1825: () => number };
                                    // 789 obf: bootstrap._cnw
                                    field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 789 obf: bootstrap._clq
                                    field_2370: {
                                        method_2081: () => ServerConnection;
                                    };
                                    // 789 obf: bootstrap._cms
                                    field_1663: { method_150: () => unknown; method_151: () => unknown };
                                    // 789 obf: bootstrap._oe
                                    field_1707: {
                                        method_3204: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                                | {
                                                      method_3412: () => unknown;
                                                      method_1712: () => unknown;
                                                      method_1778: () => unknown;
                                                      method_1779: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 789 obf: bootstrap._oc
                                    field_1662: { method_150: () => unknown; method_151: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 789 obf: bootstrap.x
                                    x: number;
                                    // 789 obf: bootstrap.y
                                    y: number;
                                },
                                arg6: boolean,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: unknown,
                                arg11: unknown,
                                arg12: unknown
                            ) => void;
                        } & { getCurrentWidth: () => number }
                    ).getCurrentWidth() -
                    var3 / 2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 789 obf: bootstrap._dyp
                        method_2626: (
                            arg0: {
                                method_3406: () => unknown;
                                method_3407: () => unknown;
                                method_3408: (arg0: unknown) => void;
                                method_3409: () => { x: number; y: number; w: number; field_218: number };
                                method_2645: (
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
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._bxb
                                field_1482: typeof GameStateManager;
                                // 789 obf: bootstrap._bj
                                field_259: {
                                    method_927: () => void;
                                    field_928: {
                                        method_870: () => void;
                                        method_1191: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1356: number;
                                    field_1357: number;
                                    field_1358: number;
                                    field_1359: number;
                                    method_512: () => void;
                                    method_510: () => void;
                                    method_928: () => void;
                                };
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1793: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_218: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 789 obf: bootstrap._ckt
                                field_3758: {
                                    mainDraw: (
                                        arg0: { method_150: () => unknown; method_151: () => unknown },
                                        arg1: { method_150: () => unknown; method_151: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_218: number }
                                    ) => void;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 789 obf: bootstrap._bw
                        method_2627: () => boolean;

                        // 789 obf: bootstrap._hkx
                        method_2628: (
                            arg0: {
                                method_3410: (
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
                                // 789 obf: bootstrap._cmv
                                field_3076: typeof MiniMenu;
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    method_1927: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                };

                                // 789 obf: bootstrap._ckb
                                method_1784: () => { method_1825: () => number };
                                // 789 obf: bootstrap._cnw
                                field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 789 obf: bootstrap._clq
                                field_2370: {
                                    method_2081: () => ServerConnection;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oe
                                field_1707: {
                                    method_3204: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                            | {
                                                  method_3412: () => unknown;
                                                  method_1712: () => unknown;
                                                  method_1778: () => unknown;
                                                  method_1779: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 789 obf: bootstrap.x
                                x: number;
                                // 789 obf: bootstrap.y
                                y: number;
                            },
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown
                        ) => void;
                    } & { getCurrentHeight: () => unknown }
                ).getCurrentHeight(),
                255,
                true
            );
        }
        if (var4 > 0) {
            arg1.field_259.field_928.method_1191(
                arg2,
                arg3,
                (
                    this as {
                        // 789 obf: bootstrap._dyp
                        method_2626: (
                            arg0: {
                                method_3406: () => unknown;
                                method_3407: () => unknown;
                                method_3408: (arg0: unknown) => void;
                                method_3409: () => { x: number; y: number; w: number; field_218: number };
                                method_2645: (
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
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._bxb
                                field_1482: typeof GameStateManager;
                                // 789 obf: bootstrap._bj
                                field_259: {
                                    method_927: () => void;
                                    field_928: {
                                        method_870: () => void;
                                        method_1191: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1356: number;
                                    field_1357: number;
                                    field_1358: number;
                                    field_1359: number;
                                    method_512: () => void;
                                    method_510: () => void;
                                    method_928: () => void;
                                };
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1793: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_218: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 789 obf: bootstrap._ckt
                                field_3758: {
                                    mainDraw: (
                                        arg0: { method_150: () => unknown; method_151: () => unknown },
                                        arg1: { method_150: () => unknown; method_151: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_218: number }
                                    ) => void;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 789 obf: bootstrap._bw
                        method_2627: () => boolean;

                        // 789 obf: bootstrap._hkx
                        method_2628: (
                            arg0: {
                                method_3410: (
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
                                // 789 obf: bootstrap._cmv
                                field_3076: typeof MiniMenu;
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    method_1927: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                };

                                // 789 obf: bootstrap._ckb
                                method_1784: () => { method_1825: () => number };
                                // 789 obf: bootstrap._cnw
                                field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 789 obf: bootstrap._clq
                                field_2370: {
                                    method_2081: () => ServerConnection;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oe
                                field_1707: {
                                    method_3204: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                            | {
                                                  method_3412: () => unknown;
                                                  method_1712: () => unknown;
                                                  method_1778: () => unknown;
                                                  method_1779: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 789 obf: bootstrap.x
                                x: number;
                                // 789 obf: bootstrap.y
                                y: number;
                            },
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown
                        ) => void;
                    } & { getCurrentWidth: () => unknown }
                ).getCurrentWidth(),
                var4 / 2,
                255,
                true
            );
            arg1.field_259.field_928.method_1191(
                arg2,
                arg3 +
                    (
                        this as {
                            // 789 obf: bootstrap._dyp
                            method_2626: (
                                arg0: {
                                    method_3406: () => unknown;
                                    method_3407: () => unknown;
                                    method_3408: (arg0: unknown) => void;
                                    method_3409: () => { x: number; y: number; w: number; field_218: number };
                                    method_2645: (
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
                                    // 789 obf: bootstrap._cnp
                                    field_1706: typeof MainLogicManager;
                                    // 789 obf: bootstrap._bxb
                                    field_1482: typeof GameStateManager;
                                    // 789 obf: bootstrap._bj
                                    field_259: {
                                        method_927: () => void;
                                        field_928: {
                                            method_870: () => void;
                                            method_1191: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1356: number;
                                        field_1357: number;
                                        field_1358: number;
                                        field_1359: number;
                                        method_512: () => void;
                                        method_510: () => void;
                                        method_928: () => void;
                                    };
                                    // 789 obf: bootstrap._ckr
                                    sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                    // 789 obf: bootstrap._cog
                                    field_2172: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1793: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_218: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 789 obf: bootstrap._ckt
                                    field_3758: {
                                        mainDraw: (
                                            arg0: { method_150: () => unknown; method_151: () => unknown },
                                            arg1: { method_150: () => unknown; method_151: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_218: number }
                                        ) => void;
                                    };
                                    // 789 obf: bootstrap._cms
                                    field_1663: { method_150: () => unknown; method_151: () => unknown };
                                    // 789 obf: bootstrap._oc
                                    field_1662: { method_150: () => unknown; method_151: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 789 obf: bootstrap._bw
                            method_2627: () => boolean;

                            // 789 obf: bootstrap._hkx
                            method_2628: (
                                arg0: {
                                    method_3410: (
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
                                    // 789 obf: bootstrap._cmv
                                    field_3076: typeof MiniMenu;
                                    // 789 obf: bootstrap._cnp
                                    field_1706: typeof MainLogicManager;
                                    // 789 obf: bootstrap._ckr
                                    sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                    // 789 obf: bootstrap._cog
                                    field_2172: {
                                        method_1927: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                    };

                                    // 789 obf: bootstrap._ckb
                                    method_1784: () => { method_1825: () => number };
                                    // 789 obf: bootstrap._cnw
                                    field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 789 obf: bootstrap._clq
                                    field_2370: {
                                        method_2081: () => ServerConnection;
                                    };
                                    // 789 obf: bootstrap._cms
                                    field_1663: { method_150: () => unknown; method_151: () => unknown };
                                    // 789 obf: bootstrap._oe
                                    field_1707: {
                                        method_3204: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                                | {
                                                      method_3412: () => unknown;
                                                      method_1712: () => unknown;
                                                      method_1778: () => unknown;
                                                      method_1779: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 789 obf: bootstrap._oc
                                    field_1662: { method_150: () => unknown; method_151: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 789 obf: bootstrap.x
                                    x: number;
                                    // 789 obf: bootstrap.y
                                    y: number;
                                },
                                arg6: boolean,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: unknown,
                                arg11: unknown,
                                arg12: unknown
                            ) => void;
                        } & { getCurrentHeight: () => number }
                    ).getCurrentHeight() -
                    var4 / 2,
                (
                    this as {
                        // 789 obf: bootstrap._dyp
                        method_2626: (
                            arg0: {
                                method_3406: () => unknown;
                                method_3407: () => unknown;
                                method_3408: (arg0: unknown) => void;
                                method_3409: () => { x: number; y: number; w: number; field_218: number };
                                method_2645: (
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
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._bxb
                                field_1482: typeof GameStateManager;
                                // 789 obf: bootstrap._bj
                                field_259: {
                                    method_927: () => void;
                                    field_928: {
                                        method_870: () => void;
                                        method_1191: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1356: number;
                                    field_1357: number;
                                    field_1358: number;
                                    field_1359: number;
                                    method_512: () => void;
                                    method_510: () => void;
                                    method_928: () => void;
                                };
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1793: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_218: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 789 obf: bootstrap._ckt
                                field_3758: {
                                    mainDraw: (
                                        arg0: { method_150: () => unknown; method_151: () => unknown },
                                        arg1: { method_150: () => unknown; method_151: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_218: number }
                                    ) => void;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 789 obf: bootstrap._bw
                        method_2627: () => boolean;

                        // 789 obf: bootstrap._hkx
                        method_2628: (
                            arg0: {
                                method_3410: (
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
                                // 789 obf: bootstrap._cmv
                                field_3076: typeof MiniMenu;
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    method_1927: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                };

                                // 789 obf: bootstrap._ckb
                                method_1784: () => { method_1825: () => number };
                                // 789 obf: bootstrap._cnw
                                field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 789 obf: bootstrap._clq
                                field_2370: {
                                    method_2081: () => ServerConnection;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oe
                                field_1707: {
                                    method_3204: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                            | {
                                                  method_3412: () => unknown;
                                                  method_1712: () => unknown;
                                                  method_1778: () => unknown;
                                                  method_1779: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 789 obf: bootstrap.x
                                x: number;
                                // 789 obf: bootstrap.y
                                y: number;
                            },
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown
                        ) => void;
                    } & { getCurrentWidth: () => unknown }
                ).getCurrentWidth(),
                var4 / 2,
                255,
                true
            );
        }
    };

    arg0.method_2627 = (): boolean => true;

    arg0.method_2628 = function method_4784(
        arg0,
        arg1,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5,
        arg6: boolean,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown
    ): void {
        if (arg4 && !arg1.field_3076.isOpen()) {
            const var1 = arg1.field_1706.method_2242().method_2997();
            let var2 =
                (
                    this as {
                        // 789 obf: bootstrap._dyp
                        method_2626: (
                            arg0: {
                                method_3406: () => unknown;
                                method_3407: () => unknown;
                                method_3408: (arg0: unknown) => void;
                                method_3409: () => { x: number; y: number; w: number; field_218: number };
                                method_2645: (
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
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._bxb
                                field_1482: typeof GameStateManager;
                                // 789 obf: bootstrap._bj
                                field_259: {
                                    method_927: () => void;
                                    field_928: {
                                        method_870: () => void;
                                        method_1191: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1356: number;
                                    field_1357: number;
                                    field_1358: number;
                                    field_1359: number;
                                    method_512: () => void;
                                    method_510: () => void;
                                    method_928: () => void;
                                };
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1793: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_218: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 789 obf: bootstrap._ckt
                                field_3758: {
                                    mainDraw: (
                                        arg0: { method_150: () => unknown; method_151: () => unknown },
                                        arg1: { method_150: () => unknown; method_151: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_218: number }
                                    ) => void;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 789 obf: bootstrap._bw
                        method_2627: () => boolean;

                        // 789 obf: bootstrap._hkx
                        method_2628: (
                            arg0: {
                                method_3410: (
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
                                // 789 obf: bootstrap._cmv
                                field_3076: typeof MiniMenu;
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    method_1927: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                };

                                // 789 obf: bootstrap._ckb
                                method_1784: () => { method_1825: () => number };
                                // 789 obf: bootstrap._cnw
                                field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 789 obf: bootstrap._clq
                                field_2370: {
                                    method_2081: () => ServerConnection;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oe
                                field_1707: {
                                    method_3204: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                            | {
                                                  method_3412: () => unknown;
                                                  method_1712: () => unknown;
                                                  method_1778: () => unknown;
                                                  method_1779: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 789 obf: bootstrap.x
                                x: number;
                                // 789 obf: bootstrap.y
                                y: number;
                            },
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown
                        ) => void;
                    } & { getCurrentWidth: () => number }
                ).getCurrentWidth() - var1.width;
            if (var2 < 0) {
                var2 = 0;
            }
            let var3 =
                (
                    this as {
                        // 789 obf: bootstrap._dyp
                        method_2626: (
                            arg0: {
                                method_3406: () => unknown;
                                method_3407: () => unknown;
                                method_3408: (arg0: unknown) => void;
                                method_3409: () => { x: number; y: number; w: number; field_218: number };
                                method_2645: (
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
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._bxb
                                field_1482: typeof GameStateManager;
                                // 789 obf: bootstrap._bj
                                field_259: {
                                    method_927: () => void;
                                    field_928: {
                                        method_870: () => void;
                                        method_1191: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1356: number;
                                    field_1357: number;
                                    field_1358: number;
                                    field_1359: number;
                                    method_512: () => void;
                                    method_510: () => void;
                                    method_928: () => void;
                                };
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1793: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_218: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 789 obf: bootstrap._ckt
                                field_3758: {
                                    mainDraw: (
                                        arg0: { method_150: () => unknown; method_151: () => unknown },
                                        arg1: { method_150: () => unknown; method_151: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_218: number }
                                    ) => void;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 789 obf: bootstrap._bw
                        method_2627: () => boolean;

                        // 789 obf: bootstrap._hkx
                        method_2628: (
                            arg0: {
                                method_3410: (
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
                                // 789 obf: bootstrap._cmv
                                field_3076: typeof MiniMenu;
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    method_1927: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                };

                                // 789 obf: bootstrap._ckb
                                method_1784: () => { method_1825: () => number };
                                // 789 obf: bootstrap._cnw
                                field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 789 obf: bootstrap._clq
                                field_2370: {
                                    method_2081: () => ServerConnection;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oe
                                field_1707: {
                                    method_3204: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                            | {
                                                  method_3412: () => unknown;
                                                  method_1712: () => unknown;
                                                  method_1778: () => unknown;
                                                  method_1779: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 789 obf: bootstrap.x
                                x: number;
                                // 789 obf: bootstrap.y
                                y: number;
                            },
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown
                        ) => void;
                    } & { getCurrentHeight: () => number }
                ).getCurrentHeight() - var1.height;
            if (var3 < 0) {
                var3 = 0;
            }
            arg1.field_3076.method_3411(
                arg5.x - (arg2 + var2 / 2),
                arg5.y - (arg3 + var3 / 2),
                (
                    this as {
                        // 789 obf: bootstrap._dyp
                        method_2626: (
                            arg0: {
                                method_3406: () => unknown;
                                method_3407: () => unknown;
                                method_3408: (arg0: unknown) => void;
                                method_3409: () => { x: number; y: number; w: number; field_218: number };
                                method_2645: (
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
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._bxb
                                field_1482: typeof GameStateManager;
                                // 789 obf: bootstrap._bj
                                field_259: {
                                    method_927: () => void;
                                    field_928: {
                                        method_870: () => void;
                                        method_1191: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1356: number;
                                    field_1357: number;
                                    field_1358: number;
                                    field_1359: number;
                                    method_512: () => void;
                                    method_510: () => void;
                                    method_928: () => void;
                                };
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1793: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_218: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 789 obf: bootstrap._ckt
                                field_3758: {
                                    mainDraw: (
                                        arg0: { method_150: () => unknown; method_151: () => unknown },
                                        arg1: { method_150: () => unknown; method_151: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_218: number }
                                    ) => void;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 789 obf: bootstrap._bw
                        method_2627: () => boolean;

                        // 789 obf: bootstrap._hkx
                        method_2628: (
                            arg0: {
                                method_3410: (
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
                                // 789 obf: bootstrap._cmv
                                field_3076: typeof MiniMenu;
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    method_1927: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                };

                                // 789 obf: bootstrap._ckb
                                method_1784: () => { method_1825: () => number };
                                // 789 obf: bootstrap._cnw
                                field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 789 obf: bootstrap._clq
                                field_2370: {
                                    method_2081: () => ServerConnection;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oe
                                field_1707: {
                                    method_3204: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                            | {
                                                  method_3412: () => unknown;
                                                  method_1712: () => unknown;
                                                  method_1778: () => unknown;
                                                  method_1779: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 789 obf: bootstrap.x
                                x: number;
                                // 789 obf: bootstrap.y
                                y: number;
                            },
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown
                        ) => void;
                    } & { getCurrentWidth: () => number }
                ).getCurrentWidth() - var2,
                (
                    this as {
                        // 789 obf: bootstrap._dyp
                        method_2626: (
                            arg0: {
                                method_3406: () => unknown;
                                method_3407: () => unknown;
                                method_3408: (arg0: unknown) => void;
                                method_3409: () => { x: number; y: number; w: number; field_218: number };
                                method_2645: (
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
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._bxb
                                field_1482: typeof GameStateManager;
                                // 789 obf: bootstrap._bj
                                field_259: {
                                    method_927: () => void;
                                    field_928: {
                                        method_870: () => void;
                                        method_1191: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1356: number;
                                    field_1357: number;
                                    field_1358: number;
                                    field_1359: number;
                                    method_512: () => void;
                                    method_510: () => void;
                                    method_928: () => void;
                                };
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1793: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_218: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 789 obf: bootstrap._ckt
                                field_3758: {
                                    mainDraw: (
                                        arg0: { method_150: () => unknown; method_151: () => unknown },
                                        arg1: { method_150: () => unknown; method_151: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_218: number }
                                    ) => void;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 789 obf: bootstrap._bw
                        method_2627: () => boolean;

                        // 789 obf: bootstrap._hkx
                        method_2628: (
                            arg0: {
                                method_3410: (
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
                                // 789 obf: bootstrap._cmv
                                field_3076: typeof MiniMenu;
                                // 789 obf: bootstrap._cnp
                                field_1706: typeof MainLogicManager;
                                // 789 obf: bootstrap._ckr
                                sceneManager: { method_1785: () => { method_1793: () => boolean } };
                                // 789 obf: bootstrap._cog
                                field_2172: {
                                    method_1927: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                                };

                                // 789 obf: bootstrap._ckb
                                method_1784: () => { method_1825: () => number };
                                // 789 obf: bootstrap._cnw
                                field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 789 obf: bootstrap._clq
                                field_2370: {
                                    method_2081: () => ServerConnection;
                                };
                                // 789 obf: bootstrap._cms
                                field_1663: { method_150: () => unknown; method_151: () => unknown };
                                // 789 obf: bootstrap._oe
                                field_1707: {
                                    method_3204: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                            | {
                                                  method_3412: () => unknown;
                                                  method_1712: () => unknown;
                                                  method_1778: () => unknown;
                                                  method_1779: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 789 obf: bootstrap._oc
                                field_1662: { method_150: () => unknown; method_151: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 789 obf: bootstrap.x
                                x: number;
                                // 789 obf: bootstrap.y
                                y: number;
                            },
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: unknown,
                            arg11: unknown,
                            arg12: unknown
                        ) => void;
                    } & { getCurrentHeight: () => number }
                ).getCurrentHeight() - var3
            );
        }
        if (
            arg6 &&
            (
                this as {
                    // 789 obf: bootstrap._dyp
                    method_2626: (
                        arg0: {
                            method_3406: () => unknown;
                            method_3407: () => unknown;
                            method_3408: (arg0: unknown) => void;
                            method_3409: () => { x: number; y: number; w: number; field_218: number };
                            method_2645: (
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
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._bxb
                            field_1482: typeof GameStateManager;
                            // 789 obf: bootstrap._bj
                            field_259: {
                                method_927: () => void;
                                field_928: {
                                    method_870: () => void;
                                    method_1191: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1356: number;
                                field_1357: number;
                                field_1358: number;
                                field_1359: number;
                                method_512: () => void;
                                method_510: () => void;
                                method_928: () => void;
                            };
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1793: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_218: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 789 obf: bootstrap._ckt
                            field_3758: {
                                mainDraw: (
                                    arg0: { method_150: () => unknown; method_151: () => unknown },
                                    arg1: { method_150: () => unknown; method_151: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_218: number }
                                ) => void;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 789 obf: bootstrap._bw
                    method_2627: () => boolean;

                    // 789 obf: bootstrap._hkx
                    method_2628: (
                        arg0: {
                            method_3410: (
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
                            // 789 obf: bootstrap._cmv
                            field_3076: typeof MiniMenu;
                            // 789 obf: bootstrap._cnp
                            field_1706: typeof MainLogicManager;
                            // 789 obf: bootstrap._ckr
                            sceneManager: { method_1785: () => { method_1793: () => boolean } };
                            // 789 obf: bootstrap._cog
                            field_2172: {
                                method_1927: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_118: unknown; pack: () => number };
                            };

                            // 789 obf: bootstrap._ckb
                            method_1784: () => { method_1825: () => number };
                            // 789 obf: bootstrap._cnw
                            field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 789 obf: bootstrap._clq
                            field_2370: {
                                method_2081: () => ServerConnection;
                            };
                            // 789 obf: bootstrap._cms
                            field_1663: { method_150: () => unknown; method_151: () => unknown };
                            // 789 obf: bootstrap._oe
                            field_1707: {
                                method_3204: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                                        | {
                                              method_3412: () => unknown;
                                              method_1712: () => unknown;
                                              method_1778: () => unknown;
                                              method_1779: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 789 obf: bootstrap._oc
                            field_1662: { method_150: () => unknown; method_151: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 789 obf: bootstrap.x
                            x: number;
                            // 789 obf: bootstrap.y
                            y: number;
                        },
                        arg6: boolean,
                        arg7: unknown,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: unknown,
                        arg11: unknown,
                        arg12: unknown
                    ) => void;
                } & { method_2564: () => number }
            ).method_2564() === ComponentClientCode.field_3059
        ) {
            const var4 = arg1.sceneManager.method_1785();
            if (var4 !== null && var4.method_1793()) {
                const var5 = arg1.field_2172.method_1927(arg5.x - arg2, arg5.y - arg3, 0);
                if (arg1.method_1784().method_1825() > 0 && Keyboard.method_939()) {
                    if (var5 !== undefined) {
                        arg1.field_3249.method_2794(var5.level, var5.x, var5.field_118);
                    }
                } else {
                    const var6 = arg1.field_2370.method_2081();
                    const var7 = var6.method_2082(ClientProt.field_2317);
                    const var8 = var5 === undefined ? 0 : var5.pack();
                    var7.packet.method_346(var8);
                    var6.method_2083(var7);
                }
            }
        }
        for (let var9 = arg1.field_1663.method_150(); var9 !== undefined; var9 = arg1.field_1663.method_151()) {
            arg1.field_1707.method_3204(
                ClientTriggerType.field_1892,
                -1,
                -1,
                var9 as
                    | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                    | { method_3412: () => unknown; method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown },
                (var9 as typeof var9 & { method_1712: () => unknown }).method_1712()
            );
            if ((var9 as typeof var9 & { method_1778: () => unknown }).method_1778()) {
                const var10: {
                    // 789 obf: bootstrap._kzh
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_1779: () => InterfaceDefinition;
                    }
                ).method_1779();
                arg0.method_3410(var10, var10.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
        for (let var11 = arg1.field_1662.method_150(); var11 !== undefined; var11 = arg1.field_1662.method_151()) {
            arg1.field_1707.method_3204(
                ClientTriggerType.field_1891,
                (var11 as typeof var11 & { method_3412: () => unknown }).method_3412(),
                -1,
                var11 as
                    | { method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown }
                    | { method_3412: () => unknown; method_1712: () => unknown; method_1778: () => unknown; method_1779: () => unknown },
                (var11 as typeof var11 & { method_1712: () => unknown }).method_1712()
            );
            if ((var11 as typeof var11 & { method_1778: () => unknown }).method_1778()) {
                const var12: {
                    // 789 obf: bootstrap._kzh
                    getTopLevelComponents: () => unknown;
                } = (
                    var11 as typeof var11 & {
                        method_1779: () => InterfaceDefinition;
                    }
                ).method_1779();
                arg0.method_3410(var12, var12.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
    };
};
