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

// 780 obf: bootstrap.bqm.a
// 780 obf: bootstrap.bqm
export const ClientComponentScene = (arg0: {
    // 780 obf: bootstrap._dxf
    method_1761: (
        arg0: {
            method_2672: () => unknown;
            method_2673: () => unknown;
            method_2674: (arg0: unknown) => void;
            method_2675: () => { x: number; y: number; w: number; field_1050: number };
            method_2422: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: {
            // 780 obf: bootstrap._cnh
            field_1689: typeof MainLogicManager;
            // 780 obf: bootstrap._bwp
            field_1459: typeof GameStateManager;
            // 780 obf: bootstrap._bk
            field_266: {
                method_769: () => void;
                field_927: {
                    method_768: () => void;
                    method_1217: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: number, arg5: boolean) => void;
                };
                field_1261: number;
                field_1262: number;
                field_1263: number;
                field_1264: number;
                method_570: () => void;
                method_569: () => void;
                method_770: () => void;
            };
            // 780 obf: bootstrap._ckk
            sceneManager: { method_1518: () => { method_2677: () => boolean } };
            // 780 obf: bootstrap._cob
            field_3121: {
                mainDraw: (
                    arg0: unknown,
                    arg1: { method_2677: () => boolean },
                    arg2: { x: number; y: number; w: number; field_1050: number },
                    arg3: number,
                    arg4: number
                ) => void;
            };
            // 780 obf: bootstrap._ckm
            field_3122: {
                mainDraw: (
                    arg0: { method_382: () => unknown; method_383: () => unknown },
                    arg1: { method_382: () => unknown; method_383: () => unknown },
                    arg2: { x: number; y: number; w: number; field_1050: number }
                ) => void;
            };
            // 780 obf: bootstrap._cmm
            field_1460: { method_382: () => unknown; method_383: () => unknown };
            // 780 obf: bootstrap._nv
            field_1461: { method_382: () => unknown; method_383: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 780 obf: bootstrap._bz
    method_1762: () => boolean;

    // 780 obf: bootstrap._hiy
    method_1763: (
        arg0: {
            method_2676: (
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
            // 780 obf: bootstrap._ckq
            field_3047: typeof MiniMenu;
            // 780 obf: bootstrap._cnh
            field_1689: typeof MainLogicManager;
            // 780 obf: bootstrap._ckk
            sceneManager: { method_1518: () => { method_2677: () => boolean } };
            // 780 obf: bootstrap._cob
            field_3121: {
                method_2679: (
                    arg0: number,
                    arg1: number,
                    arg2: number
                ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
            };

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_2680: () => number };
            // 780 obf: bootstrap._cnl
            field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
            // 780 obf: bootstrap._clm
            field_2013: {
                method_1555: () => ServerConnection;
            };
            // 780 obf: bootstrap._cmm
            field_1460: { method_382: () => unknown; method_383: () => unknown };
            // 780 obf: bootstrap._ob
            field_3124: {
                method_2682: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown } | NPCEntity,
                    arg4: unknown
                ) => void;
            };
            // 780 obf: bootstrap._nv
            field_1461: { method_382: () => unknown; method_383: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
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
}): void => {
    arg0.method_1761 = function method_4518(arg0, arg1, arg2: number, arg3: number, arg4: unknown, arg5: unknown) {
        if (!arg0.method_2672()) {
            arg1.field_1689.load(arg0.method_2673(), arg1.field_1459.method_1480());
            return;
        }
        arg0.method_2674(this);
        const var1 = arg0.method_2675();
        arg1.field_266.method_769();
        arg1.field_266.field_927.method_768();
        const var2 = arg1.field_1689.method_2644().method_2363();
        let var3 =
            (
                this as {
                    // 780 obf: bootstrap._dxf
                    method_1761: (
                        arg0: {
                            method_2672: () => unknown;
                            method_2673: () => unknown;
                            method_2674: (arg0: unknown) => void;
                            method_2675: () => { x: number; y: number; w: number; field_1050: number };
                            method_2422: (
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
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._bwp
                            field_1459: typeof GameStateManager;
                            // 780 obf: bootstrap._bk
                            field_266: {
                                method_769: () => void;
                                field_927: {
                                    method_768: () => void;
                                    method_1217: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1261: number;
                                field_1262: number;
                                field_1263: number;
                                field_1264: number;
                                method_570: () => void;
                                method_569: () => void;
                                method_770: () => void;
                            };
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2677: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1050: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 780 obf: bootstrap._ckm
                            field_3122: {
                                mainDraw: (
                                    arg0: { method_382: () => unknown; method_383: () => unknown },
                                    arg1: { method_382: () => unknown; method_383: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1050: number }
                                ) => void;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 780 obf: bootstrap._bz
                    method_1762: () => boolean;

                    // 780 obf: bootstrap._hiy
                    method_1763: (
                        arg0: {
                            method_2676: (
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
                            // 780 obf: bootstrap._ckq
                            field_3047: typeof MiniMenu;
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                method_2679: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                            };

                            // 780 obf: bootstrap._cjq
                            method_1523: () => { method_2680: () => number };
                            // 780 obf: bootstrap._cnl
                            field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 780 obf: bootstrap._clm
                            field_2013: {
                                method_1555: () => ServerConnection;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._ob
                            field_3124: {
                                method_2682: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                        | {
                                              method_2685: () => unknown;
                                              method_1524: () => unknown;
                                              method_2683: () => unknown;
                                              method_2684: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 780 obf: bootstrap.x
                            x: number;
                            // 780 obf: bootstrap.y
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
                    // 780 obf: bootstrap._dxf
                    method_1761: (
                        arg0: {
                            method_2672: () => unknown;
                            method_2673: () => unknown;
                            method_2674: (arg0: unknown) => void;
                            method_2675: () => { x: number; y: number; w: number; field_1050: number };
                            method_2422: (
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
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._bwp
                            field_1459: typeof GameStateManager;
                            // 780 obf: bootstrap._bk
                            field_266: {
                                method_769: () => void;
                                field_927: {
                                    method_768: () => void;
                                    method_1217: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1261: number;
                                field_1262: number;
                                field_1263: number;
                                field_1264: number;
                                method_570: () => void;
                                method_569: () => void;
                                method_770: () => void;
                            };
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2677: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1050: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 780 obf: bootstrap._ckm
                            field_3122: {
                                mainDraw: (
                                    arg0: { method_382: () => unknown; method_383: () => unknown },
                                    arg1: { method_382: () => unknown; method_383: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1050: number }
                                ) => void;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 780 obf: bootstrap._bz
                    method_1762: () => boolean;

                    // 780 obf: bootstrap._hiy
                    method_1763: (
                        arg0: {
                            method_2676: (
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
                            // 780 obf: bootstrap._ckq
                            field_3047: typeof MiniMenu;
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                method_2679: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                            };

                            // 780 obf: bootstrap._cjq
                            method_1523: () => { method_2680: () => number };
                            // 780 obf: bootstrap._cnl
                            field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 780 obf: bootstrap._clm
                            field_2013: {
                                method_1555: () => ServerConnection;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._ob
                            field_3124: {
                                method_2682: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                        | {
                                              method_2685: () => unknown;
                                              method_1524: () => unknown;
                                              method_2683: () => unknown;
                                              method_2684: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 780 obf: bootstrap.x
                            x: number;
                            // 780 obf: bootstrap.y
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
        const var5 = arg1.sceneManager.method_1518();
        if (var5 !== null && var5.method_2677()) {
            var3 = 0;
            var4 = 0;
        }
        var1.x = arg2 + var3 / 2;
        var1.y = arg3 + var4 / 2;
        var1.w =
            (
                this as {
                    // 780 obf: bootstrap._dxf
                    method_1761: (
                        arg0: {
                            method_2672: () => unknown;
                            method_2673: () => unknown;
                            method_2674: (arg0: unknown) => void;
                            method_2675: () => { x: number; y: number; w: number; field_1050: number };
                            method_2422: (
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
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._bwp
                            field_1459: typeof GameStateManager;
                            // 780 obf: bootstrap._bk
                            field_266: {
                                method_769: () => void;
                                field_927: {
                                    method_768: () => void;
                                    method_1217: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1261: number;
                                field_1262: number;
                                field_1263: number;
                                field_1264: number;
                                method_570: () => void;
                                method_569: () => void;
                                method_770: () => void;
                            };
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2677: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1050: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 780 obf: bootstrap._ckm
                            field_3122: {
                                mainDraw: (
                                    arg0: { method_382: () => unknown; method_383: () => unknown },
                                    arg1: { method_382: () => unknown; method_383: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1050: number }
                                ) => void;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 780 obf: bootstrap._bz
                    method_1762: () => boolean;

                    // 780 obf: bootstrap._hiy
                    method_1763: (
                        arg0: {
                            method_2676: (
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
                            // 780 obf: bootstrap._ckq
                            field_3047: typeof MiniMenu;
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                method_2679: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                            };

                            // 780 obf: bootstrap._cjq
                            method_1523: () => { method_2680: () => number };
                            // 780 obf: bootstrap._cnl
                            field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 780 obf: bootstrap._clm
                            field_2013: {
                                method_1555: () => ServerConnection;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._ob
                            field_3124: {
                                method_2682: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                        | {
                                              method_2685: () => unknown;
                                              method_1524: () => unknown;
                                              method_2683: () => unknown;
                                              method_2684: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 780 obf: bootstrap.x
                            x: number;
                            // 780 obf: bootstrap.y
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
        var1.field_1050 =
            (
                this as {
                    // 780 obf: bootstrap._dxf
                    method_1761: (
                        arg0: {
                            method_2672: () => unknown;
                            method_2673: () => unknown;
                            method_2674: (arg0: unknown) => void;
                            method_2675: () => { x: number; y: number; w: number; field_1050: number };
                            method_2422: (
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
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._bwp
                            field_1459: typeof GameStateManager;
                            // 780 obf: bootstrap._bk
                            field_266: {
                                method_769: () => void;
                                field_927: {
                                    method_768: () => void;
                                    method_1217: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1261: number;
                                field_1262: number;
                                field_1263: number;
                                field_1264: number;
                                method_570: () => void;
                                method_569: () => void;
                                method_770: () => void;
                            };
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2677: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1050: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 780 obf: bootstrap._ckm
                            field_3122: {
                                mainDraw: (
                                    arg0: { method_382: () => unknown; method_383: () => unknown },
                                    arg1: { method_382: () => unknown; method_383: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1050: number }
                                ) => void;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 780 obf: bootstrap._bz
                    method_1762: () => boolean;

                    // 780 obf: bootstrap._hiy
                    method_1763: (
                        arg0: {
                            method_2676: (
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
                            // 780 obf: bootstrap._ckq
                            field_3047: typeof MiniMenu;
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                method_2679: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                            };

                            // 780 obf: bootstrap._cjq
                            method_1523: () => { method_2680: () => number };
                            // 780 obf: bootstrap._cnl
                            field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 780 obf: bootstrap._clm
                            field_2013: {
                                method_1555: () => ServerConnection;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._ob
                            field_3124: {
                                method_2682: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                        | {
                                              method_2685: () => unknown;
                                              method_1524: () => unknown;
                                              method_2683: () => unknown;
                                              method_2684: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 780 obf: bootstrap.x
                            x: number;
                            // 780 obf: bootstrap.y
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
            left: Math.max(0, arg1.field_266.field_1261 - var1.x),
            top: Math.max(0, arg1.field_266.field_1262 - var1.y),
            field_830: Math.max(0, var1.x + var1.w - arg1.field_266.field_1263),
            field_831: Math.max(0, var1.y + var1.field_1050 - arg1.field_266.field_1264)
        };
        arg1.field_266.method_570();
        arg1.field_1689.mainDraw(arg0.method_2673(), arg1.field_1459.method_1480(), var1, var6);
        arg1.field_266.method_569();
        arg1.field_266.field_927.method_768();
        arg1.field_266.method_770();
        (
            EffectManager.method_890 as ((arg0: null) => void) & typeof EffectManager.method_890 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_890)
        )(EffectManager.method_888());
        if (var5 !== null && var5.method_2677()) {
            arg1.field_3121.mainDraw(arg0.method_2673(), var5, var1, Mouse.method_399().x, Mouse.method_399().y);
        } else {
            arg1.field_3122.mainDraw(arg1.field_1460, arg1.field_1461, var1);
        }
        for (let var7 = arg1.field_1460.method_382(); var7 !== undefined; var7 = arg1.field_1460.method_383()) {
            if ((var7 as typeof var7 & { method_2683: () => unknown }).method_2683()) {
                const var8: {
                    // 780 obf: bootstrap._kvm
                    getTopLevelComponents: () => unknown;
                } = (
                    var7 as typeof var7 & {
                        method_2684: () => InterfaceDefinition;
                    }
                ).method_2684();
                arg0.method_2422(var8.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_1050);
            }
        }
        for (let var9 = arg1.field_1461.method_382(); var9 !== undefined; var9 = arg1.field_1461.method_383()) {
            if ((var9 as typeof var9 & { method_2683: () => unknown }).method_2683()) {
                const var10: {
                    // 780 obf: bootstrap._kvm
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_2684: () => InterfaceDefinition;
                    }
                ).method_2684();
                arg0.method_2422(var10.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_1050);
            }
        }
        if (var3 > 0) {
            arg1.field_266.field_927.method_1217(
                arg2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 780 obf: bootstrap._dxf
                        method_1761: (
                            arg0: {
                                method_2672: () => unknown;
                                method_2673: () => unknown;
                                method_2674: (arg0: unknown) => void;
                                method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                method_2422: (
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
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._bwp
                                field_1459: typeof GameStateManager;
                                // 780 obf: bootstrap._bk
                                field_266: {
                                    method_769: () => void;
                                    field_927: {
                                        method_768: () => void;
                                        method_1217: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1261: number;
                                    field_1262: number;
                                    field_1263: number;
                                    field_1264: number;
                                    method_570: () => void;
                                    method_569: () => void;
                                    method_770: () => void;
                                };
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2677: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1050: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 780 obf: bootstrap._ckm
                                field_3122: {
                                    mainDraw: (
                                        arg0: { method_382: () => unknown; method_383: () => unknown },
                                        arg1: { method_382: () => unknown; method_383: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1050: number }
                                    ) => void;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 780 obf: bootstrap._bz
                        method_1762: () => boolean;

                        // 780 obf: bootstrap._hiy
                        method_1763: (
                            arg0: {
                                method_2676: (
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
                                // 780 obf: bootstrap._ckq
                                field_3047: typeof MiniMenu;
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    method_2679: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                };

                                // 780 obf: bootstrap._cjq
                                method_1523: () => { method_2680: () => number };
                                // 780 obf: bootstrap._cnl
                                field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 780 obf: bootstrap._clm
                                field_2013: {
                                    method_1555: () => ServerConnection;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._ob
                                field_3124: {
                                    method_2682: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                            | {
                                                  method_2685: () => unknown;
                                                  method_1524: () => unknown;
                                                  method_2683: () => unknown;
                                                  method_2684: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 780 obf: bootstrap.x
                                x: number;
                                // 780 obf: bootstrap.y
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
            arg1.field_266.field_927.method_1217(
                arg2 +
                    (
                        this as {
                            // 780 obf: bootstrap._dxf
                            method_1761: (
                                arg0: {
                                    method_2672: () => unknown;
                                    method_2673: () => unknown;
                                    method_2674: (arg0: unknown) => void;
                                    method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                    method_2422: (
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
                                    // 780 obf: bootstrap._cnh
                                    field_1689: typeof MainLogicManager;
                                    // 780 obf: bootstrap._bwp
                                    field_1459: typeof GameStateManager;
                                    // 780 obf: bootstrap._bk
                                    field_266: {
                                        method_769: () => void;
                                        field_927: {
                                            method_768: () => void;
                                            method_1217: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1261: number;
                                        field_1262: number;
                                        field_1263: number;
                                        field_1264: number;
                                        method_570: () => void;
                                        method_569: () => void;
                                        method_770: () => void;
                                    };
                                    // 780 obf: bootstrap._ckk
                                    sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                    // 780 obf: bootstrap._cob
                                    field_3121: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_2677: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_1050: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 780 obf: bootstrap._ckm
                                    field_3122: {
                                        mainDraw: (
                                            arg0: { method_382: () => unknown; method_383: () => unknown },
                                            arg1: { method_382: () => unknown; method_383: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_1050: number }
                                        ) => void;
                                    };
                                    // 780 obf: bootstrap._cmm
                                    field_1460: { method_382: () => unknown; method_383: () => unknown };
                                    // 780 obf: bootstrap._nv
                                    field_1461: { method_382: () => unknown; method_383: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 780 obf: bootstrap._bz
                            method_1762: () => boolean;

                            // 780 obf: bootstrap._hiy
                            method_1763: (
                                arg0: {
                                    method_2676: (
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
                                    // 780 obf: bootstrap._ckq
                                    field_3047: typeof MiniMenu;
                                    // 780 obf: bootstrap._cnh
                                    field_1689: typeof MainLogicManager;
                                    // 780 obf: bootstrap._ckk
                                    sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                    // 780 obf: bootstrap._cob
                                    field_3121: {
                                        method_2679: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                    };

                                    // 780 obf: bootstrap._cjq
                                    method_1523: () => { method_2680: () => number };
                                    // 780 obf: bootstrap._cnl
                                    field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 780 obf: bootstrap._clm
                                    field_2013: {
                                        method_1555: () => ServerConnection;
                                    };
                                    // 780 obf: bootstrap._cmm
                                    field_1460: { method_382: () => unknown; method_383: () => unknown };
                                    // 780 obf: bootstrap._ob
                                    field_3124: {
                                        method_2682: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                                | {
                                                      method_2685: () => unknown;
                                                      method_1524: () => unknown;
                                                      method_2683: () => unknown;
                                                      method_2684: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 780 obf: bootstrap._nv
                                    field_1461: { method_382: () => unknown; method_383: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 780 obf: bootstrap.x
                                    x: number;
                                    // 780 obf: bootstrap.y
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
                        // 780 obf: bootstrap._dxf
                        method_1761: (
                            arg0: {
                                method_2672: () => unknown;
                                method_2673: () => unknown;
                                method_2674: (arg0: unknown) => void;
                                method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                method_2422: (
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
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._bwp
                                field_1459: typeof GameStateManager;
                                // 780 obf: bootstrap._bk
                                field_266: {
                                    method_769: () => void;
                                    field_927: {
                                        method_768: () => void;
                                        method_1217: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1261: number;
                                    field_1262: number;
                                    field_1263: number;
                                    field_1264: number;
                                    method_570: () => void;
                                    method_569: () => void;
                                    method_770: () => void;
                                };
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2677: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1050: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 780 obf: bootstrap._ckm
                                field_3122: {
                                    mainDraw: (
                                        arg0: { method_382: () => unknown; method_383: () => unknown },
                                        arg1: { method_382: () => unknown; method_383: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1050: number }
                                    ) => void;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 780 obf: bootstrap._bz
                        method_1762: () => boolean;

                        // 780 obf: bootstrap._hiy
                        method_1763: (
                            arg0: {
                                method_2676: (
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
                                // 780 obf: bootstrap._ckq
                                field_3047: typeof MiniMenu;
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    method_2679: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                };

                                // 780 obf: bootstrap._cjq
                                method_1523: () => { method_2680: () => number };
                                // 780 obf: bootstrap._cnl
                                field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 780 obf: bootstrap._clm
                                field_2013: {
                                    method_1555: () => ServerConnection;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._ob
                                field_3124: {
                                    method_2682: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                            | {
                                                  method_2685: () => unknown;
                                                  method_1524: () => unknown;
                                                  method_2683: () => unknown;
                                                  method_2684: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 780 obf: bootstrap.x
                                x: number;
                                // 780 obf: bootstrap.y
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
            arg1.field_266.field_927.method_1217(
                arg2,
                arg3,
                (
                    this as {
                        // 780 obf: bootstrap._dxf
                        method_1761: (
                            arg0: {
                                method_2672: () => unknown;
                                method_2673: () => unknown;
                                method_2674: (arg0: unknown) => void;
                                method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                method_2422: (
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
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._bwp
                                field_1459: typeof GameStateManager;
                                // 780 obf: bootstrap._bk
                                field_266: {
                                    method_769: () => void;
                                    field_927: {
                                        method_768: () => void;
                                        method_1217: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1261: number;
                                    field_1262: number;
                                    field_1263: number;
                                    field_1264: number;
                                    method_570: () => void;
                                    method_569: () => void;
                                    method_770: () => void;
                                };
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2677: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1050: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 780 obf: bootstrap._ckm
                                field_3122: {
                                    mainDraw: (
                                        arg0: { method_382: () => unknown; method_383: () => unknown },
                                        arg1: { method_382: () => unknown; method_383: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1050: number }
                                    ) => void;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 780 obf: bootstrap._bz
                        method_1762: () => boolean;

                        // 780 obf: bootstrap._hiy
                        method_1763: (
                            arg0: {
                                method_2676: (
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
                                // 780 obf: bootstrap._ckq
                                field_3047: typeof MiniMenu;
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    method_2679: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                };

                                // 780 obf: bootstrap._cjq
                                method_1523: () => { method_2680: () => number };
                                // 780 obf: bootstrap._cnl
                                field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 780 obf: bootstrap._clm
                                field_2013: {
                                    method_1555: () => ServerConnection;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._ob
                                field_3124: {
                                    method_2682: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                            | {
                                                  method_2685: () => unknown;
                                                  method_1524: () => unknown;
                                                  method_2683: () => unknown;
                                                  method_2684: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 780 obf: bootstrap.x
                                x: number;
                                // 780 obf: bootstrap.y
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
            arg1.field_266.field_927.method_1217(
                arg2,
                arg3 +
                    (
                        this as {
                            // 780 obf: bootstrap._dxf
                            method_1761: (
                                arg0: {
                                    method_2672: () => unknown;
                                    method_2673: () => unknown;
                                    method_2674: (arg0: unknown) => void;
                                    method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                    method_2422: (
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
                                    // 780 obf: bootstrap._cnh
                                    field_1689: typeof MainLogicManager;
                                    // 780 obf: bootstrap._bwp
                                    field_1459: typeof GameStateManager;
                                    // 780 obf: bootstrap._bk
                                    field_266: {
                                        method_769: () => void;
                                        field_927: {
                                            method_768: () => void;
                                            method_1217: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1261: number;
                                        field_1262: number;
                                        field_1263: number;
                                        field_1264: number;
                                        method_570: () => void;
                                        method_569: () => void;
                                        method_770: () => void;
                                    };
                                    // 780 obf: bootstrap._ckk
                                    sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                    // 780 obf: bootstrap._cob
                                    field_3121: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_2677: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_1050: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 780 obf: bootstrap._ckm
                                    field_3122: {
                                        mainDraw: (
                                            arg0: { method_382: () => unknown; method_383: () => unknown },
                                            arg1: { method_382: () => unknown; method_383: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_1050: number }
                                        ) => void;
                                    };
                                    // 780 obf: bootstrap._cmm
                                    field_1460: { method_382: () => unknown; method_383: () => unknown };
                                    // 780 obf: bootstrap._nv
                                    field_1461: { method_382: () => unknown; method_383: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 780 obf: bootstrap._bz
                            method_1762: () => boolean;

                            // 780 obf: bootstrap._hiy
                            method_1763: (
                                arg0: {
                                    method_2676: (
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
                                    // 780 obf: bootstrap._ckq
                                    field_3047: typeof MiniMenu;
                                    // 780 obf: bootstrap._cnh
                                    field_1689: typeof MainLogicManager;
                                    // 780 obf: bootstrap._ckk
                                    sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                    // 780 obf: bootstrap._cob
                                    field_3121: {
                                        method_2679: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                    };

                                    // 780 obf: bootstrap._cjq
                                    method_1523: () => { method_2680: () => number };
                                    // 780 obf: bootstrap._cnl
                                    field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 780 obf: bootstrap._clm
                                    field_2013: {
                                        method_1555: () => ServerConnection;
                                    };
                                    // 780 obf: bootstrap._cmm
                                    field_1460: { method_382: () => unknown; method_383: () => unknown };
                                    // 780 obf: bootstrap._ob
                                    field_3124: {
                                        method_2682: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                                | {
                                                      method_2685: () => unknown;
                                                      method_1524: () => unknown;
                                                      method_2683: () => unknown;
                                                      method_2684: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 780 obf: bootstrap._nv
                                    field_1461: { method_382: () => unknown; method_383: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 780 obf: bootstrap.x
                                    x: number;
                                    // 780 obf: bootstrap.y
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
                        // 780 obf: bootstrap._dxf
                        method_1761: (
                            arg0: {
                                method_2672: () => unknown;
                                method_2673: () => unknown;
                                method_2674: (arg0: unknown) => void;
                                method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                method_2422: (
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
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._bwp
                                field_1459: typeof GameStateManager;
                                // 780 obf: bootstrap._bk
                                field_266: {
                                    method_769: () => void;
                                    field_927: {
                                        method_768: () => void;
                                        method_1217: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1261: number;
                                    field_1262: number;
                                    field_1263: number;
                                    field_1264: number;
                                    method_570: () => void;
                                    method_569: () => void;
                                    method_770: () => void;
                                };
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2677: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1050: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 780 obf: bootstrap._ckm
                                field_3122: {
                                    mainDraw: (
                                        arg0: { method_382: () => unknown; method_383: () => unknown },
                                        arg1: { method_382: () => unknown; method_383: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1050: number }
                                    ) => void;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 780 obf: bootstrap._bz
                        method_1762: () => boolean;

                        // 780 obf: bootstrap._hiy
                        method_1763: (
                            arg0: {
                                method_2676: (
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
                                // 780 obf: bootstrap._ckq
                                field_3047: typeof MiniMenu;
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    method_2679: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                };

                                // 780 obf: bootstrap._cjq
                                method_1523: () => { method_2680: () => number };
                                // 780 obf: bootstrap._cnl
                                field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 780 obf: bootstrap._clm
                                field_2013: {
                                    method_1555: () => ServerConnection;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._ob
                                field_3124: {
                                    method_2682: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                            | {
                                                  method_2685: () => unknown;
                                                  method_1524: () => unknown;
                                                  method_2683: () => unknown;
                                                  method_2684: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 780 obf: bootstrap.x
                                x: number;
                                // 780 obf: bootstrap.y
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

    arg0.method_1762 = (): boolean => true;

    arg0.method_1763 = function method_4519(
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
        if (arg4 && !arg1.field_3047.isOpen()) {
            const var1 = arg1.field_1689.method_2644().method_2363();
            let var2 =
                (
                    this as {
                        // 780 obf: bootstrap._dxf
                        method_1761: (
                            arg0: {
                                method_2672: () => unknown;
                                method_2673: () => unknown;
                                method_2674: (arg0: unknown) => void;
                                method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                method_2422: (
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
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._bwp
                                field_1459: typeof GameStateManager;
                                // 780 obf: bootstrap._bk
                                field_266: {
                                    method_769: () => void;
                                    field_927: {
                                        method_768: () => void;
                                        method_1217: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1261: number;
                                    field_1262: number;
                                    field_1263: number;
                                    field_1264: number;
                                    method_570: () => void;
                                    method_569: () => void;
                                    method_770: () => void;
                                };
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2677: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1050: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 780 obf: bootstrap._ckm
                                field_3122: {
                                    mainDraw: (
                                        arg0: { method_382: () => unknown; method_383: () => unknown },
                                        arg1: { method_382: () => unknown; method_383: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1050: number }
                                    ) => void;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 780 obf: bootstrap._bz
                        method_1762: () => boolean;

                        // 780 obf: bootstrap._hiy
                        method_1763: (
                            arg0: {
                                method_2676: (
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
                                // 780 obf: bootstrap._ckq
                                field_3047: typeof MiniMenu;
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    method_2679: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                };

                                // 780 obf: bootstrap._cjq
                                method_1523: () => { method_2680: () => number };
                                // 780 obf: bootstrap._cnl
                                field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 780 obf: bootstrap._clm
                                field_2013: {
                                    method_1555: () => ServerConnection;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._ob
                                field_3124: {
                                    method_2682: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                            | {
                                                  method_2685: () => unknown;
                                                  method_1524: () => unknown;
                                                  method_2683: () => unknown;
                                                  method_2684: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 780 obf: bootstrap.x
                                x: number;
                                // 780 obf: bootstrap.y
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
                        // 780 obf: bootstrap._dxf
                        method_1761: (
                            arg0: {
                                method_2672: () => unknown;
                                method_2673: () => unknown;
                                method_2674: (arg0: unknown) => void;
                                method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                method_2422: (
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
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._bwp
                                field_1459: typeof GameStateManager;
                                // 780 obf: bootstrap._bk
                                field_266: {
                                    method_769: () => void;
                                    field_927: {
                                        method_768: () => void;
                                        method_1217: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1261: number;
                                    field_1262: number;
                                    field_1263: number;
                                    field_1264: number;
                                    method_570: () => void;
                                    method_569: () => void;
                                    method_770: () => void;
                                };
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2677: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1050: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 780 obf: bootstrap._ckm
                                field_3122: {
                                    mainDraw: (
                                        arg0: { method_382: () => unknown; method_383: () => unknown },
                                        arg1: { method_382: () => unknown; method_383: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1050: number }
                                    ) => void;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 780 obf: bootstrap._bz
                        method_1762: () => boolean;

                        // 780 obf: bootstrap._hiy
                        method_1763: (
                            arg0: {
                                method_2676: (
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
                                // 780 obf: bootstrap._ckq
                                field_3047: typeof MiniMenu;
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    method_2679: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                };

                                // 780 obf: bootstrap._cjq
                                method_1523: () => { method_2680: () => number };
                                // 780 obf: bootstrap._cnl
                                field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 780 obf: bootstrap._clm
                                field_2013: {
                                    method_1555: () => ServerConnection;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._ob
                                field_3124: {
                                    method_2682: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                            | {
                                                  method_2685: () => unknown;
                                                  method_1524: () => unknown;
                                                  method_2683: () => unknown;
                                                  method_2684: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 780 obf: bootstrap.x
                                x: number;
                                // 780 obf: bootstrap.y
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
            arg1.field_3047.method_2678(
                arg5.x - (arg2 + var2 / 2),
                arg5.y - (arg3 + var3 / 2),
                (
                    this as {
                        // 780 obf: bootstrap._dxf
                        method_1761: (
                            arg0: {
                                method_2672: () => unknown;
                                method_2673: () => unknown;
                                method_2674: (arg0: unknown) => void;
                                method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                method_2422: (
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
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._bwp
                                field_1459: typeof GameStateManager;
                                // 780 obf: bootstrap._bk
                                field_266: {
                                    method_769: () => void;
                                    field_927: {
                                        method_768: () => void;
                                        method_1217: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1261: number;
                                    field_1262: number;
                                    field_1263: number;
                                    field_1264: number;
                                    method_570: () => void;
                                    method_569: () => void;
                                    method_770: () => void;
                                };
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2677: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1050: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 780 obf: bootstrap._ckm
                                field_3122: {
                                    mainDraw: (
                                        arg0: { method_382: () => unknown; method_383: () => unknown },
                                        arg1: { method_382: () => unknown; method_383: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1050: number }
                                    ) => void;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 780 obf: bootstrap._bz
                        method_1762: () => boolean;

                        // 780 obf: bootstrap._hiy
                        method_1763: (
                            arg0: {
                                method_2676: (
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
                                // 780 obf: bootstrap._ckq
                                field_3047: typeof MiniMenu;
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    method_2679: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                };

                                // 780 obf: bootstrap._cjq
                                method_1523: () => { method_2680: () => number };
                                // 780 obf: bootstrap._cnl
                                field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 780 obf: bootstrap._clm
                                field_2013: {
                                    method_1555: () => ServerConnection;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._ob
                                field_3124: {
                                    method_2682: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                            | {
                                                  method_2685: () => unknown;
                                                  method_1524: () => unknown;
                                                  method_2683: () => unknown;
                                                  method_2684: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 780 obf: bootstrap.x
                                x: number;
                                // 780 obf: bootstrap.y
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
                        // 780 obf: bootstrap._dxf
                        method_1761: (
                            arg0: {
                                method_2672: () => unknown;
                                method_2673: () => unknown;
                                method_2674: (arg0: unknown) => void;
                                method_2675: () => { x: number; y: number; w: number; field_1050: number };
                                method_2422: (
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
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._bwp
                                field_1459: typeof GameStateManager;
                                // 780 obf: bootstrap._bk
                                field_266: {
                                    method_769: () => void;
                                    field_927: {
                                        method_768: () => void;
                                        method_1217: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1261: number;
                                    field_1262: number;
                                    field_1263: number;
                                    field_1264: number;
                                    method_570: () => void;
                                    method_569: () => void;
                                    method_770: () => void;
                                };
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2677: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1050: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 780 obf: bootstrap._ckm
                                field_3122: {
                                    mainDraw: (
                                        arg0: { method_382: () => unknown; method_383: () => unknown },
                                        arg1: { method_382: () => unknown; method_383: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1050: number }
                                    ) => void;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 780 obf: bootstrap._bz
                        method_1762: () => boolean;

                        // 780 obf: bootstrap._hiy
                        method_1763: (
                            arg0: {
                                method_2676: (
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
                                // 780 obf: bootstrap._ckq
                                field_3047: typeof MiniMenu;
                                // 780 obf: bootstrap._cnh
                                field_1689: typeof MainLogicManager;
                                // 780 obf: bootstrap._ckk
                                sceneManager: { method_1518: () => { method_2677: () => boolean } };
                                // 780 obf: bootstrap._cob
                                field_3121: {
                                    method_2679: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                                };

                                // 780 obf: bootstrap._cjq
                                method_1523: () => { method_2680: () => number };
                                // 780 obf: bootstrap._cnl
                                field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 780 obf: bootstrap._clm
                                field_2013: {
                                    method_1555: () => ServerConnection;
                                };
                                // 780 obf: bootstrap._cmm
                                field_1460: { method_382: () => unknown; method_383: () => unknown };
                                // 780 obf: bootstrap._ob
                                field_3124: {
                                    method_2682: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                            | {
                                                  method_2685: () => unknown;
                                                  method_1524: () => unknown;
                                                  method_2683: () => unknown;
                                                  method_2684: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 780 obf: bootstrap._nv
                                field_1461: { method_382: () => unknown; method_383: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 780 obf: bootstrap.x
                                x: number;
                                // 780 obf: bootstrap.y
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
                    // 780 obf: bootstrap._dxf
                    method_1761: (
                        arg0: {
                            method_2672: () => unknown;
                            method_2673: () => unknown;
                            method_2674: (arg0: unknown) => void;
                            method_2675: () => { x: number; y: number; w: number; field_1050: number };
                            method_2422: (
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
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._bwp
                            field_1459: typeof GameStateManager;
                            // 780 obf: bootstrap._bk
                            field_266: {
                                method_769: () => void;
                                field_927: {
                                    method_768: () => void;
                                    method_1217: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1261: number;
                                field_1262: number;
                                field_1263: number;
                                field_1264: number;
                                method_570: () => void;
                                method_569: () => void;
                                method_770: () => void;
                            };
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2677: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1050: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 780 obf: bootstrap._ckm
                            field_3122: {
                                mainDraw: (
                                    arg0: { method_382: () => unknown; method_383: () => unknown },
                                    arg1: { method_382: () => unknown; method_383: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1050: number }
                                ) => void;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 780 obf: bootstrap._bz
                    method_1762: () => boolean;

                    // 780 obf: bootstrap._hiy
                    method_1763: (
                        arg0: {
                            method_2676: (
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
                            // 780 obf: bootstrap._ckq
                            field_3047: typeof MiniMenu;
                            // 780 obf: bootstrap._cnh
                            field_1689: typeof MainLogicManager;
                            // 780 obf: bootstrap._ckk
                            sceneManager: { method_1518: () => { method_2677: () => boolean } };
                            // 780 obf: bootstrap._cob
                            field_3121: {
                                method_2679: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_954: unknown; pack: () => number };
                            };

                            // 780 obf: bootstrap._cjq
                            method_1523: () => { method_2680: () => number };
                            // 780 obf: bootstrap._cnl
                            field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 780 obf: bootstrap._clm
                            field_2013: {
                                method_1555: () => ServerConnection;
                            };
                            // 780 obf: bootstrap._cmm
                            field_1460: { method_382: () => unknown; method_383: () => unknown };
                            // 780 obf: bootstrap._ob
                            field_3124: {
                                method_2682: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                                        | {
                                              method_2685: () => unknown;
                                              method_1524: () => unknown;
                                              method_2683: () => unknown;
                                              method_2684: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 780 obf: bootstrap._nv
                            field_1461: { method_382: () => unknown; method_383: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 780 obf: bootstrap.x
                            x: number;
                            // 780 obf: bootstrap.y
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
                } & { method_1689: () => number }
            ).method_1689() === ComponentClientCode.field_2167
        ) {
            const var4 = arg1.sceneManager.method_1518();
            if (var4 !== null && var4.method_2677()) {
                const var5 = arg1.field_3121.method_2679(arg5.x - arg2, arg5.y - arg3, 0);
                if (arg1.method_1523().method_2680() > 0 && Keyboard.method_390()) {
                    if (var5 !== undefined) {
                        arg1.field_3123.method_2681(var5.level, var5.x, var5.field_954);
                    }
                } else {
                    const var6 = arg1.field_2013.method_1555();
                    const var7 = var6.method_1557(ClientProt.field_1796);
                    const var8 = var5 === undefined ? 0 : var5.pack();
                    var7.packet.method_355(var8);
                    var6.method_1558(var7);
                }
            }
        }
        for (let var9 = arg1.field_1460.method_382(); var9 !== undefined; var9 = arg1.field_1460.method_383()) {
            arg1.field_3124.method_2682(
                ClientTriggerType.field_3114,
                -1,
                -1,
                var9 as
                    | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                    | { method_2685: () => unknown; method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown },
                (var9 as typeof var9 & { method_1524: () => unknown }).method_1524()
            );
            if ((var9 as typeof var9 & { method_2683: () => unknown }).method_2683()) {
                const var10: {
                    // 780 obf: bootstrap._kvm
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_2684: () => InterfaceDefinition;
                    }
                ).method_2684();
                arg0.method_2676(var10, var10.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
        for (let var11 = arg1.field_1461.method_382(); var11 !== undefined; var11 = arg1.field_1461.method_383()) {
            arg1.field_3124.method_2682(
                ClientTriggerType.field_3113,
                (var11 as typeof var11 & { method_2685: () => unknown }).method_2685(),
                -1,
                var11 as
                    | { method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown }
                    | { method_2685: () => unknown; method_1524: () => unknown; method_2683: () => unknown; method_2684: () => unknown },
                (var11 as typeof var11 & { method_1524: () => unknown }).method_1524()
            );
            if ((var11 as typeof var11 & { method_2683: () => unknown }).method_2683()) {
                const var12: {
                    // 780 obf: bootstrap._kvm
                    getTopLevelComponents: () => unknown;
                } = (
                    var11 as typeof var11 & {
                        method_2684: () => InterfaceDefinition;
                    }
                ).method_2684();
                arg0.method_2676(var12, var12.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
    };
};
