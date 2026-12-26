import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { GameStateManager } from '../../GameStateManager';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';

// 854 obf: bootstrap.bqy.a
// 854 obf: bootstrap.bqy
export const ClientComponentScene = (arg0: {
    // 854 obf: bootstrap._dyi
    drawComponent: (
        arg0: {
            method_3510: () => unknown;
            method_3511: () => unknown;
            method_3512: (arg0: unknown) => void;
            method_2752: () => { x: number; y: number; w: number; field_686: number };
            method_2717: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: {
            // 854 obf: bootstrap._coq
            field_2582: typeof MainLogicManager;
            // 854 obf: bootstrap._bwz
            field_2329: typeof GameStateManager;
            // 854 obf: bootstrap._bi
            field_261: {
                method_1291: () => void;
                field_1369: {
                    method_755: () => void;
                    method_1244: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: number, arg5: boolean) => void;
                };
                field_1362: number;
                field_1363: number;
                field_1364: number;
                field_1365: number;
                method_325: () => void;
                method_324: () => void;
                method_1293: () => void;
            };
            // 854 obf: bootstrap._clo
            sceneManager: { method_2308: () => { method_1987: () => boolean } };
            // 854 obf: bootstrap._cpf
            field_3210: {
                mainDraw: (
                    arg0: unknown,
                    arg1: { method_1987: () => boolean },
                    arg2: { x: number; y: number; w: number; field_686: number },
                    arg3: number,
                    arg4: number
                ) => void;
            };
            // 854 obf: bootstrap._clq
            field_3822: {
                mainDraw: (
                    arg0: { method_517: () => unknown; method_518: () => unknown },
                    arg1: { method_517: () => unknown; method_518: () => unknown },
                    arg2: { x: number; y: number; w: number; field_686: number }
                ) => void;
            };
            // 854 obf: bootstrap._cns
            field_2342: { method_517: () => unknown; method_518: () => unknown };
            // 854 obf: bootstrap._oi
            field_2341: { method_517: () => unknown; method_518: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 854 obf: bootstrap._bv
    method_2697: () => boolean;

    // 854 obf: bootstrap._hou
    method_2698: (
        arg0: {
            method_3513: (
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
            // 854 obf: bootstrap._cnw
            field_2344: {
                isOpen: () => unknown;
                method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
            };
            // 854 obf: bootstrap._coq
            field_2582: typeof MainLogicManager;
            // 854 obf: bootstrap._clo
            sceneManager: { method_2308: () => { method_1987: () => boolean } };
            // 854 obf: bootstrap._cpf
            field_3210: { method_2489: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; field_948: unknown } };

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2912: () => number };
            // 854 obf: bootstrap._cow
            field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
            // 854 obf: bootstrap._cpi
            interfaceManager: {
                method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                method_3517: (arg0: boolean) => void;
                method_3518: (arg0: boolean) => void;
                method_3519: () => { x: unknown; field_948: unknown };
                method_3520: () => boolean;
                method_3521: () => boolean;
                method_3522: (arg0: boolean) => void;
            };
            // 854 obf: bootstrap._cns
            field_2342: { method_517: () => unknown; method_518: () => unknown };
            // 854 obf: bootstrap._om
            field_3123: {
                method_3184: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown } | NPCEntity,
                    arg4: unknown
                ) => void;
            };
            // 854 obf: bootstrap._oi
            field_2341: { method_517: () => unknown; method_518: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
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
        if (!arg0.method_3510()) {
            arg1.field_2582.load(arg0.method_3511(), arg1.field_2329.method_2107());
            return;
        }
        arg0.method_3512(this);
        const var1 = arg0.method_2752();
        arg1.field_261.method_1291();
        arg1.field_261.field_1369.method_755();
        const var2 = arg1.field_2582.method_2357().method_3406();
        let var3 =
            (
                this as {
                    // 854 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_3510: () => unknown;
                            method_3511: () => unknown;
                            method_3512: (arg0: unknown) => void;
                            method_2752: () => { x: number; y: number; w: number; field_686: number };
                            method_2717: (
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
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._bwz
                            field_2329: typeof GameStateManager;
                            // 854 obf: bootstrap._bi
                            field_261: {
                                method_1291: () => void;
                                field_1369: {
                                    method_755: () => void;
                                    method_1244: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1362: number;
                                field_1363: number;
                                field_1364: number;
                                field_1365: number;
                                method_325: () => void;
                                method_324: () => void;
                                method_1293: () => void;
                            };
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1987: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_686: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 854 obf: bootstrap._clq
                            field_3822: {
                                mainDraw: (
                                    arg0: { method_517: () => unknown; method_518: () => unknown },
                                    arg1: { method_517: () => unknown; method_518: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_686: number }
                                ) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 854 obf: bootstrap._bv
                    method_2697: () => boolean;

                    // 854 obf: bootstrap._hou
                    method_2698: (
                        arg0: {
                            method_3513: (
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
                            // 854 obf: bootstrap._cnw
                            field_2344: {
                                isOpen: () => unknown;
                                method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                            };
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                method_2489: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_948: unknown };
                            };

                            // 854 obf: bootstrap._ckq
                            method_2311: () => { method_2912: () => number };
                            // 854 obf: bootstrap._cow
                            field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 854 obf: bootstrap._cpi
                            interfaceManager: {
                                method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                method_3517: (arg0: boolean) => void;
                                method_3518: (arg0: boolean) => void;
                                method_3519: () => { x: unknown; field_948: unknown };
                                method_3520: () => boolean;
                                method_3521: () => boolean;
                                method_3522: (arg0: boolean) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._om
                            field_3123: {
                                method_3184: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                        | {
                                              method_3525: () => unknown;
                                              method_2312: () => unknown;
                                              method_3523: () => unknown;
                                              method_3524: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 854 obf: bootstrap.x
                            x: number;
                            // 854 obf: bootstrap.y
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
                    // 854 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_3510: () => unknown;
                            method_3511: () => unknown;
                            method_3512: (arg0: unknown) => void;
                            method_2752: () => { x: number; y: number; w: number; field_686: number };
                            method_2717: (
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
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._bwz
                            field_2329: typeof GameStateManager;
                            // 854 obf: bootstrap._bi
                            field_261: {
                                method_1291: () => void;
                                field_1369: {
                                    method_755: () => void;
                                    method_1244: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1362: number;
                                field_1363: number;
                                field_1364: number;
                                field_1365: number;
                                method_325: () => void;
                                method_324: () => void;
                                method_1293: () => void;
                            };
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1987: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_686: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 854 obf: bootstrap._clq
                            field_3822: {
                                mainDraw: (
                                    arg0: { method_517: () => unknown; method_518: () => unknown },
                                    arg1: { method_517: () => unknown; method_518: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_686: number }
                                ) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 854 obf: bootstrap._bv
                    method_2697: () => boolean;

                    // 854 obf: bootstrap._hou
                    method_2698: (
                        arg0: {
                            method_3513: (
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
                            // 854 obf: bootstrap._cnw
                            field_2344: {
                                isOpen: () => unknown;
                                method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                            };
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                method_2489: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_948: unknown };
                            };

                            // 854 obf: bootstrap._ckq
                            method_2311: () => { method_2912: () => number };
                            // 854 obf: bootstrap._cow
                            field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 854 obf: bootstrap._cpi
                            interfaceManager: {
                                method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                method_3517: (arg0: boolean) => void;
                                method_3518: (arg0: boolean) => void;
                                method_3519: () => { x: unknown; field_948: unknown };
                                method_3520: () => boolean;
                                method_3521: () => boolean;
                                method_3522: (arg0: boolean) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._om
                            field_3123: {
                                method_3184: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                        | {
                                              method_3525: () => unknown;
                                              method_2312: () => unknown;
                                              method_3523: () => unknown;
                                              method_3524: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 854 obf: bootstrap.x
                            x: number;
                            // 854 obf: bootstrap.y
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
        const var5 = arg1.sceneManager.method_2308();
        if (var5 !== null && var5.method_1987()) {
            var3 = 0;
            var4 = 0;
        }
        var1.x = arg2 + var3 / 2;
        var1.y = arg3 + var4 / 2;
        var1.w =
            (
                this as {
                    // 854 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_3510: () => unknown;
                            method_3511: () => unknown;
                            method_3512: (arg0: unknown) => void;
                            method_2752: () => { x: number; y: number; w: number; field_686: number };
                            method_2717: (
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
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._bwz
                            field_2329: typeof GameStateManager;
                            // 854 obf: bootstrap._bi
                            field_261: {
                                method_1291: () => void;
                                field_1369: {
                                    method_755: () => void;
                                    method_1244: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1362: number;
                                field_1363: number;
                                field_1364: number;
                                field_1365: number;
                                method_325: () => void;
                                method_324: () => void;
                                method_1293: () => void;
                            };
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1987: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_686: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 854 obf: bootstrap._clq
                            field_3822: {
                                mainDraw: (
                                    arg0: { method_517: () => unknown; method_518: () => unknown },
                                    arg1: { method_517: () => unknown; method_518: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_686: number }
                                ) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 854 obf: bootstrap._bv
                    method_2697: () => boolean;

                    // 854 obf: bootstrap._hou
                    method_2698: (
                        arg0: {
                            method_3513: (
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
                            // 854 obf: bootstrap._cnw
                            field_2344: {
                                isOpen: () => unknown;
                                method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                            };
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                method_2489: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_948: unknown };
                            };

                            // 854 obf: bootstrap._ckq
                            method_2311: () => { method_2912: () => number };
                            // 854 obf: bootstrap._cow
                            field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 854 obf: bootstrap._cpi
                            interfaceManager: {
                                method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                method_3517: (arg0: boolean) => void;
                                method_3518: (arg0: boolean) => void;
                                method_3519: () => { x: unknown; field_948: unknown };
                                method_3520: () => boolean;
                                method_3521: () => boolean;
                                method_3522: (arg0: boolean) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._om
                            field_3123: {
                                method_3184: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                        | {
                                              method_3525: () => unknown;
                                              method_2312: () => unknown;
                                              method_3523: () => unknown;
                                              method_3524: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 854 obf: bootstrap.x
                            x: number;
                            // 854 obf: bootstrap.y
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
        var1.field_686 =
            (
                this as {
                    // 854 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_3510: () => unknown;
                            method_3511: () => unknown;
                            method_3512: (arg0: unknown) => void;
                            method_2752: () => { x: number; y: number; w: number; field_686: number };
                            method_2717: (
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
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._bwz
                            field_2329: typeof GameStateManager;
                            // 854 obf: bootstrap._bi
                            field_261: {
                                method_1291: () => void;
                                field_1369: {
                                    method_755: () => void;
                                    method_1244: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1362: number;
                                field_1363: number;
                                field_1364: number;
                                field_1365: number;
                                method_325: () => void;
                                method_324: () => void;
                                method_1293: () => void;
                            };
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1987: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_686: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 854 obf: bootstrap._clq
                            field_3822: {
                                mainDraw: (
                                    arg0: { method_517: () => unknown; method_518: () => unknown },
                                    arg1: { method_517: () => unknown; method_518: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_686: number }
                                ) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 854 obf: bootstrap._bv
                    method_2697: () => boolean;

                    // 854 obf: bootstrap._hou
                    method_2698: (
                        arg0: {
                            method_3513: (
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
                            // 854 obf: bootstrap._cnw
                            field_2344: {
                                isOpen: () => unknown;
                                method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                            };
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                method_2489: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_948: unknown };
                            };

                            // 854 obf: bootstrap._ckq
                            method_2311: () => { method_2912: () => number };
                            // 854 obf: bootstrap._cow
                            field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 854 obf: bootstrap._cpi
                            interfaceManager: {
                                method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                method_3517: (arg0: boolean) => void;
                                method_3518: (arg0: boolean) => void;
                                method_3519: () => { x: unknown; field_948: unknown };
                                method_3520: () => boolean;
                                method_3521: () => boolean;
                                method_3522: (arg0: boolean) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._om
                            field_3123: {
                                method_3184: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                        | {
                                              method_3525: () => unknown;
                                              method_2312: () => unknown;
                                              method_3523: () => unknown;
                                              method_3524: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 854 obf: bootstrap.x
                            x: number;
                            // 854 obf: bootstrap.y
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
            left: Math.max(0, arg1.field_261.field_1362 - var1.x),
            top: Math.max(0, arg1.field_261.field_1363 - var1.y),
            field_684: Math.max(0, var1.x + var1.w - arg1.field_261.field_1364),
            field_685: Math.max(0, var1.y + var1.field_686 - arg1.field_261.field_1365)
        };
        arg1.field_261.method_325();
        arg1.field_2582.mainDraw(arg0.method_3511(), arg1.field_2329.method_2107(), var1, var6);
        arg1.field_261.method_324();
        arg1.field_261.field_1369.method_755();
        arg1.field_261.method_1293();
        (
            EffectManager.method_704 as ((arg0: null) => void) & typeof EffectManager.method_704 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_704)
        )(EffectManager.method_702());
        if (var5 !== null && var5.method_1987()) {
            arg1.field_3210.mainDraw(arg0.method_3511(), var5, var1, Mouse.method_1107().x, Mouse.method_1107().y);
        } else {
            arg1.field_3822.mainDraw(arg1.field_2342, arg1.field_2341, var1);
        }
        for (let var7 = arg1.field_2342.method_517(); var7 !== undefined; var7 = arg1.field_2342.method_518()) {
            if ((var7 as typeof var7 & { method_3523: () => unknown }).method_3523()) {
                const var8: {
                    // 854 obf: bootstrap._lim
                    getTopLevelComponents: () => unknown;
                } = (
                    var7 as typeof var7 & {
                        method_3524: () => InterfaceDefinition;
                    }
                ).method_3524();
                arg0.method_2717(var8.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_686);
            }
        }
        for (let var9 = arg1.field_2341.method_517(); var9 !== undefined; var9 = arg1.field_2341.method_518()) {
            if ((var9 as typeof var9 & { method_3523: () => unknown }).method_3523()) {
                const var10: {
                    // 854 obf: bootstrap._lim
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_3524: () => InterfaceDefinition;
                    }
                ).method_3524();
                arg0.method_2717(var10.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_686);
            }
        }
        if (var3 > 0) {
            arg1.field_261.field_1369.method_1244(
                arg2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 854 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_3510: () => unknown;
                                method_3511: () => unknown;
                                method_3512: (arg0: unknown) => void;
                                method_2752: () => { x: number; y: number; w: number; field_686: number };
                                method_2717: (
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
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._bwz
                                field_2329: typeof GameStateManager;
                                // 854 obf: bootstrap._bi
                                field_261: {
                                    method_1291: () => void;
                                    field_1369: {
                                        method_755: () => void;
                                        method_1244: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1362: number;
                                    field_1363: number;
                                    field_1364: number;
                                    field_1365: number;
                                    method_325: () => void;
                                    method_324: () => void;
                                    method_1293: () => void;
                                };
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1987: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_686: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 854 obf: bootstrap._clq
                                field_3822: {
                                    mainDraw: (
                                        arg0: { method_517: () => unknown; method_518: () => unknown },
                                        arg1: { method_517: () => unknown; method_518: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_686: number }
                                    ) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 854 obf: bootstrap._bv
                        method_2697: () => boolean;

                        // 854 obf: bootstrap._hou
                        method_2698: (
                            arg0: {
                                method_3513: (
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
                                // 854 obf: bootstrap._cnw
                                field_2344: {
                                    isOpen: () => unknown;
                                    method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                };
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    method_2489: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_948: unknown };
                                };

                                // 854 obf: bootstrap._ckq
                                method_2311: () => { method_2912: () => number };
                                // 854 obf: bootstrap._cow
                                field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 854 obf: bootstrap._cpi
                                interfaceManager: {
                                    method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                    method_3517: (arg0: boolean) => void;
                                    method_3518: (arg0: boolean) => void;
                                    method_3519: () => { x: unknown; field_948: unknown };
                                    method_3520: () => boolean;
                                    method_3521: () => boolean;
                                    method_3522: (arg0: boolean) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._om
                                field_3123: {
                                    method_3184: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                            | {
                                                  method_3525: () => unknown;
                                                  method_2312: () => unknown;
                                                  method_3523: () => unknown;
                                                  method_3524: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 854 obf: bootstrap.x
                                x: number;
                                // 854 obf: bootstrap.y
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
            arg1.field_261.field_1369.method_1244(
                arg2 +
                    (
                        this as {
                            // 854 obf: bootstrap._dyi
                            drawComponent: (
                                arg0: {
                                    method_3510: () => unknown;
                                    method_3511: () => unknown;
                                    method_3512: (arg0: unknown) => void;
                                    method_2752: () => { x: number; y: number; w: number; field_686: number };
                                    method_2717: (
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
                                    // 854 obf: bootstrap._coq
                                    field_2582: typeof MainLogicManager;
                                    // 854 obf: bootstrap._bwz
                                    field_2329: typeof GameStateManager;
                                    // 854 obf: bootstrap._bi
                                    field_261: {
                                        method_1291: () => void;
                                        field_1369: {
                                            method_755: () => void;
                                            method_1244: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1362: number;
                                        field_1363: number;
                                        field_1364: number;
                                        field_1365: number;
                                        method_325: () => void;
                                        method_324: () => void;
                                        method_1293: () => void;
                                    };
                                    // 854 obf: bootstrap._clo
                                    sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                    // 854 obf: bootstrap._cpf
                                    field_3210: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1987: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_686: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 854 obf: bootstrap._clq
                                    field_3822: {
                                        mainDraw: (
                                            arg0: { method_517: () => unknown; method_518: () => unknown },
                                            arg1: { method_517: () => unknown; method_518: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_686: number }
                                        ) => void;
                                    };
                                    // 854 obf: bootstrap._cns
                                    field_2342: { method_517: () => unknown; method_518: () => unknown };
                                    // 854 obf: bootstrap._oi
                                    field_2341: { method_517: () => unknown; method_518: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 854 obf: bootstrap._bv
                            method_2697: () => boolean;

                            // 854 obf: bootstrap._hou
                            method_2698: (
                                arg0: {
                                    method_3513: (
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
                                    // 854 obf: bootstrap._cnw
                                    field_2344: {
                                        isOpen: () => unknown;
                                        method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                        method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                    };
                                    // 854 obf: bootstrap._coq
                                    field_2582: typeof MainLogicManager;
                                    // 854 obf: bootstrap._clo
                                    sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                    // 854 obf: bootstrap._cpf
                                    field_3210: {
                                        method_2489: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_948: unknown };
                                    };

                                    // 854 obf: bootstrap._ckq
                                    method_2311: () => { method_2912: () => number };
                                    // 854 obf: bootstrap._cow
                                    field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 854 obf: bootstrap._cpi
                                    interfaceManager: {
                                        method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                        method_3517: (arg0: boolean) => void;
                                        method_3518: (arg0: boolean) => void;
                                        method_3519: () => { x: unknown; field_948: unknown };
                                        method_3520: () => boolean;
                                        method_3521: () => boolean;
                                        method_3522: (arg0: boolean) => void;
                                    };
                                    // 854 obf: bootstrap._cns
                                    field_2342: { method_517: () => unknown; method_518: () => unknown };
                                    // 854 obf: bootstrap._om
                                    field_3123: {
                                        method_3184: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                                | {
                                                      method_3525: () => unknown;
                                                      method_2312: () => unknown;
                                                      method_3523: () => unknown;
                                                      method_3524: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 854 obf: bootstrap._oi
                                    field_2341: { method_517: () => unknown; method_518: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 854 obf: bootstrap.x
                                    x: number;
                                    // 854 obf: bootstrap.y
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
                        // 854 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_3510: () => unknown;
                                method_3511: () => unknown;
                                method_3512: (arg0: unknown) => void;
                                method_2752: () => { x: number; y: number; w: number; field_686: number };
                                method_2717: (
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
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._bwz
                                field_2329: typeof GameStateManager;
                                // 854 obf: bootstrap._bi
                                field_261: {
                                    method_1291: () => void;
                                    field_1369: {
                                        method_755: () => void;
                                        method_1244: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1362: number;
                                    field_1363: number;
                                    field_1364: number;
                                    field_1365: number;
                                    method_325: () => void;
                                    method_324: () => void;
                                    method_1293: () => void;
                                };
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1987: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_686: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 854 obf: bootstrap._clq
                                field_3822: {
                                    mainDraw: (
                                        arg0: { method_517: () => unknown; method_518: () => unknown },
                                        arg1: { method_517: () => unknown; method_518: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_686: number }
                                    ) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 854 obf: bootstrap._bv
                        method_2697: () => boolean;

                        // 854 obf: bootstrap._hou
                        method_2698: (
                            arg0: {
                                method_3513: (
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
                                // 854 obf: bootstrap._cnw
                                field_2344: {
                                    isOpen: () => unknown;
                                    method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                };
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    method_2489: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_948: unknown };
                                };

                                // 854 obf: bootstrap._ckq
                                method_2311: () => { method_2912: () => number };
                                // 854 obf: bootstrap._cow
                                field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 854 obf: bootstrap._cpi
                                interfaceManager: {
                                    method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                    method_3517: (arg0: boolean) => void;
                                    method_3518: (arg0: boolean) => void;
                                    method_3519: () => { x: unknown; field_948: unknown };
                                    method_3520: () => boolean;
                                    method_3521: () => boolean;
                                    method_3522: (arg0: boolean) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._om
                                field_3123: {
                                    method_3184: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                            | {
                                                  method_3525: () => unknown;
                                                  method_2312: () => unknown;
                                                  method_3523: () => unknown;
                                                  method_3524: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 854 obf: bootstrap.x
                                x: number;
                                // 854 obf: bootstrap.y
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
            arg1.field_261.field_1369.method_1244(
                arg2,
                arg3,
                (
                    this as {
                        // 854 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_3510: () => unknown;
                                method_3511: () => unknown;
                                method_3512: (arg0: unknown) => void;
                                method_2752: () => { x: number; y: number; w: number; field_686: number };
                                method_2717: (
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
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._bwz
                                field_2329: typeof GameStateManager;
                                // 854 obf: bootstrap._bi
                                field_261: {
                                    method_1291: () => void;
                                    field_1369: {
                                        method_755: () => void;
                                        method_1244: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1362: number;
                                    field_1363: number;
                                    field_1364: number;
                                    field_1365: number;
                                    method_325: () => void;
                                    method_324: () => void;
                                    method_1293: () => void;
                                };
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1987: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_686: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 854 obf: bootstrap._clq
                                field_3822: {
                                    mainDraw: (
                                        arg0: { method_517: () => unknown; method_518: () => unknown },
                                        arg1: { method_517: () => unknown; method_518: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_686: number }
                                    ) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 854 obf: bootstrap._bv
                        method_2697: () => boolean;

                        // 854 obf: bootstrap._hou
                        method_2698: (
                            arg0: {
                                method_3513: (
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
                                // 854 obf: bootstrap._cnw
                                field_2344: {
                                    isOpen: () => unknown;
                                    method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                };
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    method_2489: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_948: unknown };
                                };

                                // 854 obf: bootstrap._ckq
                                method_2311: () => { method_2912: () => number };
                                // 854 obf: bootstrap._cow
                                field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 854 obf: bootstrap._cpi
                                interfaceManager: {
                                    method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                    method_3517: (arg0: boolean) => void;
                                    method_3518: (arg0: boolean) => void;
                                    method_3519: () => { x: unknown; field_948: unknown };
                                    method_3520: () => boolean;
                                    method_3521: () => boolean;
                                    method_3522: (arg0: boolean) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._om
                                field_3123: {
                                    method_3184: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                            | {
                                                  method_3525: () => unknown;
                                                  method_2312: () => unknown;
                                                  method_3523: () => unknown;
                                                  method_3524: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 854 obf: bootstrap.x
                                x: number;
                                // 854 obf: bootstrap.y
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
            arg1.field_261.field_1369.method_1244(
                arg2,
                arg3 +
                    (
                        this as {
                            // 854 obf: bootstrap._dyi
                            drawComponent: (
                                arg0: {
                                    method_3510: () => unknown;
                                    method_3511: () => unknown;
                                    method_3512: (arg0: unknown) => void;
                                    method_2752: () => { x: number; y: number; w: number; field_686: number };
                                    method_2717: (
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
                                    // 854 obf: bootstrap._coq
                                    field_2582: typeof MainLogicManager;
                                    // 854 obf: bootstrap._bwz
                                    field_2329: typeof GameStateManager;
                                    // 854 obf: bootstrap._bi
                                    field_261: {
                                        method_1291: () => void;
                                        field_1369: {
                                            method_755: () => void;
                                            method_1244: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1362: number;
                                        field_1363: number;
                                        field_1364: number;
                                        field_1365: number;
                                        method_325: () => void;
                                        method_324: () => void;
                                        method_1293: () => void;
                                    };
                                    // 854 obf: bootstrap._clo
                                    sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                    // 854 obf: bootstrap._cpf
                                    field_3210: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1987: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_686: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 854 obf: bootstrap._clq
                                    field_3822: {
                                        mainDraw: (
                                            arg0: { method_517: () => unknown; method_518: () => unknown },
                                            arg1: { method_517: () => unknown; method_518: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_686: number }
                                        ) => void;
                                    };
                                    // 854 obf: bootstrap._cns
                                    field_2342: { method_517: () => unknown; method_518: () => unknown };
                                    // 854 obf: bootstrap._oi
                                    field_2341: { method_517: () => unknown; method_518: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 854 obf: bootstrap._bv
                            method_2697: () => boolean;

                            // 854 obf: bootstrap._hou
                            method_2698: (
                                arg0: {
                                    method_3513: (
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
                                    // 854 obf: bootstrap._cnw
                                    field_2344: {
                                        isOpen: () => unknown;
                                        method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                        method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                    };
                                    // 854 obf: bootstrap._coq
                                    field_2582: typeof MainLogicManager;
                                    // 854 obf: bootstrap._clo
                                    sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                    // 854 obf: bootstrap._cpf
                                    field_3210: {
                                        method_2489: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_948: unknown };
                                    };

                                    // 854 obf: bootstrap._ckq
                                    method_2311: () => { method_2912: () => number };
                                    // 854 obf: bootstrap._cow
                                    field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 854 obf: bootstrap._cpi
                                    interfaceManager: {
                                        method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                        method_3517: (arg0: boolean) => void;
                                        method_3518: (arg0: boolean) => void;
                                        method_3519: () => { x: unknown; field_948: unknown };
                                        method_3520: () => boolean;
                                        method_3521: () => boolean;
                                        method_3522: (arg0: boolean) => void;
                                    };
                                    // 854 obf: bootstrap._cns
                                    field_2342: { method_517: () => unknown; method_518: () => unknown };
                                    // 854 obf: bootstrap._om
                                    field_3123: {
                                        method_3184: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                                | {
                                                      method_3525: () => unknown;
                                                      method_2312: () => unknown;
                                                      method_3523: () => unknown;
                                                      method_3524: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 854 obf: bootstrap._oi
                                    field_2341: { method_517: () => unknown; method_518: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 854 obf: bootstrap.x
                                    x: number;
                                    // 854 obf: bootstrap.y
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
                        // 854 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_3510: () => unknown;
                                method_3511: () => unknown;
                                method_3512: (arg0: unknown) => void;
                                method_2752: () => { x: number; y: number; w: number; field_686: number };
                                method_2717: (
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
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._bwz
                                field_2329: typeof GameStateManager;
                                // 854 obf: bootstrap._bi
                                field_261: {
                                    method_1291: () => void;
                                    field_1369: {
                                        method_755: () => void;
                                        method_1244: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1362: number;
                                    field_1363: number;
                                    field_1364: number;
                                    field_1365: number;
                                    method_325: () => void;
                                    method_324: () => void;
                                    method_1293: () => void;
                                };
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1987: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_686: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 854 obf: bootstrap._clq
                                field_3822: {
                                    mainDraw: (
                                        arg0: { method_517: () => unknown; method_518: () => unknown },
                                        arg1: { method_517: () => unknown; method_518: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_686: number }
                                    ) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 854 obf: bootstrap._bv
                        method_2697: () => boolean;

                        // 854 obf: bootstrap._hou
                        method_2698: (
                            arg0: {
                                method_3513: (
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
                                // 854 obf: bootstrap._cnw
                                field_2344: {
                                    isOpen: () => unknown;
                                    method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                };
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    method_2489: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_948: unknown };
                                };

                                // 854 obf: bootstrap._ckq
                                method_2311: () => { method_2912: () => number };
                                // 854 obf: bootstrap._cow
                                field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 854 obf: bootstrap._cpi
                                interfaceManager: {
                                    method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                    method_3517: (arg0: boolean) => void;
                                    method_3518: (arg0: boolean) => void;
                                    method_3519: () => { x: unknown; field_948: unknown };
                                    method_3520: () => boolean;
                                    method_3521: () => boolean;
                                    method_3522: (arg0: boolean) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._om
                                field_3123: {
                                    method_3184: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                            | {
                                                  method_3525: () => unknown;
                                                  method_2312: () => unknown;
                                                  method_3523: () => unknown;
                                                  method_3524: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 854 obf: bootstrap.x
                                x: number;
                                // 854 obf: bootstrap.y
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

    arg0.method_2697 = (): boolean => true;

    arg0.method_2698 = function method_5057(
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
        if (arg4 && !arg1.field_2344.isOpen()) {
            const var1 = arg1.field_2582.method_2357().method_3406();
            let var2 =
                (
                    this as {
                        // 854 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_3510: () => unknown;
                                method_3511: () => unknown;
                                method_3512: (arg0: unknown) => void;
                                method_2752: () => { x: number; y: number; w: number; field_686: number };
                                method_2717: (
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
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._bwz
                                field_2329: typeof GameStateManager;
                                // 854 obf: bootstrap._bi
                                field_261: {
                                    method_1291: () => void;
                                    field_1369: {
                                        method_755: () => void;
                                        method_1244: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1362: number;
                                    field_1363: number;
                                    field_1364: number;
                                    field_1365: number;
                                    method_325: () => void;
                                    method_324: () => void;
                                    method_1293: () => void;
                                };
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1987: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_686: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 854 obf: bootstrap._clq
                                field_3822: {
                                    mainDraw: (
                                        arg0: { method_517: () => unknown; method_518: () => unknown },
                                        arg1: { method_517: () => unknown; method_518: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_686: number }
                                    ) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 854 obf: bootstrap._bv
                        method_2697: () => boolean;

                        // 854 obf: bootstrap._hou
                        method_2698: (
                            arg0: {
                                method_3513: (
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
                                // 854 obf: bootstrap._cnw
                                field_2344: {
                                    isOpen: () => unknown;
                                    method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                };
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    method_2489: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_948: unknown };
                                };

                                // 854 obf: bootstrap._ckq
                                method_2311: () => { method_2912: () => number };
                                // 854 obf: bootstrap._cow
                                field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 854 obf: bootstrap._cpi
                                interfaceManager: {
                                    method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                    method_3517: (arg0: boolean) => void;
                                    method_3518: (arg0: boolean) => void;
                                    method_3519: () => { x: unknown; field_948: unknown };
                                    method_3520: () => boolean;
                                    method_3521: () => boolean;
                                    method_3522: (arg0: boolean) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._om
                                field_3123: {
                                    method_3184: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                            | {
                                                  method_3525: () => unknown;
                                                  method_2312: () => unknown;
                                                  method_3523: () => unknown;
                                                  method_3524: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 854 obf: bootstrap.x
                                x: number;
                                // 854 obf: bootstrap.y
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
                        // 854 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_3510: () => unknown;
                                method_3511: () => unknown;
                                method_3512: (arg0: unknown) => void;
                                method_2752: () => { x: number; y: number; w: number; field_686: number };
                                method_2717: (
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
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._bwz
                                field_2329: typeof GameStateManager;
                                // 854 obf: bootstrap._bi
                                field_261: {
                                    method_1291: () => void;
                                    field_1369: {
                                        method_755: () => void;
                                        method_1244: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1362: number;
                                    field_1363: number;
                                    field_1364: number;
                                    field_1365: number;
                                    method_325: () => void;
                                    method_324: () => void;
                                    method_1293: () => void;
                                };
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1987: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_686: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 854 obf: bootstrap._clq
                                field_3822: {
                                    mainDraw: (
                                        arg0: { method_517: () => unknown; method_518: () => unknown },
                                        arg1: { method_517: () => unknown; method_518: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_686: number }
                                    ) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 854 obf: bootstrap._bv
                        method_2697: () => boolean;

                        // 854 obf: bootstrap._hou
                        method_2698: (
                            arg0: {
                                method_3513: (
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
                                // 854 obf: bootstrap._cnw
                                field_2344: {
                                    isOpen: () => unknown;
                                    method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                };
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    method_2489: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_948: unknown };
                                };

                                // 854 obf: bootstrap._ckq
                                method_2311: () => { method_2912: () => number };
                                // 854 obf: bootstrap._cow
                                field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 854 obf: bootstrap._cpi
                                interfaceManager: {
                                    method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                    method_3517: (arg0: boolean) => void;
                                    method_3518: (arg0: boolean) => void;
                                    method_3519: () => { x: unknown; field_948: unknown };
                                    method_3520: () => boolean;
                                    method_3521: () => boolean;
                                    method_3522: (arg0: boolean) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._om
                                field_3123: {
                                    method_3184: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                            | {
                                                  method_3525: () => unknown;
                                                  method_2312: () => unknown;
                                                  method_3523: () => unknown;
                                                  method_3524: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 854 obf: bootstrap.x
                                x: number;
                                // 854 obf: bootstrap.y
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
            arg1.field_2344.method_3514(
                arg5.x - (arg2 + var2 / 2),
                arg5.y - (arg3 + var3 / 2),
                (
                    this as {
                        // 854 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_3510: () => unknown;
                                method_3511: () => unknown;
                                method_3512: (arg0: unknown) => void;
                                method_2752: () => { x: number; y: number; w: number; field_686: number };
                                method_2717: (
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
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._bwz
                                field_2329: typeof GameStateManager;
                                // 854 obf: bootstrap._bi
                                field_261: {
                                    method_1291: () => void;
                                    field_1369: {
                                        method_755: () => void;
                                        method_1244: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1362: number;
                                    field_1363: number;
                                    field_1364: number;
                                    field_1365: number;
                                    method_325: () => void;
                                    method_324: () => void;
                                    method_1293: () => void;
                                };
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1987: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_686: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 854 obf: bootstrap._clq
                                field_3822: {
                                    mainDraw: (
                                        arg0: { method_517: () => unknown; method_518: () => unknown },
                                        arg1: { method_517: () => unknown; method_518: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_686: number }
                                    ) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 854 obf: bootstrap._bv
                        method_2697: () => boolean;

                        // 854 obf: bootstrap._hou
                        method_2698: (
                            arg0: {
                                method_3513: (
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
                                // 854 obf: bootstrap._cnw
                                field_2344: {
                                    isOpen: () => unknown;
                                    method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                };
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    method_2489: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_948: unknown };
                                };

                                // 854 obf: bootstrap._ckq
                                method_2311: () => { method_2912: () => number };
                                // 854 obf: bootstrap._cow
                                field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 854 obf: bootstrap._cpi
                                interfaceManager: {
                                    method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                    method_3517: (arg0: boolean) => void;
                                    method_3518: (arg0: boolean) => void;
                                    method_3519: () => { x: unknown; field_948: unknown };
                                    method_3520: () => boolean;
                                    method_3521: () => boolean;
                                    method_3522: (arg0: boolean) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._om
                                field_3123: {
                                    method_3184: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                            | {
                                                  method_3525: () => unknown;
                                                  method_2312: () => unknown;
                                                  method_3523: () => unknown;
                                                  method_3524: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 854 obf: bootstrap.x
                                x: number;
                                // 854 obf: bootstrap.y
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
                        // 854 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_3510: () => unknown;
                                method_3511: () => unknown;
                                method_3512: (arg0: unknown) => void;
                                method_2752: () => { x: number; y: number; w: number; field_686: number };
                                method_2717: (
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
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._bwz
                                field_2329: typeof GameStateManager;
                                // 854 obf: bootstrap._bi
                                field_261: {
                                    method_1291: () => void;
                                    field_1369: {
                                        method_755: () => void;
                                        method_1244: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1362: number;
                                    field_1363: number;
                                    field_1364: number;
                                    field_1365: number;
                                    method_325: () => void;
                                    method_324: () => void;
                                    method_1293: () => void;
                                };
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1987: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_686: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 854 obf: bootstrap._clq
                                field_3822: {
                                    mainDraw: (
                                        arg0: { method_517: () => unknown; method_518: () => unknown },
                                        arg1: { method_517: () => unknown; method_518: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_686: number }
                                    ) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 854 obf: bootstrap._bv
                        method_2697: () => boolean;

                        // 854 obf: bootstrap._hou
                        method_2698: (
                            arg0: {
                                method_3513: (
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
                                // 854 obf: bootstrap._cnw
                                field_2344: {
                                    isOpen: () => unknown;
                                    method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                                };
                                // 854 obf: bootstrap._coq
                                field_2582: typeof MainLogicManager;
                                // 854 obf: bootstrap._clo
                                sceneManager: { method_2308: () => { method_1987: () => boolean } };
                                // 854 obf: bootstrap._cpf
                                field_3210: {
                                    method_2489: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_948: unknown };
                                };

                                // 854 obf: bootstrap._ckq
                                method_2311: () => { method_2912: () => number };
                                // 854 obf: bootstrap._cow
                                field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 854 obf: bootstrap._cpi
                                interfaceManager: {
                                    method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                    method_3517: (arg0: boolean) => void;
                                    method_3518: (arg0: boolean) => void;
                                    method_3519: () => { x: unknown; field_948: unknown };
                                    method_3520: () => boolean;
                                    method_3521: () => boolean;
                                    method_3522: (arg0: boolean) => void;
                                };
                                // 854 obf: bootstrap._cns
                                field_2342: { method_517: () => unknown; method_518: () => unknown };
                                // 854 obf: bootstrap._om
                                field_3123: {
                                    method_3184: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                            | {
                                                  method_3525: () => unknown;
                                                  method_2312: () => unknown;
                                                  method_3523: () => unknown;
                                                  method_3524: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 854 obf: bootstrap._oi
                                field_2341: { method_517: () => unknown; method_518: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 854 obf: bootstrap.x
                                x: number;
                                // 854 obf: bootstrap.y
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
                    // 854 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_3510: () => unknown;
                            method_3511: () => unknown;
                            method_3512: (arg0: unknown) => void;
                            method_2752: () => { x: number; y: number; w: number; field_686: number };
                            method_2717: (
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
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._bwz
                            field_2329: typeof GameStateManager;
                            // 854 obf: bootstrap._bi
                            field_261: {
                                method_1291: () => void;
                                field_1369: {
                                    method_755: () => void;
                                    method_1244: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1362: number;
                                field_1363: number;
                                field_1364: number;
                                field_1365: number;
                                method_325: () => void;
                                method_324: () => void;
                                method_1293: () => void;
                            };
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1987: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_686: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 854 obf: bootstrap._clq
                            field_3822: {
                                mainDraw: (
                                    arg0: { method_517: () => unknown; method_518: () => unknown },
                                    arg1: { method_517: () => unknown; method_518: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_686: number }
                                ) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 854 obf: bootstrap._bv
                    method_2697: () => boolean;

                    // 854 obf: bootstrap._hou
                    method_2698: (
                        arg0: {
                            method_3513: (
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
                            // 854 obf: bootstrap._cnw
                            field_2344: {
                                isOpen: () => unknown;
                                method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_3515: (arg0: { x: unknown; field_948: unknown }) => void;
                            };
                            // 854 obf: bootstrap._coq
                            field_2582: typeof MainLogicManager;
                            // 854 obf: bootstrap._clo
                            sceneManager: { method_2308: () => { method_1987: () => boolean } };
                            // 854 obf: bootstrap._cpf
                            field_3210: {
                                method_2489: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_948: unknown };
                            };

                            // 854 obf: bootstrap._ckq
                            method_2311: () => { method_2912: () => number };
                            // 854 obf: bootstrap._cow
                            field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 854 obf: bootstrap._cpi
                            interfaceManager: {
                                method_3516: (arg0: { level: unknown; x: unknown; field_948: unknown } | undefined) => void;
                                method_3517: (arg0: boolean) => void;
                                method_3518: (arg0: boolean) => void;
                                method_3519: () => { x: unknown; field_948: unknown };
                                method_3520: () => boolean;
                                method_3521: () => boolean;
                                method_3522: (arg0: boolean) => void;
                            };
                            // 854 obf: bootstrap._cns
                            field_2342: { method_517: () => unknown; method_518: () => unknown };
                            // 854 obf: bootstrap._om
                            field_3123: {
                                method_3184: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                                        | {
                                              method_3525: () => unknown;
                                              method_2312: () => unknown;
                                              method_3523: () => unknown;
                                              method_3524: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 854 obf: bootstrap._oi
                            field_2341: { method_517: () => unknown; method_518: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 854 obf: bootstrap.x
                            x: number;
                            // 854 obf: bootstrap.y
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
                } & { method_2626: () => number }
            ).method_2626() === ComponentClientCode.field_3283
        ) {
            const var4 = arg1.sceneManager.method_2308();
            if (var4 !== null && var4.method_1987()) {
                const var5: {
                    // 854 obf: bootstrap.level
                    level: unknown;
                    // 854 obf: bootstrap.x
                    x: unknown;
                    // 854 obf: bootstrap._bni
                    field_948: unknown;
                } = arg1.field_3210.method_2489(arg5.x - arg2, arg5.y - arg3, 0);
                if (arg6) {
                    if (var4 !== null && var4.method_1987()) {
                        if (arg1.method_2311().method_2912() > 0 && Keyboard.method_1165()) {
                            if (var5 !== undefined) {
                                arg1.field_2901.method_2919(var5.level, var5.x, var5.field_948);
                            }
                        } else {
                            arg1.interfaceManager.method_3516(var5);
                            arg1.interfaceManager.method_3517(true);
                        }
                    }
                    arg1.interfaceManager.method_3518(true);
                    return;
                }
                const var6 = arg1.interfaceManager.method_3519();
                const var7 = arg1.interfaceManager.method_3520();
                const var8 = arg1.interfaceManager.method_3521();
                if (arg7 && (var8 || var7) && var6 !== undefined && var5 !== undefined) {
                    if (var5.x !== var6.x || var5.field_948 !== var6.field_948) {
                        arg1.interfaceManager.method_3522(true);
                    }
                }
                if (!arg7 && var8 && !var7) {
                    arg1.field_2344.method_3515(var6);
                }
                if (!arg7) {
                    arg1.interfaceManager.method_3518(false);
                    arg1.interfaceManager.method_3522(false);
                    arg1.interfaceManager.method_3516(undefined);
                }
            }
        }
        for (let var9 = arg1.field_2342.method_517(); var9 !== undefined; var9 = arg1.field_2342.method_518()) {
            arg1.field_3123.method_3184(
                ClientTriggerType.field_3116,
                -1,
                -1,
                var9 as
                    | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                    | { method_3525: () => unknown; method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown },
                (var9 as typeof var9 & { method_2312: () => unknown }).method_2312()
            );
            if ((var9 as typeof var9 & { method_3523: () => unknown }).method_3523()) {
                const var10: {
                    // 854 obf: bootstrap._lim
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_3524: () => InterfaceDefinition;
                    }
                ).method_3524();
                arg0.method_3513(var10, var10.getTopLevelComponents(), arg8, arg9, arg10, arg11, arg12, arg13, arg5);
            }
        }
        for (let var11 = arg1.field_2341.method_517(); var11 !== undefined; var11 = arg1.field_2341.method_518()) {
            arg1.field_3123.method_3184(
                ClientTriggerType.field_3115,
                (var11 as typeof var11 & { method_3525: () => unknown }).method_3525(),
                -1,
                var11 as
                    | { method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown }
                    | { method_3525: () => unknown; method_2312: () => unknown; method_3523: () => unknown; method_3524: () => unknown },
                (var11 as typeof var11 & { method_2312: () => unknown }).method_2312()
            );
            if ((var11 as typeof var11 & { method_3523: () => unknown }).method_3523()) {
                const var12: {
                    // 854 obf: bootstrap._lim
                    getTopLevelComponents: () => unknown;
                } = (
                    var11 as typeof var11 & {
                        method_3524: () => InterfaceDefinition;
                    }
                ).method_3524();
                arg0.method_3513(var12, var12.getTopLevelComponents(), arg8, arg9, arg10, arg11, arg12, arg13, arg5);
            }
        }
    };
};
